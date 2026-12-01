"""Routes for the graph structures module."""

from __future__ import annotations

from math import isfinite
from typing import Any

from flask import Blueprint, abort, jsonify, render_template, request

from app.domain.graph.snapshot_pool import GraphSnapshotRecords
from app.services.graph_help_service import GraphHelpService
from app.services.graph_structure_service import GraphStructureService
from app.services.session_service import SessionService
from app.services.graph_session_history import read_graph_history, save_graph_history

graph_bp = Blueprint("graph", __name__, url_prefix="/graph")


def _json_safe(value: Any, _memo=None) -> Any:
    """Convert non-finite numeric sentinels to JSON-safe null values.

    The graph algorithms use ``inf`` internally for an unreached distance.
    Python's encoder can emit the non-standard token ``Infinity``; browsers
    reject it in ``response.json()`` and the didactic trace never reaches the
    visualizer. ``None`` keeps the semantic meaning and the UI renders it as ∞.
    """
    # Pool.encode has checked every primitive while constructing this private
    # table. Borrow finite tables without a second million-object traversal.
    # Non-finite pools still take the exact recursive null conversion below.
    if isinstance(value,GraphSnapshotRecords) and value.is_json_safe:return value
    if _memo is None:_memo = {}
    if isinstance(value, (dict, list, tuple)):
        cached = _memo.get(id(value))
        if cached is not None and cached[0] is value:return cached[1]
    if isinstance(value, float) and not isfinite(value):
        return None
    if isinstance(value, dict):
        result = {key: _json_safe(item, _memo) for key, item in value.items()}
        _memo[id(value)] = (value, result);return result
    if isinstance(value, list):
        result = [_json_safe(item, _memo) for item in value]
        _memo[id(value)] = (value, result);return result
    if isinstance(value, tuple):
        result = [_json_safe(item, _memo) for item in value]
        _memo[id(value)] = (value, result);return result
    return value

_GRAPH_PHASES: dict[str, dict[str, Any]] = {
    "construccion": {
        "title": "Construcción del grafo",
        "description": "Configura tipo de grafo y administra vértices/aristas.",
        "operations": {
            "insert_vertex",
            "generate_random_graph",
            "remove_vertex",
            "insert_edge",
            "remove_edge",
            "list_vertices",
            "list_edges",
            "neighbors",
            "edge_weight",
        },
        "algorithms": {"run_bfs", "run_dfs", "run_dijkstra", "run_bellman_ford", "run_prim", "run_kruskal"},
        "default_algorithm": "",
        "run_mode": "operation",
    },
    "recorridos": {
        "title": "Recorridos",
        "description": "Ejecuta BFS o DFS y analiza el orden de visita.",
        "operations": {
            "insert_vertex",
            "generate_random_graph",
            "remove_vertex",
            "insert_edge",
            "remove_edge",
            "list_vertices",
            "list_edges",
            "neighbors",
            "edge_weight",
        },
        "algorithms": {"run_bfs", "run_dfs"},
        "default_algorithm": "run_bfs",
        "run_mode": "algorithm",
    },
    "camino-minimo": {
        "title": "Camino mínimo",
        "description": "Calcula rutas mínimas con Dijkstra o Bellman-Ford.",
        "operations": {
            "insert_vertex",
            "generate_random_graph",
            "remove_vertex",
            "insert_edge",
            "remove_edge",
            "list_vertices",
            "list_edges",
            "neighbors",
            "edge_weight",
        },
        "algorithms": {"run_dijkstra", "run_bellman_ford"},
        "default_algorithm": "run_dijkstra",
        "run_mode": "algorithm",
    },
    "expansion-minima": {
        "title": "Árbol de expansión mínima",
        "description": "Ejecuta Prim o Kruskal en grafos no dirigidos.",
        "operations": {
            "insert_vertex",
            "generate_random_graph",
            "remove_vertex",
            "insert_edge",
            "remove_edge",
            "list_vertices",
            "list_edges",
            "neighbors",
            "edge_weight",
        },
        "algorithms": {"run_prim", "run_kruskal"},
        "default_algorithm": "run_prim",
        "run_mode": "algorithm",
    },
}

