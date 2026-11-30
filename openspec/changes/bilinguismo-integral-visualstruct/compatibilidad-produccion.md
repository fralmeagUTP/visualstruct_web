# Compatibilidad de la versión de VisualStruct

La línea principal previa a la revisión y la imagen activa del VPS no son equivalentes. La siguiente versión no debe volver a introducir el parámetro público de diagnóstico, reducir el límite de 30 vértices, cambiar las aristas resaltadas ni mostrar Prim en el orden en que el TAD serializa la lista de retorno.

- Mantener exactos los bytes del C y del encabezado de Grafos de la versión servida. El diagnóstico sigue siendo interno a la implementación; no se agrega a las funciones públicas.
- Resultados largos en el flujo del documento. Solo el área de dibujo y el lector de código conservan un viewport independiente. Mantener los índices de líneas del C al mostrar su ámbito pedagógico.
- Selección de Prim: con las aristas no dirigidas 1–2 (9), 1–3 (1) y 3–2 (2), desde 1 aparecen 1→3, 3→2, total 3; el retorno C se conserva como evidencia en su orden original. Kruskal no cambia.
- Caso sin traza almacenada: 10 vértices, 19 aristas, raíz 6, nueve selecciones y costo 31. La vista explica en ambos idiomas que no hay pasos guardados. Cambiar idioma no ejecuta otra petición.
- Pruebas locales reproducibles: qa/visualstruct_locale_acceptance.py, qa/graph_prim_bilingual_smoke.py, tests/test_prim_selection_order.py y tests/test_visualstruct_production_contract.py.
- La comprobación de la imagen activa fue de solo lectura. La validación canónica, la construcción de una imagen aislada y la verificación de GitHub y VPS no se declaran realizadas por este documento.
