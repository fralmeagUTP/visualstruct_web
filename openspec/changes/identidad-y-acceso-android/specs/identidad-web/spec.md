## ADDED Requirements

### Requirement: Marca propia con identidad institucional
La cabecera SHALL mostrar la marca VisualStruct como enlace accesible a Inicio, conservando los logos institucionales y el título educativo.

#### Scenario: Navegación desde una vista del laboratorio
- **WHEN** una persona abre una página del laboratorio desde un teléfono o un computador
- **THEN** puede activar la marca por toque o teclado para volver a Inicio, sin perder el acceso a la navegación existente.

### Requirement: Acceso directo con icono en Android
La aplicación SHALL exponer un manifiesto válido en el mismo origen, con nombre VisualStruct, portada como destino y recursos PNG de 192 y 512 píxeles, estándar y adaptables. El acceso no SHALL prometer uso sin conexión.

#### Scenario: Crear un acceso a la portada
- **WHEN** una persona abre la portada publicada en Chrome para Android y crea un acceso nuevo
- **THEN** el navegador puede usar el símbolo de VisualStruct y abrir la portada desde el acceso.
