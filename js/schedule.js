/**
 * js/schedule.js - Calcula si el local está abierto, siempre con la hora de Chile
 */
const TIME_ZONE = 'America/Santiago';
const DAY_NAMES = ['domingo', 'lunes', 'martes', 'miércoles', 'jueves', 'viernes', 'sábado'];

const getChileTime = (now) => {
    const parts = Object.fromEntries(
        new Intl.DateTimeFormat('en-US', {
            timeZone: TIME_ZONE,
            hourCycle: 'h23',
            year: 'numeric',
            month: '2-digit',
            day: '2-digit',
            hour: '2-digit',
            minute: '2-digit'
        }).formatToParts(now).map(({ type, value }) => [type, value])
    );
    return {
        // Fecha de Chile guardada en UTC para sumar días sin problemas por el cambio de hora
        date: new Date(Date.UTC(parts.year, parts.month - 1, parts.day)),
        time: `${parts.hour}:${parts.minute}`
    };
};

export const getOpenStatus = (horario, now = new Date()) => {
    const { dias, abre, cierra, fechasCerradas } = horario;
    const { date, time } = getChileTime(now);

    const opensOn = (day) =>
        dias.includes(day.getUTCDay()) && !fechasCerradas.includes(day.toISOString().slice(0, 10));

    if (opensOn(date) && time >= abre && time < cierra) {
        return { isOpen: true, text: `Abierto · Hasta las ${cierra}` };
    }

    for (let offset = 0; offset <= 7; offset++) {
        const day = new Date(date);
        day.setUTCDate(day.getUTCDate() + offset);
        if (!opensOn(day) || (offset === 0 && time >= cierra)) continue;

        const when = ['hoy', 'mañana'][offset] ?? `el ${DAY_NAMES[day.getUTCDay()]}`;
        return { isOpen: false, text: `Cerrado · Abrimos ${when} a las ${abre}` };
    }

    return { isOpen: false, text: 'Cerrado por ahora' };
};
