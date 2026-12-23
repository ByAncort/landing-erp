/**
 * Todo el contenido de la landing vive aquí.
 *
 * Fuente: setup-landing-necronet-erp.md (mensajes y estructura) contrastado con
 * erp_modular/spec/modulos (estado real del producto al 2026-12-03: facturación electrónica ante
 * el SII, módulo de soporte y tasas de la Ley 21.850 ya implementados).
 *
 * Voz: seca, chilena y con humor negro sobre las planillas (Necro + net). El humor va en
 * titulares y remates; las afirmaciones sobre el producto son literales y verificables.
 * Reglas de copy: tuteo, sin guiones dentro del texto, sin cifras inventadas de clientes.
 *
 * Regla de la spec: no se publica nada sin confirmar.
 * Cada ítem con `pendiente` describe qué falta:
 *   - en desarrollo (`npm run dev`) se muestra con la etiqueta "Por confirmar";
 *   - en producción (`npm run build`) se oculta.
 * Cuando esté listo, borra la propiedad `pendiente` y queda publicado.
 */

export const MOSTRAR_PENDIENTES = process.env.NODE_ENV !== "production";

export type Pendiente = { pendiente?: string };

export function visibles<T extends Pendiente>(items: readonly T[]): T[] {
  return items.filter((item) => !item.pendiente || MOSTRAR_PENDIENTES);
}

/* -------------------------------------------------------------------------- */
/* Sitio                                                                       */
/* -------------------------------------------------------------------------- */

export const site = {
  nombre: "Necronet ERP", // [pendiente] nombre definitivo del producto
  empresa: "Necronet",
  // [pendiente] dominio definitivo. Defínelo en NEXT_PUBLIC_SITE_URL.
  url: (process.env.NEXT_PUBLIC_SITE_URL || "https://necronet.cl").replace(/\/$/, ""),
  // [pendiente] URL de agenda (Calendly, HubSpot, etc.). Si no se define, los CTA van al formulario.
  ctaUrl: process.env.NEXT_PUBLIC_CTA_URL || "#demo",
  ctaTexto: "Solicitar demo",
  // Manual del ERP, público. Se escribe y se versiona en erp_modular (spec/modulos/manual.md).
  manualUrl: "https://erp.necronet.cl/manual",
  locale: "es_CL",
  idioma: "es-CL",

  seo: {
    titulo: "Necronet: ERP modular en la nube para empresas en Chile",
    descripcion:
      "ERP hecho en Chile: factura electrónica ante el SII, inventario por bodega, ventas, compras, contabilidad, libro de compras y ventas y propuesta de F29 en un solo sistema modular.",
    ogTitulo: "Tu planilla tuvo una buena vida. Déjala descansar.",
    ogDescripcion:
      "Necronet ERP: inventario, ventas, compras, contabilidad e impuestos en un solo sistema, hecho en Chile.",
  },

  // Los mismos datos que publican los documentos legales del ERP (app.legal en su application.yaml),
  // tomados del certificado del Registro de Empresas y Sociedades. Si cambian, cambia ambos.
  legal: {
    razonSocial: "NecroNet SpA" as string | null,
    rut: "78.537.934-9" as string | null,
    direccion: "Lo Prado, Región Metropolitana de Santiago" as string | null,
  },
  // [pendiente] teléfono y redes. Lo que quede en null no se muestra.
  contacto: {
    email: "necronet.cl@gmail.com" as string | null,
    telefono: null as string | null,
  },
  redes: [] as { nombre: string; url: string }[],
} as const;

/**
 * Capturas del ERP actual (rama dev, tema claro, 2026-12-22) a 1440 x 900 con densidad 2. Los
 * datos son de ejemplo y los nombres de clientes y proveedores son inventados: ninguna cifra es de
 * una empresa real. El reloj de la captura quedó fijo en el jueves 17-12-2026 a las 10:42.
 * El nombre de archivo lleva el mes: al cambiar una captura, cambia también la URL, y así ni el
 * caché de imágenes de Next ni el del navegador siguen mostrando la anterior.
 */
export const capturas = {
  tablero: {
    src: "/capturas/tablero-2026-12.png",
    alt: "Resumen general de Necronet ERP: ventas netas, resultado, saldo por cobrar y caja disponible, indicadores de compras e inventario, gráfico mensual de ventas, compras y resultado, y antigüedad de la cobranza",
  },
  contabilidad: {
    src: "/capturas/contabilidad-2026-12.png",
    alt: "Panel contable con caja y bancos de hoy, F29 por declarar, cobranza vencida, resultado del año, obligaciones pendientes con el SII y alertas tributarias",
  },
  caja: {
    src: "/capturas/caja-2026-12.png",
    alt: "Proyección de caja a 13 semanas con saldo de hoy, entradas y salidas previstas, gráfico del saldo semana a semana y el punto más bajo del período",
  },
  f29: {
    src: "/capturas/f29-2026-12.png",
    alt: "Borrador del Formulario 29 con IVA a pagar, PPM, total a pagar y la determinación del IVA del período",
  },
  ancho: 2880,
  alto: 1800,
} as const;

