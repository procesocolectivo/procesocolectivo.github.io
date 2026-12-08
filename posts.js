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

**Pero la propuesta no termina en un sitio web**
La intención es llevar esas publicaciones a la calle, hacer que aparezcan en los recorridos cotidianos y que puedan encontrarse de manera inesperada. A través de stickers distribuidos en distintos puntos, cada QR será una puerta de entrada a una publicación: un contenido para descubrir, compartir, cuestionar o debatir.
El recorrido comienza en los territorios más cercanos: el Gran Buenos Aires, de donde nace esta iniciativa, y la Ciudad Autónoma de Buenos Aires, parte de los recorridos cotidianos. Desde ahí, la intención es ampliar progresivamente esa circulación hacia otros lugares de la Argentina.

**¿Y qué lugar ocupa esta página?**
PROCESO Colectivo también funciona como un archivo público y un punto de referencia. Un espacio donde cada publicación tiene su lugar, su contexto y su procedencia. La idea es que quienes encuentren un sticker puedan llegar directamente al contenido original y reconocer desde dónde se comparte, sin depender de intermediarios ni de reproducciones que puedan alterar su sentido o su origen.
Porque compartir también implica hacerse responsable de lo que se comunica: cuidar las fuentes, preservar los contextos y dejar en claro de dónde viene cada publicación. No se trata solamente de pegar un QR en una pared, se trata de poner ideas en circulación, conectar experiencias y habilitar conversaciones.

**Tecnología, memoria y resistencia colectiva.**
**Que las ideas salgan de la pantalla, encuentren otros espacios y sigan su propio recorrido.**`,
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
  title: "Este espacio también es para compartir",
  caption: "Las ideas, propuestas y colaboraciones siempre tienen un lugar.",
  body: `PROCESO Colectivo es un espacio abierto al intercambio y a la participación.

Si tenés una publicación para compartir, una fotografía, un documental, una noticia, un proyecto, un archivo o algún material que consideres interesante para acercar a otras personas, podés ponerte en contacto.
También son bienvenidas las consultas, sugerencias, recomendaciones y propuestas de colaboración. 
En la sección CONTACTO vas a encontrar el correo electrónico de este espacio y nuestras redes. Escribinos, acercanos tu propuesta o simplemente compartí aquello que creés que merece circular.
**Toda mirada suma. Todo aporte puede abrir una nueva conversación.**`,
  credit: "PROCESO Colectivo"
},


  // YOUTUBE: se genera automáticamente su miniatura.
  {
    id: "PC-0003",
    type: "youtube",
    category: "Audiovisual",
    date: "2026-12-07",
    title: "COMO SER PERFECTO - OFELIA FERNANDEZ",
    caption: "Un documental que vale la pena compartir.",
    body: `Hay algo que me parece especialmente valioso de este documental: salir a recorrer el país, acercarse a las escuelas y escuchar a quienes muchas veces son objeto de debate, pero pocas veces protagonistas de las conversaciones públicas.
En ¿Cómo ser perfecto?, Ofelia Fernández recorre 17 pueblos y ciudades, se encuentra con estudiantes secundarios y recupera sus experiencias, preocupaciones y formas de mirar el mundo. Me parece importante ese trabajo territorial: entender que las adolescencias no son una realidad uniforme y que sus vivencias también están atravesadas por el lugar donde crecen, estudian y construyen sus vínculos.
Los datos ayudan a dimensionar algunos de estos desafíos. Según UNICEF, en 2026 el 17% de adolescentes de entre 13 y 17 años manifestó haber sufrido bullying. Además, el 47% señaló que algún compañero o compañera de su escuela había atravesado esa situación.
Por otro lado, una investigación de UNICEF realizada con casi 6.000 adolescentes de nueve provincias identificó la discriminación, el bullying y el cyberbullying entre los factores que afectan su salud mental.
Son cifras que invitan a mirar más allá de los números. Detrás de cada dato hay historias, experiencias y realidades que necesitan ser escuchadas.
Me quedo con algo fundamental: no podemos seguir hablando de las adolescencias sin darles lugar a sus propias voces. Escucharlas también es una forma de reconocerlas como protagonistas del presente, no solamente como quienes algún día construirán el futuro.

**¿Estamos generando espacios reales para escuchar lo que tienen para decir?**`,
  media: "https://youtu.be/5q1FlF2um9U",
  credit: "Documental ¿Cómo ser perfecto? — Ofelia Fernández / Datos: UNICEF"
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
