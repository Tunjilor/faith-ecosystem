// src/lib/i18n/dictionaries/infoPages.ts
// Text for /about, /faq, /contact and /resources.
import { defineDictionary, type Translation } from "../dictionary";

const en = {
  about: {
    heading: "About Faith Companion AI",
    intro: [
      "Faith Companion AI exists to make daily Christian encouragement more accessible, more personal, and easier to return to.",
      "We built this platform for people who want to stay connected to their faith — even in busy, uncertain, or difficult moments.",
    ],
    helpsHeading: "Faith Companion AI helps you:",
    helps: [
      "Discover Scripture that speaks to your situation",
      "Generate meaningful prayers when words are hard to find",
      "Reflect through devotionals tailored to your current season",
      "Learn more of the Bible with a trivia quiz and clear explanations",
    ],
    closing: [
      "Our goal is not to replace church, pastoral care, prayer, wise counsel, or personal Bible study. Instead, we aim to reduce friction and help you begin where you are — whether you need encouragement, clarity, or a place to start.",
      "We keep the experience grounded in Scripture, broadly Christian, and designed to support a wide range of believers in their daily walk.",
      "Faith Companion AI is not just a tool — it is meant to feel like a companion you can return to, day after day.",
    ],
  },
  faq: {
    heading: "Frequently Asked Questions",
    items: [
      {
        q: "What is Faith Companion AI?",
        a: "Faith Companion AI is a Christian website that uses AI to help you find Bible verses, write prayers, and read devotionals based on what you are going through. It also has a Bible trivia quiz, a Prayer Wall, and a tithe calculator.",
      },
      {
        q: "Can I use Faith Companion AI for free?",
        a: "Yes. Verses, prayers, devotionals, the Bible quiz, and the tithe calculator are all free, and you can use them without an account. A free account lets you save what you create to your personal faith journal.",
      },
      {
        q: "Is this a replacement for church or pastoral care?",
        a: "No. Faith Companion AI is not a replacement for church, pastoral care, counseling, or personal Bible study. It is designed to support and encourage your faith, not replace real community or guidance.",
      },
      {
        q: "Is the content denominational?",
        a: "Faith Companion AI is broadly Christian and Scripture-based. It is designed to be useful across a wide range of believers rather than tied to a specific denomination.",
      },
      {
        q: "How do I sign in?",
        a: "Enter your email address and we will send you a link that signs you in with one click. If you are new, this also creates your free account. If you would rather use a password, you can set one on your profile page and sign in with it next time.",
      },
      {
        q: "How do I get the daily devotional by email?",
        a: "Enter your email address in the daily Bible verse form at the bottom of most pages. If you have an account, sign in, open your dashboard, and turn on Daily Email Devotionals. It is free, and every email has an unsubscribe link.",
      },
      {
        q: "How does the Bible quiz work?",
        a: "Choose a category, such as General Bible Knowledge, Women of the Bible, or Jesus’ Parables, and answer 10 multiple-choice questions. At the end you see your score, the correct answers, and explanations to help you learn, and you can share your result with friends.",
      },
      {
        q: "Is my data private and secure?",
        a: "Yes. We take your privacy seriously. Your account information and activity are handled securely and used only to provide and improve the service. We do not sell your personal data.",
      },
    ],
  },
  contact: {
    heading: "Contact",
    intro: "Whether you need support or want to share feedback, we’d love to hear from you.",
    emailLabel: "Support Email",
    emailSubject: "Faith Companion AI Support",
    includeIntro: "For the fastest help, please include:",
    include: [
      "A short description of the issue",
      "The email address tied to your account (if applicable)",
    ],
    formHeading: "Send us a message",
    formIntro: "Prefer a form? Send your question here and we’ll reply by email.",
    topics: [
      {
        title: "Account Support",
        description: "Need help signing in, accessing your account, or managing your saved content?",
      },
      {
        title: "General Feedback",
        description: "Have a suggestion, found a bug, or want to share your experience?",
      },
    ],
    beforeHeading: "Before you email us",
    faqHeading: "Check the FAQ",
    faqBody: "Many common questions about accounts, tools, and saved content are already answered there.",
    faqHint: "Visit FAQ →",
    faqButton: "Visit FAQ",
    closing: "We aim to respond as quickly as possible and appreciate your patience.",
  },
  contactForm: {
    sendFailed: "We couldn't send your message right now.",
    offline: "We couldn't reach the server. Please check your connection and try again.",
    sent: "Thank you — your message has been sent.",
    replyBefore: "We’ll reply to",
    replyAfter: "as soon as we can.",
    another: "Send another message",
    alsoEmail: "You can also email us at",
    name: "Name",
    namePlaceholder: "Your name",
    email: "Email",
    emailPlaceholder: "you@example.com",
    subject: "Subject",
    subjectPlaceholder: "What is this about?",
    message: "Message",
    messagePlaceholder: "How can we help?",
    sending: "Sending…",
    send: "Send Message",
  },
  resources: {
    eyebrow: "Faith Companion AI Resources",
    heading: "Everything you need for your daily walk with God",
    intro:
      "Scripture-grounded tools for verses, prayer, devotionals, Bible study, and community — all in one place. Free to start. No app download required.",
    startButton: "Start with Verse",
    quizButton: "Take the Bible Quiz",
    startEyebrow: "Start here today",
    startHeading: "Verse, Prayer, and Devotional",
    startIntro:
      "The three core tools. Use one or all three — each takes under a minute and is grounded in Scripture.",
    start: [
      {
        label: "Verse",
        tag: "Most used",
        description:
          "Get a Scripture-based verse for any topic — peace, anxiety, hope, healing, strength, grief, or guidance. Includes references and a simple next step.",
        href: "/tools/verse",
        cta: "Get a verse →",
      },
      {
        label: "Prayer",
        tag: "Daily use",
        description:
          "Generate a personal prayer for what you're facing right now. Calm, Scripture-grounded, and suited for any situation or tone.",
        href: "/tools/prayer",
        cta: "Write a prayer →",
      },
      {
        label: "Devotional",
        tag: "Go deeper",
        description:
          "Get a full devotional with Scripture, reflection, prayer, and two action steps. Great for morning routines and group study.",
        href: "/tools/devotional",
        cta: "Read a devotional →",
      },
    ],
    deeperEyebrow: "Go deeper",
    deeperHeading: "Bible Quiz, Verse Finder & Scripture Memory",
    deeperIntro:
      "Build Bible knowledge, explore the text, and develop a habit of Scripture in your daily life.",
    // Bible Search and Scripture Memory are English-only, so Spanish lists other pages.
    deeper: [
      {
        label: "Bible Quiz",
        tag: "Free",
        description:
          "Test your Scripture knowledge across General Bible, the Life of Jesus, Old Testament heroes, Parables, Psalms and Proverbs, Theology, and more. Share your score and challenge friends.",
        href: "/biblequiz",
        cta: "Take the quiz →",
      },
      {
        label: "Bible Search",
        tag: "Search",
        description:
          "Look up any passage by reference, like John 3:16 or Psalm 23, or search by keyword to find verses on peace, hope, love, or strength.",
        href: "/tools/bible-search",
        cta: "Search Scripture →",
      },
      {
        label: "Scripture Memory",
        tag: "Practice",
        description:
          "Build a consistent habit of memorizing key Bible verses. Great for staying grounded in Scripture across the week.",
        href: "/tools/scripture-memory",
        cta: "Start memorizing →",
      },
    ],
    // The Prayer Wall is English-only, so Spanish features the prayer journal here.
    feature: {
      eyebrow: "Community",
      heading: "Pray together",
      body: "The Prayer Wall is live. Share a prayer request, read what others are believing for, and lift one another up — no account needed. For personal support, the Prayer tool can help you put your heart into words.",
      primary: { label: "View Prayer Wall", href: "/community/prayer-wall" },
      secondary: { label: "Generate a Prayer", href: "/tools/prayer" },
    },
    faqHeading: "Frequently asked questions",
    faqs: [
      {
        q: "Are these resources free?",
        a: "Yes. The core tools — Verse, Prayer, and Devotional — are free, and a free account lets you save content to your personal faith journal.",
      },
      {
        q: "Do I need to create an account?",
        a: "No account is required to use any of the tools. Creating a free account lets you save everything to your personal faith journal.",
      },
      {
        q: "Is this denominational?",
        a: "No. These tools are designed to be broadly Christian, Scripture-grounded, and welcoming for believers across a wide range of traditions.",
      },
      {
        q: "What is the best way to start?",
        a: "Most people start with Verse for quick encouragement, Prayer when they need help articulating something, or Devotional for a fuller daily practice. The Bible Quiz is great for learning Scripture in a fun way.",
      },
      {
        q: "Can I use this on my phone?",
        a: "Yes. Faith Companion AI is mobile-first and works on any device — no app download required.",
      },
    ],
    schema: {
      name: "Faith Companion AI Resources",
      description: "Free Christian resources for daily Bible study, prayer, devotionals, and spiritual growth.",
      home: "Home",
      crumb: "Resources",
    },
  },
};

