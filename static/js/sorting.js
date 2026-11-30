"use strict";

const sEnglish = () => document.documentElement?.dataset?.vsLocale === "en";
const sTr = (es, en) => sEnglish() ? en : es;
const SORTING_MESSAGES_ES = new Map();
function sRawMessage(message) { return SORTING_MESSAGES_ES.get(message) || message; }

// Presentation metadata only. The raw trace and every C identifier stay unchanged.
const SORTING_ALGORITHM_LABELS = {
  intercambio: ["Intercambio directo", "Direct exchange sort"],
  seleccion: ["Selección directa", "Selection sort"],
  insercion: ["Inserción directa", "Insertion sort"],
  burbuja: ["Burbuja mejorada", "Optimized bubble sort"],
  shell: ["Shell sort", "Shell sort"], quicksort: ["Quick sort", "Quick sort"],
  mergesort: ["Merge sort", "Merge sort"], heapsort: ["Heap sort", "Heap sort"],
  counting_sort: ["Counting sort", "Counting sort"], binsort: ["Binsort", "Binsort"],
  radixsort: ["Radix sort", "Radix sort"]
};
function sAlgorithm(id, original = id) {
  return (sEnglish() ? SORTING_ALGORITHM_LABELS[id]?.[1] : null) || original;
}
function sHistoryTitle(entry) {
  return ({
    create_array: sTr("Crear arreglo", "Create array"),
    generate_random_array: sTr("Generar aleatorio", "Generate random array"),
    select_algorithm: sTr("Seleccionar algoritmo", "Choose algorithm"),
    run: sTr("Ejecutar", "Run")
  })[entry.operation] || entry.title;
}
const SORTING_MESSAGES = new Map(Object.entries({
  "Arreglo creado. Pulsa Ejecutar operación o Paso a paso.": "Array created. Select Run operation or Step by step.",
  "Arreglo generado. Pulsa Ejecutar operación o Paso a paso.": "Array generated. Select Run operation or Step by step.",
  "Algoritmo cambiado. Pulsa Ejecutar operación o Paso a paso.": "Algorithm changed. Select Run operation or Step by step.",
  "Modo rápido: se aplicó el resultado final.": "Fast mode: applied the final result.",
  "Prepara datos y pulsa Ejecutar operación o Paso a paso.": "Prepare your data and select Run operation or Step by step.",
  "Recorrido preparado; aún sin avanzar.": "Trace ready; not started yet.",
  "Recorrido finalizado.": "Trace complete.",
  "Recorrido en curso.": "Trace in progress.",
  "Prepara un arreglo y un algoritmo para comenzar.": "Set up an array and choose an algorithm to begin.",
  "No hay traza cargada.": "No trace loaded.",
  "Ejecuta una operación para generar la simulación.": "Run an operation to generate a simulation.",
  "Simulación pausada.": "Simulation paused.",
  "No se pudo confirmar la operación. Recarga la página para recuperar el estado antes de repetirla.": "Could not confirm the operation. Reload the page to recover the state before retrying.",
  "Recorrido preparado. El cálculo está listo; el gráfico avanzará cuando pulses Siguiente paso.": "Trace ready. Calculation is complete; the chart advances when you select Next step.",
  "Captura JPG preparada; revisa las descargas del navegador.": "JPG snapshot ready; check your browser downloads.",
  "No se pudo exportar la captura.": "Could not export the snapshot.",
  "No se pudo exportar Counting.": "Could not export the Counting sort trace.",
  "Preparando captura...": "Preparing snapshot...",
  "No se pudo crear contexto 2D.": "Could not create a 2D context.",
  "No se pudo cargar la imagen SVG intermedia.": "Could not load the intermediate SVG image.",
  "No se pudo rasterizar la visualización.": "Could not rasterize the visualization.",
  "No se pudo clonar el panel visual.": "Could not clone the visualization panel.",
  "Cada posición del arreglo debe contener un entero.": "Each array entry must be an integer.",
  "Debes ingresar al menos un número en el arreglo.": "Enter at least one number in the array.",
  "El arreglo no puede estar vacío.": "The array cannot be empty.",
  "Cada valor debe pertenecer al rango de int C (-2147483648 a 2147483647).": "Each value must be within the C int range (-2147483648 to 2147483647).",
  "El tamaño del arreglo debe ser mayor a 0.": "The array size must be greater than 0.",
  "El valor mínimo no puede ser mayor al máximo.": "The minimum cannot be higher than the maximum.",
  "El algoritmo seleccionado no existe en el TAD.": "That algorithm is not available in this ADT.",
  "El modo debe ser 'fast' o 'step_by_step'.": "Mode must be 'fast' or 'step_by_step'.",
  "Debes crear primero un arreglo para ordenar.": "Create an array before sorting.",
  "Counting está ocupado; vuelve a intentar la ejecución.": "Counting sort is busy; try running it again.",
  "Ordenamiento ejecutado correctamente.": "Sorting completed successfully.",
  "Operación ejecutada correctamente.": "Operation completed successfully.",
  "Ordenamiento finalizado.": "Sorting complete.",
  "Estado de ordenamiento reiniciado.": "Sorting state reset.",
  "Estado de ordenamiento reiniciado correctamente.": "Sorting state reset successfully.",
  "Ocurrió un error inesperado durante la simulación de ordenamiento.": "An unexpected error occurred during the sorting simulation.",
  "El cuerpo enviado debe ser un objeto JSON válido.": "The request body must be a valid JSON object.",
  "El algoritmo debe identificarse mediante texto.": "Specify the algorithm as text.",
  "Traza no disponible para esta sesión.": "The trace is not available for this session.",
  "La página de Counting no está disponible.": "The Counting sort trace page is unavailable.",
  "La traza supera el presupuesto de almacenamiento local.": "The trace exceeds the local storage limit.",
  "La traza expiró. La navegación no vuelve a ejecutar el algoritmo.": "The trace has expired. Navigation does not rerun the algorithm.",
  "Traza no disponible; la navegación no reejecuta Counting.": "The trace is unavailable. Navigation does not rerun Counting sort.",
  "La traza guardada corresponde a otro algoritmo.": "The saved trace belongs to another algorithm.",
  "No hay traza guardada del algoritmo; ejecute Run antes de navegar.": "There is no saved trace for this algorithm. Run it before navigating.",
  "El índice está fuera de la traza.": "The index is outside the trace.",
  "El límite de página debe ser 1..128.": "The page limit must be between 1 and 128.",
  "La ocurrencia debe ser positiva.": "The occurrence must be positive.",
  "Dirección no válida.": "Invalid step direction.",
  "La operación solicitada no está soportada por el módulo de ordenamiento.": "The sorting module does not support the requested operation.",
  "Código C completo requerido para ordenar; no se ejecutó el algoritmo.": "Sorting requires the complete C source. The algorithm did not run.",
  "Código C con directivas de preprocesamiento fuera del subconjunto soportado; no se ejecutó el algoritmo.": "The C source uses unsupported preprocessor directives. The algorithm did not run.",
  "Código C canónico no disponible; no se ejecutó el algoritmo.": "The canonical C source is unavailable. The algorithm did not run.",
  "Código C incompleto o no compatible con el algoritmo y sus auxiliares; no se ejecutó el algoritmo.": "The C source is incomplete or incompatible with the algorithm and its helper functions. The algorithm did not run.",
  "Fallo simulado de calloc para QA; no agotamiento real de memoria.": "Simulated calloc failure for testing; memory was not actually exhausted.",
  "Fallo simulado de malloc para QA; no agotamiento real de memoria.": "Simulated malloc failure for testing; memory was not actually exhausted.",
  "Fallo de reserva del modelo Python; ruta C equivalente, no ejecución del allocator C.": "Allocation failed in the Python model. The equivalent C path is shown; the C allocator did not run.",
  "Fallo de reserva del modelo Python; ruta C equivalente, no allocator C real.": "Allocation failed in the Python model. The equivalent C path is shown; the C allocator did not run.",
  "Rango rechazado por el contrato C; llamada modelada no aceptada.": "The C contract rejects this range. The modeled call was not accepted.",
  "Entrada rechazada por el contrato C.": "The C contract rejects this input.",
  "No se pudo reservar memoria para el conteo.": "Could not allocate memory for the frequency array.",
  "No se pudo reservar memoria para Radix.": "Could not allocate memory for Radix sort."
}));
for (const [es, en] of SORTING_MESSAGES) SORTING_MESSAGES_ES.set(en, es);
function sServerMessage(message) {
  if (!sEnglish() || typeof message !== "string") return message;
  const direct = SORTING_MESSAGES.get(message);
  if (direct) return direct;
  for (const [pattern, format] of [
    [/^Arreglo creado con (\d+) elementos\.$/, (_, n) => `Array created with ${n} entries.`],
    [/^Arreglo aleatorio generado con (\d+) elementos\.$/, (_, n) => `Random array generated with ${n} entries.`],
    [/^El arreglo no puede superar (\d+) elementos\.$/, (_, n) => `The array cannot contain more than ${n} entries.`],
    [/^El tamaño máximo permitido es (\d+)\.$/, (_, n) => `The maximum allowed size is ${n}.`],
    [/^Algoritmo seleccionado: (\w+)\.$/, (_, id) => `Algorithm selected: ${sAlgorithm(id)}.`],
    [/^Ordenamiento ejecutado con (\w+)\.$/, (_, id) => `Sorted with ${sAlgorithm(id)}.`],
    [/^El rango de conteo \((\d+)\) supera el máximo permitido \((\d+)\)\.$/, (_, range, max) => `The counting range (${range}) exceeds the allowed maximum (${max}).`],
    [/^Paso (\d+\/\d+)\.$/, (_, count) => `Step ${count}.`]
  ]) {
    const match = message.match(pattern);
    if (match) return format(...match);
  }
  return message;
}
function sTheory(value) {
  if (!sEnglish()) return value;
  return ({
    "depende de gaps": "depends on the gap sequence",
    "O(log n) promedio; O(n) peor": "O(log n) average; O(n) worst",
    "O(log n), pila de heapify recursivo": "O(log n), recursive heapify stack"
  })[value] || value;
}
function sPhaseLabel(frame) {
  if (!frame) return "";
  return sEnglish() ? sConceptLabel(frame.concept) : frame.phase?.label;
}
function sConditionConsequence(condition) {
  if (!condition) return "";
  if (!sEnglish()) return condition.consequence || "";
  if (typeof condition.result !== "boolean") return "";
  return condition.result ? "Execution follows the true branch." : "Execution follows the false branch.";
}
function sContinuation(call) {
  if (!sEnglish() || !call.continuation) return call.continuation || "";
  const detail = ({
    "evaluar guarda del wrapper": "Evaluate the main function’s guard.",
    "evaluar estado y guarda de exp en wrapper": "Evaluate the status and the exp guard in the main function.",
    "retornar al caller conservando sus locales": "Return to the caller, preserving its local variables."
  })[call.continuation];
  if (detail) return detail;
  const activation = /retornar a activación (\d+)/.exec(call.continuation);
  if (activation) return `Return to activation ${activation[1]}.`;
  const target = /(?:continuar|reanudar|retornar) (?:en|a) ([A-Za-z_][A-Za-z_0-9]*(?:\[\d+\])?)/i.exec(call.continuation);
  return target ? `Resume in ${target[1]}.` : /retorn|regres/i.test(call.continuation) ? "Return to the calling function." : "Resume after the current function returns.";
}
const SORTING_MEMORY_TEXT_EN = new Map([
  ["arreglo del caller", "caller array"],
  ["auxiliar del wrapper", "wrapper function’s auxiliary array"],
  ["auxiliar reservado", "allocated auxiliary array"],
  ["memoria liberada; sin lectura", "memory freed; do not read"],
  ["misma reserva del wrapper", "same allocation as in the wrapper function"],
  ["reserva del wrapper", "wrapper function’s allocation"],
  ["reserva int[n]", "int[n] allocation"],
  ["reserva conteo", "frequency array allocation"],
  ["reserva calloc int[rango]", "int[rango] allocation by calloc"]
]);
function sMemoryText(value) {
  return sEnglish() ? SORTING_MEMORY_TEXT_EN.get(value) ?? value : value;
}
function sCallParameters(parameters) {
  const raw = parameters || {};
  return JSON.stringify(sEnglish() ? Object.fromEntries(Object.entries(raw).map(([name, value]) => [name, sMemoryText(value)])) : raw);
}

const SORTING_INVARIANTS_EN = {
  intercambio: "Confirmed entries in the prefix are in their final positions.",
  seleccion: "Only the prefix from completed passes is final; indice_menor records the index set by C.",
  insercion: "The prefix from completed passes is sorted. A later insertion may shift its values; all array cells still contain real values.",
  burbuja: "The suffix from completed passes is final. The swap flag only changes at its C assignments.",
  shell: "Each insertion works in a group at the current gap. Later gaps may move those values again. The array shows its actual values.",
  quicksort: "Each recursive call has its own parameters and int locals. The pivot is the saved value, not a later cell value. Only the final return confirms every value.",
  mergesort: "Each recursive call has its own parameters and locals. Auxiliary memory exists only between malloc and free; only written cells hold defined values.",
  radixsort: "Only initialized cells in live allocations are read. The caller array is reconstructed at the end."
};
function sInvariant(frame, algorithm = "") {
  const original = frame?.invariant?.text;
  if (!sEnglish() || !original) return original;
  const name = (frame.source?.function || "").replace(/^ordenar_/, "");
  const id = algorithm || name, token = frame.source?.line_token;
  if (id === "heapsort") {
    const observed = frame.invariant.holds ? "holds" : "does not hold";
    const pending = token === "swap_assign_a" ? " The temporary duplicate is expected: temporal retains the pending value for *b=temporal." : "";
    return `Max-heap property in the active prefix: ${observed}. Partial construction does not certify the entire heap. The shown suffix includes only completed extractions.${pending}`;
  }
  const counts = /Frecuencias escritas (\d+); consumidas (\d+); valores reconstruidos (\d+)\./.exec(original);
  if (counts) {
    const pending = original.includes("--conteo[i]") ? " The write is complete; --conteo[i] has not happened yet." : "";
    const allocation = original.includes("calloc viva") ? " The calloc allocation is active and was zero-initialized." :
      original.includes("liberada") ? " The array has been freed and cannot be read." : " There is no active allocation.";
    return `Frequencies written: ${counts[1]}; consumed: ${counts[2]}; values reconstructed: ${counts[3]}.${pending}${allocation}`;
  }
  if (id === "shell" && token === "gap_body_exit") {
    return "Every group at the completed gap is sorted. A smaller gap may still move its entries.";
  }
  const value = SORTING_INVARIANTS_EN[id] || SORTING_INVARIANTS_EN[name];
  if (!value) return "Read the active range and C state to check this step’s invariant.";
  const mergedRange = /El segmento (\[[\d.]+\]) acaba de fusionarse/.exec(original);
  if (mergedRange) return `${value} Segment ${mergedRange[1]} has just been merged and copied; that does not certify the whole array.`;
  if (id === "mergesort" && token === "copy_write") return value + " This copy changes one array cell; the other cells stay unchanged.";
  if (id === "mergesort" && token === "aux_free") return value + " Freed memory cannot be read or shown as an active allocation.";
  if (id === "seleccion" && /El candidato cambia/.test(original)) return value + " The candidate changes when the assignment after a true comparison executes.";
  const temporary = /duplicaci[oó]n provisional|duplicados provisionales|Temporal conserva/i.test(original);
  if (!temporary) return value;
  if (id === "insercion") return value + " The local clave still stores the key while an array value is temporarily duplicated.";
  if (id === "quicksort") return value + " temporal holds the pending value; a and b may point to the same integer.";
  return value + " During the temporary duplication, temporal keeps the value pending the write.";
}
const SORTING_VARIABLE_MEANINGS_EN = {
  arreglo: "Input array.", n: "Number of entries.", temporal: "Temporary value.", clave: "Key being inserted.",
  intervalo: "Current gap.", indice_menor: "Index of the current minimum.", hubo_intercambio: "Whether a swap occurred in the pass.",
  pivote: "Pivot value.", minimo: "Minimum value.", maximo: "Maximum value.", rango: "Number of values in the range.",
  indice: "Index in the frequency array.", conteo: "Frequency array.", exp: "Current digit place value.",
  raiz: "Root index.", izquierdo: "Left child index.", derecho: "Right child index."
};
function sVariableMeaning(variable) {
  if (!sEnglish() || !variable.meaning) return variable.meaning || "";
  return SORTING_VARIABLE_MEANINGS_EN[variable.name] || (variable.name.match(/^[ijk]$/) ? "Loop or working index." : "Variable in the current C scope.");
}

