"""Collect visible sequential UI literals from candidate Chromium, excluding raw code."""
import json, os, threading
from pathlib import Path
from playwright.sync_api import sync_playwright
from werkzeug.serving import make_server
from app import create_app
from sequential_bilingual_browser import CASES

NON_INSERTION = {
 'stack': ('desapilar', {}),
 'queue': ('desencolar', {}),
 'priority_queue': ('desencolar', {}),
 'linked_list': ('buscar_elemento', {'value':'44'}),
 'circular_list': ('buscar_posiciones', {'value':'45'}),
 'sublist': ('eliminar_padre', {'parent':'46'}),
}

EXTRACT = """() => {
 const root=document.querySelector('.sequential-learning-shell');
 const out=[];
 const tw=document.createTreeWalker(root, NodeFilter.SHOW_TEXT);
 for(let n=tw.nextNode();n;n=tw.nextNode()){
   const e=n.parentElement;
   if(e.closest('pre, code, script, style, input, [hidden], details:not([open])') || !e.getClientRects().length) continue;
   for(const s of n.data.split(/\\s{2,}|\\n/g)) { const t=s.trim(); if(t) out.push(t); }
 }
 return [...new Set(out)];
}"""

def main():
 server=make_server('127.0.0.1',0,create_app())
 threading.Thread(target=server.serve_forever,daemon=True).start()
 bases=[]
 try:
  with sync_playwright() as p:
   browser=p.chromium.launch(executable_path=os.environ.get('VISUALSTRUCT_CHROME'))
   for sid,_,op,_,inputs in CASES:
    page=browser.new_page()
    page.goto(f'http://127.0.0.1:{server.server_port}/sequential/{sid}?lang=en')
    page.locator('#operation-select').select_option(op)
    for key,value in inputs.items():page.locator('#field-'+key).fill(value)
    if os.environ.get('VISUALSTRUCT_NON_INSERTION'):
     with page.expect_response(lambda r:r.request.method=='POST' and r.url.endswith('/operate')) as seed:
      page.locator('#seq-sim-execute').click()
     assert seed.value.status==200 and seed.value.json()['success']
     op, inputs=NON_INSERTION[sid]
     page.locator('#operation-select').select_option(op)
     for key,value in inputs.items():page.locator('#field-'+key).fill(value)
    page.locator('#seq-step-mode').click()
    with page.expect_response(lambda r:r.request.method=='POST' and r.url.endswith('/operate')) as operation:
     page.locator('#seq-sim-execute').click()
    assert operation.value.status==200 and operation.value.json()['success']
    for selector in ('.seq-understand .seq-pilot-toggle', '.seq-understand summary', '.seq-reflect .seq-pilot-toggle'):
     item=page.locator(selector).first
     if item.is_visible() and (item.get_attribute('aria-expanded')=='false' or item.evaluate("e=>e.tagName==='SUMMARY'&&!e.parentElement.open")):item.click()
    snapshots={'start':page.evaluate(EXTRACT)}
    for i in range(int(os.environ.get("VISUALSTRUCT_TRACE_STEPS", "28"))):
     button=page.locator('#seq-sim-step')
     if not button.is_visible() or not button.is_enabled():break
     button.click()
     skip=page.locator('#seq-prediction-skip')
     if skip.is_visible():skip.click()
     snapshots[f'step_{i+1}']=page.evaluate(EXTRACT)
    row={'id':sid,'operation':op,'trace_steps':len(operation.value.json()['execution_trace']['steps']),'snapshot':snapshots}
    print(json.dumps(row,ensure_ascii=False),flush=True)
    page.close()
   browser.close()
 finally:server.shutdown()

if __name__=='__main__':main()
