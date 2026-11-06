// Spanish copy (served at the same URLs to Spanish browsers, Batch 11): the same exports and shape as site.ts, translated from its approved English copy
// (DECISIONS 2026-10-27). Links, images and prices come from site.ts; series names stay as they are.
import * as en from './site';

export { socials } from './site';

export const site: typeof en.site = {
  ...en.site,
  title: 'Mario Perera — Bienvenido al SaaS-Killing World',
  description:
    'Te enseño a trabajar con la IA y a construir con ella sistemas, servicios y productos. Guías gratis y ayuda para equipos.',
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
    training: 'Formación',
    work: 'Trabaja conmigo',
    subscribe: 'Suscríbete',
    switch: 'EN',
    switchName: 'English',
  },
  footer: { nav: 'Redes sociales', privacy: 'Privacidad' },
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
    lede: 'Te enseño a trabajar con la IA y a construir con ella sistemas, servicios y productos desde el inicio.',
    readers: 'lectores · gratis, sin spam',
    photoAlt: 'Mario Perera presentando delante de una pantalla',
  },
  training: {
    eyebrow: 'La formación de Mario Perera',
    title: 'Descubre tu rol del futuro',
    text: 'Da igual si eres junior o senior: no es un curso de IA, es aprender a utilizarla con una base de conocimiento.',
    cta: 'Ver la formación',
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
    text: 'Soy ingeniero de software y llevo aprendiendo con la IA desde el inicio de mi carrera. Tú conoces tu trabajo y tu negocio mejor que yo; yo sé construir con IA. Construyo en público: CDEV, Compiss y Baskion Innovation con mi equipo.',
    markAlt: 'La palabra SaaS tachada, la marca de Mario Perera',
  },
  privacy: {
    title: 'Privacidad · Mario Perera',
    description: 'Qué recoge srperera.com, para qué, quién lo trata y cómo borrarlo.',
    h1: 'Política de privacidad',
    updated: 'Última actualización: 6 de noviembre de 2026',
    sections: [
      {
        h: 'Quién es el responsable',
        p: ['Mario Manuel Perera Valdés (Mario Perera). Escríbeme a hello@srperera.com para cualquier cosa sobre tus datos.'],
      },
      {
        h: 'Qué recojo y para qué',
        p: [
          'Formularios de suscripción y de guías: tu email, desde dónde llegaste (web, Instagram o TikTok), la guía que pediste y cuándo diste tu consentimiento. Los uso para enviarte lo que pediste y mis correos. Base legal: tu consentimiento.',
          'Formulario «Hablemos»: tu nombre, email, tema y mensaje. Los uso solo para responderte. Base legal: tu solicitud.',
          'Cloudflare Turnstile comprueba que el formulario lo envía una persona y no un bot. La única cookie que pone esta web es «lang», que recuerda tu idioma. Sin publicidad y sin seguimiento.',
        ],
      },
      {
        h: 'Quién los trata',
        p: [
          'Cloudflare aloja la web, guarda los datos y envía los correos. Si te suscribes a la newsletter, Substack gestiona esa suscripción con su propia política de privacidad. Ambos pueden tratar datos fuera de la UE con las cláusulas contractuales tipo de la Comisión Europea. Las tipografías se cargan desde Google Fonts, así que Google recibe tu dirección IP al abrir una página, con su propia política de privacidad. Nunca vendo tus datos.',
        ],
      },
      {
        h: 'Cuánto tiempo',
        p: ['Hasta que te des de baja o me pidas borrarlos. Los mensajes del formulario de contacto, lo que dure la conversación.'],
      },
      {
        h: 'Tus derechos',
        p: [
          'Puedes acceder a tus datos, corregirlos o borrarlos, oponerte a su uso o limitarlo, llevártelos y retirar tu consentimiento cuando quieras: escribe a hello@srperera.com. Si crees que no los trato bien, puedes reclamar ante la Agencia Española de Protección de Datos (aepd.es).',
        ],
      },
    ],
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
    consent: 'Acepto recibir correos de la organización. Puedes darte de baja cuando quieras.',
    privacy: 'Política de privacidad',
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
