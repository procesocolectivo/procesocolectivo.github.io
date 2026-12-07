/*
  ARCHIVO DE PUBLICACIONES DE PROCESO COLECTIVO
  Duplicá un objeto para sumar un post.
  Tipos: "image", "youtube", "mp4", "text".
  Podés completar title, caption, body, category, date, image, media, credit.
*/

window.PROCESO_POSTS = [

  // PRESENTACIÓN: conserva el logo oficial.
  {
    id: "PC-0001",
    type: "image",
    category: "Presentación",
    date: "2026-12-07",
    title: "PROCESO Colectivo",
    caption: "Una revista digital cibertransfeminista. Un espacio para compartir ideas, imágenes y movimiento.",
    body: "Este es el espacio de PROCESO Colectivo.\n\nUna plataforma independiente para compartir publicaciones, fotografías, materiales audiovisuales, pensamientos y experiencias.",
    image: "assets/images/logo-proceso-globo.png",
    imageAlt: "Logo oficial de PROCESO Colectivo",
    credit: "PROCESO Colectivo"
  },

  // PUBLICACIÓN EDITORIAL: solamente texto.
  {
    id: "PC-0002",
    type: "text",
    category: "Editorial",
    date: "2026-12-07",
    title: "Un archivo abierto y en movimiento",
    caption: "Publicaciones, fotografías, videos y materiales para hacer circular otras miradas.",
    body: "Este espacio está pensado para compartir ideas y materiales que merecen circular.\n\nPodés utilizar esta sección para escribir reflexiones, presentar investigaciones, compartir opiniones o publicar textos completos.",
    credit: "PROCESO Colectivo"
  },

  // YOUTUBE: se genera automáticamente su miniatura.
  {
    id: "PC-0003",
    type: "youtube",
    category: "Audiovisual",
    date: "2026-12-07",
    title: "Video de YouTube",
    caption: "Descripción del material audiovisual.",
    body: "Acá podés escribir el contexto del video, explicar por qué lo compartís o agregar información sobre su contenido.",
    media: "https://www.youtube.com/watch?v=ID_DEL_VIDEO",
    credit: "Canal o fuente original"
  },

  // MP4: muestra el video directamente en el tablero.
  {
    id: "PC-0004",
    type: "mp4",
    category: "Audiovisual",
    date: "2026-12-07",
    title: "Registro audiovisual",
    caption: "Descripción del video.",
    body: "Acá podés escribir el texto completo que acompaña el material audiovisual.",
    media: "assets/videos/tu-video.mp4",
    credit: "PROCESO Colectivo"
  }

];
