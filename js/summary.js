import { menuData } from './data.js';
import { orderStore, getMissingSteps } from './state.js';
import { getOpenStatus } from './schedule.js';
import { buildWhatsappUrl, getTotal, resolveFondoText } from './message.js';
import { focusMenuBuilder } from './renderMenu.js';
import { escapeHTML, formatPrice } from './utils.js';

const ACTION_CLASS = 'py-2 text-sm font-medium underline underline-offset-4 transition-colors';

const FIELD_CLASS = 'w-full mt-1.5 p-3 rounded-xl bg-dark border border-white/20 text-base text-white placeholder:text-gray-400 focus:border-wood focus:outline-none focus:ring-1 focus:ring-wood';

const buildMenuLines = (menu) => {
    const missing = getMissingSteps(menu);
    if (missing.length > 0) {
        return `<p class="text-sm text-amber-300">Incompleto. Falta: ${escapeHTML(missing.join(', '))}.</p>`;
    }
    return `
        <ul class="text-sm text-gray-300 space-y-1">
            <li>${escapeHTML(menu.entrada)}</li>
            <li>${escapeHTML(resolveFondoText(menu.fondo))}</li>
            <li>${escapeHTML(menu.postre)}</li>
            <li>${escapeHTML(menu.jugo)}</li>
        </ul>
    `;
};

const buildMenuCard = (menu, index) => {
    const editLabel = getMissingSteps(menu).length > 0 ? 'Completar' : 'Editar';
    return `
        <li class="p-4 rounded-xl bg-dark/50 border border-white/5">
            <div class="flex items-center justify-between gap-4 mb-1">
                <h3 class="font-medium text-white">Menú ${index + 1}</h3>
                <div class="flex gap-4">
                    <button type="button" data-action="edit" data-index="${index}" aria-label="${editLabel} menú ${index + 1}" class="${ACTION_CLASS} text-wood hover:text-wood-light">${editLabel}</button>
                    <button type="button" data-action="remove" data-index="${index}" aria-label="Quitar menú ${index + 1}" class="${ACTION_CLASS} text-gray-400 hover:text-white">Quitar</button>
                </div>
            </div>
            ${buildMenuLines(menu)}
        </li>
    `;
};