/* -------------------------------------------------------------------------- */
/* Versión /agente                                                             */
/* -------------------------------------------------------------------------- */

/**
 * Textos propios de la versión /agente, donde el agente de IA es el protagonista. Mismas reglas
 * que el resto: todo sale de lo ya confirmado en `ia` y en las preguntas frecuentes.
 * `estado` es lo que hace la figura de partículas mientras ese paso está en pantalla.
 */
export const agente = {
  seo: {
    titulo: "Necronet ERP: la IA digita por ti",
    descripcion:
      "Un ERP chileno con IA que lee facturas, cruza tu catálogo y deja borradores listos para revisar. Nada se emite, se paga ni se contabiliza solo.",
  },
  hero: {
    etiqueta: "ERP con IA · hecho en Chile",
    titulo: ["La IA digita por ti.", "No firma por ti."],
    subtitulo:
      "Necronet ERP lee las facturas de tus proveedores, responde por tu stock y tu cobranza, y deja borradores listos. Tú revisas y decides.",
    enlace: "Ver cómo trabaja",
  },
  pasosTitulo: "Así trabaja la IA de Necronet",
  pasos: [
    {
      estado: "reading",
      etiqueta: "Leyendo",
      titulo: "Lee la factura que te mandaron",
      texto: "Sube el PDF o una foto, incluso desde la cámara del teléfono. De ahí saca los datos y arma el borrador.",
      datos: ["Número", "Tipo de documento", "Fechas", "Moneda", "Plazo de pago", "Líneas"],
    },
    {
      estado: "research",
      etiqueta: "Buscando",
      titulo: "Reconoce al proveedor por su RUT",
      texto: "Lo busca entre los tuyos y cruza cada línea de la factura con tu catálogo. Tú revisas el borrador antes de emitirlo.",
    },
    {
      estado: "analyse",
      etiqueta: "Analizando",
      titulo: "Te dice dónde hay plata en juego",
      texto:
        "En el panel contable comenta los impuestos que ya calculó el sistema. No calcula por su cuenta ni inventa cifras.",
    },
    {
      estado: "speaking",
      etiqueta: "Respondiendo",
      titulo: "Contesta lo que le preguntes",
      texto:
        "Conecta tu asistente de siempre y pregúntale por el stock bajo, la cobranza pendiente o la propuesta de F29.",
      datos: ["Claude", "ChatGPT", "Claude Code", "Cursor", "VS Code"],
    },
    {
      estado: "asleep",
      etiqueta: "Esperando",
      titulo: "Y después te espera",
      texto: "Nada se emite, se paga ni se contabiliza solo. El borrador descansa en paz hasta que alguien lo revisa.",
    },
  ] satisfies { estado: string; etiqueta: string; titulo: string; texto: string; datos?: string[] }[],
  limites: {
    etiqueta: "Quién manda",
    titulo: "Hace el trabajo. Las decisiones son tuyas.",
    columnas: [
      {
        titulo: "Lo que hace la IA",
        items: [
          "Arma el borrador de la factura del proveedor",
          "Prepara borradores de cotizaciones y órdenes de compra",
          "Consulta stock, cobranza, resultados y propuesta de F29",
          "Comenta los impuestos que calculó el sistema",
        ],
      },
      {
        titulo: "Lo que queda en tus manos",
        items: [
          "Emitir, pagar y contabilizar",
          "Presentar el F29, tú o tu contador",
          "Definir qué puede ver: usa los permisos de tu usuario",
          "Revisar qué hizo cada aplicación y desconectarla",
        ],
      },
    ],
  },
};

/* -------------------------------------------------------------------------- */
/* Hero                                                                        */
/* -------------------------------------------------------------------------- */

/*
 * Por qué el titular lidera con competencia y no con humor (2026-12):
 * el humor sube la simpatía (calidez) pero no la percepción de competencia, y en una compra
 * de alto riesgo como un ERP manda la competencia. El remate de la planilla se mudó al lema
 * (sección grande a mitad de página), donde llega después del dolor y funciona mejor.
 * "Cuadra" es la palabra que un contador quiere oír: números que calzan solos.
 */
export type Lapida = { archivo: string; fechas: string; epitafio: string };

