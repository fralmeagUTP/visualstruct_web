# VisualStruct | Especificaciones para revisión

**Estado:** diseño visual aprobado. Este documento consolida el alcance para revisión de Francisco; todavía no autoriza formalizar el OpenSpec, iniciar la implementación ni publicar. Las capturas aprobadas corresponden a una copia de prueba, no a la versión publicada.

## 1. Objetivo y alcance

Dar a VisualStruct una identidad propia y una portada académica clara, en la misma familia visual de BotLab Next, DataFlow y PixelSpectra, sin recargarla. Mantener la entrada directa al laboratorio, las rutas actuales de trabajo y la ejecución de las estructuras y algoritmos. Incorporar español e inglés en **todo VisualStruct**, no solo en la portada.

## 2. Identidad, cabecera y pie compartidos

- **Identidad:** usar **Vértices**, la opción aprobada: una V de tres vértices conectados, en verde petróleo. Usar el logotipo con nombre en cabecera y el símbolo sin texto para el ícono de pestaña y el acceso directo de Android.
- **Cabecera de todas las páginas:** Vértices enlaza a Inicio. En el bloque institucional aparece primero **Ingeniería de Sistemas y Computación**, después el logo **verde de la UTP**, con el mismo archivo usado en BotLab Next. Ambos deben verse más grandes que en la primera maqueta, conservar su proporción y tener texto alternativo.
- **Menú:** **Inicio → Ordenamiento → Secuenciales → Jerárquicas → Grafos → Tabla hash → Ayuda**. Cada enlace conserva su destino actual; Ayuda abre el manual existente. El selector **ES/EN** permanece visible y separado del menú. En móvil, el menú puede desplegarse sin cambiar el orden.
- **Pie de todas las páginas:** logos ampliados de **Nyquist** y **Robótica Aplicada**, con sus rótulos accesibles. Justo debajo, como última línea centrada: **Universidad Tecnológica de Pereira**. El nombre oficial no se traduce.
- **Cobertura:** la misma cabecera y el mismo pie en portada, catálogos, módulos, visualizadores, manual y páginas web de Ayuda, en ambos idiomas. Los archivos descargables no necesitan incorporar navegación web.

## 3. Portada

1. Justo después del menú, conservar el bloque **Laboratorio académico · Estructuras de datos**. La presentación ampliada explica que VisualStruct permite insertar, eliminar y buscar datos; construir grafos y comparar métodos de ordenamiento; ejecutar algoritmos paso a paso; observar cambios y resultados; y consultar cómo se implementan en C.
2. Acompañar la presentación con el carrusel definido en el apartado 4. En escritorio, texto y carrusel lado a lado; en celular, apilados sin desplazamiento horizontal.
3. No incluir los botones **Explorar módulos** ni **Consultar manual** en la presentación: el menú y el catálogo ya dan esos accesos.
4. Debajo, conservar un solo catálogo con los grupos actuales: **Ordenamiento, Estructuras secuenciales, Estructuras jerárquicas, Grafos y Tablas hash**. Abrir un módulo lleva a su flujo actual, sin pantalla intermedia.
5. Antes del pie, mostrar **Autores de VisualStruct** en este orden. En inglés se traduce el encabezado, no los nombres ni los correos:

   - **Jimy Alexander Cortés Osorio** · [jacoper@utp.edu.co](mailto:jacoper@utp.edu.co)
   - **Francisco Alejandro Medina Aguirre** · [famedina@utp.edu.co](mailto:famedina@utp.edu.co)

## 4. Carrusel: cobertura de las 19 capturas aprobadas

Mostrar capturas del visualizador con datos de ejemplo, no ilustraciones genéricas. Cada imagen lleva nombre y descripción alternativa en el idioma seleccionado. En Grafos, cada algoritmo se identifica con su ejecución o resultado real.

| Grupo | Capturas requeridas | Total |
| --- | --- | ---: |
| Secuenciales | Pila, cola, cola de prioridad, lista enlazada, lista circular y sublista | 6 |
| Jerárquicas | Árbol binario de búsqueda (ABB), AVL, rojo-negro y montículo binario | 4 |
| Tablas hash | Tabla hash con elementos ubicados en sus posiciones | 1 |
| Ordenamiento | Arreglo de ejemplo en el visualizador | 1 |
| Grafos: construcción | Grafo con vértices y aristas | 1 |
| Grafos: recorridos | BFS, DFS | 2 |
| Grafos: camino mínimo | Dijkstra, Bellman–Ford | 2 |
| Grafos: expansión mínima | Prim, Kruskal | 2 |
| **Total** | **12 estructuras, 1 arreglo y 6 ejecuciones de grafos** | **19** |

