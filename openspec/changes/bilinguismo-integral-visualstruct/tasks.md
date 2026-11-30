## 1. Inventario y contratos

- [x] 1.1 Identificar superficies y archivos candidatos desde la revisión local.
- [ ] 1.2 Generar inventario por clave, módulo, procedencia, tipo, prioridad y casos de prueba; recorrer contenido dinámico que no aparece por inspección estática.
- [ ] 1.3 Aprobar glosario académico y esquema de catálogo/formatos; fijar baseline de sesión, C, stdout y contratos API.

## 2. Plataforma bilingüe

- [ ] 2.1 Implementar resolución `es|en`, preferencias separadas, URL, metadatos y selector global accesible.
- [ ] 2.2 Implementar catálogo Python/Jinja, alimentación JSON segura y utilidades JS para repintar sin modificar estado.
- [ ] 2.3 Probar enlaces profundos, caché, bloqueo de almacenamiento y no recarga durante POST/ejecución.

## 3. Cobertura

- [ ] 3.1 Localizar portada, navegación, créditos, metadatos, colecciones, ayuda central/contextual y atributos de accesibilidad.
- [ ] 3.2 Migrar secuenciales y jerárquicas, con operaciones, aula, ayuda, pasos y comparaciones.
- [ ] 3.3 Migrar grafos, hash y ordenamiento, con sus fases, narración paginada, comparadores, historial y descargas.
- [ ] 3.4 Migrar estados asíncronos, errores 4xx/5xx, vacíos y exportaciones de presentación; marcar datos literales y evidencia técnica de origen.
- [ ] 3.5 Revisar capturas pedagógicas, traducción de conceptos y contenido editorial con docente bilingüe.

## 4. Validación de aceptación

- [ ] 4.1 CI: claves y parámetros equivalentes; detectar mezclas no autorizadas; sin regresiones Flask/JS ni cambios al contrato C/JSON.
- [x] 4.2 Navegador: 30 comprobaciones representativas (5 módulos × 2 idiomas × operación, error y ayuda), más portada y cambio con flujo en curso en pruebas complementarias. Esto no certifica todos los textos de todas las trazas.
- [ ] 4.3 Matriz de estado: borrador, tab, zoom, modo didáctico, predicción, historial, inputs, cursor de pasos y trace ID antes/después; paridad de resultados, evidencia y hash C.
- [ ] 4.4 Probar móvil/escritorio, teclado, lector semántico, enlaces compartidos, accesos directos y dos sesiones independientes; cerrar solo con reporte reproducible. No publicar por este OpenSpec sin etapa de despliegue.

## Primer incremento de la copia de prueba

- [x] Registrar la aprobación del Markdown de alcance y formalizar los tres cambios del OpenSpec.
- [x] Configurar la resolución de idioma, enlaces, preferencia independiente y textos compartidos.
- [x] Localizar los cinco catálogos, el manual principal y los textos estáticos de las vistas de trabajo.
- [x] Comprobar en navegador que el cambio de idioma durante una traza BFS conserva datos, código, paso y documento.
- [ ] Completar mensajes dinámicos y Ayuda contextual; cerrar solo con la aceptación integral.

## Segundo incremento de la copia de prueba

- [x] Añadir guías EN en las trece estructuras, ayuda contextual de los cinco módulos y notas avanzadas donde existe traducción comprobada.
- [x] Probar cambio ES/EN sin perder estado en casos representativos de los cinco módulos, incluyendo lote y recorridos activos.
- [ ] Localizar narración y referencias avanzadas no cubiertas, estados de error poco frecuentes y componentes auxiliares en todo el inventario. Verificar semántica y documentar cualquier excepción de código o salida técnica literal.
- [ ] Ejecutar la matriz integral y la guarda canónica antes de publicar, según release-gate.md.
