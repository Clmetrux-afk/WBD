// Simple client-side site search
(function() {
  const params = new URLSearchParams(window.location.search);
  const query = (params.get('q') || '').trim();

  const searchSummary = document.getElementById('searchSummary');
  const searchStatus = document.getElementById('searchStatus');
  const resultsContainer = document.getElementById('searchResults');
  const noResults = document.getElementById('noResults');

  // Ensure navbar search preserves query
  const input = document.getElementById('siteSearchInput');
  if (input && query) input.value = query;

  function highlight(text, q) {
    if (!q) return text;
    try {
      const pattern = q.replace(/[.*+?^${}()|[\]\\]/g, '\\$&');
      return text.replace(new RegExp(`(${pattern})`, 'gi'), '<mark>$1</mark>');
    } catch (e) {
      return text;
    }
  }

  async function loadIndex() {
    try {
      const res = await fetch('search-index.json', { cache: 'no-cache' });
      if (!res.ok) throw new Error('Index load failed');
      return await res.json();
    } catch (e) {
      console.error('Search index error:', e);
      return [];
    }
  }

  function score(entry, q) {
    const ql = q.toLowerCase();
    let s = 0;
    if (entry.title.toLowerCase().includes(ql)) s += 5;
    if (entry.keywords && entry.keywords.join(' ').toLowerCase().includes(ql)) s += 3;
    if (entry.description && entry.description.toLowerCase().includes(ql)) s += 2;
    if (entry.content && entry.content.toLowerCase().includes(ql)) s += 1;
    return s;
  }

  function renderResults(items, q) {
    resultsContainer.innerHTML = '';
    if (items.length === 0) {
      noResults.classList.remove('d-none');
      return;
    }
    noResults.classList.add('d-none');

    items.slice(0, 50).forEach(item => {
      const card = document.createElement('div');
      card.className = 'col-12';
      card.innerHTML = `
        <div class="card shadow-sm">
          <div class="card-body">
            <h5 class="card-title mb-1"><a href="${item.url}" class="text-decoration-none">${highlight(item.title, q)}</a></h5>
            <p class="text-muted small mb-2">${item.url}</p>
            <p class="card-text">${highlight(item.snippet || item.description || '', q)}</p>
          </div>
        </div>`;
      resultsContainer.appendChild(card);
    });
  }

  async function run() {
    if (!query) {
      searchSummary.textContent = 'Type your query in the search box above.';
      return;
    }
    searchSummary.innerHTML = `Results for "${query}"`;
    searchStatus.classList.remove('d-none');
    const index = await loadIndex();
    const matches = index
      .map(e => ({ ...e, _score: score(e, query) }))
      .filter(e => e._score > 0)
      .sort((a, b) => b._score - a._score);
    searchStatus.classList.add('d-none');
    renderResults(matches, query);
  }

  run();
})();


