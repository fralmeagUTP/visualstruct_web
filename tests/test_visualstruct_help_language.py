"""Request-level checks for the first complete EN/ES help content slice."""
from html import unescape
import re
from urllib.parse import parse_qs, urlsplit

import pytest

from app import create_app
from app.config import Config
from app.routes.help_routes import _enrich_help_with_c_code
from app.services.c_code_service import CCodeService


@pytest.fixture
def client(tmp_path):
    class TestConfig(Config):
        APP_ENV = "testing"
        TESTING = True
        SECRET_KEY = "visualstruct-local-test-secret"
        SESSION_TYPE = "cachelib"
        SESSION_CACHE_DIR = str(tmp_path / "sessions")

    return create_app(TestConfig).test_client()


def render_manual(client, suffix=""):
    response = client.get("/help/manual" + suffix)
    assert response.status_code == 200
    page = response.get_data(as_text=True)
    content = re.search(r'<section class="help-manual".*?(?=</main>)', page, re.S)[0]
    return page, content


def test_direct_english_manual_localizes_all_sections(client):
    page, manual = render_manual(client, "?lang=en")
    assert re.search(r'<html\b[^>]*\blang="en"', page)
    assert "<title>User guide · Start here</title>" in page
    for item in (
        "Learn with VisualStruct",
        "Start here: your first exercise in five minutes",
        "Adjust the view for studying",
        "Get the result or follow each step",
        "Add several values at once",
        "Results: choose what to inspect",
        "Choose what to learn",
        "Common problems and how to fix them",
        "Reference for a closer look",
        "50 comma-separated integers",
        "Keyboard shortcuts",
    ):
        assert item in manual
    for untranslated in ("Empieza aquí", "Dudas frecuentes", "Contratos de los archivos", "Atajos reales", "Agregar varios"):
        assert untranslated not in manual


def test_spanish_manual_unchanged_by_default_or_unsupported_locale(client):
    page, default = render_manual(client)
    _, explicit = render_manual(client, "?lang=es")
    _, unsupported = render_manual(client, "?lang=fr")
    assert re.search(r'<html\b[^>]*\blang="es"', page)
    assert "<title>Manual de uso · Empieza aquí</title>" in page
    assert default == explicit == unsupported
    assert "Aprende con VisualStruct" in default
    assert "Ayuda de Pila" in default
    assert "Revisa cantidad y orden." in default


def test_anchor_links_families_and_c_code_are_preserved(client):
    _, es = render_manual(client, "?lang=es")
    _, en = render_manual(client, "?lang=en")
    anchors = ["empieza", "vista", "ejecucion", "varios", "resultados", "familias", "problemas", "referencia"]
    assert re.findall(r'href="#([^"]+)"', es) == re.findall(r'href="#([^"]+)"', en) == anchors
    assert re.findall(r'\bid="([^"]+)"', es) == re.findall(r'\bid="([^"]+)"', en) == anchors
    es_links = [urlsplit(unescape(link)) for link in re.findall(r'href="(/[^"]+)"', es)]
    en_links = [urlsplit(unescape(link)) for link in re.findall(r'href="(/[^"]+)"', en)]
    assert [url.path for url in es_links] == [url.path for url in en_links]
    assert all(parse_qs(url.query).get("lang") == ["en"] for url in en_links)
    for url in en_links:
        assert client.get(url.path + "?" + url.query).status_code == 200

    c_snippet = r'<pre class="didactic-code">(.*?)</pre>'
    es_c = re.search(c_snippet, es, re.S)[1]
    en_c = re.search(c_snippet, en, re.S)[1]
    assert es_c == en_c
    assert 'printf("Sale: %d\\n", pila_desapilar(&amp;pila));' in en_c

    for file_kind in ("source", "header"):
        source_es = client.get(f"/help/source/stack/{file_kind}?lang=es")
        source_en = client.get(f"/help/source/stack/{file_kind}?lang=en")
        assert source_es.status_code == source_en.status_code == 200
        assert source_es.data == source_en.data
        assert source_es.headers.get("Content-Disposition") == source_en.headers.get("Content-Disposition")


