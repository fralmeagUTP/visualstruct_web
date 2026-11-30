(() => {
  function ready() {
    const group = document.getElementById("didactic-context");
    const control = document.getElementById("didactic-mode-switch");
    if (!group || !control) return;

    const graphPhase = document.getElementById("graph-controls")?.dataset.activePhase;
    const selection = [
      [window.SEQ_VIEW_MODEL, "operation-select"],
      [window.HIER_VIEW_MODEL, "operation-select"],
      [window.GRAPH_VIEW_MODEL, graphPhase === "construccion" ? "graph-operation-select" : "graph-algorithm-select"],
      [window.HASH_VIEW_MODEL, "hash-operation-select"],
      [window.SORTING_VIEW_MODEL, "sorting-algorithm"],
    ].find(([model]) => Boolean(model));
    if (!selection) return;
    const [model, id] = selection;
    const select = document.getElementById(id);
    const source = model.didactic?.operations || {};
    function sync() {
      const code = select?.value && !select?.selectedOptions[0]?.disabled &&
        Object.hasOwn(source, select.value) && source[select.value];
      const hasCode = typeof code === "string" && code.trim().length > 0 &&
        !/^(?:\/\*\s*)?(?:código\s+c|contenido didáctico)\s+no disponible/i.test(code.trim());
      group.hidden = !hasCode;
      control.disabled = !hasCode;
      document.documentElement.dataset.codeOption = hasCode ? "available" : "unavailable";
    }
    select?.addEventListener("change", sync);
    document.addEventListener("change", sync);
    // Examples may update the selected operation programmatically.
    const observer = new MutationObserver(sync);
    if (select) observer.observe(select, { childList: true, subtree: true, attributes: true, attributeFilter: ["disabled", "selected"] });
    const codePanel = document.querySelector("#op-pseudocode, #sorting-code");
    if (codePanel) observer.observe(codePanel, { childList: true, subtree: true });
    sync();
  }
  document.addEventListener("DOMContentLoaded", ready, { once: true });
})();
