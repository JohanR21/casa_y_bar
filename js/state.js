/**
 * js/state.js - Gestor de estado reactivo para la orden
 */
class OrderStore extends EventTarget {
    #state = {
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
    };

    get state() {
        return structuredClone(this.#state);
    }

    setCategory(category, value) {
        switch (category) {
            case 'entrada':
                this.#state.entrada = value;
                break;
            case 'fondo-base':
                this.#state.fondo.base = value;
                break;
            case 'fondo-proteina':
                this.#state.fondo.proteina = value;
                break;
            case 'fondo-especial':
                this.#state.fondo.especialId = value;
                break;
            case 'fondo-vegetariano':
                this.#state.fondo.vegetariano = value;
                break;
            case 'postre':
                this.#state.postre = value;
                break;
            case 'jugo':
                this.#state.jugo = value;
                break;
            default:
                console.warn(`Categoría no reconocida: ${category}`);
                return;
        }
        this.#notify();
    }

    setFondoTipo(tipo) {
        this.#state.fondo.tipo = tipo;
        this.#notify();
    }

    #notify() {
        this.dispatchEvent(new CustomEvent('order:change', { detail: this.state }));
    }

    isComplete() {
        const { entrada, fondo, postre, jugo } = this.#state;
        const fondoCompleto =  
            (fondo.tipo === 'armado' && Boolean(fondo.base && fondo.proteina)) ||
            (fondo.tipo === 'especial' && Boolean(fondo.especialId)) ||
            (fondo.tipo === 'vegetariano' && Boolean(fondo.vegetariano));

        return Boolean(entrada && fondoCompleto && postre && jugo);
    }
}

export const orderStore = new OrderStore();