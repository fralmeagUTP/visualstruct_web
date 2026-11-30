import os
from playwright.sync_api import expect, sync_playwright
base=os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5094")
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"),args=["--no-sandbox"])
 for prefix,route,op,variant,inputs in [
  ("graph","/graph/graph/recorridos","run_bfs","algorithm",{"#g-alg-field-start":"1"}),
  ("graph","/graph/graph/camino-minimo","run_dijkstra","algorithm",{"#g-alg-field-start":"1","#g-alg-field-end":"3"}),
  ("hash","/hash/hash_table","remove","operation",{"#hash-field-key":"4"}),
  ("hash","/hash/hash_table","destroy_table","operation",{})]:
  c=b.new_context();page=c.new_page();page.set_default_timeout(7500);page.goto(base+route+"?lang=en")
  page.on("dialog",lambda d:d.accept())
  def operate(o,**payload):
   path="/graph/graph" if prefix=="graph" else "/hash/hash_table"
   r=c.request.post(base+path+"/operate",data={"operation":o,"payload":payload})
   assert r.ok,r.json().get("message")
  if prefix=="graph":
   operate("create_graph",directed="false")
   operate("insert_edge",origin="1",target="2",weight="2")
   operate("insert_edge",origin="2",target="3",weight="3")
  else:
   operate("create_table",capacity="3")
   for key in (1,4,7):operate("insert",key=str(key),value=str(key*10))
  page.reload()
  page.locator(f"#{prefix}-{variant}-select").select_option(op)
  for k,v in inputs.items():page.locator(k).fill(v)
  page.locator(f"#{prefix}-sim-step").click()
  with page.expect_response(lambda r:r.request.method=="POST" and r.url.endswith("/operate")) as r:
   page.locator(f"#{prefix}-sim-play").click()
  assert r.value.ok,r.value.json().get("message")
  for _ in range(5):page.locator(f"#{prefix}-sim-next").click()
  if prefix == "graph":
   expect(page.locator("#graph-sim-status")).to_contain_text("Receive parameter")
   expect(page.locator("#graph-current-result") if page.locator("#graph-current-result").count() else page.locator(".graph-current-result")).to_contain_text("pending operation completion")
   expect(page.locator("#graph-invariant-view")).to_contain_text("No future result is asserted.")
  elif op == "remove":
   expect(page.locator("#hash-message-box")).to_have_text("Removed key '4'.")
   expect(page.locator("#hash-visual-state")).to_contain_text("Capacity: 3")
  else:
   expect(page.locator("#hash-message-box")).to_have_text("Table destroyed: the nodes and bucket array were freed.")
   expect(page.locator("#hash-visual-state")).to_contain_text("buckets points to the live array.")
  counter=page.locator(f"#{prefix}-sim-counter")
  source=page.locator("#op-pseudocode")
  raw=source.get_attribute("data-raw-code")
  old_counter=counter.inner_text()
  page.get_by_role("link",name="Español",exact=True).click()
  expect(counter).to_have_text(old_counter.replace("Step:", "Paso:"))
  assert raw==source.get_attribute("data-raw-code")
  for selector,value in inputs.items():assert page.locator(selector).input_value()==value
  if prefix=="hash":
   # Finish the actual C lesson and verify the operation against session state.
   while not page.locator("#hash-sim-next").is_disabled():page.locator("#hash-sim-next").click()
   expect(page.locator("#hash-visual-state")).to_contain_text("Capacidad: " + ("3" if op=="remove" else "0"))
  print("PASS",op,"active EN/ES lesson and unchanged C/input",flush=True)
  c.close()
