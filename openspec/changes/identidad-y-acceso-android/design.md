# Diseño

Tres vértices conectados forman una V; se usa el verde petróleo existente y contraste claro. El SVG de cabecera es un enlace a Inicio con nombre accesible. Los logos originales de UTP e Ingeniería de Sistemas se conservan así como el título del sitio. Las variantes adaptativas tienen fondo opaco de borde a borde y el símbolo central dentro del área segura.

El manifiesto sale por una ruta Flask pública del mismo origen, con MIME `application/manifest+json`, y se enlaza desde la plantilla base. Sus rutas son relativas al manifiesto, por lo que siguen el prefijo de montaje. Se usa la portada como `start_url` y se permite una ventana independiente (`display: standalone`) si Chrome ofrece instalar; el acceso directo de Chrome sigue siendo opcional. No se añade service worker, caché de navegación ni promesa de uso sin conexión.

Referencia: [Chrome para desarrolladores: acceso directo en el inicio](https://developer.chrome.com/blog/how_chrome_helps_users_install_the_apps_they_value).
