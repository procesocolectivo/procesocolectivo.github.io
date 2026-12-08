
(() => {
  "use strict";

  const posts = Array.isArray(window.PROCESO_POSTS)
    ? window.PROCESO_POSTS
    : [];

  const wall = document.getElementById("postWall");
  const search = document.getElementById("searchInput");
  const tagList = document.getElementById("tagList");
  const count = document.getElementById("postCount");
  const empty = document.getElementById("emptyState");
  const dialog = document.getElementById("postDialog");
  const dialogBody = document.getElementById("dialogBody");
  const dialogClose = document.getElementById("dialogClose");

  if (
    !wall || !search || !tagList || !count ||
    !empty || !dialog || !dialogBody || !dialogClose
  ) {
    console.error("PROCESO: No se encontraron todos los elementos necesarios del HTML.");
    return;
  }

  let activeTag = "Todo";

  // ESCAPAR TEXTO HTML
  const esc = value =>
    String(value ?? "").replace(/[&<>"']/g, c => ({
      "&": "&amp;",
      "<": "&lt;",
      ">": "&gt;",
      '"': "&quot;",
      "'": "&#39;"
    })[c]);

  // FORMATO DE TEXTO: NEGRITAS Y PÁRRAFOS
  function formatText(value) {
    if (!value) return "";

    return String(value)
      .split(/\n\s*\n/)
      .map(paragraph => {
        const safeText = esc(paragraph)
          .replace(/\*\*(.+?)\*\*/g, "<strong>$1</strong>")
          .replace(/\n/g, "<br>");

        return `<p>${safeText}</p>`;
      })
      .join("");
  }

  // GENERAR ENLACE PERMANENTE DE UNA PUBLICACIÓN
  function getPostUrl(id) {
    const url = new URL(window.location.href);
    url.searchParams.set("post", id);
    url.hash = "";
    return url.toString();
  }

  // ACTUALIZAR LA DIRECCIÓN DEL NAVEGADOR
  function updatePostUrl(id) {
    const url = new URL(window.location.href);

    if (id) {
      url.searchParams.set("post", id);
    } else {
      url.searchParams.delete("post");
    }

    history.replaceState(
      { postId: id || null },
      "",
      url.pathname + url.search + url.hash
    );
  }

  // IDENTIFICAR VIDEOS DE YOUTUBE
  function getYouTubeId(url) {
    try {
      const u = new URL(url);

      if (u.hostname === "youtu.be") {
        return u.pathname.slice(1).split("/")[0];
      }

      if (
        u.hostname === "youtube.com" ||
        u.hostname.endsWith(".youtube.com")
      ) {
        if (u.pathname === "/watch") {
          return u.searchParams.get("v");
        }

        const match = u.pathname.match(
          /^\/(?:embed|shorts)\/([^/?]+)/
        );

        return match ? match[1] : null;
      }
    } catch (_) {}

    return null;
  }

  // FECHAS
  function dateText(value) {
    if (!value) return "";

    const d = new Date(value + "T12:00:00");

    if (Number.isNaN(d.getTime())) return "";

    return new Intl.DateTimeFormat("es-AR", {
      day: "numeric",
      month: "short",
      year: "numeric"
    }).format(d);
  }

  // CATEGORÍAS
  function renderTags() {
    const tags = [
      "Todo",
      ...new Set(posts.map(p => p.category).filter(Boolean))
    ];

    tagList.innerHTML = tags.map(tag => `
      <button
        class="tag-button${tag === activeTag ? " active" : ""}"
        type="button"
        data-tag="${esc(tag)}"
        aria-pressed="${tag === activeTag}"
      >
        ${esc(tag)}
      </button>
    `).join("");
  }

  // CONTENIDO VISUAL DE CADA TARJETA
  function cardMedia(post) {

    // YOUTUBE: MINIATURA REAL
    if (post.type === "youtube") {
      const videoId = getYouTubeId(post.media || "");

      const thumbnail = post.thumbnail ||
        (videoId
          ? `https://i.ytimg.com/vi/${encodeURIComponent(videoId)}/hqdefault.jpg`
          : "");

      if (thumbnail) {
        return `
          <img
            src="${esc(thumbnail)}"
            alt="Vista previa: ${esc(post.title)}"
            loading="lazy"
            data-youtube-thumbnail="true"
          >
          <span class="media-play" hidden>▶</span>
        `;
      }

      return `
        <div class="video-thumb">
          ▶
        </div>
      `;
    }

    // MP4: VISTA PREVIA DEL VIDEO
    if (post.type === "mp4") {
      return `
        <video
          class="card-video"
          muted
          autoplay
          loop
          playsinline
          preload="metadata"
          ${post.thumbnail
            ? `poster="${esc(post.thumbnail)}"`
            : ""}
        >
          <source
            src="${esc(post.media || "")}"
            type="video/mp4"
          >
        </video>

        <span class="media-play">▶</span>
      `;
    }

    // FOTOGRAFÍAS
    if (post.type === "image" && post.image) {
      return `
        <img
          src="${esc(post.image)}"
          alt="${esc(post.imageAlt || post.title || "Imagen de publicación")}"
          loading="lazy"
        >
      `;
    }

    // PUBLICACIONES ESCRITAS
    if (post.type === "text") {
      return `
        <div class="text-thumb">
          <span>PROCESO COLECTIVO</span>
          <h3>${esc(post.title || "")}</h3>
          <p>${esc(post.caption || "")}</p>
        </div>
      `;
    }

    return "";
  }

  // CONSTRUIR TABLERO
  function render() {
    const term = search.value
      .trim()
      .toLocaleLowerCase("es");

    const visible = posts.filter(post => {
      const tagOK =
        activeTag === "Todo" ||
        post.category === activeTag;

      const content = [
        post.title,
        post.caption,
        post.body,
        post.category,
        post.id
      ].join(" ").toLocaleLowerCase("es");

      return tagOK && content.includes(term);
    });

    count.textContent =
      `${visible.length} ${visible.length === 1 ? "POST" : "POSTS"}`;

    empty.hidden = visible.length > 0;

    wall.innerHTML = visible.map(post => {
      const label = {
        youtube: "YOUTUBE",
        mp4: "VIDEO",
        text: "TEXTO",
        image: "IMAGEN"
      }[post.type] || "PUBLICACIÓN";

      return `
        <article
          class="post-card"
          tabindex="0"
          role="button"
          data-post="${esc(post.id)}"
          aria-label="Abrir publicación: ${esc(post.title)}"
        >

          <div class="post-media">

            ${cardMedia(post)}

            <span class="media-label">
              ${label}
            </span>

          </div>

          <div class="post-preview">

            <div class="post-category">
              ${esc(post.category || "General")}
            </div>

            <h2>${esc(post.title || "")}</h2>

            ${post.caption
              ? `<p>${esc(post.caption)}</p>`
              : ""}

            <div class="post-date">
              ${dateText(post.date)}
            </div>

          </div>

        </article>
      `;
    }).join("");
  }

  // FALLBACK DE MINIATURAS DE YOUTUBE
  wall.addEventListener("error", event => {
    const image = event.target;

    if (
      image instanceof HTMLImageElement &&
      image.dataset.youtubeThumbnail === "true"
    ) {
      const fallback = document.createElement("div");

      fallback.className = "video-thumb";
      fallback.textContent = "Miniatura no disponible";

      image.replaceWith(fallback);
    }
  }, true);

  // ABRIR PUBLICACIÓN COMPLETA
  function openPost(id, changeAddress = true) {
    const post = posts.find(item => item.id === id);

    if (!post) return;

    if (changeAddress) {
      updatePostUrl(post.id);
    }

    let media = "";

    // IMAGEN
    if (post.type === "image" && post.image) {
      media = `
        <div class="full-media">
          <img
            src="${esc(post.image)}"
            alt="${esc(post.imageAlt || post.title || "Imagen")}"
          >
        </div>
      `;
    }

    // YOUTUBE
    else if (post.type === "youtube") {
      const videoId = getYouTubeId(post.media || "");

      media = videoId
        ? `
          <div class="full-video">
            <iframe
              src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}"
              title="${esc(post.title)}"
              loading="lazy"
              referrerpolicy="strict-origin-when-cross-origin"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              allowfullscreen
            ></iframe>
          </div>
        `
        : `
          <div class="full-copy">
            No se pudo reconocer el enlace de YouTube.
            Revisá el campo media en posts.js.
          </div>
        `;
    }

    // MP4
    else if (post.type === "mp4") {
      media = `
        <div class="full-media">
          <video
            controls
            playsinline
            preload="metadata"
            ${post.thumbnail
              ? `poster="${esc(post.thumbnail)}"`
              : ""}
          >
            <source
              src="${esc(post.media || "")}"
              type="video/mp4"
            >
            Tu navegador no puede reproducir este video.
          </video>
        </div>
      `;
    }

    // DESCRIPCIÓN
    const caption = post.caption
      ? `<p class="full-caption">${esc(post.caption)}</p>`
      : "";

    // CUERPO CON NEGRITAS Y PÁRRAFOS
    const body = post.body
      ? `<div class="full-text">${formatText(post.body)}</div>`
      : "";

    // ENLACE PERMANENTE
    const postUrl = getPostUrl(post.id);

    const permalink = `
      <div class="post-permalink">
        <button
          type="button"
          class="copy-post-link"
          data-copy-link="${esc(post.id)}"
        >
          Copiar enlace de esta publicación
        </button>
      </div>
    `;

    // CRÉDITOS
    const credit = `
      <div class="full-credit">
        ${post.credit
          ? `Fuente / autoría: ${esc(post.credit)} · `
          : ""}
        ${esc(post.id)}
      </div>
    `;

    dialogBody.innerHTML = `
      <article class="post-full">

        ${media}

        <div class="full-copy">

          <div class="full-meta">
            ${esc(post.category || "General")}
            · ${dateText(post.date)}
            · ${esc(post.id)}
          </div>

          <h2>${esc(post.title || "")}</h2>

          ${caption}

          ${body}

          ${permalink}

          ${credit}

        </div>

      </article>
    `;

    dialog.showModal();
  }

  // COPIAR ENLACE INDIVIDUAL
  dialogBody.addEventListener("click", async event => {
    const button = event.target.closest("[data-copy-link]");

    if (!button) return;

    const id = button.dataset.copyLink;
    const url = getPostUrl(id);

    try {
      await navigator.clipboard.writeText(url);

      button.textContent = "¡Enlace copiado!";
    } catch (_) {
      window.prompt(
        "Copiá el enlace de esta publicación:",
        url
      );
    }
  });

  // FILTROS DE CATEGORÍAS
  tagList.addEventListener("click", event => {
    const button = event.target.closest("[data-tag]");

    if (!button) return;

    activeTag = button.dataset.tag;

    renderTags();
    render();
  });

  // BUSCADOR
  search.addEventListener("input", render);

  // CLIC EN LAS PUBLICACIONES
  wall.addEventListener("click", event => {
    const card = event.target.closest("[data-post]");

    if (card) {
      openPost(card.dataset.post);
    }
  });

  // ACCESIBILIDAD CON TECLADO
  wall.addEventListener("keydown", event => {
    if (
      (event.key === "Enter" || event.key === " ") &&
      event.target.matches("[data-post]")
    ) {
      event.preventDefault();
      openPost(event.target.dataset.post);
    }
  });

  // CERRAR VISOR
  dialogClose.addEventListener("click", () => {
    dialog.close();
  });

  dialog.addEventListener("click", event => {
    if (event.target === dialog) {
      dialog.close();
    }
  });

  // AL CERRAR, VOLVER A LA DIRECCIÓN GENERAL
  dialog.addEventListener("close", () => {
    updatePostUrl(null);
  });

  // REDES SOCIALES
  const config = window.PROCESO_CONFIG || {};

  const instagram = document.getElementById("instagramLink");
  const x = document.getElementById("xLink");

  if (instagram && config.instagram) {
    instagram.href = config.instagram;
  }

  if (x && config.x) {
    x.href = config.x;
  }

  // INICIALIZAR TABLERO
  renderTags();
  render();

  // ABRIR AUTOMÁTICAMENTE LA PUBLICACIÓN SI VIENE DE UN QR
  const params = new URLSearchParams(window.location.search);
  const postId = params.get("post");

  if (postId) {
    const requestedPost = posts.find(post => post.id === postId);

    if (requestedPost) {
      openPost(requestedPost.id, false);
    }
  }

})();
