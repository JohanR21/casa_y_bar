import test from 'node:test';
import assert from 'node:assert/strict';
import { menuData } from '../js/data.js';

// Revisa que una edición de data.js no deje el sitio a medias
const { infoBase, entradas, fondos, postres, jugos } = menuData;
const { especiales, vegetariano, bases, proteinas } = fondos;

test('cada paso tiene al menos una opción disponible', () => {
    const hasAvailable = (list) => list.some(item => item.disponible);
    assert.ok(hasAvailable(entradas), 'entradas');
    assert.ok(hasAvailable(postres), 'postres');
    assert.ok(hasAvailable(jugos), 'jugos');
    assert.ok(
        (hasAvailable(bases) && hasAvailable(proteinas)) || hasAvailable(especiales) || hasAvailable(vegetariano),
        'fondos'
    );
});

test('cada opción tiene nombre y disponible, sin repetirse', () => {
    for (const list of [entradas, bases, proteinas, especiales, vegetariano, postres, jugos]) {
        for (const item of list) {
            assert.ok(item.nombre?.trim(), JSON.stringify(item));
            assert.equal(typeof item.disponible, 'boolean', item.nombre);
        }
        assert.equal(new Set(list.map(item => item.nombre)).size, list.length, 'hay nombres repetidos');
    }
    assert.equal(new Set(especiales.map(esp => esp.id)).size, especiales.length, 'hay id repetidos');
});

test('precio, WhatsApp, horario y feriados tienen el formato correcto', () => {
    const { precioMenu, whatsapp, horario } = infoBase;
    assert.ok(Number.isInteger(precioMenu) && precioMenu > 0, 'precioMenu va sin puntos ni comillas');
    assert.match(whatsapp, /^\+569\d{8}$/);
    assert.match(horario.abre, /^\d{2}:\d{2}$/);
    assert.match(horario.cierra, /^\d{2}:\d{2}$/);
    assert.ok(horario.abre < horario.cierra);
    for (const fecha of horario.fechasCerradas) {
        assert.equal(new Date(fecha).toISOString().slice(0, 10), fecha);
    }
});
