const fs = require('node:fs');
const vm = require('node:vm');
const assert = require('node:assert/strict');
const {resolve} = require('node:path');
const root = resolve(__dirname,'../static/js');
const context = vm.createContext({document:{addEventListener(){}},window:{}});
for (const file of ['graph_layout.js','graph.js']) {
  vm.runInContext(fs.readFileSync(resolve(root,file),'utf8'),context);
}
context.gAdaptiveGraphPositions ??= context.window.gAdaptiveGraphPositions;
const {prim,kruskal} = JSON.parse(fs.readFileSync(process.argv[2],'utf8'));
const asKey = ([a,b]) => [a,b].sort((a,b)=>a-b).join('-');
const rows = html => Array.from(html.matchAll(/<p>(-?\d+) - (-?\d+) \(peso (-?\d+)\)<\/p>/g),
  m=>m.slice(1).map(Number));
function check(state,expected) {
  const html=context.formatGraphResult(state);
  const svg=context.renderGraphSvg(state,null,null);
  assert.deepEqual(rows(html),expected);
  assert.match(html,/Peso total:<\/strong> 31/);
  const highlighted=Array.from(svg.matchAll(
    /data-graph-source="(\d+)" data-graph-target="(\d+)" [^>]*class="viz-graph-edge mst"/g),
    m=>asKey([+m[1],+m[2]])).sort();
  assert.deepEqual(highlighted,state.last_result.result.mst_edges.map(asKey).sort());
  return {html,svg};
}
const p=check(prim,[[6,5,1],[5,8,3],[8,4,2],[4,3,2],[3,10,2],[10,7,1],[5,1,6],[1,9,6],[10,2,8]]);
assert.match(p.html,/Aristas en orden de selección/);
const k=check(kruskal,kruskal.last_result.result.mst_edges);
assert.doesNotMatch(k.html,/Aristas en orden de selección/);
const legacy=structuredClone(prim);
delete legacy.last_result.result.mst_selection_edges;
const old=check(legacy,legacy.last_result.result.mst_edges);
assert.equal(old.svg,p.svg);
assert.doesNotMatch(old.html,/Aristas en orden de selección/);
console.log('PASS: Prim selection order, identical SVG, unchanged Kruskal, safe legacy display.');