/*
 * Lápida viva del hero: cada pocos segundos entierra otra planilla. Son nombres de archivo que
 * cualquier pyme tiene en su computador, y reconocer el propio es lo que hace que alguien se
 * detenga. Los epitafios se ríen de la planilla, nunca de quien la armó.
 */
const lapidas: Lapida[] = [
  { archivo: "ventas_2026_FINAL_v7(2).xlsx", fechas: "2019 · 2026", epitafio: "Murió de doble digitación. Cumplió su ciclo." },
  { archivo: "stock_real_REAL.xlsx", fechas: "2021 · 2026", epitafio: "Nunca coincidió con la bodega." },
  { archivo: "cuadratura_IVA_sept_ok_ahora_si.xlsx", fechas: "2020 · 2026", epitafio: "Cuadró una vez. Nadie supo cómo." },
  { archivo: "F29_borrador_v3_revisar.xlsx", fechas: "2022 · 2026", epitafio: "Se fue sin que nadie la revisara." },
  { archivo: "inventario_bodega2_NO_TOCAR.xlsx", fechas: "2018 · 2026", epitafio: "Alguien la tocó." },
];

export const hero = {
  etiqueta: "ERP modular · hecho en Chile",
  // Cada elemento es una línea del titular: los cortes caen donde cambia la idea.
  titulo: ["Vendes una vez.", "Todo lo demás", "cuadra solo."],
  subtitulo:
    "Necronet ERP junta inventario, ventas, compras, contabilidad e impuestos en un solo sistema. Cada factura sale timbrada al SII, descuenta el stock, genera su asiento y entra al libro del mes. La propuesta de F29 sale de ahí.",
  // Reversión de riesgo real: si se suspende la suscripción, la cuenta queda en modo lectura.
  microcopy: "Sin instalar nada. Si un día te vas, tu historial sigue disponible.",
  prueba: ["Factura electrónica SII", "Propuesta de F29 cada mes", "Cuadratura con el RCV"],
  // La primera es la que se ve sin JavaScript y en la imagen para redes sociales.
  lapida: lapidas[0],
  lapidas,
  desliza: "Desliza",
};

/** Cinta de "obituarios": nombres de archivo que cualquier pyme reconoce. */
export const obituarios = [
  "inventario_bodega2_NO_TOCAR.xlsx",
  "cuadratura_IVA_sept_ok_ahora_si.xlsx",
  "cotizaciones (copia de Marcela).xlsx",
  "stock_real_REAL.xlsx",
  "F29_borrador_v3_revisar.xlsx",
  "libro_ventas_MACRO_no_abrir.xlsm",
  "proveedores_sin_RUT.xlsx",
  "cierre_mes_FINAL_final.xlsx",
];

/* -------------------------------------------------------------------------- */
/* Cifras del producto                                                         */
/* -------------------------------------------------------------------------- */

/**
 * Cifras que salen del propio producto, no de clientes. Si cambia el alcance
 * (regímenes, indicadores, semanas de caja), actualiza también estas.
 */
export const cifras = [
  { valor: 1, unidad: "vez", texto: "se digita cada venta. El resto del sistema se entera solo." },
  { valor: 13, unidad: "semanas", texto: "de proyección de caja con lo que tienes por cobrar y por pagar." },
  { valor: 4, unidad: "regímenes", texto: "tributarios soportados, de Pro Pyme a renta presunta." },
  { valor: 5, unidad: "indicadores", texto: "del Banco Central actualizados cada mañana." },
];

/* -------------------------------------------------------------------------- */
/* Problema                                                                    */
/* -------------------------------------------------------------------------- */

export const problema = {
  etiqueta: "Causas de muerte",
  titulo: "Así muere un cierre de mes",
  texto: "Ninguna empresa decide trabajar con planillas paralelas. Simplemente crece y un día ya son siete.",
  dolores: [
    {
      causa: "Inventario fantasma",
      titulo: "Varias bodegas y ninguna cifra confiable",
      texto: "Para saber cuánto queda en cada bodega, alguien tiene que ir a contar.",
    },
    {
      causa: "Aislamiento",
      titulo: "Programas que no se hablan",
      texto:
        "Las ventas van en un sistema, la contabilidad en otro y el inventario en una planilla. Cada cierre de mes es un cruce manual.",
    },
    {
      causa: "Digitación crónica",
      titulo: "La misma venta digitada tres veces",
      texto: "En la factura, en el control de stock y en el libro contable. Cada copia es una oportunidad de error.",
    },
  ],
  cierre:
    "Y las alternativas tampoco calzan: un ERP corporativo es caro y lento de implementar, y el software local se quedó corto.",
};

