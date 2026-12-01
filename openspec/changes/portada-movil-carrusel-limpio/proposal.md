## Why
La portada de VisualStruct en el teléfono usa dos columnas y separa innecesariamente el último módulo. La fila de controles ocupa espacio bajo las capturas del carrusel.

## What Changes
- Disponer los cinco módulos en una columna en pantallas de hasta 700 px, sin alterar su orden ni rutas.
- Retirar las flechas y el botón de pausa visibles del carrusel en todos los tamaños; conservar el contador, las 19 capturas y el avance automático.
- Conservar la pausa al pulsar la superficie de la galería, la navegación manual con el teclado y el respeto por la preferencia de movimiento reducido.

## Impact
- Affected specs: portada.
- Affected code: plantilla de portada, CSS, controlador del carrusel y prueba de navegador. No cambia ningún módulo ni sus operaciones.

## Dependency
This delta follows the already deployed but not yet archived change `portada-academica-visualstruct`. Merge its definition of `portada` into the baseline before archiving this follow-up, without erasing the original release evidence.
