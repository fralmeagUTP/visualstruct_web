/* Local contract: help rendering never mutates the original trace or loses its current frame. */
const assert = require("node:assert/strict");
const fs = require("node:fs");
const vm = require("node:vm");
const nodes = new Map();
const locale = { vsLocale: "en" };
const listeners = new Map();
const document = {
  documentElement: { dataset: locale },
  addEventListener: (name, fn) => listeners.set(name, fn),
  getElementById: id => nodes.get(id)
};
const window = {};
vm.runInNewContext(fs.readFileSync("static/js/contextual_help.js", "utf8"), { window, document });
const { operation, frame } = window.ContextualHelp;
const modules = {
  seq: ["stack", "apilar", "Push", "top"],
  hier: ["avl", "insertar", "Insert", "heights"],
  graph: ["graph", "run_bfs", "Run BFS", "level by level"],
  hash: ["hash_table", "insert", "Insert or update", "bucket"],
  sorting: ["sorting_array", "burbuja", "Bubble Sort", "neighbors"]
};
for (const [prefix, [id, action, title, rule]] of Object.entries(modules)) {
  const element = { innerHTML: "" };
  nodes.set(prefix === "sorting" ? "sorting-pedagogy-narration" : prefix + "-pedagogy-summary", element);
  operation(prefix, {id}, action);
  assert.ok(element.innerHTML.includes(title));
  assert.ok(element.innerHTML.includes(rule));
  assert.match(element.innerHTML, /Rule to observe/);
  const state = {
    phase: {label: "<b>Cambiar valor</b>"}, concept: "assignment",
    narration: {basic: "Se asigna un valor. <b>No abre HTML.</b>"},
    variables: [{name: "nro", previous: 1, value: 2, changed: true}]
  };
  const snapshot = JSON.stringify(state);
  frame(prefix, state, "basic");
  assert.equal(JSON.stringify(state), snapshot);
  assert.match(element.innerHTML, /Current step.*Update a value/);
  assert.match(element.innerHTML, /nro: 1 → 2/);
  assert.match(element.innerHTML, /Original trace notes \(Spanish\).*<p lang="es">/);
  assert.doesNotMatch(element.innerHTML, /<b>/);
  locale.vsLocale = "es";
  listeners.get("visualstruct:locale-change")();
  assert.match(element.innerHTML, /Paso actual.*nro: 1 → 2/);
  assert.doesNotMatch(element.innerHTML, /Original trace notes/);
  locale.vsLocale = "en";
  listeners.get("visualstruct:locale-change")();
  assert.match(element.innerHTML, /Current step.*nro: 1 → 2/);
  const translated = { ...state, narration_en: { basic: "The new value is assigned. The variable holds 2." } };
  frame(prefix, translated, "basic");
  assert.match(element.innerHTML, /The variable holds 2/);
  assert.doesNotMatch(element.innerHTML, /Original trace notes/);
  frame(prefix, null);
  assert.ok(element.innerHTML.includes(title));
}
console.log("5 EN/ES contextual help module contracts passed.");
