# Plan para terminar Casa & Bar

Revisión del 29-12-2026 sobre el commit `88fa2b5`. Los hallazgos de abajo describen esa versión y ya están corregidos. El estado actual está al final y en [SIGUIENTE-SESION.md](SIGUIENTE-SESION.md).

## Resumen

La base sirve y no hay que rehacerla: el diseño es sólido, el código está bien separado y el pedido completo llega bien armado a WhatsApp. Lo que falta es corregir fallas visibles, recuperar funciones que tenía la primera versión y prepararlo para que el restaurante lo use a diario.

## Qué funciona

- Los tres tipos de fondo generan el mensaje correcto (probado a 375 px).
- La barra de pedido aparece solo cuando el menú está completo.
- Sin desborde horizontal en celular; el modal abre y cierra bien.
- Los datos se escapan antes de mostrarse y hay CSP.

## Qué encontré

### Fallas

| # | Problema | Dónde |
|---|---|---|
| F1 | Las fotos de las dos especialidades no existen: imagen rota en producción | `js/data.js:49`, `js/data.js:62` |
| F2 | Con teclado se llega al botón de WhatsApp aunque la barra esté oculta, y se envía "Entrada: null, Fondo: null con null" | `js/order.js:80` |
| F3 | La barra de pedido tapa el pie de página en celular | `js/order.js:10` |
| F4 | "Ver Ubicación" deja la sección parcialmente bajo el encabezado fijo, y no hay enlace a un mapa | `index.html:74`, `index.html:136` |
| F5 | "Menú del Día Disponible" aparece siempre, también en fin de semana o fuera de horario | `index.html:98` |

### Lo que se perdió desde la primera versión

Marcar platos agotados, pedir más de un menú, nombre del cliente, retiro o despacho, y el enlace a Uber Eats (que era genérico, no el del local).

### Calidad

- **Rendimiento:** Tailwind se carga con su versión de desarrollo (126 KB de script que genera los estilos en el celular del cliente). Su propia consola avisa que no es para producción. La foto de portada pesa hasta 462 KB y viene de Unsplash.
- **Accesibilidad:** no se ve el foco del teclado; las opciones elegidas no se anuncian a lectores de pantalla; las tarjetas de especialidad y el botón de cerrar no tienen nombre. El texto blanco sobre el verde de WhatsApp tiene contraste 1,98 y el pie de página 3,80 (el mínimo es 4,5).
- **Google y redes:** no hay descripción, imagen para compartir, ícono ni datos del negocio para buscadores. Un enlace compartido por WhatsApp se ve pelado.
- **Datos repetidos:** precio y horario están escritos en más de un lugar.

## Fases

Cada tarea es un commit. El orden importa: la fase 1 arregla lo que ya ven los clientes.

### Fase 1 · Arreglar lo publicado

| Tarea | Qué se hace | Lista cuando |
|---|---|---|
| T1.1 ✅ | Tarjeta digna sin foto cuando falta la imagen (F1) | No hay imágenes rotas ni 404 |
| T1.2 ✅ | Barra oculta inaccesible, validación al enviar y espacio para el pie (F2, F3) | Es imposible enviar un pedido incompleto |
| T1.3 ✅ | Precio, horario y dirección salen solo de `data.js` | Cambiar el precio en un lugar lo cambia en todo el sitio |
| T1.4 ✅ | Aviso abierto/cerrado con hora de Chile, y enlace a Google Maps (F4, F5) | Probado dentro del horario, fuera y en fin de semana |

### Fase 2 · Completar el pedido

| Tarea | Qué se hace | Lista cuando |
|---|---|---|
| T2.1 ✅ | Campo `disponible` en cada opción, con etiqueta "Agotado" | Un plato agotado se ve, pero no se puede elegir |
| T2.2 ✅ | Varios menús en un pedido, cada uno distinto, con total | Dos menús diferentes llegan claros en un solo mensaje |
| T2.3 ✅ | Nombre, retiro o despacho y comentario (alergias) | Los datos van solo en el mensaje; no se guardan |
| T2.4 ✅ | Resumen editable antes de abrir WhatsApp | Se puede corregir sin empezar de nuevo |

### Fase 3 · Calidad

