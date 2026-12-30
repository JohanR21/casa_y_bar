/**
 * js/tray.js - Bandeja ilustrada que muestra lo elegido en el menú activo
 *
 * Los dibujos se eligen por palabras del nombre del plato. Si un plato nuevo
 * no calza con ninguna, se usa el dibujo general de su categoría.
 */
import { menuData } from './data.js';
import { escapeHTML, sanitizeURL } from './utils.js';

const matchArt = (nombre, options, fallback) =>
    options.find(([pattern]) => pattern.test(nombre))?.[1] ?? fallback;

const PLATE = (r) => `<circle r="${r}" fill="#FFFDF7"/><circle r="${r * 0.78}" fill="#F3E9D6"/>`;

const LEAF = (x, y, turn, fill = '#4F8A35') =>
    `<path d="M0 -9C8 -5 8 5 0 9C-8 5 -8 -5 0 -9Z" fill="${fill}" transform="translate(${x} ${y}) rotate(${turn})"/>`;

const NOODLES = (color, line) => `
    <circle r="44" fill="${color}"/>
    <g fill="none" stroke="${line}" stroke-width="5" stroke-linecap="round">
        <path d="M-33 6C-26 -26 18 -36 31 -8C38 18 0 32 -12 14C-20 0 2 -12 11 0"/>
        <path d="M-27 23C-8 42 28 36 36 12"/><path d="M-37 -12C-26 -36 6 -44 24 -31"/>
    </g>`;

// ==========================================
// DIBUJOS POR CATEGORÍA (centrados en 0,0)
// ==========================================
const SOUP = `${PLATE(44)}<circle r="33" fill="#E87A1E"/>
    <path d="M-19 5C-13 -17 15 -19 19 -1C21 13 2 18 -3 7" fill="none" stroke="#FFE3AE" stroke-width="5" stroke-linecap="round"/>
    ${LEAF(-7, -17, 60)}${LEAF(9, 17, -30)}`;

const SALAD = `${PLATE(44)}<circle r="32" fill="#7DB046"/>
    ${LEAF(-15, -11, 40)}${LEAF(9, -18, -50)}${LEAF(-9, 14, 110)}${LEAF(19, 4, 10)}
    <circle cx="-2" cy="-3" r="9" fill="#D8392B"/><circle cx="13" cy="17" r="8" fill="#D8392B"/><circle cx="-21" cy="6" r="5" fill="#F9D560"/>`;

const FLAN = `${PLATE(38)}<circle r="24" fill="#B5600F"/><circle r="21" fill="#F6C75B"/><circle r="14" fill="#9C4A0B"/>
    <path d="M-8 -4C-5 -9 2 -10 6 -7" fill="none" stroke="#E9A04B" stroke-width="3" stroke-linecap="round"/>`;

const FRUIT = `${PLATE(38)}<circle cx="-10" cy="-8" r="12" fill="#D8392B"/><circle cx="11" cy="-10" r="10" fill="#F08A24"/>
    <circle cx="11" cy="-10" r="6" fill="#FBC067"/><circle cx="-7" cy="13" r="10" fill="#7DB046"/><circle cx="-7" cy="13" r="4" fill="#F4F7DC"/>
    <circle cx="13" cy="11" r="7" fill="#6B2D6E"/>`;

const buildJuice = (color) => `<circle r="26" fill="#FFFDF7"/><circle r="21" fill="${color}"/>
    <circle cx="-7" cy="-7" r="4.5" fill="#fff" opacity=".45"/><path d="M4 4L20 -27" stroke="#BE2A1A" stroke-width="5" stroke-linecap="round"/>`;

const buildBase = (nombre) => {
    const color = matchArt(nombre, [
        [/pur[eé]|papas? cocida/i, '#F7D774'],
        [/verdura|ensalada/i, '#6FA23F'],
        [/frita/i, '#F3B02E'],
        [/pasta|fideo|tallar/i, '#F2CE82']
    ], '#FFF8E8');
    const detail = matchArt(nombre, [
        [/frita/i, '<g stroke="#D98E04" stroke-width="6" stroke-linecap="round"><path d="M-46 -14L-20 -30M-50 4L-16 -10M-44 22L-14 8M-32 36L-10 26"/></g>'],
        [/verdura|ensalada/i, `${LEAF(-36, -14, 30, '#3E7430')}${LEAF(-24, 20, 80, '#3E7430')}<circle cx="-38" cy="8" r="7" fill="#E87A1E"/><circle cx="-20" cy="-24" r="6" fill="#D8392B"/>`],
        [/pasta|fideo|tallar/i, '<g fill="none" stroke="#C98F2C" stroke-width="4" stroke-linecap="round"><path d="M-48 -8C-40 -34 -14 -30 -18 -12C-22 4 -44 4 -36 -12"/><path d="M-46 14C-34 32 -12 26 -12 10"/></g>']
    ], '<g stroke="#D9C69B" stroke-width="3" stroke-linecap="round"><path d="M-42 -10l5 3M-30 -26l4 -4M-34 8l6 -2M-22 22l3 5M-20 -8l5 3M-42 22l5 -3"/></g>');
    return `<path d="M-6 -44C-38 -46 -58 -20 -56 4C-54 32 -32 48 -6 42Z" fill="${color}"/>${detail}`;
};