/**
 * Sección de frase grande (se ilumina palabra por palabra al hacer scroll).
 * Llega justo después de "Así muere un cierre de mes": es el remate del problema.
 */
export const lema = "Tu planilla tuvo una buena vida. Ya es hora de dejarla descansar.";

/* -------------------------------------------------------------------------- */
/* Módulos                                                                     */
/* -------------------------------------------------------------------------- */

/** Módulos de negocio que se contratan por plan (spec: plataforma-saas.md). */
export type ModuloId = "inventario" | "ventas" | "compras" | "contabilidad";

export type Modulo = {
  id: ModuloId | "tablero";
  nombre: string;
  beneficio: string;
  detalle: string;
  alcance: string[];
  incluido?: boolean;
};

export const modulos: Modulo[] = [
  {
    id: "inventario",
    nombre: "Inventario",
    beneficio: "Qué hay, dónde está y quién lo movió.",
    detalle:
      "Recepciones, despachos, mermas y ajustes, cada uno con su motivo. Cada bodega se divide en subinventarios y el stock se mueve entre ellos con historial.",
    alcance: ["Bodegas y subinventarios", "Transferencias", "Mermas y ajustes", "Alertas de stock bajo", "Importación desde Excel"],
  },
  {
    id: "ventas",
    nombre: "Ventas y facturación",
    beneficio: "Del presupuesto al cobro en un solo flujo.",
    detalle:
      "Cotizaciones que se envían por correo con PDF y, una vez aceptadas, se convierten en factura electrónica con folio del SII. Pagos parciales, notas de crédito y débito, y reportes por cliente y por producto.",
    alcance: ["Cotizaciones", "Factura electrónica SII", "Boletas", "Notas de crédito y débito", "Pagos y cobranza", "Reportes de ventas"],
  },
  {
    id: "compras",
    nombre: "Compras",
    beneficio: "Control del gasto y del abastecimiento.",
    detalle:
      "Órdenes de compra que se envían al proveedor y, al recibirse, ingresan el stock. La factura del proveedor se crea desde la orden, con su folio y su derecho a crédito fiscal.",
    alcance: ["Proveedores", "Órdenes de compra", "Recepción", "Facturas de compra", "Pagos a proveedores"],
  },
  {
    id: "contabilidad",
    nombre: "Contabilidad e impuestos",
    beneficio: "La contabilidad al día, alimentada por la operación.",
    detalle:
      "Plan de cuentas propio y asientos que se generan al emitir facturas y registrar pagos. Libros, balances, cierre del ejercicio, proyección de caja y los impuestos del mes y del año.",
    alcance: ["Partida doble", "Libro diario y mayor", "Balance y estado de resultados", "Libro de compras y ventas", "Propuesta de F29", "Proyección de caja"],
  },
  {
    id: "tablero",
    nombre: "Tablero",
    beneficio: "Decisiones con datos del día, no con planillas del mes pasado.",
    detalle:
      "Ventas, compras, resultado, saldos por cobrar y por pagar y valor del inventario del período. Cada cifra lleva al módulo que la origina.",
    alcance: ["Ventas contra compras", "Cotizaciones por estado", "Cobranza por antigüedad", "Productos bajo el mínimo"],
    incluido: true,
  },
];

export const modulosContratables = modulos.filter((m): m is Modulo & { id: ModuloId } => m.id !== "tablero");

export const modulosSeccion = {
  etiqueta: "Módulos",
  titulo: "Activa lo que usas hoy. Suma el resto cuando crezcas.",
  texto: "Cada plan se arma con los módulos que usa tu empresa. El tablero, los usuarios y la configuración vienen en todos.",
};

/* -------------------------------------------------------------------------- */
/* Inventario destacado                                                        */
/* -------------------------------------------------------------------------- */

