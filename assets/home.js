// ponytail: client-side render keeps one data file and no build step; the list is invisible without JS (noscript links to the profile). Move to a build script if SEO for this list matters.
const el = (tag, attrs = {}, ...kids) => {
  const n = document.createElement(tag);
  for (const [k, v] of Object.entries(attrs)) {
    if (k === "style") n.style.cssText = v;
    else if (k === "text") n.textContent = v;
    else n.setAttribute(k, v);
  }
  n.append(...kids.filter((k) => k !== null));
  return n;
};

// Selected work: a filmstrip, one project's picture in the middle and its neighbours at the edges.
const strip = document.getElementById("strip");
const slides = PROJECTS.featured.map((p, i) => {
  const links = [];
  if (p.page) links.push(el("a", { href: p.page, text: "Visit site" }));
  if (p.repo) links.push(el("a", { href: p.repo, text: p.page ? "Source" : "Repository" }));
  return el("figure", { class: "slide", style: `--accent:${p.accent}`, "aria-label": `${p.name}, ${i + 1} of ${PROJECTS.featured.length}` },
    el("div", { class: "frame" },
      el("img", { src: p.image, alt: p.alt, width: p.size[0], height: p.size[1], loading: i < 2 ? "eager" : "lazy" })),
    el("figcaption", {},
      el("h3", {}, p.icon ? el("img", { src: p.icon, alt: "", width: 40, height: 40 }) : null, p.name),
      el("p", { class: "kind", text: p.kind }),
      el("p", { class: "blurb", text: p.blurb }),
      el("p", { class: "facts" },
        el("span", { class: "ver", text: p.version }),
        el("span", { text: p.stack }),
        el("span", { text: p.license })),
      links.length ? el("p", { class: "links" }, ...links) : null),
  );
});
strip.append(...slides);

// The slide nearest the middle is the current one: it gets full colour and its caption.
let current = 0;
const mark = () => {
  const mid = strip.scrollLeft + strip.clientWidth / 2;
  let best = 0, dist = Infinity;
  slides.forEach((s, i) => {
    const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
    if (d < dist) { dist = d; best = i; }
  });
  current = best;
  slides.forEach((s, i) => s.classList.toggle("is-current", i === best));
  strip.parentElement.style.setProperty("--glow", PROJECTS.featured[best].accent);
};
const go = (i) => {
  const s = slides[(i + slides.length) % slides.length];
  strip.scrollTo({ left: s.offsetLeft - (strip.clientWidth - s.offsetWidth) / 2, behavior: matchMedia("(prefers-reduced-motion: reduce)").matches ? "auto" : "smooth" });
};
strip.addEventListener("scroll", () => requestAnimationFrame(mark), { passive: true });
addEventListener("resize", mark);
document.getElementById("prev").addEventListener("click", () => go(current - 1));
document.getElementById("next").addEventListener("click", () => go(current + 1));
strip.addEventListener("keydown", (e) => {
  if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
  if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
});
// A click on a neighbour brings it to the middle instead of following its link.
slides.forEach((s, i) => s.addEventListener("click", (e) => {
  if (i !== current) { e.preventDefault(); go(i); }
}));
mark();

// Other projects: one row each, at one type size.
document.getElementById("lineup").append(
  ...PROJECTS.others.map((p) =>
    el("a", { class: "row", href: p.repo, role: "listitem" },
      el("span", { class: "name", text: p.name }),
      el("span", { class: "kind", text: p.kind }),
      el("span", { class: "stack", text: p.stack }),
      el("span", { class: "status", text: p.status }),
    ),
  ),
);

// The version shown is the one declared in projects.js; the latest GitHub release replaces it when it can be read.
PROJECTS.featured.forEach((p, i) => {
  if (!p.repo) return;
  fetch("https://api.github.com/repos/" + p.repo.split("github.com/")[1] + "/releases/latest")
    .then((r) => (r.ok ? r.json() : Promise.reject()))
    .then((rel) => { if (rel.tag_name) slides[i].querySelector(".ver").textContent = rel.tag_name; })
    .catch(() => {});
});
