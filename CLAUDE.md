# Casa & Bar · guía del proyecto

Sitio de una página para un restaurante de menú del día en Cantagallo (Las Condes). El cliente arma su menú y envía el pedido por WhatsApp. No hay backend, base de datos ni pago en línea: se paga por transferencia, coordinada en el chat.

- **Producción:** https://casa-y-bar.vercel.app
- **Para retomar el trabajo:** [docs/SIGUIENTE-SESION.md](docs/SIGUIENTE-SESION.md). Dice en qué quedó todo y qué sigue. Actualízalo al terminar una sesión.
- **Plan de trabajo y decisiones:** [docs/PLAN.md](docs/PLAN.md). Léelo antes de empezar una tarea y actualiza su estado al cerrarla.
- **Cambiar el menú del día:** [docs/GUIA-MENU.md](docs/GUIA-MENU.md), para quien no programa.

## Antes de tocar nada

- **`git push` a `main` publica en producción** (Vercel despliega solo). Nunca sin pedido explícito.
- **El repo de GitHub es público.** Nada de datos bancarios, claves ni datos de clientes en el código o los documentos.
- **No inventar datos del negocio** (precio, horario, platos, comunas, costos de despacho). Si falta uno, se marca ⟨verificar⟩ y se pregunta.

## Correr en local

```bash
python3 -m http.server 8123 --bind 127.0.0.1
```

Abrir http://localhost:8123. Con doble clic en `index.html` no funciona: los módulos ES necesitan un servidor.

**Si cambias clases de Tailwind** (en `index.html` o `js/`), hay que recompilar y guardar `css/styles.css` en el mismo commit; si no, el estilo nuevo no aparece:

```bash
npm install
```

```bash
npm run css
```

Cambiar platos, precios u horario en `data.js` no necesita nada de esto.

**Pruebas** (horario, pedido, mensaje, escape y formato de `data.js`), sin instalar nada:

```bash
node --test
```

## Cómo está armado

| Archivo | Qué hace |
|---|---|
| `index.html` | Portada, datos prácticos y CSP |
| `404.html` | Página para direcciones que no existen. Usa rutas que parten con `/` |
| `vercel.json` | Cabeceras de seguridad y tiempo de caché |
| `tailwind.config.js`, `src/styles.css` | Colores, fuentes y estilos base. Generan `css/styles.css`, que no se edita a mano |
| `js/data.js` | Menú, precio, horario, dirección y WhatsApp. Es lo único que se edita para cambiar datos |
| `js/info.js` | Escribe en `index.html` precio, horario y dirección (`[data-info]`), el estado abierto/cerrado y el enlace al mapa |
| `js/utils.js` | `escapeHTML()`, `sanitizeURL()` y `formatPrice()` |
| `js/schedule.js` | `getOpenStatus()`: abierto o cerrado según la hora de Chile, no la del visitante |
| `js/state.js` | `orderStore`: el pedido (lista de menús, uno activo), `canSubmit()` y qué le falta a cada menú |
| `js/renderMenu.js` | Dibuja el menú, maneja clics, pestañas y el modal de detalle |
| `js/order.js` | Bandeja con el total: barra inferior en celular, panel al costado en escritorio |
| `js/tray.js` | Dibujos de la bandeja. Se eligen por palabras del nombre ("ensalada", "frutilla"); si ninguna calza, usa uno general |
| `js/summary.js` | Ventana para revisar, editar o quitar menús y enviar el pedido |
| `js/message.js` | Texto y enlace de WhatsApp, y total del pedido. No toca la página |

Flujo: clic → `orderStore.setCategory()` → evento `order:change` → `renderMenu.js` pinta la selección y `order.js` la barra. El estado manda: los clics solo lo modifican. Los módulos se comunican solo por `orderStore`; ninguno simula clics ni lee el pedido desde el DOM.

## Reglas al programar

- JavaScript puro con módulos ES. Sin frameworks salvo que el plan lo decida.
- Funciones y variables en inglés; términos del menú (`entrada`, `fondo`, `postre`) en español, como ya está. Textos visibles, comentarios y commits en español de Chile.
- Todo dato que entre a un `innerHTML` pasa por `escapeHTML()`, y toda URL por `sanitizeURL()`. En el mensaje de WhatsApp se usa `encodeURIComponent`, no `escapeHTML`.
- Colores de marca: `choclo` (amarillo, portada y acento), `greda` (café oscuro, texto y bloques), `aji` (rojo, acción principal y precio) y `albahaca` (verde, "abierto" y "listo"). Títulos en Sansita (`font-display`), texto en Karla.
- La bandeja ilustrada es la pieza llamativa. El resto va sobrio: sin sombras, degradados ni animaciones de adorno.
- Diseñar primero para 375 px: el pedido se hace desde el celular.
- El nombre y el comentario del cliente van solo en el mensaje de WhatsApp. No se guardan ni se envían a otro servicio.

## Trampas conocidas

- **CSP:** está en un `<meta>` de `index.html` y parte de `default-src 'none'`. Un recurso externo nuevo (mapa, analítica, imagen) queda bloqueado hasta agregar su dominio ahí. Tampoco se permiten `<script>`, `<style>` ni `style=""` dentro del HTML.
- **Cabeceras de seguridad:** están en `vercel.json` (impiden que otra página muestre el sitio dentro de un marco, entre otras). Si el sitio se muda a Cloudflare Pages, hay que copiarlas a un archivo `_headers`, porque allá `vercel.json` no se lee.
- **Caché:** los navegadores guardan las fuentes un año y las imágenes un día. Si cambias una, usa un nombre de archivo nuevo; si no, algunos clientes seguirán viendo la anterior.
- **Feriados:** `fechasCerradas` en `data.js` solo cubre 2027. Sin renovarla, el sitio dirá "Abierto" en los feriados de 2028.
- **Categoría nueva del menú:** hay que tocar `data.js`, `state.js` (`createMenu`, `isMenuEmpty`, `getMissingSteps` y `setCategory`), `renderMenu.js` y `message.js`.
- **Archivos nuevos en la raíz quedan públicos en la web.** Los internos van en `.vercelignore`. `package.json` está ahí a propósito: si Vercel lo viera, intentaría instalar y compilar.
- **Cambio de dominio:** la dirección completa está en `index.html` (`canonical`, `og:url` y `og:image`). Hay que cambiar las tres.

## Versión anterior

`~/Escritorio/casa-y-bar/` (fuera de este repo) es la primera versión. Tenía agotados, cantidad, nombre, retiro o despacho y enlace a Uber Eats. Sirve como referencia de funciones; no se edita ni se copia tal cual.

## Comprobar antes de cerrar una tarea

1. `node --test` sin fallas.
2. Pedido completo a 375 px con cada tipo de fondo (armado, especialidad, vegetariano), revisando el texto que llega a WhatsApp. No enviar el mensaje: es el número real del restaurante.
3. El mismo recorrido solo con teclado.
4. Consola sin errores ni recursos en 404.
5. Vista de escritorio a 1280 px, y revisar 320 y 1920 px si cambió la portada.

El panel del navegador no avanza las animaciones cuando está tapado: la paila se ve corrida a la derecha. No es una falla. Para confirmarlo, usa Chrome sin ventana (`google-chrome-stable --headless=new`).