export const inventario = {
  etiqueta: "Inventario",
  titulo: "Se acabó el stock fantasma",
  texto:
    "Cada movimiento queda registrado con su producto, cantidad y motivo, y actualiza el stock en el momento. Las facturas de venta y las órdenes de compra recibidas generan sus despachos y recepciones sin que nadie las digite.",
  capacidades: [
    {
      titulo: "Bodegas y subinventarios",
      texto: "Divide cada bodega en zonas o estados del stock (Disponible, Cuarentena, Estante A) y ve cuántas unidades hay en cada uno.",
    },
    {
      titulo: "Transferencias",
      texto: "Mueve stock entre subinventarios en un solo paso. Quedan el usuario, la fecha, el motivo y la referencia.",
    },
    {
      titulo: "Mermas y ajustes",
      texto: "Registra lo vencido, dañado o extraviado, y los ajustes después de un conteo físico, siempre con motivo.",
    },
    {
      titulo: "Sin stock negativo",
      texto: "Si una factura dejaría un producto bajo cero, no se emite. El stock del sistema es el que hay en bodega.",
    },
    {
      titulo: "Alertas de stock bajo",
      texto: "Cuando una salida deja un producto bajo su mínimo, el sistema avisa a quien la registró.",
    },
  ],
  // Vista ilustrativa (datos de ejemplo, no de clientes).
  ejemplo: {
    bodega: "Bodega Quilicura",
    producto: "Cinta embalaje transparente 48 mm",
    zonas: [
      { nombre: "Disponible", unidades: 1284 },
      { nombre: "Estante A", unidades: 412 },
      { nombre: "Cuarentena", unidades: 37 },
    ],
    transferencia: { desde: "Estante A", hacia: "Disponible", unidades: 24, motivo: "Reposición de sala", usuario: "Camila Rojas", hora: "09:41" },
    alerta: { producto: "Zuncho poliéster 16 mm", stock: 212, minimo: 300 },
  },
};

/* -------------------------------------------------------------------------- */
/* Todo conectado                                                              */
/* -------------------------------------------------------------------------- */

export const conectado = {
  etiqueta: "Todo conectado",
  titulo: "Emites una factura. Nadie más tiene que digitar nada.",
  texto:
    "Los módulos trabajan sobre los mismos datos. Una acción pone al día inventario, contabilidad e impuestos, y nadie vuelve a digitar lo mismo.",
  // Registro ilustrativo de una factura de ejemplo. 1.200.614 + 19% IVA (228.117) = 1.428.731.
  registro: [
    { modulo: "Ventas", texto: "Cotización COT 214 aceptada · factura creada en borrador" },
    { modulo: "Ventas", texto: "Factura N° 1042 emitida · Ferretería Los Aromos SpA" },
    { modulo: "Inventario", texto: "Despacho: 120 un. Cinta embalaje 48 mm · Bodega Quilicura / Disponible" },
    { modulo: "Contabilidad", texto: "Asiento #3187: Clientes 1.428.731 · Ventas 1.200.614 · IVA débito 228.117" },
    { modulo: "SII", texto: "DTE 33 folio 1042 timbrado, firmado y enviado al SII" },
    { modulo: "Impuestos", texto: "Libro de ventas de octubre: 1 documento nuevo" },
    { modulo: "Tablero", texto: "Ventas del mes y saldo por cobrar actualizados" },
  ],
  efectos: [
    {
      accion: "Conviertes una cotización aceptada",
      resultado: "Se crea la factura en borrador con las mismas líneas, impuestos, moneda y plazo de pago.",
    },
    {
      accion: "Emites una factura de venta",
      resultado:
        "Se descuenta el stock de cada línea, se publica el asiento (Clientes contra Ventas e IVA débito), la factura sale al SII con folio y firma, y entra al libro de ventas del mes.",
    },
    {
      accion: "Marcas una orden de compra como recibida",
      resultado: "Cada línea ingresa al stock con la orden como referencia.",
    },
    {
      accion: "Emites la factura del proveedor",
      resultado: "Se publica el asiento de compra con el IVA crédito que corresponde al derecho a crédito indicado.",
    },
    {
      accion: "Registras un pago",
      resultado: "Se publica el asiento contra banco, se concilia con la factura y se actualiza el saldo por cobrar o por pagar.",
    },
    {
      accion: "Aceptas la propuesta de F29",
      resultado: "Se publica el asiento del mes y el período queda cerrado, para que nada cambie lo declarado.",
    },
  ],
};

/* -------------------------------------------------------------------------- */
/* Inteligencia artificial                                                     */
/* -------------------------------------------------------------------------- */

type ItemIa = { titulo: string; texto: string; campos?: string[]; etiquetaCampos?: string } & Pendiente;

export const ia = {
  etiqueta: "Inteligencia artificial",
  titulo: "La IA digita por ti. No firma por ti.",
  texto: "La IA propone y una persona revisa. Nada se emite, se paga ni se contabiliza solo.",
  items: [
    {
      titulo: "Lectura de facturas",
      texto:
        "Sube el PDF o una foto de la factura del proveedor, incluso desde la cámara del teléfono. El sistema arma el borrador, busca al proveedor por su RUT y cruza cada línea con tu catálogo.",
      campos: ["Número", "Tipo de documento", "Fechas", "Moneda", "Plazo de pago", "Líneas"],
    },
    {
      titulo: "Comentarios sobre tus impuestos",
      texto:
        "En el panel contable, la IA comenta los cálculos que ya hizo el sistema y señala dónde hay montos en juego. No calcula impuestos ni agrega cifras propias.",
    },
    // Disponible (confirmado 2026-12). Alcance según integraciones-ia-mcp.md y las herramientas del código.
    {
      titulo: "Tu asistente de IA conectado al ERP",
      texto:
        "Pregúntale por el stock bajo, la cobranza pendiente, el estado de resultados o la propuesta de F29, y pídele borradores de cotizaciones y órdenes de compra para que los revises. Usa los permisos de tu usuario, y el administrador ve qué hizo cada aplicación y puede desconectarla.",
      campos: ["Claude", "ChatGPT", "Claude Code", "Cursor", "VS Code"],
      etiquetaCampos: "Asistentes compatibles",
    },
  ] as ItemIa[],
};

