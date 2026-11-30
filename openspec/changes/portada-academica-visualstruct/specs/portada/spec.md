## ADDED Requirements

### Requirement: Explorar desde una portada sencilla
VisualStruct SHALL presentar una introducción breve y un único catálogo de cinco módulos, con acceso al manual sin interponer registro, tutorial o pantalla adicional.

#### Scenario: Primera visita desde un teléfono o computador
- **WHEN** una persona llega al inicio
- **THEN** encuentra Inicio, Ordenamiento, Secuenciales, Jerárquicas, Grafos, Tabla hash y Ayuda en ese orden en el menú; el catálogo permite abrir cada módulo por su ruta actual y la presentación no duplica esos accesos.

### Requirement: Identidad académica legible
La cabecera de todas las páginas HTML del producto SHALL mostrar Vértices junto a los logos aprobados del programa de Ingeniería de Sistemas y Computación y de la UTP, en ese orden. Nyquist y Robótica Aplicada SHALL aparecer en el pie compartido de todas las páginas HTML del producto, incluidas portada, módulos, visualizadores y ayuda, e identificarse con texto accesible. «Universidad Tecnológica de Pereira» SHALL cerrar el pie, debajo de ambos logos, centrado y sin traducir.

#### Scenario: Lectura en una pantalla estrecha
- **WHEN** la persona consulta la portada en pantalla estrecha
- **THEN** los logos conservan sus proporciones, no hay desplazamiento horizontal y las acciones siguen accesibles por teclado.

### Requirement: Créditos visibles sin recargar la portada
La portada SHALL mostrar al equipo de desarrollo antes del pie con nombres y correos institucionales; la presentación inicial SHALL explicar visualización, ejecución paso a paso y observación de resultados.

#### Scenario: Recorrido completo desde Inicio
- **WHEN** se cruza la portada desde el menú hasta el pie
- **THEN** se ve la presentación, el catálogo único y el equipo antes de los grupos de investigación.


### Requirement: Galería de ejemplos navegable
La portada SHALL mostrar una captura identificada de las 12 estructuras expuestas (pila, cola, cola de prioridad, lista enlazada, lista circular, sublista, ABB, AVL, rojo-negro, montículo binario, grafo y tabla hash), más un arreglo en Ordenamiento y las seis ejecuciones de Grafos: BFS, DFS, Dijkstra, Bellman–Ford, Prim y Kruskal. La galería SHALL avanzar cada tres segundos, permitir pausa y avance manual y no arrancar automáticamente si el dispositivo solicita movimiento reducido.

#### Scenario: Consulta manual en escritorio o móvil
- **WHEN** la persona pausa la galería o navega con las flechas mediante toque o teclado
- **THEN** el ejemplo se puede leer sin que cambie automáticamente; los controles y rótulos están en el idioma activo.

### Requirement: Control técnico contextual
El control Mostrar código y detalles técnicos SHALL conservar su funcionamiento y aparecer solo en un visualizador cuya selección actual tenga código didáctico, no en la portada ni en vistas sin código seleccionado; su rótulo y ayuda SHALL estar en ES o EN.

#### Scenario: Abrir y cerrar los detalles al trabajar
- **WHEN** el usuario selecciona una operación con código en un visualizador
- **THEN** puede abrir y cerrar código y detalles con el control existente.
- **WHEN** pasa a una vista sin código disponible
- **THEN** el control no está visible ni habilitado y su preferencia se conserva.