- Avanzar **cada 3 segundos**, con contador, flechas anterior/siguiente y control de pausa y reproducción. El avance manual deja la imagen detenida para leerla.
- No iniciar automáticamente si el dispositivo tiene activado **movimiento reducido**. Los controles funcionan por teclado y toque. El avance automático no mueve el foco ni anuncia cada imagen al lector de pantalla.
- Para cada captura, registrar estructura o algoritmo, datos de ejemplo y pantalla de origen. Verificar que no falte ninguna imagen y que cada rótulo coincida con lo mostrado. No se exige una diapositiva por método de ordenamiento; sí se exige cada uno de los seis algoritmos de grafos enumerados.

## 5. Código y detalles técnicos durante el trabajo

Conservar la casilla **Mostrar código y detalles técnicos** y el texto **Oculta o muestra C y memoria dentro de los módulos.** Se muestra y se habilita dentro del visualizador solo cuando la opción u operación seleccionada tiene código o contenido técnico disponible. No se muestra en portada, catálogos, pantallas sin selección o selecciones sin contenido técnico.

Marcar o desmarcar la casilla abre o cierra la vista técnica sin reiniciar la ejecución ni cambiar los datos. La preferencia se conserva al volver a una opción compatible. En inglés, tanto la etiqueta como el texto de ayuda se localizan.

## 6. Bilingüismo integral ES/EN

- **Cobertura:** portada, menú, catálogos y los cinco visualizadores; etiquetas y formularios; operaciones y controles; pasos de ejecución, resultados, explicaciones, leyendas y ayudas contextuales; manual y páginas de Ayuda; avisos, validaciones, errores, estados vacíos y etiquetas accesibles. Los textos generados por la aplicación también deben localizarse, incluidos los que llegan después de una operación.
- **Continuidad:** español por defecto. La elección persiste entre rutas y en visitas posteriores cuando el navegador permita guardarla. Un enlace directo puede indicar su idioma. Cambiar de idioma conserva la ruta, los parámetros y la sección cuando apliquen; durante una práctica conserva la estructura, sus datos, formularios, operación y paso actual. No debe volver a ejecutar una operación ni reiniciar la práctica.
- **Contenido que no se traduce:** código fuente C, sintaxis, identificadores, valores introducidos por la persona, nombres propios y salida literal del programa. Sí se traducen sus títulos, explicaciones y mensajes de interfaz. Si aparece una traza histórica en su idioma original, se identifica como tal sin modificarla.
- **Criterio de cierre:** recorrer los cinco módulos y Ayuda en ES y EN, incluyendo éxito, validación de entrada y cambio de idioma con una ejecución en curso. No anunciar bilingüismo completo hasta verificar los recorridos internos, no solo el marco visual.

## 7. Acceso directo en Android

Desde Chrome en Android, al agregar VisualStruct a la pantalla de inicio, el acceso debe mostrar el símbolo **Vértices** y abrir la portada. Preparar el manifiesto web y variantes PNG de **192 × 192** y **512 × 512**, normales y adaptables al recorte del dispositivo. El acceso no promete uso sin conexión.

**Aceptación:** verificar el manifiesto y los íconos; luego, en un Android físico con Chrome, crear un acceso nuevo desde la URL autorizada, comprobar la marca, abrirlo y confirmar el destino. La emulación no sustituye la prueba del teléfono.

## 8. Verificación y estado

| Prueba de aceptación | Qué debe comprobarse |
| --- | --- |
| Navegación y marco común | Menú y destinos correctos, cabecera y pie compartidos, logos legibles y controles accesibles en escritorio y móvil. |
| Carrusel | 19 capturas identificadas, cambio cada 3 s, pausa, flechas y movimiento reducido. |
| Casilla técnica | Visible y operativa con código, ausente sin código, etiqueta y ayuda en ES/EN, datos y ejecución intactos. |
| Idioma | Ambos idiomas en los cinco módulos y Ayuda; cambio durante una operación con conservación de estado. |
| Android | Manifiesto e ícono correctos y acceso creado y abierto en un teléfono físico. |
| Regresión | Rutas anteriores, carga de datos, pasos, resultados y código C siguen funcionando sin cambios de lógica. |

**Demostrado en la copia de prueba:** identidad Vértices y recursos Android; portada revisada en escritorio y móvil; carrusel de 19 capturas; cabecera y pie compartidos en rutas representativas, incluida Ayuda; y casilla técnica contextual. El selector demostró ES/EN en la portada y textos compartidos, no en todo el contenido interno.

**Pendiente de aprobación y trabajo posterior:** formalizar el OpenSpec con propuesta, diseño, requisitos y tareas; integrar y validar los cambios en el proyecto; completar el bilingüismo interno; y verificar el acceso en un Android físico cuando haya una URL autorizada para probarlo. No se ha actualizado GitHub ni el VPS con este trabajo. La publicación no forma parte de esta entrega. **BotLab Next sigue en pausa.**
