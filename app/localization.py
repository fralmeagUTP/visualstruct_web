"""Locale helpers for VisualStruct's HTML teaching interface."""

from functools import lru_cache
import json
from pathlib import Path

from flask import render_template, request
from app.domain.graph.educational_capacity import MAX_VERTICES
from app.domain.graph.trace_budget import MAX_TRACE_EVENTS

LOCALES = frozenset({"es", "en"})
PREFERENCE_COOKIE = "vs_language"
LOCALIZED_HTML = frozenset({
    "main.index", "sequential.sequential_index", "hierarchical.hierarchical_index",
    "graph.graph_index", "hash.hash_index", "sorting.sorting_index", "help.user_manual",
})


def resolve_locale():
    """Explicit deep-link language wins over a separate browser preference."""
    explicit = request.args.get("lang")
    if explicit in LOCALES:
        return explicit
    preference = request.cookies.get(PREFERENCE_COOKIE)
    return preference if preference in LOCALES else "es"


@lru_cache(maxsize=1)
def english_help_catalog():
    path = Path(__file__).with_name("locales") / "help-en.json"
    return json.loads(path.read_text(encoding="utf-8"))


def help_text(value):
    """Convert known teaching prose only; never rewrite IDs, keys, or code."""
    if not isinstance(value, str) or resolve_locale() != "en":
        return value
    return english_help_catalog().get(value, value)


def install_localization(app):
    @app.context_processor
    def locale_context():
        return {"visualstruct_locale": resolve_locale(), "help_text": help_text,
                "graph_vertex_limit": MAX_VERTICES, "graph_trace_events": MAX_TRACE_EVENTS}

    @app.after_request
    def protect_localized_html(response):
        # HTML can depend on a browser preference; public assets are unchanged.
        if response.mimetype == "text/html":
            response.vary.add("Cookie")
            response.cache_control.private = True
            if response.status_code == 200 and request.endpoint in LOCALIZED_HTML:
                response.headers["Content-Language"] = resolve_locale()
        return response

    @app.errorhandler(404)
    @app.errorhandler(500)
    def localized_page_error(error):
        # Keep existing programmatic, asset, and file-download contracts intact.
        endpoint = request.endpoint or ""
        path = request.path
        response = error.get_response()
        response.vary.add("Accept")
        document = request.accept_mimetypes.best_match(["text/html", "application/json"])
        if (request.method not in {"GET", "HEAD"} or document != "text/html"
                or not request.accept_mimetypes["text/html"]
                or "text/html" not in request.headers.get("Accept", "")
                or path.startswith(("/api/", "/static/", "/help/source/"))
                or endpoint == "static" or endpoint.startswith("sorting_api.")):
            return response
        response.set_data(render_template("errors/document.html", status=error.code))
        response.headers["Content-Language"] = resolve_locale()
        response.cache_control.no_store = True
        return response
