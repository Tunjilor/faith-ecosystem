// src/lib/i18n/dictionaries/topics.ts
// Fixed text on /topics and /topics/[topic]. Topic content lives in
// src/app/topics/data.ts (English) and data.es.ts (Spanish).
import { defineDictionary, type Translation } from "../dictionary";

const en = {
  hub: {
    eyebrow: "The Library",
    heading: "Bible Verses & Prayers for Every Season",
    intro:
      "A growing library of Scripture-grounded pages for the moments life actually brings — fear, grief, a hard marriage, a new job, a wandering child, a faith that feels distant. Every page pairs public-domain Bible verses with a written prayer you can pray right now and one small step. Browse by theme below.",
    read: "Read →",
    ctaHeading: "Need a prayer for your exact situation?",
    ctaBody:
      "Tell Faith Companion what you’re going through and get a personal, Scripture-based prayer written for this moment — free, no account required.",
    ctaButton: "Write a prayer",
    schemaName: "Faith Companion AI — Prayer & Bible Verse Library",
    schemaDescription:
      "A library of Scripture-grounded pages — Bible verses, written prayers, and passage guides for life's hardest moments, grouped by theme.",
  },
  topic: {
    home: "Home",
    /** Breadcrumb parent. */
    parent: { label: "Resources", href: "/resources" },
    meaning: "What this passage means",
    verseHint: "Want a verse tailored to your specific situation?",
    verseHintLink: "Generate a personalized verse →",
    reflection: "Reflection",
    prayerNote:
      "Use this prayer as-is, or let it guide your own words. There is no perfect formula — God cares about honesty, not performance.",
    prayerHintLink: "Generate a personal prayer for your exact situation →",
    question: "Sit with this",
    actionStep: "One Small Step",
    faqs: "Frequently Asked Questions",
    related: "Related",
    toolsHeading: "Personalize these resources for your situation",
    toolsText:
      "Faith Companion AI generates verses, prayers, and devotionals tailored to your exact situation — any topic, any tone. Free to try, no account required.",
    getVerse: "Get a Verse",
    getPrayer: "Write a Prayer",
    getDevotional: "Get a Devotional",
  },
};

const es: Translation<typeof en> = {
  hub: {
    eyebrow: "Temas",
    heading: "Versículos y oraciones para cada momento",
    intro:
      "Páginas basadas en la Biblia para lo que la vida trae de verdad: ansiedad, duelo, soledad, enfermedad, problemas en la familia o falta de dinero. Cada una reúne pasajes de la Reina-Valera 1909, una oración que puedes hacer ahora mismo y un paso sencillo. Elige un tema para empezar.",
    read: "Leer →",
    ctaHeading: "¿Necesitas una oración para tu situación?",
    ctaBody:
      "Cuéntanos qué estás viviendo y recibe una oración personal basada en la Biblia. Es gratis y no necesitas una cuenta.",
    ctaButton: "Crear una oración",
    schemaName: "Faith Companion AI: versículos y oraciones por tema",
    schemaDescription:
      "Versículos de la Biblia, oraciones escritas y salmos explicados para momentos difíciles, organizados por tema.",
  },
  topic: {
    home: "Inicio",
    parent: { label: "Temas", href: "/topics" },
    meaning: "Qué significa este pasaje",
    verseHint: "¿Quieres un versículo para tu situación?",
    verseHintLink: "Buscar un versículo →",
    reflection: "Reflexión",
    prayerNote:
      "Puedes usar esta oración tal como está o hacerla con tus propias palabras. No hay una fórmula perfecta: a Dios le importa tu sinceridad.",
    prayerHintLink: "Crear una oración para tu situación →",
    question: "Para pensar",
    actionStep: "Un paso sencillo",
    faqs: "Preguntas frecuentes",
    related: "Temas relacionados",
    toolsHeading: "Recursos para tu situación",
    toolsText:
      "Cuéntanos qué estás viviendo y recibe un versículo, una oración o un devocional para ese momento. Es gratis y no necesitas una cuenta.",
    getVerse: "Buscar un versículo",
    getPrayer: "Crear una oración",
    getDevotional: "Crear un devocional",
  },
};

export const topics = defineDictionary(en, es);
