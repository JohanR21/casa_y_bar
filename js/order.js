import { menuData } from './data.js';
import { orderStore } from './state.js';
import { getOpenStatus } from './schedule.js';

/**
 * Genera la barra de confirmación fija
 */
const buildFloatingBar = () => {
    const bar = document.createElement('div');
    bar.id = 'checkout-bar';
    bar.inert = true; // Oculta también para teclado y lectores de pantalla
    bar.className = 'fixed bottom-0 left-0 w-full bg-dark/95 backdrop-blur-md border-t border-wood/30 p-4 transform translate-y-full transition-transform duration-500 z-50 shadow-[0_-15px_40px_-10px_rgba(0,0,0,0.7)] flex justify-center';
    
    // Escapar el precio que viene de la data
    const escapeHTML = (str) => String(str).replace(/[&<>"'`/]/g, char => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;', '/': '&#47;'}[char]));

    bar.innerHTML = `
        <div class="max-w-7xl w-full px-4 sm:px-6 lg:px-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <div class="text-center sm:text-left">
                <p class="text-sm text-gray-400 tracking-wide uppercase font-medium mb-1">¡Menú Completado!</p>
                <p class="text-xl font-serif font-bold text-white">Total a pagar: <span class="text-wood">${escapeHTML(menuData.infoBase.precioMenuCompleto)}</span></p>
                <p id="checkout-status" class="text-sm text-wood-light mt-1" hidden></p>
            </div>
            <button id="btn-whatsapp" type="button" class="w-full sm:w-auto bg-[#25D366] hover:bg-[#20bd5a] text-white px-8 py-3.5 rounded-xl font-medium flex items-center justify-center gap-3 transition-all transform hover:-translate-y-1 shadow-lg shadow-[#25D366]/20">
                <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                Pedir por WhatsApp
            </button>
        </div>
    `;
    document.body.appendChild(bar);
    return bar;
};

/**
 * Formatea el texto del fondo según la categoría activa
 */
const resolveFondoText = (fondo) => {
    switch (fondo.tipo) {
        case 'armado':
            return `${fondo.proteina} con ${fondo.base}`;
        case 'especial': {
            const esp = menuData.fondos.especiales.find(e => e.id === fondo.especialId);
            return esp?.nombre || 'Especialidad del día';
        }
        case 'vegetariano':
            return fondo.vegetariano || 'Opción Vegetariana';
        default:
            return '';
    }
};

/**
 * Genera el mensaje estructurado de WhatsApp
 */
const formatOrderMessage = (state) => {
    const { entrada, fondo, postre, jugo } = state;
    const fondoText = resolveFondoText(fondo);

    return `🍽 *¡Hola Casa & Bar!* Quiero hacer el siguiente pedido:

*MENÚ DEL DÍA (${menuData.infoBase.precioMenuCompleto})*
- Entrada: ${entrada}
- Fondo: ${fondoText}
- Postre: ${postre}
- Jugo: ${jugo}

Quedo atento a los datos para la transferencia. ¡Gracias!`;
};

/**
 * Inicialización reactiva
 */
export const initOrderModule = () => {
    const bar = buildFloatingBar();
    const btnWhatsapp = bar.querySelector('#btn-whatsapp');

    // Avisa en la barra si el pedido se está armando con el local cerrado
    const renderClosedNotice = () => {
        const { isOpen, text } = getOpenStatus(menuData.infoBase.horario);
        const notice = bar.querySelector('#checkout-status');
        notice.textContent = text;
        notice.hidden = isOpen;
    };

    // Deja espacio al final de la página para que la barra no tape el pie
    const reserveBarSpace = () => {
        document.body.style.paddingBottom = orderStore.isComplete() ? `${bar.offsetHeight}px` : '';
    };

    // Suscripción declarativa al estado (sin setTimeout ni clicks al DOM)
    orderStore.addEventListener('order:change', () => {
        const isComplete = orderStore.isComplete();
        bar.classList.toggle('translate-y-full', !isComplete);
        bar.inert = !isComplete;
        renderClosedNotice();
        reserveBarSpace();
    });
    window.addEventListener('resize', reserveBarSpace);

    btnWhatsapp?.addEventListener('click', () => {
        if (!orderStore.isComplete()) return;
        const message = encodeURIComponent(formatOrderMessage(orderStore.state));
        const phone = menuData.infoBase.whatsapp.replace(/\D/g, '');
        window.open(`https://wa.me/${phone}?text=${message}`, '_blank', 'noopener,noreferrer');
    });
};

initOrderModule();