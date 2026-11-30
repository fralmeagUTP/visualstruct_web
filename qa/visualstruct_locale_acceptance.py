"""Representative real browser paths: 5 families × 2 languages × 3 outcomes.

Run against an isolated VisualStruct server. This is not exhaustive trace coverage.
"""
import os
import re

from playwright.sync_api import expect, sync_playwright

BASE = os.environ.get("VISUALSTRUCT_QA_URL", "http://127.0.0.1:5088")
PATHS = {
    "sequential": ("/sequential/stack", "/help/sequential/stack"),
    "hierarchical": ("/hierarchical/abb", "/help/hierarchical/abb"),
    "graph": ("/graph/graph/construccion", "/help/graph/graph"),
    "hash": ("/hash/hash_table", "/help/hash/hash_table"),
    "sorting": ("/sorting/visualizador", "/help/sorting/sorting_array"),
}


def run_operation(page, button, status):
    with page.expect_response(lambda r: r.request.method == "POST" and r.url.endswith("/operate")) as response:
        page.locator(button).click()
    assert response.value.status == status, response.value.text()
    assert response.value.json()["success"] is (status == 200), response.value.text()
    return response.value.json()


def check_family(page, family, locale):
    en = locale == "en"
    choose = lambda es, english: english if en else es
    if family == "sequential":
        page.locator("#operation-select").select_option("desapilar")
        run_operation(page, "#seq-sim-execute", 400)
        message = page.locator("#message-box")
        expect(message).to_have_text(choose("No se puede ejecutar la operación porque la estructura está vacía.", "Cannot run the operation because the structure is empty."))
        page.locator("#operation-select").select_option("apilar")
        page.locator("#field-value").fill("42")
        run_operation(page, "#seq-sim-execute", 200)
        expect(message).to_contain_text(choose("apil", "push"), ignore_case=True)
    elif family == "hierarchical":
        page.locator("#operation-select").select_option("insertar")
        page.locator("#h-field-value").fill("42")
        run_operation(page, "#hier-sim-play", 200)
        message = page.locator("#message-box")
        expect(message).to_contain_text(choose("Se insertó 42", "Inserted 42"))
        run_operation(page, "#hier-sim-play", 400)
        expect(message).to_contain_text(choose("42 ya existe", "42 already exists"))
    elif family == "graph":
        page.locator("#graph-operation-select").select_option("insert_vertex")
        page.locator("#g-op-field-vertex").fill("4")
        expect(page.locator("#graph-operation-select option:checked")).to_have_text(choose("Insertar vértice", "Insert vertex"))
        run_operation(page, "#graph-sim-play", 200)
        expect(page.locator("#graph-message-box")).to_have_text("grafo_insertar_vertice: GRAFO_OK.")
        # A negative edge is legal; Dijkstra specifically must reject it.
        request = page.context.request
        placed = request.post(BASE + "/graph/graph/operate", data={"operation": "insert_edge", "payload": {"origin": "4", "target": "2", "weight": "-1"}})
        assert placed.ok, placed.text()
        page.goto(f"{BASE}/graph/graph/camino-minimo?lang={locale}")
        page.locator("#graph-algorithm-select").select_option("run_dijkstra")
        page.locator("#g-alg-field-start").fill("4")
        page.locator("#g-alg-field-end").fill("2")
        failure = run_operation(page, "#graph-sim-play", 400)
        assert failure["c_status_name"] == "GRAFO_PESO_NEGATIVO"
        expect(page.locator("#graph-message-box")).to_contain_text("GRAFO_PESO_NEGATIVO")
    elif family == "hash":
        page.locator("#hash-operation-select").select_option("get")
        page.locator("#hash-field-key").fill("99")
        run_operation(page, "#hash-sim-play", 400)
        message = page.locator("#hash-message-box")
        expect(message).to_have_text(choose("La clave '99' no existe.", "Key '99' does not exist."))
        page.locator("#hash-operation-select").select_option("insert")
        page.locator("#hash-field-key").fill("9")
        page.locator("#hash-field-value").fill("64")
        run_operation(page, "#hash-sim-play", 200)
        expect(message).to_contain_text(choose("Se insertó la clave '9'", "Inserted key '9'"))
    elif family == "sorting":
        field = page.locator("#sorting-manual-values")
        button = page.locator("#sorting-create-array")
        message = page.locator("#sorting-message-box")
        field.fill("2, a")
        button.click()
        expect(message).to_have_text(choose("Cada posición del arreglo debe contener un entero.", "Each array entry must be an integer."))
        field.fill("4, -2, 4, 1")
        button.click()
        page.locator("#sorting-sim-step").click()
        page.locator("#sorting-sim-play").click()
        expect(message).to_contain_text(choose("Recorrido preparado", "Trace ready"), ignore_case=True)
        page.locator("#sorting-sim-next").click()
        expect(page.locator("#sorting-sim-counter")).to_have_text(re.compile(rf"^{choose('Paso','Step')}: 1/[1-9][0-9]*$"))


def main():
    with sync_playwright() as runtime:
        browser = runtime.chromium.launch(executable_path=os.environ.get("VISUALSTRUCT_QA_CHROMIUM"), args=["--no-sandbox"])
        for family, (route, help_route) in PATHS.items():
            for locale, viewport in (("es", {"width": 1366, "height": 900}), ("en", {"width": 430, "height": 932})):
                context = browser.new_context(viewport=viewport, reduced_motion="reduce")
                page = context.new_page()
                errors = []
                page.on("pageerror", lambda ex: errors.append(str(ex)))
                page.goto(f"{BASE}{route}?lang={locale}")
                expect(page.locator("html")).to_have_attribute("data-vs-locale", locale)
                expect(page.locator("html")).to_have_attribute("lang", locale)
                check_family(page, family, locale)
                guide = page.goto(f"{BASE}{help_route}?lang={locale}")
                assert guide is not None and guide.ok
                expect(page.locator("html")).to_have_attribute("lang", locale)
                if locale == "en":
                    expect(page.get_by_text("Operations and inputs reference", exact=True)).to_be_visible()
                else:
                    expect(page.get_by_text("Referencia de operaciones y datos de entrada", exact=True)).to_be_visible()
                assert not errors, errors
                print(f"PASS {family}/{locale}: operation, rejection, direct guide", flush=True)
                context.close()
        browser.close()


if __name__ == "__main__":
    main()
