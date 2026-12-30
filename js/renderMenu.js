import { menuData } from './data.js';
import { orderStore, getMissingSteps } from './state.js';
import { escapeHTML, sanitizeURL } from './utils.js';

// ==========================================
// GENERADORES DE TEMPLATE (HTML)
// ==========================================
const SOLD_OUT_BADGE = '<span class="shrink-0 rounded-full bg-greda px-2.5 py-0.5 text-sm font-bold text-white">Agotado</span>';

const CHECK_ICON = '<svg aria-hidden="true" class="h-3.5 w-3.5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="4" d="M5 13l4 4L19 7"></path></svg>';

const buildOptionButton = (category, { nombre, disponible }) => `
    <button type="button"
            data-category="${escapeHTML(category)}"
            data-value="${escapeHTML(nombre)}"
            ${disponible ? '' : 'disabled'}
            class="menu-option group inline-flex min-h-[3.25rem] items-center gap-3 rounded-full border-2 py-2.5 pl-3.5 pr-5 text-left font-bold leading-tight transition duration-200 ${disponible
                ? 'border-greda/15 bg-white hover:border-greda active:scale-[.97] aria-pressed:border-greda aria-pressed:bg-greda aria-pressed:text-white'
                : 'cursor-not-allowed border-dashed border-greda/30 text-greda-muted'}">
        ${disponible ? `<span class="flex h-6 w-6 shrink-0 items-center justify-center rounded-full border-2 border-greda/30 text-transparent transition duration-200 group-aria-pressed:border-choclo group-aria-pressed:bg-choclo group-aria-pressed:text-greda">${CHECK_ICON}</span>` : ''}
        <span class="${disponible ? '' : 'pl-1.5 line-through'}">${escapeHTML(nombre)}</span>
        ${disponible ? '' : SOLD_OUT_BADGE}
    </button>
`;

const buildOptionGroup = (label, category, options) => `
    <div role="group" aria-label="${escapeHTML(label)}" class="flex flex-wrap gap-2.5">
        ${options.map(opt => buildOptionButton(category, opt)).join('')}
    </div>
`;

const DISH_PLACEHOLDER = `
    <div class="flex h-full w-full items-center justify-center bg-choclo" aria-hidden="true">
        <svg aria-hidden="true" class="h-16 w-16 text-greda" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1.5" d="M6 3v5a3 3 0 006 0V3M9 3v18M18 21V3c-2.5 1.5-3.5 4.5-3.5 9H18"></path></svg>
    </div>
`;

const buildDishImage = (especial, imgClass) => especial.imagenUrl
    ? `<img src="${sanitizeURL(especial.imagenUrl)}" alt="${escapeHTML(especial.nombre)}" loading="lazy" class="dish-image h-full w-full object-cover ${imgClass}">`
    : DISH_PLACEHOLDER;

/** `step` es el nombre que usa getMissingSteps() para el paso */
const buildSection = (id, step, title, contentHTML) => `
    <section aria-labelledby="step-${id}" class="border-t-2 border-greda/15 py-9 lg:py-11">
        <div class="mb-5 flex items-baseline justify-between gap-4">
            <h3 id="step-${id}" class="text-[2rem] leading-none lg:text-4xl">${escapeHTML(title)}</h3>
            <span data-step="${escapeHTML(step)}" class="shrink-0 text-base font-bold"></span>
        </div>
        ${contentHTML}
    </section>
`;

const buildSpecialCard = (esp) => `
    <article class="group relative flex flex-col overflow-hidden rounded-3xl bg-white">
        <button type="button" aria-label="Elegir ${escapeHTML(esp.nombre)}" ${esp.disponible ? '' : 'disabled'} class="menu-option peer absolute inset-0 z-20 rounded-3xl border-4 border-transparent transition duration-200 focus-visible:-outline-offset-8 aria-pressed:border-greda ${esp.disponible ? '' : 'cursor-not-allowed'}" data-category="fondo-especial" data-value="${escapeHTML(esp.id)}"></button>
        <span class="absolute left-4 top-4 z-10 flex scale-75 items-center gap-2 rounded-full bg-greda py-1.5 pl-2 pr-3.5 text-base font-bold text-white opacity-0 transition duration-200 peer-aria-pressed:scale-100 peer-aria-pressed:opacity-100" aria-hidden="true">
            <span class="flex h-6 w-6 items-center justify-center rounded-full bg-choclo text-greda">${CHECK_ICON}</span>Elegido
        </span>
        <div class="relative aspect-[3/2] overflow-hidden bg-greda">
            ${esp.disponible ? '' : `<div class="absolute right-4 top-4 z-10">${SOLD_OUT_BADGE}</div>`}
            ${buildDishImage(esp, `transition duration-500 ${esp.disponible ? 'group-hover:scale-105' : 'grayscale'}`)}
        </div>
        <div class="flex flex-grow flex-col p-5 lg:p-6">
            <h4 class="text-2xl leading-tight">${escapeHTML(esp.nombre)}</h4>
            <p class="mb-3 mt-2 leading-snug text-greda-muted">${escapeHTML(esp.descripcion)}</p>
            <button type="button" class="btn-detalle relative z-30 mt-auto w-max py-2 font-bold text-aji underline decoration-2 underline-offset-4 hover:text-aji-dark" data-id="${escapeHTML(esp.id)}" aria-label="Ver detalle de ${escapeHTML(esp.nombre)}">Ver detalle</button>
        </div>
    </article>
`;

