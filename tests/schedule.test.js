import test from 'node:test';
import assert from 'node:assert/strict';
import { getOpenStatus } from '../js/schedule.js';

const horario = { dias: [1, 2, 3, 4, 5], abre: '12:30', cierra: '16:00', fechasCerradas: ['2027-01-01'] };

// Las fechas van en UTC (Z). Chile está en UTC-3 en verano y UTC-4 en invierno.
const cases = [
    ['martes 12:29, antes de abrir', '2026-12-29T15:29Z', 'Cerrado · Abrimos hoy a las 12:30'],
    ['martes 12:30, justo al abrir', '2026-12-29T15:30Z', 'Abierto · Hasta las 16:00'],
    ['martes 15:59, último minuto', '2026-12-29T18:59Z', 'Abierto · Hasta las 16:00'],
    ['martes 16:00, justo al cerrar', '2026-12-29T19:00Z', 'Cerrado · Abrimos mañana a las 12:30'],
    ['martes 23:30, ya miércoles en UTC', '2026-12-30T02:30Z', 'Cerrado · Abrimos mañana a las 12:30'],
    ['viernes en la tarde', '2027-01-08T20:00Z', 'Cerrado · Abrimos el lunes a las 12:30'],
    ['sábado', '2027-01-09T16:00Z', 'Cerrado · Abrimos el lunes a las 12:30'],
    ['domingo', '2027-01-10T16:00Z', 'Cerrado · Abrimos mañana a las 12:30'],
    ['feriado en viernes', '2027-01-01T16:00Z', 'Cerrado · Abrimos el lunes a las 12:30'],
    ['invierno 12:30', '2026-07-15T16:30Z', 'Abierto · Hasta las 16:00'],
    ['invierno 12:29', '2026-07-15T16:29Z', 'Cerrado · Abrimos hoy a las 12:30']
];

for (const [name, date, expected] of cases) {
    test(name, () => assert.equal(getOpenStatus(horario, new Date(date)).text, expected));
}

test('sin días de atención', () => {
    assert.equal(getOpenStatus({ ...horario, dias: [] }).text, 'Cerrado por ahora');
});
