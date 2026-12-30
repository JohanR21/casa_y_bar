# Cómo cambiar el menú del día

Todo se cambia en un solo archivo: `js/data.js`. No hace falta instalar nada: se puede hacer desde el navegador, incluso en el celular.

## Pasos

1. Entra a https://github.com/JohanR21/casa_y_bar con la cuenta que administra el sitio.
2. Abre la carpeta `js` y luego el archivo `data.js`.
3. Toca el lápiz (**Edit this file**).
4. Haz el cambio (ejemplos abajo).
5. Toca **Commit changes** y confirma.
6. Espera cerca de un minuto y abre https://casa-y-bar.vercel.app para revisar.

Al confirmar, el cambio queda público de inmediato.

## Cambios más comunes

**Se agotó un plato.** Cambia `true` por `false`. Para reponerlo, vuelve a `true`.

```js
{ nombre: "Papas fritas", disponible: false },
```

**Cambiar un plato.** Reemplaza solo el texto entre comillas.

```js
{ nombre: "Crema de zapallo", disponible: true },
```

**Agregar un plato.** Copia una línea completa, pégala debajo y cambia el nombre. Cada línea termina en coma.

**Cambiar el precio.** Solo el número, sin punto ni signo peso.

```js
precioMenu: 10990,
```

**Cerrar un día** (vacaciones o feriado). Agrega la fecha a `fechasCerradas`, con año, mes y día.

```js
"2027-02-15", // Vacaciones
```

**Cambiar la foto de una especialidad.** Sube la imagen a la carpeta `images` y escribe su ruta. Las fotos actuales son referenciales. Si dejas `""`, se muestra un ícono. Para reemplazar una foto usa un nombre nuevo, como `cazuela-2.jpg`: con el mismo nombre, algunos clientes verían la anterior por un día.

```js
imagenUrl: "/images/cazuela.jpg"
```

## Cuidados

- No borres comillas, comas ni llaves. Si falta una, el menú deja de aparecer.
- Deja al menos una opción disponible en entradas, fondos, postres y jugos. Si no, nadie puede completar un pedido.
- Los feriados están cargados solo para 2027. En diciembre hay que agregar los del año siguiente.

## Si algo quedó mal

En GitHub, abre `js/data.js`, toca **History**, entra a la versión anterior, copia su contenido y pégalo en el archivo actual.
