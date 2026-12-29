import { menuData } from './data.js';
import { orderStore, isMenuComplete } from './state.js';
import { getOpenStatus } from './schedule.js';
import { buildWhatsappUrl, getTotal } from './message.js';
import { focusMenuBuilder } from './renderMenu.js';
import { formatPrice } from './utils.js';

/**
 * Genera la barra fija con el total del pedido
 */
const buildFloatingBar = () => {
    const bar = document.createElement('div');
    bar.id = 'checkout-bar';
    bar.inert = true; // Oculta también para teclado y lectores de pantalla
    bar.className = 'fixed bottom-0 left-0 w-full bg-dark/95 backdrop-blur-md border-t border-wood/30 p-4 transform translate-y-full transition-transform duration-500 z-50 shadow-[0_-15px_40px_-10px_rgba(0,0,0,0.7)] flex justify-center';
    bar.innerHTML = `
        <div class="max-w-7xl w-full sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-3 sm:gap-4">
            <div class="text-center sm:text-left">
                <p class="text-lg font-serif font-bold text-white"><span id="checkout-count"></span> · <span id="checkout-total" class="text-wood"></span></p>
                <p id="checkout-status" class="text-sm text-wood-light" hidden></p>
            </div>
            <div class="flex w-full sm:w-auto gap-3">
                <button id="btn-add-menu" type="button" class="flex-1 sm:flex-none px-5 py-3.5 rounded-xl font-medium text-wood border border-wood/40 hover:border-wood hover:text-wood-light transition-colors">Agregar otro</button>
                <button id="btn-whatsapp" type="button" class="flex-1 sm:flex-none px-5 py-3.5 rounded-xl font-medium text-dark bg-[#25D366] hover:bg-[#20bd5a] transition-colors">Pedir</button>
            </div>
        </div>
    `;
    document.body.appendChild(bar);
    return bar;
};

/**
 * Inicialización reactiva
 */
export const initOrderModule = () => {
    const bar = buildFloatingBar();
    const btnAddMenu = bar.querySelector('#btn-add-menu');
    const btnWhatsapp = bar.querySelector('#btn-whatsapp');

    const renderBar = () => {
        const { completeMenus, activeMenu } = orderStore;
        const count = completeMenus.length;
        const isVisible = count > 0;

        bar.querySelector('#checkout-count').textContent = count === 1 ? '1 menú listo' : `${count} menús listos`;
        bar.querySelector('#checkout-total').textContent = formatPrice(getTotal(completeMenus));
        btnAddMenu.hidden = !isMenuComplete(activeMenu);
        btnWhatsapp.disabled = !orderStore.canSubmit();

        // Avisa si el pedido se está armando con el local cerrado
        const { isOpen, text } = getOpenStatus(menuData.infoBase.horario);
        const notice = bar.querySelector('#checkout-status');
        notice.textContent = text;
        notice.hidden = isOpen;

        bar.classList.toggle('translate-y-full', !isVisible);
        bar.inert = !isVisible;
        reserveBarSpace();
    };

    // Deja espacio al final de la página para que la barra no tape el pie
    const reserveBarSpace = () => {
        document.body.style.paddingBottom = bar.inert ? '' : `${bar.offsetHeight}px`;
    };

    orderStore.addEventListener('order:change', renderBar);
    window.addEventListener('resize', reserveBarSpace);

    btnAddMenu.addEventListener('click', () => {
        orderStore.addMenu();
        focusMenuBuilder();
    });

    btnWhatsapp.addEventListener('click', () => {
        if (!orderStore.canSubmit()) return;
        window.open(buildWhatsappUrl(orderStore.menus), '_blank', 'noopener,noreferrer');
    });
};

initOrderModule();
