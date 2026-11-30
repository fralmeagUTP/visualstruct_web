"""Opt-in browser checks for failed operations without mutating existing structures."""
import os
from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5088")

with sync_playwright() as browser_tools:
    browser = browser_tools.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"), args=["--no-sandbox"])
    ctx = browser.new_context(reduced_motion="reduce")
    page = ctx.new_page()
    page.set_default_timeout(7500)

    page.goto(BASE + "/hash/hash_table?lang=en")
    page.locator("#hash-operation-select").select_option("get")
    page.locator("#hash-field-key").fill("99")
    with page.expect_response(lambda r: r.request.method == "POST" and r.url.endswith("/operate")) as event:
        page.locator("#hash-sim-play").click()
    assert event.value.status == 400, event.value.status
    expect(page.locator("#hash-message-box")).to_have_text("Key '99' does not exist.")
    page.get_by_role("link", name="Español", exact=True).click()
    expect(page.locator("#hash-message-box")).to_have_text("La clave '99' no existe.")
    assert page.locator("#hash-field-key").input_value() == "99"

    page.goto(BASE + "/graph/graph/camino-minimo?lang=en")
    def operate(operation, **payload):
        return ctx.request.post(BASE + "/graph/graph/operate", data={"operation":operation,"payload":payload})
    assert operate("create_graph",directed="false").ok
    assert operate("insert_edge",origin="1",target="2",weight="-1").ok
    page.reload()
    page.locator("#graph-algorithm-select").select_option("run_dijkstra")
    page.locator("#g-alg-field-start").fill("1")
    page.locator("#g-alg-field-end").fill("2")
    with page.expect_response(lambda r: r.request.method == "POST" and r.url.endswith("/operate")) as event:
        page.locator("#graph-sim-play").click()
    assert event.value.status == 400, event.value.status
    assert event.value.json()["c_status_name"] == "GRAFO_PESO_NEGATIVO"
    expect(page.locator("#graph-message-box")).to_contain_text("GRAFO_PESO_NEGATIVO")
    expect(page.locator("#graph-visual-state")).to_contain_text("Vertices: 2")
    print("PASS missing Hash key translates and retains input; Graph negative-weight error preserves canonical status/data")
