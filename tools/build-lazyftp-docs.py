#!/usr/bin/env python3
"""Build lazyftp/docs/*.html from the Markdown in the lazyftp repository.

    tools/build-lazyftp-docs.py --repo ~/path/to/lazyftp --ref features/v0.5.0 --version 0.5.0

Reads the files with `git show REF:path`, so the repo's working tree is never touched.
Handles only the Markdown subset the lazyftp docs use (headings, paragraphs, fenced code,
flat lists, tables, inline code, bold, italic, links). Anything else is a bug to fix here.
"""
import argparse, html, os, re, subprocess, sys

ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
OUT = os.path.join(ROOT, "lazyftp", "docs")
GH = "https://github.com/MawCeron/lazyftp"

# (section, slug, source path in the repo, sidebar label)
NAV = [
    ("Start", "getting-started", "docs/getting-started.md", "Getting started"),
    ("Start", "index", "docs/index.md", "Your first transfer"),
    ("Guides", "connecting", "docs/connecting.md", "Connecting"),
    ("Guides", "files", "docs/files.md", "Working with files"),
    ("Guides", "transfers", "docs/transfers.md", "Transfers"),
    ("Reference", "keybindings", "docs/keybindings.md", "Keybindings"),
    ("Reference", "configuration", "docs/configuration.md", "Configuration"),
    ("Reference", "theming", "docs/theming.md", "Themes"),
    ("Reference", "troubleshooting", "docs/troubleshooting.md", "Troubleshooting"),
    ("Contributors", "architecture", "docs/architecture.md", "Architecture"),
    ("Contributors", "style", "docs/style.md", "Style"),
    ("Contributors", "contributing", ".github/CONTRIBUTING.md", "Contributing"),
    ("Contributors", "security", ".github/SECURITY.md", "Security"),
]
# Repo paths (resolved from the page that links to them) -> site URLs
SLUG = {p.split("/")[-1]: s for _, s, p, _ in NAV}
EXTRA_FILES = ["docs/themes/default.toml", "docs/themes/borland.toml"]


def git_show(repo, ref, path):
    return subprocess.run(["git", "-C", repo, "show", f"{ref}:{path}"], check=True,
                          capture_output=True, text=True).stdout


def slugify(text):
    text = re.sub(r"<[^>]+>", "", text).lower()
    text = re.sub(r"[^\w\s-]", "", text)
    return re.sub(r"\s", "-", text.strip())


def fix_link(url, ref):
    if re.match(r"^(https?:|mailto:|#)", url):
        return url
    path, _, frag = url.partition("#")
    frag = "#" + frag if frag else ""
    name = path.split("/")[-1]
    if name in SLUG:
        return ("./" if SLUG[name] == "index" else SLUG[name] + ".html") + frag
    if path.endswith(".toml"):
        return path.replace("../", "") + frag
    # anything else in the repo (ROADMAP.md, ...) goes to GitHub
    return f"{GH}/blob/main/{path.replace('../', '')}{frag}"


def inline(text, ref):
    codes = []

    def stash(m):
        codes.append(f"<code>{html.escape(m.group(1), quote=False)}</code>")
        return f"\0{len(codes) - 1}\0"

    text = re.sub(r"`([^`]+)`", stash, text)
    text = html.escape(text, quote=False)
    text = re.sub(r"\[([^\]]+)\]\(([^)\s]+)\)",
                  lambda m: f'<a href="{html.escape(fix_link(m.group(2), ref))}">{m.group(1)}</a>', text)
    text = re.sub(r"\*\*(.+?)\*\*", r"<strong>\1</strong>", text)
    text = re.sub(r"(?<![\w*])\*(?!\s)(.+?)(?<!\s)\*(?![\w*])", r"<em>\1</em>", text)
    return re.sub(r"\0(\d+)\0", lambda m: codes[int(m.group(1))], text)


def split_row(line):
    return [c.strip() for c in line.strip().strip("|").split("|")]


