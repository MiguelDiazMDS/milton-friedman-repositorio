/**
 * interactives.js — Lógica desacoplada para los módulos interactivos:
 *  - Citas célebres y tarjetas de legado
 *  - Matriz 2x2 de las cuatro formas de gastar el dinero
 *  - Simulador de la ecuación cuantitativa M · V = P · Q
 *  - Acordeón dialéctico (Objeción vs. Respuesta en dos pasos)
 */

import {
  SPENDING_QUADRANTS,
  FAMOUS_QUOTES,
  DIALECTIC_DEBATES,
  LEGACY_MILESTONES
} from './data.js';

/**
 * Renderiza las 4 citas célebres con su contexto editorial.
 */
export function renderQuotes() {
  const container = document.getElementById('quotes-grid');
  if (!container) return;

  container.innerHTML = FAMOUS_QUOTES.map(
    (q) => `
      <figure class="quote-card">
        <blockquote class="quote-card__text">${q.text}</blockquote>
        <figcaption class="quote-card__meta">
          <span class="quote-card__source">${q.source}</span>
          <span class="quote-card__context">${q.context}</span>
        </figcaption>
      </figure>
    `
  ).join('');
}

/**
 * Renderiza la rejilla de los 5 hitos adicionales del legado.
 */
export function renderLegacyGrid() {
  const container = document.getElementById('legacy-grid');
  if (!container) return;

  container.innerHTML = LEGACY_MILESTONES.map(
    (item) => `
      <article class="legacy-card">
        <span class="legacy-card__year tabular">${item.year}</span>
        <h3 class="legacy-card__title">${item.title}</h3>
        <p class="legacy-card__summary">${item.summary}</p>
      </article>
    `
  ).join('');
}

/**
 * Inicializa la matriz interactiva 2x2 (Pilar I).
 * Soporta clic, puntero fino (hover) y navegación con flechas del teclado.
 */
export function initSpendingMatrix() {
  const cells = Array.from(document.querySelectorAll('.matrix-cell[data-quadrant]'));
  if (!cells.length) return;

  const els = {
    roman: document.getElementById('md-roman'),
    title: document.getElementById('md-title'),
    axis: document.getElementById('md-axis'),
    costLabel: document.getElementById('md-cost-label'),
    costFill: document.getElementById('md-cost-fill'),
    costWrap: document.getElementById('md-cost-bar-wrap'),
    qualityLabel: document.getElementById('md-quality-label'),
    qualityFill: document.getElementById('md-quality-fill'),
    qualityWrap: document.getElementById('md-quality-bar-wrap'),
    exampleTitle: document.getElementById('md-example-title'),
    exampleBody: document.getElementById('md-example-body'),
    diagnosis: document.getElementById('md-diagnosis')
  };

  const applyToneClass = (el, tone) => {
    if (!el) return;
    el.classList.remove('meter__fill--high', 'meter__fill--mid', 'meter__fill--low');
    el.classList.add(`meter__fill--${tone}`);
  };

  const selectQuadrant = (id) => {
    const data = SPENDING_QUADRANTS[id];
    if (!data) return;

    cells.forEach((cell) => {
      const isTarget = cell.dataset.quadrant === id;
      cell.classList.toggle('is-active', isTarget);
      cell.setAttribute('aria-pressed', String(isTarget));
    });

    if (els.roman) {
      els.roman.textContent = data.roman;
      els.roman.style.color =
        id === 'q4' ? 'var(--accent-burgundy)' : 'var(--accent-navy)';
    }
    if (els.title) els.title.textContent = data.title;
    if (els.axis) els.axis.textContent = data.axisSummary;

    if (els.costLabel) els.costLabel.textContent = data.costLabel;
    if (els.costFill) {
      els.costFill.style.width = `${data.costScore}%`;
      applyToneClass(els.costFill, data.costTone);
    }
    if (els.costWrap) els.costWrap.setAttribute('aria-valuenow', String(data.costScore));

    if (els.qualityLabel) els.qualityLabel.textContent = data.qualityLabel;
    if (els.qualityFill) {
      els.qualityFill.style.width = `${data.qualityScore}%`;
      applyToneClass(els.qualityFill, data.qualityTone);
    }
    if (els.qualityWrap) {
      els.qualityWrap.setAttribute('aria-valuenow', String(data.qualityScore));
    }

    if (els.exampleTitle) els.exampleTitle.textContent = `Ejemplo · ${data.exampleTitle}`;
    if (els.exampleBody) els.exampleBody.textContent = data.exampleBody;
    if (els.diagnosis) els.diagnosis.textContent = data.diagnosis;
  };

  const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)');
  const order = ['q1', 'q2', 'q3', 'q4'];

  cells.forEach((cell) => {
    const id = cell.dataset.quadrant;

    cell.addEventListener('click', () => selectQuadrant(id));

    cell.addEventListener('mouseenter', () => {
      if (finePointer.matches) {
        selectQuadrant(id);
      }
    });

    cell.addEventListener('keydown', (event) => {
      const idx = order.indexOf(id);
      if (idx === -1) return;

      let nextIdx = idx;
      if (event.key === 'ArrowRight') nextIdx = idx % 2 === 0 ? idx + 1 : idx;
      else if (event.key === 'ArrowLeft') nextIdx = idx % 2 === 1 ? idx - 1 : idx;
      else if (event.key === 'ArrowDown') nextIdx = idx < 2 ? idx + 2 : idx;
      else if (event.key === 'ArrowUp') nextIdx = idx >= 2 ? idx - 2 : idx;
      else return;

      event.preventDefault();
      const targetId = order[nextIdx];
      selectQuadrant(targetId);
      const targetCell = cells.find((c) => c.dataset.quadrant === targetId);
      targetCell?.focus();
    });
  });

  selectQuadrant('q1');
}

