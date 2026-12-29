import { menuData } from './data.js';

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
    const { precioMenuCompleto, horario, direccion } = menuData.infoBase;
    const values = {
        precio: precioMenuCompleto,
        dias: formatDays(horario.dias),
        horas: `${horario.abre} a ${horario.cierra} hrs`,
        lugar: direccion.lugar,
        calle: direccion.calle
    };

    document.querySelectorAll('[data-info]').forEach(el => {
        el.textContent = values[el.dataset.info] ?? '';
    });
};

renderInfo();
