# PROCESO Colectivo — revista digital tipo Tumblr

Esta versión tiene una pared de publicaciones en columnas (masonry / Tumblr), un visor ampliado para cada post y una página de contacto separada.

## Archivos

- `index.html`: portada y muro de publicaciones.
- `contacto.html`: página de contacto.
- `styles.css`: diseño, disposición, colores y tipografías.
- `site-config.js`: correo, Instagram y X.
- `posts.js`: publicaciones del muro.
- `app.js`: filtros, buscador y visor de publicaciones.
- `contact.js`: completa los enlaces de contacto.
- `assets/images/`: logos e imágenes.
- `assets/videos/`: videos MP4 propios y livianos.

## Importante: logos

Los logos enviados se guardaron en `assets/images/`:
- `logo-proceso-barra.png`: versión horizontal sin fondo blanco, usada en la barra superior e inferior.
- `logo-proceso-globo.png`: símbolo del globo, usado como favicon y elemento gráfico de portada.

Si reemplazás los archivos, conservá esos nombres.

## Configurar correo y redes

Abrí `site-config.js` y reemplazá:
- `completar@gmail.com` por tu Gmail público de contacto.
- `TU_USUARIO` por tu usuario real de Instagram y X.
- `instagramLabel` y `xLabel` por los nombres que querés mostrar.

No agregues contraseñas, tokens ni información privada.

## Agregar publicaciones

Abrí `posts.js`. Cada objeto es un post. Los tipos disponibles son `image`, `youtube`, `mp4` y `text`.

### Imagen con texto

Subí una imagen a `assets/images/` y agregá un objeto:

```js
{
  id: "PC-0005",
  type: "image",
  category: "Cibertransfeminismo",
  date: "2026-12-07",
  title: "Título de la publicación",
  caption: "Bajada opcional que aparece en la tarjeta y en el post.",
  body: "Texto completo del post.\\n\\nPodés separar los párrafos.",
  image: "assets/images/mi-foto.jpg",
  imageAlt: "Descripción accesible de la foto",
  credit: "Autoría o fuente"
}
```

### Video de YouTube con texto

```js
{
  id: "PC-0006",
  type: "youtube",
  category: "Audiovisual",
  date: "2026-12-07",
  title: "Título del video",
  caption: "Descripción breve opcional.",
  body: "Texto que aparecerá debajo del video al abrir el post.",
  media: "https://www.youtube.com/watch?v=ID_DEL_VIDEO",
  image: "assets/images/miniatura.jpg",
  credit: "Canal o fuente"
}
```

El reproductor usa `youtube-nocookie.com`. Algunos videos no permiten inserción externa; en ese caso enlazá el video original desde el texto del post o elegí un material que permita inserción.

### Video MP4 con texto

Subí un MP4 a `assets/videos/` y agregá:

```js
{
  id: "PC-0007",
  type: "mp4",
  category: "Audiovisual",
  date: "2026-12-07",
  title: "Registro audiovisual",
  caption: "Descripción opcional.",
  body: "Texto completo que acompaña el video.",
  media: "assets/videos/registro.mp4",
  image: "assets/images/portada-video.jpg",
  credit: "Autoría"
}
```

GitHub Pages es hosting estático, no streaming. No uses el repositorio para videos grandes: GitHub bloquea archivos individuales de más de 100 MB en Git normal y recomienda mantener repositorios pequeños. Para MP4 extensos o numerosos, usá un alojamiento de video externo y enlazalo desde el post.

### Post solo de texto

```js
{
  id: "PC-0008",
  type: "text",
  category: "Editorial",
  date: "2026-12-07",
  title: "Una reflexión",
  caption: "Bajada opcional.",
  body: "Tu texto completo.\\n\\nSegundo párrafo.",
  credit: "PROCESO Colectivo"
}
```

### Orden y enlaces directos

Los posts aparecen en el orden en que están escritos en `posts.js`. Usá identificadores únicos como `PC-0001`, `PC-0002`, etc. En esta versión el muro no requiere IDs en la URL para abrir los posts; cada tarjeta abre el visor dentro de la página.

## Cambiar la tipografía

En `styles.css`, al principio, buscá:

```css
--font-body:Arial,"Helvetica Neue",sans-serif;
--font-display:Georgia,"Times New Roman",serif;
```

- `--font-body`: textos, bajadas y metadatos.
- `--font-display`: títulos y encabezados.

Podés cambiar `Georgia` por otra fuente instalada, como `Trebuchet MS` o `Arial`.

Para Google Fonts, agregá al inicio del CSS:

```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700&display=swap');
```

Y cambiá las variables:

```css
--font-body:"DM Sans",Arial,sans-serif;
--font-display:"DM Sans",Arial,sans-serif;
```

La fuente externa contacta a Google Fonts. Para una configuración con menos solicitudes a terceros, preferí fuentes del sistema o alojá fuentes locales con licencia compatible.

## Publicar en GitHub Pages

1. Creá o usá tu repositorio público `proceso-colectivo`.
2. Subí el contenido de esta carpeta a la raíz del repositorio. `index.html` y `contacto.html` deben quedar directamente en la raíz.
3. Abrí Settings → Pages.
4. En Build and deployment elegí Deploy from a branch.
5. Seleccioná `main` y `/ (root)`, y guardá.
6. La dirección tendrá el formato `https://TUUSUARIO.github.io/proceso-colectivo/`.

Cada cambio en `posts.js`, `site-config.js`, imágenes o CSS se publica haciendo commit en GitHub.

## Seguridad y privacidad

- Activá 2FA en GitHub.
- El repositorio público expone el código y los archivos. No subas datos privados, contraseñas ni tokens.
- No hay panel de administración ni formulario público de carga: las publicaciones se agregan desde GitHub.
- El sitio usa una CSP básica. Si agregás otros reproductores o servicios externos, revisá la política.
- Activá HTTPS en Settings → Pages cuando esté disponible.
- Publicá solamente imágenes, textos y videos que sean tuyos o que tengas permiso para difundir.
- Los archivos MP4 que subas al repositorio serán públicos y descargables.
