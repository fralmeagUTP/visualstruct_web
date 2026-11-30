## ADDED Requirements

### Requirement: Preferencia accesible de idioma
VisualStruct SHALL ofrecer español e inglés en la navegación global y aplicar un único idioma a toda la vista sin perder la ubicación ni la sesión.

#### Scenario: Enlace profundo con idioma explícito
- **WHEN** una persona abre la ayuda de un módulo o fase mediante un enlace con `?lang=en`, otros parámetros y un fragmento
- **THEN** esa vista se presenta en inglés; los parámetros y el fragmento se mantienen; el documento anuncia el idioma a lectores de pantalla.

#### Scenario: Cambio durante una ejecución
- **WHEN** el usuario cambia idioma durante un recorrido con estado previo, incluso un error o traza pausada
- **THEN** la interfaz se repinta en el idioma escogido salvaguardando operaciones, datos ingresados, pasos, evidencias, modo didáctico, pestaña y sesión sin reenviar ninguna operación.

#### Scenario: Reapertura y aislamiento
- **WHEN** se abre de nuevo VisualStruct o un acceso directo sin lang explícito
- **THEN** si hay preferencia se restaura; otro navegador sin preferencia abre en español sin compartir estado ni recibir HTML de idioma ajeno desde la caché.

### Requirement: Localización pedagógica completa
VisualStruct SHALL ofrecer interfaz, instrucciones, ayuda, comparaciones, resultados y errores propios de cada módulo en ambos idiomas.

#### Scenario: Práctica y ayuda en el mismo idioma
- **WHEN** se entra a cualquier estructura desde la portada y se ejecuta, compara o consulta una guía contextual
- **THEN** navegación, instrucciones, estados, pasos, mensajes, ejemplos no literales y etiquetas accesibles se muestran en el idioma seleccionado.

#### Scenario: Error funcional o técnico
- **WHEN** se recibe un rechazo de validación, fallo de ejecución, recurso inexistente o error de servidor
- **THEN** la interfaz muestra el mensaje propio en el idioma vigente sin cambiar el código de estado ni exponer excepciones internas.

### Requirement: Integridad de código, estados y contratos
VisualStruct SHALL distinguir la presentación localizada de código fuente, datos ingresados, evidencia original, rutas y contratos de ejecución.

#### Scenario: Copiar código C después del cambio
- **WHEN** se copia código, descarga una fuente o consulta stdout después de cambiar de idioma
- **THEN** los bytes de fuente C y stdout técnico se conservan; los controles y explicaciones se localizan, sin alterar el ID, los datos, la secuencia o el resultado de la traza.

#### Scenario: Evidencia histórica sin clave de traducción
- **WHEN** una sesión recupera un texto original previo sin identidad de mensaje fiable
- **THEN** se preserva sin modificación y se identifica como evidencia original dentro de una vista cuyo resto está localizado.
