import os
from playwright.sync_api import sync_playwright, expect
base=os.environ.get('VISUALSTRUCT_QA_URL', 'http://127.0.0.1:5076')
with sync_playwright() as p:
 b=p.chromium.launch(executable_path=os.environ.get('VISUALSTRUCT_QA_CHROMIUM'),args=['--no-sandbox'])
 for width in (1366,390):
  c=b.new_context(viewport={'width':width,'height':850},reduced_motion='reduce',has_touch=width<500)
  page=c.new_page()
  page.goto(base+'/graph/graph/construccion')
  def graph(op, **payload):
   response=c.request.post(base+'/graph/graph/operate',data={'operation':op,'payload':payload})
   assert response.ok and response.json()['success']
  graph('create_graph', directed='false')
  for u,v in [(1,2),(1,3),(3,4)]:
   graph('insert_edge',origin=str(u),target=str(v),weight='2')
  page.goto(base+'/graph/graph/recorridos?lang=es&clase=1#graph-visual-title',wait_until='networkidle')
  page.locator('#graph-algorithm-select').select_option('run_bfs')
  page.locator('#g-alg-field-start').fill('1')
  page.locator('#graph-sim-step').click()
  with page.expect_response(lambda r:r.request.method=='POST' and r.url.endswith('/operate')) as operation:
   page.locator('#graph-sim-play').click()
  assert operation.value.json()['success']
  page.locator('#graph-sim-next').click()
  counter=page.locator('#graph-sim-counter')
  expect(counter).to_have_text(__import__('re').compile(r'^Paso: [1-9]\d*/[1-9]'))
  page.locator('#didactic-mode-switch').check()
  zoom=page.locator('.classroom-view-tools output')
  page.locator('.classroom-view-tools').get_by_role('button',name='+',exact=True).click()
  expect(zoom).to_have_text('110%')
  if width<500: page.locator('[data-graph-tab=code]').click()
  active_tab=page.locator('.graph-primary-workspace').get_attribute('data-active-tab')
  prev=counter.inner_text()
  page.evaluate("window.__qaTransfer = 'same-document'")
  form=page.locator('#g-alg-field-start').input_value()
  geometry = """e=>Array.from(e.querySelectorAll('svg circle, svg line, svg path')).map(
    node=>[node.tagName,...['cx','cy','r','x1','x2','y1','y2','d'].map(name=>node.getAttribute(name))])"""
  visual=page.locator('#graph-visual-state').evaluate(geometry)
  assert visual, 'no graph geometry'
  code=page.locator('#op-pseudocode').inner_text()
  posts=[]
  page.on('request',lambda request: posts.append(request.url) if request.method=='POST' else None)
  page.get_by_role('link',name='English',exact=True).click()
  expect(page.locator('html')).to_have_attribute('data-vs-locale','en')
  expect(page.locator('html')).to_have_attribute('lang','en')
  expect(zoom).to_have_text('110%')
  assert page.locator('#didactic-mode-switch').is_checked()
  assert page.locator('.graph-primary-workspace').get_attribute('data-active-tab')==active_tab
  expect(counter).to_have_text(prev.replace('Paso:','Step:'))
  assert page.evaluate('window.__qaTransfer')=='same-document'
  assert page.locator('#g-alg-field-start').input_value()==form
  assert page.locator('#graph-algorithm-select').input_value()=='run_bfs'
  assert page.locator('#graph-visual-state').evaluate(geometry)==visual
  assert page.locator('#op-pseudocode').inner_text()==code
  assert '#graph-visual-title' in page.url and 'clase=1' in page.url
  assert not posts, posts
  expect(page.get_by_role('checkbox',name='Show code and technical details')).to_be_visible()
  page.goto(base+'/help/manual')
  expect(page.locator('html')).to_have_attribute('lang','en')
  page.get_by_role('link',name='Español',exact=True).click()
  expect(page.locator('html')).to_have_attribute('lang','es')
  print(width,'BFS conserva entrada, paso, C, grafo y documento al traducir; sin nuevo POST. Preferencia persiste a Ayuda.')
  c.close()
 b.close()