/**
 * Inicializa el simulador monetario M · V = P · Q (Pilar III).
 */
export function initMonetarySimulator() {
  const slider = document.getElementById('money-slider');
  const toggleQ = document.getElementById('output-toggle');
  const presets = Array.from(document.querySelectorAll('[data-m-preset]'));
  if (!slider) return;

  const els = {
    m: document.getElementById('eq-m'),
    v: document.getElementById('eq-v'),
    p: document.getElementById('eq-p'),
    q: document.getElementById('eq-q'),
    readout: document.getElementById('slider-readout'),
    inflation: document.getElementById('sim-inflation'),
    power: document.getElementById('sim-power'),
    basketCount: document.getElementById('sim-basket-count'),
    basketUnits: Array.from(document.querySelectorAll('#basket-units .basket-unit')),
    summary: document.getElementById('sim-summary')
  };

  const formatDecimal = (num, digits = 2) =>
    num.toFixed(digits).replace('.', ',');

  const update = () => {
    const M = Number(slider.value);
    const V = 1.0;
    const growOutput = Boolean(toggleQ?.checked);
    const Q = growOutput ? Math.round(100 + (M - 100) * 0.5) : 100;
    const P = (M * V) / Q;
    const inflationPct = Math.round((P - 1) * 100);
    const purchasingPower = Math.round((100 / P));
    const goodsBought = Math.max(1, Math.min(10, Math.round(10 / P)));

    if (els.m) els.m.textContent = String(M);
    if (els.v) els.v.textContent = formatDecimal(V, 1);
    if (els.q) els.q.textContent = String(Q);
    if (els.p) els.p.textContent = formatDecimal(P, 2);

    if (els.readout) {
      const diff = M - 100;
      els.readout.textContent =
        diff === 0 ? '100 u.m. (Base)' : `${M} u.m. (+${diff} %)`;
    }

    if (els.inflation) {
      els.inflation.textContent = inflationPct > 0 ? `+${inflationPct} %` : '0 %';
      els.inflation.classList.toggle('impact-stat__num--alert', inflationPct >= 30);
    }

    if (els.power) {
      els.power.textContent = `${purchasingPower} %`;
      els.power.classList.toggle('impact-stat__num--alert', purchasingPower <= 70);
    }

    if (els.basketCount) {
      els.basketCount.textContent = `${goodsBought} de 10 bienes`;
    }

    els.basketUnits.forEach((unit, idx) => {
      unit.classList.toggle('is-lost', idx >= goodsBought);
    });

    presets.forEach((btn) => {
      btn.classList.toggle('is-active', Number(btn.dataset.mPreset) === M);
    });

    if (els.summary) {
      if (M === 100) {
        els.summary.textContent =
          'Con dinero y producción equilibrados, el nivel de precios permanece estable (1,00) y tu billete conserva íntegro su poder de compra.';
      } else if (growOutput) {
        els.summary.textContent = `Aunque la producción real crece hasta ${Q}, el dinero (M = ${M}) avanza aún más rápido: el nivel de precios sube un ${inflationPct} % y 100 u.m. solo compran el ${purchasingPower} % de la cesta original.`;
      } else {
        els.summary.textContent = `Con la misma producción real (Q = 100), ampliar la oferta monetaria a ${M} eleva el nivel de precios un ${inflationPct} % y reduce el poder adquisitivo de 100 u.m. al ${purchasingPower} %.`;
      }
    }
  };

  slider.addEventListener('input', update);
  toggleQ?.addEventListener('change', update);

  presets.forEach((btn) => {
    btn.addEventListener('click', () => {
      slider.value = btn.dataset.mPreset;
      update();
    });
  });

  update();
}

