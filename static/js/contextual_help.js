/* Concise, operation-scoped teaching notes. Detailed evidence remains available. */
(function (scope) {
  "use strict";
  const selected = new Map();
  const activeFrames = new Map();
  const isEnglish = () => document.documentElement?.dataset?.vsLocale === "en";
  const local = (es, en) => isEnglish() ? en : es;
  const esc = (text) => String(text ?? "").replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
  const rules = {
    stack: "El último valor que entra es el primero que sale (LIFO).",
    queue: "El primer valor que entra es el primero que sale (FIFO).",
    priority_queue: "Menor número significa mayor prioridad; si hay empate, sale primero quien llegó antes (FIFO).",
    linked_list: "Cada enlace debe conservar el orden de los nodos que siguen en la lista.",
    circular_list: "El último nodo enlaza con el primero; el recorrido debe detenerse al volver al inicio.",
    sublist: "Cada hijo pertenece a la sublista de un padre concreto.",
    abb: "Los valores menores van a la izquierda; los mayores, a la derecha.",
    avl: "Además del orden de búsqueda, las alturas de los hijos difieren como máximo en uno.",
    red_black: "El orden de búsqueda y las reglas de color se conservan tras cada operación completa.",
    binary_heap: "En este min-heap, cada padre es menor o igual que sus hijos; el arreglo no está totalmente ordenado.",
    hash_table: "La clave determina el bucket; las colisiones se recorren dentro de su cadena.",
    graph: "Los vértices y las aristas del grafo son distintos de las marcas temporales del algoritmo.",
    sorting_array: "Se conserva cada valor del arreglo; el resultado queda de menor a mayor."
  };
  const goals = {
    insertar: "Ubicar el valor y conectarlo donde corresponde.", eliminar: "Localizar el valor y reconectar la estructura sin perder los demás nodos.",
    buscar: "Seguir la ruta hasta encontrar el valor o confirmar que no está.",
    altura: "Calcular la altura a partir de los subárboles; no insertar ni eliminar nodos.",
    contar_hojas: "Contar únicamente los nodos que no tienen hijos.",
    minimo: "Localizar el menor valor sin modificar el árbol.", maximo: "Localizar el mayor valor sin modificar el árbol.",
    inorden: "Visitar izquierda, raíz y derecha, en ese orden.", preorden: "Visitar raíz, izquierda y derecha, en ese orden.", postorden: "Visitar izquierda, derecha y raíz, en ese orden.",
    apilar: "Crear un nodo y convertirlo en el nuevo tope.", desapilar: "Retirar el tope y conservar el enlace al siguiente nodo.",
    encolar: "Agregar un elemento respetando el orden de atención de esta cola.", desencolar: "Retirar el frente y actualizar los enlaces de la cola.",
    limpiar: "Liberar los nodos y dejar la estructura vacía.", clear: "Vaciar las cadenas de la tabla, conservando la tabla creada.", destroy_table: "Liberar la tabla y sus buckets.",
    insertar_inicio: "Enlazar el nuevo nodo antes del primero.", insertar_final: "Enlazar el nuevo nodo después del último.",
    insertar_padre: "Crear el nodo padre con su sublista vacía.", insertar_hijo: "Localizar el padre y agregar el hijo a su sublista.",
    eliminar_padre: "Retirar el padre y liberar también su sublista.", eliminar_hijo: "Retirar el hijo de la sublista del padre indicado.",
    invertir: "Invertir los enlaces sin perder la circularidad.", validar: "Comprobar las reglas de la estructura sin modificar sus datos.",
    insert: "Calcular el bucket y buscar la clave antes de insertar o actualizar su valor.", get: "Buscar la clave en su bucket y recuperar el valor si existe.", contains: "Comprobar si la clave está presente sin modificar la tabla.", remove: "Buscar la clave y retirar su nodo sin romper la cadena.",
    create_table: "Crear los buckets de una tabla vacía.",
    run_bfs: "Recorrer por niveles usando una cola.", run_dfs: "Profundizar por una ruta antes de retroceder.",
    run_dijkstra: "Elegir la distancia provisional menor y revisar sus aristas; requiere pesos no negativos.",
    run_bellman_ford: "Relajar las aristas y comprobar si existe un ciclo negativo alcanzable.",
    run_prim: "Ampliar el árbol con una arista de menor peso que llegue a un nuevo vértice.",
    run_kruskal: "Considerar aristas por peso y aceptar las que no formen ciclos.",
    insert_vertex: "Agregar el vértice sin crear aristas todavía.", remove_vertex: "Retirar el vértice y sus conexiones.",
    insert_edge: "Conectar origen y destino con el peso indicado.", remove_edge: "Retirar la conexión entre origen y destino.",
    create_graph: "Crear un grafo vacío del tipo elegido.", clear_graph: "Vaciar los vértices y las aristas del grafo.",
    extraer_raiz: "Retirar la raíz y restaurar la prioridad padre-hijos.", raiz: "Consultar la raíz sin retirarla.",
    frente: "Consultar el siguiente elemento que se atendería, sin retirarlo.",
    mostrar: "Recorrer la lista y mostrar sus valores en orden, sin cambiar los enlaces.",
    buscar_elemento: "Recorrer la lista y mostrar todas las posiciones del valor buscado.",
    buscar_posiciones: "Obtener todas las posiciones del valor; en la interfaz se cuentan desde uno.",
    eliminar_elemento: "Retirar la primera coincidencia del valor y reconectar sus vecinos.",
    eliminar_primero: "Retirar la primera coincidencia del valor, no necesariamente el primer nodo.",
    eliminar_repetidos: "Retirar todas las ocurrencias del valor indicado, incluida la primera.",
    eliminar_inicio: "Retirar el primer nodo y actualizar el inicio de la lista.",
    eliminar_final: "Retirar el último nodo y cerrar correctamente el enlace anterior.",
    eliminar_posicion: "Retirar el nodo de la posición indicada; la interfaz cuenta desde uno.",
    lista_insertar_elemento: "Posición 1: insertar al inicio. Posición mayor que 1: insertar después de ese nodo base.",
    insertar_posicion: "Insertar antes de la posición indicada; la posición 1 representa el inicio.",
    insertar_elemento: "En posición 1, insertar al inicio; en las demás, respetar el modo antes (-1) o después (0).",
    primero: "Consultar el primer valor sin retirar su nodo.",
    ultimo: "Recorrer hasta el último nodo y consultar su valor sin retirarlo.",
    hijos_de: "Localizar el padre y consultar únicamente los valores de su sublista.",
    a_lista: "Consultar el arreglo interno del montículo por niveles; no ordenarlo ni extraer elementos.",
    exists_vertex: "Comprobar si existe el vértice, sin modificar el grafo.",
    exists_edge: "Comprobar si existe la conexión entre origen y destino, respetando su dirección.",
    list_vertices: "Mostrar los vértices actuales sin modificar el grafo.",
    list_edges: "Mostrar las conexiones y sus pesos sin modificar el grafo.",
    neighbors: "Consultar los vecinos del vértice; en un grafo dirigido, seguir sus aristas salientes.",
    edge_weight: "Consultar el peso de la conexión indicada sin cambiarla.",
    generate_random_graph: "Preparar un grafo aleatorio con la cantidad de vértices indicada.",
    keys: "Recorrer los buckets y consultar todas las claves almacenadas.",
    values: "Recorrer los buckets y consultar los valores almacenados, sin modificar la tabla.",
    items: "Recorrer los buckets y consultar cada par clave-valor de la tabla.",
    stats: "Consultar capacidad, cantidad de entradas y ocupación de la tabla sin modificarla.",
    create_array: "Validar los enteros y reemplazar el arreglo con los datos ingresados.",
    generate_random_array: "Crear un arreglo aleatorio con el tamaño y los límites indicados.",
    select_algorithm: "Elegir el algoritmo que se aplicará; esta selección todavía no ordena el arreglo.",
    run: "Aplicar el algoritmo seleccionado y observar cómo transforma el arreglo.",
    step: "Consultar el paso anterior o siguiente de la ejecución de ordenamiento.",
    reset: "Restablecer el arreglo, la selección y el historial de ordenamiento.",
    intercambio: "Comparar pares y cambiar de lugar los que estén fuera de orden.", seleccion: "Elegir el menor elemento pendiente y colocarlo en su posición.",
    insercion: "Insertar cada valor en la parte que ya está ordenada.", burbuja: "Comparar vecinos y desplazar los mayores hacia el final.",
    shell: "Ordenar por saltos cada vez menores hasta llegar a uno.", quicksort: "Particionar alrededor de un pivote y ordenar las partes.",
    mergesort: "Dividir el arreglo y fusionar las partes ordenadas.", heapsort: "Construir un montículo y extraer su prioridad para ordenar.",
    counting_sort: "Contar las apariciones y reconstruir el arreglo por frecuencia.", binsort: "Delegar el ordenamiento por frecuencias en Counting sort.", radixsort: "Ordenar por dígitos, tratando por separado los valores negativos y no negativos."
  };
  const structureGoals = {
    priority_queue: {
      encolar: "Agregar al final en orden de llegada, sin ordenar físicamente los nodos por prioridad.",
      desencolar: "Recorrer la cola y retirar el nodo con el menor número de prioridad, aunque esté en medio; en empate, el primero que llegó.",
      frente: "Buscar el menor número de prioridad y consultar su valor sin retirarlo; en empate, elegir el primero que llegó."
    },
    binary_heap: {
      insertar: "Agregar al final del arreglo y subir el valor mientras sea menor que su padre.",
      extraer_raiz: "Retirar el mínimo, llevar el último valor a la raíz y bajarlo hasta restaurar el min-heap.",
      raiz: "Consultar el mínimo en la raíz, sin retirarlo.",
      limpiar: "Vaciar el montículo; no recorrerlo como una lista enlazada."
    },
    queue: { encolar: "Agregar un nodo al final; el frente conserva el próximo valor que saldrá." },
    circular_list: {
      insertar_inicio: "Insertar el nodo al inicio y conservar el enlace circular del último al primero.",
      insertar_final: "Insertar el nodo al final y enlazarlo de vuelta con el primero.",
      eliminar_inicio: "Retirar el primer nodo y reconectar el último con el nuevo inicio; si era el único, dejar la lista vacía."
    }
  };
  const rulesEn = {
    stack: "The last value added is the first to come out (LIFO).",
    queue: "The first value added is the first to come out (FIFO).",
    priority_queue: "A lower number means higher priority. Ties are served in arrival order (FIFO).",
    linked_list: "Each link must preserve the order of the nodes that follow it.",
    circular_list: "The last node links back to the first. Stop traversal when it reaches the start again.",
    sublist: "Each child belongs to the sublist of one specific parent.",
    abb: "Smaller values go left and larger values go right.",
    avl: "Search order holds, and the heights of the children differ by at most one.",
    red_black: "Search order and the color rules hold after each completed operation.",
    binary_heap: "In this min-heap, each parent is no greater than its children. The array is not fully sorted.",
    hash_table: "The key determines the bucket. Search within that bucket's chain to resolve collisions.",
    graph: "The graph's vertices and edges are distinct from temporary marks used by the algorithm.",
    sorting_array: "All array values are preserved. The result is ordered from smallest to largest."
  };
  const goalsEn = {
    insertar: "Find the correct position for the value and link it there.",
    eliminar: "Locate the value and reconnect the structure without losing the other nodes.",
    buscar: "Follow the search path until the value is found or confirmed absent.",
    altura: "Compute the height from the subtrees without inserting or removing nodes.",
    contar_hojas: "Count only nodes without children.",
    minimo: "Find the smallest value without changing the tree.",
    maximo: "Find the largest value without changing the tree.",
    inorden: "Visit the left subtree, the root, and the right subtree in that order.",
    preorden: "Visit the root, the left subtree, and the right subtree in that order.",
    postorden: "Visit the left subtree, the right subtree, and the root in that order.",
    apilar: "Create a node and make it the new top of the stack.",
    desapilar: "Remove the top of the stack and retain the link to the next node.",
    encolar: "Add an item according to the queue's service order.",
    desencolar: "Remove the front item and update the queue's links.",
    limpiar: "Free the nodes and leave the structure empty.",
    clear: "Empty the chains without destroying the table.",
    destroy_table: "Free the hash table and its buckets.",
    insertar_inicio: "Link the new node before the first node.",
    insertar_final: "Link the new node after the last node.",
    insertar_padre: "Create the parent node with an empty sublist.",
    insertar_hijo: "Find the parent and add the child to its sublist.",
    eliminar_padre: "Remove the parent and free its sublist as well.",
    eliminar_hijo: "Remove the child from the specified parent's sublist.",
    invertir: "Reverse the links while keeping the list circular.",
    validar: "Check the rules of the structure without modifying its data.",
    insert: "Compute the bucket and look for the key before inserting or updating its value.",
    get: "Look for the key in its bucket and retrieve its value if found.",
    contains: "Check whether the key is present without changing the table.",
    remove: "Find the key and remove its node without breaking the chain.",
    create_table: "Create the buckets for an empty table.",
    run_bfs: "Traverse the graph level by level using a queue.",
    run_dfs: "Follow one path deeper before backtracking.",
    run_dijkstra: "Select the smallest tentative distance and examine its edges. Weights must be nonnegative.",
    run_bellman_ford: "Relax the edges and check for a reachable negative cycle.",
    run_prim: "Extend the tree along a minimum-weight edge to a new vertex.",
    run_kruskal: "Consider edges by weight and accept only those that do not create a cycle.",
    insert_vertex: "Add the vertex without creating any edges yet.",
    remove_vertex: "Remove the vertex and all of its incident edges.",
    insert_edge: "Connect the source and destination with the specified weight.",
    remove_edge: "Remove the connection between the source and destination.",
    create_graph: "Create an empty graph of the selected type.",
    clear_graph: "Remove all vertices and edges from the graph.",
    extraer_raiz: "Remove the root and restore the parent-child priority order.",
    raiz: "Read the root without removing it.",
    frente: "Read the next item to be served without removing it.",
    mostrar: "Traverse the list and display its values in order without changing links.",
    buscar_elemento: "Traverse the list and display every position of the requested value.",
    buscar_posiciones: "Find every position of the value; positions in the interface start at one.",
    eliminar_elemento: "Remove the first matching value and reconnect its neighbors.",
    eliminar_primero: "Remove the first matching value, which need not be the first node.",
    eliminar_repetidos: "Remove all occurrences of the specified value, including the first.",
    eliminar_inicio: "Remove the first node and update the start of the list.",
    eliminar_final: "Remove the last node and restore the preceding node's link.",
    eliminar_posicion: "Remove the node at the specified one-based position.",
    lista_insertar_elemento: "Position 1 inserts at the start. For a larger position, insert after the indicated node.",
    insertar_posicion: "Insert before the specified position; position 1 is the start.",
    insertar_elemento: "Position 1 inserts at the start. Otherwise, use before (-1) or after (0).",
    primero: "Read the first value without removing its node.",
    ultimo: "Reach the final node and read its value without removing it.",
    hijos_de: "Find the parent and read only the values in its sublist.",
    a_lista: "Read the heap's underlying array in level order without sorting it or removing items.",
    exists_vertex: "Check whether the vertex exists without changing the graph.",
    exists_edge: "Check for an edge from source to destination, respecting its direction.",
    list_vertices: "Display the current vertices without changing the graph.",
    list_edges: "Display the edges and their weights without changing the graph.",
    neighbors: "Find the vertex's neighbors, using outgoing edges in a directed graph.",
    edge_weight: "Read the weight of the specified edge without changing it.",
    generate_random_graph: "Create a random graph with the requested number of vertices.",
    keys: "Traverse the buckets and read all stored keys.",
    values: "Traverse the buckets and read the stored values without modifying the table.",
    items: "Traverse the buckets and read each key-value pair.",
    stats: "Read table capacity, entry count, and occupancy without changing the table.",
    create_array: "Validate the integers and replace the array with the supplied values.",
    generate_random_array: "Create a random array with the requested size and bounds.",
    select_algorithm: "Choose the algorithm. Selecting one does not sort the array yet.",
    run: "Apply the selected algorithm and watch how it changes the array.",
    step: "View the previous or next step of the sort.",
    reset: "Restore the array, selection, and sorting history to their initial state.",
    intercambio: "Compare pairs and exchange values that are out of order.",
    seleccion: "Select the smallest remaining item and put it into position.",
    insercion: "Insert each value into the portion that is already sorted.",
    burbuja: "Compare neighbors and move larger values toward the end.",
    shell: "Sort with progressively smaller gaps until the gap is one.",
    quicksort: "Partition around a pivot and sort each partition.",
    mergesort: "Split the array and merge the sorted portions.",
    heapsort: "Build a heap and use successive extractions to sort the values.",
    counting_sort: "Count occurrences and rebuild the array using those frequencies.",
    binsort: "Use Counting Sort to order values by frequency.",
    radixsort: "Sort by digits, handling negative and nonnegative values separately."
  };
  const structureGoalsEn = {
    priority_queue: {
      encolar: "Append in arrival order without physically reordering the nodes by priority.",
      desencolar: "Scan the queue and remove the node with the lowest priority number, even if it is in the middle. On a tie, serve the earliest arrival.",
      frente: "Find the lowest priority number and read the value without removing it. On a tie, choose the earliest arrival."
    },
    binary_heap: {
      insertar: "Append the value and sift it up while it is smaller than its parent.",
      extraer_raiz: "Remove the minimum, move the last value to the root, and sift it down to restore the min-heap.",
      raiz: "Read the minimum at the root without removing it.",
      limpiar: "Empty the heap; do not traverse it as a linked list."
    },
    queue: { encolar: "Append a node at the rear. The front still holds the next value to come out." },
    circular_list: {
      insertar_inicio: "Insert at the start and preserve the circular link from last to first.",
      insertar_final: "Insert at the end and link the new node back to the first.",
      eliminar_inicio: "Remove the first node and link the last to the new start. If it was the only node, leave the list empty."
    }
  };
  const operationNamesEn = {
    insertar: "Insert", eliminar: "Delete", buscar: "Search", altura: "Height", contar_hojas: "Count leaves",
    minimo: "Minimum", maximo: "Maximum", inorden: "In-order traversal", preorden: "Pre-order traversal", postorden: "Post-order traversal",
    apilar: "Push", desapilar: "Pop", encolar: "Enqueue", desencolar: "Dequeue", limpiar: "Clear", clear: "Clear chains",
    destroy_table: "Destroy table", insertar_inicio: "Insert at start", insertar_final: "Append", insertar_padre: "Insert parent",
    insertar_hijo: "Insert child", eliminar_padre: "Delete parent", eliminar_hijo: "Delete child", invertir: "Reverse", validar: "Validate",
    insert: "Insert or update", get: "Get value", contains: "Check for key", remove: "Remove key", create_table: "Create table",
    run_bfs: "Run BFS", run_dfs: "Run DFS", run_dijkstra: "Run Dijkstra", run_bellman_ford: "Run Bellman–Ford",
    run_prim: "Run Prim", run_kruskal: "Run Kruskal", insert_vertex: "Insert vertex", remove_vertex: "Remove vertex",
    insert_edge: "Insert edge", remove_edge: "Remove edge", create_graph: "Create graph", clear_graph: "Clear graph", extraer_raiz: "Extract root",
    raiz: "Read root", frente: "Read front", mostrar: "Show values", buscar_elemento: "Search for value", buscar_posiciones: "Find positions",
    eliminar_elemento: "Delete by value", eliminar_primero: "Delete first match", eliminar_repetidos: "Delete all matches", eliminar_inicio: "Delete first node",
    eliminar_final: "Delete last node", eliminar_posicion: "Delete at position", lista_insertar_elemento: "Insert by position",
    insertar_posicion: "Insert at position", insertar_elemento: "Insert at position", primero: "Read first value", ultimo: "Read last value",
    hijos_de: "Read children", a_lista: "Read as array", exists_vertex: "Check for vertex", exists_edge: "Check for edge", list_vertices: "List vertices",
    list_edges: "List edges", neighbors: "List neighbors", edge_weight: "Read edge weight", generate_random_graph: "Generate random graph",
    keys: "List keys", values: "List values", items: "List entries", stats: "Show statistics", create_array: "Create array",
    generate_random_array: "Generate random array", select_algorithm: "Select algorithm", run: "Run sorting algorithm", step: "View sorting step",
    reset: "Reset", intercambio: "Exchange Sort", seleccion: "Selection Sort", insercion: "Insertion Sort", burbuja: "Bubble Sort",
    shell: "Shell Sort", quicksort: "Quicksort", mergesort: "Merge Sort", heapsort: "Heap Sort",
    counting_sort: "Counting Sort", binsort: "Binsort", radixsort: "Radix Sort"
  };
  const panels = {
    hier: ["path", "stack", "invariant", "variables", "memory", "relations"],
    seq: ["condition", "variable", "pointer", "heap", "call"],
    graph: ["representation", "auxiliary", "traversal", "table", "relaxation", "condition", "invariant"],
    hash: ["formula", "chain", "pointers", "cost", "memory", "invariant"]
  };
  function sentences(value) {
    return String(value || "").split(/(?<=[.!?])\s+|\n+/).map(s => s.trim()).filter(Boolean);
  }
  function paint(prefix, points, detail, technical = false, original = false) {
    const target = document.getElementById(prefix === "sorting" ? "sorting-pedagogy-narration" : `${prefix}-pedagogy-summary`);
    if (!target) return;
    target.innerHTML = `<ul class="contextual-help-points">${points.map(([label, value]) => `<li><strong>${esc(label)}:</strong> ${esc(value)}</li>`).join("")}</ul>` + (detail ? `<details class="contextual-help-reference"><summary>${original ? "Original trace notes (Spanish)" : technical ? local("Registro técnico de este paso", "Technical record for this step") : local("Explicación completa de este paso", "Full explanation for this step")}</summary><p${original ? ' lang="es"' : ""}>${esc(detail)}</p></details>` : "");
  }
  function showPanels(prefix, active) {
    (panels[prefix] || []).forEach(name => {
      const panel = document.getElementById(`${prefix}-${name}-view`);
      if (!panel) return;
      const container = panel.parentElement;
      if (container?.tagName === "SECTION") container.hidden = !active;
    });
  }
  function operation(prefix, model, name) {
    const meta = [...(model.operations || []), ...(model.algorithms || [])].find(item => (item.name || item.id) === name);
    const label = isEnglish() ? (meta?.label_en || operationNamesEn[name] || "Selected operation") : (meta?.label || name || "Seleccionar operación");
    const structure = model.id || (prefix === "sorting" ? "sorting_array" : prefix);
    const goal = isEnglish()
      ? (structureGoalsEn[structure]?.[name] || goalsEn[name] || "Inspect the result and the steps needed to produce it.")
      : (structureGoals[structure]?.[name] || goals[name] || `${label}: observar su resultado y los pasos necesarios en ${model.name || "la estructura"}.`);
    const rule = isEnglish() ? rulesEn[structure] : rules[structure];
    activeFrames.delete(prefix);
    selected.set(prefix, { model, name });
    paint(prefix, [[label, goal], [local("Regla a observar", "Rule to observe"), rule || local("Cada paso debe conservar los datos que la operación no modifica.", "Each step must preserve any data the operation does not change.")], [local("Ahora", "Now"), local("Prepara la operación y avanza con «Siguiente paso». Aún no hay instrucciones ejecutadas.", "Prepare the operation and use Next step to advance. No instructions have run yet.")]]);
    showPanels(prefix, false);
  }
  const conceptsEn = {
    statement:"Execute the C statement", parameter:"Receive a parameter", write:"Write a value",
    declare:"Declare a variable", operand:"Evaluate an operand", scope_enter:"Enter a block",
    scope_exit:"Leave a block", "scope exit":"Leave a block", break:"Exit the loop",
    api_publication:"Publish the result to the app", "api publication":"Publish the result to the app",
    api_projection:"Update the app view", compare:"Evaluate a condition", condition:"Evaluate a condition",
    comparison:"Compare values", assignment:"Update a value", swap:"Swap values", call:"Call a function",
    allocation:"Allocate memory", allocate:"Allocate memory", free:"Free memory", link:"Link the nodes",
    loop:"Check the loop", output:"Show a result", invariant:"Check the structure's invariant",
    phase:"Advance through the algorithm", read:"Read a value", initialize:"Initialize the state",
    return:"Return from the function"
  };
  function phaseLabelEn(value) {
    if (value?.phase?.label_en) return value.phase.label_en;
    const id = String(value?.phase?.id || "").toLowerCase();
    if (/^scope[_ -](enter|exit)$/.test(id)) return conceptsEn[id.replace(/[- ]/, "_")];
    if (/initial|before_call/.test(id)) return "Before starting";
    if (/entry|enter/.test(id)) return "Enter the function";
    if (/(?:^|[-_])caller$/.test(id)) return "Continue in the calling function";
    if (/return|exit|end/.test(id)) return "Finish the function";
    const code = String(value?.source?.line_text || "");
    if (/(?:->|\b)(cantidad|size|count|tamano|tamanio)\s*(?:\+\+|--|[+\-]=)/.test(code)) return "Update the item count";
    if (String(value?.phase?.label || "").toLowerCase() === "link" || value?.concept === "link") {
      const field = code.match(/->\s*([A-Za-z_]\w*)\s*=(?!=)/)?.[1];
      if (field) return /^(sgte|siguiente|next|ant|anterior|prev|izq|izquierda|izquierdo|der|derecha|derecho|hijo|padre)$/.test(field)
        ? "Update a link" : "Update a node's data";
    }
    return conceptsEn[value?.concept] || conceptsEn[id] || "Execute the statement";
  }
  function phaseLabel(value) {
    if (isEnglish()) return phaseLabelEn(value);
    const id = String(value?.phase?.id || "").toLowerCase();
    const label = String(value?.phase?.label || "");
    if (/initial|before_call/.test(id)) return "Antes de comenzar";
    if (/entry|enter/.test(id)) return "Entrar a la función";
    if (/(?:^|[-_])caller$/.test(id)) return "Continuar en la función llamadora";
    if (/return|exit|end/.test(id)) return "Terminar la función";
    const counter = String(value?.source?.line_text || "").match(/(?:->|\b)(cantidad|size|count|tamano|tamanio)\s*(?:\+\+|--|[+\-]=)/);
    if (counter) return "Actualizar la cantidad";
    const byConcept = { statement: "Ejecutar la instrucción C", parameter: "Recibir un parámetro", write: "Escribir un valor", declare: "Declarar una variable", operand: "Evaluar un operando", scope_enter: "Entrar en un bloque", scope_exit: "Terminar un bloque", "scope exit": "Terminar un bloque", break: "Salir del ciclo", api_publication: "Publicar el resultado en la aplicación", "api publication": "Publicar el resultado en la aplicación", api_projection: "Actualizar la vista de la aplicación", compare: "Evaluar una condición", condition: "Evaluar una condición", comparison: "Comparar valores", assignment: "Actualizar un valor", swap: "Intercambiar valores", call: "Llamar a una función", allocation: "Reservar memoria", allocate: "Reservar memoria", free: "Liberar memoria", link: "Conectar los nodos", loop: "Revisar el ciclo", output: "Mostrar un resultado", invariant: "Comprobar la propiedad de la estructura", phase: "Avanzar en el algoritmo" };
    // Token-derived English labels are identifiers, not learner-facing prose.
    if (label.toLowerCase() === "link" || value?.concept === "link") {
      const field = String(value?.source?.line_text || "").match(/->\s*([A-Za-z_]\w*)\s*=(?!=)/)?.[1];
      if (field) return /^(sgte|siguiente|next|ant|anterior|prev|izq|izquierda|izquierdo|der|derecha|derecho|hijo|padre)$/.test(field)
        ? "Actualizar un enlace" : "Actualizar un dato del nodo";
    }
    if (byConcept[label.toLowerCase()]) return byConcept[label.toLowerCase()];
    if (!label || label.toLowerCase() === id.replaceAll("_", " ") || /^(sort|swap|helper|loop|check|write|read|assign|copy|merge|partition|count|scan|alloc|free|return|entry)\b/i.test(label)) return byConcept[value?.concept] || "Ejecutar la instrucción";
    return label;
  }
  // Presentation-only metadata: retain the untouched frame in advanced views.
  function isModelMetadata(name) {
    return /(?:_model|_ids)$/.test(name) || ["heap_nodes", "heap_objects", "local_pointer_names", "state_changes", "scope_ended", "root_owner", "hidden_alias_memory"].includes(name);
  }
  function technicalNarration(text) {
    return /(?:\b\w+_model\b|\b\w+_ids\b|heap_nodes|heap_objects|local_pointer_names|conecta esta línea con)/i.test(text);
  }
  function stateSummary(value) {
    const state = value.memory_state;
    if (!state || typeof state !== "object") return "";
    if (Array.isArray(state.items)) {
      const values = state.items.map(item => typeof item === "object" ? item.value : item);
      if (values.every(item => item == null || typeof item !== "object")) return `${local("Estado de la estructura", "Structure state")}: [${values.slice(0, 8).join(", ")}${values.length > 8 ? ", …" : ""}] (${values.length} ${local("elementos", values.length === 1 ? "item" : "items")}).`;
    }
    if (Number.isInteger(state.size)) return local(`La estructura tiene ${state.size} elementos.`, `The structure has ${state.size} ${state.size === 1 ? "item" : "items"}.`);
    return "";
  }
  function frame(prefix, value, level) {
    if (!value) {
      activeFrames.delete(prefix);
      const current = selected.get(prefix);
      if (current) operation(prefix, current.model, current.name);
      return;
    }
    activeFrames.set(prefix, { value, level });
    const spanishNarration = value.narration?.[level] || value.narration?.basic || value.narration?.intermediate || "";
    const englishNarration = value.narration_en?.[level] || value.narration_en?.basic || value.narration_en?.intermediate || "";
    const narration = local(spanishNarration, englishNarration);
    const rawBits = sentences(narration);
    const bits = rawBits.filter(bit => !technicalNarration(bit));
    const condition = value.condition;
    const ended = value.memory_state?.scope_ended === true || (String(value.source?.line_text || "").trim() === "}" && value.concept === "return");
    const declaredNames = new Set([
      ...(value.scopes || []).flatMap(item => Array.isArray(item.variables) ? item.variables.map(variable => variable.name).filter(Boolean) : Object.keys(item.variables || {})),
      ...(value.call_stack || []).flatMap(item => Object.keys(item.parameters || {})),
      ...(String(value.source?.line_text || "").match(/[A-Za-z_]\w*/g) || [])
    ]);
    const changed = !ended && Array.isArray(value.variables) ? value.variables.filter(v => v.changed && (!isModelMetadata(String(v.name)) || declaredNames.has(v.name))) : [];
    const describe = (datum, item) => {
      if (!isEnglish() && prefix === "sorting" && scope.SortingMemoryFormat) return scope.SortingMemoryFormat.value(datum, item);
      if (Array.isArray(datum)) return `[${datum.slice(0, 6).join(", ")}${datum.length > 6 ? ", …" : ""}]`;
      if (datum && typeof datum === "object") return local("estado compuesto (ver detalle técnico)", "compound state (see technical details)");
      return String(datum ?? local("sin valor", "no value"));
    };
    const displayName = name => ({size: local("Cantidad de elementos", "Item count"), empty: local("Estructura vacía", "Structure is empty")})[name] || name;
    const phaseGoal = local(value.phase?.goal, value.phase?.goal_en);
    const goal = phaseGoal && !technicalNarration(phaseGoal) ? phaseGoal : "";
    const fallback = bits[0] || goal || local("Observa la instrucción resaltada y su efecto en la estructura.", "Observe the highlighted statement and its effect on the structure.");
    const change = ended ? `${local("Termina el ámbito de esta función.", "This function's scope ends.")} ${stateSummary(value) || local("Los datos de los locales dejan de estar disponibles; esto no implica liberar los nodos.", "Local values are no longer available; this does not free any nodes.")}`
      : changed.length ? changed.slice(0, 2).map(v => `${displayName(v.name)}: ${v.previous == null ? local("sin valor previo registrado", "no previous value recorded") : describe(v.previous, {})} → ${describe(v.value, v)}`).join("; ") : fallback;
    const booleanOutcome = isEnglish() && typeof condition?.result === "boolean"
      ? `The condition evaluates to ${condition.result ? "true" : "false"}.` : "";
    const rawReason = local(condition?.consequence, condition?.consequence_en) || bits[1] || booleanOutcome;
    const reason = rawReason && !technicalNarration(rawReason) ? rawReason : "";
    const points = [[local("Paso actual", "Current step"), phaseLabel(value)], [changed.length ? local("Cambio", "What changed") : local("Qué ocurre", "What happens"), change]];
    if (reason && reason !== change && !ended) points.push([local("Por qué", "Why"), reason]);
    // Untranslated trace records are preserved, not relabeled as translated.
    const original = isEnglish() && !englishNarration && !!spanishNarration;
    const detail = original ? spanishNarration : rawBits.length > 2 || changed.length || ended || technicalNarration(narration) ? narration : "";
    paint(prefix, points, detail, technicalNarration(narration), original);
    showPanels(prefix, true);
  }
  document.addEventListener?.("visualstruct:locale-change", () => {
    // Rendering only: the selected operation, active trace and cursor stay intact.
    for (const prefix of new Set([...selected.keys(), ...activeFrames.keys()])) {
      const target = document.getElementById(prefix === "sorting" ? "sorting-pedagogy-narration" : `${prefix}-pedagogy-summary`);
      const previous = target?.querySelector?.(".contextual-help-reference");
      const summaryFocused = previous?.querySelector("summary") === document.activeElement && !!previous;
      const active = activeFrames.get(prefix);
      const current = selected.get(prefix);
      if (active) frame(prefix, active.value, active.level);
      else if (current) operation(prefix, current.model, current.name);
      const next = target?.querySelector?.(".contextual-help-reference");
      if (next && previous?.open) next.open = true;
      if (next && summaryFocused) next.querySelector("summary")?.focus();
    }
  });
  scope.ContextualHelp = { operation, frame, sentences, phaseLabel };
}(window));