HELP_FAMILIES = {
    "sequential": ("stack", "queue", "priority_queue", "linked_list", "circular_list", "sublist"),
    "hierarchical": ("abb", "avl", "red_black", "binary_heap"),
    "graph": ("graph",),
    "hash": ("hash_table",),
    "sorting": ("sorting_array",),
}


@pytest.mark.parametrize("family", HELP_FAMILIES)
def test_bilingual_help_family_catalogs(client, family):
    es = client.get(f"/help/{family}?lang=es").get_data(as_text=True)
    en = client.get(f"/help/{family}?lang=en").get_data(as_text=True)
    assert "<h3>Cómo trabajar este módulo</h3>" in es
    assert "<h3>How to use this module</h3>" in en
    assert "<h3>Recomendaciones</h3>" in es
    assert "<h3>Recommendations</h3>" in en
    for structure in HELP_FAMILIES[family]:
        assert f'/help/{family}/{structure}?lang=en' in en
        assert f'/help/{family}/{structure}"' in es


@pytest.mark.parametrize(
    "family,structure", [(family, s) for family, ids in HELP_FAMILIES.items() for s in ids]
)
def test_structure_guided_intro_preserves_original_reference_and_c(client, family, structure):
    route = f"/help/{family}/{structure}"
    response_en = client.get(route + "?lang=en")
    response_es = client.get(route + "?lang=es")
    assert response_en.status_code == response_es.status_code == 200
    en = response_en.get_data(as_text=True)
    es = response_es.get_data(as_text=True)
    assert re.search(r'<html\b[^>]*\blang="en"', en)
    assert re.search(r'<html\b[^>]*\blang="es"', es)
    assert "Try it and predict the result" in en
    assert "Full original reference (Spanish)</summary>" in en
    assert '<div lang="es">' in en
    assert "Try it and predict the result" not in es
    # Only the explicitly marked legacy reference can contain untranslated prose.
    translated, original = en.split('<details class="help-original-reference">', 1)
    assert "Operations and inputs reference" in translated
    assert 'id="help-operation-contracts-en"' in translated
    assert 'id="help-operation-contracts"' in original
    assert "<summary>Referencia de operaciones y datos de entrada</summary>" in original
    assert '<p lang="es">' not in translated, "unmapped C method description"
    assert "Original C methods and call examples" in translated
    if family in ("sequential", "hierarchical"):
        assert "Advanced reference by operation" in translated
        assert "Referencia avanzada por operación" not in translated
    if structure == "sorting_array":
        assert all(n in en for n in ("Radix Sort", "Counting Sort", "Merge Sort", "Heap Sort", "Quicksort"))
    es_blocks = re.findall(r'<pre class="didactic-code">(.*?)</pre>', es, re.S)
    en_blocks = re.findall(r'<pre class="didactic-code">(.*?)</pre>', en, re.S)
    assert set(es_blocks) <= set(en_blocks)


