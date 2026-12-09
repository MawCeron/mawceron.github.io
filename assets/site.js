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

// 2. PROJECT FILTER TABS
const filterTabs = document.querySelectorAll(".filter-tab");
const projectCards = document.querySelectorAll(".project-card");
const featuredContainer = document.getElementById("featuredContainer");

filterTabs.forEach((tab) => {
  tab.addEventListener("click", () => {
    filterTabs.forEach((t) => {
      t.classList.remove("active");
      t.setAttribute("aria-selected", "false");
    });
    tab.classList.add("active");
    tab.setAttribute("aria-selected", "true");

    const filter = tab.dataset.filter;
    let visibleFeaturedCount = 0;

    projectCards.forEach((card) => {
      const categories = (card.dataset.categories || "").split(" ");
      const shouldShow = filter === "all" || categories.includes(filter);
      card.classList.toggle("hidden", !shouldShow);
      if (shouldShow && card.parentElement === featuredContainer) {
        visibleFeaturedCount++;
      }
    });

    featuredContainer.style.display = visibleFeaturedCount === 0 ? "none" : "grid";
  });
});

// 3. EXPANDABLE ARCHITECTURE & TEACHING NOTES ACCORDION
document.querySelectorAll(".notes-toggle").forEach((btn) => {
  btn.addEventListener("click", () => {
    const expanded = btn.getAttribute("aria-expanded") === "true";
    const drawer = btn.nextElementSibling;
    btn.setAttribute("aria-expanded", String(!expanded));
    if (drawer) drawer.classList.toggle("open", !expanded);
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