const buildProtein = (nombre) => {
    const [color, line] = matchArt(nombre, [
        [/pollo|ave|pavo/i, ['#D58432', '#8F4A12']],
        [/pescado|salm[oó]n|merluza|reineta/i, ['#F09A74', '#C4633D']]
    ], ['#A65A38', '#5F2B18']);
    return `<path d="M8 -34C34 -44 56 -20 52 8C48 34 24 44 10 32C0 22 2 -26 8 -34Z" fill="${color}"/>
        <path d="M18 -20L38 -8M16 -2L40 10M16 16L32 24" stroke="${line}" stroke-width="5" stroke-linecap="round"/>${LEAF(28, -20, 60)}`;
};

const buildFondo = ({ tipo, base, proteina, especialId, vegetariano }) => {
    if (tipo === 'especial' && especialId) {
        const especial = menuData.fondos.especiales.find(e => e.id === especialId);
        const photo = especial?.imagenUrl
            ? `<image href="${sanitizeURL(especial.imagenUrl)}" x="-105" y="-70" width="210" height="140" preserveAspectRatio="xMidYMid slice" clip-path="url(#tray-pot)"/>`
            : '<circle r="66" fill="#EFA928"/>';
        return `<circle r="80" fill="#2A1712"/><circle r="74" fill="#4A2E24"/>${photo}`;
    }
    if (tipo === 'vegetariano' && vegetariano) {
        return PLATE(80) + (/pesto/i.test(vegetariano) ? NOODLES('#8FB048', '#55802C') : NOODLES('#F2CE82', '#C98F2C')) + LEAF(4, -6, 30, '#2C6638');
    }
    if (tipo === 'armado' && (base || proteina)) {
        return PLATE(80) + (base ? buildBase(base) : '') + (proteina ? buildProtein(proteina) : '');
    }
    return '';
};

const SLOTS = {
    fondo: { x: 108, y: 115, r: 80, label: 'Fondo', draw: ({ fondo }) => buildFondo(fondo) },
    entrada: { x: 246, y: 66, r: 44, label: 'Entrada', draw: ({ entrada }) => entrada && (/ensalada/i.test(entrada) ? SALAD : SOUP) },
    postre: { x: 232, y: 168, r: 38, label: 'Postre', draw: ({ postre }) => postre && (/frut/i.test(postre) ? FRUIT : FLAN) },
    jugo: {
        x: 306, y: 152, r: 26, label: 'Jugo',
        draw: ({ jugo }) => jugo && buildJuice(matchArt(jugo, [
            [/frutilla|frambuesa|sand[ií]a/i, '#DB3B4B'],
            [/pi[nñ]a|lim[oó]n|maracuy/i, '#F8D038'],
            [/mel[oó]n|mango|durazno|naranja|zanahoria/i, '#F39A2B'],
            [/ar[aá]ndano|mora|uva/i, '#6B2D6E']
        ], '#F39A2B'))
    }
};

export const buildTray = () => `
    <svg viewBox="0 0 344 230" aria-hidden="true" class="block h-auto w-full">
        <defs><clipPath id="tray-pot"><circle r="68"/></clipPath></defs>
        <rect width="344" height="230" rx="30" fill="#A9652B"/>
        <rect x="8" y="8" width="328" height="214" rx="24" fill="#D0914F"/>
        <path d="M24 60C110 48 210 70 320 56M22 122C120 112 214 134 322 118M26 184C130 176 220 194 318 180" fill="none" stroke="#B97A3A" stroke-width="3" opacity=".6"/>
        ${Object.entries(SLOTS).map(([slot, { x, y, r, label }]) => `
            <g transform="translate(${x} ${y})">
                <circle r="${r}" fill="#A9652B" opacity=".45"/>
                <circle r="${r - 3}" fill="none" stroke="#2A1712" stroke-width="2" stroke-dasharray="5 6" opacity=".6"/>
                <text text-anchor="middle" dy=".35em" fill="#2A1712" font-weight="700" font-size="${r > 60 ? 18 : 14}">${escapeHTML(label)}</text>
                <g data-tray-slot="${slot}"></g>
            </g>`).join('')}
    </svg>`;

/**
 * Dibuja el menú en la bandeja. Solo cambia (y anima) lo que es distinto.
 */
export const renderTray = (root, menu) => {
    root.querySelectorAll('[data-tray-slot]').forEach(el => {
        const art = SLOTS[el.dataset.traySlot].draw(menu) || '';
        if (el.trayArt === art) return;
        el.trayArt = art;
        el.innerHTML = art && `<g class="se-posa">${art}</g>`;
    });
};
