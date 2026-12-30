import { menuData } from './data.js';
import { orderStore, getMissingSteps } from './state.js';
import { getOpenStatus } from './schedule.js';
import { getTotal } from './message.js';
import { buildTray, renderTray } from './tray.js';
import { focusMenuBuilder } from './renderMenu.js';
import { openSummary } from './summary.js';
import { formatPrice } from './utils.js';

/**
 * Genera la bandeja con el total: barra fija abajo en celular, panel al costado en escritorio
 */
const buildCheckoutBar = () => {
    const bar = document.createElement('div');
    bar.id = 'checkout-bar';
    bar.setAttribute('role', 'region');
    bar.setAttribute('aria-label', 'Tu bandeja');
    // En celular, vacía queda fuera de la pantalla e invisible también para teclado y lectores
    bar.className = 'on-dark fixed inset-x-0 bottom-0 z-40 rounded-t-3xl bg-greda px-5 pb-4 pt-3 text-white transition-[transform,visibility] duration-300 data-[empty=true]:max-lg:invisible data-[empty=true]:max-lg:translate-y-full lg:sticky lg:top-24 lg:rounded-[2rem] lg:p-6';
    bar.innerHTML = `
        <div class="mx-auto max-w-lg">
            <div class="flex items-center gap-4 lg:block">
                <div id="checkout-tray" class="w-28 shrink-0 lg:mb-5 lg:w-full"></div>
                <div class="min-w-0">
                    <p id="checkout-message" aria-live="polite" class="font-display text-xl font-extrabold leading-tight lg:text-2xl"></p>
                    <p id="checkout-summary" class="text-lg" hidden><span id="checkout-count"></span> <span id="checkout-total" class="font-bold text-choclo"></span></p>
                    <p id="checkout-status" class="text-base text-white/80" hidden></p>
                </div>
            </div>
            <div id="checkout-actions" class="mt-3 flex gap-2.5 lg:mt-5 lg:flex-col-reverse" hidden>
                <button id="btn-add-menu" type="button" class="btn flex-1 border-2 border-white/40 px-3 text-white hover:border-white lg:flex-none">Agregar otro</button>
                <button id="btn-review" type="button" class="btn flex-1 bg-choclo px-3 text-greda hover:bg-white lg:flex-none">Revisar pedido</button>
            </div>
        </div>
    `;
    bar.querySelector('#checkout-tray').innerHTML = buildTray();
    document.getElementById('tray-slot').appendChild(bar);
    return bar;
};

const formatList = new Intl.ListFormat('es', { type: 'conjunction' });

const buildMessage = (missing) => {
    if (missing.length === 0) return 'Tu bandeja está lista';
    if (missing.length === 4) return 'Elige algo y aparecerá en tu bandeja';
    return `Te falta elegir ${formatList.format(missing)}`;
};

/**
 * Inicialización reactiva
 */
export const initOrderModule = () => {
    const bar = buildCheckoutBar();
    const btnAddMenu = bar.querySelector('#btn-add-menu');

    const renderBar = () => {
        const { menus, completeMenus, activeMenu } = orderStore;
        const count = completeMenus.length;
        const missing = getMissingSteps(activeMenu);

        renderTray(bar, activeMenu);
        bar.querySelector('#checkout-message').textContent = buildMessage(missing);
        bar.querySelector('#checkout-summary').hidden = count === 0;
        bar.querySelector('#checkout-actions').hidden = count === 0;
        bar.querySelector('#checkout-count').textContent = count === 1 ? '1 menú,' : `${count} menús,`;
        bar.querySelector('#checkout-total').textContent = formatPrice(getTotal(completeMenus));
        btnAddMenu.hidden = missing.length > 0;

        // Avisa si el pedido se está armando con el local cerrado
        const { isOpen, text } = getOpenStatus(menuData.infoBase.horario);
        const notice = bar.querySelector('#checkout-status');
        notice.textContent = text;
        notice.hidden = isOpen || count === 0;

        bar.dataset.empty = menus.length === 0;
        reserveBarSpace();
    };

    // En celular, deja espacio al final de la página para que la barra no tape el pie
    const reserveBarSpace = () => {
        const isCovering = getComputedStyle(bar).position === 'fixed' && bar.dataset.empty === 'false';
        document.body.style.paddingBottom = isCovering ? `${bar.offsetHeight}px` : '';
    };

    orderStore.addEventListener('order:change', renderBar);
    window.addEventListener('resize', reserveBarSpace);

    renderBar();

    btnAddMenu.addEventListener('click', () => {
        orderStore.addMenu();
        focusMenuBuilder();
    });

    bar.querySelector('#btn-review').addEventListener('click', openSummary);
};

initOrderModule();
