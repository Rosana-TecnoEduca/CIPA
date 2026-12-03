document.addEventListener('DOMContentLoaded', () => {
  // 1. Año dinámico en el pie de página
  const yearEl = document.getElementById('currentYear');
  if (yearEl) {
    yearEl.textContent = new Date().getFullYear();
  }

  // 2. Menú hamburguesa para celulares
  const navToggle = document.getElementById('navToggle');
  const navMenu = document.getElementById('navMenu');

  if (navToggle && navMenu) {
    navToggle.addEventListener('click', () => {
      const isOpen = navMenu.classList.toggle('is-open');
      navToggle.setAttribute('aria-expanded', String(isOpen));
    });

    navMenu.querySelectorAll('a').forEach((link) => {
      link.addEventListener('click', () => {
        navMenu.classList.remove('is-open');
        navToggle.setAttribute('aria-expanded', 'false');
      });
    });
  }

  // 3. Filtro de profesionales por especialidad
  const filterButtons = document.querySelectorAll('.filter-btn');
  const teamCards = document.querySelectorAll('.team-card');

  function applyFilter(category) {
    filterButtons.forEach((btn) => {
      const isMatch = btn.dataset.filter === category;
      btn.classList.toggle('active', isMatch);
      btn.setAttribute('aria-selected', String(isMatch));
    });

    teamCards.forEach((card) => {
      const shouldShow = category === 'todos' || card.dataset.category === category;
      card.classList.toggle('is-hidden', !shouldShow);
    });
  }

  filterButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyFilter(btn.dataset.filter || 'todos');
    });
  });

  // 4. Al hacer clic en una tarjeta de especialidad, filtrar el equipo y bajar a esa sección
  const serviceCards = document.querySelectorAll('[data-filter-link]');
  const teamSection = document.getElementById('equipo');

  serviceCards.forEach((card) => {
    const triggerFilter = () => {
      const category = card.dataset.filterLink;
      if (category) {
        applyFilter(category);
      }
      if (teamSection) {
        teamSection.scrollIntoView({ behavior: 'smooth' });
      }
    };

    card.addEventListener('click', triggerFilter);
    card.addEventListener('keydown', (event) => {
      if (event.key === 'Enter' || event.key === ' ') {
        event.preventDefault();
        triggerFilter();
      }
    });
  });
});

