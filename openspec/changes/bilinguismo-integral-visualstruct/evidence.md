# Primer incremento autorizado

Ejecutado en el candidato aislado basado en GitHub main 4885855. No es un resultado de integración en Windows ni de publicación.

## Hecho en el candidato

- Idioma de enlaces explícitos ES/EN con prioridad sobre preferencia del navegador; español al inicio. Contenido HTML con caché privado. Manifiesto y descargas técnicas no varían por idioma.
- Portada, cabecera, pie, catálogos de las cinco familias y manual principal en ambos idiomas. El manual preserva sus anclas y código C.
- Etiquetas, controles estáticos y ayudas breves en los cinco visualizadores. Las vistas internas conservan idioma de documento español mientras queden mensajes o explicaciones en español. No se declara cobertura integral por haber traducido plantillas.
- En ejecución, el selector cambia el marco y los mensajes comunes que ya se localizaron sin reemplazar controles ni recargar. Queda pendiente repintar la totalidad del contenido dinámico de la vista activa.
- Chromium en 1366 y 390 px: un recorrido BFS pasó a inglés a mitad de traza. Se conservaron el documento, la selección, la entrada, el grafo, el código mostrado, el paso, el ancla y los parámetros; no se reenviaron operaciones. La preferencia llegó al manual y se pudo volver a español.
- La galería de portada quedó cotejada con 13 entradas de estructura/arreglo y seis algoritmos de grafos en el manifiesto de cobertura del proyecto.

## Siguiente incremento

Localizar narración de pasos, variables de presentación, resultados, comparaciones, errores y Ayuda contextual; catalogar mensajes del servidor mediante claves y parámetros sin modificar datos, contratos ni código C. Completar la matriz de recorridos antes de declarar bilingüismo integral. Repetir la validación en el destino canónico, que tiene su propia guarda. El acceso en un teléfono Android físico continúa pendiente.

## Autorización condicionada de publicación

En la llamada posterior, Francisco pidió implementar el alcance completo y autorizó actualizar GitHub y desplegar en el VPS de VisualStruct **solo después** de que todos los cambios estén listos. Una validación parcial no satisface esa condición. BotLab Next permanece en pausa y fuera de alcance.

Preflight de Windows: Desktop-FM en línea y adjunto en el hilo que probó la conexión, pero el envoltorio administrado de comandos rechazó PowerShell antes de ejecutar la preinspección. No se inspeccionó ni modificó el checkout canónico; verificar limpio/HEAD y la guarda cuando esté disponible el canal permitido. No sustituir por evidencia Linux.

## Segundo incremento del candidato

- Ayuda: 19 rutas (manual, cinco módulos y trece guías); se añadieron ejercicios y contenido avanzado EN donde hay equivalencia, manteniendo la referencia original marcada. 52 pruebas de rutas y ayuda focalizadas pasaron. Quedan explicaciones avanzadas por operación, partes de la narración original y mensajes no catalogados.
- Ventanas de trabajo: verificados seis TAD secuenciales, cuatro jerárquicos, Grafos y Hash, y 11 métodos de ordenamiento con pruebas reales de navegador. Los recorridos guardaron datos, trazas, entrada/cursor, código C y stdout sin mutaciones POST al seleccionar idioma. Es evidencia de los casos probados, no de todas las operaciones y comparadores.
- Lote compartido: prueba de Chromium verificó validación del separador, cambio ES/EN en un lote activo y conservación de datos con un único POST. Se localizaron también controles comunes de aula y mensajes de consola vacía, conservando stdout literal.
- Suite integración focalizada: 105 pruebas. Suite de límites y marca/idioma/Ayuda tras los cambios de lote y auxiliares de aula: 199 pruebas. Los archivos de C, dominio, adaptadores y la lógica de negocio no se modificaron.
- Se conservan `qa/inventory_visualstruct_locale.py` como semilla de pendientes y `qa-brechas-iniciales.json` como fotografía histórica de la inspección, no como contador de cierre. Las brechas prioritarias son el texto dinámico avanzado y completar las pruebas de aceptación de los 30 recorridos más invariantes y regresiones.
- No autorizado publicar este subconjunto: todavía no se reunió evidencia integral ni se completó la validación canónica. No se modificaron GitHub ni el VPS.

## Tercer incremento del candidato

