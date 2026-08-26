import { menuData } from './data.js';

/**
 * ESTADO GLOBAL DE LA ORDEN
 * Almacena las opciones seleccionadas por el usuario.
 */
export const orderState = {
    entrada: null,
    fondo: {
        tipo: 'armado',
        base: null,
        proteina: null,
        especialId: null,
        vegetariano: null
    },
    postre: null,
    jugo: null
};

/**
 * Utilidad Anti-XSS: Sanitiza texto plano para su inserción segura
 * en HTML y atributos entrecomillados.
 */
const escapeHTML = (str) => {
    if (str === null || str === undefined) return '';
    return String(str)
        .replace(/&/g, '&amp;')
        .replace(/</g, '&lt;')
        .replace(/>/g, '&gt;')
        .replace(/"/g, '&quot;')
        .replace(/'/g, '&#39;')
        .replace(/`/g, '&#96;')
        .replace(/\//g, '&#47;');
};

/**
 * Valida y sanitiza URLs para evitar esquemas peligrosos como javascript: o data:
 */
const sanitizeURL = (url) => {
    if (!url) return '';
    const cleanUrl = String(url).trim();
    // Permite únicamente URLs relativas seguras, https:// o http://
    if (/^(https?:\/\/|\/|\.\/)/i.test(cleanUrl) && !/^javascript:/i.test(cleanUrl)) {
        return escapeHTML(cleanUrl);
    }
    return 'about:blank';
};

/**
 * Función principal de renderizado
 */
export function initMenuRender() {
    const container = document.getElementById('menu-container');
    if (!container) return;

    container.innerHTML = `
        <div class="mb-12 text-center">
            <h2 class="text-3xl md:text-4xl font-serif text-white font-bold mb-4">Arma tu Menú de Hoy</h2>
            <div class="w-24 h-1 bg-wood mx-auto rounded-full"></div>
        </div>
        
        <div id="steps-container" class="space-y-8">
            ${buildSection('PASO 1: Entradas', buildOptionsHTML('entrada', menuData.entradas))}
            ${buildFondoSection()}
            ${buildSection('PASO 3: Postres', buildOptionsHTML('postre', menuData.postres))}
            ${buildSection('PASO 4: Jugos', buildOptionsHTML('jugo', menuData.jugos))}
        </div>

        <div id="modal-container" class="fixed inset-0 z-[100] hidden bg-black/80 backdrop-blur-sm flex items-center justify-center p-4 opacity-0 transition-opacity duration-300">
            <div id="modal-content" class="bg-dark-surface border border-wood/20 rounded-2xl max-w-lg w-full overflow-hidden shadow-2xl transform scale-95 transition-transform duration-300">
            </div>
        </div>
    `;

    attachEventListeners(container);
}

function buildSection(title, contentHTML) {
    const [step, name] = title.split(': ');
    return `
        <div class="bg-dark-surface border border-white/5 rounded-2xl p-6 md:p-8 shadow-xl relative overflow-hidden">
            <h3 class="text-xl md:text-2xl font-serif text-white mb-6 flex items-center gap-3 relative z-10">
                <span class="w-10 h-10 rounded-full bg-wood/10 text-wood flex items-center justify-center text-sm font-bold border border-wood/20 shrink-0">
                    ${escapeHTML(step.replace('PASO ', ''))}
                </span>
                ${escapeHTML(name)}
            </h3>
            <div class="relative z-10">
                ${contentHTML}
            </div>
        </div>
    `;
}

function buildFondoSection() {
    return buildSection('PASO 2: Plato de Fondo', `
        <div class="flex flex-wrap gap-2 mb-8 border-b border-white/10 pb-4">
            <button class="fondo-tab active px-5 py-2.5 rounded-xl bg-wood text-dark font-medium transition-all shadow-lg shadow-wood/20" data-tab="armado">
                Arma tu plato
            </button>
            <button class="fondo-tab px-5 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-transparent" data-tab="especial">
                Especialidades
            </button>
            <button class="fondo-tab px-5 py-2.5 rounded-xl bg-white/5 text-gray-400 hover:text-white hover:bg-white/10 transition-all border border-transparent" data-tab="vegetariano">
                Vegetariano
            </button>
        </div>

        <div id="tab-armado" class="tab-content block animate-fade-in">
            <div class="mb-4 text-sm font-medium text-wood uppercase tracking-wider flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-wood"></div> Elige tu Base
            </div>
            ${buildOptionsHTML('fondo-base', menuData.fondos.bases)}
            
            <div class="mt-8 mb-4 text-sm font-medium text-wood uppercase tracking-wider flex items-center gap-2">
                <div class="w-1.5 h-1.5 rounded-full bg-wood"></div> Elige tu Proteína
            </div>
            ${buildOptionsHTML('fondo-proteina', menuData.fondos.proteinas)}
        </div>

        <div id="tab-especial" class="tab-content hidden animate-fade-in">
             <div class="grid grid-cols-1 md:grid-cols-2 gap-6">
                ${menuData.fondos.especiales.map(esp => `
                    <div class="relative bg-dark-lighter border border-white/5 rounded-xl overflow-hidden flex flex-col group h-full">
                        <button class="menu-option absolute inset-0 z-10 focus:outline-none" data-category="fondo-especial" data-value="${escapeHTML(esp.id)}">
                            <div class="absolute inset-0 border-2 border-wood rounded-xl opacity-0 scale-95 transition-all duration-300 option-selected-ring pointer-events-none"></div>
                        </button>
                        
                        <div class="relative h-48 bg-dark overflow-hidden">
                            <div class="absolute inset-0 bg-gradient-to-t from-dark-lighter to-transparent z-10"></div>
                            <!-- APLICACIÓN DE PARCHE DE SEGURIDAD: Uso de sanitizeURL() para atributos src -->
                            <img src="${sanitizeURL(esp.imagenUrl)}" alt="${escapeHTML(esp.nombre)}" class="w-full h-full object-cover opacity-70 group-hover:opacity-100 group-hover:scale-105 transition-all duration-500 fallback-img">
                        </div>
                        
                        <div class="p-5 flex-grow flex flex-col justify-between relative z-20 pointer-events-none">
                            <div class="mb-4">
                                <h4 class="text-xl font-serif text-white mb-2 group-hover:text-wood-light transition-colors">${escapeHTML(esp.nombre)}</h4>
                                <p class="text-sm text-gray-400 line-clamp-2">${escapeHTML(esp.descripcion)}</p>
                            </div>
                            
                            <button type="button" class="btn-detalle inline-flex items-center gap-2 text-sm text-wood hover:text-wood-light font-medium uppercase tracking-wider pointer-events-auto z-30 transition-colors w-max" data-id="${escapeHTML(esp.id)}">
                                Ver detalle 
                                <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path>
                                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M2.458 12C3.732 7.943 7.523 5 12 5c4.478 0 8.268 2.943 9.542 7-1.274 4.057-5.064 7-9.542 7-4.477 0-8.268-2.943-9.542-7z"></path>
                                </svg>
                            </button>
                        </div>
                    </div>
                `).join('')}
             </div>
        </div>

        <div id="tab-vegetariano" class="tab-content hidden animate-fade-in">
            ${buildOptionsHTML('fondo-vegetariano', menuData.fondos.vegetariano)}
        </div>
    `);
}

function buildOptionsHTML(category, optionsArray) {
    return `<div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
        ${optionsArray.map(opt => `
            <button data-category="${escapeHTML(category)}" data-value="${escapeHTML(opt)}" class="menu-option group relative w-full text-left p-4 rounded-xl border border-white/5 bg-white/5 hover:border-wood/40 hover:bg-white/10 transition-all duration-200 focus:outline-none overflow-hidden">
                <span class="block text-gray-300 group-hover:text-white transition-colors relative z-10">${escapeHTML(opt)}</span>
                <div class="absolute inset-0 border-2 border-wood bg-wood/10 rounded-xl opacity-0 scale-95 transition-all duration-300 pointer-events-none option-selected-ring"></div>
            </button>
        `).join('')}
    </div>`;
}

function attachEventListeners(container) {
    container.addEventListener('click', (e) => {
        const optionBtn = e.target.closest('.menu-option');
        if (optionBtn) {
            handleOptionSelect(optionBtn);
        }

        const tabBtn = e.target.closest('.fondo-tab');
        if (tabBtn) {
            handleTabSwitch(tabBtn, container);
        }

        const detailBtn = e.target.closest('.btn-detalle');
        if (detailBtn) {
            openModal(detailBtn.dataset.id);
        }

        const closeModalBtn = e.target.closest('.btn-close-modal');
        if (closeModalBtn) {
            closeModal();
        }
    });

    const modalContainer = document.getElementById('modal-container');
    if (modalContainer) {
        modalContainer.addEventListener('click', (e) => {
            if (e.target === modalContainer) closeModal();
        });
    }
}

function handleOptionSelect(button) {
    const category = button.dataset.category;
    const value = button.dataset.value;

    if (category === 'entrada') orderState.entrada = value;
    else if (category === 'fondo-base') orderState.fondo.base = value;
    else if (category === 'fondo-proteina') orderState.fondo.proteina = value;
    else if (category === 'fondo-especial') orderState.fondo.especialId = value;
    else if (category === 'fondo-vegetariano') orderState.fondo.vegetariano = value;
    else if (category === 'postre') orderState.postre = value;
    else if (category === 'jugo') orderState.jugo = value;

    const siblingButtons = document.querySelectorAll(`.menu-option[data-category="${category}"]`);
    siblingButtons.forEach(btn => {
        const ring = btn.querySelector('.option-selected-ring');
        if (ring) {
            ring.classList.remove('opacity-100', 'scale-100');
            ring.classList.add('opacity-0', 'scale-95');
        }
        btn.classList.remove('border-transparent');
    });

    const selectedRing = button.querySelector('.option-selected-ring');
    if (selectedRing) {
        selectedRing.classList.remove('opacity-0', 'scale-95');
        selectedRing.classList.add('opacity-100', 'scale-100');
    }
    button.classList.add('border-transparent');
}

function handleTabSwitch(tabButton, container) {
    const tabName = tabButton.dataset.tab;
    orderState.fondo.tipo = tabName;

    const allTabs = container.querySelectorAll('.fondo-tab');
    allTabs.forEach(btn => {
        btn.classList.remove('bg-wood', 'text-dark', 'shadow-lg', 'shadow-wood/20');
        btn.classList.add('bg-white/5', 'text-gray-400');
    });
    tabButton.classList.remove('bg-white/5', 'text-gray-400');
    tabButton.classList.add('bg-wood', 'text-dark', 'shadow-lg', 'shadow-wood/20');

    const allContents = container.querySelectorAll('.tab-content');
    allContents.forEach(content => {
        content.classList.remove('block');
        content.classList.add('hidden');
    });
    
    const targetContent = container.querySelector(`#tab-${tabName}`);
    if (targetContent) {
        targetContent.classList.remove('hidden');
        targetContent.classList.add('block');
    }
}

function openModal(especialId) {
    const especial = menuData.fondos.especiales.find(e => e.id === especialId);
    if (!especial) return;

    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');

    modalContent.innerHTML = `
        <div class="relative">
            <button class="btn-close-modal absolute top-4 right-4 z-20 bg-dark/60 hover:bg-wood text-white hover:text-dark rounded-full p-2 transition-all backdrop-blur-sm focus:outline-none">
                <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path>
                </svg>
            </button>
            
            <div class="relative h-64 bg-dark">
                <div class="absolute inset-0 bg-gradient-to-t from-dark-surface to-transparent z-10"></div>
                <!-- APLICACIÓN DE PARCHE DE SEGURIDAD: Uso de sanitizeURL() para atributos src -->
                <img src="${sanitizeURL(especial.imagenUrl)}" class="w-full h-full object-cover fallback-img" alt="${escapeHTML(especial.nombre)}">
            </div>
            
            <div class="p-6 md:p-8 relative z-20 -mt-10">
                <span class="inline-block px-3 py-1 bg-wood text-dark text-xs font-bold uppercase tracking-wider rounded-full mb-3">Especialidad</span>
                <h3 class="text-2xl md:text-3xl font-serif text-white mb-3">${escapeHTML(especial.nombre)}</h3>
                <p class="text-gray-300 mb-6 leading-relaxed">${escapeHTML(especial.descripcion)}</p>
                
                <div class="bg-dark/50 rounded-xl p-5 border border-white/5">
                    <h4 class="text-wood text-sm font-bold uppercase tracking-wider mb-3 flex items-center gap-2">
                        <svg class="w-4 h-4" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M19 11H5m14 0a2 2 0 012 2v6a2 2 0 01-2 2H5a2 2 0 01-2-2v-6a2 2 0 012-2m14 0V9a2 2 0 00-2-2M5 11V9a2 2 0 002-2m0 0V5a2 2 0 012-2h6a2 2 0 012 2v2M7 7h10"></path></svg>
                        Ingredientes Destacados
                    </h4>
                    <ul class="grid grid-cols-2 gap-2">
                        ${especial.ingredientes.map(ing => `
                            <li class="flex items-start gap-2 text-sm text-gray-400">
                                <span class="text-wood/50 mt-1">•</span> ${escapeHTML(ing)}
                            </li>
                        `).join('')}
                    </ul>
                </div>
            </div>
        </div>
    `;

    modalContainer.classList.remove('hidden');
    setTimeout(() => {
        modalContainer.classList.remove('opacity-0');
        modalContent.classList.remove('scale-95');
    }, 10);
}

function closeModal() {
    const modalContainer = document.getElementById('modal-container');
    const modalContent = document.getElementById('modal-content');
    
    modalContainer.classList.add('opacity-0');
    modalContent.classList.add('scale-95');
    
    setTimeout(() => {
        modalContainer.classList.add('hidden');
        modalContent.innerHTML = '';
    }, 300);
}

if (typeof window !== 'undefined') {
    document.addEventListener('DOMContentLoaded', () => {
        const style = document.createElement('style');
        style.innerHTML = `
            .animate-fade-in { animation: fadeIn 0.4s ease-out forwards; }
            @keyframes fadeIn { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }
            .fallback-img { position: relative; background: #111518; }
            .fallback-img::after { content: "Imagen no disponible"; position: absolute; inset: 0; display: flex; align-items: center; justify-content: center; background: #1A2026; color: #4b5563; font-size: 0.875rem; z-index: 2; }
        `;
        document.head.appendChild(style);
        
        initMenuRender();
    });
}