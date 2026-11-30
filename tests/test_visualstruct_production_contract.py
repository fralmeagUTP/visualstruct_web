"""Keep the production Graph classroom contract when adding a bilingual shell."""
import re

from app.domain.graph.educational_capacity import MAX_VERTICES


def test_preserves_public_graph_signatures_and_30_vertex_layout(client):
    assert MAX_VERTICES == 30
    for locale in ("es", "en"):
        page = client.get(f"/graph/graph/construccion?lang={locale}")
        assert page.status_code == 200
        assert b'data-vertex-limit="30"' in page.data
        reply = client.get(f"/help/source/graph/header?lang={locale}")
        assert reply.status_code == 200
        header = reply.get_data(as_text=True)
        assert re.search(r"grafo_prim\s*\(\s*Grafo\s+\w+\s*,\s*int\s+\w+\s*\)", header)
        assert "GrafoEstado *" not in header
        manual = client.get(f"/help/manual?lang={locale}").get_data(as_text=True)
        assert ("30 vértices" if locale == "es" else "30 distinct vertices") in manual
        expected = "No declares ni pases" if locale == "es" else "Do not create or pass"
        assert expected in manual


def test_accepts_thirty_distinct_vertices_and_rejects_thirty_one_without_truncating(client):
    route = "/graph/graph/operate"
    for value in range(1, 31):
        accepted = client.post(route, json={"operation": "insert_vertex", "payload": {"vertex": value}, "execution_mode": "normal"})
        assert accepted.status_code == 200
        assert len(accepted.get_json()["visual_state"]["nodes"]) == value
    over_capacity = client.post(route, json={"operation": "insert_vertex", "payload": {"vertex": 31}, "execution_mode": "normal"})
    assert over_capacity.status_code == 400
    assert not over_capacity.get_json()["success"]
    present = client.post(route, json={"operation": "list_vertices", "payload": {}, "execution_mode": "normal"})
    assert present.status_code == 200
    assert len(present.get_json()["visual_state"]["nodes"]) == 30


def test_graph_help_distinguishes_vertex_capacity_and_trace_event_budget_in_both_languages(client):
    for locale, capacity, budget in (("es", "30 vértices", "4.000 eventos"), ("en", "30 distinct vertices", "4,000 events")):
        for route in ("/help/manual", "/help/graph", "/help/graph/graph"):
            response = client.get(f"{route}?lang={locale}")
            assert response.status_code == 200
            page = response.get_data(as_text=True)
            assert capacity in page
            assert budget in page
            assert not re.search(r"15 (?:distinct )?(?:vertices|vértices)|(?:hasta|up to) 15(?:\D|$)", page)
            assert ("modo normal" if locale == "es" else "normal mode") in page
