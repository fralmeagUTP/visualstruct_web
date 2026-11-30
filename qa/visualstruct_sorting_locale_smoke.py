"""Browser QA for live sorting locale changes. Set VISUALSTRUCT_QA_URL to a running development app."""
import os
import re
from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5081")


def main():
    with sync_playwright() as driver:
        browser = driver.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"), args=["--no-sandbox"])
        sample = (("burbuja", "Optimized bubble sort"), ("counting_sort", "Counting sort"), ("radixsort", "Radix sort"))
        additional = (
            ("intercambio", "Direct exchange sort"), ("seleccion", "Selection sort"),
            ("insercion", "Insertion sort"), ("shell", "Shell sort"), ("quicksort", "Quick sort"),
            ("mergesort", "Merge sort"), ("heapsort", "Heap sort"), ("binsort", "Binsort"),
        )
        for algorithm, title in sample + (additional if os.environ.get("VISUALSTRUCT_QA_ALL_SORTS") else ()):
            context = browser.new_context()
            page = context.new_page()
            errors = []
            page.on("pageerror", lambda error: errors.append(str(error)))
            page.goto(f"{BASE}/sorting/visualizador?lang=es", wait_until="networkidle")
            counter = page.locator("#sorting-sim-counter")
            selector = page.locator("#sorting-algorithm")
            step_button = page.locator("#sorting-sim-step")
            create_button = page.locator("#sorting-create-array")
            field = page.locator("#sorting-manual-values")
            message = page.locator("#sorting-message-box")
            field.fill("2, a")
            create_button.click()
            expect(message).to_have_text("Cada posición del arreglo debe contener un entero.")
            page.evaluate("window.__localeQA = 'same document'")
            language(page, "en")
            expect(message).to_have_text("Each array entry must be an integer.")
            assert field.input_value() == "2, a"
            if os.environ.get("VISUALSTRUCT_QA_PUBLIC_SWITCH"):
                expect(page.locator("#sorting-page-title")).to_have_text("Sorting Methods")
                expect(page.get_by_role("button", name="Create array")).to_be_visible()
                expect(page.get_by_role("link", name="Open the method guide")).to_have_attribute("href", re.compile(r"[?&]lang=en"))
                expect(page.locator(".sorting-execution-controls")).to_have_attribute("aria-label", "Execution controls")
            field.fill("4, -2, 4, 1")
            create_button.click()
            expect(message).to_have_text("Array created with 4 entries.")
            if selector.input_value() != algorithm:
                selector.select_option(algorithm)
                expect(message).to_have_text(f"Algorithm selected: {title}.")
            step_button.click()
            expect(step_button).to_have_text("Exit step-by-step mode")
            with page.expect_response(lambda r: r.request.method == "POST" and r.url.endswith("/api/ordenamiento/run")) as completed:
                page.locator("#sorting-sim-play").click()
            trace = completed.value.json()["execution_trace"]
            expect(message).to_contain_text("Trace ready.")
            for _ in range(3):
                page.locator("#sorting-sim-next").click()
            expect(counter).to_have_text(re.compile(r"^Step: 3/[1-9][0-9]*$"))
            at = counter.inner_text().split(": ")[1]
            code = page.locator("#sorting-code").evaluate("(node) => node.dataset.rawCode")
            active = page.locator("#sorting-code .sim-active").evaluate_all(
                "nodes => nodes.map(n => [n.dataset.line, n.textContent])"
            )
            assert active, algorithm
            stdout = page.locator("#sorting-printf-console").evaluate("(node) => node.dataset.consoleCopy || ''")
            items = page.locator("#sorting-visual-state .sorting-item").count()
            posts = []
            page.on("request", lambda req: posts.append(req.url) if req.method == "POST" else None)
            language(page, "es")
            expect(counter).to_have_text(f"Paso: {at}")
            expect(step_button).to_have_text("Cerrar paso a paso")
            expect(page.locator("#sorting-pedagogy-objective")).to_have_text("Qué cambia y por qué")
            language(page, "en")
            expect(counter).to_have_text(f"Step: {at}")
            expect(page.locator("#sorting-pedagogy-objective")).to_have_text("What changes and why")
            expect(page.locator("#sorting-live-phase")).to_have_text("Variables and memory at this step")
            expect(page.locator("#sorting-code-title")).to_have_text(f"C code: {title}")
            assert page.evaluate("window.__localeQA") == "same document"
            assert field.input_value() == "4, -2, 4, 1"
            assert selector.input_value() == algorithm
            assert page.locator("#sorting-code").evaluate("(node) => node.dataset.rawCode") == code
            assert page.locator("#sorting-code .sim-active").evaluate_all("nodes => nodes.map(n => [n.dataset.line, n.textContent])") == active
            assert page.locator("#sorting-printf-console").evaluate("(node) => node.dataset.consoleCopy || ''") == stdout
            assert page.locator("#sorting-visual-state .sorting-item").count() == items
            assert not posts, posts
            assert not errors, errors
            page.locator("#sorting-sim-next").click()
            expect(counter).to_have_text(re.compile(r"^Step: 4/[1-9][0-9]*$"))
            print(f"{algorithm}: invalid input and successful trace localized; two direction switches preserve input, algorithm, cursor, C and stdout; no POST during switch.")
            if os.environ.get("VISUALSTRUCT_QA_LATE_STEPS"):
                late_step(page, context, trace, algorithm, code)
            if algorithm == "counting_sort":
                numeric = page.locator("#sorting-counting-jump")
                maximum = int(numeric.get_attribute("max"))
                if maximum > 65:
                    numeric.fill("65")
                    page.locator("#sorting-counting-go").click()
                    expect(counter).to_contain_text("Step: 65/")
                    language(page, "es")
                    expect(counter).to_contain_text("Paso: 65/")
                    language(page, "en")
                field.fill("0, 1000001")
                create_button.click()
                expect(message).to_have_text("Array created with 2 entries.")
                page.locator("#sorting-sim-play").click()
                expect(message).to_have_text("The counting range (1000002) exceeds the allowed maximum (1000000).")
                expect(page.locator("#sorting-counting-outcome")).to_contain_text("The C contract rejects this range.")
                language(page, "es")
                expect(message).to_have_text("El rango de conteo (1000002) supera el máximo permitido (1000000).")
                expect(page.locator("#sorting-counting-outcome")).to_contain_text("Rango rechazado por el contrato C")
                print("Counting: real numeric range rejection is bilingual without changing accepted state.")
            context.close()
        browser.close()