def render(md, ref):
    """Returns (title, first paragraph, html)."""
    lines = md.split("\n")
    out, i, title, first = [], 0, "", ""
    while i < len(lines):
        ln = lines[i]
        if not ln.strip():
            i += 1
        elif ln.startswith("```"):
            lang = ln[3:].strip()
            i += 1
            buf = []
            while i < len(lines) and not lines[i].startswith("```"):
                buf.append(lines[i]); i += 1
            i += 1
            code = html.escape("\n".join(buf), quote=False)
            # Mermaid blocks are drawn in the browser (see the template); the source stays in the page
            out.append(f'<pre class="mermaid">{code}</pre>' if lang == "mermaid" else f"<pre><code>{code}</code></pre>")
        elif m := re.match(r"^(#{1,4}) (.*)", ln):
            n, t = len(m.group(1)), m.group(2)
            body = inline(t, ref)
            if n == 1 and not title:
                title = re.sub(r"<[^>]+>", "", body)
                out.append(f"<h1>{body}</h1>")
            else:
                out.append(f'<h{n} id="{slugify(t)}">{body}</h{n}>')
            i += 1
        elif ln.startswith("|") and i + 1 < len(lines) and re.match(r"^\|[\s:|-]+\|$", lines[i + 1]):
            head = split_row(ln); i += 2
            rows = []
            while i < len(lines) and lines[i].startswith("|"):
                rows.append(split_row(lines[i])); i += 1
            t = "<table><thead><tr>" + "".join(f"<th>{inline(c, ref)}</th>" for c in head) + "</tr></thead><tbody>"
            for r in rows:
                t += "<tr>" + "".join(f"<td>{inline(c, ref)}</td>" for c in r) + "</tr>"
            out.append(t + "</tbody></table>")
        elif re.match(r"^(\d+\.|[-*]) ", ln):
            tag = "ol" if ln[0].isdigit() else "ul"
            items = []
            while i < len(lines) and lines[i].strip():
                if re.match(r"^(\d+\.|[-*]) ", lines[i]):
                    items.append(re.sub(r"^(\d+\.|[-*]) ", "", lines[i]))
                elif lines[i].startswith(" "):
                    items[-1] += " " + lines[i].strip()
                else:
                    break
                i += 1
            out.append(f"<{tag}>" + "".join(f"<li>{inline(x, ref)}</li>" for x in items) + f"</{tag}>")
        else:
            buf = []
            while i < len(lines) and lines[i].strip() and not re.match(r"^(#{1,4} |```|\||(\d+\.|[-*]) )", lines[i]):
                buf.append(lines[i].strip()); i += 1
            p = inline(" ".join(buf), ref)
            if not first:
                first = re.sub(r"<[^>]+>", "", p)
            out.append(f"<p>{p}</p>")
    return title, first, "\n".join(out)


def sidebar(current):
    parts, last = [], None
    for sec, slug, _, label in NAV:
        if sec != last:
            parts.append(f"    <h4>{sec}</h4>")
            last = sec
        href = "./" if slug == "index" else slug + ".html"
        cur = ' aria-current="page"' if slug == current else ""
        parts.append(f'    <a href="{href}"{cur}>{label}</a>')
    return "\n".join(parts)


def pager(i):
    def link(j, word, arrow):
        if j < 0 or j >= len(NAV):
            return '        <a href="./" style="visibility:hidden"></a>'
        slug, label = NAV[j][1], NAV[j][3]
        href = "./" if slug == "index" else slug + ".html"
        text = f"← {label}" if arrow == "l" else f"{label} →"
        return f'        <a href="{href}"><small>{word}</small>{text}</a>'
    return link(i - 1, "Previous", "l") + "\n" + link(i + 1, "Next", "r")


def main():
    ap = argparse.ArgumentParser()
    ap.add_argument("--repo", required=True)
    ap.add_argument("--ref", required=True)
    ap.add_argument("--version", required=True)
    a = ap.parse_args()
    tpl = open(os.path.join(ROOT, "tools", "lazyftp-docs-template.html"), encoding="utf-8").read()
    for i, (_, slug, path, _) in enumerate(NAV):
        title, first, body = render(git_show(a.repo, a.ref, path), a.ref)
        page = tpl
        for k, v in {
            "title": html.escape(title), "desc": html.escape(first[:200], quote=True),
            "canon": "" if slug == "index" else slug + ".html", "slug": slug,
            "version": a.version, "sidebar": sidebar(slug), "content": body, "pager": pager(i),
            "edit": f"{GH}/blob/main/{path}",
        }.items():
            page = page.replace("{{" + k + "}}", v)
        name = "index.html" if slug == "index" else slug + ".html"
        with open(os.path.join(OUT, name), "w", encoding="utf-8") as f:
            f.write(page)
        print("wrote", name)
    os.makedirs(os.path.join(OUT, "themes"), exist_ok=True)
    for p in EXTRA_FILES:
        with open(os.path.join(OUT, p.replace("docs/", "")), "w", encoding="utf-8") as f:
            f.write(git_show(a.repo, a.ref, p))


if __name__ == "__main__":
    sys.exit(main())