@pytest.mark.parametrize("family,structure,operation,symbol,english_rule", (
    ("sequential", "priority_queue", "desencolar", "cp_desencolar", "breaking ties by arrival order. Disconnect and free it"),
    ("sequential", "priority_queue", "frente", "cp_frente", "breaking ties by arrival order. It need not be the first physical node"),
    ("hierarchical", "binary_heap", "limpiar", "monticulo_destruir", "Release the heap's internal array and reinitialize it. This ADT does not use linked nodes."),
))
def test_special_operation_rules_and_exact_original_c(client, family, structure, operation, symbol, english_rule):
    url = f"/help/{family}/{structure}"
    es, en = [client.get(f"{url}?lang={locale}") for locale in ("es", "en")]
    assert es.status_code == en.status_code == 200
    expected_code = CCodeService.get_structure_data(structure)["operations"][operation]
    assert re.search(rf"\b{symbol}\s*\(", expected_code)

    pattern = r'<pre class="didactic-code">(.*?)</pre>'
    rendered_es = es.get_data(as_text=True)
    rendered_en = en.get_data(as_text=True).split('<details class="help-original-reference">', 1)[0]
    assert expected_code in [unescape(code) for code in re.findall(pattern, rendered_es, re.S)]
    method_en = re.search(rf'<details><summary><code>{operation}</code> · C code</summary>(.*?)</details>', rendered_en, re.S)
    assert method_en is not None
    assert english_rule in unescape(method_en[1])
    assert unescape(re.search(pattern, method_en[1], re.S)[1]) == expected_code

    # A display-title edit must not change operation rules or fall back to a
    # different method. Catalog operation identifiers are intentionally stable.
    help_data = {"title": "Localized display title", "supported_operations": [operation]}
    enriched = _enrich_help_with_c_code(help_data, structure)
    method = enriched["c_methods"][0]
    assert method["available"] and method["code"] == expected_code
    assert method["c_symbol"] == symbol
    assert method["explanation"] in unescape(rendered_es)


@pytest.mark.parametrize(
    "family,structure", [(family, structure) for family, ids in HELP_FAMILIES.items() for structure in ids]
)
def test_bilingual_guide_downloads_keep_the_same_c_and_header(client, family, structure):
    route = f"/help/{family}/{structure}"
    path_pattern = rf'href="(/help/source/{re.escape(structure)}/(?:source|header)(?:\?[^"]*)?)"'
    links = {}
    for locale in ("es", "en"):
        guide = client.get(f"{route}?lang={locale}")
        assert guide.status_code == 200
        references = [
            urlsplit(unescape(link)).path
            for link in re.findall(path_pattern, guide.get_data(as_text=True))
        ]
        links[locale] = set(references)
        assert links[locale] == {f"/help/source/{structure}/source", f"/help/source/{structure}/header"}
    outputs = {}
    for path in sorted(links["en"]):
        for locale in ("es", "en"):
            result = client.get(f"{path}?lang={locale}")
            assert result.status_code == 200
            assert result.mimetype in {"text/x-c", "text/x-csrc", "text/x-chdr", "text/plain", "application/octet-stream"}
            disposition = result.headers.get("Content-Disposition", "")
            assert disposition.startswith("attachment;")
            extension = "h" if path.endswith("/header") else "c"
            filename = re.search(rf'filename="?([A-Za-z0-9_]+\.{extension})', disposition)[1]
            from pathlib import Path
            assert result.data == (Path(__file__).parents[1] / "docs/tads_C" / filename).read_bytes()
            outputs[path, locale] = (result.data, disposition)
        assert outputs[path, "es"] == outputs[path, "en"]


@pytest.mark.parametrize("structure,operation,subroutine", (
    ("stack", ("/sequential/stack/operate", {"operation": "apilar", "payload": {"value": 7}}), b"pila_apilar"),
    ("graph", ("/graph/graph/operate", {"operation": "insert_vertex", "payload": {"vertex": 7}}), b"grafo_insertar_vertice"),
    ("hash_table", ("/hash/hash_table/operate", {"operation": "create_table", "payload": {"capacity": 7}}), b"th_inicializar"),
    ("sorting_array", None, b"main("),
))
def test_reproducible_main_is_private_and_identical_across_languages(client, structure, operation, subroutine):
    if operation:
        route, payload = operation
        completed = client.post(route, json=payload)
        assert completed.status_code == 200
        assert completed.get_json()["success"]
    result = [client.get(f"/help/source/{structure}/main?lang={locale}") for locale in ("es", "en")]
    for response in result:
        assert response.status_code == 200
        assert response.cache_control.private and response.cache_control.no_store
        assert "main.c" in response.headers["Content-Disposition"]
        assert subroutine in response.data
    assert result[0].data == result[1].data
