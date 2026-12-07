# PROCESO Colectivo — revista digital cibertransfeminista

## Publicar gratis con GitHub Pages
1. En GitHub, creá un repositorio público llamado `proceso-colectivo`.
2. Subí TODO el contenido de esta carpeta a la raíz del repositorio. `index.html` debe quedar directamente en la raíz.
3. Entrá en **Settings → Pages → Build and deployment**.
4. Elegí **Deploy from a branch**, rama `main`, carpeta `/ (root)` y guardá.
5. La dirección será `https://TUUSUARIO.github.io/proceso-colectivo/` (reemplazá TUUSUARIO por tu usuario de GitHub).

## Agregar un artículo con foto
Subí la foto a `assets/images/`. En `content.js`, duplicá el objeto de tipo `articulo`, asignale un ID único y completá los datos:

```js
{id:"PC-0004",type:"articulo",category:"Cibertransfeminismo",date:"2026-12-07",title:"Título",excerpt:"Resumen",image:"assets/images/mi-foto.jpg",author:"Autoría o fuente",body:"Párrafo uno.\n\nPárrafo dos."}
```

## Agregar un video de YouTube
```js
{id:"PC-0005",type:"youtube",category:"Cultura",date:"2026-12-07",title:"Título del video",excerpt:"Descripción",image:"assets/images/miniatura.jpg",youtube:"https://www.youtube.com/watch?v=ID_DEL_VIDEO",source:"Canal",author:"PROCESO Colectivo"}
```
El reproductor usa `youtube-nocookie.com`. Algunos videos no permiten inserción; en ese caso enlazá al video en YouTube. Compartí materiales propios o con autorización.

## Agregar un MP4
Subí videos livianos a `assets/videos/` y agregá un objeto `type:"mp4"` con `mp4:"assets/videos/archivo.mp4"`. No uses GitHub como hosting principal de videos pesados: los archivos individuales de más de 100 MB están bloqueados en Git normal y los archivos grandes hacen que el sitio sea lento. Para MP4 grandes, alojalos en un servicio especializado y enlazalos desde la ficha.

## QR por publicación
Cada ID tiene un enlace directo. Por ejemplo:
`https://TUUSUARIO.github.io/proceso-colectivo/?id=PC-0001`
Reemplazá el usuario y el ID. Abrí la URL, comprobá que funciona y recién entonces generá el QR. En el impreso incluí también el dominio legible y el nombre PROCESO Colectivo.

Un QR se puede copiar o reemplazar físicamente. El ID y la ficha en el sitio oficial ayudan a reconocer que el material está registrado en esta plataforma, pero no impiden clonar el diseño, copiar el contenido o pegar un QR falso. Revisá periódicamente los afiches y enseñá a comprobar el dominio antes de abrirlo. Más adelante se puede añadir firma digital verificable del catálogo.

## Cambiar tipografías
En `styles.css`, arriba, buscá:
```css
--font-body:Arial,"Helvetica Neue",sans-serif;
--font-display:Arial,"Helvetica Neue",sans-serif;
```
`font-body` controla textos y párrafos; `font-display` controla títulos. Podés usar fuentes instaladas como `Georgia`, `Verdana` o `Trebuchet MS`.

Para Google Fonts, agregá al inicio de `styles.css`:
```css
@import url('https://fonts.googleapis.com/css2?family=DM+Sans:wght@400;500;700;800&display=swap');
```
Y asigná `"DM Sans", Arial, sans-serif` a las dos variables. Eso contacta un proveedor externo; para más privacidad, usá fuentes del sistema o alojá archivos de fuente con licencia adecuada.

## Seguridad y límites
- Activá 2FA en GitHub y protegé el correo asociado.
- El repositorio público expone código y contenidos: nunca subas contraseñas, tokens ni datos privados.
- La web es estática: no incluye login, base de datos, panel privado ni formulario de carga. Se edita desde GitHub.
- La CSP limita scripts y recursos externos; si incorporás otros servicios, revisala.
- Comprobá que el sitio use HTTPS y activá **Enforce HTTPS** en Settings → Pages cuando esté disponible.
- GitHub Pages sirve archivos estáticos; no es una plataforma de streaming para archivos de video pesados.
