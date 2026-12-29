import { menuData } from './data.js';
import { orderStore } from './state.js';
import { escapeHTML, sanitizeURL } from './utils.js';

// ==========================================
// GENERADORES DE TEMPLATE (HTML)
// ==========================================
const SOLD_OUT_BADGE = '<span class="shrink-0 px-2.5 py-1 rounded-full bg-black/60 text-gray-200 text-xs font-medium">Agotado</span>';

const buildOptionButton = (category, { nombre, disponible }) => `
    <button type="button"
            data-category="${escapeHTML(category)}"
            data-value="${escapeHTML(nombre)}"
            ${disponible ? '' : 'disabled'}
            class="menu-option group relative w-full text-left p-4 rounded-xl border border-white/5 bg-white/5 transition-all duration-200 overflow-hidden ${disponible ? 'hover:border-wood/40 hover:bg-white/10' : 'cursor-not-allowed'}">
        <span class="flex items-center justify-between gap-3 relative z-10">
            <span class="${disponible ? 'text-gray-300 group-hover:text-white transition-colors' : 'text-gray-400 line-through'}">${escapeHTML(nombre)}</span>
            ${disponible ? '' : SOLD_OUT_BADGE}
        </span>
        <span class="option-selected-ring absolute inset-0 border-2 border-wood bg-wood/10 rounded-xl opacity-0 scale-95 transition-all duration-300 pointer-events-none"></span>
    </button>
`;

const DISH_PLACEHOLDER = `
    <div class="w-full h-full flex items-center justify-center bg-gradient-to-br from-dark-lighter to-dark" aria-hidden="true">
        <svg aria-hidden="true" class="w-14 h-14 text-wood/50" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="1" d="M6 3v5a3 3 0 006 0V3M9 3v18M18 21V3c-2.5 1.5-3.5 4.5-3.5 9H18"></path></svg>
    </div>
`;

const buildDishImage = (especial, imgClass) => especial.imagenUrl
    ? `<img src="${sanitizeURL(especial.imagenUrl)}" alt="${escapeHTML(especial.nombre)}" loading="lazy" class="dish-image w-full h-full object-cover ${imgClass}">`
    : DISH_PLACEHOLDER;

const buildSection = (stepNumber, title, contentHTML) => `
    <section aria-labelledby="step-${stepNumber}" class="bg-dark-surface border border-white/5 rounded-2xl p-4 sm:p-6 md:p-8 shadow-xl relative overflow-hidden">
        <h3 id="step-${stepNumber}" class="text-xl md:text-2xl font-serif text-white mb-6 flex items-center gap-3 relative z-10">
            <span class="w-10 h-10 rounded-full bg-wood/10 text-wood flex items-center justify-center text-sm font-bold border border-wood/20 shrink-0">
                ${stepNumber}
            </span>
            ${escapeHTML(title)}
        </h3>
        <div class="relative z-10">
            ${contentHTML}
        </div>
    </section>
`;