const es: Translation<typeof en> = {
  about: {
    heading: "Acerca de Faith Companion AI",
    intro: [
      "Faith Companion AI existe para que recibir ánimo cristiano cada día sea más fácil, más cercano y más personal.",
      "Creamos este sitio para quienes quieren mantenerse cerca de su fe, incluso en momentos ocupados, inciertos o difíciles.",
    ],
    helpsHeading: "Faith Companion AI te ayuda a:",
    helps: [
      "Encontrar versículos que hablen a tu situación",
      "Crear oraciones cuando te cuesta encontrar las palabras",
      "Reflexionar con devocionales pensados para lo que estás viviendo",
      "Aprender más de la Biblia con una trivia y sus explicaciones",
    ],
    closing: [
      "No buscamos reemplazar a la iglesia, el cuidado pastoral, la oración, el buen consejo ni tu estudio personal de la Biblia. Queremos ayudarte a empezar desde donde estás, ya sea que necesites ánimo, claridad o un primer paso.",
      "Nuestro contenido se basa en las Escrituras y es cristiano en un sentido amplio, para acompañar a creyentes de distintas tradiciones.",
      "Faith Companion AI es más que una herramienta: queremos que sea un compañero al que puedas volver día tras día.",
    ],
  },
  faq: {
    heading: "Preguntas frecuentes",
    items: [
      {
        q: "¿Qué es Faith Companion AI?",
        a: "Es un sitio cristiano que usa inteligencia artificial para ayudarte a encontrar versículos, crear oraciones y leer devocionales según lo que estás viviendo. También tiene una trivia bíblica y una calculadora de diezmo.",
      },
      {
        q: "¿Es gratis?",
        a: "Sí. Los versículos, las oraciones, los devocionales, la trivia bíblica, la calculadora de diezmo y tu diario de fe son gratis para todos.",
      },
      {
        q: "¿Reemplaza a la iglesia o al cuidado pastoral?",
        a: "No. Faith Companion AI no reemplaza a la iglesia, el cuidado pastoral, la consejería ni tu estudio personal de la Biblia. Está pensado para apoyar tu fe, no para ocupar el lugar de una comunidad real.",
      },
      {
        q: "¿El contenido es de alguna denominación?",
        a: "No. Es cristiano en un sentido amplio y se basa en las Escrituras, para que sea útil a creyentes de distintas tradiciones.",
      },
      {
        q: "¿Qué traducción de la Biblia usan en español?",
        a: "Usamos la Reina-Valera 1909, que es de dominio público, con la ortografía actualizada. Por eso algunas palabras pueden sonar antiguas.",
      },
      {
        q: "¿Cómo inicio sesión?",
        a: "Escribe tu correo y te enviaremos un enlace para entrar con un clic. Si prefieres, después puedes crear una contraseña en tu perfil.",
      },
      {
        q: "¿Cómo recibo el devocional diario por correo?",
        a: "Escribe tu correo en el formulario del versículo diario, que está al final de la mayoría de las páginas. Si tienes una cuenta, inicia sesión, abre tu panel y activa el devocional diario por correo. Es gratis, y cada correo incluye un enlace para cancelar.",
      },
      {
        q: "¿Cómo funciona la trivia bíblica?",
        a: "Eliges una categoría y respondes 10 preguntas. Al terminar ves tu puntaje, las respuestas correctas y una explicación de cada una, y puedes compartir tu resultado.",
      },
      {
        q: "¿Mis datos son privados y están seguros?",
        a: "Sí. Nos tomamos en serio tu privacidad. Tu cuenta y tu actividad se manejan de forma segura y solo se usan para ofrecer y mejorar el servicio. No vendemos tus datos personales.",
      },
    ],
  },
  contact: {
    heading: "Contacto",
    intro: "Si necesitas ayuda o quieres contarnos tu opinión, nos encantará leerte.",
    emailLabel: "Correo de ayuda",
    emailSubject: "Ayuda con Faith Companion AI",
    includeIntro: "Para ayudarte más rápido, incluye:",
    include: [
      "Una breve descripción del problema",
      "El correo de tu cuenta, si tienes una",
    ],
    formHeading: "Envíanos un mensaje",
    formIntro: "¿Prefieres un formulario? Escribe tu pregunta aquí y te responderemos por correo.",
    topics: [
      {
        title: "Ayuda con tu cuenta",
        description: "¿Tienes problemas para iniciar sesión, entrar a tu cuenta o ver lo que guardaste?",
      },
      {
        title: "Comentarios",
        description: "¿Tienes una sugerencia, encontraste un error o quieres contarnos tu experiencia?",
      },
    ],
    beforeHeading: "Antes de escribirnos",
    faqHeading: "Revisa las preguntas frecuentes",
    faqBody: "Ahí respondemos las dudas más comunes sobre las cuentas, las herramientas y lo que guardas.",
    faqHint: "Ver preguntas frecuentes →",
    faqButton: "Ver preguntas frecuentes",
    closing: "Respondemos lo antes posible. Gracias por tu paciencia.",
  },
  contactForm: {
    sendFailed: "No pudimos enviar tu mensaje en este momento.",
    offline: "No pudimos conectarnos. Revisa tu conexión e inténtalo de nuevo.",
    sent: "Gracias, recibimos tu mensaje.",
    replyBefore: "Te responderemos a",
    replyAfter: "lo antes posible.",
    another: "Enviar otro mensaje",
    alsoEmail: "También puedes escribirnos a",
    name: "Nombre",
    namePlaceholder: "Tu nombre",
    email: "Correo electrónico",
    emailPlaceholder: "tu@ejemplo.com",
    subject: "Asunto",
    subjectPlaceholder: "¿Sobre qué nos escribes?",
    message: "Mensaje",
    messagePlaceholder: "¿Cómo podemos ayudarte?",
    sending: "Enviando…",
    send: "Enviar mensaje",
  },
  resources: {
    eyebrow: "Recursos de Faith Companion AI",
    heading: "Todo lo que necesitas para caminar con Dios cada día",
    intro:
      "Herramientas basadas en las Escrituras para encontrar versículos, orar, leer devocionales y aprender más de la Biblia, en un solo lugar. Gratis y sin descargar nada.",
    startButton: "Buscar un versículo",
    quizButton: "Jugar la trivia bíblica",
    startEyebrow: "Empieza hoy",
    startHeading: "Versículo, oración y devocional",
    startIntro: "Son nuestras tres herramientas principales. Usa una o las tres, según lo que necesites hoy.",
    start: [
      {
        label: "Versículo",
        tag: "La más usada",
        description:
          "Encuentra un versículo para lo que estás viviendo: paz, ansiedad, esperanza, sanidad, fuerza, duelo o dirección. Incluye la cita y un paso sencillo para ponerlo en práctica.",
        href: "/tools/verse",
        cta: "Buscar un versículo →",
      },
      {
        label: "Oración",
        tag: "Para cada día",
        description:
          "Crea una oración personal para lo que enfrentas ahora, basada en las Escrituras y con el tono que prefieras.",
        href: "/tools/prayer",
        cta: "Crear una oración →",
      },
      {
        label: "Devocional",
        tag: "Para profundizar",
        description:
          "Recibe un devocional con un pasaje, una reflexión, una oración y pasos para ponerlo en práctica. Ideal para la mañana o para un grupo.",
        href: "/tools/devotional",
        cta: "Leer un devocional →",
      },
    ],
    deeperEyebrow: "Sigue aprendiendo",
    deeperHeading: "Trivia bíblica, preguntas y diezmo",
    deeperIntro: "Aprende más de la Biblia y resuelve tus dudas sobre el diezmo.",
    deeper: [
      {
        label: "Trivia bíblica",
        tag: "Gratis",
        description:
          "Pon a prueba lo que sabes en varias categorías, entre ellas la vida de Jesús, héroes del Antiguo Testamento, parábolas, Salmos y Proverbios. Comparte tu puntaje y reta a tus amigos.",
        href: "/biblequiz",
        cta: "Jugar la trivia →",
      },
      {
        label: "60 preguntas bíblicas",
        tag: "Para grupos",
        description:
          "Preguntas con respuestas y citas, de fáciles a difíciles, para jóvenes, familias y escuela dominical.",
        href: "/blog/bible-quiz-questions-and-answers",
        cta: "Ver las preguntas →",
      },
      {
        label: "Calculadora de diezmo",
        tag: "Diezmo",
        description:
          "Calcula tu diezmo en la moneda de tu país, por semana, quincena o mes, sobre ingresos brutos o netos.",
        href: "/tools/tithe",
        cta: "Calcular mi diezmo →",
      },
    ],
    feature: {
      eyebrow: "Tu diario",
      heading: "Guarda tus oraciones y mira cómo Dios responde",
      body: "Con una cuenta gratis puedes guardar versículos, oraciones y devocionales, marcar las oraciones respondidas y llevar tu racha diaria.",
      primary: { label: "Ir a mi panel", href: "/dashboard" },
      secondary: { label: "Crear una oración", href: "/tools/prayer" },
    },
    faqHeading: "Preguntas frecuentes",
    faqs: [
      {
        q: "¿Estos recursos son gratis?",
        a: "Sí. Todas las herramientas son gratis, y con una cuenta gratuita puedes guardar tu contenido en tu diario de fe.",
      },
      {
        q: "¿Necesito crear una cuenta?",
        a: "No necesitas una cuenta para usar las herramientas. Solo hace falta si quieres guardar versículos, oraciones y devocionales.",
      },
      {
        q: "¿Son de alguna denominación?",
        a: "No. Están basados en las Escrituras y pensados para creyentes de distintas tradiciones cristianas.",
      },
      {
        q: "¿Por dónde empiezo?",
        a: "Si buscas ánimo rápido, empieza por un versículo. Si te cuesta encontrar las palabras, crea una oración. Si quieres dedicar más tiempo, lee un devocional. Y si te gusta aprender jugando, prueba la trivia bíblica.",
      },
      {
        q: "¿Puedo usarlos en mi teléfono?",
        a: "Sí. Funcionan en cualquier dispositivo y no tienes que descargar nada.",
      },
    ],
    schema: {
      name: "Recursos de Faith Companion AI",
      description: "Recursos cristianos gratis para estudiar la Biblia, orar y crecer en la fe cada día.",
      home: "Inicio",
      crumb: "Recursos",
    },
  },
};

export const infoPages = defineDictionary(en, es);

/** The contact API answers in English; Spanish shows its own text instead. */
export const CONTACT_FIELD_ERRORS_ES = {
  name: "Escribe tu nombre.",
  email: "Escribe un correo electrónico válido.",
  subject: "Escribe un asunto de al menos 3 caracteres.",
  message: "Escribe un mensaje de 10 a 5000 caracteres.",
} as const;

export function contactErrorEs(status: number, hasFieldErrors: boolean) {
  if (hasFieldErrors) return "Revisa los campos marcados.";
  if (status === 429) return "Se enviaron demasiados mensajes. Inténtalo más tarde.";
  return infoPages.es.contactForm.sendFailed;
}
