// Language switch shared by both AIS pages. The English text lives in the HTML; each page
// defines window.AIS_ES with the Spanish strings for its [data-i18n] elements. The <head>
// already set <html lang> from ?lang=, the saved choice or the browser, before first paint.
(function () {
  var root = document.documentElement, ES = window.AIS_ES || {}, btn = document.getElementById("lang");
  var meta = document.querySelector('meta[name="description"]');
  var en = { title: document.title, description: meta.content };

  function each(sel, fn) { document.querySelectorAll(sel).forEach(fn); }

  function apply(lang) {
    root.lang = lang;
    var es = lang === "es";
    each("[data-i18n]", function (el) {
      if (el.dataset.en == null) el.dataset.en = el.innerHTML;
      el.innerHTML = es ? ES[el.dataset.i18n] : el.dataset.en;
    });
    // data-i18n-attr="aria-label:key alt:key"
    each("[data-i18n-attr]", function (el) {
      el.dataset.i18nAttr.split(" ").forEach(function (pair) {
        var p = pair.split(":"), name = p[0], store = "en" + name.replace(/\W/g, "");
        if (el.dataset[store] == null) el.dataset[store] = el.getAttribute(name);
        el.setAttribute(name, es ? ES[p[1]] : el.dataset[store]);
      });
    });
    each("[data-href-es]", function (el) {
      if (el.dataset.hrefEn == null) el.dataset.hrefEn = el.getAttribute("href");
      el.setAttribute("href", es ? el.dataset.hrefEs : el.dataset.hrefEn);
    });
    document.title = es && ES.title ? ES.title : en.title;
    meta.content = es && ES.description ? ES.description : en.description;
    btn.textContent = es ? "EN" : "ES";
    btn.setAttribute("aria-label", es ? "Read in English" : "Leer en español");
    btn.lang = es ? "en" : "es";
    document.dispatchEvent(new CustomEvent("ais:lang", { detail: lang }));
  }

  btn.addEventListener("click", function () {
    var next = root.lang === "es" ? "en" : "es";
    try { localStorage.setItem("ais-lang", next); } catch (e) {}
    apply(next);
  });

  // ?lang= has done its job once it set the language; keep the address clean.
  if (/[?&]lang=/.test(location.search)) history.replaceState(null, "", location.pathname + location.hash);
  window.AIS_LANG = function () { return root.lang === "es" ? "es" : "en"; };
  apply(window.AIS_LANG());
})();