const TABS = [
    ['armado', 'Arma tu plato'],
    ['especial', 'Especialidades'],
    ['vegetariano', 'Vegetariano']
];

const buildTab = ([tipo, label]) => `
    <button type="button" role="tab" id="btn-tab-${tipo}" aria-controls="tab-${tipo}" data-tab="${tipo}" class="fondo-tab min-h-[2.75rem] rounded-full text-xs font-bold tracking-tight transition duration-200 hover:bg-choclo-light aria-selected:bg-choclo min-[360px]:text-[13px] min-[360px]:tracking-normal sm:px-6 sm:text-lg">${label}</button>
`;

const buildFondoSection = () => {
    const { bases, proteinas, especiales, vegetariano } = menuData.fondos;
    return buildSection('fondo', 'plato de fondo', 'Plato de fondo', `
        <div class="mb-7 grid grid-cols-[1fr_1.2fr_1fr] rounded-full bg-white p-1.5 sm:inline-grid sm:grid-cols-3 sm:gap-1" role="tablist" aria-label="Tipo de plato de fondo">
            ${TABS.map(buildTab).join('')}
        </div>

        <div id="tab-armado" role="tabpanel" aria-labelledby="btn-tab-armado" class="tab-content">
            <p class="mb-3 font-bold">Primero, el acompañamiento</p>
            ${buildOptionGroup('Acompañamiento', 'fondo-base', bases)}
            <p class="mb-3 mt-7 font-bold">Ahora, la proteína</p>
            ${buildOptionGroup('Proteína', 'fondo-proteina', proteinas)}
        </div>

        <div id="tab-especial" role="tabpanel" aria-labelledby="btn-tab-especial" class="tab-content hidden">
            <div class="grid gap-5 md:grid-cols-2">
                ${especiales.map(buildSpecialCard).join('')}
            </div>
        </div>

        <div id="tab-vegetariano" role="tabpanel" aria-labelledby="btn-tab-vegetariano" class="tab-content hidden">
            ${buildOptionGroup('Plato vegetariano', 'fondo-vegetariano', vegetariano)}
        </div>
    `);
};

// ==========================================
// CONTROLADORES DE INTERACCIÓN
// ==========================================
const getSelectedValue = ({ entrada, fondo, postre, jugo }, category) => ({
    'entrada': entrada,
    'fondo-base': fondo.base,
    'fondo-proteina': fondo.proteina,
    'fondo-especial': fondo.especialId,
    'fondo-vegetariano': fondo.vegetariano,
    'postre': postre,
    'jugo': jugo
}[category]);

/**
 * Pinta en pantalla el menú activo. El estado manda: los clics solo lo modifican.
 */
const renderSelection = (container) => {
    const { activeMenu, activeIndex, menus } = orderStore;

    container.querySelectorAll('.menu-option').forEach(btn => {
        const isSelected = btn.dataset.value === getSelectedValue(activeMenu, btn.dataset.category);
        btn.setAttribute('aria-pressed', isSelected);
    });

    const { tipo } = activeMenu.fondo;
    container.querySelectorAll('.fondo-tab').forEach(btn => {
        const isCurrent = btn.dataset.tab === tipo;
        btn.setAttribute('aria-selected', isCurrent);
        btn.tabIndex = isCurrent ? 0 : -1; // Entre pestañas se avanza con las flechas
    });
    container.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('hidden', content.id !== `tab-${tipo}`);
    });

    const missing = getMissingSteps(activeMenu);
    container.querySelectorAll('[data-step]').forEach(el => {
        const isDone = !missing.includes(el.dataset.step);
        el.textContent = isDone ? 'Listo' : 'Por elegir';
        el.classList.toggle('text-albahaca', isDone);
        el.classList.toggle('text-greda-muted', !isDone);
    });

    container.querySelector('#menu-title').textContent =
        activeIndex === 0 && menus.length < 2 ? 'Arma tu menú de hoy' : `Arma el menú ${activeIndex + 1}`;
};

