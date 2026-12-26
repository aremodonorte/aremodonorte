document.addEventListener("DOMContentLoaded", () => {
  const toggle = document.querySelector(".nav-toggle");
  const nav = document.querySelector(".nav-links");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      nav.classList.toggle("open");
    });
  }

  // Highlight active link
  const current = window.location.pathname.split("/").pop() || "index.html";
  document.querySelectorAll(".nav-links a").forEach(link => {
    const href = link.getAttribute("href");
    if (href === current) link.classList.add("active");
  });

  // Load news on homepage
  const newsContainer = document.getElementById("news-grid");
  if (newsContainer) {
    fetch("data/noticias.json")
      .then(r => r.json())
      .then(items => {
        newsContainer.innerHTML = items.map(item => {
          const url = (item.link || "").trim();
          const linkHtml = url
            ? `<div style="margin-top:1rem;"><a class="btn btn-dark btn-sm" href="${url}" target="_blank" rel="noopener noreferrer">Ver publicação original ↗</a></div>`
            : "";

          return `
            <article class="card news-card">
              <div>
                <div class="card-meta">
                  <span class="pill">${item.categoria}</span>
                  <span>${item.data}</span>
                </div>
                <h3>${item.titulo}</h3>
                <p>${item.resumo}</p>
              </div>
              ${linkHtml}
            </article>
          `;
        }).join("");
      })
      .catch(() => {
        newsContainer.innerHTML = '<div class="card"><p>Não foi possível carregar data/noticias.json (abre o site através de um servidor local ou alojamento web).</p></div>';
      });
  }

  // Load clubs on clubes.html
  const clubsContainer = document.getElementById("clubs-grid");
  if (clubsContainer) {
    const getInitials = (nome) => {
      const ignorar = new Set(["de", "do", "da", "dos", "das", "e", "d."]);
      return nome
        .split(/\s+/)
        .filter(p => !ignorar.has(p.toLowerCase()))
        .slice(0, 3)
        .map(p => p[0].toUpperCase())
        .join("");
    };

    const getLinkLabel = (url) => {
      if (!url) return "Sem link";
      if (url.includes("facebook.com")) return "Página de Facebook";
      if (url.includes("instagram.com")) return "Perfil de Instagram";
      return "Visitar website";
    };

    fetch("data/clubes.json")
      .then(r => r.json())
      .then(data => {
        clubsContainer.innerHTML = data.map(c => {
          const initials = getInitials(c.nome);
          const logoHtml = c.logo
            ? `<img src="${c.logo}" alt="Logótipo ${c.nome}" class="club-logo" onerror="this.outerHTML='<div class=&quot;club-logo-fallback&quot;>${initials}</div>'">`
            : `<div class="club-logo-fallback">${initials}</div>`;

          const linkHtml = c.link
            ? `<a class="btn btn-dark btn-sm" href="${c.link}" target="_blank" rel="noopener noreferrer">${getLinkLabel(c.link)} ↗</a>`
            : `<span class="card-meta">Sem website registado</span>`;

          return `
            <article class="card club-card">
              <div class="club-header">
                ${logoHtml}
                <div>
                  <span class="pill">Fundado em ${c.fundacao}</span>
                  <h3 style="margin-top:0.35rem;">${c.nome}</h3>
                </div>
              </div>
              <div style="margin-top:1rem;">
                ${linkHtml}
              </div>
            </article>
          `;
        }).join("");
      })
      .catch(() => {
        clubsContainer.innerHTML = '<div class="card"><p>Não foi possível carregar data/clubes.json.</p></div>';
      });
  }
});
