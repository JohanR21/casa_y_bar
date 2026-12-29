/**
 * js/state.js - Gestor de estado reactivo para el pedido
 *
 * El pedido es una lista de menús. Uno de ellos es el "activo": el que se
 * está armando en pantalla.
 */
const createMenu = () => ({
    entrada: null,
    fondo: {
        tipo: 'armado', // 'armado' | 'especial' | 'vegetariano'
        base: null,
        proteina: null,
        especialId: null,
        vegetariano: null
    },
    postre: null,
    jugo: null
});

const isMenuEmpty = ({ entrada, fondo, postre, jugo }) =>
    !(entrada || fondo.base || fondo.proteina || fondo.especialId || fondo.vegetariano || postre || jugo);

const isFondoComplete = (fondo) =>
    (fondo.tipo === 'armado' && Boolean(fondo.base && fondo.proteina)) ||
    (fondo.tipo === 'especial' && Boolean(fondo.especialId)) ||
    (fondo.tipo === 'vegetariano' && Boolean(fondo.vegetariano));

/**
 * Pasos que le faltan a un menú: [] si está completo
 */
export const getMissingSteps = ({ entrada, fondo, postre, jugo }) => [
    !entrada && 'entrada',
    !isFondoComplete(fondo) && 'plato de fondo',
    !postre && 'postre',
    !jugo && 'jugo'
].filter(Boolean);

export const isMenuComplete = (menu) => getMissingSteps(menu).length === 0;

class OrderStore extends EventTarget {
    #menus = [createMenu()];
    #activeIndex = 0;

    get activeMenu() {
        return structuredClone(this.#menus[this.#activeIndex]);
    }

    get activeIndex() {
        return this.#activeIndex;
    }

    /** Menús con al menos una elección, estén completos o no */
    get menus() {
        return structuredClone(this.#menus.filter(menu => !isMenuEmpty(menu)));
    }

    get completeMenus() {
        return this.menus.filter(isMenuComplete);
    }

    /** Se puede enviar si hay menús y ninguno quedó a medias */
    canSubmit() {
        const { menus } = this;
        return menus.length > 0 && menus.every(isMenuComplete);
    }

    setCategory(category, value) {
        const menu = this.#menus[this.#activeIndex];
        switch (category) {
            case 'entrada':
                menu.entrada = value;
                break;
            case 'fondo-base':
                menu.fondo.base = value;
                break;
            case 'fondo-proteina':
                menu.fondo.proteina = value;
                break;
            case 'fondo-especial':
                menu.fondo.especialId = value;
                break;
            case 'fondo-vegetariano':
                menu.fondo.vegetariano = value;
                break;
            case 'postre':
                menu.postre = value;
                break;
            case 'jugo':
                menu.jugo = value;
                break;
            default:
                console.warn(`Categoría no reconocida: ${category}`);
                return;
        }
        this.#notify();
    }

    setFondoTipo(tipo) {
        this.#menus[this.#activeIndex].fondo.tipo = tipo;
        this.#notify();
    }

    addMenu() {
        this.#activate(createMenu());
    }

    /** `index` es la posición en `menus` */
    editMenu(index) {
        this.#activate(this.#findMenu(index));
    }

    removeMenu(index) {
        const removed = this.#findMenu(index);
        const active = this.#menus[this.#activeIndex];
        this.#menus = this.#menus.filter(menu => menu !== removed);
        this.#activate(active === removed ? (this.#menus.at(-1) ?? createMenu()) : active);
    }

    #findMenu(index) {
        return this.#menus.filter(menu => !isMenuEmpty(menu))[index];
    }

    #activate(menu) {
        // Los menús vacíos no se guardan: solo puede haber uno, y es el activo
        this.#menus = this.#menus.filter(item => item === menu || !isMenuEmpty(item));
        if (!this.#menus.includes(menu)) this.#menus.push(menu);
        this.#activeIndex = this.#menus.indexOf(menu);
        this.#notify();
    }

    #notify() {
        this.dispatchEvent(new CustomEvent('order:change'));
    }
}

export const orderStore = new OrderStore();