function sById(id) {
  return document.getElementById(id);
}

function sEscape(value) {
  return String(value)
    .replaceAll("&", "&amp;")
    .replaceAll("<", "&lt;")
    .replaceAll(">", "&gt;")
    .replaceAll('"', "&quot;")
    .replaceAll("'", "&#39;");
}

function sNormalizeDidacticText(text) {
  return String(text || "").replace(/\s+/g, " ").trim();
}

// Translate presentation only: source tokens and the C execution contract stay intact.
function sConceptLabel(concept) {
  return ({call: sTr("Entrar en una función", "Enter a function"), return: sTr("Volver de una función", "Return from a function"), condition: sTr("Comprobar una condición", "Check a condition"), comparison: sTr("Comparar valores", "Compare values"), assignment: sTr("Actualizar un valor", "Update a value"), branch: sTr("Elegir un camino", "Choose a branch"), phase: sTr("Paso del recorrido", "Trace step")})[concept] || sTr("Paso del recorrido", "Trace step");
}

const SORTING_TOKEN_EN = {
  sort_declare_indices: "Declare the indices for the outer and inner loops.",
  sort_declare_flag: "Declare the flag that will record whether a swap occurs.",
  outer_init: "Initialize the outer pass counter.",
  inner_init: "Initialize the inner loop for this pass.",
  outer_complete: "Finish this pass and mark the positions confirmed by it.",
  swap_decision: "Check whether the minimum is already at the start of the unsorted segment.",
  swap_call: "Call intercambiar to swap the indicated array entries.",
  min_init: "Initialize the minimum candidate before scanning more entries.",
  min_set: "Save the index of the new minimum.",
  key_take: "Save the next value as the key to be inserted.",
  j_init: "Set j to the start of the scan for this pass.",
  shift: "Move the larger value toward the end to make room for the key.",
  key_write: "Write clave at its chosen position.",
  flag_reset: "Reset the swap flag for this pass.",
  flag_set: "Record that this pass made a swap.",
  stop_test: "Check whether a pass without swaps can end the sort early.",
  early_break: "Leave the outer loop early because the pass did not need a swap.",
  gap_init: "Initialize the gap between entries compared by Shell sort.",
  temp_take: "Save the current entry in temporal before moving other entries.",
  temp_write: "Write temporal into its position in the current gap group.",
  j_subtract: "Move j back by the current gap.",
  gap_divide: "Reduce the gap by integer division.",
  rec_init: "Initialize the indices and pivot for this partition.",
  cross_test: "Check whether the two scanning indices have crossed.",
  left_call: "Recursively sort the left partition.",
  right_call: "Recursively sort the right partition.",
  aux_reserve: "Allocate the auxiliary array used by merge sort.",
  count_init: "Use calloc to allocate and zero-initialize the frequency array.",
  split: "Choose the midpoint to split the active segment.",
  rec_left_call: "Recursively sort the left half.",
  rec_right_call: "Recursively sort the right half.",
  merge_call: "Merge the two sorted halves into a single sorted segment.",
  merge_init: "Initialize the merge indices for both halves and the auxiliary destination.",
  aux_left_write: "Write the selected entry from the left half into auxiliary storage.",
  aux_right_write: "Write the selected entry from the right half into auxiliary storage.",
  left_tail_write: "Write the next remaining entry from the left half.",
  right_tail_write: "Write the next remaining entry from the right half.",
  copy_write: "Copy one entry from the auxiliary array into its position in the original array.",
  aux_free: "Free the auxiliary array; it must not be read afterward.",
  heap_init: "Calculate the child positions and use the root as the first largest candidate.",
  largest_left: "Record the left child as the largest candidate so far.",
  largest_right: "Record the right child as the largest candidate so far.",
  heap_swap_call: "Swap the root with the larger child to restore the heap property here.",
  heap_rec_call: "Continue restoring the heap property in the affected subtree.",
  minmax_status: "Read the status returned by the minimum/maximum helper.",
  array_write: "Write the current reconstructed value to the output; the count is not decremented until its own C instruction.",
  count_write: "Decrement the remaining frequency after writing the value.",
  count_free: "Free the frequency array.",
  binsort_delegate: "Call the Counting sort implementation to process the buckets.",
  negative_allocate: "Request storage for the magnitudes of negative values.",
  positive_allocate: "Request storage for the nonnegative values.",
  digit_allocate: "Allocate output storage for the current digit pass.",
  digit_output_write: "Write the value to the output position determined by its digit.",
  digit_frequency_decrement: "Move that digit’s output position back after the write.",
  digit_free: "Free the temporary output buffer for the digit pass.",
  negative_caller_write: "Write the negative value back into the original array.",
  positive_caller_write: "Write the nonnegative value back into the original array.",
  negative_free: "Free the buffer for negative values.",
  positive_free: "Free the buffer for nonnegative values."
};

function sLoopKind(kind) {
  if (!sEnglish()) return kind;
  const suffix = " (caller suspendido)";
  const original = String(kind || "");
  const base = original.endsWith(suffix) ? original.slice(0, -suffix.length) : original;
  const label = ({
    "for interno": "inner for loop", "for externo": "outer for loop", "while interno": "inner while loop",
    "for intervalo": "gap for loop", "while partición": "partition while loop",
    "for construcción": "heap construction loop", "for extracción": "heap extraction loop",
    "for minimo/maximo": "minimum/maximum scan", "while frecuencia": "frequency while loop",
    "for conteo": "counting for loop", "for reconstrucción": "reconstruction loop",
    "while mezcla": "merge while loop", "for copia": "copy loop",
    "while remanente izquierdo": "while loop for remaining left entries",
    "while remanente derecho": "while loop for remaining right entries",
    split: "sign-split loop", negative_scan: "negative group scan", positive_scan: "nonnegative group scan",
    digit_fill: "digit frequency loop", digit_frequency: "digit frequency loop", digit_prefix: "digit prefix loop",
    digit_reverse: "reverse placement loop", digit_copy: "digit output copy loop",
    negative_join: "negative group join", positive_join: "nonnegative group join",
    caller_index: "original array write index", negative_max_exp: "negative group digit place",
    positive_max_exp: "nonnegative group digit place", sign: "current value’s sign",
    "while i": "i scan loop", "while j": "j scan loop"
  })[base] || base;
  return label + (base === original ? "" : " (caller suspended)");
}

function sStudentNarration(frame) {
  if (!frame) return sTr("Aún no has recorrido instrucciones. Pulsa Siguiente paso.", "No instructions have run yet. Select Next step.");
  const token = frame.source?.line_token || frame.phase?.id || "";
  const goal = String(frame.phase?.goal || "");
  const rawLabel = token.replaceAll("_", " ");
  let text = String(frame.narration?.intermediate || goal);
  if (sEnglish() || goal.toLowerCase() === rawLabel.toLowerCase() || text === rawLabel || text.startsWith(rawLabel + " ") || text.startsWith(rawLabel + ":")) {
    const explanations = {
      initial: sTr("Este es el estado anterior a la llamada. El arreglo todavía no cambia.", "This is the state before the call. The array has not changed yet."),
      valid_ptr: sTr("Comprueba que el arreglo exista.", "Check that the array exists."), valid_n: sTr("Comprueba que el arreglo tenga elementos.", "Check that the array contains elements."),
      swap_a_null: sTr("Comprueba si falta la primera posición del intercambio.", "Check whether the first swap position is absent."),
      swap_b_null: sTr("Comprueba si falta la segunda posición del intercambio.", "Check whether the second swap position is absent."),
      swap_guard: sTr("Comprueba que existan las dos posiciones antes de intercambiar.", "Check that both positions exist before swapping."),
      swap_temp: sTr("Guarda el primer valor en una variable temporal para no perderlo.", "Save the first value in a temporary variable so it is not lost."),
      swap_assign_a: sTr("Copia el segundo valor en la primera posición.", "Copy the second value into the first position."),
      swap_assign_b: sTr("Copia el valor temporal en la segunda posición y completa el intercambio.", "Copy the temporary value into the second position to complete the swap."),
      valid_call: sTr("Llama a la función que valida la entrada antes de ordenar.", "Call the function that validates the input before sorting."),
      build_call: sTr("Prepara el montículo: cada padre debe ser mayor o igual que sus hijos.", "Build the heap: each parent must be at least as large as its children."),
      extract_swap_call: sTr("Intercambia el máximo de la raíz con el extremo de la zona pendiente.", "Swap the root maximum with the end of the unsorted region."),
      extract_heap_call: sTr("Reorganiza la zona pendiente para recuperar la propiedad del montículo.", "Restore the heap property in the unsorted region."),
      minmax_call: sTr("Busca los valores mínimo y máximo para conocer el rango que debe contar.", "Find the minimum and maximum values to determine the counting range."),
      min_assign: sTr("Actualiza el menor valor encontrado.", "Update the lowest value found."),
      range_compute: sTr("Calcula cuántos valores distintos caben entre el mínimo y el máximo, incluidos ambos.", "Calculate how many distinct integer values fit between the minimum and maximum, inclusive."),
      count_fill: sTr("Suma una aparición del valor actual en la tabla de frecuencias.", "Add one occurrence of the current value to the frequency table."),
      valid_return: sTr("Devuelve el resultado de validar el arreglo a la función que lo llamó.", "Return the array validation result to the calling function."),
      positive_null: sTr("Comprueba si falló la reserva de memoria para los valores no negativos.", "Check whether allocating memory for the nonnegative values failed."),
      negative_null: sTr("Comprueba si falló la reserva de memoria para las magnitudes negativas.", "Check whether allocating memory for the magnitudes of negative values failed."),
      sort_guard: sTr("Comprueba si se cumplen las condiciones para ordenar.", "Check whether the conditions for sorting are met."),
      radix_invalid_guard: sTr("Comprueba si la entrada debe rechazarse.", "Check whether the input must be rejected."),
      split_reserve_guard: sTr("Comprueba si falta alguna reserva necesaria para separar los signos.", "Check whether an allocation needed to split values by sign is missing."),
      sign_test: sTr("Comprueba si el valor actual es negativo para elegir su grupo.", "Check whether the current value is negative to choose its group."),
      split_init: sTr("Sitúa el índice al comienzo para separar los valores por signo.", "Move the index to the start to split the values by sign."),
      negative_write: sTr("Guarda la magnitud del valor negativo en su grupo auxiliar.", "Save the magnitude of the negative value in its auxiliary group."),
      positive_write: sTr("Guarda el valor no negativo en su grupo auxiliar.", "Save the nonnegative value in its auxiliary group."),
      digit_frequency_write: sTr("Incrementa la frecuencia del dígito actual.", "Increment the frequency of the current digit."),
      digit_prefix_write: sTr("Acumula frecuencias para calcular las posiciones de salida.", "Accumulate frequencies to calculate the output positions."),
      digit_value_read: sTr("Copia el valor que se colocará según su dígito.", "Copy the value to place according to its digit."),
      digit_select: sTr("Calcula el dígito que se está ordenando.", "Calculate the digit being sorted."),
      digit_work_copy: sTr("Copia el valor ordenado por este dígito al grupo de trabajo.", "Copy the value sorted by this digit to the working group."),
      caller_index_init: sTr("Sitúa el índice de escritura al comienzo del arreglo original.", "Set the write index to the start of the original array."),
      negative_magnitude_read: sTr("Lee una magnitud negativa desde el final del grupo para recomponer el orden.", "Read the magnitude of a negative value from the end of the group to reconstruct the order.")
    };
    text = (sEnglish() ? SORTING_TOKEN_EN[token] : null) || explanations[token];
    if (!text && (token.endsWith("_declare") || token === "declare")) text = sTr("Declara una variable de trabajo; todavía no le asigna un valor.", "Declare a working variable without assigning it a value yet.");
    if (!text && token.endsWith("_resume")) text = sTr("Continúa la función después de completar la llamada auxiliar.", "Resume the function after the helper call finishes.");
    if (!text && token.endsWith("_entry")) text = sTr("Entra en una función. Sus parámetros estarán disponibles en el detalle C.", "Enter a function. Its parameters are available in the C details.");
    if (!text && token.endsWith("_return")) text = sTr("La función devuelve el control a quien la llamó.", "The function returns control to its caller.");
    if (!text && frame.condition) text = sTr("Evalúa la condición para decidir cómo continúa el recorrido. Evaluar no intercambia valores.", "Evaluate the condition to choose the next branch. Evaluating does not swap values.");
    if (!text && token.endsWith("_init")) text = sTr("Inicializa los valores de trabajo para comenzar esta parte del recorrido.", "Initialize the working values to start this part of the trace.");
    if (!text && /_(increment|decrement)$/.test(token)) text = sTr("Avanza el índice del recorrido; este cambio no ordena por sí solo el arreglo.", "Advance the loop index. This alone does not sort the array.");
    if (!text && token.endsWith("_max_assign")) text = sTr("Actualiza el máximo encontrado en el grupo.", "Update the maximum found in the group.");
    if (!text && token.endsWith("_digit_call")) text = sTr("Llama a la función auxiliar que ordena el grupo por el dígito actual.", "Call the helper function that sorts the group by the current digit.");
    if (!text && token.endsWith("_exp_multiply")) text = sTr("Pasa al siguiente dígito multiplicando por diez su posición.", "Move to the next digit by multiplying its place value by ten.");
    if (!text && /_(break|block_exit)$/.test(token)) text = sTr("Termina esta parte del recorrido y continúa con la siguiente.", "Finish this part of the trace and continue to the next.");
    if (!text && sEnglish()) text = ({comparison: "Compare these values without changing the array.", call: "Enter the function and save the point where execution will resume.", return: "Return control to the calling function.", branch: "Follow the selected branch.", phase: "Begin the next phase of the algorithm."})[frame.concept];
    if (!text) text = sTr("Actualiza el estado de trabajo de esta instrucción. Consulta sus valores en el detalle C.", "Update the working state for this instruction. See the C details for its values.");
  }
  if (sEnglish()) return text;
  return text.replace(/Valores del modelo tras esta transición\./g, "")
    .replace(/Los valores corresponden a esta transición, sin anticipar la siguiente\./g, "")
    .replace(/\bframes?\b/gi, "paso")
    .replace(/\b(?:(al|del|el|un)\s+)?(caller|wrapper|helper)\b(?: (recursivo)\b)?(?: (suspendido)\b)?/gi, (match, article, role, recursive, suspended) => {
      const prefix = ({al: "a la ", del: "de la ", el: "la ", un: "una "})[(article || "").toLowerCase()] || "";
      const label = ({caller: "función que llamó", wrapper: "función principal", helper: "función auxiliar"})[role.toLowerCase()];
      const translated = prefix + label + (recursive ? " recursiva" : "") + (suspended ? " suspendida" : "");
      return /^[A-Z]/.test(match) ? translated[0].toUpperCase() + translated.slice(1) : translated;
    })
    .replace(/\bscope\b/gi, "ámbito de la variable").trim();
}

