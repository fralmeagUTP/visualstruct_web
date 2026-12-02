"""Run against a local VisualStruct server to verify uncropped module artwork."""
import os
from pathlib import Path
from playwright.sync_api import sync_playwright

BASE = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5097")
MODULES = {"sequential": 6, "hierarchical": 4, "graph": 4, "hash": 1, "sorting": 1}
CHECK = """img => {
    const frame = img.parentElement, cs = getComputedStyle(img);
    const box = frame.getBoundingClientRect(), art = img.getBoundingClientRect();
    return {height: box.height, width: box.width, fit: cs.objectFit,
        transform: cs.transform, loaded: img.complete && img.naturalWidth > 0
            && img.naturalHeight > 0, bounded: art.left >= box.left - 1 &&
            art.top >= box.top - 1 && art.right <= box.right + 1 &&
            art.bottom <= box.bottom + 1 && box.right <= innerWidth + 1,
        links: Array.from(frame.closest('article').querySelectorAll('a[href]'))
            .some(a => a.getBoundingClientRect().width > 0)};
}"""

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM","/usr/bin/chromium"), args=["--no-sandbox"])
    cases = 0
    for width in (360, 390, 1366):
        page = browser.new_page(viewport={"width": width, "height": 900}, reduced_motion="reduce")
        for locale in ("es", "en"):
            for module, count in MODULES.items():
                response = page.goto(f"{BASE}/{module}/?lang={locale}")
                assert response and response.ok, (width, module, locale)
                arts = page.locator(".card-with-image .card-illustration img")
                assert arts.count() == count, (module, arts.count(), count)
                for image in arts.all():
                    image.scroll_into_view_if_needed()
                    image.evaluate("img => img.decode()")
                    s = image.evaluate(CHECK)
                    assert s["loaded"] and s["bounded"] and s["links"], (width, module, s)
                    assert s["fit"] == "contain" and s["transform"] == "none", (width, module, s)
                    assert 170 <= s["height"] <= 192, (width, module, s)
                    cases += 1
                export = os.getenv("VISUALSTRUCT_QA_EVIDENCE")
                if export and locale == "es" and width in (390,1366) and module in ("graph","hierarchical","sequential"):
                    Path(export).mkdir(parents=True, exist_ok=True)
                    page.screenshot(path=f"{export}/{module}-{width}.png", full_page=True)
            print(f"PASS {width}px {locale}: 16 illustrations across all five menus", flush=True)
        page.close()
    browser.close()
    print(f"PASS {cases} card checks",flush=True)
