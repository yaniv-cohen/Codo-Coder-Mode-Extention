// codo_code_maxxing: adds a toggle button on CODO task pages.
(() => {
  const KEY = "codo-max-on";
  const root = document.documentElement;

  function relayout() {
    // Let the Monaco editor re-measure itself after the layout changes.
    setTimeout(() => window.dispatchEvent(new Event("resize")), 60);
    setTimeout(() => window.dispatchEvent(new Event("resize")), 400);
  }

  function setMax(on) {
    root.classList.toggle("codo-max", on);
    const btn = document.getElementById("codo-max-btn");
    if (btn) {
      btn.textContent = on ? "⤡" : "⤢";
      const tip = on ? "Restore layout (Alt+M)" : "Maximize code area (Alt+M)";
      btn.dataset.tip = tip;
      btn.setAttribute("aria-label", tip);
    }
    try { localStorage.setItem(KEY, on ? "1" : "0"); } catch (e) {}
    relayout();
  }

  function toggle() { setMax(!root.classList.contains("codo-max")); }

  function addButton() {
    if (document.getElementById("codo-max-btn")) return;
    if (!document.querySelector('[aria-label="Questionnaire View"]')) return;
    const btn = document.createElement("button");
    btn.id = "codo-max-btn";
    btn.addEventListener("click", toggle);
    document.body.appendChild(btn);
    let saved = false;
    try { saved = localStorage.getItem(KEY) === "1"; } catch (e) {}
    setMax(saved);
  }

  // Keyboard shortcut: Alt+M
  document.addEventListener("keydown", (e) => {
    if (e.altKey && (e.key === "m" || e.key === "M" || e.code === "KeyM")) {
      if (document.getElementById("codo-max-btn")) {
        e.preventDefault();
        toggle();
      }
    }
  });

  // The site is a single-page app, so wait for the task view to appear.
  addButton();
  new MutationObserver(() => {
    const view = document.querySelector('[aria-label="Questionnaire View"]');
    const btn = document.getElementById("codo-max-btn");
    if (view && !btn) addButton();
    if (!view && btn) { btn.remove(); root.classList.remove("codo-max"); }
  }).observe(document.body, { childList: true, subtree: true });
})();
