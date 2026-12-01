## ADDED Requirements

### Requirement: Catálogo en una columna en pantalla estrecha
En pantallas de hasta 700 px CSS, la portada SHALL presentar los módulos con una tarjeta por fila en este orden: Ordenamiento, Estructuras secuenciales, Estructuras jerárquicas, Grafos y Tablas hash. En pantallas más amplias SHALL conservar la cuadrícula existente y sus enlaces.

#### Scenario: Recorrer los módulos desde el celular
- **WHEN** el ancho disponible es de 390 px CSS
- **THEN** se ven cinco tarjetas en orden visual y de lectura, una debajo de otra, sin desbordamiento horizontal.

## MODIFIED Requirements

### Requirement: Galería de ejemplos navegable
La portada SHALL mostrar una captura identificada de las 12 estructuras expuestas (pila, cola, cola de prioridad, lista enlazada, lista circular, sublista, ABB, AVL, rojo-negro, montículo binario, grafo y tabla hash), más un arreglo en Ordenamiento y las seis ejecuciones de Grafos: BFS, DFS, Dijkstra, Bellman–Ford, Prim y Kruskal. En pantallas de cualquier ancho la galería SHALL conservar el contador, avanzar cada tres segundos de forma predeterminada y no mostrar una fila de flechas o botones. La superficie de la galería SHALL permitir pausar y reanudar con toque o teclado, y avanzar manualmente con las flechas del teclado al enfocarla. La galería SHALL permanecer quieta por defecto cuando el dispositivo solicita movimiento reducido.

#### Scenario: Ver el carrusel sin controles debajo
- **WHEN** la portada está visible y no hay preferencia de movimiento reducido
- **THEN** las capturas avanzan automáticamente con su contador y no hay botones ni flechas debajo.

#### Scenario: Detener el avance para leer una captura
- **WHEN** la persona activa la pausa tocando la galería o mediante teclado
- **THEN** el ejemplo se queda quieto hasta reanudar y el rótulo accesible corresponde al idioma activo.
