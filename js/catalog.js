(() => {
  const controls = document.querySelector('[data-catalog-controls]');
  const search = document.querySelector('#tool-search');
  const filters = [...document.querySelectorAll('[data-filter]')];
  const cards = [...document.querySelectorAll('[data-tool-card]')];
  const sections = [...document.querySelectorAll('[data-tool-section]')];
  const count = document.querySelector('#catalog-result-count');
  const clear = document.querySelector('#catalog-clear');
  const emptyState = document.querySelector('#catalog-empty');
  const filterToggle = document.querySelector('#catalog-filter-toggle');
  const categoryFilters = document.querySelector('#catalog-category-filters');
  const total = cards.length;
  let activeCategory = 'all';

  if (!controls || !search || !filters.length || !cards.length || !count) return;

  const formatCount = (number) => `${number} ${number === 1 ? 'tool' : 'tools'}`;
  const normalize = (value) => value.toLowerCase().replace(/[^a-z0-9]+/g, '');
  for (const card of cards) {
    card.dataset.search = normalize(card.dataset.search || '');
  }

  function applyFilters() {
    const query = normalize(search.value.trim());
    let visibleCount = 0;

    for (const card of cards) {
      const categoryMatches = activeCategory === 'all' || card.dataset.category === activeCategory;
      const queryMatches = !query || card.dataset.search.includes(query);
      const visible = categoryMatches && queryMatches;
      card.hidden = !visible;
      if (visible) visibleCount += 1;
    }

    for (const section of sections) {
      const sectionCards = [...section.querySelectorAll('[data-tool-card]')];
      const sectionVisible = sectionCards.some((card) => !card.hidden);
      section.hidden = !sectionVisible;
    }

    count.textContent = visibleCount === total
      ? `Showing ${formatCount(visibleCount)}`
      : `Showing ${visibleCount} of ${total} tools`;
    if (emptyState) emptyState.hidden = visibleCount !== 0;
    if (clear) clear.hidden = !query && activeCategory === 'all';
  }

  for (const filter of filters) {
    filter.addEventListener('click', () => {
      activeCategory = filter.dataset.filter;
      for (const button of filters) {
        const selected = button === filter;
        button.setAttribute('aria-pressed', String(selected));
      }
      applyFilters();
    });
  }

  filterToggle?.addEventListener('click', () => {
    const expanded = filterToggle.getAttribute('aria-expanded') === 'true';
    filterToggle.setAttribute('aria-expanded', String(!expanded));
    categoryFilters?.classList.toggle('is-open', !expanded);
  });

  search.addEventListener('input', applyFilters);
  clear?.addEventListener('click', () => {
    search.value = '';
    activeCategory = 'all';
    for (const filter of filters) {
      filter.setAttribute('aria-pressed', String(filter.dataset.filter === 'all'));
    }
    applyFilters();
    search.focus();
  });

  controls.hidden = false;
  applyFilters();
})();
