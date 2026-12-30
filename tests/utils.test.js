import test from 'node:test';
import assert from 'node:assert/strict';
import { escapeHTML, sanitizeURL } from '../js/utils.js';

test('escapeHTML desactiva etiquetas y comillas', () => {
    assert.equal(escapeHTML('"><img src=x onerror=\'a\'>'), '&quot;&gt;&lt;img src=x onerror=&#39;a&#39;&gt;');
});

test('sanitizeURL acepta rutas del sitio y direcciones http', () => {
    assert.equal(sanitizeURL('/images/a.webp'), '&#47;images&#47;a.webp');
    assert.equal(sanitizeURL('https://a.cl/b.jpg'), 'https:&#47;&#47;a.cl&#47;b.jpg');
});

for (const url of ['javascript:alert(1)', ' JavaScript:alert(1)', 'data:text/html,x', '//otro-sitio.cl/x.png', '/\\otro-sitio.cl/x.png']) {
    test(`sanitizeURL rechaza ${url}`, () => assert.equal(sanitizeURL(url), 'about:blank'));
}
