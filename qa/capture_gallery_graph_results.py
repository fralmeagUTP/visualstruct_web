"""Capture five real completed graph results from an isolated VisualStruct instance."""
import json, os
from pathlib import Path
from playwright.sync_api import expect, sync_playwright

base=os.environ.get("VISUALSTRUCT_QA_URL","http://127.0.0.1:5097")
out=Path(os.environ.get("VISUALSTRUCT_CAPTURE_DIR","/tmp/visualstruct-graph-captures"))
out.mkdir(parents=True,exist_ok=True)
edges=[(1,2,4),(1,3,2),(2,3,1),(2,4,5),(3,5,4),(4,5,2),(4,6,6),(5,6,3)]
cases=[("bfs","recorridos"),("dfs","recorridos"),("dijkstra","camino-minimo"),("prim","expansion-minima"),("kruskal","expansion-minima")]
with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"),args=["--no-sandbox"])
    actual={}
    for key,stage in cases:
        c=browser.new_context(viewport={"width":1150,"height":920},reduced_motion="reduce",device_scale_factor=2)
        page=c.new_page()
        page.goto(base+"/graph/graph/construccion?lang=es")
        def seed(operation,**payload):
            q=c.request.post(base+"/graph/graph/operate",data={"operation":operation,"payload":payload,"execution_mode":"normal"})
            assert q.ok and q.json()["success"],q.text()
        seed("create_graph",directed="false")
        for a,b,w in edges: seed("insert_edge",origin=str(a),target=str(b),weight=str(w))
        page.goto(base+f"/graph/graph/{stage}?algorithm=run_{key}&lang=es")
        expect(page.locator("#graph-algorithm-select")).to_have_value("run_"+key)
        if key!="kruskal": page.locator("#g-alg-field-start").fill("1")
        if key=="dijkstra": page.locator("#g-alg-field-end").fill("6")
        with page.expect_response(lambda r:r.request.method=="POST" and r.url.endswith("/operate")) as op:
            page.locator("#graph-sim-play").click()
        resp=op.value.json()
        assert resp["success"],resp
        result=resp["result"]
        if key=="bfs": assert result == [1,2,3,4,5,6],result
        if key=="dfs": assert result == [1,2,3,5,4,6],result
        if key=="dijkstra": assert result["path"]==[1,3,5,6] and result.get("distance_to_destination")==9,result
        if key in {"prim","kruskal"}:
            assert result["connected"] and result["total_weight"]==12, result
            actual_edges={(*sorted((u,v)),w) for u,v,w in result["mst_edges"]}
            assert actual_edges=={(2,3,1),(1,3,2),(4,5,2),(3,5,4),(5,6,3)},result
        # Use the application renderer with the validated completed C result.
        # Historic final trace decoration is omitted so the native renderer
        # draws visit numbers, the path edges or the returned tree.
        page.evaluate("""([state, operation, result]) => {
          state.last_operation = {...state.last_operation, name: operation};
          state.last_result = {...state.last_result, result};
          renderGraphState(state, document.querySelector("#graph-visual-state"));
        }""", [resp["visual_state"], "run_"+key, result])
        region=page.locator("#graph-visual-region")
        panel=page.locator("#graph-current-result")
        vis=page.locator("#graph-visual-state")
        if key in {"bfs","dfs"}:
            expect(vis.locator(".viz-graph-order")).to_have_count(6)
            expect(panel).to_contain_text(" -> ".join(map(str,result)))
        if key=="dijkstra":
            expect(vis.locator(".viz-graph-edge.traversal")).to_have_count(3)
            expect(panel).to_contain_text("1 → 3 → 5 → 6")
            expect(panel).to_contain_text("Peso total: 9")
        if key in {"prim","kruskal"}:
            expect(vis.locator(".viz-graph-edge.mst")).to_have_count(5)
            expect(panel).to_contain_text("Peso total: 12")
        print(key,result,flush=True)
        region.screenshot(path=str(out/(key+".png")),style="""
          #graph-visual-region > :not(#graph-visual-state):not(#graph-current-result) {display:none!important;}
          #graph-visual-region {display:grid!important; grid-template-columns:1fr 1fr!important; align-items:center!important; gap:8px!important; width:900px!important; max-width:100%!important; background:#fffef9!important; border:0!important; padding:14px!important; min-height:0!important;}
          #graph-visual-state {max-height:none!important; overflow:visible!important; min-height:0!important;}
          #graph-visual-state .viz-stage {min-height:0!important; max-height:none!important; overflow:visible!important;}
          #graph-visual-state .viz-graph-svg {height:300px!important; width:100%!important; min-width:0!important;}
          #graph-visual-state .viz-meta {font-size:17px!important;}
          #graph-current-result > p > strong {color:#134c49!important;}
          #graph-current-result {font-size:24px!important; margin:0!important; padding:12px!important; max-height:none!important;}
          #graph-current-result .graph-book-status {display:none!important;}
          #graph-current-result .viz-path-steps {display:grid!important; grid-template-columns:repeat(2,minmax(0,1fr)); gap:2px 8px;}
          #graph-current-result p {margin:4px 0;}
        """)
        actual[key]=result
        c.close()
    (out/"resultados.json").write_text(json.dumps(actual,indent=2)+"\n")
    browser.close()
