"use strict";

// The values sent to the API stay canonical; only their on-screen labels change.
(() => {
  const isEnglish = () => document.documentElement.dataset.vsLocale === "en";
  const text = (es, en) => isEnglish() ? en : es;
  const structures = {
    abb: ["ABB", "BST", "Árbol Binario de Búsqueda sin duplicados.", "Binary search tree without duplicate values."],
    avl: ["AVL", "AVL", "Árbol AVL auto-balanceado.", "Self-balancing AVL tree."],
    red_black: ["Rojo-Negro", "Red–Black Tree", "Árbol rojo-negro auto-balanceado.", "Self-balancing red–black tree."],
    binary_heap: ["Montículo Binario", "Binary Heap", "Montículo min-heap representado en arreglo y árbol.", "Min-heap represented as an array and a tree."],
  };
  const structure = (id, fallback = "") => isEnglish() && structures[id] ? structures[id][1] : fallback || structures[id]?.[0] || "";
  const description = (id, fallback = "") => structures[id] ? structures[id][isEnglish() ? 3 : 2] : fallback;
  const operations = {
    insertar:"Insert", eliminar:"Delete", buscar:"Search", minimo:"Minimum", maximo:"Maximum", altura:"Height",
    contar_hojas:"Count leaves", inorden:"In-order", preorden:"Pre-order", postorden:"Post-order",
    validar:"Validate", limpiar:"Clear", extraer_raiz:"Extract root", raiz:"View root", a_lista:"View array"
  };
  const operation = (id, fallback = id) => isEnglish() ? operations[id] || fallback : fallback;
  const examples = {
    abb: {
      empty:["Empty tree","Recursion stops at NULL."],
      search:["Search path","Each comparison selects exactly one branch."],
      degenerate:["Degenerate BST","Sorted input can result in linear height."],
      "delete-leaf":["Delete a leaf","A leaf is freed and returns NULL."],
      "delete-one":["Delete a node with one child","The only child replaces the deleted node."],
      "delete-two":["Delete a node with two children","The successor preserves BST order."],
    },
    avl:{
      ll:["LL rotation","Two left descents require a right rotation."],
      rr:["RR rotation","Two right descents require a left rotation."],
      lr:["LR rotation","Rotate the child first, then the pivot."],
      rl:["RL rotation","A double rotation moves the intermediate node."],
      "delete-balance":["Rebalance after deletion","A decrease in height can propagate to the root."]
    },
    red_black:{
      "black-parent":["Black parent","No adjustment is needed when the parent is black."],
      "red-uncle":["Red uncle","The parent and uncle turn black; the grandparent propagates red."],
      "black-uncle-simple":["Black uncle: single rotation","The outer case uses recoloring and one rotation."],
      "black-uncle-double":["Black uncle: double rotation","The inner case is transformed before the final adjustment."],
      propagation:["Recoloring propagation","The focus can move up to the root."]
    },
    binary_heap:{
      empty:["Empty heap","There is no root to extract."],
      single:["One element","Extraction leaves a heap of size zero."],
      rise:["Rise through several levels","The new value is compared repeatedly with its parent."],
      descent:["Sift down after extraction","The smaller child is chosen at each level."],
      tie:["Equal children","Ties follow the stable criterion in the C implementation."]
    }
  };
  const example = (id, datum, type) => isEnglish() ? examples[id]?.[datum.id]?.[type === "label" ? 0 : 1] || datum[type] : datum[type];
  const common = {
    "Sin raíz publicada: reservas desconectadas.":"No published root: detached allocations.",
    "Árbol de enlaces observados; no certifica el invariante.":"Tree of observed links; this does not certify the invariant.",
    "Diagrama de memoria; no árbol válido todavía. Enlaces indeterminados o transitorios conservados.":"Memory diagram, not yet a valid tree. Indeterminate or transient links are retained.",
    "no observado":"not observed", "valor indeterminado":"indeterminate value",
    "Paso anterior":"Previous step", "Siguiente paso":"Next step", "Predecir":"Predict", "Comparar":"Compare",
    "Tamaño":"Size", "Valor":"Value", "Mostrar":"Show", "Ocultar":"Hide", "Resultado":"Result", "Validación":"Validation",
    "Estructura del TAD":"ADT structure", "Operación aplicada.":"Operation applied.", "Operacion aplicada.":"Operation applied.",
    "La estructura fue reiniciada.":"The structure was reset.", "No se puede ejecutar la operación porque la estructura está vacía.":"The operation cannot run because the structure is empty.",
    "Debes seleccionar una operación.":"Select an operation.", "El payload enviado es inválido.":"The operation input is invalid.",
    "El cuerpo enviado debe ser un objeto JSON válido.":"The request body must be a valid JSON object.",
    "La estructura solicitada no existe.":"The requested structure does not exist.",
    "La operación solicitada no está soportada por esta estructura.":"This operation is not supported by the structure.",
    "Ocurrió un error inesperado durante la operación.":"An unexpected error occurred during the operation.",
    "La comparación requiere entre 1 y 31 valores.":"A comparison requires 1 to 31 values.",
    "Todos los valores de comparación deben ser enteros.":"All values to compare must be integers.",
    "La comparación de árboles requiere valores sin duplicados.":"Tree comparisons require values without duplicates.",
    "Comparación jerárquica no soportada.":"This hierarchical comparison is not supported.",
    "El ABB se limpió correctamente.":"The BST was cleared.", "El AVL se limpió correctamente.":"The AVL tree was cleared.",
    "El Rojo-Negro se limpió correctamente.":"The red–black tree was cleared.", "El montículo binario se limpió correctamente.":"The binary heap was cleared.",
    "Operación ejecutada correctamente.":"The operation completed successfully.",
    "Usa Ejecutar operación o activa Paso a paso.":"Select Run operation or turn on Step by step.",
    "Operación cambiada. Ejecuta nuevamente.":"Operation changed. Run it again.",
    "Entradas cambiadas. Ejecuta nuevamente.":"Inputs changed. Run the operation again.",
    "Ejemplo preparado. Reproduce la operación objetivo.":"Example ready. Run the target operation.",
    "Ejecutando subrutina...":"Running the subroutine…",
    "Selecciona un ejemplo guiado.":"Select a guided example.",
    "No fue posible preparar el ejemplo.":"The example could not be prepared.",
    "No se pudo preparar el ejemplo.":"The example could not be prepared.",
    "No fue posible completar la operación.":"The operation could not be completed.",
    "Debes seleccionar una operación válida.":"Select a valid operation.",
    "Ejecución preparada en el estado inicial.":"Execution is ready at the initial state.",
    "No se pudo comparar.":"The structures could not be compared.",
    "Captura JPG preparada; revisa las descargas del navegador.":"JPG snapshot ready. Check your browser downloads.",
    "No se pudo exportar la captura.":"The snapshot could not be exported.",
    "Validación preparada: resultado pendiente hasta completar la traza.":"Validation ready: the result is hidden until the trace finishes.",
    "Limpieza preparada: resultado pendiente hasta completar la traza.":"Clear operation ready: the result is hidden until the trace finishes.",
    "Inserción preparada: resultado pendiente hasta completar la traza.":"Insertion ready: the result is hidden until the trace finishes.",
    "Eliminación preparada: resultado pendiente hasta completar la traza.":"Deletion ready: the result is hidden until the trace finishes.",
    "Extracción preparada: resultado pendiente hasta completar la traza.":"Extraction ready: the result is hidden until the trace finishes.",
    "Consulta preparada: resultado pendiente hasta completar la traza.":"Query ready: the result is hidden until the trace finishes.",
    "El árbol está vacío.":"The tree is empty.",
    "Árbol de enlaces observados; no certifica el invariante.":"Tree of observed links; this does not certify the invariant.",
    "Sin raíz publicada: reservas desconectadas.":"No root has been published: allocations are detached.",
    "fuera de ámbito":"out of scope", "sin inicializar":"uninitialized",
    "Valor requerido.":"A value is required.",
    "orden ABB":"BST order", "orden ABB y |FE| ≤ 1":"BST order and |balance factor| ≤ 1",
    "reglas rojo-negro":"Red–black tree rules", "forma completa y padre ≤ hijos":"Complete shape and parent ≤ children",
    "Todo valor del subárbol izquierdo es menor y todo valor del derecho es mayor.":"Every value in the left subtree is smaller and every value in the right subtree is larger.",
    "Cada nodo conserva orden ABB y factor de equilibrio entre -1 y 1.":"Every node preserves BST order and has a balance factor between -1 and 1.",
    "La raíz es negra, no hay dos rojos consecutivos y todos los caminos tienen igual altura negra.":"The root is black, no red nodes are consecutive, and every path has the same black height.",
    "Es un árbol completo con prioridad parcial: no es un ABB ni un arreglo totalmente ordenado.":"This is a complete tree with partial priority, not a BST or a fully sorted array.",
    "Parámetro de operación":"Operation parameter", "Raíz local del frame recursivo":"Local root of the recursive frame",
    "Tamaño del TAD":"ADT size","Altura observada":"Observed height",
    "reconectar el subárbol retornado":"reconnect the returned subtree", "siguiente instrucción del llamador":"next instruction in the caller", "volver al llamador":"return to the caller",
    "izquierda":"left","derecha":"right","coincidencia":"match","cuerpo":"body","salida/else":"exit/else",
    "izquierda → nodo → derecha":"left → node → right","nodo → izquierda → derecha":"node → left → right","izquierda → derecha → nodo":"left → right → node",
    "El orden de visita cambia; la estructura original permanece inmutable.":"The order of visits changes, but the original structure does not.",
    "El AVL limita la altura mediante rotaciones; el ABB puede degenerarse con entradas ordenadas.":"An AVL tree limits height through rotations; a BST can degenerate with sorted input.",
    "Rojo-Negro limita la altura mediante reglas de color y rotaciones; el ABB puede degenerarse con entradas ordenadas.":"A red–black tree limits height through color rules and rotations; a BST can degenerate with sorted input.",
    "AVL usa balance de alturas más estricto; rojo-negro limita altura mediante reglas de color.":"An AVL tree has a stricter height balance; a red–black tree limits height through color rules.",
    "El ABB mantiene orden de búsqueda global; el heap solo garantiza prioridad parcial padre-hijos.":"A BST maintains global search order; a heap guarantees only partial priority between parents and children.",
    "El AVL mantiene orden de búsqueda y balance de alturas; el min-heap es completo y garantiza el mínimo en la raíz, sin orden de búsqueda global.":"An AVL tree maintains search order and height balance; a min-heap is complete and holds the minimum at the root without global search order.",
    "Rojo-Negro mantiene orden de búsqueda y balance mediante colores; el min-heap es completo y garantiza el mínimo en la raíz, sin orden de búsqueda global.":"A red–black tree maintains search order and balance through colors; a min-heap is complete and holds the minimum at the root without global search order.",
    "ABB, AVL y Rojo-Negro mantienen orden de búsqueda. ABB puede degenerarse; AVL y Rojo-Negro limitan la altura con distintas reglas de balance. El min-heap es completo y garantiza el mínimo en la raíz, sin orden de búsqueda global.":"BST, AVL and red–black trees maintain search order. A BST can degenerate; AVL and red–black trees limit height through different balancing rules. A min-heap is complete and keeps the minimum at the root without global search order.",
  };
  const followUpTrace = {
    "else/salida": "else/exit", "else/siguiente condición": "else/next condition", "salida/siguiente": "exit/next",
    "seguir con los hijos": "continue with the children", "retornar void": "return void",
    "Vida de reservas y publicaciones pendientes": "Allocation lifetimes and pending assignments",
    "Vida de reservas y referencias": "Allocation and reference lifetimes",
    "Estado intermedio de Extraer": "Intermediate extraction state",
    "R1 externo": "external R1", "M1 compartido": "shared M1",
    "Raíz local; el retorno no la asigna hasta completar la llamada.": "Local root; the return does not assign it until the call finishes.",
    "Ámbito propio; temp no se inicializa antes del retorno del mínimo. Identidades terminadas son históricas, no valores leídos.": "Separate scope; temp is not initialized before the minimum is returned. Ended identities are historical, not values read.",
    "Identidades y enlaces se conservan hasta su instrucción real. La proyección viva no afirma que el C escribió NULL ni certifica orden estricto durante la copia transitoria del sucesor.": "Identities and links are retained until the corresponding instruction runs. The live view does not imply that C wrote NULL or certify strict order while the successor is being copied.",
    "el retorno no escribe por si solo el enlace del padre": "the return alone does not write the parent link",
    "asignar raíz al completar abb_eliminar": "assign the root after abb_eliminar completes",
    "Parámetro por valor del llamador: la raíz global no cambia; compara el puntero retornado con NULL.": "Caller parameter passed by value: the global root does not change; compare the returned pointer with NULL.",
    "Consulta sin mutación: todas las reservas y enlaces iniciales siguen vivos. El TAD retorna un alias prestado o NULL; el wrapper expone un booleano.": "Read-only query: all initial allocations and links remain live. The ADT returns a borrowed alias or NULL; the wrapper exposes a Boolean.",
    "return avl_buscar(...) propaga el mismo alias prestado o NULL después del retorno del hijo; no reconecta enlaces": "return avl_buscar(...) propagates the same borrowed alias or NULL after the child returns; it does not reconnect links",
    "Retorno completado: ámbito terminado. Sus parámetros son el contexto de la instrucción, no variables vivas después del paso.": "Return complete: scope ended. Its parameters describe the instruction's context, not variables that remain live after the step.",
    "comparar el puntero retornado con NULL solo cuando termine la búsqueda": "compare the returned pointer with NULL only after the search finishes",
    "Local arbol del main: su referente puede terminar sin asignación; el valor indeterminado se representa con identidad guardada, nunca se lee. NULL se asigna solo en su propia instrucción.": "The local arbol in main can outlive its referent without being reassigned. A saved identity represents the indeterminate value; the pointer is never read. NULL is assigned only when its instruction runs.",
    "Invariante de vida: liberar hijos antes del padre y no usar reservas terminadas. La proyección de reservas vivas no afirma que el C haya escrito NULL en enlaces ni que el árbol parcial sea recorrible.": "Lifetime invariant: free children before their parent and do not use ended allocations. The live-allocation view does not imply that C wrote NULL to the links or that the partial tree can be traversed.",
    "retorno void de esta invocación; los parámetros de los padres conservan sus registros de identidad": "void return from this call; parent parameters retain their identity records",
    "Después de rbt_liberar(arbol), asignar arbol=NULL sin leer el valor indeterminado; no se retorna una raíz.": "After rbt_liberar(arbol), assign arbol=NULL without reading the indeterminate value; no root is returned.",
    "Entero escrito por *resultado; independiente del retorno bool.": "Integer written through *resultado; independent of the bool return value.",
    "Parámetro/local C real; los a/b de comparar son enteros por valor y los de intercambiar alias int *. Identidades de vidas simbólicas.": "Actual C parameter or local. a and b in comparar are integers passed by value; those in intercambiar are int * aliases. Lifetime identities are symbolic.",
    "Campos reales: cantidad cambia solo en su decremento; extraer no libera ni reduce capacidad.": "Actual fields: cantidad changes only when decremented; extraction does not free storage or reduce capacity.",
    "La vista lógica sigue cantidad, la memoria conserva la cola inicializada fuera de cantidad. El descenso y sus intercambios parciales aún no afirman el invariante final.": "The logical view follows cantidad; memory retains the initialized tail beyond cantidad. Sifting down and its intermediate swaps do not yet certify the final invariant.",
    "Retornar reanuda el llamador. Cada llamada repetida tiene otro ámbito; bool no es valor ni cantidad.": "Returning resumes the caller. Each repeated call has a separate scope; bool is neither the extracted value nor the count.",
  };
  // Compatibility projection for the existing route contract (which has no
  // message IDs yet). Recognize whole, known messages and keep all raw data.
  const rules = [
    [/^Parámetro por valor de la invocación (F\d+); los llamadores suspendidos conservan sus propios parámetros\.$/, id => `Parameter passed by value in call ${id}; suspended callers retain their own parameters.`],
    [/^Parámetro por valor; tras terminar su referente se muestra identidad histórica, sin leer el valor indeterminado\. Invocación (F\d+); los llamadores suspendidos conservan sus propios parámetros\.$/, id => `Parameter passed by value in call ${id}; after its referent ends, a historical identity is shown without reading the indeterminate value. Suspended callers retain their own parameters.`],
    [/^El dato (-?\d+) ya existe\.$/, v => `The value ${v} already exists.`],
    [/^El dato (-?\d+) no existe\.$/, v => `The value ${v} was not found.`],
    [/^El campo 'valor' es obligatorio\.$/i, () => "The Value field is required."],
    [/^El campo 'valor' debe ser un número entero\.$/i, () => "The Value field must be an integer."],
    [/^El campo 'valor' debe estar entre -2147483648 y 2147483647 \(int de C de 32 bits\)\.$/i, () => "Value must be between -2147483648 and 2147483647 (32-bit C int)."],
    [/^El historial alcanzó el límite de (\d+) operaciones\./, n => `The history reached its ${n}-operation limit. Reset the structure before continuing.`],
    [/^Se insertó (-?\d+) en el (ABB|AVL|Rojo-Negro|montículo binario)\.$/, (v,t) => `Inserted ${v} into the ${{ABB:"BST",AVL:"AVL tree","Rojo-Negro":"red–black tree","montículo binario":"binary heap"}[t]}.`],
    [/^Se eliminó (-?\d+) del (ABB|AVL|Rojo-Negro)\.$/, (v,t) => `Deleted ${v} from the ${{ABB:"BST",AVL:"AVL tree","Rojo-Negro":"red–black tree"}[t]}.`],
    [/^Búsqueda de (-?\d+): (encontrado|no encontrado)\.$/, (v,r) => `Search for ${v}: ${r==="encontrado"?"found":"not found"}.`],
    [/^(Mínimo actual|Máximo actual|Altura actual|Hojas actuales|La raíz actual es|Se extrajo la raíz)[: ]+(-?\d+)\.$/, (k,v) => `${{"Mínimo actual":"Current minimum","Máximo actual":"Current maximum","Altura actual":"Current height","Hojas actuales":"Leaf count","La raíz actual es":"Current root","Se extrajo la raíz":"Extracted root"}[k]}: ${v}.`],
    [/^(Recorrido inorden|Recorrido preorden|Recorrido postorden|Arreglo interno): (\[[-\d ,]*\])\.$/, (k,v) => `${{"Recorrido inorden":"In-order traversal","Recorrido preorden":"Pre-order traversal","Recorrido postorden":"Post-order traversal","Arreglo interno":"Internal array"}[k]}: ${v}.`],
    [/^Validación (ABB|AVL|Rojo-Negro): (correcta|inválida)\.$/, (s,r) => `${{ABB:"BST",AVL:"AVL","Rojo-Negro":"Red–black tree"}[s]} validation: ${r==="correcta"?"valid":"invalid"}.`],
    [/^(?:El )?[Ee]lemento (-?\d+) (?:ya existe|está duplicado)(?: en .+)?\.$/, v => `The value ${v} already exists.`],
    [/^(?:El )?[Ee]lemento (-?\d+) no (?:existe|se encontró|existe en .+)\.$/, v => `The value ${v} was not found.`],
    [/^Rotación AVL (LL|LR|RR|RL) seleccionada para el nodo (-?\d+)\.$/, (r,v) => `AVL ${r} rotation selected for node ${v}.`],
    [/^Rotación AVL (LL|LR|RR|RL) aplicada al nodo (-?\d+)\.$/, (r,v) => `AVL ${r} rotation applied to node ${v}.`],
  ];
  const source = value => {
    if (!isEnglish() || typeof value !== "string") return value;
    const tail = value.match(/ Validación: (OK|ERROR)\.$/);
    const msg = tail ? value.slice(0,tail.index) : value;
    const translated = Object.hasOwn(followUpTrace, msg) ? followUpTrace[msg] : Object.hasOwn(common, msg) ? common[msg] : rules.reduce((found,[pattern, format]) => {
      if (found !== null) return found;
      const match = msg.match(pattern);
      return match ? format(...match.slice(1)) : null;
    }, null);
    return (translated ?? msg) + (tail ? ` Validation: ${tail[1]}.` : "");
  };
  const result = (value, ok) => {
    if (!isEnglish() || !value) return value;
    const translated = source(value);
    if (translated !== value) return translated;
    return ok ? "Operation completed. See the result and the C console." : "The operation could not run. Check the selected operation and input.";
  };
  const concepts = {assignment:"Assignment",condition:"Condition",comparison:"Comparison",compare:"Compare", descend:"Descend", allocation:"Memory allocation",free:"Release memory",link:"Update links",return:"Return",rotation:"Rotation",recolor:"Recolor",swap:"Swap",height:"Height",invariant:"Invariant",wrapper:"Caller",pre_rebalance:"Before rebalancing",rebalance:"Rebalance",fixup:"Fix-up",search:"Search",entry:"Entry",execute:"Run instruction",initial:"Initial state",finish:"Finish", terminal:"Final state", completed:"Completed"};
  const phaseLabels = {
    Enter:"Enter call", Call:"Call", Return:"Return", Resume:"Resume", Condition:"Condition",
    Free:"Release memory", Assignment:"Assignment", Declaration:"Declaration", Link:"Update links",
    Caller:"Caller", Caller_Enter:"Enter caller", Caller_Exit:"Exit caller", Caller_Result:"Caller result",
    Caller_Resume:"Resume caller", Caller_Assign:"Assign in caller",
  };
  const phase = frame => isEnglish() ? concepts[frame?.case] || concepts[frame?.concept] || phaseLabels[frame?.phase?.label] || "C instruction" : frame?.phase?.label || frame?.concept || "—";
  const narration = (frame,level) => {
    if (!isEnglish()) return frame.narration?.[level] || frame.narration?.intermediate || "";
    const instruction = frame.source?.line_text?.trim();
    const active = frame.path?.active;
    const current = frame.call_stack?.at(-1);
    if (level === "basic") return instruction ? `Observe the instruction and its effect: ${instruction}` : "Observe the value, the links, and what the instruction changes.";
    if (level === "advanced") return current ? `Follow ${current.function} at call depth ${current.depth}; inspect values, caller, and invariant evidence for this frame.` : "Inspect the C variables, links, and invariant evidence for this frame.";
    return active == null ? `Follow the current step of ${operation(frame.operation)} and inspect its effect on the structure.` : `Follow ${operation(frame.operation)} at node ${active} and observe which links change.`;
  };
  window.HierarchicalLocale = {text, isEnglish, structure, description, operation, example, source, result, phase, narration};
})();
