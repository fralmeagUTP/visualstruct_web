from html.parser import HTMLParser
import struct
from urllib.parse import urljoin


class HeadLinks(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.manifest = []
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        attrs = dict(attrs)
        if tag == "link" and attrs.get("rel") == "manifest":
            self.manifest.append(attrs["href"])


def test_manifest_from_home_and_graph(client):
    for path in ["/", "/graph/"]:
        response = client.get(path, follow_redirects=True)
        assert response.status_code == 200
        html = response.get_data(as_text=True)
        assert HeadLinks(html).manifest == ["/manifest.webmanifest"]
        assert "Inicio de VisualStruct" in html
        assert html.index("ingenieria-sistemas-computacion.jpg") < html.index("utp-verde.svg")
        assert all(x in html for x in ("nyquist.jpg", "robotica-aplicada.jpg"))


def test_shortcut_prefix_and_icon_formats(client):
    home = client.get("/", environ_overrides={"SCRIPT_NAME": "/aula"})
    manifest_path, = HeadLinks(home.get_data(as_text=True)).manifest
    assert manifest_path == "/aula/manifest.webmanifest"
    response = client.get("/manifest.webmanifest")
    assert response.status_code == 200
    assert response.mimetype == "application/manifest+json"
    data = response.get_json()
    assert data["name"] == data["short_name"] == "VisualStruct"
    assert data["display"] == "standalone"
    assert urljoin(manifest_path, data["start_url"]) == "/aula/"
    assert urljoin(manifest_path, data["scope"]) == "/aula/"
    assert {(i["sizes"], i["purpose"]) for i in data["icons"]} == {
        (f"{n}x{n}", p) for n in (192, 512) for p in ("any", "maskable")
    }
    for icon in data["icons"]:
        path = urljoin(manifest_path, icon["src"])
        assert path.startswith("/aula/static/brand/")
        asset = client.get(path.removeprefix("/aula"))
        n = int(icon["sizes"].split("x")[0])
        assert asset.status_code == 200 and asset.mimetype == "image/png"
        assert asset.data[:8] == b"\x89PNG\r\n\x1a\n"
        assert struct.unpack(">II", asset.data[16:24]) == (n, n)


def test_carousel_reconciles_actual_slides_with_coverage_manifest(client):
    import json
    from pathlib import Path
    import re

    repo = Path(__file__).resolve().parents[1]
    root = repo / "openspec/changes/portada-academica-visualstruct"
    keys = json.loads((root / "carrusel-cobertura.json").read_text())
    records = json.loads((repo / "docs/qa/app-coverage-manifest-v1.json").read_text())["items"]
    structures = {item["id"] for item in records if item["category"] == "structure"}
    graph_algorithms = {
        item["id"] for item in records
        if item["category"] == "algorithm" and item["module"] == "graph"
        and "/construccion/" not in item["id"]
    }
    assert len(structures) == 13 and len(graph_algorithms) == 6
    for locale in ("es", "en"):
        html = client.get("/", query_string={"lang": locale}).get_data(as_text=True)
        actual = re.findall(r'/static/brand/carrusel/([a-z-]+)\.webp"', html)
        assert len(actual) == len(set(actual)) == len(keys) == 19
        assert {keys[slide] for slide in actual} == structures | graph_algorithms
        for slide in actual:
            response = client.get(f"/static/brand/carrusel/{slide}.webp")
            assert response.status_code == 200
            assert response.mimetype == "image/webp"