_GRAPH_DIDACTIC_NOTES: dict[str, dict[str, Any]] = {
    "construccion": {
        "default": (
            "Construcción del grafo: define si es dirigido o no dirigido, luego agrega o elimina vértices/aristas. "
            "La simulación debe reflejar altas, bajas y consultas sobre la lista de adyacencia."
        ),
        "operations": {
            "create_graph": (
                "Crear/Reiniciar: limpia la estructura e inicializa un grafo vacío con el tipo elegido "
                "(dirigido o no dirigido)."
            ),
            "generate_random_graph": (
                "Generación aleatoria: con N vértices construye un grafo conectado base y agrega aristas extra, "
                "manteniendo pesos positivos para facilitar pruebas de recorridos y caminos."
            ),
            "insert_vertex": "Insertar vértice: agrega el vértice si no existe y actualiza la representación del grafo.",
            "remove_vertex": (
                "Eliminar vértice: quita el vértice y todas sus aristas incidentes para conservar consistencia."
            ),
            "insert_edge": (
                "Insertar arista/arco: conecta origen-destino con su peso. En no dirigido se refleja en ambos sentidos."
            ),
            "remove_edge": "Eliminar arista/arco: borra la conexión indicada (y su espejo si el grafo no es dirigido).",
            "neighbors": "Vecinos: lista sucesores/adyacentes del vértice según el tipo de grafo.",
            "edge_weight": "Peso de arista: consulta el costo asociado a una conexión origen-destino.",
            "list_vertices": "Vértices: devuelve el conjunto actual de vértices del grafo.",
            "list_edges": "Aristas: devuelve las conexiones actuales con sus pesos.",
        },
    },
    "recorridos": {
        "default": (
            "Recorridos: usan Trabajo para evitar visitas repetidas y publican las marcas del grafo sólo al terminar correctamente."
        ),
        "algorithms": {
            "run_bfs": (
                "BFS (anchura): usa t.prev como cola FIFO de índices, con capacidad n. Visita por niveles: primero los vecinos cercanos, "
                "luego los de mayor distancia."
            ),
            "run_dfs": (
                "DFS (profundidad): sigue una rama mediante llamadas recursivas y luego retrocede "
                "con backtracking."
            ),
        },
    },
    "camino-minimo": {
        "default": (
            "Camino mínimo: compara distancias tentativas y predecesores para reconstruir la ruta de menor costo."
        ),
        "algorithms": {
            "run_dijkstra": (
                "Dijkstra: selecciona el vértice no visitado con menor distancia y relaja sus aristas salientes. "
                "Requiere pesos no negativos."
            ),
            "run_bellman_ford": (
                "Bellman-Ford: relaja todas las aristas en V-1 iteraciones y detecta ciclos negativos en una pasada final."
            ),
        },
    },
    "expansion-minima": {
        "default": (
            "Árbol de expansión mínima: selecciona aristas de menor costo para conectar todos los vértices "
            "sin formar ciclos."
        ),
        "algorithms": {
            "run_prim": (
                "Prim: crece un árbol desde un vértice inicial, agregando siempre la arista mínima que conecta "
                "un nodo nuevo. Exige arcos simétricos y conexión completa; el visualizador informa el diagnóstico interno si falla."
            ),
            "run_kruskal": (
                "Kruskal: ordena aristas por peso y evita ciclos con conjuntos. Si no conecta todos los vértices, libera el resultado parcial y el visualizador indica que el grafo está desconectado."
            ),
        },
    },
}


@graph_bp.get("/")
def graph_index() -> str:
    """Render graph structures cards page."""
    structures = GraphStructureService.list_structures()
    return render_template("graph/index.html", structures=structures)


@graph_bp.get("/<structure_id>")
def structure_page(structure_id: str) -> str:
    """Render one graph structure interaction page (fase de construccion por defecto)."""
    return _render_graph_phase(structure_id, "construccion")


@graph_bp.get("/<structure_id>/<phase>")
def structure_phase_page(structure_id: str, phase: str) -> str:
    """Render one graph structure interaction page by learning phase."""
    return _render_graph_phase(structure_id, phase)


