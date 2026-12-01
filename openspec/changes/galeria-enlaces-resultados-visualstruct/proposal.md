## Why
La galería debe permitir ir al ejemplo que se está viendo. Las cinco tarjetas de módulos recortan ilustraciones cuadradas. Las capturas de BFS, DFS, Dijkstra, Prim y Kruskal no dejan ver suficientemente el resultado.

## What Changes
- Reemplazar «Desde el visualizador» por «Abrir» / «Open». Cada una de las 19 diapositivas enlaza al visualizador correspondiente; las de algoritmos de grafos también seleccionan el algoritmo, sin ejecutarlo.
- Mostrar completas las ilustraciones originales de las cinco tarjetas, sin ampliar el ancho ni recortar el alto.
- Renovar solo las capturas de BFS, DFS, Dijkstra, Prim y Kruskal con resultados verificados. Mantener Bellman–Ford y las demás capturas.
- Mantener el orden de las tarjetas, una columna móvil, cuadrícula de escritorio, contador y reproducción sin las antiguas flechas.

## Impact
- Affected specs: portada.
- Affected code: portada, apariencia, enlaces, selección inicial permitida en Grafos y pruebas.
- No cambia la implementación en C ni se ejecuta una operación al entrar desde la portada.
