import test from 'node:test';
import assert from 'node:assert/strict';
import { menuData } from '../js/data.js';
import { buildWhatsappUrl, formatOrderMessage, getTotal } from '../js/message.js';
import { formatPrice } from '../js/utils.js';

const { precioMenu, whatsapp } = menuData.infoBase;
const armado = { entrada: 'Sopa', fondo: { tipo: 'armado', base: 'Arroz', proteina: 'Pollo' }, postre: 'Flan', jugo: 'Piña' };
const especial = { ...armado, fondo: { tipo: 'especial', especialId: menuData.fondos.especiales[0].id } };
const customer = { nombre: 'Persona de Prueba', comentario: '' };

test('un menú: mensaje completo', () => {
    assert.equal(formatOrderMessage([armado], customer), `🍽 *¡Hola Casa y Bar!* Quiero hacer el siguiente pedido:

*Nombre:* Persona de Prueba
*Entrega:* Retiro en el local

*MENÚ DEL DÍA*
- Entrada: Sopa
- Fondo: Pollo con Arroz
- Postre: Flan
- Jugo: Piña

*Total:* ${formatPrice(precioMenu)}

Espero los datos para la transferencia. ¡Gracias!`);
});

test('varios menús: van numerados y con el total sumado', () => {
    const message = formatOrderMessage([armado, especial], customer);
    assert.match(message, /\*MENÚ 1\*/);
    assert.match(message, /\*MENÚ 2\*/);
    assert.ok(message.includes(`- Fondo: ${menuData.fondos.especiales[0].nombre}`));
    assert.ok(message.includes(`${formatPrice(precioMenu * 2)} (2 menús)`));
    assert.equal(getTotal([armado, especial]), precioMenu * 2);
});

test('el comentario queda en una sola línea', () => {
    const message = formatOrderMessage([armado], { nombre: '  Ana  ', comentario: 'Sin maní\n\npor favor ' });
    assert.ok(message.includes('*Nombre:* Ana\n'));
    assert.ok(message.includes('*Comentario:* Sin maní por favor\n'));
});

test('el enlace lleva el número sin símbolos y el texto codificado', () => {
    const url = new URL(buildWhatsappUrl([armado], { nombre: 'Ana & Co #1', comentario: '' }));
    assert.equal(url.pathname, `/${whatsapp.replace(/\D/g, '')}`);
    assert.ok(url.searchParams.get('text').includes('Ana & Co #1'));
});

test('formato de precio chileno', () => assert.equal(formatPrice(21980), '$21.980'));
