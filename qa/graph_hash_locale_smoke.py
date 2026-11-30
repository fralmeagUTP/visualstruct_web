"""Browser smoke: Graph and Hash locale swaps preserve active operations and source."""
import os
from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5088")

with sync_playwright() as p:
    browser = p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM", "/usr/bin/chromium"), args=["--no-sandbox"])
    for prefix, route, operation, input_id, value, english_option in (
        ("graph", "/graph/graph/construccion", "insert_vertex", "#g-op-field-vertex", "9", "Insert vertex"),
        ("hash", "/hash/hash_table", "insert", "#hash-field-key", "9", "Insert/update key-value pair"),
    ):
        context = browser.new_context(reduced_motion="reduce")
        page = context.new_page()
        errors = []
        page.on("pageerror", lambda error: errors.append(str(error)))
        page.set_default_timeout(7000)
        page.goto(BASE + route + "?lang=es", wait_until="networkidle")
        op = page.locator(f"#{prefix}-operation-select")
        op.select_option(operation)
        field = page.locator(input_id)
        field.fill(value)
        if prefix == "hash":
            page.locator("#hash-field-value").fill("64")
        page.locator(f"#{prefix}-sim-step").click()
        with page.expect_response(lambda response: response.request.method == "POST" and response.url.endswith("/operate")) as run:
            page.locator(f"#{prefix}-sim-play").click()
        assert run.value.json()["success"], run.value.json().get("message")
        page.locator(f"#{prefix}-sim-next").click()
        counter = page.locator(f"#{prefix}-sim-counter")
        code = page.locator("#op-pseudocode")
        raw = code.get_attribute("data-raw-code")
        original = counter.inner_text()
        assert "/" in original and not original.endswith("0/0"), original
        posts = []
        page.on("request", lambda request: posts.append(request.url) if request.method == "POST" else None)
        page.evaluate("""window.__ghCheck = {
            field: document.querySelector(%s),
            graphSvg: document.querySelector("#graph-visual-state svg")
        }""" % repr(input_id))
        for locale, link, option in (("en", "English", english_option), ("es", "Español", None)):
            page.get_by_role("link", name=link, exact=True).click()
            expect(page.locator("html")).to_have_attribute("data-vs-locale", locale)
            expect(counter).to_have_text(original.replace("Paso:", "Step:") if locale == "en" else original)
            if option:
                expect(op.locator("option:checked")).to_have_text(option)
                expect(page.locator(f"#{prefix}-sim-play")).to_have_text("Run operation")
            assert op.input_value() == operation
            assert field.input_value() == value
            assert code.get_attribute("data-raw-code") == raw
            assert page.evaluate("(selector) => window.__ghCheck.field === document.querySelector(selector) && window.__ghCheck.graphSvg === document.querySelector('#graph-visual-state svg')", input_id)
        assert not posts, posts
        assert not errors, errors
        print("PASS", prefix, "browser live trace, same inputs/C/cursor, zero new POST, no JS errors")
        context.close()
    browser.close()
