# Burger & Street Food — Menú Digital (WhatsApp + Pago Móvil)

Micro-aplicación web **estática** (un solo `index.html`) para ventas de comida rápida por WhatsApp, con precios en USD/Bs según tasa BCV.

- ✅ Sin backend ni base de datos
- ✅ Sin dependencias de build (HTML + Tailwind CDN + JS puro)
- ✅ Mobile-first y responsive (listo para GitHub Pages)
- ✅ Los productos se leen desde una hoja de Google Sheets publicada como CSV
- ✅ Selección de platos persistente (`localStorage`), sin "carrito"

## Archivos del proyecto

- `index.html` — La aplicación (esto es lo que se despliega).
- `config.js` — Configuración del negocio (nombre, WhatsApp, tasa, pago móvil, CSV).
- `assets/` — Íconos y QR.
- `img/` — Imágenes de productos.

## Columnas soportadas en el CSV (Google Sheets)

| Columna | Obligatorio | Uso |
|---|---|---|
| `nombre` | Sí | Nombre del plato. |
| `precio` | Sí | Precio en USD (número). Acepta `1.20`, `1,20` o `$1.20`. |
| `categoria` | No | Categoría/filtro (ej. Hamburguesas, Perros, Pepitos, Bebidas). |
| `imagen` | No | Ruta/URL de imagen (ej. `img/hamburguesa-especial.webp`). |
| `activo` | No | `NO` oculta el producto; cualquier otro valor lo muestra. |
| `tasa` | No | Tasa BCV (Bs por 1 USD) de respaldo desde el sheet. |
| `presentacion` | No | Detalle opcional (ej. `Combo`, `Grande`). |

## Imágenes de referencia (carpeta `img/`)

- `img/hamburguesa-especial.webp` — Hamburguesa Especial ($6.50 / Combo con papas)
- `img/perro-caliente-especial.webp` — Perro Caliente Especial con Todo ($2.50)
- `img/pepito-mixto.webp` — Pepito Mixto (Carne y Pollo) ($7.50)
- `img/club-house-papas.webp` — Club House con Papas Fritas ($8.00)
- `img/salchipapa-especial.webp` — Salchipapa Especial / Picada Mixta ($6.00)
- `img/tequenos-tartara.webp` — Ración de Tequeños con Salsa Tártara ($4.50)

## Configuración rápida (`config.js`)

```js
window.CONFIG = {
  nombre: 'Burger & Street Food',
  eslogan: 'Hamburguesas, Perros, Pepitos y Antojos al Instante',
  whatsapp: '584120971019', // SIN + ni espacios
  tasaPorDefecto: 0,        // 0 = tasa BCV automática / CSV
  tema: '#DC2626',
  pagoMovil: { banco: '...', telefono: '...', ci: '...' },
  SHEET_CSV_URL: 'https://.../pub?output=csv',
  limiteProductos: 25
};
```

## Tasa BCV (prioridad)

1. **Manual** (`tasaPorDefecto > 0`).
2. **Auto** (API pública BCV).
3. **Última guardada** (`localStorage`).
4. **Sheet** (columna `tasa` del CSV).
5. **Sin tasa**.

## Flujo de pedido (UX)

- El cliente elige platos (botón **+ Agregar** / controles **+ / −**). La selección se guarda en `localStorage`.
- Barra inferior muestra cantidad de platos, total USD/Bs y **Ver selección**.
- Soporte de **mesa por QR**: `?mesa=1` hasta `?mesa=50` (preselecciona `Mesa N`).
- Botones de **entrega**: `Mesa N` (si aplica), `Para Llevar / Retiro`, `Delivery`.
- Botones de **pago**: `Pago Móvil`, `Efectivo`, `Transferencia`.
- El mensaje de WhatsApp incluye desglose por ítem, total USD/Bs, tasa BCV usada, `Entrega:` y `Pago:`.
- Buscador con botón **X** para limpiar (móvil) y chips de categoría deslizables.

## Publicar en GitHub Pages

1. Sube el contenido de esta carpeta al repositorio.
2. En GitHub: **Settings → Pages → Source**: `main` / `/ (root)`.
3. La app usa rutas relativas, así que funciona bajo `https://usuario.github.io/menu/`.

## Probar en local

```bash
python3 -m http.server 8000
# luego abre http://localhost:8000
```