/* -------------------------------------------------------------------------- */
/* Hecho para Chile                                                            */
/* -------------------------------------------------------------------------- */

// Tipado explícito: hoy ningún ítem está pendiente, pero el mecanismo sigue disponible.
type ItemChile = { titulo: string; texto: string } & Pendiente;

export const chile = {
  etiqueta: "Hecho en Chile",
  titulo: "Habla SII de nacimiento",
  texto:
    "Cada factura sale al SII al emitirla, y el módulo contable prepara lo que pide el SII cada mes y cada año a partir de lo que ya registraste. Las declaraciones las presentas tú o tu contador.",
  items: [
    {
      titulo: "Facturación electrónica",
      texto:
        "Facturas afectas y exentas, boletas y notas de crédito y débito con folio, timbre y firma. Ves en la misma factura si el SII la aceptó, la reparó o la rechazó.",
    },
    { titulo: "Libro de Compras y Ventas", texto: "Del período, en el formato que pide el SII y listo para exportar." },
    {
      titulo: "Cuadratura con el RCV",
      texto: "Cargas el registro que descargas del SII y ves qué compras no registraste, qué está solo en el ERP y qué difiere en monto.",
    },
    {
      titulo: "Propuesta de F29",
      texto: "IVA débito y crédito desde el libro, remanente del mes anterior reajustado por UTM y PPM según tu régimen.",
    },
    {
      titulo: "Renta anual",
      texto: "Renta líquida imponible, impuesto de primera categoría con las tasas de la Ley 21.850 y proyección del F22, con el origen de cada línea.",
    },
    { titulo: "Activo fijo", texto: "Depreciación normal, acelerada o instantánea, con su asiento del ejercicio." },
    {
      titulo: "Régimen tributario",
      texto: "Pro Pyme General (14 D N°3), Pro Pyme Transparente (14 D N°8), Semi Integrado (14 A) y renta presunta.",
    },
    { titulo: "RUT en el SII", texto: "Al crear un cliente o proveedor, la razón social y los giros se traen desde el SII." },
  ] as ItemChile[],
  indicadores: ["UF", "UTM", "Dólar observado", "Euro", "IPC"],
  indicadoresTexto: "Desde el Banco Central, actualizados cada mañana.",
};

/* -------------------------------------------------------------------------- */
/* Implementación                                                              */
/* -------------------------------------------------------------------------- */

export const implementacion = {
  etiqueta: "Implementación",
  // Paso de alto riesgo para el cliente: aquí va competencia, no chiste.
  titulo: "Lo implementamos nosotros. Tú sigues vendiendo.",
  texto: "La implementación la hace el equipo de Necronet junto a tu empresa. Tú sigues operando mientras tanto.",
  // [pendiente] plazo estimado, p. ej. "6 a 10 semanas". Si es null no se muestra.
  plazoEstimado: null as string | null,
  pasos: [
    {
      titulo: "Diagnóstico",
      texto: "Revisamos tus procesos, bodegas y sistemas actuales, y definimos qué módulos activar.",
    },
    {
      titulo: "Configuración",
      texto: "Datos de tu empresa, bodegas y subinventarios, roles y permisos, tus formatos de cotización y factura, y la facturación electrónica con tu certificado y tus folios del SII.",
    },
    {
      titulo: "Carga de datos",
      texto: "Productos, clientes y proveedores desde Excel. Las fichas se completan con los datos del SII a partir del RUT.",
    },
    {
      titulo: "Puesta en marcha",
      texto: "Cada persona recibe su invitación por correo y empieza a operar con su rol. La planilla queda en paz.",
    },
  ],
  manual: {
    titulo: "Lee el manual antes de decidir",
    texto: "Cada pantalla explicada con capturas y pasos. Es público: no necesitas una cuenta.",
    enlace: "Ver el manual",
  },
};

/* -------------------------------------------------------------------------- */
/* Precios                                                                     */
/* -------------------------------------------------------------------------- */

