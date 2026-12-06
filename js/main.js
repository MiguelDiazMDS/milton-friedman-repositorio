/**
 * main.js — Punto de entrada: inicialización de módulos, navegación activa,
 * barra de progreso de lectura y menú móvil accesible.
 */

import {
  renderQuotes,
  renderLegacyGrid,
  initSpendingMatrix,
  initMonetarySimulator,
  initDialecticAccordion
} from './interactives.js';

/**
 * Configura el menú móvil colapsable con cierre por Escape y gestión de foco.
 */
function initMobileNav() {
  const toggle = document.getElementById('nav-toggle');
  const drawer = document.getElementById('mobile-drawer');
  if (!toggle || !drawer) return;

  const setOpen = (open) => {
    toggle.setAttribute('aria-expanded', String(open));
    toggle.setAttribute(
      'aria-label',
      open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'
    );
    drawer.hidden = !open;
    document.body.style.overflow = open ? 'hidden' : '';
  };

  toggle.addEventListener('click', () => {
    const isOpen = toggle.getAttribute('aria-expanded') === 'true';
    setOpen(!isOpen);
  });

  drawer.querySelectorAll('a').forEach((link) => {
    link.addEventListener('click', () => setOpen(false));
  });

  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
      toggle.focus();
    }
  });

  // Cierra el cajón automáticamente si se amplía la ventana a escritorio
  window.matchMedia('(min-width: 901px)').addEventListener('change', (e) => {
    if (e.matches && toggle.getAttribute('aria-expanded') === 'true') {
      setOpen(false);
    }
  });
}

/**
 * Sincroniza el indicador de sección activa en la barra de navegación
 * y la barra de progreso de lectura.
 */
function initScrollTracking() {
  const navLinks = Array.from(document.querySelectorAll('[data-nav-section]'));
  const progressBar = document.getElementById('reading-progress');

  const sectionMap = [
    { id: 'inicio', nav: 'inicio' },
    { id: 'dialectica-intro', nav: 'dialectica-intro' },
    { id: 'pilares', nav: 'pilares' },
    { id: 'pilar-1', nav: 'pilares' },
    { id: 'pilar-2', nav: 'pilares' },
    { id: 'pilar-3', nav: 'pilares' },
    { id: 'pilar-4', nav: 'pilares' },
    { id: 'pilar-5', nav: 'pilares' },
    { id: 'debates', nav: 'debates' },
    { id: 'legado', nav: 'legado' },
    { id: 'conexiones', nav: 'conexiones' }
  ]
    .map((entry) => ({
      ...entry,
      el: document.getElementById(entry.id)
    }))
    .filter((entry) => entry.el);

  const setActiveNav = (navKey) => {
    navLinks.forEach((link) => {
      const active = link.dataset.navSection === navKey;
      link.classList.toggle('is-active', active);
      if (active) {
        link.setAttribute('aria-current', 'true');
      } else {
        link.removeAttribute('aria-current');
      }
    });
  };

  let ticking = false;

  const updateOnScroll = () => {
    ticking = false;
    const scrollY = window.scrollY;
    const docHeight =
      document.documentElement.scrollHeight - window.innerHeight;

    if (progressBar && docHeight > 0) {
      const ratio = Math.min(1, Math.max(0, scrollY / docHeight));
      progressBar.style.transform = `scaleX(${ratio.toFixed(4)})`;
    }

    // Determina la sección activa tomando un punto de referencia bajo la barra fija
    const probeY = scrollY + 140;
    let currentNav = 'inicio';

    for (const item of sectionMap) {
      if (item.el.offsetTop <= probeY) {
        currentNav = item.nav;
      }
    }

    // Si el usuario llegó al final de la página, marca el mapa de cierre
    if (docHeight > 0 && scrollY >= docHeight - 40) {
      currentNav = 'conexiones';
    }

    setActiveNav(currentNav);
  };

  window.addEventListener(
    'scroll',
    () => {
      if (!ticking) {
        ticking = true;
        window.requestAnimationFrame(updateOnScroll);
      }
    },
    { passive: true }
  );

  updateOnScroll();
}

/**
 * Arranque ordenado de la aplicación.
 */
document.addEventListener('DOMContentLoaded', () => {
  renderQuotes();
  renderLegacyGrid();
  initSpendingMatrix();
  initMonetarySimulator();
  initDialecticAccordion();
  initMobileNav();
  initScrollTracking();
});
