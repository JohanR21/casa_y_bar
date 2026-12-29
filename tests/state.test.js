import test from 'node:test';
import assert from 'node:assert/strict';
import { orderStore, getMissingSteps } from '../js/state.js';

const createStore = () => new orderStore.constructor();

const fillMenu = (store, entrada = 'Sopa') => {
    store.setCategory('entrada', entrada);
    store.setCategory('fondo-base', 'Arroz');
    store.setCategory('fondo-proteina', 'Pollo');
    store.setCategory('postre', 'Flan');
    store.setCategory('jugo', 'Piña');
};

test('un pedido vacío no se puede enviar', () => {
    const store = createStore();
    assert.equal(store.canSubmit(), false);
    assert.deepEqual(store.menus, []);
});

test('indica qué le falta a un menú', () => {
    const store = createStore();
    store.setCategory('entrada', 'Sopa');
    store.setCategory('fondo-base', 'Arroz');
    assert.deepEqual(getMissingSteps(store.activeMenu), ['plato de fondo', 'postre', 'jugo']);
});

test('el fondo se valida según la pestaña elegida', () => {
    const store = createStore();
    fillMenu(store);
    assert.equal(store.canSubmit(), true);
    store.setFondoTipo('especial');
    assert.equal(store.canSubmit(), false);
    store.setCategory('fondo-especial', 'esp-01');
    assert.equal(store.canSubmit(), true);
});

test('un menú a medias bloquea el envío hasta quitarlo', () => {
    const store = createStore();
    fillMenu(store);
    store.addMenu();
    assert.equal(store.canSubmit(), true, 'un menú nuevo y vacío no bloquea');
    store.setCategory('entrada', 'Ensalada');
    assert.equal(store.canSubmit(), false);
    store.removeMenu(1);
    assert.equal(store.canSubmit(), true);
});

test('editar un menú no altera los demás', () => {
    const store = createStore();
    fillMenu(store, 'Sopa');
    store.addMenu();
    fillMenu(store, 'Ensalada');
    store.editMenu(0);
    store.setCategory('postre', 'Fruta');
    assert.deepEqual(store.menus.map(m => [m.entrada, m.postre]), [['Sopa', 'Fruta'], ['Ensalada', 'Flan']]);
});

test('quitar el último menú deja uno vacío para empezar de nuevo', () => {
    const store = createStore();
    fillMenu(store);
    store.removeMenu(0);
    assert.deepEqual(store.menus, []);
    assert.equal(store.activeMenu.entrada, null);
});
