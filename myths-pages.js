(() => {
  const works = window.MYTH_WORKS || [];
  const ui = window.MYTHS_UI || {};
  const escapeHTML = (value) => String(value).replace(/[&<>"']/g, (character) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[character]);
  const gallery = document.querySelector("[data-myth-work-gallery]");
  if (!gallery) return;

  const branch = `<svg class="leaf-sigil" viewBox="0 0 120 150" aria-hidden="true"><path d="M16 136C42 111 67 78 104 17M30 122c-14-3-21-13-18-25 15 1 25 9 27 22M54 94c-5-18 1-31 16-42 7 16 5 31-8 45M77 61c17-3 29 4 36 20-16 7-31 3-42-10M31 124c14-2 24 5 30 18-13 7-25 2-33-9"/></svg>`;
  const ornament = `<div class="organic-rule" aria-hidden="true"><span></span><svg viewBox="0 0 60 24"><path d="M2 12h20c6 0 6-8 12-8s6 16 12 16 6-8 12-8"/><path d="M31 5c-4-4-8-3-9 1 4 2 7 2 9-1ZM43 18c3 4 7 3 8-1-4-2-7-2-8 1Z"/></svg><span></span></div>`;
  gallery.innerHTML = works.map((work) => {
    const artworkVisual = work.image
      ? `<div class="myth-art-note myth-art-note--image"><img src="${escapeHTML(work.image)}" alt="${escapeHTML(work.imageAlt || work.title)}" loading="lazy" decoding="async"></div>`
      : `<div class="myth-art-note" role="img" aria-label="${escapeHTML(work.imageAlt || ui.originalPhotographPending || "Original artwork photograph to be added")}">${branch}<span class="sr-only">${escapeHTML(ui.originalPhotographPending || "Original artwork photograph to be added")}</span></div>`;
    const heading = work.titleHTML || escapeHTML(work.title || "");
    return `<article class="myth-work" id="${escapeHTML(work.id)}">${artworkVisual}<div class="myth-copy"><p class="eyebrow">${escapeHTML(work.eyebrow || "")}</p><h2>${heading}</h2><p class="metadata">${escapeHTML(work.metadata || "")}</p><span class="status-pill">${escapeHTML(work.status || "")}</span>${ornament}${work.descriptionHTML || ""}<a class="text-link" href="contact.html">${escapeHTML(ui.followProject || "Follow the project")} <span aria-hidden="true">↗</span></a></div></article>`;
  }).join("");
})();
