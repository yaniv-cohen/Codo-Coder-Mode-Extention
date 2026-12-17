// codo_code_maxxing: better settings for CODO's code editor (Monaco).
// Runs inside the page ("world": "MAIN") so it can reach window.monaco.
(() => {
  const OPTIONS = {
    fontSize: 16,
    lineHeight: 24,
    automaticLayout: true,          // editor resizes itself when its box changes
    mouseWheelZoom: true,           // Ctrl + mouse wheel changes font size
    wordWrap: "on",
    bracketPairColorization: { enabled: true },
    guides: { bracketPairs: true, indentation: true },
    renderWhitespace: "boundary",   // shows indentation dots (useful in Python)
    smoothScrolling: true,
    cursorBlinking: "smooth",
    cursorSmoothCaretAnimation: "on",
    minimap: { enabled: false },
    stickyScroll: { enabled: false },
    scrollBeyondLastLine: false,
    padding: { top: 8 },
  };

  const tuned = new WeakSet();

  function tune() {
    const m = window.monaco;
    if (!m || !m.editor || typeof m.editor.getEditors !== "function") return;
    for (const ed of m.editor.getEditors()) {
      if (tuned.has(ed)) continue;
      try {
        // Skip the read-only example boxes in the instructions.
        if (ed.getOption(m.editor.EditorOption.readOnly)) { tuned.add(ed); continue; }
        ed.updateOptions(OPTIONS);
        ed.layout();
        tuned.add(ed);
      } catch (e) { /* ignore editors that are being destroyed */ }
    }
  }

  // CODO creates a new editor whenever you switch questions, so keep checking.
  setInterval(tune, 1000);
  tune();
})();
