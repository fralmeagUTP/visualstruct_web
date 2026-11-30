/* Convenience queue only. Every mutation remains an existing, unitary TAD call. */
(function (root) {
  'use strict';
  const operations = Object.freeze({stack:'apilar', queue:'encolar', linked_list:'insertar_final', circular_list:'insertar_final', abb:'insertar', avl:'insertar', red_black:'insertar', binary_heap:'insertar'});
  const locale = () => root.document?.documentElement?.dataset?.vsLocale === 'en' ? 'en' : 'es';
  const tr = (es,en) => locale()==='en' ? en : es;
  const unique = new Set(['abb','avl','red_black']);
  function parse(text, structure, existing = [], language = locale()) {
    const inLang = (es,en) => language==='en' ? en : es;
    const parts = String(text).split(',');
    const errors = [], values = [], seen = new Set(existing.map(Number));
    if (parts.length > 50) errors.push(inLang('Máximo 50 valores por lote; divide la lista.','Maximum 50 values per batch; split the list.'));
    parts.forEach((raw, index) => {
      const token = raw.trim(), position = index + 1;
      if (!token) { errors.push(inLang(`Posición ${position}: falta un valor${index === parts.length - 1 && parts.length > 1 ? ' (coma final)' : ''}.`,`Position ${position}: a value is missing${index === parts.length - 1 && parts.length > 1 ? ' (trailing comma)' : ''}.`)); return; }
      if (!/^[+-]?\d+$/.test(token)) { errors.push(inLang(`Posición ${position}: «${token}» no es un entero decimal.`,`Position ${position}: “${token}” is not a decimal integer.`)); return; }
      const value = Number(token);
      if (!Number.isSafeInteger(value) || value < -2147483648 || value > 2147483647) { errors.push(inLang(`Posición ${position}: fuera del rango int32.`,`Position ${position}: outside the int32 range.`)); return; }
      if (unique.has(structure) && seen.has(value)) errors.push(inLang(`Posición ${position}: ${value} está repetido en la lista o ya existe en el árbol; este TAD no admite duplicados.`,`Position ${position}: ${value} is duplicated in this list or already in the tree. This ADT does not allow duplicates.`));
      seen.add(value); values.push(value);
    });
    return {values, errors, valid: errors.length === 0};
  }
  // No polling and no mutation retry. Each next() is an explicit transition.
  function createQueue(adapter, notify = () => {}) {
    const s = {phase:'idle', values:[], index:0, confirmed:0, mode:'normal', stopRequested:false, playing:false, message:'', messageEn:''};
    let busy = false, playGeneration = 0, batchGeneration = 0;
    const active = () => ['request','trace','uncertain'].includes(s.phase);
    const emit = () => notify({...s, values:s.values.slice(), busy, active:active()});
    function finish(phase, message, messageEn) { s.phase=phase; s.playing=false; s.message=message; s.messageEn=messageEn; emit(); }
    function finishTrace() { adapter.player?.pause(true); if (s.mode === 'step' && adapter.player?.hasTrace()) adapter.player.seek(adapter.player.getTotalSteps()-1); }
    async function send(generation = batchGeneration) {
      if (generation !== batchGeneration || busy || s.stopRequested || s.index >= s.values.length) return;
      busy=true; s.phase='request'; s.message='Esperando confirmación del servidor…'; s.messageEn='Waiting for the server to confirm…'; emit();
      let data;
      try { data=await adapter.execute(s.values[s.index], s.mode === 'normal'); } catch (_) { data=null; }
      busy=false;
      if (!data || typeof data.success !== 'boolean') {
        finish('uncertain', `Respuesta incierta para el valor ${s.index+1} (${s.values[s.index]}). Confirmados: ${s.confirmed}. No se reintentará; se descartaron los pendientes. Recarga para consultar estado e historial antes de decidir qué falta.`, `Response uncertain for value ${s.index+1} (${s.values[s.index]}). Confirmed: ${s.confirmed}. It will not retry; remaining values were discarded. Reload state and history to determine what is still needed.`); return;
      }
      if (!data.success) {
        if (data.execution_trace?.execution_started === true) finishTrace();
        finish('failed', `Se detuvo en el valor ${s.index+1}: ${data.message || 'operación rechazada'}. Confirmados: ${s.confirmed}; pendientes descartados. No se deshace lo anterior.`, `Stopped at value ${s.index+1}: the server rejected this operation. Confirmed: ${s.confirmed}; remaining values discarded. Earlier operations are not undone.${data.message ? ' Original server message (Spanish): '+data.message : ''}`); return;
      }
      s.confirmed++;
      if (s.stopRequested) { finishTrace(); finish('stopped', `Detenido: ${s.confirmed} operaciones confirmadas; ${s.values.length-s.confirmed} pendientes descartadas. La operación aceptada se conserva.`, `Stopped: ${s.confirmed} confirmed; ${s.values.length-s.confirmed} discarded. The accepted operation is preserved.`); return; }
      if (s.mode === 'step' && adapter.player?.getTotalSteps() > 0) {
        adapter.player.reset(); s.phase='trace'; s.message='Operación ya aceptada. Navega su traza; al finalizar, confirma Siguiente valor.'; s.messageEn='The operation has been accepted. Step through its trace, then confirm Next value when finished.'; emit();
      } else {
        s.index++;
        if (s.index === s.values.length) finish('done', `Completado: ${s.confirmed} de ${s.values.length} operaciones confirmadas, en el orden indicado.`, `Completed: ${s.confirmed} of ${s.values.length} operations confirmed in the requested order.`);
        else { s.phase='trace'; emit(); await new Promise(resolve => setTimeout(resolve, 0)); if (generation === batchGeneration && !s.stopRequested) await send(generation); }
      }
    }
    return {
      state: () => ({...s, busy, active:active()}),
      async start(values, mode) {
        if (active() || busy || !values.length) return;
        Object.assign(s,{values:values.slice(), index:0, confirmed:0, mode, stopRequested:false, playing:false, message:'', messageEn:''});
        batchGeneration++; adapter.player?.pause(true); await send(batchGeneration);
      },
      async next() {
        if (busy || s.phase !== 'trace' || s.mode !== 'step' || s.playing) return;
        if (!adapter.player.isAtEnd()) { busy=true; emit(); await adapter.player.step(); busy=false; if(s.stopRequested) { finishTrace(); finish('stopped', `Detenido: ${s.confirmed} operaciones confirmadas; ${s.values.length-s.confirmed} pendientes descartadas.`, `Stopped: ${s.confirmed} operations confirmed; ${s.values.length-s.confirmed} discarded.`); } else emit(); return; }
        s.index++;
        if (s.index === s.values.length) finish('done', `Completado: ${s.confirmed} de ${s.values.length} operaciones confirmadas.`, `Completed: ${s.confirmed} of ${s.values.length} operations confirmed.`);
        else await send();
      },
      prev() { if (busy || s.phase !== 'trace' || s.mode !== 'step' || s.playing) return; adapter.player.prev(); emit(); },
      async play() {
        if (busy || s.phase !== 'trace' || s.mode !== 'step' || s.playing || adapter.player.isAtEnd()) return;
        const generation=++playGeneration; s.playing=true; emit(); await adapter.player.play(); if(generation===playGeneration) { s.playing=false; emit(); }
      },
      pause() { playGeneration++; adapter.player?.pause(true); s.playing=false; emit(); },
      stop() {
        if (!active() || s.phase === 'uncertain') return;
        playGeneration++; s.stopRequested=true; s.playing=false; adapter.player?.pause(true);
        if (busy) { s.message='Deteniendo después de la operación en curso; no se enviarán más valores.'; s.messageEn='Stopping after the current operation; no further values will be sent.'; emit(); return; }
        finishTrace(); finish('stopped', `Detenido: ${s.confirmed} operaciones confirmadas; ${s.values.length-s.confirmed} pendientes descartadas. La operación aceptada se conserva.`, `Stopped: ${s.confirmed} confirmed; ${s.values.length-s.confirmed} discarded. The accepted operation is preserved.`);
      },
    };
  }
  async function fetchUnit(url, options) {
    const controller = new AbortController();
    const timer = setTimeout(() => controller.abort(), 30000);
    try {
      const response=await fetch(url, {...options, signal:controller.signal});
      // Read body within the same timeout. A broken response is always uncertain.
      const data=await response.json();
      if (!response.ok && typeof data.success !== 'boolean') throw new Error('Respuesta incierta');
      return {json:async()=>data};
    } finally { clearTimeout(timer); }
  }
  function mount(adapter) {
    const operation = operations[adapter.model.id];
    if (!operation || !adapter.player) return null;
    const panel=document.createElement('details'); panel.id='multiple-input'; panel.className='multiple-input';
    panel.innerHTML=`<summary>Agregar varios valores · lote independiente</summary><p id="multiple-rule"></p>
      <label for="multiple-values">Valores separados por comas (máximo 50)</label>
      <input id="multiple-values" type="text" placeholder="50,25,75,12,37" autocomplete="off" aria-describedby="multiple-preview multiple-rule">
      <p id="multiple-preview" role="status"></p>
      <div class="actions"><button id="multiple-load" class="btn" type="button">Cargar valores</button><button id="multiple-step" class="btn secondary" type="button">Agregar lote paso a paso</button></div>
      <div id="multiple-controls" hidden class="actions"><button id="multiple-prev" class="btn secondary" type="button">Paso anterior</button><button id="multiple-next" class="btn" type="button">Siguiente paso</button><button id="multiple-play" class="btn" type="button">Reproducir traza</button><button id="multiple-pause" class="btn secondary" type="button">Pausar</button><button id="multiple-stop" class="btn secondary" type="button">Detener lote</button></div>
      <p id="multiple-status" role="status" aria-live="polite"></p><button id="multiple-reconcile" type="button" class="btn secondary" hidden>Recargar estado e historial (sin reintentar)</button>
      <small>Una llamada al TAD por valor. Detener conserva la operación ya aceptada y descarta pendientes; no deshace el lote. No uses otra pestaña de esta sesión para modificar el mismo TAD durante la carga.</small>`;
    adapter.form.insertAdjacentElement('afterend', panel);
    const el=id=>panel.querySelector('#multiple-'+id), input=el('values');
    function paintLabels() {
      panel.lang = locale();
      const captions = {
        "summary":["Agregar varios valores · lote independiente","Add multiple values · separate batch"],
        "label":["Valores separados por comas (máximo 50)","Comma-separated values (maximum 50)"],
        "#multiple-load":["Cargar valores","Load values"],
        "#multiple-step":["Agregar lote paso a paso","Add batch step by step"],
        "#multiple-prev":["Paso anterior","Previous step"],
        "#multiple-play":["Reproducir traza","Play trace"],
        "#multiple-pause":["Pausar","Pause"],
        "#multiple-stop":["Detener lote","Stop batch"],
        "#multiple-reconcile":["Recargar estado e historial (sin reintentar)","Reload state and history (without retrying)"],
        "small":["Una llamada al TAD por valor. Detener conserva la operación ya aceptada y descarta pendientes; no deshace el lote. No uses otra pestaña de esta sesión para modificar el mismo TAD durante la carga.","One ADT call per value. Stop preserves the accepted call and discards pending values; it does not undo the batch. Do not modify this ADT in another tab of the same session during loading."],
      };
      for (const [selector,pair] of Object.entries(captions)) panel.querySelector(selector).textContent=tr(...pair);
      const rule = operation==='insertar_final' ? tr('Se agrega al final, en el orden escrito. ','Values are appended in the order entered. ')
        : operation==='apilar' ? tr('Se apila en el orden escrito; el último queda en el tope. ','Values are pushed in the order entered; the last value is on top. ')
        : operation==='encolar' ? tr('Se encola en el orden escrito. ','Values are enqueued in the order entered. ')
        : tr('Se inserta en el orden escrito. ','Values are inserted in the order entered. ');
      el('rule').textContent=rule+(unique.has(adapter.model.id) ?
        tr('Este árbol no admite duplicados.','This tree does not allow duplicates.') :
        tr('Este TAD permite valores repetidos.','This ADT allows repeated values.'));
    }
    let locked=false, submittedInput=false, priorSelection=null;
    function restoreIndividualForm() {
      if (!priorSelection) return;
      const saved=priorSelection; priorSelection=null;
      if (saved.operation && saved.operation!==operation) adapter.select(saved.operation);
      const field=adapter.form.querySelector?.('input[name="value"]');
      if (field) { field.value=''; field.dispatchEvent(new Event('input',{bubbles:true})); }
      adapter.sync?.();
    }
    const disabledBefore=new Map();
    function lock(value) {
      if (value===locked) return; locked=value;
      if (value) {
        document.querySelectorAll('button,input,select,textarea').forEach(node=>{if(!panel.contains(node)){disabledBefore.set(node,node.disabled);node.disabled=true;}});
      } else { disabledBefore.forEach((disabled,node)=>{node.disabled=disabled;}); disabledBefore.clear(); adapter.sync?.(); }
    }
    root.MultipleInput.lockActiveControls=()=>{
      if(!locked) return false;
      document.querySelectorAll('button,input,select,textarea').forEach(node=>{
        if(!panel.contains(node)) {
          if(!disabledBefore.has(node)) disabledBefore.set(node,node.disabled);
          node.disabled=true;
        }
      });
      return true;
    };
    function preview() {
      const parsed=parse(input.value,adapter.model.id,adapter.model.visual_state?.traversals?.inorden||[]);
      el('preview').textContent=parsed.valid ? tr(`${parsed.values.length} valores · ${operation==='apilar' ? 'Se apilarán' : operation==='encolar' ? 'Se encolarán' : 'Se insertarán'} en este orden: ${parsed.values.join(' → ')}. No ejecuta la operación individual seleccionada.`, `${parsed.values.length} values · ${operation==='apilar' ? 'Push' : operation==='encolar' ? 'Enqueue' : 'Insert'} in this order: ${parsed.values.join(' → ')}. This does not run the selected individual operation.`) : parsed.errors.join(' ');
      el('load').disabled=locked || submittedInput || !parsed.valid || adapter.isBusy(); el('step').disabled=el('load').disabled;
      input.setAttribute('aria-invalid',String(!parsed.valid)); return parsed;
    }
    root.MultipleInput.stateChanged=()=>{
      if(locked) return;
      if(queue.state().phase==='idle') { preview(); return; }
      submittedInput=false; el('status').textContent=tr('La estructura cambió después del lote; revisa el estado y el historial actuales.','The structure changed after this batch. Review its current state and history.'); preview();
    };
    const queue=createQueue(adapter,s=>{
      lock(s.active);
      if (['done','stopped','failed'].includes(s.phase)) restoreIndividualForm(); input.disabled=s.active; el('load').disabled=s.active; el('step').disabled=s.active;
      el('controls').hidden=!s.active || s.phase==='uncertain';
      const trace=s.phase==='trace' && s.mode==='step';
      ['prev','next','play'].forEach(id=>{el(id).disabled=!trace||s.busy||s.playing;});
      el('prev').disabled ||= adapter.player.getCursor()<0;
      el('play').disabled ||= adapter.player.isAtEnd(); el('pause').disabled=!s.playing;
      el('stop').disabled=s.stopRequested;
      el('reconcile').hidden=s.phase!=='uncertain';
      paintQueueMessage(s);
    });
    function paintQueueMessage(s) {
      el('next').textContent=adapter.player.isAtEnd() ?
        (s.index===s.values.length-1 ? tr('Finalizar lote','Finish batch') : tr('Siguiente valor','Next value')) : tr('Siguiente paso','Next step');
      const pos=Math.min(s.index+1,s.values.length);
      const prefix=s.active ? tr(`Valor ${pos} de ${s.values.length} · ${s.values[s.index]} · `,
        `Value ${pos} of ${s.values.length} · ${s.values[s.index]} · `) : '';
      el('status').textContent=prefix+tr(s.message,s.messageEn || s.message);
      if (!s.active) {
        if(submittedInput) {
          el('preview').textContent=tr(`${s.values.length} valores · Orden solicitado: ${s.values.join(' → ')}`,
            `${s.values.length} values · Requested order: ${s.values.join(' → ')}`);
          el('load').disabled=true; el('step').disabled=true; input.setAttribute('aria-invalid','false');
        } else preview();
        if(s.phase!=='idle') el('status').textContent += tr(' Tu selección individual se conserva; introduce un valor nuevo para otra operación. Edita la lista para preparar otro lote.',
          ' Your original operation choice was retained. Enter a new value for another operation, or edit the list to prepare another batch.');
      }
    }
    function guard(event) {
      if (!locked || event.target.closest?.(".vh-languages a")) return;
      if (panel.contains(event.target)) {
        // Local buttons keep native Enter/Space, but must not reach the old global trace shortcuts.
        if(event.type==='keydown' && !event.target.matches('input,textarea')) {
          event.stopImmediatePropagation();
          if(['ArrowLeft','ArrowRight','Home','End'].includes(event.key)) event.preventDefault();
        }
        return;
      }
      if (event.type==='keydown' && !['ArrowLeft','ArrowRight','Home','End',' ','Enter'].includes(event.key)) return;
      if (event.type==='click' && !event.target.closest('button,a,input,select,summary')) return;
      event.preventDefault(); event.stopImmediatePropagation();
    }
    ['click','submit','change','input','keydown'].forEach(type=>document.addEventListener(type,guard,true));
    window.addEventListener('beforeunload',event=>{if(locked){event.preventDefault();event.returnValue='';}});
    input.addEventListener('input',()=>{submittedInput=false;preview();});
    async function start(mode) {
      if (queue.state().active || submittedInput || adapter.isBusy()) return;
      const parsed=preview(); if(!parsed.valid) return;
      // Select the actual operation before the lock, so existing C/source UI stays honest.
      const select=adapter.form.querySelector?.('select[name="operation"]');
      priorSelection={operation:select?.value || operation};
      adapter.select(operation); submittedInput=true;
      await queue.start(parsed.values,mode);
    }
    el('load').addEventListener('click',()=>start('normal')); el('step').addEventListener('click',()=>start('step'));
    for(const id of ['prev','next','play','pause','stop']) el(id).addEventListener('click',()=>queue[id]());
    el('reconcile').addEventListener('click',()=>{
      try { window.sessionStorage.setItem('multiple-reconcile:'+adapter.model.id,JSON.stringify(queue.state())); } catch (_) { /* optional reminder */ }
      locked=false;window.location.reload();
    });
    try {
      const key='multiple-reconcile:'+adapter.model.id;
      const prior=JSON.parse(window.sessionStorage.getItem(key)||'null');
      if(prior) {
        window.sessionStorage.removeItem(key); panel.open=true;
        setTimeout(()=>{
          if(adapter.player.hasTrace()) adapter.player.seek(adapter.player.getTotalSteps()-1);
          el('status').textContent=tr(`Estado e historial consultados de nuevo al servidor, sin repetir operaciones. La respuesta del valor ${prior.index+1} (${prior.values[prior.index]}) fue incierta: contrasta el historial y la estructura antes de introducir únicamente lo que falte.`, `State and history were fetched again without rerunning operations. The response for value ${prior.index+1} (${prior.values[prior.index]}) was uncertain. Compare history and the structure before entering only the values that remain.`);
          adapter.sync?.();
        },0);
      }
    } catch (_) { /* storage is optional */ }
    paintLabels(); preview();
    document.addEventListener('visualstruct:locale-change', () => { paintLabels(); paintQueueMessage(queue.state()); });
    return queue;
  }
  root.MultipleInput={parse,createQueue,mount,fetchUnit,operations};
  if(typeof module!=='undefined' && module.exports) module.exports=root.MultipleInput;
})(typeof window!=='undefined'?window:globalThis);