function sPushUniqueConsoleLine(lines, line) {
  const normalized = sNormalizeDidacticText(line);
  if (!normalized) {
    return;
  }
  if (lines.length && sNormalizeDidacticText(lines[lines.length - 1]) === normalized) {
    return;
  }
  lines.push(line);
}

function sBuildHistoryEntrySignature(entry) {
  if (!entry || typeof entry !== "object") {
    return "";
  }
  const title = sNormalizeDidacticText(entry.title);
  const message = sNormalizeDidacticText(entry.message);
  return `${title}|${message}`;
}

function sPushUniqueHistoryEntry(history, entry) {
  if (!Array.isArray(history) || !entry) {
    return false;
  }
  const last = history.length ? history[history.length - 1] : null;
  history.push(entry);
  return true;
}

function renderSortingVisualState(state, container) {
  if (!container || !state) {
    return;
  }
  const items = Array.isArray(state.items) ? state.items : [];
  container.setAttribute("role", "img");
  container.setAttribute("aria-label", `${sTr("Arreglo del algoritmo", "Array for algorithm")} ${state.algorithm ? sAlgorithm(state.algorithm) : sTr("sin seleccionar", "not selected")}: ${items.join(", ") || sTr("vacío", "empty")}`);
  const strategyContainer = sById("sorting-strategy-view");
  if (!items.length) {
    container.innerHTML = `<p class="muted">${sTr("Arreglo vacío. Crea o genera datos para iniciar.", "The array is empty. Enter or generate data to begin.")}</p>`;
    renderSortingStrategy(state, strategyContainer);
    return;
  }
  const comparing = new Set((state.comparing_indices || []).map((x) => Number(x)));
  const swapping = new Set((state.swapping_indices || []).map((x) => Number(x)));
  const sorted = new Set((state.sorted_indices || []).map((x) => Number(x)));
  const activeRange = Array.isArray(state.active_range) ? state.active_range : null;
  const pivot = Number.isInteger(state.pivot_index) ? Number(state.pivot_index) : null;
  const maxAbs = Math.max(...items.map((value) => Math.abs(Number(value) || 0)), 1);

  const bars = items
    .map((value, index) => {
      const numeric = Number(value) || 0;
      const width = numeric === 0 ? 0 : Math.max(5, Math.round((Math.abs(numeric) / maxAbs) * 48));
      const classes = ["sorting-item"];
      if (comparing.has(index)) classes.push("is-comparing");
      if (swapping.has(index)) classes.push("is-swapping");
      if (sorted.has(index)) classes.push("is-sorted");
      if (pivot === index) classes.push("is-pivot");
      if (activeRange && (index < activeRange[0] || index > activeRange[1])) classes.push("is-out-range");
      const symbols = [comparing.has(index) ? "C" : "", swapping.has(index) ? "I" : "", pivot === index ? "P" : "", sorted.has(index) ? "✓" : ""].filter(Boolean);
      const sideClass = numeric < 0 ? "is-negative" : numeric > 0 ? "is-positive" : "is-zero";
      return `
        <div class="${classes.join(" ")}" aria-label="${sTr("Índice", "Index")} ${index}, ${sTr("valor", "value")} ${sEscape(value)}${symbols.length ? `, ${sTr("estado", "state")} ${symbols.join(" ")}` : ""}">
          <div class="sorting-item-label">[${index}] ${sEscape(value)}</div><div class="sorting-state-symbols" aria-hidden="true">${symbols.map((symbol) => `<span class="sorting-state-symbol">${symbol}</span>`).join("")}</div>
          <div class="sorting-zero-track"><span class="sorting-zero-axis" aria-hidden="true"></span><div class="sorting-item-bar ${sideClass}" style="width:${width}%"></div></div>
        </div>
      `;
    })
    .join("");

  const aux = Array.isArray(state.auxiliary_array)
    ? `
      <div class="sorting-aux">
        <h5>${sTr("Arreglo auxiliar", "Auxiliary array")}</h5>
        <div class="sorting-aux-items">${state.auxiliary_array.map((value) => `<span>${sEscape(state.algorithm === "mergesort" && value === null ? sTr("sin inicializar", "uninitialized") : value)}</span>`).join("")}</div>
      </div>
    `
    : "";

  const temporaries = state.temporaries && typeof state.temporaries === "object"
    ? Object.entries(state.temporaries)
    : [];
  const temporariesHtml = temporaries.length
    ? `<div class="sorting-aux didactic-technical"><h5>${sTr("Variables temporales", "Temporary variables")}</h5><div class="sorting-aux-items">${temporaries.map(([name, value]) => `<span>${sEscape(name)} = ${sEscape(sMemoryText(value))}</span>`).join("")}</div></div>`
    : "";

  const metrics = state.metrics || {};
  const metricsHtml = `
    <div class="sorting-metrics">
      <span>${sTr("Comparaciones", "Comparisons")}: <strong>${metrics.comparisons || 0}</strong></span>
      <span>${sTr("Intercambios", "Swaps")}: <strong>${metrics.swaps || 0}</strong></span>
      <span>${sTr("Movimientos", "Moves")}: <strong>${metrics.moves || 0}</strong></span>
      <span>${sTr("Pasos", "Steps")}: <strong>${metrics.steps || 0}</strong></span>
    </div>
  `;

  container.innerHTML = `<div class="sorting-items">${bars}</div>${temporariesHtml}${aux}${metricsHtml}`;
  renderSortingStrategy(state, strategyContainer);
}

function renderSortingStrategy(state, container) {
  if (!container || !state) return;
  const algorithm = String(state.algorithm || "");
  const token = String(state.trace_token || "");
  const items = Array.isArray(state.items) ? state.items.map(Number) : [];
  const comparing = Array.isArray(state.comparing_indices) ? state.comparing_indices.map(Number) : [];
  const range = Array.isArray(state.active_range) ? state.active_range.map(Number) : null;
  const auxiliary = Array.isArray(state.auxiliary_array) ? (algorithm === "mergesort" ? state.auxiliary_array : state.auxiliary_array.map(Number)) : [];
  const cells = (values, className = "") => `<div class="sorting-strategy-cells ${className}">${values.map((value, index) => `<span><small>${index}</small>${sEscape(value)}</span>`).join("")}</div>`;
  let html = "";

  if (algorithm === "seleccion") {
    const candidate = state.selection_context ? state.selection_context.indice_menor : (comparing.length ? comparing[comparing.length - 1] : null);
    html += `<div class="sorting-cue-row"><strong>${sTr("Inicio ya ordenado", "Sorted prefix")}:</strong> ${state.sorted_indices?.length ? `[0..${state.sorted_indices[state.sorted_indices.length - 1]}]` : "—"}<strong>${sTr("Mínimo provisional", "Current minimum")}:</strong> ${candidate === null ? "—" : `[${candidate}] = ${sEscape(items[candidate])}`}</div>`;
  } else if (algorithm === "insercion") {
    const insertion = state.insertion_context || {};
    const key = insertion.clave;
    const index = insertion.j;
    html += `<div class="sorting-cue-row"><strong>${sTr("Clave", "Key")}:</strong> ${Number.isInteger(key) ? sEscape(key) : "—"}<strong>${sTr("Índice j", "Index j")}:</strong> ${Number.isInteger(index) ? `[${index}]` : "—"}</div>`;
  } else if (algorithm === "burbuja") {
    const bubble = state.bubble_context || {};
    const neighbors = Array.isArray(bubble.neighbors) ? bubble.neighbors : [];
    html += `<div class="sorting-cue-row"><strong>${sTr("Pasada", "Pass")}:</strong> ${Number.isInteger(bubble.pasada) ? bubble.pasada : "—"}<strong>j:</strong> ${Number.isInteger(bubble.j) ? bubble.j : "—"}<strong>${sTr("¿Hubo intercambio? (hubo_intercambio)", "Was there a swap? (hubo_intercambio)")}:</strong> ${Number.isInteger(bubble.hubo_intercambio) ? bubble.hubo_intercambio : bubble.flag_declared ? sTr("sin inicializar", "uninitialized") : "—"}<strong>${sTr("Vecinos", "Neighbors")}:</strong> ${neighbors.length ? neighbors.map((index) => `[${index}]`).join(" / ") : "—"}</div>`;
  } else if (algorithm === "intercambio") {
    html += `<div class="sorting-cue-row"><strong>${sTr("Pareja", "Pair")}:</strong> ${comparing.length ? comparing.map((index) => `[${index}]`).join(" ↔ ") : "—"}<strong>${sTr("Frontera", "Boundary")}:</strong> ${range ? `${sTr("activo", "active")} ${range[0]}..${range[1]}` : "—"}</div>`;
  } else if (algorithm === "shell") {
    const shell = state.shell_context || {};
    const gap = shell.intervalo;
    const group = Array.isArray(shell.group) ? shell.group : [];
    html += `<div class="sorting-cue-row"><strong>${sTr("Intervalo", "Gap")}:</strong> ${Number.isInteger(gap) ? gap : shell.gap_declared ? sTr("sin inicializar", "uninitialized") : "-"}<strong>i:</strong> ${Number.isInteger(shell.i) ? shell.i : shell.i_declared ? sTr("sin inicializar", "uninitialized") : "-"}<strong>j:</strong> ${Number.isInteger(shell.j) ? shell.j : "-"}<strong>${sTr("Temporal", "Temporary value")}:</strong> ${Number.isInteger(shell.temporal) ? sEscape(shell.temporal) : "-"}<strong>${sTr("Grupo activo", "Active group")}:</strong> ${group.length ? group.map((index) => `[${index}]`).join(" / ") : "-"}</div>`;
  } else if (algorithm === "quicksort") {
    const quick = state.quick_context || {};
    const value = (name) => Number.isInteger(quick[name]) ? sEscape(quick[name]) : "-";
    html += `<div class="sorting-cue-row"><strong>${sTr("Primero", "First")}:</strong> ${value("primero")}<strong>${sTr("Último", "Last")}:</strong> ${value("ultimo")}<strong>i:</strong> ${value("i")}<strong>j:</strong> ${value("j")}<strong>${sTr("Pivote local", "Local pivot")}:</strong> ${value("pivote")}<strong>${sTr("Profundidad", "Depth")}:</strong> ${quick.depth || 0}</div>`;
  } else if (algorithm === "mergesort") {
    const merge = state.merge_context || {};
    const value = (name) => Number.isInteger(merge[name]) ? sEscape(merge[name]) : "-";
    const mergeAux = Array.isArray(state.auxiliary_array) ? state.auxiliary_array : [];
    const auxCells = `<div class="sorting-strategy-cells is-auxiliary">${mergeAux.map((cell, index) => `<span data-aux-index="${index}" data-initialized="${cell !== null}"><small>${index}</small>${cell === null ? sTr("sin inicializar", "uninitialized") : sEscape(cell)}</span>`).join("")}</div>`;
    html += `<div class="sorting-cue-row"><strong>${sTr("Izquierda", "Left")}:</strong> ${value("izquierda")}<strong>${sTr("Medio", "Middle")}:</strong> ${value("medio")}<strong>${sTr("Derecha", "Right")}:</strong> ${value("derecha")}<strong>i:</strong> ${value("i")}<strong>j:</strong> ${value("j")}<strong>k:</strong> ${value("k")}<strong>${sTr("Profundidad", "Depth")}:</strong> ${merge.depth || 0}<strong>${sTr("Reservas", "Allocations")}:</strong> ${merge.allocations || 0}<strong>${sTr("Liberaciones", "Deallocations")}:</strong> ${merge.frees || 0}</div>`;
    html += `<div class="sorting-recursion-view"><strong>${sTr("División/fusión activa", "Active split/merge")}</strong><span>${range ? `[${range[0]}..${range[1]}]` : "-"}</span>${merge.aux_live ? auxCells : `<span>${merge.aux_released ? sTr("Auxiliar liberado; sin lectura.", "Auxiliary array freed; no reads allowed.") : merge.aux_declared ? sTr("Puntero auxiliar sin inicializar.", "Auxiliary pointer not initialized.") : sTr("Sin reserva auxiliar activa.", "No active auxiliary allocation.")}</span>`}</div>`;
  } else if (algorithm === "heapsort") {
    const heap = state.heap_context || { heap_n: items.length, nodes: [], suffix: [] };
    const hv = (key) => heap[key] === null || heap[key] === undefined ? "-" : sEscape(heap[key]);
    html += `<div class="sorting-cue-row"><strong>${sTr("Tamaño del montículo", "Heap size")}:</strong> ${hv("heap_n")}<strong>i:</strong> ${hv("i")}<strong>${sTr("raiz", "root (raiz)")}:</strong> ${hv("raiz")}<strong>${sTr("mayor", "largest (mayor)")}:</strong> ${hv("mayor")}<strong>${sTr("izquierdo", "left (izquierdo)")}:</strong> ${hv("izquierdo")}<strong>${sTr("derecho", "right (derecho)")}:</strong> ${hv("derecho")}<strong>${sTr("Profundidad", "Depth")}:</strong> ${hv("depth")}<strong>${sTr("Fase", "Phase")}:</strong> ${sEscape(({build: sTr("Construir montículo", "Build the heap"), extract: sTr("Extraer máximo", "Extract the maximum")})[heap.phase] || sTr("Sin fase activa", "No active phase"))}</div>`;
    html += `<div class="sorting-heap-view" data-heap-n="${heap.heap_n}">${heap.nodes.map((node) => `<div data-heap-index="${node.index}" data-children="${node.children.join(",")}"><strong>${sEscape(node.value)}</strong><small>[${node.index}] ${sTr("hijos", "children")}: ${node.children.join(", ") || "-"}</small></div>`).join("")}</div>`;
    html += `<div class="sorting-sorted-suffix"><strong>${sTr("Final ya ordenado", "Sorted suffix")}:</strong> ${heap.suffix.map((node) => `<span data-suffix-index="${node.index}">[${node.index}] ${sEscape(node.value)}</span>`).join(" ") || "-"}</div>`;
  } else if (["counting_sort", "binsort"].includes(algorithm) && state.counting_context) {
    const count = state.counting_context;
    const cv = (key) => {
      const active = key === "helper_i" ? count.helper_active : count.wrapper_active;
      const declared = key === "helper_i" ? count.helper_declared : count.declared;
      if (!active) return sTr("fuera de alcance", "out of scope");
      if (!declared) return sTr("sin declarar", "not declared");
      return count[key] === null || count[key] === undefined ? sTr("sin inicializar", "uninitialized") : sEscape(count[key]);
    };
    html += `<div class="sorting-cue-row"><strong>${sTr("Mínimo", "Minimum")}:</strong> ${cv("minimo")}<strong>${sTr("Máximo", "Maximum")}:</strong> ${cv("maximo")}<strong>${sTr("Rango", "Range")}:</strong> ${cv("rango")}<strong>i:</strong> ${cv("i")}<strong>${sTr("Índice de función auxiliar (i)", "Helper function index (i)")}:</strong> ${cv("helper_i")}<strong>${sTr("indice", "index (indice)")}:</strong> ${cv("indice")}</div>`;
    html += `<p data-count-live="${count.live}">${count.live ? sTr("Conteo vivo: calloc inicializo todas las celdas en cero.", "Count array active: calloc initialized every cell to zero.") : count.released ? sTr("Conteo liberado; sin lectura de memoria.", "Count array freed; no memory reads allowed.") : sTr("Sin reserva conteo activa.", "No active allocation for the count array.")} ${sTr("Frecuencias escritas", "Frequencies written")}: ${count.filled}; ${sTr("consumidas", "consumed")}: ${count.consumed}; ${sTr("escrituras", "writes")}: ${count.written}; ${sTr("decremento pendiente", "pending decrement")}: ${count.pending_decrement}.</p>`;
    let buckets = count.buckets || [];
    if (count.count_state && !Array.isArray(state.auxiliary_array)) {
      const sparse = count.count_state;
      const active = count.phase === "fill" ? items[count.i] - count.minimo : count.i;
      const autoStart = Number.isInteger(active) && active >= 0 && active < sparse.length ? Math.floor(active / 64) * 64 : 0;
      const start = Math.max(0, Math.min(sparse.length-1, container.dataset.countWindowManual === "true" ? Number(container.dataset.countWindowStart) || 0 : autoStart));
      const nonzero = new Map(sparse.nonzero);
      buckets = Array.from({ length: Math.min(64,sparse.length-start) }, (_,offset)=>({index:start+offset,value:count.minimo+start+offset,count:nonzero.get(start+offset)||0}));
      html += `<p data-count-range="${sparse.length}">${sTr("Ventana", "Window")} [${start}..${start+buckets.length-1}] ${sTr("de", "of")} ${sparse.length} ${sTr("celdas. Las frecuencias no escritas valen cero.", "cells. Unwritten frequencies are zero.")}</p><label>${sTr("Ir al índice de conteo", "Go to count index")} <input data-count-window-index type="number" min="0" max="${sparse.length-1}" value="${start}"></label> <button type="button" data-count-window-follow>${sTr("Seguir índice activo", "Follow active index")}</button>`;
    }
    html += `<div class="sorting-buckets">${buckets.map((node) => `<div data-count-index="${node.index}" data-count-value="${node.value}"><strong>${sEscape(node.value)}</strong><span>${node.count}</span><small>${sTr("frecuencia", "frequency")} [${node.index}]</small></div>`).join("")}</div>`;
  } else if (algorithm === "counting_sort" || algorithm === "binsort") {
    const minimum = items.length ? Math.min(...items) : 0;
    html += `<div class="sorting-buckets">${auxiliary.map((count, index) => `<div><strong>${sEscape(minimum + index)}</strong><span>${sEscape(count)}</span><small>${algorithm === "binsort" ? sTr("urna", "bucket") : sTr("frecuencia", "frequency")}</small></div>`).join("") || (algorithm === "binsort" ? sTr("Urnas aún no inicializadas.", "Buckets not initialized yet.") : sTr("Frecuencias aún no inicializadas.", "Frequencies not initialized yet."))}</div>`;
  } else if (algorithm === "radixsort" && state.radix_context) {
    const radix = state.radix_context;
    html += sTr('<p>Magnitudes uint32_t; máximo: ', '<p>uint32_t magnitudes; maximum: ') + sEscape(radix.maximo ?? sTr("fuera de alcance", "out of scope")) + '; exp: ' + sEscape(radix.exp ?? sTr("fuera de alcance", "out of scope")) + '</p>';
    for (const [name, buffer] of Object.entries(radix.buffers)) {
      html += '<div class="sorting-radix-buffer" data-radix-buffer="' + name + '" data-live="' + buffer.live + '"><strong>' + sEscape(({negative: sTr("negativos", "negatives"), positive: sTr("positivos", "positives"), output: sTr("salida", "output")})[name] || name) + ': uint32_t[' + buffer.capacity + '] — ' + sEscape(({undeclared: sTr("aún no declarado", "not declared yet"), uninitialized: sTr("sin inicializar", "uninitialized"), live: sTr("reservado", "allocated"), freed: sTr("liberado; no acceder", "freed; do not access"), failed: sTr("reserva fallida", "allocation failed"), allocation_failed: sTr("reserva fallida", "allocation failed"), unallocated: sTr("no reservado", "not allocated")})[buffer.status] || sTr("estado no identificado", "unknown state")) + '</strong><div>';
      if (buffer.live) html += (buffer.cells || []).map((value, index) => '<span data-radix-index="' + index + '" data-initialized="' + (value !== null) + '">[' + index + '] ' + sEscape(value === null ? sTr("sin inicializar", "uninitialized") : value) + '</span>').join(' · ');
      else html += sTr("Reserva no disponible para lectura.", "Allocation unavailable for reading.");
      html += '</div></div>';
    }
    if (radix.counts) html += sTr('<div data-radix-counts><strong>conteo: size_t[10]</strong> ', '<div data-radix-counts><strong>count: size_t[10]</strong> ') + radix.counts.map((value,index) => '[' + index + '] ' + sEscape(value)).join(' · ') + '</div>';
  } else {
    html += items.length ? cells(items) : "";
  }
  container.innerHTML = html;
  if (["counting_sort", "binsort"].includes(algorithm)) {
    container.onchange = (event) => {
      if (!event.target.matches("[data-count-window-index]")) return;
      container.dataset.countWindowManual = "true"; container.dataset.countWindowStart = event.target.value;
      renderSortingStrategy(state, container);
    };
    container.onclick = (event) => {
      if (!event.target.matches("[data-count-window-follow]")) return;
      container.dataset.countWindowManual = "false"; renderSortingStrategy(state, container);
    };
  }
}