/**
 * Lleva la vista y el foco al inicio del menú que se está armando
 */
export const focusMenuBuilder = () => {
    document.getElementById('menu-title').focus({ preventScroll: true });
    document.getElementById('menu-container').scrollIntoView();
};

// ==========================================
// GESTIÓN DEL MODAL CON <dialog> NATIVO
// ==========================================
const createModal = () => {
    const dialog = document.createElement('dialog');
    dialog.id = 'modal-dialog';
    dialog.setAttribute('aria-labelledby', 'modal-title');
    dialog.className = 'w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto rounded-3xl bg-white p-0 text-greda backdrop:bg-greda/80';
    dialog.addEventListener('click', (e) => {
        if (e.target === dialog || e.target.closest('.btn-close-modal')) dialog.close();
    });
    document.body.appendChild(dialog);
    return dialog;
};

const openModal = (especialId) => {
    const especial = menuData.fondos.especiales.find(e => e.id === especialId);
    if (!especial) return;

    const dialog = document.getElementById('modal-dialog') ?? createModal();
    dialog.innerHTML = `
        <div class="relative">
            <button type="button" aria-label="Cerrar" class="btn-close-modal absolute right-4 top-4 z-10 flex h-11 w-11 items-center justify-center rounded-full bg-white text-greda transition duration-200 hover:bg-choclo">
                <svg aria-hidden="true" class="h-5 w-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="3" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div class="aspect-[3/2] bg-greda">${buildDishImage(especial, '')}</div>
            <div class="p-6 sm:p-8">
                <h2 id="modal-title" class="text-3xl leading-tight">${escapeHTML(especial.nombre)}</h2>
                <p class="mt-3 text-greda-muted">${escapeHTML(especial.descripcion)}</p>
                <h3 class="mb-3 mt-6 text-xl">Qué lleva</h3>
                <ul class="flex flex-wrap gap-2">
                    ${especial.ingredientes.map(ing => `<li class="rounded-full bg-choclo-light px-4 py-1.5 text-base font-bold">${escapeHTML(ing)}</li>`).join('')}
                </ul>
            </div>
        </div>
    `;

    dialog.showModal();
};

// ==========================================
// INICIALIZACIÓN
// ==========================================
export function initMenuRender() {
    const container = document.getElementById('menu-container');
    if (!container) return;

    container.innerHTML = `
        <h2 id="menu-title" tabindex="-1" class="mb-8 text-[2.75rem] leading-[.95] outline-none lg:mb-10 lg:text-6xl"></h2>
        <div class="lg:grid lg:grid-cols-[minmax(0,1fr)_23rem] lg:gap-14 xl:grid-cols-[minmax(0,1fr)_26rem] xl:gap-20">
            <div>
                ${buildSection('entrada', 'entrada', 'Entrada', buildOptionGroup('Entrada', 'entrada', menuData.entradas))}
                ${buildFondoSection()}
                ${buildSection('postre', 'postre', 'Postre', buildOptionGroup('Postre', 'postre', menuData.postres))}
                ${buildSection('jugo', 'jugo', 'Jugo', buildOptionGroup('Jugo', 'jugo', menuData.jugos))}
            </div>
            <div id="tray-slot"></div>
        </div>
    `;

    // Si una foto no carga, se reemplaza por el ícono. 'error' no burbujea: se escucha en captura.
    document.addEventListener('error', (e) => {
        if (e.target instanceof HTMLImageElement && e.target.matches('.dish-image')) {
            e.target.outerHTML = DISH_PLACEHOLDER;
        }
    }, true);

    // Delegación centralizada de eventos
    container.addEventListener('click', (e) => {
        const optionBtn = e.target.closest('.menu-option');
        if (optionBtn) orderStore.setCategory(optionBtn.dataset.category, optionBtn.dataset.value);

        const tabBtn = e.target.closest('.fondo-tab');
        if (tabBtn) orderStore.setFondoTipo(tabBtn.dataset.tab);

        const detailBtn = e.target.closest('.btn-detalle');
        if (detailBtn) openModal(detailBtn.dataset.id);
    });

    container.querySelector('[role="tablist"]').addEventListener('keydown', (e) => {
        const step = { ArrowRight: 1, ArrowLeft: -1 }[e.key];
        if (!step) return;
        const tabs = [...container.querySelectorAll('.fondo-tab')];
        const next = tabs.at((tabs.indexOf(e.target) + step) % tabs.length);
        orderStore.setFondoTipo(next.dataset.tab);
        next.focus();
    });

    orderStore.addEventListener('order:change', () => renderSelection(container));
    renderSelection(container);
}

initMenuRender();