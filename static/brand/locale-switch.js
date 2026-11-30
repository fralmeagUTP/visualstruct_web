(() => {
  function ready() {
    const doc = document.documentElement;
    const chooser = document.querySelector(".vh-languages");
    if (!chooser) return;
    const execution = Boolean(document.getElementById("didactic-context"));
    let requestId = 0;
    const targets = [
      ".vh-header", ".vh-header .vh-brand", ".vh-header .vh-main-links", ".vh-header .vh-mobile-menu nav",
      ".vh-header .vh-mobile-menu summary", ".vh-header .vh-instituciones", ".vh-header .vh-instituciones img",
      ".vh-languages", ".vh-nav", ".vh-footer .vh-groups",
      ".vh-footer figcaption", ".vh-header nav a", ".vh-languages a",
      ".site-nav", "#didactic-context label span", "#didactic-mode-switch",
      "#didactic-mode-help", "#export-jpg-controls", ".nav-export-option",
      "#export-jpg-controls select", "#export-jpg-controls option",
      "#export-jpg-help", "#export-visual-jpg-btn",
    ];
    // Copy the translated shell without replacing any input, listener, or
    // runtime node. This intentionally does not translate legacy trace text.
    function copyShell(source) {
      for (const selector of targets) {
        const from = source.querySelectorAll(selector);
        const to = document.querySelectorAll(selector);
        if (from.length !== to.length) continue;
        from.forEach((fresh, i) => {
          const current = to[i];
          for (const attr of ["aria-label", "aria-current", "lang", "alt"]) {
            const localized = fresh.getAttribute(attr);
            if (localized === null) current.removeAttribute(attr);
            else current.setAttribute(attr, localized);
          }
          if (fresh.matches("a") && !fresh.closest(".vh-languages")) {
            const url = new URL(fresh.getAttribute("href"), location.href);
            if (url.origin === location.origin) current.setAttribute("href", url.href);
          }
          const copy = Array.from(fresh.childNodes).filter(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
          const existing = Array.from(current.childNodes).filter(n => n.nodeType === Node.TEXT_NODE && n.data.trim());
          if (copy.length === existing.length) {
            existing.forEach((node, j) => { node.data = copy[j].data; });
          }
        });
      }
    }
    function copyStaticLeaves(source) {
      const eligible = element => !element.closest("pre, code, textarea, [contenteditable], [role=img]");
      const map = new Map();
      const duplicates = new Set();
      for (const element of source.querySelectorAll("[data-vs-static]")) {
        if (!eligible(element)) continue;
        const key = element.dataset.vsStatic;
        if (map.has(key)) duplicates.add(key);
        map.set(key, element);
      }
      const all = Array.from(document.querySelectorAll("[data-vs-static]"));
      const counts = new Map();
      for (const node of all) {
        if (eligible(node)) counts.set(node.dataset.vsStatic, (counts.get(node.dataset.vsStatic) || 0) + 1);
      }
      for (const current of all) {
        if (!eligible(current)) continue;
        const key = current.dataset.vsStatic;
        const next = map.get(key);
        if (counts.get(key) !== 1 || duplicates.has(key) || !next || next.tagName !== current.tagName) continue;
        for (const attr of ["aria-label", "aria-valuetext", "title", "placeholder", "alt", "lang"]) {
          if (current.hasAttribute(attr) && next.hasAttribute(attr)) {
            current.setAttribute(attr, next.getAttribute(attr));
          }
        }
        if (current.matches("a[href]") && next.matches("a[href]")) {
          const target = new URL(next.getAttribute("href"), location.href);
          if (target.origin === location.origin) current.setAttribute("href", target.href);
        }
        // Only explicitly marked leaf text, never child code/icons or raw values.
        if (!current.childElementCount && !next.childElementCount && !current.matches("input, select, option, output")) {
          current.textContent = next.textContent;
        }
      }
    }
    function remember(locale) {
      const prefix = (doc.dataset.vsPrefix || "/").split("/").map(encodeURIComponent).join("/");
      const secure = location.protocol === "https:" ? "; Secure" : "";
      try {
        document.cookie = "vs_language=" + locale + "; Path=" + prefix +
          "; Max-Age=31536000; SameSite=Lax" + secure;
      } catch {}
    }
    function updateLinks() {
      for (const link of chooser.querySelectorAll("a[hreflang]")) {
        const url = new URL(location.href);
        url.searchParams.set("lang", link.hreflang);
        link.href = url.href;
      }
    }
    updateLinks();
    chooser.addEventListener("click", async event => {
      const link = event.target.closest("a[hreflang]");
      if (!link || event.defaultPrevented || event.button !== 0 ||
          event.ctrlKey || event.metaKey || event.shiftKey || event.altKey) return;
      const locale = link.hreflang;
      if (!["es","en"].includes(locale)) return;
      // Capture parameters and hash as they are at click time.
      updateLinks();
      if (!execution) { remember(locale); return; }
      event.preventDefault();
      const id = ++requestId;
      if (doc.dataset.vsLocale === locale) { remember(locale); return; }
      try {
        const url = new URL(link.href);
        const response = await fetch(url.href, { credentials: "same-origin" });
        if (!response.ok || new URL(response.url).origin !== location.origin) throw Error("locale");
        const source = new DOMParser().parseFromString(await response.text(), "text/html");
        if (id !== requestId) return;
        if (source.documentElement.dataset.vsLocale !== locale || !source.querySelector(".vh-languages")) throw Error("locale");
        copyShell(source);
        copyStaticLeaves(source);
        doc.dataset.vsLocale = locale;
        doc.lang = source.documentElement.lang || locale;
        document.title = source.title;
        const live = document.getElementById("vs-language-status");
        if (live) live.textContent = "";
        history.replaceState(history.state, "", url.href);
        remember(locale);
        updateLinks();
        document.dispatchEvent(new CustomEvent("visualstruct:locale-change", { detail: { locale } }));
      } catch {
        if (id !== requestId) return;
        const live = document.getElementById("vs-language-status");
        if (live) live.textContent = doc.dataset.vsLocale === "en"
          ? "Could not change language. Your operation was preserved."
          : "No se pudo cambiar el idioma. La operación se conservó.";
      }
    });
  }
  document.addEventListener("DOMContentLoaded", ready, { once:true });
})();