function sHistoryFromSaved(entries) {
  const titles = { create_array: "Crear arreglo", generate_random_array: "Generar aleatorio", select_algorithm: "Seleccionar algoritmo", run: "Ejecutar" };
  return (Array.isArray(entries) ? entries : []).map((entry) => ({
    title: titles[entry.operation] || entry.operation,
    operation: entry.operation,
    message: entry.operation === "run" ? `Ordenamiento ejecutado con ${entry.payload.algorithm_id}.` : JSON.stringify(entry.payload || {}),
  }));
}

function renderSortingHistory(entries, container, mainCode = "") {
  if (!container) {
    return;
  }
  container.dataset.rawCode = mainCode || "";
  const rows = entries.length
    ? entries.map((entry) => `<li><strong>${sEscape(sHistoryTitle(entry))}</strong>: ${sEscape(sServerMessage(entry.message))}</li>`).join("")
    : `<li>${sTr("Sin acciones ejecutadas.", "No actions have run.")}</li>`;
  const program = mainCode ? `<li class="didactic-main-item"><strong>${sTr("Main reproducible", "Reproducible main program")}</strong> · <a href="/help/source/sorting_array/main">${sTr("Descargar main.c", "Download main.c")}</a> · <a href="/help/source/sorting_array/source">${sTr("C del TAD", "ADT implementation (C)")}</a> · <a href="/help/source/sorting_array/header">${sTr("Cabecera H", "Header file")}</a><pre class="didactic-history-main">${sEscape(mainCode)}</pre><small>${sTr("Compila main.c junto con tad_ordenamiento.c. Las llamadas calculan su salida; selección sin ejecución queda como comentario.", "Compile main.c with tad_ordenamiento.c. Calls compute their output; selections without execution appear as comments.")}</small></li>` : "";
  container.innerHTML = rows + program;
}

function renderSortingConsole(consoleEl, lines) {
  if (!consoleEl) {
    return;
  }
  if (typeof consoleEl.__callerOutput === "string" && window.ConsoleHistory) { window.ConsoleHistory.publish(consoleEl, consoleEl.__callerOutput); return; }
  if (window.ConsoleHistory) { window.ConsoleHistory.render(consoleEl, null, -1, ""); return; }
  consoleEl.dataset.consoleCopy = lines.join("\n");
  if (!lines.length) {
    consoleEl.innerHTML = `<div class="console-line muted">${sTr("(sin salida printf en esta ruta)", "(no printf output for this path)")}</div>`;
    return;
  }
  consoleEl.innerHTML = lines.map((line) => `<div class="console-line">${sEscape(line)}</div>`).join("");
  consoleEl.scrollTop = consoleEl.scrollHeight;
}

function speedSettingToMultiplier(setting) {
  return Math.pow(2, setting);
}

function sMemoryValue(value, item = {}) {
  if (item.initialized === false) return sTr("sin inicializar", "uninitialized");
  if (value === null || value === undefined) return String(item.type || "").includes("*") ? sTr("NULL (sin bloque asociado)", "NULL (no associated block)") : sTr("sin valor", "no value");
  if (Array.isArray(value)) {
    const cells = value.slice(0, 6).map(cell => cell === null ? sTr("sin inicializar", "uninitialized") : (typeof cell === "number" || typeof cell === "string" || typeof cell === "boolean") ? String(cell) : sTr("valor compuesto", "compound value"));
    return `${value.length} ${sTr("celdas", "cells")} [${cells.join(", ")}${value.length > 6 ? ", …" : ""}]`;
  }
  if (typeof value !== "object") return String(sMemoryText(value));
  if (Object.prototype.hasOwnProperty.call(value, "alias")) {
    const aliases = { caller: sTr("arreglo original", "original array"), negative: sTr("bloque negativos", "negative-value block"), positive: sTr("bloque positivos", "nonnegative-value block"), output: sTr("bloque salida", "output block") };
    const alias = aliases[value.alias] || `${sTr("bloque simbólico", "symbolic block")} ${String(value.alias)}`;
    const capacity = Number.isInteger(value.capacity) && value.capacity >= 0 ? value.capacity : null;
    if (value.status === "freed") return `${alias}: ${sTr("liberado; no acceder", "freed; do not access")}${capacity !== null ? ` (${sTr("capacidad previa", "previous capacity")} ${capacity})` : ""}`;
    if (value.status === "live") return `${alias}: ${sTr("reservado", "allocated")}${capacity !== null ? `, ${sTr("capacidad", "capacity")} ${capacity}` : ""}`;
    if (["undeclared", "unallocated"].includes(value.status)) return `${alias}: ${sTr("no reservado", "not allocated")}`;
    if (["failed", "allocation_failed"].includes(value.status)) return `${alias}: ${sTr("reserva fallida", "allocation failed")}`;
    return `${sTr("alias de", "alias of")} ${alias}${value.alias === "caller" ? sTr(" (prestado)", " (borrowed)") : ""}`;
  }
  return sTr("valor estructurado; consultar el detalle del paso", "structured value; see step details");
}

window.SortingMemoryFormat = { value: sMemoryValue };

function sCompactMemoryEntries(frame) {
  const identifiers = new Set(String(frame?.source?.line_text || "").match(/\b[A-Za-z_]\w*\b/g) || []);
  const outside = new Set(["ended", "out-of-scope", "out_of_scope", "not-entered", "not_entered", "before-declaration", "before_declaration", "not-declared", "not_declared"]);
  const live = item => item && !outside.has(item.scope_state) && item.declared !== false && item.alive !== false && item.active !== false;
  const variables = (frame?.variables || []).filter(live);
  const pointers = (frame?.pointers || []).filter(live).map(pointer => ({...variables.find(variable => variable.name === pointer.name && variable.scope === pointer.scope), ...pointer}));
  const candidates = [
    ...variables.filter(variable => !pointers.some(pointer => pointer.name === variable.name && pointer.scope === variable.scope)).map(item => ({ kind: "variable", item })),
    ...pointers.map(item => ({ kind: "pointer", item }))
  ];
  const rank = entry => identifiers.has(entry.item.name) ? 0 : entry.item.changed ? 1 : 2;
  const currentFunction = frame?.source?.function;
  const scopeRank = entry => !currentFunction || entry.item.scope === currentFunction || String(entry.item.scope || "").startsWith(currentFunction + "/") || String(entry.item.scope || "").startsWith(currentFunction + ":") ? 0 : 1;
  candidates.sort((a, b) => rank(a) - rank(b) || scopeRank(a) - scopeRank(b) || (rank(a) === 0 ? Number(a.kind !== "pointer") - Number(b.kind !== "pointer") : 0));
  const result = []; let pointerCount = 0;
  for (const entry of candidates) {
    if (entry.kind === "pointer" && pointerCount >= 2) continue;
    result.push(entry);
    if (entry.kind === "pointer") pointerCount++;
    if (result.length === 6) break;
  }
  return result;
}

function sCompactMemoryRows(frame) {
  const entries = sCompactMemoryEntries(frame);
  return entries.map(({kind, item}) => {
    const sameName = entries.filter(entry => entry.item.name === item.name).length > 1;
    const name = `${item.name}${sameName && item.scope ? ` (${item.scope})` : ""}`;
    return `${name} ${kind === "pointer" ? "→" : "="} ${sMemoryValue(kind === "pointer" ? item.target : item.value, item)}`;
  });
}

