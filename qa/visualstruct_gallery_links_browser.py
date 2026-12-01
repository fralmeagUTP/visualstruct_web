"""Browser coverage for the nineteen direct gallery links and full module artwork."""
import os
from urllib.parse import parse_qs, urlsplit
from playwright.sync_api import expect, sync_playwright

base = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5097")
targets = [
    ("/sequential/stack",None),("/sequential/queue",None),("/sequential/priority_queue",None),
    ("/hierarchical/avl",None),("/hierarchical/abb",None),("/hierarchical/red_black",None),
    ("/hierarchical/binary_heap",None),("/sequential/linked_list",None),("/sequential/circular_list",None),
    ("/sequential/sublist",None),("/hash/hash_table",None),("/graph/graph/construccion",None),
    ("/graph/graph/recorridos","run_bfs"),("/graph/graph/recorridos","run_dfs"),
    ("/graph/graph/camino-minimo","run_dijkstra"),("/graph/graph/camino-minimo","run_bellman_ford"),
    ("/graph/graph/expansion-minima","run_prim"),("/graph/graph/expansion-minima","run_kruskal"),
    ("/sorting/visualizador",None),
]

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"),args=["--no-sandbox"])
    for locale,width in (("es",390),("en",1366)):
        page=browser.new_page(viewport={"width":width,"height":844},reduced_motion="reduce",has_touch=width<500)
        page.goto(base+"/?lang="+locale)
        slides=page.locator("[data-slide]")
        expect(slides).to_have_count(19)
        for i,(path,alg) in enumerate(targets):
            a=slides.nth(i).locator(".vh-slide-open")
            url=a.get_attribute("href")
            assert url, i
            parsed=urlsplit(url)
            assert parsed.path==path, (url,path)
            args=parse_qs(parsed.query)
            assert args.get("lang")==[locale],args
            assert args.get("algorithm")==([alg] if alg else None),args
            response=page.request.get(base+url)
            assert response.ok, (response.status,url)
        tiles=page.locator(".vh-module img")
        assert tiles.count()==5
        for tile in tiles.all():
            tile.scroll_into_view_if_needed()
            tile.evaluate("(img)=>img.decode()")
            assert tile.evaluate("""img => { const r=img.getBoundingClientRect(), cs=getComputedStyle(img);
                return img.naturalWidth===img.naturalHeight && Math.abs(r.width-r.height)<1 && cs.objectFit==='contain';
            }""")
        grid=page.locator(".vh-modules-grid").evaluate("el => getComputedStyle(el).gridTemplateColumns.split(' ').length")
        assert grid==(1 if width<700 else 5),grid
        assert page.locator("body").evaluate("el=>el.scrollWidth<=window.innerWidth+1")
        toggle=page.locator("[data-gallery-toggle]")
        for _ in range(17): toggle.press("ArrowRight")
        posts=[]
        page.on("request",lambda r: posts.append(r.url) if r.method=="POST" else None)
        page.locator("[data-slide]:not([hidden]) .vh-slide-open").click()
        expect(page.locator("#graph-algorithm-select")).to_have_value("run_kruskal")
        assert not posts,posts
        for phase,algo in (("recorridos","run_dfs"),("camino-minimo","run_bellman_ford"),("expansion-minima","run_prim")):
            page.goto(base+f"/graph/graph/{phase}?algorithm={algo}&lang={locale}")
            expect(page.locator("#graph-algorithm-select")).to_have_value(algo)
        page.goto(base+f"/graph/graph/recorridos?algorithm=run_prim&lang={locale}")
        expect(page.locator("#graph-algorithm-select")).to_have_value("run_bfs")
        assert not posts,posts
        print(f"PASS {locale} {width}: 19 links, 5 uncropped tiles, real Open click, algorithm selection and invalid fallback",flush=True)
        page.close()
    browser.close()
