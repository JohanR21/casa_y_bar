# Cómo retomar el proyecto

Actualizado el 29-12-2026.

## Para empezar

Abre una sesión nueva de Claude en la carpeta `casa-y-bar-2` y pega esto:

```text
Lee CLAUDE.md y docs/SIGUIENTE-SESION.md. Dime en qué quedó el proyecto y qué me recomiendas hacer ahora. No cambies nada todavía.
```

Después pide una tarea a la vez. Ejemplos:

- "Cambia los platos del menú por estos: …"
- "Te dejé las fotos del local en la carpeta Descargas. Úsalas en el sitio."
- "Mueve el sitio a Cloudflare Pages."

Lo que hagas no llega a la web hasta que pidas publicar.

## En qué quedó

El sitio está terminado y publicado en https://casa-y-bar.vercel.app.

- El cliente arma uno o varios menús, revisa el pedido y lo envía por WhatsApp.
- La portada es una paila de pastel de choclo. Una bandeja dibujada se llena con lo que se elige.
- El sitio avisa si el local está abierto, con hora de Chile y feriados de 2027.
- Se puede usar solo con teclado, y la revisión automática de accesibilidad (axe) no encontró fallas.
- La auditoría de seguridad no encontró fallas críticas ni altas.
- `node --test` pasa completo.

## Datos confirmados

| Dato | Valor |
|---|---|
| Nombre | Casa & Bar |
| Precio | $10.990 |
| Horario | Lunes a viernes, 11:00 a 17:30. Cerrado feriados y fines de semana |
| Comuna | Las Condes |
| Entrega | Solo retiro en el local |
| Pago | Transferencia, coordinada por WhatsApp |

## Qué falta

| # | Tarea | Qué se necesita |
|---|---|---|
| 1 | Confirmar los platos vigentes | Que el local revise la lista |
| 2 | Cambiar las fotos referenciales por propias | Fotos del pastel de choclo y la cazuela, tomadas con buena luz |
| 3 | Resolver el alojamiento antes del uso comercial | Elegir entre Cloudflare Pages (gratis) y Vercel Pro (US$20 al mes) |
| 4 | Dominio propio, si se quiere | Comprarlo y cambiar las direcciones de `index.html` |
| 5 | Activar la verificación en dos pasos en GitHub, Vercel y WhatsApp | Lo hace el dueño de cada cuenta |
| 6 | Agregar los feriados de 2028 | En diciembre de 2027, en `js/data.js` |

Ideas para después: despacho con comunas y costos, enlace a Uber Eats y una planilla para que el local cambie el menú sin tocar código.

## Si se muda a Cloudflare Pages

1. La cuenta la abre su dueño: las condiciones no permiten registrarse a nombre de otro.
2. Pasar las cabeceras de `vercel.json` a un archivo `_headers`.
3. Dejar fuera los archivos que hoy excluye `.vercelignore`. Cloudflare no lee ese archivo.
4. Cambiar `canonical`, `og:url` y `og:image` en `index.html` si cambia la dirección.
5. Comprobar el sitio nuevo antes de apagar el de Vercel.