| Tarea | Qué se hace | Lista cuando |
|---|---|---|
| T3.1 ✅ | Tailwind compilado a un CSS propio y fuentes locales | No hay scripts externos y la CSP queda sin `unsafe-inline` en scripts |
| T3.2 ✅ | Accesibilidad: foco visible, estados, nombres y contraste | Pedido completo solo con teclado; contraste mínimo 4,5 |
| T3.3 ✅ | Descripción, imagen para compartir, ícono y datos de restaurante | La vista previa del enlace muestra foto, nombre y descripción |
| T3.4 ✅ | Pruebas automáticas de `state.js` y del mensaje | `node --test` pasa |

### Fase 4 · Contenido real y entrega

| Tarea | Qué se hace | Lista cuando |
|---|---|---|
| T4.1 | Fotos reales, optimizadas (portada y especialidades) | Ninguna imagen de banco de fotos |
| T4.2 | Dominio propio, si el restaurante lo quiere | El sitio abre en el dominio con HTTPS |
| T4.3 ✅ | Guía de una página para cambiar el menú del día | Otra persona cambia un plato sin ayuda |

### Más adelante, solo si hace falta

Que el restaurante edite el menú sin tocar código (planilla de Google o panel propio). Conviene decidirlo después de unas semanas de uso real.

## Decisiones tomadas (29-12-2026)

| # | Decisión | Se eligió |
|---|---|---|
| D1 | ¿Un menú repetido N veces o varios distintos por pedido? | **Varios distintos:** calza con compañeros de oficina que piden juntos |
| D2 | ¿Se ofrece despacho? | **Partir solo con retiro** hasta tener comunas y costos confirmados |
| D3 | ¿Quién actualiza el menú cada día? | **Tú, editando `data.js`**, y revisar una planilla después del lanzamiento |
| D4 | ¿Cómo compilar Tailwind? | **CSS compilado y guardado en el repo:** Vercel sigue sirviendo archivos tal cual |

## Por confirmar con el restaurante

- Confirmado por J. Rave: precio $10.990, horario de 11:00 a 17:30, sin feriados ni fines de semana.
- Confirmado por J. Rave: el número de WhatsApp y la comuna, Las Condes.
- ⟨verificar⟩ Platos vigentes. Las dos versiones traen menús distintos.
- Confirmado por J. Rave: el nombre es "Casa & Bar".
- ⟨verificar⟩ Despacho a Las Condes, Lo Barnechea y Vitacura, como proponía la primera versión, y su costo.
- ⟨verificar⟩ Si están en Uber Eats, el enlace real del local.
- Alojamiento: el plan gratuito de Vercel es solo para uso personal o no comercial (revisado el 29-12-2026). Antes del uso comercial hay que pasar a Vercel Pro o mover el sitio a Cloudflare Pages.
- Fotos propias: portada, pastel de choclo y cazuela. Mientras tanto hay fotos referenciales, y el pie de página lo dice.

## Origen de las fotos

| Archivo | Origen | Licencia |
|---|---|---|
| `paila-*.webp`, `compartir.jpg` | Recorte de la foto del pastel de choclo, con el borde de greda dibujado | CC0 |
| `pastel-de-choclo.webp` | [Wikimedia Commons, Marieloreto](https://commons.wikimedia.org/wiki/File:Pastel_de_choclo_-_Flickr_-_Marieloreto.jpg) | CC0 |
| `cazuela-de-ave.webp` | [Wikimedia Commons, Marieloreto](https://commons.wikimedia.org/wiki/File:Cazuela_de_ave_-_Flickr_-_Marieloreto.jpg) | CC0 |

## Estado

| Fase | Estado |
|---|---|
| Revisión y documentación | Lista (29-12-2026) |
| Fase 1 | Lista (29-12-2026), publicada |
| Fase 2 | Lista (29-12-2026), publicada |
| Fase 3 | Lista (29-12-2026), publicada |
| Rediseño (paila, colores cálidos y bandeja) | Listo (29-12-2026), publicado |
| Auditoría de seguridad: cabeceras y filtro de direcciones | Lista (29-12-2026), publicada |
| Fase 4 | Guía lista y fotos referenciales puestas. Faltan fotos propias, dominio y los datos por confirmar |