// Los planes y sus precios vienen del ERP (Plataforma > Planes, "Mostrar en la landing"): ver
// src/lib/planes.ts. Sin ninguno publicado se muestra la cotización según módulos.
export const precios = {
  etiqueta: "Precios",
  titulo: "Pagas por los módulos que usas",
  texto:
    "Cada plan define qué módulos incluye y cuántos usuarios, productos, clientes y bodegas admite, con pago mensual o anual. Marca los que te interesan y te preparamos una cotización.",
  textoPlanes:
    "Cada plan define qué módulos incluye y cuántos usuarios, productos, clientes y bodegas admite. Elige el que te acomoda y te mostramos el sistema con ese plan.",
  cta: "Cotizar estos módulos",
};

/* -------------------------------------------------------------------------- */
/* Confianza                                                                   */
/* -------------------------------------------------------------------------- */

export const confianza = {
  etiqueta: "Seguridad",
  titulo: "Tus datos, bajo siete llaves",
  items: [
    {
      titulo: "Cada empresa ve solo sus datos",
      texto: "Toda la información queda aislada por empresa. Ningún otro cliente del sistema puede consultarla.",
    },
    {
      titulo: "Roles y permisos por área",
      texto: "Defines qué puede ver, crear, editar, aprobar o exportar cada rol: ventas, bodega, contabilidad.",
    },
    {
      titulo: "Historial de cambios",
      texto: "Cada registro guarda quién lo creó o lo modificó, y todo ajuste de stock queda con su motivo.",
    },
    {
      titulo: "Tu historial siempre disponible",
      texto: "Si la suscripción se suspende, tu equipo sigue entrando y consultando todo en modo lectura.",
    },
    {
      titulo: "Tu certificado digital, cifrado",
      texto: "El certificado y las claves de la facturación electrónica quedan cifrados y no se pueden volver a descargar. Un respaldo robado no alcanza para facturar a nombre de tu empresa.",
    },
    {
      titulo: "Alojamiento y respaldos",
      texto: "Por definir: proveedor de nube, región y frecuencia de respaldos.",
      pendiente: "Definir y publicar alojamiento y política de respaldos",
    },
  ] satisfies ({ titulo: string; texto: string } & Pendiente)[],
};

/* -------------------------------------------------------------------------- */
/* FAQ                                                                         */
/* -------------------------------------------------------------------------- */

/* -------------------------------------------------------------------------- */
/* Comparación                                                                 */
/* -------------------------------------------------------------------------- */

/*
 * "Somos los mejores" se demuestra, no se declara: una tabla contra las dos alternativas
 * reales (planillas y ERP corporativo) hace el contraste por el lector.
 * Se compara contra categorías, no contra marcas, y la planilla gana donde de verdad gana
 * (puesta en marcha): un mensaje que reconoce lo bueno del otro lado es más creíble.
 * La columna "ERP corporativo" generaliza lo que ya dice la sección de problema
 * ("caro y lento de implementar"). Valídala con ventas antes de publicar.
 */
export type Marca = "si" | "parcial" | "no";
export type Celda = { marca: Marca; texto: string };

export const comparacion = {
  etiqueta: "Comparación",
  // Una línea por idea en escritorio.
  titulo: ["Más control que una planilla.", "Menos peso que un ERP corporativo."],
  texto: "Lo que un ERP grande hace bien, a la medida de una empresa que opera en Chile.",
  columnas: { planilla: "Planillas", corporativo: "ERP corporativo", necronet: "Necronet ERP" },
  filas: [
    {
      criterio: "Cada venta se digita",
      planilla: { marca: "no", texto: "Tres veces: factura, stock y libro" },
      corporativo: { marca: "si", texto: "Una vez" },
      necronet: { marca: "si", texto: "Una vez" },
    },
    {
      criterio: "Factura electrónica, libros y F29",
      planilla: { marca: "no", texto: "Otro sistema, y los libros a mano" },
      corporativo: { marca: "parcial", texto: "Según la localización" },
      necronet: { marca: "si", texto: "Integrados, desde tus propios documentos" },
    },
    {
      criterio: "Stock por bodega",
      planilla: { marca: "no", texto: "Alguien tiene que ir a contar" },
      corporativo: { marca: "si", texto: "En el momento" },
      necronet: { marca: "si", texto: "En el momento y sin stock negativo" },
    },
    {
      criterio: "Puesta en marcha",
      planilla: { marca: "si", texto: "Inmediata" },
      corporativo: { marca: "no", texto: "Meses de consultoría" },
      necronet: { marca: "si", texto: "Con nuestro equipo, sin detener tu operación" },
    },
    {
      criterio: "Cómo pagas",
      planilla: { marca: "parcial", texto: "Con horas de digitación" },
      corporativo: { marca: "no", texto: "Por el paquete completo" },
      necronet: { marca: "si", texto: "Solo por los módulos que usas" },
    },
  ] satisfies { criterio: string; planilla: Celda; corporativo: Celda; necronet: Celda }[],
};

