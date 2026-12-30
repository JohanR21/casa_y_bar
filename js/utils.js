/**
 * js/utils.js - Utilidades compartidas entre módulos
 */
const HTML_ENTITIES = { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;', '`': '&#96;', '/': '&#47;' };

export const escapeHTML = (str) =>
    str == null ? '' : String(str).replace(/[&<>"'`/]/g, (char) => HTML_ENTITIES[char]);

// "//otro-sitio" parece una ruta propia, pero lleva a otro dominio: también se rechaza
export const sanitizeURL = (url) => {
    if (!url) return '';
    const cleanUrl = String(url).trim();
    return /^(https?:\/\/|\/(?![\/\\])|\.\/)/i.test(cleanUrl) ? escapeHTML(cleanUrl) : 'about:blank';
};

export const formatPrice = (amount) => `$${amount.toLocaleString('es-CL')}`;
