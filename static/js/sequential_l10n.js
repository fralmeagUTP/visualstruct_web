"use strict";

(() => {
  const dictionary = {
  "Módulo Secuencial": "Sequential module",
  "Laboratorio de memoria y punteros en C": "C memory and pointer lab",
  "Acerca de esta estructura": "About this structure",
  "Abrir guía de": "Open guide for",
  "Preparar": "Prepare",
  "Una operación": "One operation",
  "Pista": "Hint",
  "Continuar sin responder": "Skip question",
  "Vistas principales": "Main views",
  "Visualización de": "Visualization of",
  "Ver código C": "View C code",
  "Visualizar y ejecutar": "Visualize and run",
  "Modo de visualización de": "Visualization mode for",
  "Vista actual": "Current view",
  "Nodos enlazados": "Linked nodes",
  "Nodos y punteros": "Nodes and pointers",
  "Estado visual de": "Visual state of",
  "Relacionar con código": "Connect with the code",
  "Ocultar documentación extensa": "Hide long documentation comments",
  "Funciones del código C": "C code functions",
  "Ir a una función": "Jump to a function",
  "Seudocódigo": "Pseudocode",
  "Contenido didáctico no disponible para esta operación.": "Learning material is unavailable for this operation.",
  "Controles de ejecución": "Execution controls",
  "Controlar la ejecución": "Control execution",
  "Ejecuta una nueva operación sobre el estado actual": "Run a new operation on the current state",
  "Ejecutar operación": "Run operation",
  "Vuelve al inicio de la última traza preparada": "Return to the start of the last prepared trace",
  "Preparar traza": "Prepare trace",
  "Anima la traza preparada sin cambiar el TAD": "Play the prepared trace without changing the ADT",
  "Reproducir": "Play",
  "Pausar": "Pause",
  "Inicio": "Start",
  "Paso anterior": "Previous step",
  "Siguiente paso": "Next step",
  "Final": "End",
  "Repetir": "Repeat",
  "Reiniciar ejecución": "Restart execution",
  "Restablecer TAD": "Reset ADT",
  "Ejecutar operación inicia una nueva operación. Activa Paso a paso antes de ejecutarla; navegar y cerrar el modo no repiten la operación.": "Run operation starts a new operation. Turn on Step by step before running it. Moving through or leaving that mode does not repeat the operation.",
  "Interpretar código paso a paso": "Interpret code step by step",
  "Velocidad de simulación": "Simulation speed",
  "Actual:": "Current:",
  "+0.00x (1.00x real)": "+0.00x (actual 1.00x)",
  "Navegar por la traza": "Navigate the trace",
  "Paso 0 · sin función · sin fase · sin concepto": "Step 0 · no function · no phase · no concept",
  "Paso: 0/0": "Step: 0/0",
  "Predecir": "Predict",
  "Activa preguntas, elige Paso a paso y prepara una operación. En las decisiones importantes podrás responder antes de ver el cambio.": "Enable prediction questions, select step-by-step mode, and prepare an operation. At key decisions you can answer before seeing what changes.",
  "Preguntas predictivas": "Prediction questions",
  "Modo práctica: ocultar pistas y resultados": "Practice mode: hide hints and results",
  "Progreso conceptual de esta sesión: 0 predicciones.": "Learning progress this session: 0 predictions.",
  "Reiniciar progreso conceptual": "Reset learning progress",
  "Comprender": "Understand",
  "Referencia completa de la estructura": "Full structure reference",
  "Frame actual:": "Current frame:",
  "prepara una operación para observar concepto, cambio e invariante.": "prepare an operation to see its concept, changes, and invariant.",
  "Condición y ciclo": "Condition and loop",
  "Sin condición en este frame.": "No condition in this frame.",
  "Variables C": "C variables",
  "Sin variables.": "No variables.",
  "Punteros y enlaces": "Pointers and links",
  "Sin cambios de punteros.": "No pointer changes.",
  "Heap y memoria": "Heap and memory",
  "Sin objetos reservados.": "No allocated objects.",
  "Pila de llamadas": "Call stack",
  "Sin llamadas.": "No calls.",
  "Comparar conceptos": "Compare concepts",
  "Comparación": "Comparison",
  "Pila vs cola": "Stack vs queue",
  "Cola vs cola de prioridad": "Queue vs priority queue",
  "Lista lineal vs circular": "Linear vs circular list",
  "Lista vs sublista": "List vs sublist",
  "Preparar comparación aislada": "Prepare isolated comparison",
  "Paso sincronizado": "Synchronized step",
  "Selecciona una comparación para trabajar sobre dos copias independientes de la misma secuencia.": "Choose a comparison to work with two independent copies of the same sequence.",
  "Resultados de ejecución": "Execution results",
  "Ver y copiar main.c": "View and copy main.c",
  "Exportar captura de la visualización secuencial": "Export a snapshot of the sequential visualization",
  "Exportar captura JPG": "Export JPG snapshot",
  "Exportar resumen JSON de la ejecución": "Export a JSON execution summary",
  "Exportar resumen": "Export summary",
  "Consola C (printf)": "C console (printf)",
  "Seguimiento de operaciones": "Operation history",
  "Descargar main.c del historial": "Download main.c from history",
  "Estructura del TAD": "ADT structure",
  "Estructura no documentada.": "No structure documentation is available.",
  "Pila": "Stack",
  "Cola": "Queue",
  "Cola de Prioridad": "Priority Queue",
  "Lista Enlazada": "Linked List",
  "Lista Circular": "Circular List",
  "Sublista": "Sublist",
  "Estructura LIFO para apilar y desapilar elementos.": "LIFO structure for pushing and popping elements.",
  "Estructura FIFO para encolar y desencolar elementos.": "FIFO structure for enqueuing and dequeuing elements.",
  "Los elementos se atienden por prioridad numérica.": "Elements are served by numerical priority.",
  "Secuencia de nodos con operaciones por posición y valor.": "A sequence of nodes with operations by position and value.",
  "Lista donde el último nodo vuelve al primero.": "A list whose last node links back to the first.",
  "Padres con sublistas de hijos.": "Parent nodes with sublists of child nodes.",
  "Apilar": "Push",
  "Desapilar": "Pop",
  "Encolar": "Enqueue",
  "Desencolar": "Dequeue",
  "Limpiar": "Clear",
  "Valor": "Value",
  "Prioridad": "Priority",
  "Posición": "Position",
  "Padre": "Parent",
  "Hijo": "Child",
  "Ver frente": "Peek at front",
  "Insertar inicio": "Insert at front",
  "Insertar final": "Insert at end",
  "Lista insertar elemento": "Insert list item",
  "Eliminar elemento": "Remove item",
  "Eliminar repetidos": "Remove duplicates",
  "Buscar elemento": "Find item",
  "Eliminar inicio": "Remove from front",
  "Eliminar primero por valor": "Remove first match",
  "Buscar posiciones": "Find positions",
  "Invertir": "Reverse",
  "Insertar padre": "Insert parent",
  "Insertar hijo": "Insert child",
  "Eliminar padre": "Remove parent",
  "Eliminar hijo": "Remove child",
  "Listar hijos": "List children",
  "Paso a paso": "Step by step",
  "Cerrar paso a paso": "Close step-by-step mode",
  "Mostrar": "Show",
  "Ocultar": "Hide",
  "Ayuda de controles": "Control help",
  "main.c del historial": "main.c from history",
  "Sin funciones detectadas": "No functions detected",
  "Código C real": "Actual C code",
  "Código C": "C code",
  "Seudocodigo": "Pseudocode",
  "Invariante:": "Invariant:",
  "Sustitución:": "Substitution:",
  "Resultado:": "Result:",
  "Ciclo:": "Loop:",
  "continúa": "continues",
  "Tipo": "Type",
  "Nombre": "Name",
  "Ámbito": "Scope",
  "Significado": "Meaning",
  "Anterior": "Previous",
  "Actual": "Current",
  "Puntero": "Pointer",
  "Destino anterior": "Previous target",
  "Destino nuevo": "New target",
  "Relación": "Relationship",
  "Función": "Function",
  "Parámetros": "Parameters",
  "Retorno": "Return",
  "Continuación": "Continuation",
  "Sin punteros activos en esta línea.": "No active pointers on this line.",
  "No hay objetos alcanzables.": "There are no reachable objects.",
  "liberado": "freed",
  "reasignado": "reassigned",
  "estable": "stable",
  "Evento:": "Event:",
  "Registro técnico completo de memoria": "Full technical memory record",
  "Vida y retorno C": "Lifetime and C return",
  "Vida y máscaras C": "Lifetime and C masks",
  "Los campos liberados sólo son copia histórica; no leer aliases inválidos.": "Freed fields are historical copies only; do not read invalid aliases.",
  "Cada campo se lee sólo después de su propia escritura.": "Each field is read only after its own write.",
  "Campos retirados sólo en copia histórica; aux indeterminado no es NULL.": "Removed fields exist only in historical copies; indeterminate aux is not NULL.",
  "indeterminado; no leer": "indeterminate; do not read",
  "nodo liberado; no usar": "freed node; do not use",
  "enlazado a la estructura": "linked to the structure",
  "reservado, aún sin enlazar": "allocated, not yet linked",
  "separado; aún vivo": "detached; still live",
  "liberado; no acceder": "freed; do not access",
  "sin cambios de memoria": "no memory changes",
  "reserva de memoria": "memory allocation",
  "actualización de enlaces": "link update",
  "separación de un nodo": "node detachment",
  "liberación de memoria": "memory release",
  "actualización de un campo": "field update",
  "activo": "active",
  "función terminada": "function returned",
  "fuera de alcance": "out of scope",
  "antes de la llamada": "before the call",
  "sin cambios": "no changes",
  "Ejecutando subrutina...": "Running subroutine...",
  "La operación no se ejecutó; el TAD y la traza anterior permanecen sin cambios.": "The operation was not run; the ADT and previous trace are unchanged.",
  "Operación preparada: resultado pendiente hasta completar la traza.": "Operation prepared: the result is pending until the trace finishes.",
  "No hay traza paso a paso disponible para esta operación.": "No step-by-step trace is available for this operation.",
  "Modo rápido: se aplicó el resultado final de la operación.": "Fast mode: the final result of the operation was applied.",
  "No hay una traza disponible para esta operación.": "No trace is available for this operation.",
  "Reserva rechazada: el estado anterior se conserva.": "Allocation failed: the previous state was preserved.",
  "No fue posible completar la operación.": "The operation could not be completed.",
  "Activa el modo paso a paso y ejecuta una operación para preparar una traza.": "Turn on step-by-step mode and run an operation to prepare a trace.",
  "No hay una traza preparada para estos datos. Ejecuta la operación primero.": "There is no prepared trace for this input. Run the operation first.",
  "Traza lista: pulsa «Siguiente paso» para recorrer el código instrucción por instrucción.": "Trace ready: select Next step to move through the code one statement at a time.",
  "Ejecución completada desde la instrucción actual.": "Execution completed from the current statement.",
  "Traza preparada. Predice o inicia la reproducción.": "Trace prepared. Make a prediction or start playback.",
  "Preguntas desactivadas. Pulsa Siguiente paso para continuar desde el estado visible.": "Questions turned off. Select Next step to continue from the visible state.",
  "El gráfico conserva el estado anterior. Responde o continúa sin responder para ver el efecto.": "The diagram shows the previous state. Answer or skip the question to see the effect.",
  "La pila se limpió correctamente.": "The stack was cleared.",
  "La cola se limpió correctamente.": "The queue was cleared.",
  "La cola de prioridad se limpió correctamente.": "The priority queue was cleared.",
  "La lista enlazada se limpió correctamente.": "The linked list was cleared.",
  "La lista circular se limpió correctamente.": "The circular list was cleared.",
  "La lista circular se invirtió correctamente.": "The circular list was reversed.",
  "La estructura sublista se limpió correctamente.": "The sublist structure was cleared.",
  "Error...Posicion no encontrada..!": "Error: position not found.",
  "Operacion aplicada.": "Operation applied.",
  "sin función": "no function",
  "sin fase": "no phase",
  "sin concepto": "no concept",
  "1. Activa Preguntas predictivas. 2. Enciende Paso a paso y ejecuta una operación. 3. Pulsa Siguiente paso: en los pasos clave responde o elige Continuar sin responder antes de ver el efecto.": "1. Enable Prediction questions. 2. Turn on Step by step and run an operation. 3. Select Next step. At key steps, answer or skip the question before seeing the effect.",
  "Pila: apila 10 y 20; después prepara Desapilar. Piensa cuál es el tope y qué enlace cambiará.": "Stack: push 10 and 20, then prepare Pop. Think about which item is on top and which link will change.",
  "Cola: encola 10 y 20; después prepara Desencolar. Piensa qué ocurre en el frente y qué pasa al retirar el último nodo.": "Queue: enqueue 10 and 20, then prepare Dequeue. Think about what happens at the front and when the last node is removed.",
  "Cola de prioridad: compara 10 con prioridad 2 y 20 con prioridad 1. Menor número significa mayor prioridad; en empate se conserva el orden de llegada.": "Priority queue: compare 10 at priority 2 and 20 at priority 1. Lower numbers mean higher priority; ties retain arrival order.",
  "Lista: inserta 10 y 20; prepara una eliminación y anticipa qué enlace debe conservar los nodos restantes.": "List: insert 10 and 20, prepare a deletion, and predict which link must hold the remaining nodes.",
  "Lista circular: inserta 10 y 20; anticipa cómo el último nodo seguirá apuntando al primero tras una eliminación.": "Circular list: insert 10 and 20 and predict how the last node will still point to the first after a deletion.",
  "Sublista: crea un padre 10 y un hijo 20; anticipa si la operación cambia la cadena de padres o la rama de hijos.": "Sublist: create parent 10 and child 20 and predict whether the operation changes the parent chain or the child branch.",
  "NULL significa que un puntero no apunta a un nodo. En práctica se ocultan las ayudas y resultados hasta responder u omitir.": "NULL means that a pointer does not point to a node. Practice mode hides hints and results until you answer or skip."
};
  Object.assign(dictionary, {
    "Cola de prioridad": "Priority queue", "Lista lineal": "Linear list", "Lista circular": "Circular list", "Lista": "List",
    "Entrada común": "Common input", "Extremo de extracción": "Removal end", "Resultado": "Result",
    "sale 30 (LIFO)": "remove 30 (LIFO)", "sale 10 (FIFO)": "remove 10 (FIFO)",
    "Con las mismas inserciones, la pila retira el último elemento y la cola retira el primero.": "With the same insertions, the stack removes the last item and the queue removes the first.",
    "Llegada inmutable": "Unchanged arrival order", "Selección": "Selection", "candidato = 20(P1)": "candidate = 20(P1)",
    "sale 10 por llegada": "remove 10 by arrival order", "sale 20 por prioridad": "remove 20 by priority",
    "La cola física conserva llegada en ambos lados; solo la política de selección cambia.": "The physical queue preserves arrival order on both sides; only the selection policy changes.",
    "Nodos": "Nodes", "Último enlace": "Last link", "Terminación": "Termination",
    "actual == HEAD otra vez": "actual == HEAD again", "La circularidad cambia el último enlace y obliga a terminar al volver al inicio.": "Circularity changes the last link and requires stopping when you return to the start.",
    "Datos": "Data", "Cambio aislado": "Isolated change", "insertar tras P1": "insert after P1", "insertar h12 en P1": "insert h12 under P1",
    "cambia cadena principal": "the main chain changes", "P2 y sus hijos no cambian": "P2 and its children stay unchanged",
    "La sublista añade propiedad padre-hijo y protege las ramas no seleccionadas.": "A sublist adds parent-child ownership and protects unselected branches.",
    "Debes seleccionar una operación válida.": "Select a valid operation.",
    "Completa los datos requeridos antes de ejecutar.": "Fill in the required inputs before running.",
    "Captura JPG preparada; revisa las descargas del navegador.": "JPG snapshot ready; check your browser downloads.",
    "No se pudo exportar la captura.": "Could not export the snapshot.",
    "La pila está vacía.": "The stack is empty.", "La cola está vacía.": "The queue is empty.",
    "La cola de prioridad está vacía.": "The priority queue is empty.", "La lista está vacía.": "The list is empty.",
    "La lista circular está vacía.": "The circular list is empty.", "La sublista está vacía.": "The sublist is empty.",
    "Se restableció la estructura.": "The structure was reset.", "Invariante": "Invariant", "Estado intermedio, revisar": "Review the intermediate state",
    "sin evidencia": "no evidence", "Sin llamadas.": "No calls.", "Sin cambios de punteros.": "No pointer changes."
  });
  Object.assign(dictionary, {
  "Estructura LIFO (Last In, First Out): el último nodo en entrar queda en el TOPE y es el primero en salir. En la simulación observa cómo se crea el nodo auxiliar, se enlaza al tope actual y luego se reasigna el puntero principal de la pila.": "A LIFO (last in, first out) structure: the most recently added node stays at the top and is removed first. Watch the simulation create a new node, link it to the current top, and then reassign the main stack pointer.",
  "Estructura FIFO (First In, First Out): el primer nodo en entrar queda al frente y sale primero. En la animación revisa las reasignaciones de frente/atrás y verifica que al quedar vacía ambos extremos vuelvan al estado nulo.": "A FIFO (first in, first out) structure: the first node added is at the front and leaves first. Watch the front and rear pointers change and verify that both become null when the queue is empty.",
  "Estructura FIFO por nivel de prioridad: se atiende primero el elemento con menor valor numérico de prioridad y, en empate, se conserva el orden de llegada. La inserción conserva el orden de llegada; la selección recorre la cadena y compara prioridades.": "FIFO within each priority level: the lowest numeric priority is served first, with ties resolved by arrival order. Insertion keeps arrival order; selection scans the chain and compares priorities.",
  "Secuencia lineal de nodos enlazados por referencias al siguiente. En el simulador debes seguir el avance de punteros auxiliares para inserciones/eliminaciones por posición, verificando que *lista (HEAD) siempre conserve la conectividad. Para limpiar, lista_limpiar desconecta la cabeza con q y la libera en cada vuelta.": "A linear sequence of nodes linked to their successors. Follow the auxiliary pointers through insertions and removals by position and check that *lista (HEAD) maintains connectivity. To clear the list, lista_limpiar detaches the head with q and frees it on each iteration.",
  "Lista enlazada circular donde el último nodo apunta nuevamente al primero. La interpretación paso a paso muestra cada escritura; el cierre del ciclo se restablece al terminar cada alta/baja de nodos para evitar rupturas o ciclos inválidos.": "A circular linked list whose last node points back to the first. Step-by-step execution shows each write. After inserting or removing a node, the links close the ring again to avoid breaks or invalid cycles.",
  "Estructura jerárquica secuencial: cada nodo padre mantiene su propia sublista de hijos. En la animación observa dos niveles de punteros (padres e hijos) y valida que cada operación afecte solo la rama correspondiente sin corromper otras sublistas. Listar hijos conserva la consulta exitosa en el historial tras recargar, sin volver a ejecutarla. El programa principal mostrado está completo: cópialo en main.c; ya incluye stdio.h y tad_sublista.h, y compila junto con el archivo C descargado. La aplicación copia como máximo 1024 hijos por consulta. El arreglo de consulta tiene capacidad suficiente según las inserciones previas; su contenido se obtiene ejecutando el C.": "A hierarchical sequential structure: each parent node maintains its own sublist of children. Watch two levels of pointers and verify that each operation affects only the intended branch. List children keeps successful queries in history after a refresh without executing them again. The displayed main program is complete: copy it into main.c. It includes stdio.h and tad_sublista.h and compiles with the downloaded C file. The application copies up to 1024 children per query. The query array is sized from previous insertions and populated by running the C code.",
  "La estructura fue reiniciada.": "The structure was reset.",
  "La estructura solicitada no existe.": "The requested structure does not exist.",
  "Estructura vacía.": "Empty structure.",
  "Pila vacía.": "Empty stack.",
  "Cola vacía.": "Empty queue.",
  "Cola de prioridad vacía.": "Empty priority queue.",
  "Lista vacía.": "Empty list.",
  "Sublista vacía.": "Empty sublist.",
  "cierre vacío": "empty ring",
  "Copiar salida": "Copy output",
  "Copiar código": "Copy code",
  "Código copiado.": "Code copied.",
  "Salida copiada.": "Output copied.",
  "Mostrar": "Show",
  "Ocultar": "Hide"
});
  Object.assign(dictionary, {
    "TOP identifica el único extremo de entrada y salida; el orden observable es LIFO.": "TOP identifies the only insertion and removal end; the observable order is LIFO.",
    "FRONT alcanza BACK; se inserta por BACK y se retira por FRONT; vacía implica ambos NULL.": "FRONT reaches BACK; insert at BACK and remove at FRONT. Both are NULL when empty.",
    "Los enlaces conservan llegada y la selección usa prioridad con desempate estable.": "Links preserve arrival order; selection uses priority with stable tie-breaking.",
    "Todos los nodos son alcanzables exactamente una vez desde HEAD.": "Every node is reachable exactly once from HEAD.",
    "El último nodo enlaza al primero y el recorrido termina al volver al inicio.": "The last node links to the first and traversal stops on returning to the start.",
    "Cada hijo pertenece a un padre y las ramas no activas permanecen sin cambios.": "Each child belongs to one parent, and inactive branches remain unchanged.",
    "Comparar": "Compare",
    "Reserva fallida": "Allocation failed",
    "Salida estándar": "Standard output",
    "No hay salida.": "There is no output."
  });
  Object.assign(dictionary, {
    "Activa Paso a paso antes de ejecutar una operación para revisar su traza.": "Turn on Step by step before running an operation to review its trace.",
    "Locales fuera de ámbito; las reservas restantes conservan identidad.": "Locals are out of scope; remaining allocations retain their identities.",
    "alcanzable desde HEAD": "reachable from HEAD",
    "&cabeza (llamador)": "&cabeza (caller)",
    "HEAD (llamador)": "HEAD (caller)",
    "Reservas desconectadas aún vivas": "Detached allocations still live",
    "sin inicializar": "uninitialized",
    "fuera de ámbito": "out of scope",
    "→ sin inicializar": "→ uninitialized",
    "sub → sin inicializar": "sub → uninitialized",
    "hijos → NULL": "children → NULL",
    "Entradas cambiadas. Ejecuta una nueva operación para crear su traza.": "Inputs changed. Run a new operation to create its trace.",
    "TAD restablecido. Ejecuta una operación para crear una traza.": "ADT reset. Run an operation to create a trace.",
    "sin selección": "no selection",
    "No se puede ejecutar la operación porque la estructura está vacía.": "Cannot run the operation because the structure is empty.",
    "La posición ingresada es inválida para el estado actual.": "The entered position is invalid for the current state.",
    "Ocurrió un error inesperado durante la operación.": "An unexpected error occurred during the operation.",
    "La operación solicitada no está soportada por esta estructura.": "This structure does not support the requested operation.",
    "No se pudo reservar memoria. La estructura no cambió.": "Could not allocate memory. The structure is unchanged.",
    "Operación ejecutada correctamente.": "Operation completed successfully.",
    "Cabeza alcanza sólo nodos vivos; aux desconectado vive hasta free.": "The head reaches only live nodes; detached aux remains live until free.",
    "auxiliar activo": "auxiliary pointer active",
    "atrás": "rear",
    "nodo desconectado → free": "detached node → free",
    "indeterminado (liberado)": "indeterminate (freed)",
    "Posiciones escritas en destino: ninguna todavía": "Positions written to the destination: none yet",
    "Sin nodos vivos.": "No live nodes.",
    "Identidades de esta llamada; cada campo se lee sólo después de su inicialización.": "Identities for this call; each field is read only after it is initialized.",
    "Identidades simbólicas de esta llamada; root prestado sigue vivo. No se siguen pointers retirados.": "Symbolic identities for this call. The borrowed root remains live. Do not follow retired pointers.",
    "Identidades estables; el nodo separado sigue vivo hasta su free. El dato retornado es una copia int.": "Stable identities; the detached node remains live until free. The returned value is an int copy.",
    "Identidades de esta llamada; outputs antes de free, aliases liberados inutilizables.": "Identities for this call; outputs precede free, and freed aliases cannot be used.",
    "IDs simbólicos de esta llamada; historia separada de campos/punteros usables.": "Symbolic IDs for this call; history is separate from usable fields and pointers.",
    "Un objeto por reserva; campos sólo tras su store. cantidad++ conserva todos los objetos y enlaces.": "One object per allocation. Read fields only after their stores. cantidad++ preserves all objects and links.",
    "Variable del llamador · ptrPila · vivo": "Caller variable · ptrPila · live",
    "Variable del llamador · ptrPila · sin argumento válido": "Caller variable · ptrPila · no valid argument",
    "struct Cola caller · vivo": "Caller struct Cola · live",
    "struct Cola del llamador · vivo": "Caller struct Cola · live",
    "struct Cola caller · sin argumento válido": "Caller struct Cola · no valid argument",
    "ColaPrioridad caller · vivo": "Caller ColaPrioridad · live",
    "ColaPrioridad caller · sin argumento válido": "Caller ColaPrioridad · no valid argument",
    "ColaPrioridad del llamador · vivo": "Caller ColaPrioridad · live",
    "Lista enlazada": "Linked list",
    "Sublista (padres e hijos)": "Sublist (parents and children)",
    "Raíz del llamador": "Caller root",
    "Locales fuera de ámbito; vuelve al llamador.": "Locals are out of scope; return to the caller.",
    "reservado; todavía no publicado": "allocated; not yet published",
    "temporal · todavía no publicado": "temporary · not yet published",
    "todavía no declarado": "not yet declared",
    "desconectado; sigue vivo hasta free": "detached; still live until free",
    "separado; vivo hasta free": "detached; live until free",
    "desconectado; vivo hasta free": "detached; live until free",
    "alcanzable desde cabeza": "reachable from cabeza",
    "alcanzable desde delante": "reachable from delante",
    "alcanzable desde pila": "reachable from pila",
    "cabeza del llamador": "caller cabeza",
    "liberado; campos actuales indeterminados.": "freed; current fields are indeterminate.",
    "Sin acciones ejecutadas.": "No operations run.",
    "Programa principal (main)": "Main program (main)",
    "Preparando main C del historial…": "Preparing C main from history…",
    "No se pudo preparar el main C de este historial.": "Could not prepare C main from this history.",
    "¿Esta instrucción liberará la memoria de un nodo?": "Will this statement free a node?",
    "¿Esta instrucción reasignará un enlace?": "Will this statement reassign a link?",
    "¿Esta instrucción cambiará un extremo o el tamaño?": "Will this statement change an endpoint or the size?",
    "Observa los valores sustituidos.": "Look at the substituted values.",
    "Compara ambos operandos de la condición.": "Compare both operands of the condition.",
    "Observa los extremos y enlaces del estado anterior.": "Look at the endpoints and links in the previous state.",
    "Piensa qué debe conservar la estructura tras esta instrucción.": "Think about what the structure must preserve after this statement.",
    "Sí existe una transición registrada.": "The trace records a transition.",
    "El estado observable permanece estable.": "The observable state stays unchanged.",
    "La ruta registrada entra al cuerpo.": "The recorded path enters the body.",
    "La ruta registrada no entra al cuerpo.": "The recorded path does not enter the body.",
    "Correcto.": "Correct.",
    "Sí": "Yes",
    "No": "No"
  });
  const enToEs = new Map(Object.entries(dictionary).map(([es, en]) => [en, es]));
  const own = (key) => Object.prototype.hasOwnProperty.call(dictionary, key);
  const lookup = (text) => own(text) ? dictionary[text] : text;
  const rules = [
    [/^Se apiló ('-?\d+') correctamente\.$/, "Pushed $1 onto the stack."],
    [/^Se desapiló ('-?\d+') desde el tope\.$/, "Popped $1 from the top."],
    [/^La cima actual es ('-?\d+')\.$/, "The current top is $1."],
    [/^Se encoló ('-?\d+') correctamente\.$/, "Enqueued $1."],
    [/^Se encoló ('-?\d+') con prioridad (-?\d+) \(menor número = mayor prioridad\)\.$/, "Enqueued $1 at priority $2 (lower number = higher priority)."],
    [/^Se desencoló ('-?\d+') desde el frente\.$/, "Dequeued $1 from the front."],
    [/^Se atendió ('-?\d+') con prioridad (-?\d+)\.$/, "Served $1 at priority $2."],
    [/^Se atendió ('-?\d+') desde la cola de prioridad\.$/, "Served $1 from the priority queue."],
    [/^El frente actual es ('-?\d+') con prioridad (-?\d+)\.$/, "The current front is $1 at priority $2."],
    [/^El frente actual es ('-?\d+')\.$/, "The current front is $1."],
    [/^El valor al final es ('-?\d+')\.$/, "The value at the rear is $1."],
    [/^Se insertó ('-?\d+') al inicio\.$/, "Inserted $1 at the front."],
    [/^Se insertó ('-?\d+') al final\.$/, "Inserted $1 at the end."],
    [/^Se insertó ('-?\d+') en la posición (\d+)\.$/, "Inserted $1 at position $2."],
    [/^Se eliminó ('-?\d+') desde el inicio\.$/, "Removed $1 from the front."],
    [/^Se eliminó la primera ocurrencia de ('-?\d+')\.$/, "Removed the first occurrence of $1."],
    [/^No se encontró ('-?\d+') para eliminar\.$/, "Could not find $1 to remove."],
    [/^Se eliminaron (\d+) ocurrencias de ('-?\d+')\.$/, "Removed $1 occurrences of $2."],
    [/^('-?\d+') aparece en posiciones (\[[\d, ]+\])\.$/, "$1 occurs at positions $2."],
    [/^('-?\d+') no aparece en la lista(?: circular)?\.$/, "$1 does not occur in the list."],
    [/^Se insertó el padre ('-?\d+')\.$/, "Inserted parent $1."],
    [/^Se insertó el hijo ('-?\d+') para el padre ('-?\d+')\.$/, "Inserted child $1 under parent $2."],
    [/^Se eliminó el padre ('-?\d+') con su sublista\.$/, "Removed parent $1 and its sublist."],
    [/^No se encontró el padre ('-?\d+') para eliminar\.$/, "Could not find parent $1 to remove."],
    [/^Se eliminó el hijo ('-?\d+') del padre ('-?\d+')\.$/, "Removed child $1 from parent $2."],
    [/^No se encontró el hijo ('-?\d+') para el padre ('-?\d+')\.$/, "Could not find child $1 for parent $2."],
    [/^Hijos de ('-?\d+'): (\[[\d, ]*\])\.$/, "Children of $1: $2."],
    [/^El campo '([^']+)' debe ser un número entero\.$/, (_, field) => `The '${lookup(field.charAt(0).toUpperCase() + field.slice(1)).toLowerCase()}' field must be an integer.`],
    [/^Operación preparada: ([^.]+)\. El gráfico no cambia hasta ejecutar\.$/, (_, operation) => `Operation prepared: ${lookup(operation)}. The diagram does not change until you run it.`],
    [/^Operación preparada: ([^.]+)\. Pulsa Ejecutar operación para aplicarla; elegirla no cambia el gráfico\.$/, (_, operation) => `Operation prepared: ${lookup(operation)}. Select Run operation to apply it; choosing it does not change the diagram.`],
    [/^Paso: (\d+\/\d+)$/, "Step: $1"],
    [/^([+-]?[\d.]+x) \(([\d.]+x) real\)$/, "$1 (actual $2)"],
    [/^Progreso conceptual de esta sesión: (\d+\/\d+) predicciones correctas · (\d+) conceptos practicados\.$/, "Learning progress this session: $1 correct predictions · $2 concepts practiced."],
    [/^Predicción pendiente antes del paso (\d+)\. Responde junto al gráfico o continúa sin responder\.$/, "Prediction pending before step $1. Answer next to the diagram or skip the question."],
    [/^Continuaste sin responder\. Paso (\d+) mostrado; revisa su efecto\.$/, "You skipped the question. Review the effect of step $1."],
    [/^Antes del paso (\d+): ([\s\S]+)$/, (_, step, question) => `Before step ${step}: ${translate(question)}`],
    [/^¿La condición «([^»]+)» resulta verdadera\?$/, "Is the condition «$1» true?"],
    [/^No coincide\. (.+)$/, (_, reason) => `Not quite. ${translate(reason)}`],
    [/^(.+\.) Paso (\d+) mostrado; revisa su efecto\.$/, (_, feedback, step) => `${translate(feedback)} Review the effect of step ${step}.`],
    [/^\| Tamaño: (\d+)$/, "| Size: $1"],
    [/^([A-Za-z_]\w*): todavía no inicializado; no se lee\.$/, "$1: not yet initialized; do not read."],
    [/^cantidad C: (\d+) · nodos alcanzables: (\d+) · cola->sgte: ([^·]+) · fin del recorrido: (.+)$/, "C cantidad: $1 · reachable nodes: $2 · cola->sgte: $3 · traversal ends at: $4"],
    [/^Raíz → (NULL|[A-Za-z0-9_-]+)$/, "Root → $1"],
    [/^Posiciones escritas en destino: ([0-9]+(?:, [0-9]+)*)$/, "Positions written to the destination: $1"],
    [/^([A-Za-z0-9_-]+) liberado; no se lee su memoria\. El alias local, si existe, es indeterminado\.$/, "$1 was freed; do not read its memory. Any local alias is indeterminate."],
    [/^([A-Za-z0-9_-]+) liberado; campos actuales no usables\. Historia antes de free: (\{.*\})$/, "$1 was freed; its current fields cannot be used. History before free: $2"],
    [/^([^:]+): inutilizable; snapshot histórico ([&A-Za-z0-9_.-]+)$/, "$1: unusable; historical snapshot $2"],
    [/^([^:]+): ([A-Za-z0-9_-]+) · nodo liberado; no usar$/, "$1: $2 · freed node; do not use"],
    [/^([^:]+): (-?[0-9]+) · copia retornada; scope terminado$/, "$1: $2 · returned copy; scope ended"],
    [/^Pila de llamadas: (\d+) marco\(s\)( · [A-Za-z_]\w*)?$/, "Call stack: $1 frame(s)$2"],
    [/^hijos → (NULL|[A-Za-z0-9_-]+)$/, "children → $1"],
    [/^([^:]+): (fuera de alcance|indeterminado; no leer|todavía no declarado)$/, (_, id, status) => `${id}: ${lookup(status)}`],
    [/^Paso (\d+) · /, "Step $1 · "],
    [/^Conclusión guiada: /, "Guided conclusion: "],
  ];
  const teachingParts = Object.keys(dictionary).filter(s => s.length > 45).sort((a, b) => b.length - a.length);
  const titlePrefix = ["Abrir guía de", "Visualización de", "Modo de visualización de", "Estado visual de"];
  const neutralScope = "pre,code:not([data-vs-seq-status]),kbd,samp,script,style,textarea,input,[contenteditable],#seq-function-list .seq-function-link";
  const attrs = ["title", "aria-label", "placeholder", "alt"];
  const languages = () => document.documentElement.dataset.vsLocale === "en" ? "en" : "es";

  function translate(text) {
    const trimmed = text.trim();
    if (!trimmed) return text;
    let result = lookup(trimmed);
    if (result === trimmed) {
      const prefix = titlePrefix.find(x => trimmed.startsWith(x + " "));
      const englishPrefix = titlePrefix.find(x => trimmed.startsWith(lookup(x) + " "));
      if (prefix) result = lookup(prefix) + " " + lookup(trimmed.slice(prefix.length + 1));
      else if (englishPrefix) result = lookup(englishPrefix) + " " + lookup(trimmed.slice(lookup(englishPrefix).length + 1));
      else if (/^(Código C(?: real)?|Seudocodigo|Seudocódigo): /.test(trimmed)) {
        const [head, ...tail] = trimmed.split(": ");
        result = lookup(head) + ": " + lookup(tail.join(": "));
      } else {
        for (const [pattern, english] of rules) {
          if (pattern.test(result)) { result = result.replace(pattern, english); break; }
        }
        // Change captions use arrow-separated symbolic operands. Translate only known
        // sentinel labels in operand positions; addresses and C names stay verbatim.
        if (/^[A-Za-z_]\w*: .+ → .+/.test(trimmed)) {
          result = result.replace(/(: | → )(sin inicializar|fuera de ámbito|indeterminado \(liberado\))(?= → |; |$)/g, (_, delimiter, status) => delimiter + lookup(status));
        }
        if (trimmed.startsWith("Paso ")) result = result.replaceAll("sin función","no function").replaceAll("sin fase","no phase").replaceAll("sin concepto","no concept");
        if (trimmed.startsWith("Conclusión guiada: ")) result = "Guided conclusion: " + lookup(trimmed.slice("Conclusión guiada: ".length));
        const invariantBadge = trimmed.match(/^([✓!]) (Invariante|Estado intermedio, revisar): ([\s\S]+)$/);
        if (invariantBadge) {
          const [, badge, label, copy] = invariantBadge;
          result = badge + " " + lookup(label) + ": " + lookup(copy);
        }
        if (trimmed.startsWith("1. Activa Preguntas predictivas.")) for (const part of teachingParts) result = result.replace(part, lookup(part));
      }
    }
    return text.replace(trimmed, result);
  }

  function mount() {
    const root = document.querySelector(".sequential-learning-shell");
    if (!root) return;
    const originalText = new WeakMap(), originalAttrs = new WeakMap();
    const reverse = (value) => value.replace(value.trim(), enToEs.get(value.trim()) || value.trim());
    const language = () => languages();
    function localize(current, baseline) {
      const raw = baseline && current === baseline.last ? baseline.raw : reverse(current);
      return { raw, last: language() === "en" ? translate(raw) : raw };
    }
    function text(node) {
      if (!node.parentElement || node.parentElement.closest(neutralScope)) return;
      const data = localize(node.data, originalText.get(node));
      originalText.set(node, data);
      if (node.data !== data.last) node.data = data.last;
    }
    function element(node) {
      if (node.closest(neutralScope)) return;
      let data = originalAttrs.get(node);
      if (!data) originalAttrs.set(node, data = {});
      for (const attr of attrs) {
        let current = node.getAttribute(attr);
        if (current === null) continue;
        data[attr] = localize(current, data[attr]);
        if (current !== data[attr].last) node.setAttribute(attr, data[attr].last);
      }
    }
    function tree(node) {
      if (node.nodeType === Node.TEXT_NODE) return text(node);
      if (node.nodeType !== Node.ELEMENT_NODE || node.closest(neutralScope)) return;
      const walker = document.createTreeWalker(node, NodeFilter.SHOW_ELEMENT | NodeFilter.SHOW_TEXT, {
        acceptNode: n => n.nodeType === Node.ELEMENT_NODE && n.matches(neutralScope) ? NodeFilter.FILTER_REJECT : NodeFilter.FILTER_ACCEPT,
      });
      for (let n = node; n; n = walker.nextNode()) if (n.nodeType === Node.TEXT_NODE) text(n); else element(n);
    }
    function sync() {
      tree(root);
      document.documentElement.lang = language();
      const title = document.querySelector("#seq-page-title");
      if (title) document.title = title.textContent.trim() + (language() === "en" ? " | Sequential module" : " | Módulo Secuencial");
      const guide = root.querySelector(".sequential-learning-header a[href]");
      if (guide) {
        const href = new URL(guide.href);
        href.searchParams.set("lang", language());
        guide.href = href.href;
      }
    }
    sync();
    const observer = new MutationObserver(records => {
      for (const record of records) {
        if (record.type === "characterData") text(record.target);
        else if (record.type === "attributes") element(record.target);
        else record.addedNodes.forEach(tree);
      }
    });
    observer.observe(root, { childList: true, characterData: true, attributes: true, attributeFilter: attrs, subtree: true });
    document.addEventListener("visualstruct:locale-change", sync);
  }

  document.addEventListener("DOMContentLoaded", mount, {once: true});
})();
