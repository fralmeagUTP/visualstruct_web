/* Presentation-only catalog. Never apply to C code, stdout or operation data. */
(() => {
  "use strict";
  const entries = new Map(Object.entries({
  "Grafo": "Graph",
  "Tabla Hash": "Hash table",
  "Grafo dirigido o no dirigido con recorridos y algoritmos clásicos.": "Directed or undirected graph with traversals and classic algorithms.",
  "Tabla hash de capacidad fija con claves/valores enteros y encadenamiento separado.": "Fixed-capacity hash table with integer keys and values and separate chaining.",
  "Construcción del grafo": "Graph construction",
  "Recorridos": "Traversals",
  "Camino mínimo": "Shortest paths",
  "Árbol de expansión mínima": "Minimum spanning tree",
  "Configura tipo de grafo y administra vértices/aristas.": "Configure the graph type and manage vertices and edges.",
  "Ejecuta BFS o DFS y analiza el orden de visita.": "Run BFS or DFS and analyze visit order.",
  "Calcula rutas mínimas con Dijkstra o Bellman-Ford.": "Compute shortest paths with Dijkstra or Bellman-Ford.",
  "Código C canónico del libro — tad_grafo.c": "Canonical C code from the book — tad_grafo.c",
  "Código C": "C code",
  "Crear grafo": "Create graph",
  "Tipo": "Type",
  "No dirigido": "Undirected",
  "Dirigido": "Directed",
  "Generar grafo aleatorio": "Generate random graph",
  "Cantidad de vértices (máximo 15)": "Number of vertices (maximum 15)",
  "Insertar vértice": "Insert vertex",
  "Eliminar vértice": "Remove vertex",
  "Vértice": "Vertex",
  "Insertar arista": "Insert edge",
  "Eliminar arista": "Remove edge",
  "Origen": "Source",
  "Destino": "Destination",
  "Peso": "Weight",
  "Existe vértice": "Check whether vertex exists",
  "Existe arista": "Check whether edge exists",
  "Listar vértices": "List vertices",
  "Listar aristas": "List edges",
  "Vecinos": "Neighbors",
  "Consultar peso": "Look up weight",
  "Inicio": "Start",
  "Limpiar grafo": "Clear graph",
  "Crear tabla": "Create table",
  "Capacidad": "Capacity",
  "Insertar/Actualizar clave-valor": "Insert/update key-value pair",
  "Clave": "Key",
  "Valor entero": "Integer value",
  "Simular fallo de malloc": "Simulate malloc failure",
  "Buscar clave": "Look up key",
  "Verificar existencia de clave": "Check whether key exists",
  "Eliminar clave": "Remove key",
  "Listar claves": "List keys",
  "Listar valores": "List values",
  "Listar ítems": "List entries",
  "Tamaño/capacidad/factor": "Size/capacity/load factor",
  "Limpiar tabla": "Clear table",
  "Destruir tabla": "Destroy table",
  "Grafo vacío": "Empty graph",
  "Un solo vértice": "Single vertex",
  "Vértice aislado": "Isolated vertex",
  "Grafo desconectado": "Disconnected graph",
  "Ciclo": "Cycle",
  "Completo pequeño": "Small complete graph",
  "Ruta indirecta más barata": "Cheaper indirect path",
  "Destino inalcanzable": "Unreachable destination",
  "Peso negativo": "Negative weight",
  "Ciclo negativo alcanzable": "Reachable negative cycle",
  "Ciclo negativo no alcanzable": "Unreachable negative cycle",
  "Varios MST de igual peso": "Several equal-weight MSTs",
  "Tabla vacía": "Empty table",
  "Capacidad 1": "Capacity 1",
  "Sin colisión": "No collision",
  "Colisión múltiple": "Multiple collision",
  "Actualizar sin reservar": "Update without allocating",
  "Buscar en cabecera": "Look up at head",
  "Buscar en medio": "Look up in middle",
  "Buscar al final": "Look up at tail",
  "Buscar ausente": "Look up missing key",
  "Eliminar cabecera": "Remove head",
  "Eliminar intermedio": "Remove middle entry",
  "Eliminar ausente": "Remove missing key",
  "Clave cero": "Zero key",
  "Clave negativa": "Negative key",
  "Límite INT_MAX": "INT_MAX boundary",
  "Factor de carga bajo": "Low load factor",
  "Factor de carga alto": "High load factor",
  "Fallo de memoria": "Allocation failure",
  "Operación aplicada.": "Operation applied.",
  "Operación completada.": "Operation completed.",
  "Sin acciones ejecutadas.": "No actions executed.",
  "Sin funciones detectadas": "No functions detected",
  "Controlar ejecución": "Control execution",
  "Última operación:": "Last operation:",
  "Registro técnico de punteros y ámbitos": "Technical pointer and scope log",
  "Registro técnico completo de memoria": "Full technical memory log",
  "Cadena antes/después y evidencia": "Before/after chain and evidence",
  "Variables tipadas / alcance": "Typed variables / scope",
  "Complejidad": "Complexity",
  "Heap y máscaras de inicialización": "Heap and initialization masks",
  "Arreglo de punteros THNodo *": "THNodo * pointer array",
  "Almacenamiento de salida int": "int output storage",
  "Buffer C char[] / bytes inicializados": "C char[] buffer / initialized bytes",
  "Representaciones C / API": "C / API representations",
  "Vida de buckets / raíz C": "Bucket lifetime / C root",
  "Memoria C por instrucción": "C memory per instruction",
  "Reservas y enlaces C (identidades simbólicas)": "C allocations and links (symbolic identities)",
  "(sin salida printf en esta ruta)": "(no printf output on this path)",
  "Entrada:": "Input:",
  "Salida:": "Output:",
  "Acción actual: -": "Current action: —",
  "Sin variables locales activas. Las reservas tienen su propia vida.": "No active local variables. Allocations have their own lifetime.",
  "Sin nodos vivos registrados.": "No live nodes recorded.",
  "Sin variables locales activas; no significa que los nodos publicados sean NULL.": "No active local variables; this does not mean published nodes are NULL.",
  "No descubierto": "Undiscovered",
  "Frontera": "Frontier",
  "Activo": "Active",
  "Cerrado": "Closed",
  "sí; estado intacto": "yes; state unchanged",
  "sí": "yes",
  "no": "no",
  "ninguno": "none",
  "sin cálculo": "not computed",
  "ámbito terminado": "scope ended",
  "sin inicializar": "uninitialized",
  "Crear/Reiniciar: limpia la estructura e inicializa un grafo vacío con el tipo elegido (dirigido o no dirigido).": "Create/reset: clears the structure and initializes an empty graph of the selected type (directed or undirected).",
  "Construcción del grafo: define si es dirigido o no dirigido, luego agrega o elimina vértices/aristas. La simulación debe reflejar altas, bajas y consultas sobre la lista de adyacencia.": "Graph construction: choose directed or undirected, then add or remove vertices and edges. The simulation shows changes and queries against the adjacency list.",
  "Camino mínimo: compara distancias tentativas y predecesores para reconstruir la ruta de menor costo.": "Shortest paths: compare tentative distances and predecessors to reconstruct the lowest-cost path.",
  "Árbol de expansión mínima: selecciona aristas de menor costo para conectar todos los vértices sin formar ciclos.": "Minimum spanning tree: select the lowest-cost edges to connect all vertices without forming cycles.",
  "Recorridos: usan Trabajo para evitar visitas repetidas y publican las marcas del grafo sólo al terminar correctamente.": "Traversals: use Trabajo to avoid repeated visits and publish graph marks only on successful completion.",
  "BFS (anchura): usa t.prev como cola FIFO de índices, con capacidad n. Visita por niveles: primero los vecinos cercanos, luego los de mayor distancia.": "BFS uses t.prev as a FIFO queue of indices with capacity n. It visits in layers, nearest neighbors first.",
  "DFS (profundidad): sigue una rama mediante llamadas recursivas y luego retrocede con backtracking.": "DFS follows a branch through recursive calls and then backtracks.",
  "Dijkstra: selecciona el vértice no visitado con menor distancia y relaja sus aristas salientes. Requiere pesos no negativos.": "Dijkstra selects the unvisited vertex with the smallest distance and relaxes its outgoing edges. It requires nonnegative weights.",
  "Bellman-Ford: relaja todas las aristas en V-1 iteraciones y detecta ciclos negativos en una pasada final.": "Bellman-Ford relaxes all edges in V-1 iterations and detects negative cycles in a final pass.",
  "Prim: crece un árbol desde un vértice inicial, agregando siempre la arista mínima que conecta un nodo nuevo. Exige arcos simétricos y conexión completa; informa GrafoEstado al fallar.": "Prim grows a tree from a starting vertex by adding the lightest edge that connects a new node. It requires symmetric arcs and a connected graph, and reports GrafoEstado on failure.",
  "Kruskal: ordena aristas por peso y evita ciclos con conjuntos. Si no conecta todos los vértices, libera el resultado parcial e informa GRAFO_DESCONECTADO.": "Kruskal sorts edges by weight and uses sets to prevent cycles. If not all vertices are connected, it frees the partial result and reports GRAFO_DESCONECTADO.",
  "Generación aleatoria: con N vértices construye un grafo conectado base y agrega aristas extra, manteniendo pesos positivos para facilitar pruebas de recorridos y caminos.": "Random generation builds a connected graph on N vertices, then adds extra edges with positive weights for traversal and path tests.",
  "Insertar vértice: agrega el vértice si no existe y actualiza la representación del grafo.": "Insert vertex: adds the vertex if missing and updates the graph representation.",
  "Eliminar vértice: quita el vértice y todas sus aristas incidentes para conservar consistencia.": "Remove vertex: removes the vertex and all incident edges to preserve consistency.",
  "Insertar arista/arco: conecta origen-destino con su peso. En no dirigido se refleja en ambos sentidos.": "Insert edge/arc: connects source and destination with the specified weight. In an undirected graph it is reflected in both directions.",
  "Eliminar arista/arco: borra la conexión indicada (y su espejo si el grafo no es dirigido).": "Remove edge/arc: deletes the specified connection (and its reverse in an undirected graph).",
  "Peso de arista: consulta el costo asociado a una conexión origen-destino.": "Edge weight: looks up the cost of a source-to-destination connection.",
  "Aristas: devuelve las conexiones actuales con sus pesos.": "Edges: returns the current connections and their weights.",
  "Vértices: devuelve el conjunto actual de vértices del grafo.": "Vertices: returns the current set of graph vertices.",
  "Vecinos: lista sucesores/adyacentes del vértice según el tipo de grafo.": "Neighbors: lists successors or adjacent vertices based on the graph type.",
  "Ejecuta Prim o Kruskal en grafos no dirigidos.": "Run Prim or Kruskal on undirected graphs.",
  "Una entrada inválida termina sin inventar visitas.": "Invalid input ends without fabricating visits.",
  "La frontera contiene y extrae un único vértice.": "The frontier contains and removes a single vertex.",
  "El recorrido solo cubre la componente alcanzable.": "The traversal covers only the reachable component.",
  "Una ejecución desde A no visita la otra componente.": "Starting from A does not visit the other component.",
  "La marca impide visitar indefinidamente el ciclo.": "The visit mark prevents looping indefinitely.",
  "Un vértice puede tener varios predecesores sin formar ciclo.": "A vertex can have multiple predecessors without forming a cycle.",
  "El orden de vecinos determina desempates.": "Neighbor order breaks ties.",
  "Menor costo no significa menor número de aristas.": "Lower cost does not mean fewer edges.",
  "Inalcanzable no equivale a ciclo negativo.": "Being unreachable does not imply a negative cycle.",
  "Bellman-Ford admite pesos negativos sin ciclo negativo.": "Bellman-Ford accepts negative weights in the absence of a negative cycle.",
  "Una relajación adicional demuestra el ciclo negativo alcanzable.": "An additional relaxation reveals the reachable negative cycle.",
  "Solo los ciclos alcanzables desde el origen afectan sus distancias.": "Only cycles reachable from the source affect its distances.",
  "Puede cambiar el conjunto de aristas y conservarse el peso óptimo.": "The edge set may change while the optimal weight remains the same.",
  "Una búsqueda vacía termina sin comparar nodos.": "Searching an empty table ends without comparing nodes.",
  "Con capacidad 1, toda clave comparte el bucket 0.": "At capacity 1, every key shares bucket 0.",
  "Una buena distribución mantiene cadenas cortas.": "A good distribution keeps chains short.",
  "1, 4 y 7 comparten bucket porque son congruentes módulo 3.": "1, 4 and 7 share a bucket because they are congruent modulo 3.",
  "Actualizar conserva cantidad, dirección y colisiones.": "Updating preserves the size, address and collisions.",
  "La clave más reciente queda en la cabecera de la cadena.": "The most recent key is at the head of the chain.",
  "La búsqueda avanza por siguiente hasta encontrar la clave.": "Lookup follows siguiente until it finds the key.",
  "La cola de la cadena exige visitar todos los nodos anteriores.": "Reaching the tail requires visiting every preceding node.",
  "Una clave ausente recorre toda su cadena y retorna false.": "Looking up a missing key traverses the entire chain and returns false.",
  "La cabecera se sustituye por actual->siguiente.": "The head is replaced with actual->siguiente.",
  "anterior->siguiente evita perder el resto de la cadena.": "anterior->siguiente prevents losing the rest of the chain.",
  "Sin coincidencia no hay unlink, free ni cambio de cantidad.": "No match means no unlink, free or size change.",
  "0 % capacidad siempre selecciona el bucket 0.": "0 % capacity always selects bucket 0.",
  "El residuo negativo de C se normaliza a un índice válido.": "C's negative remainder is normalized to a valid index.",
  "Las claves de int C se mantienen exactas en la visualización.": "C int keys remain exact in the visualization.",
  "Un α bajo suele reducir las comparaciones observadas.": "A low α typically reduces the number of comparisons observed.",
  "Un α alto no garantiza, pero puede aumentar cadenas y costo.": "A high α can increase chain length and cost, but does not guarantee it.",
  "Si malloc devuelve NULL, se retorna false sin modificar la tabla.": "If malloc returns NULL, the function returns false without modifying the table.",
  "El ejemplo se construye mediante operaciones públicas y no cambia al reproducir.": "The example is built through public operations and does not change during replay.",
  "La estructura fue reiniciada.": "The data structure was reset.",
  "Debes seleccionar una operación.": "Select an operation.",
  "Debes seleccionar una operación válida.": "Select a valid operation.",
  "El payload enviado es inválido.": "The request payload is invalid.",
  "La estructura solicitada no existe.": "The requested data structure does not exist.",
  "Ejecutando subrutina...": "Running subroutine...",
  "No fue posible completar la operación.": "The operation could not be completed.",
  "Estado histórico suspendido: conserva el historial y restablece la tabla para continuar.": "Historical state is suspended: save the history and reset the table to continue.",
  "Captura JPG preparada; revisa las descargas del navegador.": "JPG screenshot is ready; check your browser downloads.",
  "No se pudo exportar la captura.": "The screenshot could not be exported.",
  "Selecciona un ejemplo guiado.": "Select a guided example.",
  "No se pudo confirmar el restablecimiento. Recarga para comprobar el estado de la sesión.": "Reset could not be confirmed. Reload to check the session state.",
  "Estado inicial": "Initial state",
  "Preparar argumentos": "Prepare arguments",
  "Recibir retorno": "Receive return value",
  "Preparar liberación": "Prepare deallocation",
  "Publicar resultado": "Publish result",
  "Publicar resultado de la aplicación": "Publish application result",
  "Rechazar solicitud antes de ejecutar C": "Reject request before running C",
  "Entrar en la función": "Enter the function",
  "Recibir parámetro": "Receive parameter",
  "Entrar en el bloque": "Enter the block",
  "Salir del bloque": "Exit the block",
  "Declarar variable": "Declare variable",
  "Escribir un valor": "Write a value",
  "Comprobar condición": "Check condition",
  "Evaluar operando": "Evaluate operand",
  "Reservar memoria": "Allocate memory",
  "Liberar memoria": "Free memory",
  "Llamar función": "Call function",
  "Retornar": "Return",
  "Volver al llamador": "Return to caller",
  "Escribir en la consola": "Write to console",
  "Salir del bucle": "Exit loop",
  "Continuar el bucle": "Continue loop",
  "Instrucción C": "C instruction"
}));
  const bound = new WeakMap();
  const refreshers = new WeakMap();
  entries.set("Vértice agregado.", "Vertex added.");
  entries.set("Vértice insertado.", "Vertex inserted.");
  entries.set("Vértice eliminado.", "Vertex removed.");
  entries.set("La arista no existe.", "The edge does not exist.");
  entries.set("El vértice no existe.", "The vertex does not exist.");
  entries.set("Tabla creada.", "Table created.");
  entries.set("Clave no encontrada.", "Key not found.");
  entries.set("Clave eliminada.", "Key removed.");
  entries.set("El cuerpo enviado debe ser un objeto JSON válido.", "The request body must be a valid JSON object.");
  entries.set("Operacion aplicada.", "Operation applied.");
  entries.set("Algoritmo preparado: resultado pendiente hasta completar la traza.", "Algorithm ready: the result is pending until the trace is complete.");
  entries.set("Operación preparada: resultado pendiente hasta completar la traza.", "Operation ready: the result is pending until the trace is complete.");
  entries.set("Antes de ejecutar: ninguna instrucción resaltada.", "Before execution: no highlighted instruction.");
  entries.set("Tabla Hash (encadenamiento separado)", "Hash table (separate chaining)");
  entries.set("Grafo vacío. Crea vértices para iniciar.", "Empty graph. Add vertices to get started.");
  entries.set("vacío", "empty");
  entries.set("Sin traza cargada.", "No trace loaded.");
  entries.set("Sesión anterior: se conservan todos los vértices. Elimina vértices o limpia para volver al límite de 15; las inserciones y algoritmos están bloqueados mientras lo supere.", "Existing session: all vertices are retained. Remove vertices or clear the graph to return to the limit of 15. Insertions and algorithms remain disabled while the limit is exceeded.");
  entries.set("Límite educativo: 15 vértices. No se truncan grafos ni se cambia el C descargable.", "Teaching limit: 15 vertices. Graphs are not truncated and downloadable C code is unchanged.");
  entries.set("Imagen ampliada. Desplaza esta área para ver todos los nodos y pesos; el código permanece fijo.", "Zoomed view. Scroll this area to see all nodes and weights; the code stays fixed.");

  entries.set("Cerrar paso a paso", "Close step-by-step mode");
  entries.set("Paso a paso", "Step by step");
  entries.set("Paso anterior", "Previous step");
  entries.set("Siguiente paso", "Next step");
  entries.set("Usa Reproducir o Siguiente paso para ejecutar.", "Use Run or Next step to execute.");
  entries.set("Operación cambiada. Ejecuta nuevamente.", "Operation changed. Run again.");
  entries.set("Algoritmo cambiado. Ejecuta nuevamente.", "Algorithm changed. Run again.");
  entries.set("Entradas de operación cambiadas. Ejecuta nuevamente.", "Operation inputs changed. Run again.");
  entries.set("Entradas de algoritmo cambiadas. Ejecuta nuevamente.", "Algorithm inputs changed. Run again.");
  entries.set("Operación ejecutada correctamente.", "Operation completed successfully.");
  entries.set("Operación ejecutada.", "Operation completed.");
  entries.set("La operación solicitada no está soportada por esta estructura.", "This data structure does not support the requested operation.");
  entries.set("Simulación pausada.", "Simulation paused.");
  entries.set("No hay simulación activa para reiniciar.", "There is no active simulation to restart.");
  entries.set("Estado previo; no hay locales ni resultado futuros.", "Previous state; no future locals or result exist.");
  entries.set("Entra la función con sus propios parámetros; todavía no existen los futuros locales.", "The function is entered with its parameters; its later locals do not exist yet.");
  entries.set("El caller queda suspendido; el resultado de la llamada aún no se asigna.", "The caller is suspended; the call result has not yet been assigned.");
  entries.set("Retorna el valor y termina este ámbito; la asignación del caller queda pendiente.", "The value is returned and this scope ends; the caller’s assignment is still pending.");
  entries.set("El caller recibe la lista propia devuelta; su liberación ocurre fuera de BFS.", "The caller receives ownership of the returned list; it is freed outside BFS.");
  entries.set("Termina el bloque de esta iteración; sus locales salen de ámbito.", "This iteration’s block ends and its locals go out of scope.");
  entries.set("Termina la reserva indicada. Los aliases anteriores conservan solo identidad histórica no utilizable.", "The indicated allocation ends. Prior aliases remain historical identities only and cannot be used.");
  entries.set("Evalúa la condición actual sin cambiar enlaces, cola ni marcas.", "Evaluate the condition without changing links, the queue, or marks.");
  entries.set("Completa solo esta escritura o declaración C. Los campos sin inicializar no se leen y no se fabrica una mutación visual.", "Complete only this C write or declaration. Uninitialized fields are not read, and no visual change is fabricated.");
  entries.set("Estado parcial real: marcado al encolar; resultado al publicar el enlace. No se anticipa el recorrido final.", "Actual partial state: mark on enqueue and publish results when the link is written. The final traversal is not shown prematurely.");
  entries.set("ubicación, unicidad, cantidad, aciclicidad y memoria segura", "placement, uniqueness, size, acyclicity, and memory safety");
  entries.set("evaluaciones discretas, no tiempo real", "discrete evaluations, not elapsed time");
  entries.set("Θ(1): bucket vacío o coincidencia en cabecera", "Θ(1): empty bucket or a match at the head");
  entries.set("Θ(1 + α) bajo distribución aproximadamente uniforme", "Θ(1 + α) under an approximately uniform distribution");
  entries.set("Θ(n): todas las claves en una cadena", "Θ(n): all keys in one chain");
  entries.set("distribución de claves y factor de carga α = cantidad/capacidad", "key distribution and load factor α = size/capacity");
  entries.set("Operación preparada: resultado pendiente hasta completar las llamadas C.", "Operation ready: the result is pending until the C calls finish.");
  entries.set("Recibe este parámetro por valor o referencia según su tipo C.", "Receive this parameter by value or reference according to its C type.");
  entries.set("Entra esta función con sus propios parámetros.", "Enter this function with its own parameters.");
  entries.set("Comienza este bloque C.", "Enter this C block.");
  entries.set("Termina este bloque; sus locales salen de ámbito.", "Exit this block; its local variables go out of scope.");
  entries.set("Sale del bucle actual.", "Exit the current loop.");
  entries.set("Continúa con la siguiente iteración del bucle.", "Continue with the next loop iteration.");
  entries.set("Transición registrada de la ejecución C.", "Recorded C execution transition.");
  entries.set("El caller prepara los argumentos y las salidas. No se ejecuta una sentencia del TAD en este paso.", "The caller prepares arguments and output storage. This step does not execute an ADT statement.");
  entries.set("Usa Reproducir o Siguiente paso para ejecutar.", "Use Play or Next step to run the operation.");
  entries.set("Opciones de representación", "Display options");
  entries.set("Prim: crece un árbol desde un vértice inicial, agregando siempre la arista mínima que conecta un nodo nuevo. Exige arcos simétricos y conexión completa; el visualizador informa el diagnóstico interno si falla.", "Prim grows a tree from a starting vertex by adding the lightest edge to a new node. It requires symmetric arcs and a connected graph; the visualizer reports the internal diagnostic if it fails.");
  entries.set("Kruskal: ordena aristas por peso y evita ciclos con conjuntos. Si no conecta todos los vértices, libera el resultado parcial y el visualizador indica que el grafo está desconectado.", "Kruskal sorts edges by weight and uses sets to prevent cycles. If it does not connect every vertex, it frees the partial result and the visualizer reports that the graph is disconnected.");
  entries.set("NULL: no hay lista devuelta que poseer o liberar. NULL no identifica por si solo un error; el visualizador consulta el diagnóstico interno.", "NULL: no returned list is owned or needs to be freed. NULL alone does not indicate an error; the visualizer reads the internal diagnostic.");
  entries.set("Recibe una lista prestada del grafo, no una copia ni una lista propia que deba liberar.", "The caller receives a borrowed graph list, not a copy or an owned list to free.");
  entries.set("Recibe una lista propia. Su liberación requiere una llamada explícita del caller; este paso no la libera.", "The caller receives an owned list. Freeing it requires an explicit caller call; this step does not free it.");
  entries.set("El caller recibe el retorno y publica sus cabezas cuando corresponde.", "The caller receives the return value and publishes its head pointers when applicable.");
  entries.set("El asignador devuelve NULL; no hay reserva nueva.", "The allocator returns NULL; no new memory is allocated.");
  entries.set("La reserva se crea aquí; calloc inicializa a cero y malloc conserva campos sin inicializar hasta sus escrituras.", "The allocation occurs here. calloc zero-initializes memory; malloc leaves fields uninitialized until they are written.");
  entries.set("free(NULL) no libera ninguna reserva.", "free(NULL) does not free an allocation.");
  entries.set("Termina esta reserva; su identidad queda solo como registro histórico y no se vuelve a leer.", "This allocation ends; its identity remains a historical record and is not read again.");
  entries.set("Finaliza este ámbito de función. Sus parámetros y locales son contexto histórico; el llamador reanuda su instrucción.", "The function scope ends. Its parameters and locals are historical context; the caller resumes its statement.");
  entries.set("Este printf agrega exactamente el texto registrado a stdout.", "This printf appends the exact recorded text to stdout.");
  entries.set("Solo la rama C realmente alcanzada.", "Only the C branch that was actually reached.");
  entries.set("Estado intermedio literal del libro", "Literal intermediate state from the book");
  entries.set("No se certifica un resultado futuro. Referencias retiradas se conservan solo como historia.", "No future result is asserted. Retired references are retained only as historical records.");
  entries.set("Seguridad de memoria y consistencia del estado C intermedio", "Memory safety and consistency of the intermediate C state");
  entries.set("Dijkstra no se puede ejecutar con pesos negativos. Usa Bellman-Ford para este caso.", "Dijkstra cannot run with negative weights. Use Bellman-Ford instead.");
  entries.set("Prim solo está disponible para grafos no dirigidos.", "Prim is only available for undirected graphs.");
  entries.set("Kruskal solo está disponible para grafos no dirigidos.", "Kruskal is only available for undirected graphs.");
  entries.set("Ocurrió un error inesperado durante la operación.", "An unexpected error occurred during the operation.");
  entries.set("BFS usa FIFO y visita por niveles; DFS usa pila/recursión y profundiza antes de retroceder.", "BFS uses a FIFO queue and visits by level; DFS uses a stack or recursion and explores deeply before backtracking.");
  entries.set("Dijkstra cierra mínimos con pesos no negativos; Bellman-Ford relaja por pasadas y admite pesos negativos.", "Dijkstra finalizes shortest distances with nonnegative weights; Bellman-Ford relaxes edges in passes and accepts negative weights.");
  entries.set("Prim crece desde una frontera; Kruskal ordena aristas y evita ciclos mediante Union-Find.", "Prim grows from a frontier; Kruskal sorts edges and prevents cycles with Union-Find.");
  entries.set("Las mediciones corresponden únicamente a esta entrada y estas capacidades; no prueban por sí solas una complejidad promedio universal.", "These measurements apply only to this input and these capacities; they do not by themselves prove a universal average-case complexity.");
  entries.set("No se pudo comparar.", "The comparison could not be completed.");
  entries.set("No fue posible comparar.", "The comparison could not be completed.");
  entries.set("Usa pares enteros con el formato clave:valor, separados por coma.", "Use comma-separated integer pairs in key:value format.");
  entries.set("Sin certificación adicional de invariantes.", "No additional invariant certification.");
  entries.set("Fallo de malloc simulado: no se reservó memoria y la tabla permanece sin cambios.", "Simulated malloc failure: no memory was allocated and the table is unchanged.");
  entries.set("La capacidad debe ser positiva.", "Capacity must be positive.");
  entries.set("La capacidad excede INT_MAX del TAD C.", "Capacity exceeds the C ADT's INT_MAX.");
  entries.set("La clave debe pertenecer al rango de int C (INT_MIN..INT_MAX).", "The key must be in the C int range (INT_MIN..INT_MAX).");
  entries.set("El valor debe pertenecer al rango de int C (INT_MIN..INT_MAX).", "The value must be in the C int range (INT_MIN..INT_MAX).");
  entries.set("Debes proporcionar al menos un par clave:valor.", "Provide at least one key:value pair.");
  entries.set("Cada entrada debe ser un par entero clave:valor.", "Each entry must be an integer key:value pair.");
  entries.set("Tabla destruida: nodos y arreglo de buckets fueron liberados.", "Table destroyed: the nodes and bucket array were freed.");
  entries.set("Tabla hash limpiada correctamente.", "The hash table was cleared successfully.");
  entries.set("cantidad-- pendiente", "pending cantidad--");
  entries.set("transición de vida/cantidad", "lifetime / count transition");
  entries.set("Cantidad C sólo cambia en su store; slots/pointers retirados no se dereferencian para contar cadenas.", "The C count changes only when written. Retired slots and pointers are not dereferenced to count chains.");
  entries.set("slot indeterminado; no seguir chain", "indeterminate slot; do not follow the chain");
  entries.set("recorrido C por actual/siguiente", "C traversal through actual/siguiente");
  const english = () => document.documentElement.dataset.vsLocale === "en";
  const patterns = [
    [/^Esta operación supera (\d+) eventos para la vista paso a paso\. Usa un grafo de ejemplo más pequeño\. Puedes ejecutar en modo normal para obtener el resultado completo, sin guardar una traza extensa\.$/, (_, count) => `This operation exceeds the step-by-step budget of ${Number(count).toLocaleString('en-US')} events. Use a smaller graph to see every step, or run in normal mode for the complete result without saving a long trace.`],
    [/^La operación se ejecutó en modo normal y su resultado está publicado\. No se guardó la traza porque supera (\d+) eventos\. Para observar cada paso, prepara un grafo más pequeño\.$/, (_, count) => `Normal mode completed and the result is shown. No trace was saved because it exceeds ${Number(count).toLocaleString('en-US')} events. Use a smaller graph to see every step.`],
    [/^El printf del caller agrega exactamente el texto registrado a stdout\. ([\s\S]+)$/, (_, c) => `The caller's printf appends the exact recorded text to stdout. ${c}`],
    [/^El caller ejecuta su instrucción C\. ([\s\S]+)$/, (_, c) => `The caller executes its C statement. ${c}`],
    [/^Retorno al caller: (GRAFO_[A-Z_]+|sin diagnóstico adicional)\. ([\s\S]+) No se ejecuta otra instrucción C\.$/, (_, status, tail) => {
      const cost = /^Retorno de éxito 0\/1: ([^;]+); salida entera: (.+)\. No confundir el indicador con el costo\.$/.exec(tail);
      const detail = entries.get(tail) || (cost && `Success flag 0/1: ${cost[1]}; integer output: ${entries.get(cost[2]) || cost[2]}. Do not confuse the flag with the weight.`);
      return detail ? `Return to caller: ${status === "sin diagnóstico adicional" ? "no additional diagnostic" : status}. ${detail} No further C statement runs.` : `Return to caller: ${status}. No further C statement runs.`;
    }],
    [/^Cantidad de vértices \(máximo (\d+)\)$/, (_, limit) => `Number of vertices (maximum ${limit})`],
    [/^Límite educativo: (\d+) vértices\. No se truncan grafos ni se cambia el C descargable\.$/, (_, limit) => `Teaching limit: ${limit} vertices. Graphs are not truncated and downloadable C code is unchanged.`],
    [/^Sesión anterior: se conservan todos los vértices\. Elimina vértices o limpia para volver al límite de (\d+); las inserciones y algoritmos están bloqueados mientras lo supere\.$/, (_, limit) => `Existing session: all vertices are retained. Remove vertices or clear the graph to return to the limit of ${limit}. Insertions and algorithms remain disabled while the limit is exceeded.`],
    [/^El límite educativo es de (\d+) vértices\. No se modificó el grafo ni el historial\.( La sesión anterior conserva todos sus datos; elimina vértices o limpia el grafo para volver al límite\.)?$/, (_, limit, previous) => `The teaching limit is ${limit} vertices. The graph and history are unchanged.${previous ? " Existing data is retained. Remove vertices or clear the graph to return to the limit." : ""}`],
    [/^Cantidad C=(\d+); nodos alcanzables=(\d+)\. Unlink\/free aún no ejecuta cantidad--\.$/, (_, count, reachable) => `C count=${count}; reachable nodes=${reachable}. Unlink/free has not yet executed cantidad--.`],
    [/^(\w+): (\w+); free, assignment, NULL y cantidad son instrucciones distintas\. Pointers indeterminados no se leen\.$/, (_, fn, event) => `${fn}: ${event}; free, assignment, NULL, and writing cantidad are distinct instructions. Indeterminate pointers are not read.`],
    [/^La clave '(-?\d+)' no existe\.$/, (_, key) => `Key '${key}' does not exist.`],
    [/^La clave '(-?\d+)' no existe; no hubo cambios\.$/, (_, key) => `Key '${key}' does not exist; nothing changed.`],
    [/^Valor encontrado para '(-?\d+)': (-?\d+)\.$/, (_, key, value) => `Value found for '${key}': ${value}.`],
    [/^Se eliminó la clave '(-?\d+)'\.$/, (_, key) => `Removed key '${key}'.`],
    [/^(grafo_[a-z_]+): sin salida GrafoEstado\.$/, (_, fn) => `${fn}: no GrafoEstado output.`],
    [/^(grafo_[a-z_]+): (GRAFO_[A-Z_]+)\.$/, (_, fn, status) => `${fn}: ${status}.`],
    [/^cantidad=(\d+); nodos publicados=(\d+); incremento pendiente=(True|False)$/, (_, count, nodes, pending) => `size=${count}; published nodes=${nodes}; increment pending=${pending === "True" ? "yes" : "no"}`],
    [/^Evalúa ([^:\n]+): (.+)\. Solo se ejecuta la rama alcanzada; no se anticipan otras escrituras\.$/, (_, name, value) => `Evaluate ${name}: ${value}. Only the reached branch executes; later writes are not shown prematurely.`],
    [/^Esta instrucción escribe (.+)\. Los demas campos conservan su valor actual\.$/, (_, assignment) => `This statement writes ${assignment}. Other fields retain their current values.`],
    [/^Comienza el ámbito de ([^;\n]+); el inicializador aún no se ha completado\.$/, (_, name) => `The scope of ${name} begins; the initializer has not completed yet.`],
    [/^Invoca ([^;\n]+); su retorno aún no se ha asignado\.$/, (_, name) => `Call ${name}; its return value has not been assigned yet.`],
    [/^La función retorna (.+); no libera automaticamente sus reservas ni publica las cabezas del caller\.$/, (_, value) => `The function returns ${value}; it does not automatically free allocations or publish the caller's heads.`],
    [/^Tabla hash creada correctamente con capacidad (\d+)\.$/, (_, capacity) => `Hash table created successfully with capacity ${capacity}.`],
    [/^Observa el concepto ([\w-]+) en el bucket (\d+|None)\.$/, (_, concept, bucket) => `Observe ${concept} in bucket ${bucket === "None" ? "—" : bucket}.`],
    [/^La operación ([\w-]+) usa encadenamiento separado y capacidad fija\.$/, (_, op) => `The ${op} operation uses separate chaining and fixed capacity.`],
    [/^(\w+): (\w+); variables tipadas y campos inicializados en memoria\.$/, (_, fn, event) => `${fn}: ${event}; typed variables and initialized fields in memory.`],
    [/^(\w+): (\w+); salida indeterminada sólo se lee si fue escrita\.$/, (_, fn, event) => `${fn}: ${event}; indeterminate output is read only after it has been written.`],
    [/^(\w+): (\w+); unlink, free y cantidad-- son instrucciones distintas\.( actual no se convierte a NULL en C; su valor no es utilizable tras free\.)?$/, (_, fn, event, retired) => `${fn}: ${event}; unlink, free and cantidad-- are distinct instructions.${retired ? " actual does not become NULL in C; its value cannot be used after free." : ""}`],
    [/^Se insertó la clave '(-?\d+)' en la tabla hash\.$/, (_, key) => `Inserted key '${key}' into the hash table.`],
    [/^nodos=(\d+), cantidad=(\d+), bucket=(\d+|None)$/, (_, nodes, size, bucket) => `nodes=${nodes}, size=${size}, bucket=${bucket === "None" ? "—" : bucket}`],
  ];
  function englishText(raw) {
    if (entries.has(raw)) return entries.get(raw);
    for (const [pattern, replace] of patterns) {
      if (pattern.test(raw)) return raw.replace(pattern, replace);
    }
    return null;
  }
  const tr = (raw) => english() ? (englishText(raw) ?? raw) : raw;
  const choose = (es, en) => english() ? en : es;
  function paint(node, raw, spanishFallback) {
    node.textContent = tr(raw);
    if (spanishFallback && raw && (!english() || (englishText(raw) === null && /[a-záéíóúñ]/i.test(raw)))) {
      node.lang = "es";
    } else {
      node.removeAttribute("lang");
    }
  }
  function set(node, raw, spanishFallback = false) {
    if (!node) return;
    raw = String(raw ?? "");
    bound.set(node, [raw, spanishFallback]);
    node.setAttribute("data-vs-gh-dynamic", "");
    paint(node, raw, spanishFallback);
  }
  function detail(raw) {
    const value = String(raw ?? "");
    const escaped = (s) => s.replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;").replace(/"/g,"&quot;");
    return english() && englishText(value) === null && /[a-záéíóúñ]/i.test(value)
      ? `<span lang="es">${escaped(value)}</span>` : escaped(tr(value));
  }
  function onRefresh(node, callback) {
    if (!node) return;
    node.setAttribute("data-vs-gh-refresh", "");
    refreshers.set(node, callback);
  }
  document.addEventListener("visualstruct:locale-change", () => {
    document.querySelectorAll("[data-vs-gh-dynamic]").forEach(node => {
      const source = bound.get(node);
      if (source) paint(node, ...source);
    });
    document.querySelectorAll("[data-vs-gh-refresh]").forEach(node => refreshers.get(node)?.());
  });
  function localizedFrame(frame) {
    if (!frame?.narration) return frame;
    const narrationEn = { ...frame.narration_en };
    Object.entries(frame.narration).forEach(([level, value]) => {
      const translation = value && englishText(value);
      if (translation && !narrationEn[level]) narrationEn[level] = translation;
    });
    const goal = frame.phase?.goal_en || (frame.phase?.goal ? englishText(frame.phase.goal) : null);
    return { ...frame, narration_en: narrationEn, phase: { ...frame.phase, ...(goal ? { goal_en: goal } : {}) } };
  }
  window.GraphHashLocale = { tr, choose, set, detail, onRefresh, englishText, localizedFrame };
})();
