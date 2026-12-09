// 1. WHITEBOARD / DARK BOARD THEME TOGGLE
const root = document.documentElement;
const themeToggle = document.getElementById("themeToggle");

// Icon-only button: the label lives in aria-label/title and names the action
function syncThemeLabel() {
  const isWhiteboard = root.getAttribute("data-theme") === "whiteboard";
  const label = isWhiteboard ? themeToggle.dataset.labelDark : themeToggle.dataset.labelLight;
  themeToggle.setAttribute("aria-label", label);
  themeToggle.title = label;
}

themeToggle.addEventListener("click", () => {
  const current = root.getAttribute("data-theme");
  const next = current === "whiteboard" ? "dark" : "whiteboard";
  root.setAttribute("data-theme", next);
  syncThemeLabel();
});

syncThemeLabel();

// 2. FEATURED PROJECTS CAROUSEL
// Native horizontal scroll with snap does the swiping; this script only tracks the
// centred slide, wires the arrows, dots and keys, and keeps hidden slides out of the tab order.
const strip = document.getElementById("strip");

if (strip) {
  const slides = [...strip.querySelectorAll(".slide")];
  const dots = [...document.querySelectorAll(".carousel-dots .dot")];
  const count = document.getElementById("carouselCount");
  const reduce = matchMedia("(prefers-reduced-motion: reduce)");
  let current = -1;

  const mark = () => {
    const mid = strip.scrollLeft + strip.clientWidth / 2;
    let best = 0, dist = Infinity;
    slides.forEach((s, i) => {
      const d = Math.abs(s.offsetLeft + s.offsetWidth / 2 - mid);
      if (d < dist) { dist = d; best = i; }
    });
    if (best === current) return;
    current = best;
    slides.forEach((s, i) => {
      s.classList.toggle("is-current", i === best);
      s.querySelector(".slide-body").inert = i !== best; // neighbours: visible, clickable, but not in the tab order
    });
    dots.forEach((d, i) => {
      d.classList.toggle("is-current", i === best);
      d.setAttribute("aria-current", i === best ? "true" : "false");
    });
    count.textContent = `${best + 1} / ${slides.length}`;
  };

  const go = (i) => {
    const s = slides[(i + slides.length) % slides.length];
    strip.scrollTo({
      left: s.offsetLeft - (strip.clientWidth - s.offsetWidth) / 2,
      behavior: reduce.matches ? "auto" : "smooth",
    });
  };

  let ticking = false;
  strip.addEventListener("scroll", () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(() => { mark(); ticking = false; });
  }, { passive: true });
  addEventListener("resize", () => { current = -1; mark(); });

  document.getElementById("prev").addEventListener("click", () => go(current - 1));
  document.getElementById("next").addEventListener("click", () => go(current + 1));
  dots.forEach((d, i) => d.addEventListener("click", () => go(i)));
  strip.addEventListener("keydown", (e) => {
    if (e.target !== strip) return;
    if (e.key === "ArrowRight") { e.preventDefault(); go(current + 1); }
    if (e.key === "ArrowLeft") { e.preventDefault(); go(current - 1); }
  });
  // A click on a peeking neighbour brings it to the centre
  slides.forEach((s, i) => s.addEventListener("click", () => { if (i !== current) go(i); }));

  mark();

  // The version printed in the page is the fallback; the latest GitHub release replaces it when it can be read
  document.querySelectorAll(".version-tag[data-repo]").forEach((tag) => {
    fetch(`https://api.github.com/repos/${tag.dataset.repo}/releases/latest`)
      .then((r) => (r.ok ? r.json() : null))
      .then((rel) => { if (rel && rel.tag_name) tag.textContent = rel.tag_name; })
      .catch(() => {});
  });
}

// 3. EXPANDABLE ARCHITECTURE & TEACHING NOTES ACCORDION
document.querySelectorAll(".notes-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const drawer = btn.nextElementSibling;
    btn.setAttribute("aria-expanded", String(!expanded));
    if (drawer) drawer.classList.toggle("open", !expanded);
    const job = btn.closest(".job-card");
    if (job) {
      job.classList.toggle("is-open", !expanded);
      if (!expanded) {
        const reduce = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
        job.scrollIntoView({ block: "nearest", behavior: reduce ? "auto" : "smooth" });
      }
    }
  });
});

// 4. AVATAR: double-click (or Enter/Space from the keyboard) flips illustration (front) <-> photo (back)
const avatar = document.getElementById("avatarFlip");

if (avatar) {
  const caption = avatar.querySelector(".avatar-caption");

  const flip = () => {
    const back = avatar.getAttribute("aria-pressed") !== "true";
    avatar.setAttribute("aria-pressed", String(back));
    const hint = back ? avatar.dataset.hintBack : avatar.dataset.hint;
    avatar.setAttribute("aria-label", hint);
    avatar.title = hint;
    caption.textContent = back ? caption.dataset.back : caption.dataset.front;
  };

  avatar.addEventListener("dblclick", flip);
  // A keyboard activation fires "click" with detail 0; mouse single clicks are ignored
  avatar.addEventListener("click", (e) => {
    if (e.detail === 0) flip();
  });
}

// 5. CONTACT: copy the email address to the clipboard
document.querySelectorAll(".copy-btn").forEach((btn) => {
  const status = btn.parentElement.querySelector(".copy-status");
  let timer;
  btn.addEventListener("click", async () => {
    try {
      await navigator.clipboard.writeText(btn.dataset.copy);
    } catch {
      window.prompt("", btn.dataset.copy);
      return;
    }
    btn.textContent = btn.dataset.done;
    if (status) status.textContent = btn.dataset.done;
    clearTimeout(timer);
    timer = setTimeout(() => {
      btn.textContent = btn.dataset.label;
      if (status) status.textContent = "";
    }, 2000);
  });
});