- Ayuda directa: se añadieron equivalentes ingleses a los contratos de operación, las notas de memoria y las explicaciones de los fragmentos C de las 13 guías. El manual inglés comparte la ayuda de entrada por lotes. Se conservan los identificadores, el código original y la referencia española, identificada como tal. Queda por cotejar prosa avanzada antigua, microejemplos de ordenamiento y explicaciones dinámicas menos comunes.
- Secuenciales: el recorrido completo de inserción en seis estructuras produjo 90 capturas en Chromium. Se verificaron el error de pila vacía, el reinicio y el cambio de idioma con el cursor activo. No es evidencia de todas las trazas de borrado, búsqueda, limpieza o estados raros.
- Grafos y Hash: Chromium verificó representaciones y mensajes de inserción, memoria intermedia y el error por clave ausente/borde de Dijkstra. Las tres comparaciones de grafos y una de hashing pasaron por API sin mutar la sesión. El DOM actual no monta estos comparadores, por lo que no se declara una prueba interactiva.
- Jerárquicas: se localizaron los rótulos de observación de reservas y enlaces, el arreglo y árbol del heap, estados de memoria, salida de consulta, capacidad y vida de buffers. Cuatro recorridos de Chromium verificaron cambio de idioma con inserción, comparación y error, además de las nuevas notas de AVL, rojo-negro y heap; se mantuvieron cursores, código C, consola y tres POST esperados por recorrido.
- Pasaron 199 pruebas focales de límites, marca, ayuda e idioma antes del último ajuste de rótulos. Las cuatro pruebas de navegador se repitieron después del ajuste y pasaron. La suite amplia no es verde en la línea base, según el registro adjunto. Faltan certificación bilingüe exhaustiva, revisión canónica y publicación.

## Prueba de aceptación representativa y errores HTML

- qa/visualstruct_locale_acceptance.py: pasaron cinco familias en español (1366 px) e inglés (430 px). Cada combinación ejecutó un caso válido, un rechazo y una guía directa: 30 comprobaciones. El rechazo de Dijkstra mantiene el identificador C GRAFO_PESO_NEGATIVO; Hash, ABB, Pila y Ordenamiento comprobaron textos propios de validación. Se repitieron cambios de idioma con traza de Grafo y Hash sin nuevo POST ni cambio de estado.
- Las páginas documentales 404 y 500 se localizan de acuerdo con el idioma solicitado y no muestran el detalle interno. Se preservan el estado HTTP, los contratos de API y descarga y la separación de caché por preferencia y tipo de contenido. El idioma principal y título del documento de trabajo se actualizan en el cambio de idioma sin documentar como completa la traducción de trazas (Content-Language aún no se certifica para esas vistas).
- Pasaron 204 pruebas focales. Waitress arrancó en modo producción y comprobó salud, portada EN, página 404 ES, cuatro recursos configurados en el manifiesto y descarga canónica C. Esto es prueba del servidor de aplicación local, no de construcción de imagen Compose ni del VPS.
- Queda inventariar y cotejar la narración técnica aún sin cobertura, otros estados poco frecuentes y accesibilidad con tecnología de asistencia, además de la guarda canónica y la fase de publicación.

## Validación de compatibilidad con producción

Se verificó la imagen activa original en modo lectura. El nuevo candidato mantiene su C/H de Grafos byte a byte; su código compila como C17 con advertencias tratadas como error. Se conservan el límite de 30 vértices, el orden de Prim, la distinción entre retorno y diagnóstico interno, la proyección del código por operación y el flujo de resultados sin desplazamiento interno. No se sustituyó ninguna imagen activa en esta fase.

- Pasaron 211 pruebas focalizadas en la versión de compatibilidad, más validación de portada en los dos idiomas, en 1366/390 px, con teclado, navegación, 19 imágenes, reducción de movimiento y manifiesto.
- En Chromium, Prim pasó los modos normal y paso a paso en los dos idiomas; el grafo de diez vértices conservó peso 31 sin fabricar una traza, incluso al cambiar de idioma. Pasaron BFS y Dijkstra activos y Hash con colisiones y destrucción de tabla. La matriz de cinco módulos volvió a pasar al arrancar Waitress en modo producción.
- Se repitieron los once métodos de ordenamiento, vistas técnicas tardías de Burbuja, Merge, Counting y Radix, y las cuatro vistas jerárquicas con cursores intactos.
- Abrir por enlace explícito ES/EN conserva el idioma al entrar a un módulo o a Ayuda incluso sin cookie compatible. Los resultados técnicos permanecen en su forma original.
- Pendiente verificación total de escenarios excepcionales y revisión final de publicación; no se afirma verificación Android en dispositivo físico ni publicación a partir de esta evidencia.

### Consistencia de Ayuda y descargas

- El manual, Ayuda de Grafos y la guía específica usan 30 vértices distintos y explican por separado el presupuesto de 4.000 eventos, sin recortar pasos. En modo normal se obtiene el resultado completo. Se adaptaron las pruebas fronterizas al límite vigente, sin perder comprobaciones de sesión y rechazo.
- Se descargaron C y encabezado desde las 13 guías en ambos idiomas. Coinciden byte a byte con los archivos originales. Los cuatro main.c de sesión mantienen mismos bytes, caché privada y nombre de descarga.
- Se repitió Prim normal y paso a paso en Chromium en ambos idiomas. El caso de peso 31 conserva el resultado, explica en ambos idiomas por qué no hay traza y no repite la operación al cambiar de idioma.