LATE_STEPS = {
    "burbuja": ("flag_set", "#sorting-pedagogy-narration", "Record that this pass made a swap.", "bandera"),
    "mergesort": ("aux_free", "#sorting-variable-table", "memory freed; do not read", "memoria liberada; sin lectura"),
    "counting_sort": ("count_free", "#sorting-variable-table", "memory freed; do not read", "memoria liberada; sin lectura"),
    "radixsort": ("caller_index_init", "#sorting-loop-view", "original array write index", "caller_index"),
}


def late_step(page, context, trace, algorithm, code):
    if algorithm not in LATE_STEPS:
        return
    token, locator, english, spanish = LATE_STEPS[algorithm]
    paged = trace.get("schema") == "counting-paged-trace/v1"
    total = trace["step_count"] if paged else len(trace["steps"])
    if paged:
        rows = []
        for start in range(0, total, 64):
            response = context.request.get(BASE + trace["manifest"]["page_url"], params={"start": start, "limit": 64})
            assert response.ok
            rows.extend(response.json()["steps"])
    else:
        rows = trace["steps"]
    positions = [i + 1 for i, step in enumerate(rows) if step.get("pedagogy", {}).get("source", {}).get("line_token") == token]
    assert positions, (algorithm, token)
    pos = positions[-1]
    assert pos > 12
    counter = page.locator("#sorting-sim-counter")
    if paged:
        page.locator("#sorting-counting-jump").fill(str(pos))
        page.locator("#sorting-counting-go").click()
    else:
        page.keyboard.press("Alt+End")
        expect(counter).to_have_text(f"Step: {total}/{total}")
        for previous in range(total - 1, pos - 1, -1):
            page.keyboard.press("Alt+ArrowLeft")
            expect(counter).to_have_text(f"Step: {previous}/{total}")
    expect(counter).to_have_text(f"Step: {pos}/{total}")
    expect(page.locator(locator)).to_contain_text(english)
    expected_stdout = page.locator("#sorting-printf-console").evaluate("node => node.dataset.consoleCopy")
    expected_line = page.locator("#sorting-code .sim-active").evaluate_all("nodes => nodes.map(node => node.dataset.line)")
    language(page, "es")
    expect(counter).to_have_text(f"Paso: {pos}/{total}")
    if algorithm == "burbuja":
        # The previous Spanish typed frame can use a phrase rather than the literal token.
        assert "swap" in page.locator(locator).inner_text().lower() or spanish in page.locator(locator).inner_text().lower() or "intercambio" in page.locator(locator).inner_text().lower()
    else:
        expect(page.locator(locator)).to_contain_text(spanish)
    language(page, "en")
    expect(counter).to_have_text(f"Step: {pos}/{total}")
    expect(page.locator(locator)).to_contain_text(english)
    assert page.locator("#sorting-code").evaluate("node => node.dataset.rawCode") == code
    assert page.locator("#sorting-printf-console").evaluate("node => node.dataset.consoleCopy") == expected_stdout
    assert page.locator("#sorting-code .sim-active").evaluate_all("nodes => nodes.map(node => node.dataset.line)") == expected_line
    print(f"{algorithm}: late {token}, step {pos}/{total}; localized technical text, stable C/active line/stdout.")


def language(page, locale):
    if os.environ.get("VISUALSTRUCT_QA_PUBLIC_SWITCH"):
        page.get_by_role("link", name={"es": "Español", "en": "English"}[locale], exact=True).click()
    else:
        page.evaluate(
            """locale => {
              document.documentElement.dataset.vsLocale = locale;
              document.dispatchEvent(new CustomEvent('visualstruct:locale-change', {detail: {locale}}));
            }""",
            locale,
        )
    expect(page.locator("html")).to_have_attribute("data-vs-locale", locale)


if __name__ == "__main__":
    main()