const buildFondoSection = () => {
    const especialesHTML = menuData.fondos.especiales.map(esp => `
        <article class="relative bg-dark-lighter border border-white/5 rounded-xl overflow-hidden flex flex-col group h-full">
            <button type="button" aria-label="Elegir ${escapeHTML(esp.nombre)}" ${esp.disponible ? '' : 'disabled'} class="menu-option absolute inset-0 z-10 rounded-xl focus-visible:-outline-offset-4 ${esp.disponible ? '' : 'cursor-not-allowed'}" data-category="fondo-especial" data-value="${escapeHTML(esp.id)}">
                <span class="option-selected-ring absolute inset-0 border-2 border-wood rounded-xl opacity-0 scale-95 transition-all duration-300 pointer-events-none"></span>
            </button>
            <div class="relative h-48 bg-dark overflow-hidden">
                <div class="absolute inset-0 bg-gradient-to-t from-dark-lighter to-transparent z-10"></div>
                ${esp.disponible ? '' : `<div class="absolute top-4 right-4 z-20">${SOLD_OUT_BADGE}</div>`}
                ${buildDishImage(esp, 'opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500')}
            </div>
            <div class="p-5 flex-grow flex flex-col justify-between relative z-20 pointer-events-none">
                <div class="mb-4">
                    <h4 class="text-xl font-serif text-white mb-2 group-hover:text-wood-light transition-colors">${escapeHTML(esp.nombre)}</h4>
                    <p class="text-sm text-gray-400 line-clamp-2">${escapeHTML(esp.descripcion)}</p>
                </div>
                <button type="button" class="btn-detalle inline-flex items-center gap-2 text-sm text-wood hover:text-wood-light font-medium uppercase tracking-wider pointer-events-auto z-30 transition-colors w-max" data-id="${escapeHTML(esp.id)}" aria-label="Ver detalle de ${escapeHTML(esp.nombre)}">
                    Ver detalle  
                    <svg aria-hidden="true" class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path></svg>
                </button>
            </div>
        </article>
    `).join('');

    return buildSection('2', 'Plato de Fondo', `
        <div class="grid grid-cols-3 sm:flex gap-2 mb-6 sm:mb-8 border-b border-white/10 pb-4" role="tablist" aria-label="Tipo de plato de fondo">
            <button type="button" role="tab" id="btn-tab-armado" aria-controls="tab-armado" class="fondo-tab" data-tab="armado">Arma tu plato</button>
            <button type="button" role="tab" id="btn-tab-especial" aria-controls="tab-especial" class="fondo-tab" data-tab="especial">Especialidades</button>
            <button type="button" role="tab" id="btn-tab-vegetariano" aria-controls="tab-vegetariano" class="fondo-tab" data-tab="vegetariano">Vegetariano</button>
        </div>

        <div id="tab-armado" role="tabpanel" aria-labelledby="btn-tab-armado" class="tab-content">
            <div class="mb-4 text-sm font-medium text-wood uppercase tracking-wider flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-wood"></div> Elige tu Base
            </div>
            <div role="group" aria-label="Base" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${menuData.fondos.bases.map(opt => buildOptionButton('fondo-base', opt)).join('')}
            </div>
             
            <div class="mt-8 mb-4 text-sm font-medium text-wood uppercase tracking-wider flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-wood"></div> Elige tu Proteína
            </div>
            <div role="group" aria-label="Proteína" class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${menuData.fondos.proteinas.map(opt => buildOptionButton('fondo-proteina', opt)).join('')}
            </div>
        </div>

        <div id="tab-especial" role="tabpanel" aria-labelledby="btn-tab-especial" class="tab-content hidden">
            <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${especialesHTML}
            </div>
        </div>

        <div id="tab-vegetariano" role="tabpanel" aria-labelledby="btn-tab-vegetariano" class="tab-content hidden">
            <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
                ${menuData.fondos.vegetariano.map(opt => buildOptionButton('fondo-vegetariano', opt)).join('')}
            </div>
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

const TAB_BASE = 'fondo-tab px-0 sm:px-5 py-3 sm:py-2.5 text-[11px] min-[360px]:text-xs sm:text-base rounded-xl font-medium transition-all';
const TAB_ACTIVE = `${TAB_BASE} bg-wood text-dark shadow-lg shadow-wood/20 active`;
const TAB_INACTIVE = `${TAB_BASE} bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 border border-transparent`;

/**
 * Pinta en pantalla el menú activo. El estado manda: los clics solo lo modifican.
 */
const renderSelection = (container) => {
    const { activeMenu, activeIndex, menus } = orderStore;

    container.querySelectorAll('.menu-option').forEach(btn => {
        const isSelected = btn.dataset.value === getSelectedValue(activeMenu, btn.dataset.category);
        btn.setAttribute('aria-pressed', isSelected);
        btn.classList.toggle('border-transparent', isSelected);
        const ring = btn.querySelector('.option-selected-ring');
        ring.classList.toggle('opacity-100', isSelected);
        ring.classList.toggle('scale-100', isSelected);
        ring.classList.toggle('opacity-0', !isSelected);
        ring.classList.toggle('scale-95', !isSelected);
    });

    const { tipo } = activeMenu.fondo;
    container.querySelectorAll('.fondo-tab').forEach(btn => {
        const isCurrent = btn.dataset.tab === tipo;
        btn.setAttribute('aria-selected', isCurrent);
        btn.tabIndex = isCurrent ? 0 : -1; // Entre pestañas se avanza con las flechas
        btn.className = isCurrent ? TAB_ACTIVE : TAB_INACTIVE;
    });
    container.querySelectorAll('.tab-content').forEach(content => {
        content.classList.toggle('hidden', content.id !== `tab-${tipo}`);
    });

    container.querySelector('#menu-title').textContent =
        activeIndex === 0 && menus.length < 2 ? 'Arma tu Menú de Hoy' : `Arma el Menú ${activeIndex + 1}`;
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
    dialog.className = 'bg-dark-surface text-white border border-wood/20 rounded-2xl p-0 w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto shadow-2xl backdrop:bg-black/80';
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
            <button type="button" aria-label="Cerrar" class="btn-close-modal absolute top-4 right-4 z-20 bg-dark/60 hover:bg-wood text-white hover:text-dark rounded-full p-2 transition-all backdrop-blur-sm">
                <svg aria-hidden="true" class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
            </button>
            <div class="relative h-64 bg-dark">
                <div class="absolute inset-0 bg-gradient-to-t from-dark-surface to-transparent z-10"></div>
                ${buildDishImage(especial, '')}
            </div>
            <div class="p-6 md:p-8 relative z-20 -mt-10">
                <span class="inline-block px-3 py-1 bg-wood text-dark text-xs font-bold uppercase tracking-wider rounded-full mb-3">Especialidad</span>
                <h2 id="modal-title" class="text-2xl md:text-3xl font-serif mb-3">${escapeHTML(especial.nombre)}</h2>
                <p class="text-gray-300 mb-6 leading-relaxed text-sm md:text-base">${escapeHTML(especial.descripcion)}</p>
                <div class="bg-dark/50 rounded-xl p-5 border border-white/5">
                    <h3 class="text-wood text-sm font-bold uppercase tracking-wider mb-3">Ingredientes Destacados</h3>
                    <ul class="grid grid-cols-2 gap-2">
                        ${especial.ingredientes.map(ing => `<li class="flex items-start gap-2 text-sm text-gray-400"><span class="text-wood/50 mt-1">•</span> ${escapeHTML(ing)}</li>`).join('')}
                    </ul>
                </div>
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
        <div class="mb-12 text-center">
            <h2 id="menu-title" tabindex="-1" class="text-3xl md:text-4xl font-serif text-white font-bold mb-4 outline-none"></h2>
            <div class="w-24 h-1 bg-wood mx-auto rounded-full"></div>
        </div>
        <div id="steps-container" class="space-y-8">
            ${buildSection('1', 'Entradas', `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${menuData.entradas.map(opt => buildOptionButton('entrada', opt)).join('')}</div>`)}
            ${buildFondoSection()}
            ${buildSection('3', 'Postres', `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${menuData.postres.map(opt => buildOptionButton('postre', opt)).join('')}</div>`)}
            ${buildSection('4', 'Jugos', `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">${menuData.jugos.map(opt => buildOptionButton('jugo', opt)).join('')}</div>`)}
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