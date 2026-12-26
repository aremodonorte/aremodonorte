document.addEventListener("DOMContentLoaded", () => {
  const docsGrid = document.getElementById("docs-grid");
  if (!docsGrid) return;

  let baseDocs = [];
  let currentFilter = "Todos";

  const renderDocs = () => {
    const filtered = currentFilter === "Todos" ? baseDocs : baseDocs.filter(d => d.categoria === currentFilter);
    if (!filtered.length) {
      docsGrid.innerHTML = '<div class="card"><p>Sem documentos nesta categoria.</p></div>';
      return;
    }
    docsGrid.innerHTML = filtered.map(d => `
      <article class="card">
        <div class="card-meta">
          <span class="pill">${d.categoria}</span>
          <span class="pill pill-gold">${d.ano}</span>
        </div>
        <h3>${d.titulo}</h3>
        <p style="margin-bottom: 1rem;">${d.descricao}</p>
        <a class="btn btn-dark btn-sm" href="${d.url}" ${d.url.startsWith("http") ? 'target="_blank" rel="noopener"' : ""}>Abrir documento</a>
      </article>
    `).join("");
  };

  fetch("data/documentos.json")
    .then(r => r.json())
    .then(data => {
      baseDocs = data.documentos || [];
      renderDocs();
    })
    .catch(() => {
      renderDocs();
    });

  document.querySelectorAll("[data-doc-filter]").forEach(btn => {
    btn.addEventListener("click", () => {
      document.querySelectorAll("[data-doc-filter]").forEach(b => b.classList.remove("active"));
      btn.classList.add("active");
      currentFilter = btn.dataset.docFilter;
      renderDocs();
    });
  });
});
