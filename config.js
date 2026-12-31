/**
 * ============================================================
 * CONFIGURACIÓN DEL CLIENTE
 * ============================================================
 * Edita SOLO este archivo cuando prepares la tienda para un
 * nuevo cliente. No hace falta tocar index.html.
 *
 * Para publicar el catálogo en Google Sheets:
 *   Archivo > Compartir > Publicar en la web > elegir la hoja >
 *   formato CSV > Publicar > copiar el enlace y pegarlo en
 *   SHEET_CSV_URL.
 */
window.CONFIG = {
  // 1) Nombre del negocio (aparece en la cabecera y en el mensaje de pedido).
  nombre: 'Burger & Street Food',

  // 2) Eslogan / subtítulo del negocio.
  eslogan: 'Hamburguesas, Perros, Pepitos y Antojos al Instante',

  // 3) WhatsApp en formato internacional, SIN "+" ni espacios.
  //    Ejemplo Venezuela: 58 + número => 584245791021
  whatsapp: '584245791021',

  // 4) Tasa BCV de respaldo (Bs por 1 USD).
  //    Déjala en 0 para usar SIEMPRE la tasa BCV real:
  //    1) API pública en vivo  2) columna "tasa" del CSV.
  //    Solo pon un número si quieres fijar una tasa manualmente.
  tasaPorDefecto: 0,

  // 5) Tema "parrilla nocturna" (fondo #141210, paneles #1E1B18, ámbar #F59E0B).
  //    Usa 'parrilla-nocturna' o un hex para el acento (precios, chips activos, foco).
  tema: 'parrilla-nocturna',

  // 5b) Color del CTA principal (+ Agregar / Mesa N). Por defecto rojo #DC2626.
  cta: '#DC2626',

  // 6) Datos para Pago Móvil (se copian al pulsar "Copiar Pago Móvil").
  pagoMovil: {
    banco: 'BNC (0191)',       // Ej.: Banesco (0134), Mercantil (0105)
    telefono: '584245791021',  // Teléfono asociado a la cuenta (formato internacional)
    ci: 'V-16.011.458'         // CI/RIF del titular
  },

  // 7) Enlace CSV publicado desde Google Sheets (obligatorio).
  SHEET_CSV_URL: 'https://docs.google.com/spreadsheets/d/e/2PACX-1vSHa2jH51jgg6UEp6Wh62xNqRDKZQOLx28Pnbkas0vlBF26KNo40Dr3JiYvNz5uVnpUg2ir0ZLt0AP6/pub?gid=1750261383&single=true&output=csv',

  // 8) Límite de productos publicados desde el Google Sheet.
  //    Pon el número de tu plan (ej. 20). La app cuenta los productos del
  //    CSV y nunca publica más de este número. Usa 0 para sin límite.
  limiteProductos: 25,

  // 9) Contacto adicional (opcional, aparece en el PDF y el footer).
  //    Déjalos vacíos si el cliente no los tiene.
  instagram: '',       // ej. '@burgerstreetfood'
  direccion: '',       // ej. 'Av. Principal, Local 1'
  metodosPago: ''      // ej. 'Efectivo · Pago Móvil · Transferencia' (string o array)
};
