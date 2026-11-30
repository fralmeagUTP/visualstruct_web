import os
from playwright.sync_api import expect, sync_playwright
base=os.environ.get("VISUALSTRUCT_QA_URL","http://127.0.0.1:5095")
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"),args=["--no-sandbox"])
 for language in ("es","en"):
  for step_mode in (False,True):
   c=b.new_context();page=c.new_page();page.set_default_timeout(8000)
   page.goto(base+"/graph/graph/expansion-minima?lang="+language)
   def operate(op,**payload):
    r=c.request.post(base+"/graph/graph/operate",data={"operation":op,"payload":payload})
    assert r.ok,r.json().get("message")
   operate("create_graph",directed="false")
   for x,y,w in ((1,2,9),(1,3,1),(3,2,2)):
    operate("insert_edge",origin=str(x),target=str(y),weight=str(w))
   page.reload()
   page.locator("#graph-algorithm-select").select_option("run_prim")
   page.locator("#g-alg-field-start").fill("1")
   if step_mode:page.locator("#graph-sim-step").click()
   with page.expect_response(lambda r:r.request.method=="POST" and r.url.endswith("/operate")) as r:
    page.locator("#graph-sim-play").click()
   response=r.value.json()
   assert response["success"],response.get("message")
   if step_mode:
    page.locator("#graph-sim-next").click()
    page.evaluate(r"""async () => {const btn=document.querySelector("#graph-sim-next"); const counter=document.querySelector("#graph-sim-counter"); for(let i=0;i<1300;i++){const m=counter.textContent.match(/(\d+)\/(\d+)/); if(m && m[1]===m[2] && m[2]!=="0")return; btn.click(); await new Promise(r=>setTimeout(r,0)); } throw Error(counter.textContent);}""")
   card=page.locator(".graph-current-result")
   rows=card.locator(".viz-path-steps p").all_inner_texts()
   assert len(rows)==2 and rows[0].startswith("1 - 3") and rows[1].startswith("3 - 2"), rows
   assert card.get_by_text("Aristas en orden de selección." if language=="es" else "Edges in selection order.").count()==1
   result=response["result"]
   assert result["mst_edges"]==[[3,2,2],[1,3,1]], result
   assert result["mst_selection_edges"]==[[1,3,1],[3,2,2]] and result["total_weight"]==3, result
   assert "3->2(2) 1->3(1) | costo=3" in response["console_stdout"], response["console_stdout"]
   print(language, "step" if step_mode else "normal", "PASS", rows, flush=True)
   c.close()
 c=b.new_context();page=c.new_page();page.set_default_timeout(20000)
 page.goto(base+"/graph/graph/expansion-minima?lang=es")
 def seed(op, **payload):
  r=c.request.post(base+"/graph/graph/operate",data={"operation":op,"payload":payload,"execution_mode":"normal"})
  assert r.ok,r.text()
 seed("create_graph",directed="false")
 for v in range(1,11):seed("insert_vertex",vertex=str(v))
 for start,end,weight in ((5,1,6),(10,2,8),(4,3,2),(8,4,2),(6,5,1),(10,7,1),(5,8,3),(1,9,6),(3,10,2),(6,7,18),(5,7,11),(7,2,9),(6,4,5),(5,4,10),(8,9,15),(1,10,20),(9,10,18),(8,10,5),(4,10,20)):
  seed("insert_edge",origin=str(start),target=str(end),weight=str(weight))
 page.reload();page.locator("#graph-algorithm-select").select_option("run_prim");page.locator("#g-alg-field-start").fill("6")
 with page.expect_response(lambda r:r.request.method=="POST" and r.url.endswith("/operate")) as res:
  page.locator("#graph-sim-play").click()
 data=res.value.json()
 assert data["success"] and data["execution_trace"] is None and data["result"]["total_weight"]==31
 summary=page.locator("#graph-pedagogy-summary")
 expect(summary).to_contain_text("Resultado normal sin traza:")
 expect(page.locator('#graph-sim-status')).to_contain_text('supera 4000 eventos')
 posted=[]
 page.on("request",lambda req:posted.append(req.url) if req.method=="POST" else None)
 page.locator('.vh-languages a[hreflang=en]').click()
 expect(summary).to_contain_text("Normal result without a trace:")
 expect(page.locator('#graph-sim-status')).to_contain_text('exceeds 4,000 events')
 assert not posted
 print("large fixture: weight 31, no trace invented, no POST on live EN/ES language change",flush=True)
 b.close()
