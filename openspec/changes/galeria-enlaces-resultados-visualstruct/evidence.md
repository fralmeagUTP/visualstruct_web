# Evidencia de aceptación

- Chromium: 19 enlaces por idioma, apertura real desde la diapositiva, selección de Kruskal, DFS, Bellman–Ford y Prim, y un parámetro incompatible vuelve al valor de su fase. No se emite POST al seguir los enlaces. Cinco imágenes originales completas en móvil de 390 px y escritorio de 1366 px.
- Las capturas reflejan una ejecución reproducible de `qa/capture_gallery_graph_results.py`: BFS recorre 1→2→3→4→5→6; DFS, 1→2→3→5→4→6; Dijkstra muestra 1→3→5→6 y peso 9. Los dos algoritmos de expansión producen las mismas cinco aristas del ejemplo, peso total 12; Prim indica además su orden de selección.
- Solo se sustituyeron los cinco WebP indicados, derivados de las capturas PNG del visualizador y codificados en WebP. Bellman–Ford y las otras 13 capturas permanecen idénticas por bytes. No se cambió el código C.