/**
 * Inicializa el acordeón interactivo de debates dialécticos (Sección 2).
 */
export function initDialecticAccordion() {
  const container = document.getElementById('dialectic-list');
  if (!container) return;

  container.innerHTML = DIALECTIC_DEBATES.map((debate, index) => {
    const isOpen = index === 0;
    const panelId = `debate-panel-${debate.id}`;
    const btnId = `debate-btn-${debate.id}`;

    return `
      <article class="debate-item ${isOpen ? 'is-open' : ''}">
        <button
          type="button"
          class="debate-trigger"
          id="${btnId}"
          aria-expanded="${isOpen}"
          aria-controls="${panelId}"
        >
          <span class="debate-trigger__num tabular">${debate.number}</span>
          <span class="debate-trigger__text">
            <span class="debate-trigger__label">Objeción habitual</span>
            <span class="debate-trigger__myth">${debate.objection}</span>
          </span>
          <span class="debate-trigger__icon" aria-hidden="true">
            <svg width="14" height="14" viewBox="0 0 14 14" fill="none">
              <path d="M7 2v10M2 7h10" stroke="currentColor" stroke-width="1.6" stroke-linecap="round"/>
            </svg>
          </span>
        </button>

        <div
          class="debate-panel"
          id="${panelId}"
          role="region"
          aria-labelledby="${btnId}"
          ${isOpen ? '' : 'hidden'}
        >
          <div class="debate-steps">
            <div class="debate-step debate-step--turn">
              <span class="debate-step__tag">Paso 1 · El giro dialéctico</span>
              <p>${debate.turn}</p>
            </div>
            <div class="debate-step debate-step--econ">
              <span class="debate-step__tag">Paso 2 · El argumento económico</span>
              <p>${debate.argument}</p>
            </div>
          </div>
        </div>
      </article>
    `;
  }).join('');

  const triggers = Array.from(container.querySelectorAll('.debate-trigger'));

  triggers.forEach((btn) => {
    btn.addEventListener('click', () => {
      const item = btn.closest('.debate-item');
      const panelId = btn.getAttribute('aria-controls');
      const panel = panelId ? document.getElementById(panelId) : null;
      if (!item || !panel) return;

      const willOpen = btn.getAttribute('aria-expanded') !== 'true';

      // Cierra los demás para mantener la lectura enfocada y limpia
      triggers.forEach((otherBtn) => {
        if (otherBtn === btn) return;
        const otherItem = otherBtn.closest('.debate-item');
        const otherPanelId = otherBtn.getAttribute('aria-controls');
        const otherPanel = otherPanelId ? document.getElementById(otherPanelId) : null;
        otherBtn.setAttribute('aria-expanded', 'false');
        otherItem?.classList.remove('is-open');
        if (otherPanel) otherPanel.hidden = true;
      });

      btn.setAttribute('aria-expanded', String(willOpen));
      item.classList.toggle('is-open', willOpen);
      panel.hidden = !willOpen;
    });
  });
}
