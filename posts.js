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
  title: "¿De dónde nace PROCESO Colectivo?",
  caption: "Una iniciativa para poner ideas en circulación, conectar experiencias y abrir conversaciones más allá de la pantalla.",
  body: `A veces, todo empieza con algo tan simple como estar sentado mirando un documental. Una escena, una frase, una noticia o una imagen despiertan una pregunta, una reflexión o incluso una incomodidad. Y aparece otra pregunta: ¿por qué no compartirlo? ¿Por qué no abrir ese contenido a otras miradas, conversaciones y debates?

De esa inquietud nace PROCESO Colectivo: de las ganas de hacer circular aquello que merece ser visto, leído, escuchado o pensado. Un documental, una publicación, una fotografía, una noticia, un archivo o cualquier material que pueda aportar una perspectiva, despertar una discusión o generar un intercambio.

Pero la propuesta no termina en una página web.

La intención es llevar esas publicaciones a la calle, hacer que aparezcan en los recorridos cotidianos y que puedan encontrarse de manera inesperada. A través de stickers distribuidos en distintos puntos, cada QR será una puerta de entrada a una publicación: un contenido para descubrir, compartir, cuestionar o debatir.

El recorrido comienza en los territorios más cercanos: el Gran Buenos Aires, de donde nace esta iniciativa, y la Ciudad Autónoma de Buenos Aires, parte de los recorridos cotidianos. Desde ahí, la intención es ampliar progresivamente esa circulación hacia otros lugares de la Argentina.

¿Y qué lugar ocupa esta página?

PROCESO Colectivo también funciona como un archivo público y un punto de referencia. Un espacio donde cada publicación tiene su lugar, su contexto y su procedencia. La idea es que quienes encuentren un sticker puedan llegar directamente al contenido original y reconocer desde dónde se comparte, sin depender de intermediarios ni de reproducciones que puedan alterar su sentido o su origen.

Porque compartir también implica hacerse responsable de lo que se comunica: cuidar las fuentes, preservar los contextos y dejar en claro de dónde viene cada publicación.

No se trata solamente de pegar un QR en una pared. Se trata de poner ideas en circulación, conectar experiencias y habilitar conversaciones.

Tecnología, memoria y resistencia colectiva.

Que las ideas salgan de la pantalla, encuentren otros espacios y sigan su propio recorrido.`,
  image: "assets/images/logo-proceso-globo.png",
  imageAlt: "Identidad visual de PROCESO Colectivo",
  credit: "PROCESO Colectivo"
},


  // PUBLICACIÓN EDITORIAL: solamente texto.
  {
  id: "PC-0002",
  type: "text",
  category: "Texto",
  date: "2026-12-07",
  title: "Un espacio abierto y en movimiento",
  caption: "Publicaciones, fotografías, materiales audiovisuales e ideas para hacer circular otras miradas.",
  body: `PROCESO Colectivo es un espacio independiente de comunicación, encuentro e intercambio. Un lugar para compartir publicaciones, noticias, fotografías, materiales audiovisuales, documentos y contenidos que inviten a conocer otras perspectivas, recuperar memorias, generar preguntas y abrir debates.

La propuesta es hacer circular información, ideas y experiencias; conectar distintas miradas y acercar contenidos que muchas veces quedan fuera de los espacios habituales de comunicación.

Este espacio también está abierto a quienes quieran participar, compartir una mirada, acercar una publicación, recomendar un documental, enviar fotografías o proponer algún material para su difusión.

En la sección Contacto se encuentra el correo electrónico de PROCESO Colectivo. Toda comunicación, propuesta o colaboración es más que bienvenida.

Porque las ideas crecen cuando circulan, se comparten y encuentran nuevas voces.

PROCESO Colectivo.
Tecnología, memoria y resistencia colectiva.`,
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
