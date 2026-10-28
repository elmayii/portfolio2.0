// Spanish copy (served at the same URLs to Spanish browsers, Batch 11): the same exports and shape as site.ts, translated from its approved English copy
// (DECISIONS 2026-10-27). Links, images and prices come from site.ts; series names stay as they are.
import * as en from './site';

export { socials, packs, checkout, pricing } from './site';

export const site: typeof en.site = {
  ...en.site,
  title: 'Mario Perera — Bienvenido al SaaS-Killing World',
  description:
    'Reconstruyo con IA las apps que pagas y te enseño cómo. Guías gratis y ayuda para equipos.',
};

export const steps: typeof en.steps = [
  {
    title: 'Mira un reel',
    text: 'Cada reel desmonta una app o un servicio de pago y te enseña a construirlo tú.',
  },
  {
    title: 'Comenta la palabra clave',
    text: 'Comenta la palabra que sale en pantalla, como PLAYBOOK. Mi bot te responde por DM.',
  },
  {
    title: 'Recibe la guía por email',
    text: 'Deja tu email en el chat. Los prompts llegan a tu bandeja un minuto después.',
  },
];

export const series: typeof en.series = [
  {
    name: 'SaaS Kill #N',
    formula: 'Deja de pagar [app]. Constrúyela en [tiempo].',
    text: 'Una suscripción por episodio, reconstruida con IA, con lo que de verdad cuesta mantenerla.',
  },
  {
    name: "Don't pay for this",
    formula: '[Servicio] cobra $X por [tarea]. Haz esto en su lugar.',
    text: 'Servicios caros desmontados paso a paso, para que puedas hacer el trabajo tú mismo.',
  },
  {
    name: 'Boring Apps #N',
    formula: 'Esta app aburrida cuesta $X. Una sola vez.',
    text: 'Apps pequeñas que pagas una sola vez. La versión gratis resuelve el problema, y cómo la construí también es gratis.',
  },
  {
    name: 'AI Money Radar',
    formula: 'Dinero para quien construye con IA. Cada lunes.',
    text: 'Hackathons, ayudas y créditos abiertos ahora mismo, comprobados en sus páginas oficiales.',
  },
];

const buildsEs = [
  {
    stack: 'AGENTE · NESTJS · REDIS · OPENAI',
    text: 'Un agente de WhatsApp que guía a los técnicos de campo de VivoFácil en cada orden de trabajo.',
    alt: 'VivoBot guiando a un técnico de campo en una orden de trabajo por WhatsApp',
  },
  {
    stack: 'APP WEB · NEXT.JS · SHADCN',
    text: 'Genera documentos de empresa a partir de plantillas, para que una agencia deje de escribirlos a mano.',
    alt: 'Lista de documentos de DocAI para una agencia de automatizaciones',
  },
  {
    stack: 'ASISTENTE · PYTHON · OPENAI · PLAYWRIGHT',
    text: 'Un asistente de compras que encuentra el precio más bajo para quien compra en España.',
    alt: 'CompraChat comparando precios de productos',
  },
];
export const builds: typeof en.builds = en.builds.map((b, i) => ({ ...b, ...buildsEs[i] }));

export const projects: typeof en.projects = [
  {
    ...en.projects[0],
    text: 'Proyectos de cloud, IA y producto que hacen tu empresa más eficiente.',
    cta: 'Visita Baskion',
  },
  {
    ...en.projects[1],
    text: 'Los agentes de código trabajan por sesiones. CDev convierte esas sesiones en desarrollo continuo.',
    cta: 'Míralo en GitHub',
  },
  {
    ...en.projects[2],
    text: 'Encuentra habitación por compatibilidad, publica gratis o delega la gestión.',
    cta: 'Visita Compiss',
  },
];

export const doors: typeof en.doors = [
  {
    ...en.doors[0],
    kicker: 'TU NEGOCIO VENDE, PERO HA TOCADO TECHO',
    title: 'Growth Partner con Baskion',
    text: 'Automatizamos lo que ya haces para que atiendas a más clientes con el mismo equipo. Solo cobramos por resultados.',
    cta: 'Solicita ser partner',
  },
  {
    ...en.doors[1],
    kicker: 'TU EQUIPO PAGA LICENCIAS QUE PODRÍA CONSTRUIR',
    title: 'Formación de equipos con el método CDEV',
    text: 'Enseño a tu equipo a construir con IA: entender el servicio, darle el contexto a la IA, centralizar los datos. Así dejáis de comprar lo que podéis construir.',
    cta: 'Reserva una sesión de equipo',
  },
];