def _render_graph_phase(structure_id: str, phase: str) -> str:
    """Build and render graph page for one selected phase."""
    session_key = f"graph::{structure_id}"
    phase_data = _GRAPH_PHASES.get(phase)
    if phase_data is None:
        abort(404)
    try:
        history = read_graph_history(session_key)
        model = _json_safe(GraphStructureService.get_view_model(structure_id, history))
    except KeyError:
        abort(404)

    chosen_algorithm = request.args.get("algorithm")
    if phase_data["run_mode"] == "algorithm" and chosen_algorithm in phase_data["algorithms"]:
        phase_data = {**phase_data, "default_algorithm": chosen_algorithm}

    help_data = GraphHelpService.get_structure_help(structure_id)
    return render_template(
        "graph/structure.html",
        model=model,
        help_data=help_data,
        graph_phase=phase,
        graph_phase_data=phase_data,
        graph_phase_order=list(_GRAPH_PHASES.keys()),
        graph_phases=_GRAPH_PHASES,
        graph_didactic_notes=_GRAPH_DIDACTIC_NOTES,
        graph_phase_note=_GRAPH_DIDACTIC_NOTES.get(phase, {}).get("default", help_data.get("summary", "")),
    )


@graph_bp.post("/<structure_id>/operate")
def operate_structure(structure_id: str) -> Any:
    """Execute one graph operation and return JSON response."""
    session_key = f"graph::{structure_id}"
    body = request.get_json(silent=True)
    if not isinstance(body, dict):
        return jsonify({"success": False, "message": "El cuerpo enviado debe ser un objeto JSON válido."}), 400
    history = read_graph_history(session_key)
    operation_name = str(body.get("operation", "")).strip()
    payload = body.get("payload", {})

    if not operation_name:
        return jsonify({"success": False, "message": "Debes seleccionar una operación."}), 400
    if not isinstance(payload, dict):
        return jsonify({"success": False, "message": "El payload enviado es inválido."}), 400

    try:
        result = GraphStructureService.execute_operation(
            structure_id=structure_id,
            operation_name=operation_name,
            payload=payload,
            history=history,
            execution_mode="normal" if body.get("execution_mode") == "normal" else "step",
        )
    except KeyError:
        return jsonify({"success": False, "message": "La estructura solicitada no existe."}), 404

    if not result.get("preserve_session"):
        save_graph_history(session_key, result["history"])
    trace = result.get("execution_trace")
    if trace and not trace.get("graph_snapshot_codec"):
        from app.domain.graph.snapshot_pool import SnapshotPool
        result = {**result, "execution_trace": (getattr(trace, "snapshot_pool", None) or SnapshotPool()).pack(trace)}
    return jsonify(_json_safe(result)), (200 if result["success"] else 400)


@graph_bp.post("/<structure_id>/reset")
def reset_structure(structure_id: str) -> Any:
    """Reset one graph structure state in user session."""
    session_key = f"graph::{structure_id}"
    try:
        GraphStructureService.get_structure(structure_id)
    except KeyError:
        return jsonify({"success": False, "message": "La estructura solicitada no existe."}), 404

    SessionService.clear_history(session_key)
    model = GraphStructureService.get_view_model(structure_id, [])
    return jsonify(
        {
            "success": True,
            "message": "La estructura fue reiniciada.",
            "visual_state": _json_safe(model["visual_state"]),
            "history": [],
            "main_c": model["main_c"],
        }
    )


@graph_bp.post("/compare")
def compare_algorithms() -> Any:
    """Compare two algorithms over independent copies of a graph snapshot."""
    body = request.get_json(silent=True)
    if not isinstance(body, dict):
        return jsonify({"success": False, "message": "El cuerpo enviado debe ser un objeto JSON válido."}), 400
    try:
        result = GraphStructureService.compare_algorithms(
            str(body.get("kind", "")), body.get("graph"), body.get("start"), body.get("end")
        )
    except ValueError as error:
        return jsonify({"success": False, "message": str(error)}), 400
    return jsonify(_json_safe({"success": True, **result}))


@graph_bp.get("/<structure_id>/history")
def export_graph_history(structure_id):
    """Lossless read-only export, including suspended pre-convergence commands."""
    try:
        GraphStructureService.get_structure(structure_id)
    except KeyError:
        abort(404)
    history = read_graph_history(f"graph::{structure_id}")
    response = jsonify({"schema": "graph-history-export/v1", "history": history,
                        "application_contract": GraphStructureService.SOURCE_CONTRACT,
                        "history_contract": None if GraphStructureService.history_issue(history) else GraphStructureService.SOURCE_CONTRACT,
                        "suspended": bool(GraphStructureService.history_issue(history))})
    response.headers["Cache-Control"] = "private, no-store"
    response.headers["Content-Disposition"] = 'attachment; filename="graph-history.json"'
    return response
