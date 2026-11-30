"""Candidate browser regression, run with PYTHONPATH=. and VISUALSTRUCT_CHROME."""
import os
import threading
from playwright.sync_api import expect, sync_playwright
from werkzeug.serving import make_server
from app import create_app


CASES = [
    ("stack", "Stack", "apilar", "Push", {"value": "41"}),
    ("queue", "Queue", "encolar", "Enqueue", {"value": "42"}),
    ("priority_queue", "Priority Queue", "encolar", "Enqueue", {"value": "43", "priority": "3"}),
    ("linked_list", "Linked List", "insertar_inicio", "Insert at front", {"value": "44"}),
    ("circular_list", "Circular List", "insertar_inicio", "Insert at front", {"value": "45"}),
    ("sublist", "Sublist", "insertar_padre", "Insert parent", {"parent": "46"}),
]


def main():
    server = make_server("127.0.0.1", 0, create_app())
    threading.Thread(target=server.serve_forever, daemon=True).start()
    url = f"http://127.0.0.1:{server.server_port}"
    try:
        with sync_playwright() as p:
            browser = p.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_CHROME"))
            for sid, heading, operation, label, inputs in CASES:
                page = browser.new_page()
                errors, posts = [], []
                page.on("pageerror", lambda error: errors.append(str(error)))
                page.on("request", lambda r: posts.append(r.url) if r.method == "POST" else None)
                page.goto(f"{url}/sequential/{sid}?lang=es")
                page.locator("#operation-select").select_option(operation)
                for name, value in inputs.items():
                    page.locator("#field-" + name).fill(value)
                page.evaluate("""() => {
                    window.seqForm = document.querySelector('#operation-form');
                    window.seqInput = document.querySelector('#operation-inputs input');
                    window.seqSnapshot = () => JSON.stringify([
                      document.querySelector('#seq-printf-console').dataset.consoleCopy,
                      document.querySelector('#op-pseudocode').dataset.rawCode,
                      document.querySelector('#seq-progress-slider')?.value,
                      document.querySelector('#seq-sim-counter')?.dataset.step
                    ]);
                    window.seqBefore = window.seqSnapshot();
                }""")
                page.locator('.vh-languages a[hreflang=en]').click()
                expect(page.locator("html")).to_have_attribute("lang", "en")
                expect(page.locator("#seq-page-title")).to_have_text(heading)
                expect(page.locator("#operation-select option:checked")).to_have_text(label)
                for name, value in inputs.items():
                    expect(page.locator("#field-" + name)).to_have_value(value)
                assert page.evaluate("""() => seqForm === document.querySelector('#operation-form') &&
                    seqInput === document.querySelector('#operation-inputs input') && seqBefore === seqSnapshot()""")
                assert not posts, posts
                with page.expect_response(lambda r: "/operate" in r.url and r.request.method == "POST"):
                    page.locator("#seq-sim-execute").click()
                page.wait_for_function("""() => /^(Operation prepared|Pushed|Enqueued|Inserted)/.test(document.querySelector('#message-box').textContent)""")
                message = page.locator("#message-box").inner_text()
                page.evaluate("() => {window.seqAfter = seqSnapshot(); window.seqVisual = document.querySelector('#visual-state').firstElementChild;}")
                page.locator('.vh-languages a[hreflang=es]').click()
                expect(page.locator("html")).to_have_attribute("lang", "es")
                assert page.evaluate("""() => seqAfter === seqSnapshot() &&
                    seqVisual === document.querySelector('#visual-state').firstElementChild""")
                assert len(posts) == 1, posts
                assert not errors, errors
                print(sid, heading, label, message, "retained input, visual DOM, C and printf", flush=True)
                page.close()
            page = browser.new_page()
            page.goto(f"{url}/sequential/stack?lang=es")
            page.locator("#seq-step-mode").click()
            page.locator("#operation-select").select_option("apilar")
            page.locator("#field-value").fill("61")
            with page.expect_response(lambda r: "/operate" in r.url and r.request.method == "POST"):
                page.locator("#seq-sim-execute").click()
            expect(page.locator("#message-box")).to_contain_text("resultado pendiente")
            page.locator("#seq-sim-step").click()
            expect(page.locator("#seq-progress-detail")).to_contain_text("Paso 1")
            progress_number = page.locator("#seq-progress-detail").inner_text().split(" · ", 1)[0]
            page.locator('.vh-languages a[hreflang=en]').click()
            expect(page.locator("#seq-progress-detail")).to_contain_text(progress_number.replace("Paso", "Step"))
            expect(page.locator("#seq-step-mode")).to_have_attribute("aria-expanded", "true")
            expect(page.locator("#field-value")).to_have_value("61")
            print("stack trace: step 1 preserved through live language switch", flush=True)
            def check_reset(dialog):
                assert dialog.message == "Reset the ADT and clear its history for this session?"
                dialog.accept()
            page.once("dialog", check_reset)
            with page.expect_response(lambda r: "/reset" in r.url and r.request.method == "POST"):
                page.locator("#reset-button").click()
            expect(page.locator("#seq-sim-status")).to_have_text("ADT reset. Run an operation to create a trace.")
            print("stack reset: English confirmation and status verified", flush=True)
            if page.locator("#seq-step-mode").get_attribute("aria-expanded") == "true":
                page.locator("#seq-step-mode").click()
            page.locator("#operation-select").select_option("desapilar")
            with page.expect_response(lambda r: "/operate" in r.url and r.request.method == "POST") as rejection:
                page.locator("#seq-sim-execute").click()
            assert rejection.value.status == 400
            expect(page.locator("#message-box")).to_have_text("Cannot run the operation because the structure is empty.")
            print("stack empty: real rejected operation localized", flush=True)
            page.close()
            browser.close()
    finally:
        server.shutdown()


if __name__ == "__main__":
    main()