export const faq = {
  etiqueta: "Preguntas",
  titulo: "Lo que todos preguntan antes de despedirse de Excel",
  preguntas: [
    {
      pregunta: "¿Tengo que contratar todos los módulos?",
      respuesta:
        "No. El plan se arma con los módulos que usa tu empresa: inventario, ventas, compras o contabilidad. El tablero, los usuarios y la configuración vienen en todos.",
    },
    {
      pregunta: "¿Cómo cargo los datos que tengo hoy?",
      respuesta:
        "Productos, clientes y proveedores se importan desde Excel con una plantilla. Al crear un cliente o proveedor, la razón social y los giros se traen desde el SII con su RUT.",
    },
    {
      pregunta: "¿El sistema presenta el F29 por mí?",
      respuesta:
        "No. Prepara la propuesta de F29 a partir de tus documentos y, al aceptarla, contabiliza el mes. La declaración la presentas tú o tu contador.",
    },
    {
      pregunta: "¿Mi contador puede trabajar en el sistema?",
      respuesta:
        "Sí. Puedes crear un rol de contador con permisos sobre contabilidad e impuestos, sin acceso a lo que no le corresponde.",
    },
    {
      pregunta: "¿Puedo conectar ChatGPT o Claude al ERP?",
      respuesta:
        "Sí. En Mi perfil copias la dirección del ERP para tu asistente y la autorizas en una pantalla del propio sistema. El asistente consulta y deja borradores con los mismos permisos de tu usuario, y lo desconectas cuando quieras.",
    },
    {
      pregunta: "¿Puedo usar mis propios formatos de cotización y factura?",
      respuesta:
        "Sí. Subes tu plantilla en Word con los campos marcados y el sistema genera los PDF con tu formato. Si no subes una, usa la estándar.",
    },
    {
      pregunta: "¿Puedo vender o comprar en dólares o en UF?",
      respuesta:
        "Sí. Cada documento guarda la tasa del día que publica el Banco Central. La contabilidad y los libros se llevan en pesos con esa tasa.",
    },
    {
      pregunta: "¿Necesito instalar algo?",
      respuesta: "No. Necronet ERP funciona en la nube y se usa desde el navegador.",
    },
    {
      pregunta: "¿Qué pasa con mis datos si dejo de pagar?",
      respuesta: "La cuenta pasa a modo lectura: tu equipo sigue entrando y consultando todo el historial.",
    },
    {
      pregunta: "¿Emite facturas electrónicas ante el SII?",
      respuesta:
        "Sí. Facturas afectas y exentas, boletas, guías de despacho, notas de crédito y débito, facturas de compra y documentos de exportación. Activas la integración con tu certificado digital y los folios que autoriza el SII, y desde ahí cada documento sale al SII al emitirlo. El sistema te avisa si el certificado está por vencer o quedan pocos folios.",
    },
    {
      pregunta: "¿Cuánto demora la implementación?",
      respuesta: "Por definir: plazo estimado según módulos y volumen de datos.",
      pendiente: "Definir plazo estimado de implementación",
    },
    {
      pregunta: "¿Hay contrato mínimo o permanencia?",
      respuesta: "Por definir: condiciones de contrato y permanencia.",
      pendiente: "Definir condiciones comerciales",
    },
    {
      pregunta: "¿Qué soporte incluye?",
      // [pendiente] horarios y tiempos de respuesta: agrégalos aquí cuando se definan.
      respuesta:
        "Desde el mismo sistema, en Ayuda y soporte, reportas un error, propones una mejora o haces una consulta, y sigues la respuesta ahí. Cada respuesta te llega también por correo, y una cuenta suspendida igual puede escribir.",
    },
  ] satisfies ({ pregunta: string; respuesta: string } & Pendiente)[],
};

/* -------------------------------------------------------------------------- */
/* Formulario                                                                  */
/* -------------------------------------------------------------------------- */

export const demo = {
  etiqueta: "Demo",
  titulo: "Es hora de despedirse de la planilla",
  texto:
    "Te mostramos el sistema con los módulos que te interesan y resolvemos tus dudas sobre implementación y precio. Completa el formulario y te escribimos para coordinar.",
  rangosEmpleados: ["1 a 10", "11 a 50", "51 a 200", "201 a 500", "Más de 500"] as const,
  aviso: "Usaremos estos datos solo para coordinar la demo.",
};
