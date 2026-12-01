(() => {
  const scriptEl = document.currentScript;
  const slug = scriptEl?.getAttribute("data-demo-slug") || "atelier-barbers";
  const name = scriptEl?.getAttribute("data-demo-name") || slug;

  // Prevent demo form submissions inside preview templates
  window.addEventListener(
    "submit",
    (event) => {
      event.preventDefault();
      event.stopImmediatePropagation();
    },
    true
  );

  function mountBar() {
    if (document.getElementById("mysalonify-demo-bar")) return;
    const nav = document.createElement("aside");
    nav.id = "mysalonify-demo-bar";
    nav.setAttribute("aria-label", "MySalonify Design-Navigation");
    nav.innerHTML =
      '<a class="ms-bar-back" href="/">&#8592; Alle Designs</a>' +
      '<span class="ms-bar-meta">Designvorschau &middot; <strong></strong></span>' +
      '<a class="ms-bar-cta" href="/start?design=' +
      encodeURIComponent(slug) +
      '">Dieses Design w&#228;hlen &#8594;</a>';

    const strong = nav.querySelector("strong");
    if (strong) strong.textContent = name;

    // Guarantee real top-level navigation bypassing any Framer SPA listener
    nav.addEventListener(
      "click",
      (event) => {
        const link = event.target.closest?.("a[href]");
        if (!link) return;
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) {
          event.stopImmediatePropagation();
          return;
        }
        event.preventDefault();
        event.stopImmediatePropagation();
        window.location.assign(link.getAttribute("href"));
      },
      true
    );

    document.body.appendChild(nav);
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", mountBar, { once: true });
  } else {
    mountBar();
  }

  // Re-ensure bar stays mounted after Framer hydration
  setTimeout(mountBar, 600);
  setTimeout(mountBar, 1800);
})();
