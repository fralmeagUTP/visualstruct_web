"""Keyboard, reduced motion, locale links and manifest smoke against an isolated app."""
import os
import re
from playwright.sync_api import expect, sync_playwright

BASE=os.environ.get("VISUALSTRUCT_QA_URL","http://127.0.0.1:5096")

with sync_playwright() as p:
    browser=p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"),args=["--no-sandbox"])
    for viewport in ({"width":1366,"height":900},{"width":390,"height":844},{"width":360,"height":800}):
        for locale in ("es","en"):
            en=locale=="en"
            context=browser.new_context(viewport=viewport,reduced_motion="reduce")
            page=context.new_page()
            page.goto(BASE+"/?lang="+locale)
            expect(page.locator("html")).to_have_attribute("lang",locale)
            expect(page.get_by_role("heading",name="Data Structures Visualizer" if en else "Visualizador Web de Estructuras de Datos")).to_be_visible()
            expect(page.locator("[data-gallery-controls], [data-gallery-next], [data-gallery-prev]")).to_have_count(0)
            expect(page.locator("[data-slide]")).to_have_count(19)
            toggle=page.locator("[data-gallery-toggle]")
            expect(toggle).to_have_accessible_name("Resume gallery" if en else "Reanudar galería")
            columns=page.locator(".vh-modules-grid").evaluate("e => getComputedStyle(e).gridTemplateColumns.split(' ').length")
            assert columns == (1 if viewport["width"] <= 700 else 5)
            titles=page.locator(".vh-module h3").all_text_contents()
            assert titles == (["Sorting","Sequential structures","Hierarchical structures","Graphs","Hash tables"] if en else ["Ordenamiento","Estructuras secuenciales","Estructuras jerárquicas","Grafos","Tablas hash"])
            for ix in range(19):
                visible=page.locator("[data-slide]:not([hidden])")
                expect(visible).to_have_count(1)
                asset=visible.locator("img")
                expect(asset).to_have_attribute("alt",re.compile(r"\S"))
                assert asset.evaluate("(img) => img.complete && img.naturalWidth > 0")
                toggle.press("ArrowRight")
            expect(page.locator("[data-gallery-counter]")).to_have_text("01 / 19")
            if viewport["width"]<500:
                page.locator(".vh-mobile-menu summary").press("Enter")
                menu=page.locator(".vh-mobile-menu nav")
            else:
                menu=page.locator(".vh-main-links")
            expect(menu).to_be_visible()
            expect(menu.get_by_role("link",name="Help" if en else "Ayuda")).to_have_attribute("href",re.compile(rf"\?lang={locale}$"))
            assert page.locator("body").evaluate("(body) => body.scrollWidth <= window.innerWidth + 1")
            expect(page.locator(".vh-footer .vh-universidad")).to_have_text("Universidad Tecnológica de Pereira")
            page.locator(".vh-module").first.click()
            expect(page.locator("html")).to_have_attribute("lang",locale)
            manifest=context.request.get(BASE+"/manifest.webmanifest")
            assert manifest.ok and len(manifest.json()["icons"])==4
            print("PASS",viewport["width"],locale,"19 slides, keyboard, reduced motion, nav, branding, language-preserving module links and manifest",flush=True)
            context.close()
    context=browser.new_context(viewport={"width":390,"height":844},has_touch=True,reduced_motion="no-preference")
    page=context.new_page()
    page.clock.install()
    page.goto(BASE+"/?lang=es")
    counter=page.locator("[data-gallery-counter]")
    toggle=page.locator("[data-gallery-toggle]")
    expect(counter).to_have_text("01 / 19")
    page.clock.fast_forward(3100)
    expect(counter).to_have_text("02 / 19")
    toggle.tap()
    expect(toggle).to_have_accessible_name("Reanudar galería")
    page.clock.fast_forward(3500)
    expect(counter).to_have_text("02 / 19")
    toggle.tap()
    page.clock.fast_forward(3100)
    expect(counter).to_have_text("03 / 19")
    print("PASS autoplay, touch pause and resume without a visible button row",flush=True)
    browser.close()