function sEnhanceCodeNavigation(codePanel, functionList, hideComments, activeLine) {
  if (!codePanel) return;
  const raw = String(codePanel.dataset.rawCode || codePanel.textContent || "");
  const rows = raw.replaceAll("\r\n", "\n").split("\n");
  const functions = [];
  const signature = /^\s*(?:static\s+)?(?:void|bool|int|size_t|uint32_t|OrdenamientoResultado)\s+\**([A-Za-z_]\w*)\s*\(/;
  rows.forEach((row, index) => {
    const match = row.match(signature);
    if (match) functions.push({ name: match[1], line: index });
  });

  window.CCodeNavigation?.markComments(codePanel, rows);
  codePanel.classList.toggle("hide-code-comments", Boolean(hideComments && hideComments.checked));

  if (!functionList) return;
  functionList.innerHTML = functions.length
    ? functions.map((item) => `<li><button type="button" class="sorting-function-link" data-code-line="${item.line}">${sEscape(item.name)}</button></li>`).join("")
    : `<li class=\"muted\">${sTr("Sin funciones detectadas", "No functions found")}</li>`;
  const active = [...functions].reverse().find((item) => Number.isInteger(activeLine) && item.line <= activeLine) || functions[0];
  functionList.querySelectorAll(".sorting-function-link").forEach((button) => {
    button.classList.toggle("is-active", Boolean(active && Number(button.dataset.codeLine) === active.line));
    button.addEventListener("click", () => {
      const target = codePanel.querySelector(`.code-line[data-line="${button.dataset.codeLine}"]`);
      window.CCodeNavigation?.revealLine(codePanel, target);
    });
  });
}

function sInitResponsiveWorkspace() {
  const workspace = document.querySelector(".sorting-primary-workspace");
  const tabs = Array.from(document.querySelectorAll("[data-sorting-tab]"));
  if (!workspace || !tabs.length) return;
  let saved = "visual";
  try { saved = window.sessionStorage.getItem("sorting-active-tab") || "visual"; } catch (_error) { saved = "visual"; }
  const activate = (name) => {
    const selected = name === "code" ? "code" : "visual";
    workspace.dataset.activeTab = selected;
    tabs.forEach((tab) => {
      const active = tab.dataset.sortingTab === selected;
      tab.classList.toggle("is-active", active);
      tab.setAttribute("aria-selected", String(active));
    });
    try { window.sessionStorage.setItem("sorting-active-tab", selected); } catch (_error) { /* storage is optional */ }
  };
  tabs.forEach((tab) => tab.addEventListener("click", () => activate(tab.dataset.sortingTab)));
  activate(saved);
}

const SORTING_GUIDED_EXAMPLES = {
  normal: { values: [7, 2, 9, 4, 1, 6, 3], explanation: () => sTr("Caso mixto para reconocer las fases principales.", "Mixed input for recognizing the main phases.") },
  ordered: { values: [1, 2, 3, 4, 5, 6, 7], explanation: () => sTr("Permite observar qué trabajo evita o mantiene el algoritmo.", "Observe which work the algorithm skips and which work it still performs.") },
  reverse: { values: [7, 6, 5, 4, 3, 2, 1], explanation: () => sTr("Fuerza numerosos movimientos en varios métodos.", "Forces many moves in several methods.") },
  duplicates: { values: [4, 2, 4, 1, 2, 4, 1], explanation: () => sTr("Ayuda a estudiar igualdad y estabilidad.", "Helps illustrate equal values and stability.") },
  signed: { values: [-5, 3, 0, -2, 7, -1, 3], explanation: () => sTr("Comprueba orden, signo, cero y valores repetidos.", "Tests order, signs, zeros, and duplicates.") },
};

function sResolveGuidedExample(kind, algorithmId) {
  if (SORTING_GUIDED_EXAMPLES[kind]) return SORTING_GUIDED_EXAMPLES[kind];
  const divideAndConquer = [4, 2, 6, 1, 3, 5, 7];
  if (kind === "best") {
    return algorithmId === "quicksort"
      ? { values: divideAndConquer, explanation: () => sTr("Distribuye los pivotes de QuickSort de forma aproximadamente equilibrada.", "Gives QuickSort roughly balanced pivots.") }
      : { values: [1, 2, 3, 4, 5, 6, 7], explanation: () => sTr("Entrada orientativa de mejor caso; contrasta las métricas observadas.", "Illustrative best-case input; compare the observed metrics.") };
  }
  return algorithmId === "quicksort"
    ? { values: [1, 2, 3, 4, 5, 6, 7], explanation: () => sTr("Caso adverso orientativo para algunas estrategias de pivote; verifica la implementación mostrada.", "Illustrative worst case for some pivot strategies; check the implementation shown.") }
    : { values: [7, 6, 5, 4, 3, 2, 1], explanation: () => sTr("Entrada orientativa de peor caso; contrasta comparaciones y movimientos.", "Illustrative worst-case input; compare comparisons and moves.") };
}

function initSortingPage(model) {
  const controls = sById("sorting-controls");
  if (!controls) {
    return;
  }

  const createUrl = controls.dataset.createUrl;
  const randomUrl = controls.dataset.randomUrl;
  const algorithmUrl = controls.dataset.algorithmUrl;
  const runUrl = controls.dataset.runUrl;
  const compareUrl = controls.dataset.compareUrl;
  const resetUrl = controls.dataset.resetUrl;

  const manualInput = sById("sorting-manual-values");
  const randomSize = sById("sorting-random-size");
  const randomMin = sById("sorting-random-min");
  const randomMax = sById("sorting-random-max");
  const algorithmSelect = sById("sorting-algorithm");
  const messageBox = sById("sorting-message-box");
  const visualContainer = sById("sorting-visual-state");
  const codeTitle = sById("sorting-code-title");
  const codePanel = sById("sorting-code");
  const historyBox = sById("sorting-action-history");
  const consoleBox = sById("sorting-printf-console");
  window.ConsoleHistory?.bind(consoleBox, model.id || "sorting_array", model.history);
  consoleBox.__callerOutput = typeof model.console_output === "string" ? model.console_output : undefined;
  const status = sById("sorting-sim-status");
  const counter = sById("sorting-sim-counter");
  const stepToggle = sById("sorting-step-toggle");
  const playButton = sById("sorting-sim-play");
  const stepButton = sById("sorting-sim-step");
  const prevButton = sById("sorting-sim-prev");
  const nextButton = sById("sorting-sim-next");
  const countingNavigation = sById("sorting-counting-navigation");
  const countingJump = sById("sorting-counting-jump");
  const stepNavigation = sById("sorting-step-navigation");
  const speedSlider = sById("sorting-speed-slider");
  const speedValue = sById("sorting-speed-value");
  const prepareButton = sById("sorting-sim-prepare");
  const pauseButton = sById("sorting-sim-pause");
  const startButton = sById("sorting-sim-start");
  const endButton = sById("sorting-sim-end");
  const repeatButton = sById("sorting-sim-repeat");
  const restartExecutionButton = sById("sorting-restart-execution");
  const progress = sById("sorting-progress");
  const progressLabel = sById("sorting-progress-label");
  const functionList = sById("sorting-function-list");
  const hideComments = sById("sorting-hide-comments");
  const learningShell = document.querySelector(".sorting-learning-shell");
  const learningLevel = sById("sorting-learning-level");
  const guidedExample = sById("sorting-guided-example");
  const loadExampleButton = sById("sorting-load-example");
  const exampleExplanation = sById("sorting-example-explanation");
  const pedagogyPhase = sById("sorting-pedagogy-phase");
  const pedagogyObjective = sById("sorting-pedagogy-objective");
  const pedagogyNarration = sById("sorting-pedagogy-narration");
  const conditionView = sById("sorting-condition-view");
  const variableTable = sById("sorting-variable-table");
  const callStack = sById("sorting-call-stack");
  const loopView = sById("sorting-loop-view");
  const pointerView = sById("sorting-pointer-view");
  const invariantText = sById("sorting-invariant-text");
  const observedMetrics = sById("sorting-observed-metrics");
  const theoryProfile = sById("sorting-theory-profile");
  const practiceMode = sById("sorting-practice-mode");
  const predictionCard = sById("sorting-prediction-card");
  const predictionPrompt = sById("sorting-prediction-prompt");
  const predictionFeedback = sById("sorting-prediction-feedback");
  const hintOne = sById("sorting-hint-one");
  const hintTwo = sById("sorting-hint-two");
  const predictionSkip = sById("sorting-prediction-skip");
  const conceptProgress = sById("sorting-concept-progress");
  const progressReset = sById("sorting-progress-reset");
  const compareLeft = sById("sorting-compare-left");
  const compareRight = sById("sorting-compare-right");
  const compareSync = sById("sorting-compare-sync");
  const compareRun = sById("sorting-compare-run");
  const compareProgress = sById("sorting-compare-progress");
  const compareInput = sById("sorting-compare-input");
  const compareConclusion = sById("sorting-compare-conclusion");
  const announcer = sById("sorting-accessible-announcer");
  const exportImage = sById("sorting-export-image");
  const exportSummary = sById("sorting-export-summary");

  const createButton = sById("sorting-create-array");
  const randomButton = sById("sorting-random-array");
  const resetButton = sById("sorting-reset");

  let runPending = false;
  let trace = null;
  let history = sHistoryFromSaved(model.history);
  let consoleLines = [];
  let speedSetting = 0;
  let speedMultiplier = 1;
  let currentPedagogy = null;
  let displayedStep = null;
  let displayedState = null;
  let displayedExample = null;
  let currentAttemptState = null;
  let pendingPredictionIndex = null;
  let comparison = null;
  let practiceProgress = { attempts: 0, correct: 0, concepts: {} };
  try { practiceProgress = JSON.parse(window.sessionStorage.getItem("sorting-practice-progress") || "null") || practiceProgress; } catch (_error) { /* session-only fallback */ }

  const didacticOps = (model.didactic && model.didactic.operations) || {};

  function isStepByStepEnabled() {
    return !stepToggle || Boolean(stepToggle.checked);
  }

  function currentLearningLevel() {
    return "intermediate";
  }

  function renderLiveMemory(frame) {
    const phase = sById("sorting-live-phase"), action = sById("sorting-live-action"), values = sById("sorting-live-values");
    if (!phase || !action || !values) return;
    phase.textContent = sTr("Variables y memoria de este paso", "Variables and memory at this step");
    action.textContent = frame ? (frame.source?.function ? `${sTr("Función", "Function")}: ${frame.source.function}` : sTr("Observa la instrucción resaltada.", "Look at the highlighted instruction.")) : sTr("Prepara la operación y avanza paso a paso.", "Prepare the operation and advance step by step.");
    const rows = sCompactMemoryRows(frame);
    values.innerHTML = rows.length ? rows.map(text => `<li>${sEscape(text)}</li>`).join("") : `<li>${frame ? sTr("Sin variables ni punteros activos en este paso.", "No active variables or pointers in this step.") : sTr("Aún no hay instrucciones ejecutadas.", "No instructions have run yet.")}</li>`;
  }

  function renderPedagogy(frame) {
    currentPedagogy = frame && typeof frame === "object" ? frame : null;
    renderLiveMemory(currentPedagogy);
    if (!currentPedagogy) {
      if (pedagogyPhase) pedagogyPhase.textContent = sTr("Preparación", "Preparation");
      if (pedagogyObjective) pedagogyObjective.textContent = sTr("Qué cambia y por qué", "What changes and why");
      if (pedagogyNarration) pedagogyNarration.textContent = trace ? sTr("Recorrido preparado. El gráfico conserva la entrada; aún no has recorrido instrucciones. Pulsa Siguiente paso.", "Trace ready. The chart still shows the input; no instructions have run yet. Select Next step.") : sTr("Crea un arreglo y activa Paso a paso. Después pulsa Preparar recorrido.", "Create an array, turn on Step by step, and select Prepare trace.");
      if (conditionView) { conditionView.textContent = sTr("Sin condición evaluada.", "No condition evaluated."); conditionView.className = "sorting-condition-view"; }
      if (variableTable) variableTable.innerHTML = `<tr><td colspan="4">${trace ? sTr("Aún no has recorrido instrucciones. Pulsa Siguiente paso para ver las variables.", "No instructions have run yet. Select Next step to see the variables.") : sTr("Primero crea un arreglo, activa Paso a paso y pulsa Preparar recorrido.", "First create an array, turn on Step by step, and select Prepare trace.")}</td></tr>`;
      if (callStack) callStack.innerHTML = `<li>${sTr("No hay una función en ejecución en este punto. Las llamadas aparecen al entrar en una función.", "No function is running here. Calls appear when execution enters a function.")}</li>`;
      if (loopView) loopView.textContent = sTr("Sin ciclo activo.", "No active loop.");
      if (pointerView) pointerView.textContent = sTr("Sin punteros activos.", "No active pointers.");

      if (invariantText) invariantText.textContent = sTr("Se mostrará al preparar la ejecución.", "This will appear after you prepare execution.");
      return;
    }
    if (pedagogyPhase) pedagogyPhase.textContent = sConceptLabel(currentPedagogy.concept);
    if (pedagogyObjective) pedagogyObjective.textContent = sTr("Qué cambia y por qué", "What changes and why");
    if (pedagogyNarration) pedagogyNarration.textContent = sStudentNarration(currentPedagogy);
    // This card is the single sorting narrative; do not overwrite it with raw trace labels.
    const condition = currentPedagogy.condition;
    if (conditionView) {
      conditionView.className = `sorting-condition-view${condition && condition.result === true ? " is-true" : condition && condition.result === false ? " is-false" : ""}`;
      conditionView.innerHTML = condition
        ? `<strong>${sEscape(condition.expression)}</strong> → ${condition.result === true ? sTr("VERDADERO", "TRUE") : condition.result === false ? sTr("FALSO", "FALSE") : sTr("resultado pendiente", "result pending")}<br><span>${sEscape(sConditionConsequence(condition))}</span>`
        : sTr("Sin condición evaluada en este paso.", "No condition was evaluated at this step.");
    }
    const variables = Array.isArray(currentPedagogy.variables) ? currentPedagogy.variables : [];
    if (variableTable) {
      variableTable.innerHTML = variables.length
        ? variables.map((variable) => `<tr class="${variable.changed ? "is-changed" : ""}"><td>${sEscape(variable.name)}</td><td>${sEscape(variable.type)}</td><td>${sEscape(sMemoryValue(variable.value, variable))}</td><td>${sEscape(sVariableMeaning(variable))}</td></tr>`).join("")
        : `<tr><td colspan="4">${sTr("No hay variables escalares activas en este paso. Aparecen cuando la ejecución entra en su función y las declara.", "No active scalar variables at this step. They appear when execution enters their function and declares them.")}</td></tr>`;
    }
    const stack = Array.isArray(currentPedagogy.call_stack) ? currentPedagogy.call_stack : [];
    if (callStack) {
      callStack.innerHTML = stack.length
        ? stack.map((call) => `<li><strong>${sEscape(call.function)}</strong>(${sEscape(sCallParameters(call.parameters))})<br><small>${sEscape(sContinuation(call))}</small></li>`).join("")
        : `<li>${sTr("No hay una función en ejecución en este punto. Las llamadas aparecen al entrar en una función.", "No function is running here. Calls appear when execution enters a function.")}</li>`;
    }
    const loop = currentPedagogy.loop;
    if (loopView) {
      loopView.innerHTML = loop
        ? `<strong>${sEscape(sLoopKind(loop.kind))}</strong> · ${sTr("iteración", "iteration")} ${sEscape(currentPedagogy.source?.function === "mezclar" && loop.iteration === null ? sTr("sin contador ordinal", "no iteration counter") : loop.iteration)} · ${sTr("límites", "bounds")} ${sEscape(JSON.stringify(loop.bounds))}${loop.exit ? sTr(" · salida del ciclo", " · loop exit") : ""}`
        : sTr("Sin ciclo activo en este paso.", "No active loop at this step.");
    }
    const pointers = Array.isArray(currentPedagogy.pointers) ? currentPedagogy.pointers : [];
    if (pointerView) {
      pointerView.innerHTML = pointers.length
        ? pointers.map((pointer) => `<div><strong>${sEscape(pointer.name)}</strong> → ${sEscape(sMemoryValue(pointer.target, {...variables.find(variable => variable.name === pointer.name && variable.scope === pointer.scope), ...pointer}))}${Object.prototype.hasOwnProperty.call(pointer, "value") ? ` = ${sEscape(sMemoryValue(pointer.value))}` : ""}</div>`).join("")
        : sTr("Sin punteros activos en este paso.", "No active pointers at this step.");
    }
    if (invariantText) invariantText.textContent = sInvariant(currentPedagogy, algorithmSelect?.value) || sTr("Invariante no disponible.", "Invariant unavailable.");
  }

  function renderCountingOutcome() {
    let badge = sById("sorting-counting-outcome");
    if (!badge) { badge=document.createElement("p");badge.id="sorting-counting-outcome";badge.setAttribute("role","status");status?.after(badge); }
    const failed = ["counting_sort", "binsort", "radixsort"].includes(trace?.operation_name) && trace.success === false;
    badge.hidden = !failed;
    if (failed) {
      badge.className="message error";
      badge.textContent=`${sServerMessage(trace.error.label)} ${sTr("Retorno C equivalente: ORDENAMIENTO_ERROR (0). Vista de la llamada fallida; estado aceptado e historial sin cambios.", "Equivalent C return: ORDENAMIENTO_ERROR (0). This shows the failed call; accepted state and history are unchanged.")}`;
      badge.dataset.simulated=String(Boolean(trace.error.simulated));
    }
  }

  function renderAnalysis(state) {
    const metrics = state && state.metrics ? state.metrics : {};
    if (observedMetrics) observedMetrics.innerHTML = `<div class="sorting-theory-grid"><span>${sTr("Comparaciones", "Comparisons")}<br><strong>${sEscape(metrics.comparisons || 0)}</strong></span><span>${sTr("Intercambios", "Swaps")}<br><strong>${sEscape(metrics.swaps || 0)}</strong></span><span>${sTr("Movimientos", "Moves")}<br><strong>${sEscape(metrics.moves || 0)}</strong></span></div>`;
    const theory = trace && trace.theory_profile ? trace.theory_profile : null;
    if (theoryProfile && !theory) theoryProfile.textContent = sTr("Selecciona y ejecuta un algoritmo.", "Choose and run an algorithm.");
    if (theoryProfile && theory) theoryProfile.innerHTML = `<div class="sorting-theory-grid"><span>${sTr("Mejor", "Best")}<br><strong>${sEscape(sTheory(theory.best))}</strong></span><span>${sTr("Promedio", "Average")}<br><strong>${sEscape(sTheory(theory.average))}</strong></span><span>${sTr("Peor", "Worst")}<br><strong>${sEscape(sTheory(theory.worst))}</strong></span><span>${sTr("Memoria", "Memory")}<br><strong>${sEscape(sTheory(theory.memory))}</strong></span><span>${sTr("Estable", "Stable")}<br><strong>${theory.stable ? sTr("Sí", "Yes") : "No"}</strong></span><span>${sTr("Sin arreglo auxiliar proporcional", "No proportional auxiliary array")}<br><strong>${theory.in_place ? sTr("Sí", "Yes") : "No"}</strong></span></div>`;
  }

  function applyLearningLevel() {
    const level = currentLearningLevel();
    if (learningShell) learningShell.dataset.learningLevel = level;
    try { window.sessionStorage.setItem("sorting-learning-level", level); } catch (_error) { /* optional */ }
    renderPedagogy(currentPedagogy);
  }

  function savePracticeProgress() {
    if (conceptProgress) conceptProgress.textContent = `${practiceProgress.attempts} ${sTr("intentos", "attempts")} · ${practiceProgress.correct} ${sTr("aciertos", "correct")}`;
    try { window.sessionStorage.setItem("sorting-practice-progress", JSON.stringify(practiceProgress)); } catch (_error) { /* session-only */ }
  }

  function predictionExpected(frame) {
    if (frame?.condition && typeof frame.condition.result === "boolean") return frame.condition.result;
    const token = String(frame?.source?.line_token || "");
    return token.includes("swap") || frame?.concept === "phase" || frame?.concept === "call";
  }

  async function showPredictionForNext() {
    if (!practiceMode?.checked || !trace || !tracePlayer) return false;
    const nextIndex = tracePlayer.getCursor() + 1;
    const frame = (await tracePlayer.getStep(nextIndex))?.pedagogy;
    if (!frame || !["condition", "comparison", "branch", "call", "phase"].includes(frame.concept)) return false;
    pendingPredictionIndex = nextIndex;
    renderPrediction(frame);
    return true;
  }

  function renderPrediction(frame) {
    predictionCard.hidden = false;
    const expression = frame.condition?.expression;
    predictionPrompt.textContent = expression ? sTr(`¿La condición «${expression}» será verdadera?`, `Will the condition “${expression}” be true?`) : sTr(`¿Este paso producirá la acción «${frame.phase?.label || frame.concept}»?`, `Will this step trigger “${sPhaseLabel(frame)}”?`);
    hintOne.textContent = sInvariant(frame, algorithmSelect?.value) || sTr("Observa el rango activo y los elementos señalados.", "Look at the active range and highlighted items.");
    hintTwo.textContent = sConditionConsequence(frame.condition) || (sEnglish() ? sStudentNarration(frame) : frame.narration?.intermediate) || sTr("Relaciona el estado actual con la línea C resaltada.", "Connect the current state to the highlighted C line.");
    predictionFeedback.textContent = sTr("El resultado permanece oculto hasta responder o continuar.", "The result stays hidden until you answer or continue.");
  }

  async function advanceWithPractice() {
    try { if (await showPredictionForNext()) return; }
    catch (error) { setMessage(error.message,false); return; }
    await tracePlayer?.step();
    setButtonsState();
  }

  async function answerPrediction(answer) {
    if (pendingPredictionIndex === null || !trace) return;
    const frame = (await tracePlayer.getStep(pendingPredictionIndex))?.pedagogy;
    const expected = predictionExpected(frame);
    const correct = Boolean(answer) === expected;
    practiceProgress.attempts += 1;
    if (correct) practiceProgress.correct += 1;
    const concept = frame?.concept || "otro";
    practiceProgress.concepts[concept] = (practiceProgress.concepts[concept] || 0) + (correct ? 1 : 0);
    savePracticeProgress();
    predictionFeedback.textContent = correct ? sTr("Correcto. Ahora observa cómo este paso confirma tu predicción.", "Correct. See how this step confirms your prediction.") : `${sTr("No coincide.", "Not quite.")} ${sConditionConsequence(frame?.condition) || (sEnglish() ? (frame && sStudentNarration(frame)) : frame?.narration?.intermediate) || sTr("Revisa el cambio mostrado.", "Review the change shown.")}`;
    pendingPredictionIndex = null;
    await tracePlayer.step();
    predictionCard.hidden = true;
    setButtonsState();
  }

  let lastMessage = "";
  function setMessage(text, success) {
    lastMessage = sRawMessage(text);
    if (!messageBox) {
      return;
    }
    messageBox.textContent = sServerMessage(text) || "";
    messageBox.className = success ? "message success" : "message error";
  }

  function updateCodeByAlgorithm() {
    renderPedagogy(null);
    const algorithmId = algorithmSelect ? algorithmSelect.value : "";
    const current = (model.algorithms || []).find((item) => item.id === algorithmId);
    const label = sAlgorithm(algorithmId, current?.label);
    if (codeTitle) {
      codeTitle.textContent = `${sTr("Código C", "C code")}: ${label}`;
    }
    const code = didacticOps[algorithmId] || model.didactic.default_operation || sTr("Contenido no disponible.", "Content unavailable.");
    if (window.InterpreterRuntime && codePanel) {
      window.InterpreterRuntime.renderCode(codePanel, code, sTr("Código C", "C code"));
    } else if (codePanel) {
      codePanel.textContent = code;
    }
    sEnhanceCodeNavigation(codePanel, functionList, hideComments, null);
  }

  function buildConsoleFromTrace(stepIndex) {
    if (!trace || !Array.isArray(trace.steps) || stepIndex < 0) {
      return [];
    }
    const lines = [];
    for (let idx = 0; idx <= Math.min(stepIndex, trace.steps.length - 1); idx += 1) {
      const step = trace.steps[idx] || {};
      const events = step.debug && Array.isArray(step.debug.console_events)
        ? step.debug.console_events
        : [];
      for (const event of events) {
        if (event != null) {
          lines.push(String(event));
        }
      }
    }
    return lines;
  }

  const tracePlayer = window.InterpreterRuntime
    ? window.CountingRuntime.createCompatiblePlayer({
      codeElement: codePanel,
      renderState: (state) => { displayedState = state; renderSortingVisualState(state, visualContainer); },
      formatStatus: sServerMessage,
      statusElement: status,
      counterElement: counter,
      retainDoneLines: true,
      onCursorChange: ({ cursor, step }) => {
        consoleLines = buildConsoleFromTrace(cursor);
        const stepStdout = trace?.steps?.[cursor]?.console_stdout;
        const stdout = cursor < 0 ? "" : typeof stepStdout === "string" ? stepStdout : consoleLines.join("");
        if (typeof trace?.console_prefix === "string" && window.ConsoleHistory) window.ConsoleHistory.publish(consoleBox, trace.console_prefix + stdout);
        else if (window.ConsoleHistory) window.ConsoleHistory.render(consoleBox, trace, cursor, stdout);
        else renderSortingConsole(consoleBox, consoleLines);
        const currentStep = step || (trace && Array.isArray(trace.steps) ? trace.steps[cursor] : null);
        displayedStep = currentStep;
        if (!trace) displayedState = null;
        if (currentStep?.state_after) {
          currentAttemptState = cursor < 0 ? currentStep.state_snapshot : currentStep.state_after;
          if (trace?.success !== false) model.visual_state = currentAttemptState;
        }
        renderCountingOutcome();
        if (trace?.trace_id) { try { window.sessionStorage.setItem("counting-cursor-"+trace.trace_id, String(cursor)); } catch (_error) { /* optional */ } }
        sEnhanceCodeNavigation(codePanel, functionList, hideComments, currentStep ? currentStep.line_index : null);
        renderPedagogy(cursor >= 0 && currentStep ? currentStep.pedagogy : null);
        if (status && trace) status.textContent = cursor < 0 ? sTr("Recorrido preparado; aún sin avanzar.", "Trace ready; not started yet.") : cursor + 1 >= window.CountingRuntime.total(trace) ? sTr("Recorrido finalizado.", "Trace complete.") : sTr("Recorrido en curso.", "Trace in progress.");
        if (cursor < 0) { renderLiveMemory(null); }
        renderAnalysis(currentStep ? currentStep.state_after : model.visual_state);
        if (progress) {
          progress.max = String(window.CountingRuntime.total(trace));
          progress.value = String(Math.max(0, cursor + 1));
          progress.disabled = !trace;
        }
        renderProgress(cursor, currentStep);
        setButtonsState();
      },
    })
    : null;

  function renderProgress(cursor, currentStep) {
    if (progressLabel) {
      const phase = sPhaseLabel(currentStep?.pedagogy) || sTr("sin fase", "no phase");
      const concept = (sEnglish() && currentStep?.pedagogy?.concept ? sConceptLabel(currentStep.pedagogy.concept) : currentStep?.pedagogy?.concept) || sTr("sin concepto", "no concept");
      progressLabel.textContent = `${sTr("Paso", "Step")} ${Math.max(0, cursor + 1)} · ${phase} · ${concept}`;
      if (announcer) announcer.textContent = `${sTr("Paso", "Step")} ${Math.max(0, cursor + 1)}. ${phase}. ${concept}.`;
    }
  }

  function setButtonsState() {
    const busy = runPending;
    const stepMode = isStepByStepEnabled();
    const hasTrace = Boolean(tracePlayer && tracePlayer.hasTrace());
    const atEnd = Boolean(tracePlayer && tracePlayer.isAtEnd());
    if (playButton) playButton.textContent = stepMode ? sTr("Preparar recorrido", "Prepare trace") : sTr("Ejecutar operación", "Run operation");
    if (stepNavigation) stepNavigation.hidden = !stepMode;
    if (countingNavigation) countingNavigation.hidden = !stepMode || !hasTrace || !["counting_sort", "binsort", "radixsort"].includes(trace?.operation_name);
    if (countingJump) countingJump.max = String(tracePlayer?.getTotalSteps() || 0);
    if (stepButton) stepButton.hidden = false;
    if (speedSlider) {
      speedSlider.disabled = busy || !stepMode;
    }
    if (prevButton) {
      prevButton.disabled = busy || !stepMode || !hasTrace || tracePlayer.getCursor() < 0;
    }
    if (stepButton) {
      stepButton.disabled = busy;
    }
    if (nextButton) nextButton.disabled = busy || !stepMode || !hasTrace || atEnd;
    if (pauseButton) pauseButton.disabled = busy || !stepMode || !tracePlayer || !tracePlayer.hasTrace();
    if (startButton) startButton.disabled = busy || !stepMode || !tracePlayer || !tracePlayer.hasTrace();
    if (endButton) endButton.disabled = busy || !stepMode || !tracePlayer || !tracePlayer.hasTrace();
    if (repeatButton) repeatButton.disabled = busy || !stepMode || !tracePlayer || !tracePlayer.hasTrace();
    [createButton, randomButton, resetButton, playButton, prepareButton, loadExampleButton, algorithmSelect, manualInput, randomSize, randomMin, randomMax].forEach(control => { if (control) control.disabled = busy; });
    if (restartExecutionButton) restartExecutionButton.disabled = busy || !hasTrace;
    if (progress) progress.disabled = busy || !hasTrace;
    ["sorting-counting-go", "sorting-counting-replay", "sorting-counting-pause"].forEach(id => { const control = sById(id); if (control) control.disabled = busy || !hasTrace; });
  }

  function setSpeed(value) {
    const parsed = Number(value);
    if (!Number.isFinite(parsed)) {
      return;
    }
    speedSetting = Math.max(-2, Math.min(2, parsed));
    speedMultiplier = speedSettingToMultiplier(speedSetting);
    if (speedValue) {
      const sign = speedSetting >= 0 ? "+" : "";
      speedValue.textContent = `${sign}${speedSetting.toFixed(2)}x (${speedMultiplier.toFixed(2)}x ${sTr("real", "actual")})`;
    }
    tracePlayer?.setSpeed(speedMultiplier);
  }

  async function postJson(url, payload) {
    const response = await fetch(url, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(payload || {}),
    });
    return response.json();
  }

  async function mutateSorting(action) {
    if (runPending) return null;
    runPending = true;
    tracePlayer?.pause(true);
    setButtonsState();
    try { return await action(); }
    catch (_error) { setMessage(sTr("No se pudo confirmar la operación. Recarga la página para recuperar el estado antes de repetirla.", "Could not confirm the operation. Reload the page to recover the state before retrying."), false); return null; }
    finally { runPending = false; setButtonsState(); }
  }

  async function createArray() {
    return mutateSorting(async () => {
    const data = await postJson(createUrl, { values: manualInput ? manualInput.value : "" });
    setMessage(data.message, Boolean(data.success));
    if (data.success) {
      trace = null;
      model.execution_trace = null;
      model.visual_state = data.visual_state;
      renderSortingVisualState(model.visual_state, visualContainer);
      history = sHistoryFromSaved(data.history); window.ConsoleHistory?.setHistory(consoleBox, data.history);
      if (typeof data.console_output === "string") consoleBox.__callerOutput = data.console_output;
      model.main_c = data.main_c;
    renderSortingHistory(history, historyBox, model.main_c);
      tracePlayer?.clear(sTr("Arreglo creado. Pulsa Ejecutar operación o Paso a paso.", "Array created. Select Run operation or Step by step."));
      renderSortingConsole(consoleBox, []);
      setButtonsState();
    }
    });
  }

  async function randomArray() {
    return mutateSorting(async () => {
    const data = await postJson(randomUrl, {
      size: randomSize ? randomSize.value : "",
      min_value: randomMin ? randomMin.value : "",
      max_value: randomMax ? randomMax.value : "",
    });
    setMessage(data.message, Boolean(data.success));
    if (data.success) {
      trace = null;
      model.execution_trace = null;
      model.visual_state = data.visual_state;
      renderSortingVisualState(model.visual_state, visualContainer);
      history = sHistoryFromSaved(data.history); window.ConsoleHistory?.setHistory(consoleBox, data.history);
      if (typeof data.console_output === "string") consoleBox.__callerOutput = data.console_output;
      model.main_c = data.main_c;
    renderSortingHistory(history, historyBox, model.main_c);
      tracePlayer?.clear(sTr("Arreglo generado. Pulsa Ejecutar operación o Paso a paso.", "Array generated. Select Run operation or Step by step."));
      renderSortingConsole(consoleBox, []);
      setButtonsState();
    }
    });
  }

  async function loadGuidedExample() {
    if (runPending) return;
    const kind = guidedExample ? guidedExample.value : "normal";
    const algorithmId = algorithmSelect ? algorithmSelect.value : "burbuja";
    const example = sResolveGuidedExample(kind, algorithmId);
    if (manualInput) manualInput.value = example.values.join(", ");
    if (exampleExplanation) { displayedExample = example; exampleExplanation.textContent = example.explanation(); }
    await createArray();
  }

  async function selectAlgorithm() {
    return mutateSorting(async () => {
    const algorithmId = algorithmSelect ? algorithmSelect.value : "";
    const data = await postJson(algorithmUrl, { algorithm_id: algorithmId });
    setMessage(data.message, Boolean(data.success));
    if (!data.success) { if (algorithmSelect) algorithmSelect.value = model.visual_state.algorithm || "burbuja"; return; }
    model.visual_state = data.visual_state;
    model.execution_trace = null;
    renderSortingVisualState(model.visual_state, visualContainer);
    if (data.success) { history = sHistoryFromSaved(data.history); window.ConsoleHistory?.setHistory(consoleBox, data.history);
      if (typeof data.console_output === "string") consoleBox.__callerOutput = data.console_output; model.main_c = data.main_c;
      renderSortingHistory(history, historyBox, model.main_c); }
    trace = null;
    updateCodeByAlgorithm();
    tracePlayer?.clear(sTr("Algoritmo cambiado. Pulsa Ejecutar operación o Paso a paso.", "Algorithm changed. Select Run operation or Step by step."));
    renderSortingConsole(consoleBox, []);
    setButtonsState();
    });
  }

  async function runSorting(finalOnly, autoPlay = true) {
    return mutateSorting(async () => {
      const algorithmId = algorithmSelect ? algorithmSelect.value : "";
      const mode = finalOnly ? "fast" : "step_by_step";
      const data = await postJson(runUrl, { mode, algorithm_id: algorithmId });
      setMessage(data.success && !finalOnly ? sTr("Recorrido preparado. El cálculo está listo; el gráfico avanzará cuando pulses Siguiente paso.", "Trace ready. Calculation is complete; the chart advances when you select Next step.") : data.message, Boolean(data.success));
      if (!data.success) {
        if (["counting_sort", "binsort", "radixsort"].includes(data.execution_trace?.operation_name) && tracePlayer) {
          model.visual_state = data.visual_state;
          model.main_c = data.main_c;
          trace = data.execution_trace;model.execution_trace=trace;
          try { window.sessionStorage.setItem("counting-step-mode-"+trace.trace_id,String(isStepByStepEnabled())); } catch (_error) { /* optional */ }
          tracePlayer.loadTrace(trace);
          if (finalOnly) await tracePlayer.seek(tracePlayer.getTotalSteps()-1);
          renderCountingOutcome();setButtonsState();
        }
        return;
      }
      history = sHistoryFromSaved(data.history); window.ConsoleHistory?.setHistory(consoleBox, data.history);
      if (typeof data.console_output === "string") consoleBox.__callerOutput = data.console_output;
      model.main_c = data.main_c;
    renderSortingHistory(history, historyBox, model.main_c);
      model.visual_state = data.visual_state;
      trace = data.execution_trace || null;
      model.execution_trace = trace;
      if (["counting_sort", "binsort", "radixsort"].includes(trace?.operation_name)) { try { window.sessionStorage.setItem("counting-step-mode-"+trace.trace_id,String(isStepByStepEnabled())); } catch (_error) { /* optional */ } }
      renderAnalysis(data.visual_state);
      if (finalOnly && ["intercambio", "seleccion", "insercion", "burbuja", "shell", "quicksort", "mergesort", "heapsort", "counting_sort", "binsort", "radixsort"].includes(algorithmId) && trace && tracePlayer) {
        tracePlayer.loadTrace(trace);
        await tracePlayer.seek(tracePlayer.getTotalSteps() - 1);
        setButtonsState();
        return;
      }
      if (finalOnly) {
        trace = null;
        tracePlayer?.clear(sTr("Modo rápido: se aplicó el resultado final.", "Fast mode: applied the final result."));
        renderSortingVisualState(data.visual_state, visualContainer);
        renderSortingConsole(consoleBox, []);
        setButtonsState();
        return;
      }
      if (!trace || !tracePlayer) {
        renderSortingVisualState(data.visual_state, visualContainer);
        renderSortingConsole(consoleBox, []);
        setButtonsState();
        return;
      }
      tracePlayer.loadTrace(trace);
      sEnhanceCodeNavigation(codePanel, functionList, hideComments, null);
      if (autoPlay) await tracePlayer.playFromStart();
      setButtonsState();
    });
  }

  async function resetSorting() {
    if (runPending) return;
    if (!window.confirm(sTr("¿Restablecer los datos, el algoritmo y el historial de esta sesión?", "Reset the data, algorithm, and history for this session?"))) return;
    return mutateSorting(async () => {
      const data = await postJson(resetUrl, {});
      setMessage(data.message, Boolean(data.success));
      if (!data.success) return;
      window.ConsoleHistory?.reset(consoleBox);
      if (typeof consoleBox.__callerOutput === "string") consoleBox.__callerOutput = typeof data.console_output === "string" ? data.console_output : "";
      trace = null;
      model.execution_trace = null;
      model.visual_state = data.visual_state;
      currentAttemptState = null;
      pendingPredictionIndex = null;
      if (predictionCard) predictionCard.hidden = true;
      if (algorithmSelect) algorithmSelect.value = data.visual_state.algorithm || "burbuja";
      if (manualInput) manualInput.value = "";
      history = sHistoryFromSaved(data.history || []);
      model.main_c = data.main_c;
      tracePlayer?.clear(sTr("Prepara datos y pulsa Ejecutar operación o Paso a paso.", "Prepare your data and select Run operation or Step by step."));
      updateCodeByAlgorithm();
      renderPedagogy(null);
      renderCountingOutcome();
      renderSortingVisualState(model.visual_state, visualContainer);
      renderSortingHistory(history, historyBox, model.main_c);
      renderSortingConsole(consoleBox, []);
      setButtonsState();
    });
  }

  function fillAlgorithmSelect() {
    if (!algorithmSelect) {
      return;
    }
    const options = Array.isArray(model.algorithms) ? model.algorithms : [];
    algorithmSelect.innerHTML = options
      .map((item) => `<option value="${sEscape(item.id)}">${sEscape(sAlgorithm(item.id, item.label))}</option>`)
      .join("");
    const selected = model.visual_state && model.visual_state.algorithm ? String(model.visual_state.algorithm) : "burbuja";
    algorithmSelect.value = selected;
    if (compareLeft && compareRight) {
      compareLeft.innerHTML = algorithmSelect.innerHTML;
      compareRight.innerHTML = algorithmSelect.innerHTML;
      compareLeft.value = "burbuja";
      compareRight.value = "insercion";
    }
  }

  function comparisonStep(side, cursor, concept, occurrence = 1) {
    const steps = side?.trace?.steps || [];
    if (!steps.length) return null;
    if (concept) {
      const matches = steps.filter((step) => step.pedagogy?.concept === concept);
      return matches[Math.min(Math.max(occurrence - 1, 0), matches.length - 1)] || steps[Math.min(cursor, steps.length - 1)];
    }
    return steps[Math.min(cursor, steps.length - 1)];
  }

  function renderComparisonSide(side, step, viewId, analysisId, titleId) {
    const state = step?.state_after || side?.trace?.final_state || {};
    const items = Array.isArray(state.items) ? state.items : [];
    const view = sById(viewId);
    const analysis = sById(analysisId);
    const title = sById(titleId);
    if (title) title.textContent = sAlgorithm(side.algorithm);
    if (view) view.innerHTML = `<div class="sorting-compare-array">${items.map((value) => `<span>${sEscape(value)}</span>`).join("")}</div><p>${sEscape(sPhaseLabel(step?.pedagogy) || sTr("Resultado", "Result"))}</p>`;
    const metrics = state.metrics || side.result?.metrics || {};
    const theory = side.trace?.theory_profile || {};
    if (analysis) analysis.innerHTML = `<div class="sorting-compare-analysis"><strong>${sTr("Observado", "Observed")}:</strong> ${metrics.comparisons || 0} ${sTr("comparaciones", "comparisons")}, ${metrics.swaps || 0} ${sTr("intercambios", "swaps")}, ${metrics.moves || 0} ${sTr("movimientos", "moves")}.<br><strong>${sTr("Teoría", "Theory")}:</strong> ${sTr("mejor", "best")} ${sEscape(sTheory(theory.best))}, ${sTr("promedio", "average")} ${sEscape(sTheory(theory.average))}, ${sTr("peor", "worst")} ${sEscape(sTheory(theory.worst))}, ${sTr("memoria", "memory")} ${sEscape(sTheory(theory.memory))}, ${sTr("estable", "stable")} ${theory.stable ? sTr("sí", "yes") : "no"}, in-place ${theory.in_place ? sTr("sí", "yes") : "no"}.</div>`;
  }

  let comparisonVersion = 0;
  async function renderComparisonCursor() {
    try {
    if (!comparison || !compareProgress) return;
    const cursor = Math.max(0, Number(compareProgress.value) - 1);
    const version = ++comparisonVersion;
    const ownedComparison = comparison;
    const leftTrace = ownedComparison.left.trace, rightTrace = ownedComparison.right.trace;
    const leftRaw = await window.CountingRuntime.frame(leftTrace, Math.min(cursor,window.CountingRuntime.total(leftTrace)-1));
    const concept = compareSync?.value === "concept" ? leftRaw?.pedagogy?.concept : null;
    const occurrence = concept ? (leftRaw.concept_occurrence || leftTrace.steps.slice(0,cursor+1).filter((step)=>step.pedagogy?.concept===concept).length) : 1;
    const leftStep = leftRaw;
    const rightStep = concept ? (await window.CountingRuntime.locate(rightTrace,concept,occurrence)) || await window.CountingRuntime.frame(rightTrace,Math.min(cursor,window.CountingRuntime.total(rightTrace)-1)) : await window.CountingRuntime.frame(rightTrace,Math.min(cursor,window.CountingRuntime.total(rightTrace)-1));
    if (version !== comparisonVersion || ownedComparison !== comparison) return;
    renderComparisonSide(comparison.left, leftStep, "sorting-compare-left-view", "sorting-compare-left-analysis", "sorting-compare-left-title");
    renderComparisonSide(comparison.right, rightStep, "sorting-compare-right-view", "sorting-compare-right-analysis", "sorting-compare-right-title");
    if (compareConclusion) {
      const leftMetrics = comparison.left.result.metrics;
      const rightMetrics = comparison.right.result.metrics;
      const fewer = leftMetrics.comparisons === rightMetrics.comparisons ? sTr("Ambos realizaron igual número de comparaciones", "Both made the same number of comparisons") : leftMetrics.comparisons < rightMetrics.comparisons ? sTr(`${comparison.left.algorithm} realizó menos comparaciones`, `${sAlgorithm(comparison.left.algorithm)} made fewer comparisons`) : sTr(`${comparison.right.algorithm} realizó menos comparaciones`, `${sAlgorithm(comparison.right.algorithm)} made fewer comparisons`);
      compareConclusion.textContent = sTr(`${fewer} en esta entrada. Es una observación particular: una sola entrada no demuestra la complejidad general.`, `${fewer} for this input. This is one observation: a single input does not establish the general complexity.`);
    }
    } catch (error) { setMessage(error.message,false); }
  }

  async function prepareComparison() {
    const frozenInput = manualInput?.value || (model.visual_state?.items || []).join(",");
    const data = await postJson(compareUrl, { values: frozenInput, left_algorithm: compareLeft?.value, right_algorithm: compareRight?.value });
    if (!data.success) { setMessage(data.message, false); return; }
    comparison = data;
    if (compareInput) compareInput.textContent = `${sTr("Entrada inmutable", "Fixed input")}: [${data.input.join(", ")}]`;
    compareProgress.disabled = false;
    compareProgress.min = "1";
    compareProgress.max = String(Math.max(window.CountingRuntime.total(data.left.trace), window.CountingRuntime.total(data.right.trace)));
    compareProgress.value = "1";
    renderComparisonCursor();
  }

  sById("sorting-counting-go")?.addEventListener("click", async () => { await tracePlayer?.seek(Number(countingJump.value)-1); setButtonsState(); });
  sById("sorting-counting-replay")?.addEventListener("click", async () => { await tracePlayer?.play(); setButtonsState(); });
  sById("sorting-counting-pause")?.addEventListener("click", () => { tracePlayer?.pause(); setButtonsState(); });
  createButton?.addEventListener("click", createArray);
  randomButton?.addEventListener("click", randomArray);
  algorithmSelect?.addEventListener("change", selectAlgorithm);
  playButton?.addEventListener("click", async () => {
    await runSorting(!isStepByStepEnabled(), false);
  });

  prepareButton?.addEventListener("click", async () => runSorting(false, false));
  pauseButton?.addEventListener("click", () => { tracePlayer?.pause(); setButtonsState(); });
  startButton?.addEventListener("click", () => { tracePlayer?.seek(-1); setButtonsState(); });
  endButton?.addEventListener("click", () => { if (tracePlayer) tracePlayer.seek(tracePlayer.getTotalSteps() - 1); setButtonsState(); });
  repeatButton?.addEventListener("click", async () => { if (!tracePlayer) return; await tracePlayer.seek(-1); await tracePlayer.play(); setButtonsState(); });
  restartExecutionButton?.addEventListener("click", () => { tracePlayer?.reset(); setButtonsState(); });
  stepButton?.addEventListener("click", () => {
    stepToggle.checked = !stepToggle.checked;
    stepToggle.dispatchEvent(new Event("change"));
  });

  nextButton?.addEventListener("click", async () => {
    if (!tracePlayer?.hasTrace()) return;
    await advanceWithPractice();
  });
  prevButton?.addEventListener("click", () => {
    if (!isStepByStepEnabled()) {
      return;
    }
    tracePlayer?.prev();
    setButtonsState();
  });
  stepToggle?.addEventListener("change", () => {
    if (["counting_sort", "binsort", "radixsort"].includes(trace?.operation_name)) { try { window.sessionStorage.setItem("counting-step-mode-"+trace.trace_id,String(isStepByStepEnabled())); } catch (_error) { /* optional */ } }
    stepButton.textContent = isStepByStepEnabled() ? sTr("Cerrar paso a paso", "Exit step-by-step mode") : sTr("Paso a paso", "Step by step");
    stepButton.setAttribute("aria-pressed", String(isStepByStepEnabled()));
    tracePlayer?.pause(true);
    if (tracePlayer?.hasTrace()) tracePlayer.seek(isStepByStepEnabled() ? -1 : tracePlayer.getTotalSteps() - 1);
    setButtonsState();
  });
  if (stepToggle) { stepToggle.checked = false; stepToggle.hidden = true; }
  prevButton.textContent = sTr("Paso anterior", "Previous step");
  nextButton.textContent = sTr("Siguiente paso", "Next step");
  setButtonsState();
  resetButton?.addEventListener("click", resetSorting);
  speedSlider?.addEventListener("input", () => setSpeed(speedSlider.value));
  progress?.addEventListener("input", () => { tracePlayer?.seek(Number(progress.value) - 1); setButtonsState(); });
  document.querySelectorAll("[data-prediction]").forEach((button) => button.addEventListener("click", () => answerPrediction(button.dataset.prediction === "true")));
  predictionSkip?.addEventListener("click", async () => { pendingPredictionIndex = null; predictionCard.hidden = true; await tracePlayer?.step(); setButtonsState(); });
  progressReset?.addEventListener("click", () => { practiceProgress = { attempts: 0, correct: 0, concepts: {} }; savePracticeProgress(); });
  practiceMode?.addEventListener("change", () => { if (!practiceMode.checked) { pendingPredictionIndex = null; predictionCard.hidden = true; } });
  compareRun?.addEventListener("click", prepareComparison);
  compareProgress?.addEventListener("input", renderComparisonCursor);
  compareSync?.addEventListener("change", renderComparisonCursor);
  exportImage?.addEventListener("click", async () => {
    if (exportImage.disabled) return;

    exportImage.disabled = true;
    exportImage.setAttribute("aria-busy", "true");
    try {
      const exported = await window.InterpreterRuntime.exportVisualStateAsJpg({
        target: sById("sorting-visual-region"), quality: 0.9, scale: 1,
        onProgress: (message) => { exportImage.textContent = sServerMessage(message); },
      });
      window.InterpreterRuntime.downloadJpg(exported.dataUrl, exported.suggestedName);
      setMessage(sTr("Captura JPG preparada; revisa las descargas del navegador.", "JPG snapshot ready; check your browser downloads."), true);
    } catch (error) { setMessage(error.message || sTr("No se pudo exportar la captura.", "Could not export the snapshot."), false); }
    finally {
      exportImage.disabled = false;
      exportImage.removeAttribute("aria-busy");
      exportImage.textContent = sTr("Exportar captura JPG", "Export JPG snapshot");
    }
  });
  exportSummary?.addEventListener("click", async () => {
    const summary = { schema: "sorting-learning-summary/v1", algorithm: algorithmSelect?.value, input: manualInput?.value, cursor: tracePlayer?.getCursor() ?? -1, total_steps: tracePlayer?.getTotalSteps() ?? 0, state: model.visual_state, theory: trace?.theory_profile || null, practice: practiceProgress, main_c: model.main_c };
    if (trace?.success === false) Object.assign(summary,{accepted_state:model.visual_state,attempt_state:currentAttemptState,success:false,error:trace.error,native_status:trace.native_status});
    if (window.CountingRuntime.isPaged(trace) || trace?.success === false && ["counting_sort", "binsort", "radixsort"].includes(trace?.operation_name)) {
      try {
        const response = await fetch(trace.export_url, { credentials:"same-origin", cache:"no-store" });
        const data = await response.json();
        if (!response.ok || !data.success) throw new Error(data.message || sTr("No se pudo exportar Counting.", "Could not export the Counting sort trace."));
        summary.counting_trace = data.compact_trace;
      } catch (error) { setMessage(error.message,false); return; }
    }
    const url = URL.createObjectURL(new Blob([JSON.stringify(summary, null, 2)], { type: "application/json" }));
    const link = document.createElement("a"); link.href = url; link.download = `ordenamiento-${summary.algorithm || "resumen"}.json`; link.click(); URL.revokeObjectURL(url);
  });
  document.addEventListener("keydown", async (event) => {
    if (runPending) return;
    if (!event.altKey || event.ctrlKey || event.metaKey) return;
    const key = event.key.toLowerCase();
    if (key === "arrowright") { event.preventDefault(); await advanceWithPractice(); }
    else if (key === "arrowleft") { event.preventDefault(); tracePlayer?.prev(); }
    else if (key === "home") { event.preventDefault(); tracePlayer?.seek(-1); }
    else if (key === "end") { event.preventDefault(); if (tracePlayer) tracePlayer.seek(tracePlayer.getTotalSteps() - 1); }
    else if (key === "p") { event.preventDefault(); tracePlayer?.pause(); }
    else if (key === "r") { event.preventDefault(); if (tracePlayer?.isAtEnd()) tracePlayer.seek(-1); await tracePlayer?.play(); }
    setButtonsState();
  });
  hideComments?.addEventListener("change", () => sEnhanceCodeNavigation(codePanel, functionList, hideComments, null));
  learningLevel?.addEventListener("change", applyLearningLevel);
  guidedExample?.addEventListener("change", () => {
    const example = sResolveGuidedExample(guidedExample.value, algorithmSelect ? algorithmSelect.value : "burbuja");
    if (exampleExplanation) { displayedExample = example; exampleExplanation.textContent = example.explanation(); }
  });
  loadExampleButton?.addEventListener("click", loadGuidedExample);

  document.addEventListener("visualstruct:locale-change", () => {
    // Repaint only presentation. No request, replay, seek, code rendering or session mutation.
    const strategy = sById("sorting-strategy-view");
    const focusedCount = document.activeElement?.matches("[data-count-window-index]");
    const countInputValue = focusedCount ? document.activeElement.value : null;
    for (const select of [algorithmSelect, compareLeft, compareRight]) {
      for (const option of select?.options || []) {
        const original = (model.algorithms || []).find((item) => item.id === option.value)?.label;
        if (original) option.textContent = sAlgorithm(option.value, original);
      }
    }
    const link = document.querySelector('[data-vs-static="sorting-method-help"]');
    if (link) {
      const url = new URL(link.href);
      url.searchParams.set("lang", sEnglish() ? "en" : "es");
      link.href = url.href;
    }
    const label = (model.algorithms || []).find((item) => item.id === algorithmSelect?.value);
    if (codeTitle && label) codeTitle.textContent = `${sTr("Código C", "C code")}: ${sAlgorithm(label.id, label.label)}`;
    if (status) {
      const original = sRawMessage(status.textContent);
      status.textContent = sEnglish() ? sServerMessage(original) : original;
    }
    if (messageBox && lastMessage) messageBox.textContent = sServerMessage(lastMessage);
    if (stepButton) stepButton.textContent = isStepByStepEnabled()
      ? sTr("Cerrar paso a paso", "Exit step-by-step mode") : sTr("Paso a paso", "Step by step");
    if (prevButton) prevButton.textContent = sTr("Paso anterior", "Previous step");
    if (nextButton) nextButton.textContent = sTr("Siguiente paso", "Next step");
    if (speedValue) {
      const sign = speedSetting >= 0 ? "+" : "";
      speedValue.textContent = `${sign}${speedSetting.toFixed(2)}x (${speedMultiplier.toFixed(2)}x ${sTr("real", "actual")})`;
    }
    if (exportImage && exportImage.getAttribute("aria-busy") !== "true") exportImage.textContent = sTr("Exportar captura JPG", "Export JPG snapshot");
    if (exampleExplanation && displayedExample) exampleExplanation.textContent = displayedExample.explanation();
    renderSortingVisualState(displayedState || model.visual_state, visualContainer);
    if (focusedCount) { const input = strategy?.querySelector("[data-count-window-index]"); if (input) { input.value = countInputValue; input.focus({preventScroll: true}); } }
    renderSortingHistory(history, historyBox, model.main_c);
    renderPedagogy(currentPedagogy);
    renderCountingOutcome();
    renderAnalysis(displayedStep?.state_after || model.visual_state);
    renderProgress(tracePlayer?.getCursor() ?? -1, displayedStep);
    // Existing replay cursor, canonical C lines, stdout, in-flight trace, comparison inputs and history stay intact.
    setButtonsState();
    if (conceptProgress) conceptProgress.textContent = `${practiceProgress.attempts} ${sTr("intentos", "attempts")} · ${practiceProgress.correct} ${sTr("aciertos", "correct")}`;
    if (pendingPredictionIndex !== null && tracePlayer) {
      const index = pendingPredictionIndex, ownedTrace = trace;
      tracePlayer.getStep(index).then((step) => {
        if (ownedTrace === trace && index === pendingPredictionIndex && step?.pedagogy) renderPrediction(step.pedagogy);
      }).catch(() => { /* keep the current prediction rather than mutating the trace */ });
    }
    if (comparison) {
      if (compareInput) compareInput.textContent = `${sTr("Entrada inmutable", "Fixed input")}: [${comparison.input.join(", ")}]`;
      renderComparisonCursor();
    }
  });

  sInitResponsiveWorkspace();
  if (learningLevel) {
    try { learningLevel.value = window.sessionStorage.getItem("sorting-learning-level") || "intermediate"; } catch (_error) { learningLevel.value = "intermediate"; }
  }
  applyLearningLevel();
  savePracticeProgress();
  fillAlgorithmSelect();
  updateCodeByAlgorithm();
  renderSortingVisualState(model.visual_state, visualContainer);
  renderSortingHistory(history, historyBox, model.main_c);
  renderSortingConsole(consoleBox, []);
  if (exportImage) exportImage.textContent = sTr("Exportar captura JPG", "Export JPG snapshot");
  if (speedSlider) {
    if (window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches) speedSlider.value = "-2";
    setSpeed(speedSlider.value);
  }
  if (model.execution_trace) {
    trace = model.execution_trace;
    let savedCursor = -1;
    if (stepToggle) stepToggle.checked = model.execution_mode === "step_by_step";
    try {
      savedCursor = Number(window.sessionStorage.getItem("counting-cursor-"+trace.trace_id) ?? -1);
      const savedMode = window.sessionStorage.getItem("counting-step-mode-"+trace.trace_id);
      if (savedMode !== null && stepToggle) stepToggle.checked = savedMode === "true";
    } catch (_error) { /* optional */ }
    if (!isStepByStepEnabled()) savedCursor = window.CountingRuntime.total(trace)-1;
    tracePlayer?.loadTrace(trace);
    tracePlayer?.seek(savedCursor);
  }
  // Restored mode must expose the same caption and pressed state as a toggle.
  stepButton.textContent = isStepByStepEnabled() ? sTr("Cerrar paso a paso", "Exit step-by-step mode") : sTr("Paso a paso", "Step by step");
  stepButton.setAttribute("aria-pressed", String(isStepByStepEnabled()));
  setButtonsState();
}


