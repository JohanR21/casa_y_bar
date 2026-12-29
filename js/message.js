import { menuData } from './data.js';
import { formatPrice } from './utils.js';

/**
 * Texto del plato de fondo según el tipo elegido
 */
export const resolveFondoText = (fondo) => {
    switch (fondo.tipo) {
        case 'armado':
            return `${fondo.proteina} con ${fondo.base}`;
        case 'especial':
            return menuData.fondos.especiales.find(e => e.id === fondo.especialId)?.nombre ?? '';
        case 'vegetariano':
            return fondo.vegetariano;
        default:
            return '';
    }
};

export const getTotal = (menus) => menus.length * menuData.infoBase.precioMenu;

const formatMenu = (menu, index, menus) => `*${menus.length > 1 ? `MENÚ ${index + 1}` : 'MENÚ DEL DÍA'}*
- Entrada: ${menu.entrada}
- Fondo: ${resolveFondoText(menu.fondo)}
- Postre: ${menu.postre}
- Jugo: ${menu.jugo}`;

/**
 * Genera el mensaje de WhatsApp con todos los menús del pedido
 */
export const formatOrderMessage = (menus) => [
    '🍽 *¡Hola Casa & Bar!* Quiero hacer el siguiente pedido:',
    ...menus.map(formatMenu),
    `*Total:* ${formatPrice(getTotal(menus))}${menus.length > 1 ? ` (${menus.length} menús)` : ''}`,
    'Espero los datos para la transferencia. ¡Gracias!'
].join('\n\n');

export const buildWhatsappUrl = (menus) => {
    const phone = menuData.infoBase.whatsapp.replace(/\D/g, '');
    return `https://wa.me/${phone}?text=${encodeURIComponent(formatOrderMessage(menus))}`;
};
