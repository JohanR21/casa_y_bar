import { menuData } from './data.js';
import { getOpenStatus } from './schedule.js';
import { formatPrice } from './utils.js';

const DAY_NAMES = ['Domingo', 'Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado'];

/**
 * [1,2,3,4,5] → "Lunes a Viernes" · [1,3] → "Lunes, Miércoles"
 */
const formatDays = (dias) => {
    const isRange = dias.length > 2 && dias.every((dia, i) => i === 0 || dia === dias[i - 1] + 1);
    return isRange
        ? `${DAY_NAMES[dias[0]]} a ${DAY_NAMES[dias.at(-1)]}`
        : dias.map(dia => DAY_NAMES[dia]).join(', ');
};

/**
 * Completa los elementos [data-info] de index.html con los datos de data.js
 */
const renderInfo = () => {
    const { precioMenu, horario, direccion } = menuData.infoBase;
    const values = {
        precio: formatPrice(precioMenu),
        dias: formatDays(horario.dias),
        horas: `${horario.abre} a ${horario.cierra} hrs`,
        lugar: `${direccion.lugar}, ${direccion.comuna}`,
        calle: direccion.calle
    };

    document.querySelectorAll('[data-info]').forEach(el => {
        el.textContent = values[el.dataset.info] ?? '';
    });

    const query = encodeURIComponent(`${direccion.calle}, ${direccion.comuna}, Chile`);
    document.getElementById('map-link').href = `https://www.google.com/maps/search/?api=1&query=${query}`;
};

const renderStatus = () => {
    const { isOpen, text } = getOpenStatus(menuData.infoBase.horario);
    document.getElementById('status-text').textContent = text;

    const dot = document.getElementById('status-dot');
    dot.classList.toggle('bg-wood', isOpen);
    dot.classList.toggle('animate-pulse', isOpen);
    dot.classList.toggle('bg-gray-500', !isOpen);
};

renderInfo();
renderStatus();
setInterval(renderStatus, 60_000);
