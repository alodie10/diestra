export type ServicePlan = {
  name: string;
  tagline: string;
  description: string;
  price: string;
  /** Si es false, la tarjeta no antepone "Precio:". Por defecto se muestra. */
  showPriceLabel?: boolean;
  extraLabel?: string;
  extra?: string;
  sample?: { label: string; href: string };
  button: string;
  message: string;
};

export const servicesIntro = {
  title: "Servicios pensados para pymes",
  lede: "Empezá por lo que más te haga falta y sumá lo demás cuando lo necesites.",
};

export const services: ServicePlan[] = [
  {
    name: "Presencia Lite",
    tagline: "Que te encuentren en Google",
    description:
      "Dejamos tu perfil de Google completo y al día: datos, horarios, fotos, categorías y botón de WhatsApp. Actualizamos horarios y feriados, publicamos 2 novedades por mes en tu perfil y respondemos todas tus reseñas con el tono de tu negocio (las redactamos con IA y las revisamos nosotros). Te damos un kit con QR para que tus clientes te dejen reseñas y, cada trimestre, un informe de visitas y llamadas desde Google.",
    price: "desde $35.000 por mes, o $95.000 por trimestre.",
    extraLabel: "Alta:",
    extra: "$30.000 (bonificada para clientes Premium de San Rafael 360).",
    button: "Quiero aparecer mejor en Google",
    message: "Hola, me interesa Presencia Lite.",
  },
  {
    name: "Presencia con IA",
    tagline: "Que te encuentren y te elijan",
    description:
      "Todo lo de Presencia Lite, más activo: novedades semanales en tu perfil de Google, respuesta a todas tus reseñas y 8 piezas de contenido para redes por mes, generadas con IA, revisadas y listas para publicar. Cada mes te mandamos un informe de una página con tus números.",
    price: "desde $75.000 por mes.",
    extraLabel: "Alta:",
    extra:
      "$60.000 (bonificada para clientes Premium y para quienes ya tienen Presencia Lite).",
    button: "Quiero más presencia",
    message: "Hola, me interesa Presencia con IA.",
  },
  {
    name: "Asistente IA propio",
    tagline: "Que nadie se quede sin respuesta",
    description:
      "Un asistente con IA, como Rafi, el de San Rafael 360, para el WhatsApp o la web de tu negocio. Contesta horarios, precios, ubicación y preguntas frecuentes, toma reservas o turnos a cualquier hora y le pasa a una persona lo que no puede resolver. Incluye la carga de precios y preguntas frecuentes, ajustes mensuales y un resumen de las consultas.",
    price: "desde $95.000 por mes.",
    extraLabel: "Alta:",
    extra: "$150.000 (50 % para clientes Premium de San Rafael 360).",
    button: "Quiero mi asistente",
    message: "Hola, me interesa el Asistente IA.",
  },
  {
    name: "Automatización a medida",
    tagline: "Menos tareas a mano",
    description:
      "Si las reservas se anotan en un cuaderno, los pedidos llegan desordenados por WhatsApp o el stock vive en una planilla que nadie actualiza, lo ordenamos: seguimiento de clientes, recordatorios de turnos y cobros, un CRM simple sobre WhatsApp, planillas o paneles de stock y pedidos. Primero entendemos cómo trabajás; después elegimos la herramienta justa.",
    price:
      "a medida. Contanos tu caso y lo charlamos sin compromiso; recién después, si tiene sentido, te pasamos una propuesta.",
    showPriceLabel: false,
    extraLabel: "Soporte:",
    extra: "opcional, lo vemos según el proyecto.",
    button: "Contame tu caso",
    message: "Hola, quiero contarte un caso para automatizar.",
  },
  {
    name: "Contenido para empresas",
    tagline: "Que se entienda lo que hacés",
    description:
      "Textos de fondo para que tu empresa explique bien lo que hace, con mirada periodística, datos verificados y la voz de tu marca. Escribimos casos de éxito, contenido técnico y especializado para blogs corporativos y redes, y campañas de captación y fidelización. También preparamos guiones y discursos, media training, ghostwriting y corrección de estilo, y damos talleres de escritura creativa para equipos.",
    price: "A consultar. Contanos qué necesitás y te pasamos una propuesta.",
    showPriceLabel: false,
    sample: { label: "Mirá el trabajo de Alejandro en NeTopics", href: "https://netopics.net.ar" },
    button: "Quiero contenido para mi empresa",
    message: "Hola, me interesa Contenido para empresas.",
  },
  {
    name: "Juegos a medida",
    tagline: "Que tu marca se recuerde jugando",
    description:
      "Juegos con la identidad de tu marca para promociones y para conseguir contactos de clientes, o para capacitar a tu equipo de una forma más entretenida. Primero entendemos qué querés lograr y a quién querés llegar; después armamos el juego.",
    price: "A consultar. Contanos tu idea y te pasamos una propuesta.",
    showPriceLabel: false,
    button: "Quiero un juego a medida",
    message: "Hola, me interesa un juego a medida.",
  },
];

export const sanRafaelOffer = {
  title: "¿Tenés un comercio en San Rafael?",
  before:
    "En San Rafael 360, nuestro portal de comercios, tu negocio puede tener una ficha gratis con datos, ubicación, horarios, contacto y reseñas de Google. Con Premium (",
  price: "$50.000 por trimestre",
  after:
    ") tu ficha aparece destacada, con reels y un anuncio en Meta, y entra al catálogo de productos de Meta del portal.",
  button: "Conocé San Rafael 360",
};

export const combos = [
  {
    name: "Presencia con IA + Asistente IA",
    detail:
      "$150.000 por mes en lugar de $170.000, con el alta del asistente a $100.000 ($75.000 si sos cliente Premium).",
  },
  {
    name: "Premium de San Rafael 360 + Presencia Lite",
    detail:
      "$50.000 por trimestre + $35.000 por mes, con el alta de Lite bonificada.",
  },
] as const;

export const conditions =
  "Condiciones: Sin permanencia. Tus cuentas de Google, Meta y WhatsApp quedan siempre a tu nombre. Los precios quedan fijos los primeros 3 meses; después se actualizan cada 3 meses y te avisamos con 30 días de anticipación. La inversión en publicidad y los cargos de Meta por mensajes de WhatsApp se pagan aparte, directo a la plataforma.";

export const interests = [
  "Presencia Lite",
  "Presencia con IA",
  "Asistente IA",
  "Automatización",
  "Contenido para empresas",
  "Juegos a medida",
  "Todavía no sé",
] as const;