const buildDialog = () => {
    const { direccion } = menuData.infoBase;
    const dialog = document.createElement('dialog');
    dialog.id = 'summary-dialog';
    dialog.setAttribute('aria-labelledby', 'summary-title');
    dialog.className = 'bg-dark-surface text-white border border-wood/20 rounded-2xl p-0 w-[calc(100%-2rem)] max-w-lg max-h-[90dvh] overflow-y-auto shadow-2xl backdrop:bg-black/80 outline-none';
    dialog.innerHTML = `
        <div class="p-5 sm:p-8">
            <div class="flex items-center justify-between gap-4 mb-5">
                <h2 id="summary-title" tabindex="-1" class="text-2xl font-serif font-bold outline-none">Revisa tu pedido</h2>
                <button type="button" data-action="close" aria-label="Cerrar" class="p-2 -mr-2 rounded-full text-gray-300 hover:text-white hover:bg-white/10 transition-colors">
                    <svg class="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M6 18L18 6M6 6l12 12"></path></svg>
                </button>
            </div>
            <ul id="summary-list" class="space-y-3"></ul>
            <form id="summary-form" class="mt-6">
                <label class="block text-sm font-medium text-gray-200 mb-4">
                    Tu nombre
                    <input name="nombre" type="text" required maxlength="60" pattern=".*\\S.*" title="Escribe tu nombre" autocomplete="name" class="${FIELD_CLASS}">
                </label>
                <label class="block text-sm font-medium text-gray-200 mb-4">
                    Comentario (opcional)
                    <textarea name="comentario" rows="2" maxlength="200" placeholder="Alergias o algo que debamos saber" class="${FIELD_CLASS} resize-none"></textarea>
                </label>
                <p class="text-sm text-gray-300 mb-5"><span class="font-medium text-white">Retiro en el local.</span> ${escapeHTML(direccion.lugar)}, ${escapeHTML(direccion.comuna)}. ${escapeHTML(direccion.calle)}.</p>
                <p class="flex items-baseline justify-between gap-4 text-lg font-serif font-bold mb-4">Total <span id="summary-total" class="text-2xl text-wood"></span></p>
                <p id="summary-status" class="text-sm text-wood-light mb-3" hidden></p>
                <p id="summary-warning" class="text-sm text-amber-300 mb-3" hidden>Completa o quita los menús incompletos para poder enviar.</p>
                <button id="btn-whatsapp" type="submit" class="w-full px-6 py-3.5 rounded-xl font-medium text-dark bg-[#25D366] hover:bg-[#20bd5a] disabled:opacity-40 disabled:cursor-not-allowed flex items-center justify-center gap-3 transition-colors">
                    <svg class="w-6 h-6" fill="currentColor" viewBox="0 0 24 24" aria-hidden="true"><path d="M17.472 14.382c-.297-.149-1.758-.867-2.03-.967-.273-.099-.471-.148-.67.15-.197.297-.767.966-.94 1.164-.173.199-.347.223-.644.075-.297-.15-1.255-.463-2.39-1.475-.883-.788-1.48-1.761-1.653-2.059-.173-.297-.018-.458.13-.606.134-.133.298-.347.446-.52.149-.174.198-.298.298-.497.099-.198.05-.371-.025-.52-.075-.149-.669-1.612-.916-2.207-.242-.579-.487-.5-.669-.51-.173-.008-.371-.01-.57-.01-.198 0-.52.074-.792.372-.272.297-1.04 1.016-1.04 2.479 0 1.462 1.065 2.875 1.213 3.074.149.198 2.096 3.2 5.077 4.487.709.306 1.262.489 1.694.625.712.227 1.36.195 1.871.118.571-.085 1.758-.719 2.006-1.413.248-.694.248-1.289.173-1.413-.074-.124-.272-.198-.57-.347m-5.421 7.403h-.004a9.87 9.87 0 01-5.031-1.378l-.361-.214-3.741.982.998-3.648-.235-.374a9.86 9.86 0 01-1.51-5.26c.001-5.45 4.436-9.884 9.888-9.884 2.64 0 5.122 1.03 6.988 2.898a9.825 9.825 0 012.893 6.994c-.003 5.45-4.437 9.884-9.885 9.884m8.413-18.297A11.815 11.815 0 0012.05 0C5.495 0 .16 5.335.157 11.892c0 2.096.547 4.142 1.588 5.945L.057 24l6.305-1.654a11.882 11.882 0 005.683 1.448h.005c6.554 0 11.89-5.335 11.893-11.893a11.821 11.821 0 00-3.48-8.413z"/></svg>
                    Pedir por WhatsApp
                </button>
            </form>
        </div>
    `;
    document.body.appendChild(dialog);
    return dialog;
};

const dialog = buildDialog();

const renderSummary = () => {
    const { menus, completeMenus } = orderStore;
    if (menus.length === 0) {
        dialog.close();
        return;
    }

    dialog.querySelector('#summary-list').innerHTML = menus.map(buildMenuCard).join('');
    dialog.querySelector('#summary-total').textContent = formatPrice(getTotal(completeMenus));

    const canSubmit = orderStore.canSubmit();
    dialog.querySelector('#btn-whatsapp').disabled = !canSubmit;
    dialog.querySelector('#summary-warning').hidden = canSubmit;

    const { isOpen, text } = getOpenStatus(menuData.infoBase.horario);
    const status = dialog.querySelector('#summary-status');
    status.textContent = text;
    status.hidden = isOpen;
};

export const openSummary = () => {
    renderSummary();
    dialog.showModal();
    dialog.querySelector('#summary-title').focus();
};

const ACTIONS = {
    close: () => dialog.close(),
    edit: (index) => {
        dialog.close();
        orderStore.editMenu(index);
        focusMenuBuilder();
    },
    remove: (index) => {
        orderStore.removeMenu(index);
        // El botón usado ya no existe: se devuelve el foco a un lugar conocido
        if (dialog.open) dialog.querySelector('#summary-title').focus();
    }
};

dialog.addEventListener('click', (e) => {
    if (e.target === dialog) return dialog.close(); // Clic en el fondo
    const button = e.target.closest('[data-action]');
    if (button) ACTIONS[button.dataset.action](Number(button.dataset.index));
});

dialog.querySelector('#summary-form').addEventListener('submit', (e) => {
    e.preventDefault();
    if (!orderStore.canSubmit()) return;
    // Los datos del cliente van solo en el mensaje: no se guardan en ninguna parte
    const customer = Object.fromEntries(new FormData(e.target));
    window.open(buildWhatsappUrl(orderStore.menus, customer), '_blank', 'noopener,noreferrer');
});

orderStore.addEventListener('order:change', () => {
    if (dialog.open) renderSummary();
});
