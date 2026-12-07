(() => {
  "use strict";
  const posts = Array.isArray(window.PROCESO_POSTS) ? window.PROCESO_POSTS : [];
  const wall = document.getElementById("postWall");
  const search = document.getElementById("searchInput");
  const tagList = document.getElementById("tagList");
  const count = document.getElementById("postCount");
  const empty = document.getElementById("emptyState");
  const dialog = document.getElementById("postDialog");
  const dialogBody = document.getElementById("dialogBody");
  let activeTag = "Todo";

  const esc = value => String(value ?? "").replace(/[&<>"']/g, c => ({
    "&":"&amp;", "<":"&lt;", ">":"&gt;", '"':"&quot;", "'":"&#39;"
  })[c]);

  function getYouTubeId(url) {
    try {
      const u = new URL(url);
      if (u.hostname === "youtu.be") return u.pathname.slice(1).split("/")[0];
      if (u.hostname.endsWith("youtube.com")) {
        if (u.pathname === "/watch") return u.searchParams.get("v");
        const m = u.pathname.match(/^\/(?:embed|shorts)\/([^/?]+)/);
        return m ? m[1] : null;
      }
    } catch (_) {}
    return null;
  }

  function dateText(value) {
    if (!value) return "";
    const d = new Date(value + "T12:00:00");
    return Number.isNaN(d.getTime()) ? "" : new Intl.DateTimeFormat("es-AR", {day:"numeric", month:"short", year:"numeric"}).format(d);
  }

  function renderTags() {
    const tags = ["Todo", ...new Set(posts.map(p => p.category).filter(Boolean))];
    tagList.innerHTML = tags.map(tag =>
      `<button class="tag-button${tag === activeTag ? " active" : ""}" type="button" data-tag="${esc(tag)}" aria-pressed="${tag === activeTag}">${esc(tag)}</button>`
    ).join("");
  }

  function cardMedia(post) {
    if (post.image) return `<img src="${esc(post.image)}" alt="${esc(post.imageAlt || post.title || "Imagen de publicación")}" loading="lazy">`;
    if (post.type === "youtube" || post.type === "mp4") return `<div class="video-thumb" aria-hidden="true">▶</div>`;
    return "";
  }

  function render() {
    const term = search.value.trim().toLocaleLowerCase("es");
    const visible = posts.filter(p => {
      const tagOK = activeTag === "Todo" || p.category === activeTag;
      const haystack = [p.title, p.caption, p.body, p.category, p.id].join(" ").toLocaleLowerCase("es");
      return tagOK && haystack.includes(term);
    });
    count.textContent = `${visible.length} ${visible.length === 1 ? "POST" : "POSTS"}`;
    empty.hidden = visible.length > 0;
    wall.innerHTML = visible.map(p => {
      const label = p.type === "youtube" ? "YOUTUBE" : p.type === "mp4" ? "VIDEO" : p.type === "text" ? "TEXTO" : "IMAGEN";
      return `<article class="post-card" tabindex="0" role="button" data-post="${esc(p.id)}" aria-label="Abrir publicación: ${esc(p.title)}">
        <div class="post-media">${cardMedia(p)}<span class="media-label">${label}</span></div>
        <div class="post-preview"><div class="post-category">${esc(p.category || "General")}</div><h2>${esc(p.title || "")}</h2>${p.caption ? `<p>${esc(p.caption)}</p>` : ""}<div class="post-date">${dateText(p.date)}</div></div>
      </article>`;
    }).join("");
  }

  function openPost(id) {
    const p = posts.find(item => item.id === id);
    if (!p) return;
    let media = "";
    if (p.type === "image" && p.image) {
      media = `<div class="full-media"><img src="${esc(p.image)}" alt="${esc(p.imageAlt || p.title || "Imagen de publicación")}"></div>`;
    } else if (p.type === "youtube") {
      const videoId = getYouTubeId(p.media || "");
      media = videoId
        ? `<div class="full-video"><iframe src="https://www.youtube-nocookie.com/embed/${encodeURIComponent(videoId)}" title="${esc(p.title)}" loading="lazy" referrerpolicy="strict-origin-when-cross-origin" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>`
        : `<p class="full-copy">No se pudo reconocer el enlace de YouTube. Revisá el campo media en posts.js.</p>`;
    } else if (p.type === "mp4") {
      media = `<div class="full-media"><video controls playsinline preload="metadata" poster="${esc(p.image || "")}"><source src="${esc(p.media || "")}" type="video/mp4">Tu navegador no puede reproducir este video.</video></div>`;
    } else if (p.type === "image" && p.image) {
      media = `<div class="full-media"><img src="${esc(p.image)}" alt="${esc(p.title || "Imagen")}"></div>`;
    }
    const caption = p.caption ? `<p class="full-caption">${esc(p.caption)}</p>` : "";
    const body = p.body ? `<div class="full-text">${esc(p.body)}</div>` : "";
    const credit = p.credit ? `<div class="full-credit">Fuente / autoría: ${esc(p.credit)} · ${esc(p.id)}</div>` : `<div class="full-credit">${esc(p.id)}</div>`;
    dialogBody.innerHTML = `<article class="post-full">${media}<div class="full-copy"><div class="full-meta">${esc(p.category || "General")} · ${dateText(p.date)} · ${esc(p.id)}</div><h2>${esc(p.title || "")}</h2>${caption}${body}${credit}</div></article>`;
    dialog.showModal();
  }

  tagList.addEventListener("click", event => {
    const button = event.target.closest("[data-tag]");
    if (!button) return;
    activeTag = button.dataset.tag;
    renderTags();
    render();
  });
  search.addEventListener("input", render);
  wall.addEventListener("click", event => {
    const card = event.target.closest("[data-post]");
    if (card) openPost(card.dataset.post);
  });
  wall.addEventListener("keydown", event => {
    if ((event.key === "Enter" || event.key === " ") && event.target.matches("[data-post]")) {
      event.preventDefault();
      openPost(event.target.dataset.post);
    }
  });
  document.getElementById("dialogClose").addEventListener("click", () => dialog.close());
  dialog.addEventListener("click", event => { if (event.target === dialog) dialog.close(); });

  const config = window.PROCESO_CONFIG || {};
  const ig = document.getElementById("instagramLink");
  const x = document.getElementById("xLink");
  if (ig && config.instagram) ig.href = config.instagram;
  if (x && config.x) x.href = config.x;
  renderTags();
  render();
})();
