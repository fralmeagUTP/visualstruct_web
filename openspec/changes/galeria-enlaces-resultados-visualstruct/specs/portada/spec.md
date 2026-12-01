## ADDED Requirements

### Requirement: Abrir el ejemplo de la galería
Cada diapositiva SHALL tener un enlace visible «Abrir» o «Open», según el idioma activo, hacia el visualizador de la estructura o del algoritmo de esa diapositiva.

#### Scenario: Abrir una captura de un algoritmo de grafos
- **WHEN** se activa «Abrir» en la diapositiva de Kruskal
- **THEN** se abre expansión mínima con Kruskal seleccionado, en el mismo idioma, sin ejecutar ni modificar el grafo.

### Requirement: Ilustraciones sin recorte vertical
La portada SHALL mostrar la imagen completa de cada uno de los cinco módulos sin recortes ni deformación, manteniendo el ancho y la cuadrícula definidos por el tamaño de pantalla.

#### Scenario: Comparar tarjeta móvil y de escritorio
- **WHEN** se consulta el catálogo en teléfono o computador
- **THEN** cada ilustración original se ve completa y las cinco tarjetas conservan su orden.

### Requirement: Resultados de Grafos legibles en la galería
Las capturas de BFS y DFS SHALL mostrar su secuencia de visita, Dijkstra SHALL mostrar el camino mínimo y su costo, y Prim y Kruskal SHALL mostrar las aristas elegidas y el peso del árbol devuelto. Las otras capturas no cambian por esta actualización.

#### Scenario: Validar las capturas antes de publicarlas
- **WHEN** se crean o actualizan las cinco capturas
- **THEN** el recorrido, camino o árbol visible se corresponde con la ejecución reproducible del visualizador.