export const ui: typeof en.ui = {
  dateLocale: 'es-ES',
  header: {
    home: 'Mario Perera, inicio',
    nav: 'Principal',
    read: 'Leer',
    builds: 'Proyectos',
    vault: 'Vault',
    work: 'Trabaja conmigo',
    subscribe: 'Suscríbete',
    switch: 'EN',
    switchName: 'English',
  },
  footer: { nav: 'Redes sociales' },
  vault: {
    eyebrow: 'El Vault · para miembros',
    title: 'Mis sistemas de IA, montados por tu IA.',
    text: 'Las skills y los packs de mis vídeos, conectados a tu IA. Cuéntale a qué se dedica tu negocio y los monta contigo.',
    cta: 'Únete al Vault',
    href: '/vault/join',
  },
  offer: {
    eyebrow: 'El Vault · para miembros',
    title: 'Los posts te enseñan cómo. El Vault te da el resultado.',
    text: 'La newsletter sigue siendo gratis: cada post explica cómo lo construyo. El Vault te da lo que construí, listo y conectado a tu IA.',
    soon: 'Abre pronto: si te unes hoy entras en la lista de espera y te escribo el día que abra.',
    benefits: [
      'Llévate la pieza terminada, no el tutorial.',
      'Tu IA la monta contigo, para tu negocio.',
      'Las piezas nuevas llegan a la vez que los posts.',
    ],
    insideEyebrow: 'Qué hay dentro',
    insideTitle: 'Todo lo que hay detrás de los posts.',
    inside: [
      { title: 'Skills y packs', text: 'Las skills y los packs que construyo en los vídeos, listos para usar.' },
      { title: 'El conector', text: 'Conecta el Vault a tu IA (Claude o ChatGPT) y podrá usar cada pieza.' },
      { title: 'Las guías completas', text: 'Detrás de cada post, la guía completa: un PDF con todos los prompts.' },
    ],
    plansEyebrow: 'Membresía',
    plansTitle: 'Un precio. Todo dentro.',
    monthly: 'Mensual',
    yearly: 'Anual',
    perMonth: '/mes',
    perYear: '/año',
    yearlyNote: 'al mes, pago anual',
    individuals: 'Para particulares. Cancela cuando quieras.',
    cta: 'Únete al Vault',
    faqTitle: 'Preguntas',
    faq: [
      {
        q: '¿Qué recibo?',
        a: 'Los resultados detrás de los posts: las skills y los packs de los vídeos, el conector a tu IA y la guía completa con PDF y prompts de cada post.',
      },
      { q: '¿Siguen llegando los posts gratis?', a: 'Sí. La newsletter sigue siendo gratis y sigue explicando cómo construyo todo.' },
      { q: '¿Puedo cancelar?', a: 'Cuando quieras, mensual o anual. Mantienes el acceso hasta el final del periodo que pagaste.' },
    ],
    noThanks: 'No, gracias, me quedo con lo gratis',
  },
  join: {
    title: 'El Vault · Mario Perera',
    description: 'Los servicios que construyo en mis posts, listos y conectados a tu IA. 10 €/mes o 96 €/año.',
    eyebrow: 'El Vault',
    h1: 'Los servicios que construyo en mis posts. Listos y conectados a tu IA.',
    lede: 'Cada post enseña cómo sustituyo una app de pago con IA. En el Vault tienes la pieza terminada, y tu IA la monta contigo.',
    cta: 'Únete a la lista de espera',
    howEyebrow: 'Cómo funciona',
    howTitle: 'Tres pasos.',
    steps: [
      { title: 'Conecta', text: 'Conecta el Vault a tu IA: Claude o ChatGPT.' },
      { title: 'Elige una pieza', text: 'Escoge una skill, un pack o una guía de los posts.' },
      { title: 'Tu IA la monta', text: 'Cuéntale a qué se dedica tu negocio. Instala la pieza contigo.' },
    ],
    joinTitle: 'Únete al Vault.',
    joinText: 'El Vault aún no está abierto. Déjame tu email y te escribo el día que abra.',
    faqOpen: { q: '¿Cuándo abre?', a: 'Pronto. Únete a la lista de espera y te escribo el día que abra.' },
    form: {
      label: 'Tu email',
      placeholder: 'Tu email',
      button: 'Únete a la lista',
      consent: 'Acepto recibir correos de Mario Perera sobre el Vault. Puedes darte de baja cuando quieras.',
      email: 'Escribe un email válido.',
      noConsent: 'Marca la casilla para que pueda escribirte.',
      wait: 'Un momento: la verificación aún está cargando. Inténtalo de nuevo.',
      invalid: 'Ese email no parece correcto. Revísalo e inténtalo de nuevo.',
      forbidden: 'No se pudo verificar que eres humano. Inténtalo de nuevo.',
      limited: 'Demasiados intentos. Espera un minuto y vuelve a probar.',
      failed: 'Algo ha fallado. Inténtalo de nuevo en un minuto.',
      sent: 'Ya estás en la lista. Te he enviado un correo de confirmación.',
      already: 'Ya estabas en la lista. Te escribiré cuando abra el Vault.',
    },
  },
  latest: {
    eyebrow: 'De la newsletter',
    title: 'Lo último.',
    contents: 'Contenido',
    new: 'Nuevo',
    read: 'Leer →',
  },
  projects: { eyebrow: 'Proyectos', title: 'Proyectos en los que trabajo ahora.', shot: 'Captura de' },
  talk: {
    eyebrow: 'Escríbeme',
    title: 'Hablemos.',
    text: 'Baskion y sus líneas de negocio, un harness para que tu equipo de desarrollo trabaje junto con un mismo método (CDev), o cualquier otra cosa sobre lo que hago.',
    emailLabel: '¿Prefieres escribir un email?',
    email: 'hello@srperera.com',
    name: 'Nombre',
    yourEmail: 'Email',
    topic: '¿De qué se trata?',
    topics: { baskion: 'Baskion y sus líneas de negocio', harness: 'Un harness para tu equipo de desarrollo (CDev)', other: 'Otra cosa' },
    message: 'Cuéntame un poco más',
    button: 'Enviar',
    errors: {
      name: 'Dime tu nombre.',
      email: 'Escribe un email válido.',
      topic: 'Elige de qué se trata.',
      message: 'Escribe un mensaje.',
      wait: 'Un momento: la verificación aún está cargando. Inténtalo de nuevo.',
      invalid: 'Algo del formulario no parece correcto. Revísalo e inténtalo de nuevo.',
      forbidden: 'No se pudo verificar que eres humano. Inténtalo de nuevo.',
      limited: 'Demasiados intentos. Espera un minuto y vuelve a probar.',
      failed: 'No se ha podido enviar. Inténtalo en un minuto o escribe a hello@srperera.com.',
    },
    sent: 'Enviado. Te responderé desde hello@srperera.com.',
  },
  hero: {
    kicker: 'Newsletter gratis · proyectos cada semana',
    welcome: 'Bienvenido al',
    lede: 'Reconstruyo con IA las apps que pagas cada mes y te enseño exactamente cómo. Lo que funcionó y lo que no. Gratis.',
    readers: 'lectores · gratis, sin spam',
    photoAlt: 'Mario Perera presentando delante de una pantalla',
  },
  guides: { title: 'Cómo funcionan las guías gratis', step: 'PASO' },
  series: {
    eyebrow: 'Las series',
    title: 'Cuatro series. Un enemigo: la factura mensual.',
    receipt: 'Ejemplo de una factura mensual de software recortada',
    bill: 'TU FACTURA DE SOFTWARE',
    perMonth: '/ MES',
    instead: '→ mi propio bot de DMs',
    total: 'AHORA PAGAS',
    caption: 'ManyChat Pro, plan mensual, sep 2026.',
    latest: 'Lo último',
    read: 'Leer →',
  },
  builds: {
    eyebrow: 'Pruebas',
    title: 'Cosas que he construido',
    github: 'Mira mi GitHub →',
    also: 'Y también: la app Holnix para Shopify, mi tesis de AutoML, CDEV (desarrollo agéntico, en abierto) y Compiss.',
  },
  work: { eyebrow: 'Para empresas', title: 'Dos formas de trabajar conmigo' },
  about: {
    title: 'No tengo superpoderes. Crecí con la IA.',
    text: 'Soy ingeniero de software, formado en la CUJAE de La Habana. Tú conoces tu trabajo y tu negocio mejor que yo; yo sé construir con IA. Construyo en público: CDEV, Compiss y Baskion Innovation con mi equipo.',
    markAlt: 'La palabra SaaS tachada, la marca de Mario Perera',
  },
  welcome: {
    title: 'Ya estás dentro · Mario Perera',
    eyebrow: 'Suscripción',
    h1: 'Ya estás dentro.',
    lede: 'Un último paso: confirma tu suscripción en la pestaña de Substack que se acaba de abrir.',
    noTab: '¿No se abrió?',
    subscribe: 'Suscríbete en Substack',
  },
  form: {
    label: 'Tu email',
    placeholder: 'Tu email',
    button: 'Suscríbete',
    consent: 'Acepto recibir correos de Mario Perera. Puedes darte de baja cuando quieras.',
    email: 'Escribe un email válido.',
    noConsent: 'Marca la casilla para que pueda escribirte.',
    wait: 'Un momento: la verificación aún está cargando. Inténtalo de nuevo.',
    invalid: 'Ese email no parece correcto. Revísalo e inténtalo de nuevo.',
    forbidden: 'No se pudo verificar que eres humano. Inténtalo de nuevo.',
    limited: 'Demasiados intentos. Espera un minuto y vuelve a probar.',
    failed: 'Algo ha fallado. Inténtalo de nuevo en un minuto.',
    sent: '',
    already: '',
  },
};
