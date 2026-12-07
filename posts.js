/*
  ARCHIVO DE PUBLICACIONES DE PROCESO COLECTIVO
  Duplicá un objeto para sumar un post.
  Tipos: "image", "youtube", "mp4", "text".
  Podés completar title, caption, body, category, date, image, media, credit.
*/
window.PROCESO_POSTS = [
  {
    id: "PC-0001",
    type: "image",
    category: "Presentación",
    date: "2026-12-07",
    title: "PROCESO Colectivo",
    caption: "Una revista digital cibertransfeminista. Un espacio para compartir ideas, imágenes y movimiento.",
    body: "Este es el primer post de la plataforma.\\n\\nPodés reemplazar este texto por una presentación del proyecto, una reflexión o el contenido que quieras compartir.",
    image: "assets/images/logo-proceso-globo.png",
    credit: "PROCESO Colectivo"
  },
  {
    id: "PC-0002",
    type: "text",
    category: "Editorial",
    date: "2026-12-07",
    title: "Un archivo abierto y en movimiento",
    caption: "Publicaciones, fotografías, videos y materiales para hacer circular otras miradas.",
    body: "Este post de ejemplo muestra cómo se ve una publicación solamente de texto.\\n\\nPodés escribir acá el texto completo de tu publicación, con los párrafos separados por líneas en blanco. Si no querés agregar una bajada, dejá caption vacío.",
    credit: "PROCESO Colectivo"
  },
  {
    id: "PC-0003",
    type: "youtube",
    category: "Audiovisual",
    date: "2026-12-07",
    title: "Video de YouTube de ejemplo",
    caption: "Al abrir la tarjeta, el video se reproduce en una ventana ampliada y el texto aparece debajo.",
    body: "Agregá acá el contexto, la fuente o tu comentario sobre el video.",
    media: "https://www.youtube.com/watch?v=jfKfPfyJRdk",
    image: "assets/images/logo-proceso-globo.png",
    credit: "Canal / fuente original"
  },
  {
    id: "PC-0004",
    type: "mp4",
    category: "Audiovisual",
    date: "2026-12-07",
    title: "Video MP4 de ejemplo",
    caption: "Los MP4 alojados en la carpeta assets/videos se reproducen en el visor de publicaciones.",
    body: "Subí tu archivo MP4 a assets/videos y reemplazá la ruta del campo media.",
    media: "assets/videos/tu-video.mp4",
    image: "assets/images/logo-proceso-globo.png",
    credit: "PROCESO Colectivo"
  }
];