// Presentation-only classroom v1; existing render targets retain their identity.
function sortingMountClassroomView() {
  if (!window.ClassroomView) return;
  const root = document.querySelector(".sorting-primary-workspace");
  if (!root) return;
  const toolbar = document.querySelector(".sorting-execution-controls");
  if (toolbar) {
    toolbar.classList.add("classroom-execution-controls");
    ["sorting-sim-counter", "sorting-sim-status"].forEach(id => {
      const node = document.getElementById(id); if (node) toolbar.appendChild(node);
    });
  }
  document.getElementById("sorting-code-region")?.classList.add("classroom-code");
  // Preserve the technical panel marker for the shared visibility control.
  const history = document.getElementById("sorting-action-history");
  const consoleNode = document.getElementById("sorting-printf-console");
  const record = document.getElementById("sorting-tad-record");
  const results = [
    {label:sTr("Consola C (printf)", "C console (printf)"),copyLabel:"Copiar salida",panel:consoleNode?.closest("section"),code:consoleNode,getText:()=>consoleNode?.dataset.consoleCopy || ""},
    {label:sTr("main.c del historial", "main.c from history"),panel:history?.parentElement,code:history,getText:()=>history?.dataset.rawCode || ""},
    {label:sTr("Estructura del TAD", "ADT structure"),panel:record?.parentElement,code:record,getText:()=>record?.dataset.rawCode ?? record?.textContent ?? ""}
  ];
  results.forEach(entry=>{
    // Result panels remain technical; shared presentation owns visibility.
    for(let node=entry.panel?.parentElement;node && node.tagName!=="ARTICLE";node=node.parentElement) {
      node.classList.remove("seq-pilot-collapsed");
      node.hidden = false;
      if(node.tagName==="DETAILS") node.open=true;
    }
  });
  window.ClassroomView.mount({root,visual:"#sorting-visual-region",stage:"#sorting-visual-state",code:"#sorting-code",memory:["#sorting-live-memory"],results,key:"sorting"});
  document.addEventListener("visualstruct:locale-change", () => {
    const labels = [sTr("Consola C (printf)", "C console (printf)"), sTr("main.c del historial", "main.c from history"), sTr("Estructura del TAD", "ADT structure")];
    if (history) {
      const tabs = history.closest(".classroom-results")?.querySelectorAll(".classroom-result-tabs [role=tab]");
      tabs?.forEach((tab, i) => { if (labels[i]) tab.textContent = labels[i]; });
    }
  });
}

document.addEventListener("DOMContentLoaded", () => {
  if (window.SORTING_VIEW_MODEL) {
    initSortingPage(window.SORTING_VIEW_MODEL);
    sortingMountClassroomView();
  }
});
