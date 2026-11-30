from html.parser import HTMLParser

from flask import abort


class RootLanguage(HTMLParser):
    def __init__(self, html):
        super().__init__()
        self.language = None
        self.feed(html)

    def handle_starttag(self, tag, attrs):
        if tag == "html":
            self.language = dict(attrs)["lang"]


def test_public_text_locales_are_resolved_without_setting_session_preference(client):
    routes = ["/", "/sorting/", "/sequential/", "/hierarchical/", "/graph/", "/hash/", "/help/manual"]
    for route in routes:
        for locale in ("es", "en"):
            result = client.get(route, query_string={"lang": locale})
            assert result.status_code == 200
            assert result.headers["Content-Language"] == locale
            assert RootLanguage(result.get_data(as_text=True)).language == locale
            assert result.cache_control.private and "Cookie" in result.vary
            assert not any("vs_language=" in cookie for cookie in result.headers.getlist("Set-Cookie"))
    client.set_cookie("vs_language", "en")
    assert client.get("/help/manual").headers["Content-Language"] == "en"
    assert client.get("/?lang=es").headers["Content-Language"] == "es"
    assert client.get("/?lang=invalid").headers["Content-Language"] == "en"
    client.set_cookie("vs_language", "invalid")
    assert client.get("/").headers["Content-Language"] == "es"
    manifest = client.get("/manifest.webmanifest")
    assert "Content-Language" not in manifest.headers
    assert "Cookie" not in manifest.vary


def test_execution_declares_interface_language_without_certifying_all_trace_content(client):
    response = client.get("/graph/graph/recorridos?lang=en")
    html = response.get_data(as_text=True)
    assert RootLanguage(html).language == "en"
    assert "Content-Language" not in response.headers
    assert 'data-vs-locale="en"' in html
    assert "Show code and technical details" in html
    assert "Show or hide C code and memory details within modules." in html


def test_browser_missing_pages_and_server_errors_preserve_status_and_localize(client):
    @client.application.get("/_qa/internal-error")
    def _internal_error_for_test():
        return abort(500, description="Internal server detail must stay private")

    for locale, not_found, error in (
        ("es", "Página no encontrada", "Ocurrió un problema"),
        ("en", "Page not found", "Something went wrong"),
    ):
        for path, status, title in (("/help/sequential/missing", 404, not_found), ("/_qa/internal-error", 500, error)):
            response = client.get(f"{path}?lang={locale}", headers={"Accept": "text/html,application/xhtml+xml,*/*;q=0.8"})
            assert response.status_code == status
            assert response.headers["Content-Language"] == locale
            assert response.cache_control.no_store and response.cache_control.private
            assert {"Cookie", "Accept"} <= set(response.vary)
            html = response.get_data(as_text=True)
            assert RootLanguage(html).language == locale
            assert title in html and "Internal server detail" not in html


def test_error_presentation_leaves_programmatic_and_download_routes_unchanged(client):
    for path, headers in (("/api/unknown", {"Accept": "text/html"}), ("/help/source/missing/source", {"Accept": "text/html"}), ("/missing", {"Accept": "application/json"})):
        es = client.get(path + "?lang=es", headers=headers)
        en = client.get(path + "?lang=en", headers=headers)
        assert es.status_code == en.status_code == 404
        assert es.data == en.data
        assert "Content-Language" not in en.headers


def test_explicit_locale_is_preserved_by_home_cards_and_main_nav(client):
    from re import findall
    client.set_cookie("vs_language", "en")
    for locale in ("es", "en"):
        page = client.get(f"/?lang={locale}").get_data(as_text=True)
        links = findall(r'<a class="vh-module" href="([^"]+)"', page)
        assert len(links) == 5
        assert all(link.endswith(f"?lang={locale}") for link in links)
        assert all(RootLanguage(client.get(link, follow_redirects=True).get_data(as_text=True)).language == locale for link in links)
        assert f'/help/manual?lang={locale}' in page
