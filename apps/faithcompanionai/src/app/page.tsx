// src/app/page.tsx
import type { Metadata } from "next";
import Link from "next/link";
import { localizedHref } from "@/lib/i18n/links";
import { headers } from "next/headers";
import { hreflangAlternates } from "@/lib/i18n/config";
import HomeCtaLayer from "@/components/home/HomeCtaLayer";
import GuestEmailCapture from "@/components/GuestEmailCapture";
import JsonLd from "@/components/seo/JsonLd";

const BASE_URL = "https://faithcompanionai.com";

const localizedMeta = {
  en: {
    title: "Faith Companion AI – Scripture, Prayer & Daily Devotionals",
    description:
      "Faith Companion AI delivers personalized scripture, prayers, and devotionals based on what you are going through. Free to try. No account required.",
  },
  es: {
    title: "Faith Companion AI – Versículos, Oraciones y Devocionales Diarios",
    description:
      "Faith Companion AI te ofrece versículos, oraciones y devocionales personalizados según lo que estás viviendo. Gratis, sin necesidad de cuenta.",
  },
} as const;

export async function generateMetadata(): Promise<Metadata> {
  const locale = (await headers()).get("x-locale") === "es" ? "es" : "en";
  const { title, description } = localizedMeta[locale];
  const path = locale === "es" ? "/es" : "/";

  return {
    title: { absolute: title },
    description,
    alternates: {
      canonical: `${BASE_URL}${path}`,
      languages: hreflangAlternates("/", BASE_URL),
    },
    openGraph: {
      title,
      description,
      url: `${BASE_URL}${path}`,
      siteName: "Faith Companion AI",
      type: "website",
      images: [
        {
          url: "/brand/og-quiz.png",
          width: 1200,
          height: 630,
          alt: "Faith Companion AI",
        },
      ],
    },
    twitter: {
      card: "summary_large_image",
      title,
      description,
      images: ["/brand/og-quiz.png"],
    },
  };
}

type FeatureCard = { title: string; description: string; href: string; tag: string; openLabel: string };
type Reason = { title: string; description: string };
type Testimonial = { quote: string; name: string; detail: string };
type FaqItem = { q: string; a: string };
type DailyGuidance = { title: string; reflection: string; scripture: string; action: string };
type Step = { step: string; title: string; description: string };

type HomeContent = {
  badge: string;
  h1: string;
  subhead: string;
  bullets: string[];
  featureCards: FeatureCard[];
  dailyGuidanceEyebrow: string;
  dailyGuidanceCta: string;
  dailyGuidanceCaption: string;
  actionStepLabel: string;
  dailyGuidance: DailyGuidance[];
  overwhelmedHeading: string;
  overwhelmedBody: string;
  tryPrayer: string;
  tryDevotional: string;
  reasons: Reason[];
  journeyEyebrow: string;
  journeyHeading: string;
  journeyBody: string;
  journeyButton: string;
  journalEyebrow: string;
  journalHeading: string;
  journalBody: string;
  journalButton: string;
  adaptiveHeading: string;
  adaptiveBody: string;
  faqHeading: string;
  faqItems: FaqItem[];
  howItWorksEyebrow: string;
  howItWorksHeading: string;
  steps: Step[];
  previewEyebrow: string;
  previewHeading: string;
  previewVerse: { tag: string; topic: string; quote: string; source: string; note: string };
  previewPrayer: { tag: string; situation: string; quote: string; footer: string };
  previewDevotional: { tag: string; topic: string; title: string; body: string; footer: string };
  testimonialsEyebrow: string;
  testimonialsHeading: string;
  testimonials: Testimonial[];
  finalHeading: string;
  finalBody: string;
  finalButton: string;
  websiteDescription: string;
  softwareDescription: string;
};

const HOME: Record<"en" | "es", HomeContent> = {
  en: {
    badge: "Daily verses • prayers • devotionals • Bible quiz",
    h1: "Stop Searching for the Right Verse. Let It Find You.",
    subhead:
      "Faith Companion uses AI to understand what you are going through — and delivers the exact scripture, prayer, and guidance you need in that moment.",
    bullets: ["Free to try", "Personalized to your situation", "Scripture-grounded, not generic"],
    featureCards: [
      {
        title: "Verse",
        description:
          "Personalized scripture delivered for exactly what you are going through — not a random verse, but the right one.",
        href: "/tools/verse",
        tag: "Personalized scripture",
        openLabel: "Open verse →",
      },
      {
        title: "Prayer",
        description:
          "AI prayers that speak to your situation. Type what is on your heart and receive a prayer that feels like it was written for you.",
        href: "/tools/prayer",
        tag: "AI prayers",
        openLabel: "Open prayer →",
      },
      {
        title: "Devotional",
        description:
          "Deeper guidance, reflection, and faith insights tailored to your moment — not a generic daily reading.",
        href: "/tools/devotional",
        tag: "Guidance + insights",
        openLabel: "Open devotional →",
      },
    ],
    dailyGuidanceEyebrow: "Today's Guidance",
    dailyGuidanceCta: "Get today's personalized guidance",
    dailyGuidanceCaption: "Come back daily for new guidance",
    actionStepLabel: "Today's Action Step",
    dailyGuidance: [
      {
        title: "Rest in His Presence",
        reflection:
          "In a world that never slows down, God calls you to something radical — stillness. Today, before the noise of the day takes over, pause and remember that your worth is not measured by your productivity.",
        scripture: "\"Be still, and know that I am God.\" — Psalm 46:10",
        action:
          "Take 5 minutes this morning in silence before checking your phone. Ask God what He wants to say to you today.",
      },
      {
        title: "Strength for What Lies Ahead",
        reflection:
          "You do not need to carry the weight of tomorrow. God's strength is made perfect in your weakness — and today is a new opportunity to lean into that truth rather than rely on your own reserves.",
        scripture: "\"I can do all this through him who gives me strength.\" — Philippians 4:13",
        action:
          "Write down one thing you are anxious about and hand it to God in prayer before you face it today.",
      },
      {
        title: "You Are Not Forgotten",
        reflection:
          "Seasons of silence can feel like absence. But God's quiet is not abandonment — it is often preparation. Whatever you are walking through right now, you are seen, known, and held.",
        scripture:
          "\"For I know the plans I have for you, declares the Lord — plans to prosper you and not to harm you.\" — Jeremiah 29:11",
        action:
          "Reflect on one moment in the past year where God came through unexpectedly. Let it build your faith for today.",
      },
      {
        title: "Walk in Forgiveness",
        reflection:
          "Carrying unforgiveness is like holding a weight that only injures the one holding it. Today, choose the freedom that comes from releasing what you cannot change — not because it was right, but because you are free.",
        scripture:
          "\"Bear with each other and forgive one another... Forgive as the Lord forgave you.\" — Colossians 3:13",
        action: "Name one person you need to release today. Pray for them — not for their sake alone, but for yours.",
      },
      {
        title: "Faith Over Fear",
        reflection:
          "Fear is loud. Faith is quiet but stronger. When uncertainty rises, you have a choice in the small moments — to trust what you cannot see, or to be undone by what you cannot control. Choose trust.",
        scripture:
          "\"For God has not given us a spirit of fear, but of power, love, and a sound mind.\" — 2 Timothy 1:7",
        action: "Identify the fear that feels loudest today. Read this verse aloud and pray specifically against it.",
      },
      {
        title: "Gratitude as a Practice",
        reflection:
          "Gratitude is not a feeling that appears when life is easy — it is a discipline that transforms how we see everything. Even in hard seasons, there are anchors of goodness if we are willing to look for them.",
        scripture:
          "\"Give thanks in all circumstances; for this is God's will for you in Christ Jesus.\" — 1 Thessalonians 5:18",
        action:
          "Before going to sleep tonight, name three specific things — however small — that you are grateful for today.",
      },
      {
        title: "Known and Loved",
        reflection:
          "You do not need to earn your place with God. You are not accepted because of your performance — you are beloved because of His grace. Let that truth reshape how you begin this day.",
        scripture:
          "\"But God demonstrates his own love for us in this: While we were still sinners, Christ died for us.\" — Romans 5:8",
        action:
          "Speak this out loud today: \"I am loved — not because of what I do, but because of who God is.\" Let it settle in.",
      },
    ],
    overwhelmedHeading: "Feeling overwhelmed, lost, or disconnected?",
    overwhelmedBody:
      "Most apps give you the same verses everyone else gets. Faith Companion AI understands your situation and gives you exactly what you need — the right scripture, a personal prayer, and real guidance for where you are right now.",
    tryPrayer: "Try Prayer",
    tryDevotional: "Try Devotional",
    reasons: [
      {
        title: "Find peace in anxiety",
        description:
          "When worry feels overwhelming, receive the exact scripture and prayer that speaks directly to what you are carrying right now.",
      },
      {
        title: "Hear God's word for your situation",
        description:
          "Most apps give the same verses. This one learns your situation and delivers exactly what you need in that moment.",
      },
      {
        title: "Stay consistent in faith",
        description:
          "Move from one-time inspiration to a repeatable rhythm of prayer, reflection, and growth that fits your life.",
      },
    ],
    journeyEyebrow: "Discover Your Faith Journey",
    journeyHeading: "Discover What Your Faith Journey Needs Right Now",
    journeyBody:
      "Take a quick quiz to uncover where you are spiritually and get a personalized starting point for your faith journey. Takes less than 2 minutes.",
    journeyButton: "Take the Quiz Now",
    journalEyebrow: "Faith Journal",
    journalHeading: "Keep your journey in one place",
    journalBody:
      "For people who want more than occasional inspiration. Save meaningful verses, prayers, and devotionals in your personal faith journal and revisit them any time.",
    journalButton: "Open Your Journal",
    adaptiveHeading: "An adaptive faith experience that learns what you need",
    adaptiveBody:
      "Most devotional apps give the same content to everyone. Faith Companion AI is different — it understands your situation and delivers a personalized scripture, prayer, and guidance tailored to exactly where you are in your walk with God.",
    faqHeading: "Frequently asked questions",
    faqItems: [
      {
        q: "What is Faith Companion AI?",
        a: "Faith Companion AI is a Christian-focused app experience that helps you generate Scripture-based verses, prayers, devotionals, and Bible quiz results for daily encouragement and growth.",
      },
      {
        q: "Is this denominational?",
        a: "It is designed to be broadly Christian, Scripture-grounded, and helpful across a wide range of believers.",
      },
      {
        q: "Can I use it for free?",
        a: "Yes. Every tool is free to use, and a free account lets you save your journey in a personal faith journal.",
      },
      {
        q: "What should I start with first?",
        a: "Most people start with Verse for encouragement, Prayer for a current burden, or Devotional for deeper reflection.",
      },
    ],
    howItWorksEyebrow: "How it works",
    howItWorksHeading: "Three steps to personalized spiritual support",
    steps: [
      {
        step: "1",
        title: "Tell us what you are going through",
        description:
          "Share your situation — anxiety, grief, confusion, gratitude, a specific burden. No judgment, just honesty.",
      },
      {
        step: "2",
        title: "AI understands your situation",
        description:
          "Faith Companion reads the context of what you share and finds the scripture, prayer, and guidance most relevant to you.",
      },
      {
        step: "3",
        title: "Get personalized scripture and guidance",
        description:
          "Receive a verse, prayer, or devotional that speaks directly to your moment — not a generic response, but one made for you.",
      },
    ],
    previewEyebrow: "See it in action",
    previewHeading: "Scripture and guidance, personalized to you",
    previewVerse: {
      tag: "Verse",
      topic: "Topic: Anxiety and peace",
      quote:
        "Do not be anxious about anything, but in every situation, by prayer and petition, with thanksgiving, present your requests to God.",
      source: "Philippians 4:6",
      note:
        "Whatever is weighing on you today, God invites you to bring it to Him -- not after you have it figured out, but right now, as you are.",
    },
    previewPrayer: {
      tag: "Prayer",
      situation: "Situation: Feeling lost and unsure",
      quote:
        "Father, I come to You in a moment of uncertainty. I do not know which direction to take, but I trust that You do. Guide my steps, calm my mind, and remind me that I am not walking this road alone...",
      footer: "Generated for your situation",
    },
    previewDevotional: {
      tag: "Devotional",
      topic: "Topic: Trusting God in hard seasons",
      title: "When the Path Is Hidden",
      body:
        "Proverbs 3:5-6 calls us to trust in the Lord with all our heart and lean not on our own understanding. In the hardest seasons, this is less a comfort and more a choice -- a daily decision to release what we cannot control...",
      footer: "+ Reflection • Prayer • Action steps",
    },
    testimonialsEyebrow: "What people are saying",
    testimonialsHeading: "Real stories from daily users",
    testimonials: [
      {
        quote:
          "This helped me stay consistent in my faith when I was struggling. I open it every morning before anything else.",
        name: "Sarah M.",
        detail: "Daily devotional user",
      },
      {
        quote:
          "It feels like the verses speak directly to my situation. I typed what I was going through and it gave me exactly what I needed to hear.",
        name: "Rachel L.",
        detail: "Prayer tool user",
      },
      {
        quote:
          "I have tried a lot of Bible apps. This is the first one that actually feels personal. The prayers do not sound templated -- they sound like they were written for me.",
        name: "Marcus W.",
        detail: "Verse and prayer user",
      },
      {
        quote:
          "As a pastor I recommend this to my congregation for personal devotional time. Solid, Scripture-grounded, never shallow.",
        name: "Pastor David K.",
        detail: "Community pastor",
      },
      {
        quote:
          "The Bible Quiz is addictive in the best way. I have learned more Scripture in six weeks than in years of occasional church attendance.",
        name: "James T.",
        detail: "Bible Quiz player",
      },
    ],
    finalHeading: "Start Your Faith Journey Today",
    finalBody:
      "Tell us what you are going through and receive the exact scripture, prayer, and guidance you need right now.",
    finalButton: "Start Your Faith Journey",
    websiteDescription:
      "Scripture-based verses, prayers, devotionals, and Bible quizzes for daily encouragement and growth.",
    softwareDescription: "A Christian-focused web app for verses, prayers, devotionals, and Bible quizzes.",
  },
  es: {
    badge: "Versículos diarios • oraciones • devocionales • quiz bíblico",
    h1: "Deja de Buscar el Versículo Correcto. Deja que Él Te Encuentre.",
    subhead:
      "Faith Companion usa IA para entender lo que estás viviendo — y te entrega exactamente la Escritura, la oración y la guía que necesitas en ese momento.",
    bullets: ["Gratis para probar", "Personalizado a tu situación", "Basado en la Escritura, no genérico"],
    featureCards: [
      {
        title: "Versículo",
        description:
          "Escritura personalizada entregada exactamente para lo que estás viviendo — no un versículo al azar, sino el correcto.",
        href: "/tools/verse",
        tag: "Escritura personalizada",
        openLabel: "Abrir versículo →",
      },
      {
        title: "Oración",
        description:
          "Oraciones con IA que hablan a tu situación. Escribe lo que llevas en el corazón y recibe una oración que parece escrita para ti.",
        href: "/tools/prayer",
        tag: "Oraciones con IA",
        openLabel: "Abrir oración →",
      },
      {
        title: "Devocional",
        description:
          "Guía más profunda, reflexión y perspectivas de fe adaptadas a tu momento — no una lectura diaria genérica.",
        href: "/tools/devotional",
        tag: "Guía + perspectivas",
        openLabel: "Abrir devocional →",
      },
    ],
    dailyGuidanceEyebrow: "Guía de Hoy",
    dailyGuidanceCta: "Recibe la guía personalizada de hoy",
    dailyGuidanceCaption: "Vuelve cada día para nueva guía",
    actionStepLabel: "Paso de Acción de Hoy",
    dailyGuidance: [
      {
        title: "Descansa en Su Presencia",
        reflection:
          "En un mundo que nunca se detiene, Dios te llama a algo radical: la quietud. Hoy, antes de que el ruido del día se apodere de ti, haz una pausa y recuerda que tu valor no se mide por tu productividad.",
        scripture: "\"Estad quietos, y conoced que yo soy Dios.\" — Salmo 46:10",
        action:
          "Toma 5 minutos esta mañana en silencio antes de revisar tu teléfono. Pregúntale a Dios qué quiere decirte hoy.",
      },
      {
        title: "Fuerza Para Lo Que Viene",
        reflection:
          "No necesitas cargar con el peso del mañana. El poder de Dios se perfecciona en tu debilidad — y hoy es una nueva oportunidad para apoyarte en esa verdad en lugar de depender de tus propias fuerzas.",
        scripture: "\"Todo lo puedo en Cristo que me fortalece.\" — Filipenses 4:13",
        action: "Escribe algo que te esté causando ansiedad y entrégaselo a Dios en oración antes de enfrentarlo hoy.",
      },
      {
        title: "No Estás Olvidado",
        reflection:
          "Las temporadas de silencio pueden sentirse como abandono. Pero el silencio de Dios no es ausencia — muchas veces es preparación. Sea lo que sea que estés atravesando ahora mismo, eres visto, conocido y sostenido.",
        scripture:
          "\"Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.\" — Jeremías 29:11",
        action:
          "Reflexiona sobre un momento del último año en que Dios se manifestó de forma inesperada. Deja que eso fortalezca tu fe hoy.",
      },
      {
        title: "Camina en Perdón",
        reflection:
          "Cargar con el resentimiento es como sostener un peso que solo lastima a quien lo sostiene. Hoy, elige la libertad que viene de soltar lo que no puedes cambiar — no porque estuvo bien, sino porque tú eres libre.",
        scripture:
          "\"Soportándoos unos a otros, y perdonándoos unos a otros... de la manera que Cristo os perdonó, así también hacedlo vosotros.\" — Colosenses 3:13",
        action: "Nombra a una persona que necesitas soltar hoy. Ora por ella — no solo por su bien, sino por el tuyo.",
      },
      {
        title: "Fe Sobre el Miedo",
        reflection:
          "El miedo es ruidoso. La fe es silenciosa, pero más fuerte. Cuando surge la incertidumbre, tienes una decisión en los pequeños momentos — confiar en lo que no puedes ver, o dejarte vencer por lo que no puedes controlar. Elige confiar.",
        scripture:
          "\"Porque no nos ha dado Dios espíritu de cobardía, sino de poder, de amor y de dominio propio.\" — 2 Timoteo 1:7",
        action:
          "Identifica el miedo que sientes más fuerte hoy. Lee este versículo en voz alta y ora específicamente en su contra.",
      },
      {
        title: "La Gratitud Como Práctica",
        reflection:
          "La gratitud no es un sentimiento que aparece cuando la vida es fácil — es una disciplina que transforma cómo vemos todo. Incluso en las temporadas difíciles, hay anclas de bondad si estamos dispuestos a buscarlas.",
        scripture:
          "\"Dad gracias en todo, porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.\" — 1 Tesalonicenses 5:18",
        action:
          "Antes de dormir esta noche, nombra tres cosas concretas — por pequeñas que sean — por las que estás agradecido hoy.",
      },
      {
        title: "Conocido y Amado",
        reflection:
          "No necesitas ganarte tu lugar con Dios. No eres aceptado por tu desempeño — eres amado por Su gracia. Deja que esa verdad transforme cómo comienzas este día.",
        scripture:
          "\"Mas Dios muestra su amor para con nosotros, en que siendo aún pecadores, Cristo murió por nosotros.\" — Romanos 5:8",
        action:
          "Di esto en voz alta hoy: \"Soy amado — no por lo que hago, sino por quién es Dios.\" Deja que esa verdad se asiente en ti.",
      },
    ],
    overwhelmedHeading: "¿Te sientes abrumado, perdido o desconectado?",
    overwhelmedBody:
      "La mayoría de las aplicaciones te dan los mismos versículos que a todos los demás. Faith Companion AI entiende tu situación y te da exactamente lo que necesitas — la Escritura correcta, una oración personal y guía real para donde te encuentras ahora.",
    tryPrayer: "Probar Oración",
    tryDevotional: "Probar Devocional",
    reasons: [
      {
        title: "Encuentra paz en la ansiedad",
        description:
          "Cuando la preocupación se siente abrumadora, recibe exactamente la Escritura y la oración que hablan directamente a lo que estás cargando ahora mismo.",
      },
      {
        title: "Escucha la palabra de Dios para tu situación",
        description:
          "La mayoría de las aplicaciones dan los mismos versículos. Esta aprende tu situación y te entrega exactamente lo que necesitas en ese momento.",
      },
      {
        title: "Mantente constante en tu fe",
        description:
          "Pasa de la inspiración ocasional a un ritmo constante de oración, reflexión y crecimiento que se adapta a tu vida.",
      },
    ],
    journeyEyebrow: "Descubre Tu Camino de Fe",
    journeyHeading: "Descubre Lo Que Tu Camino de Fe Necesita Ahora Mismo",
    journeyBody:
      "Haz un quiz rápido para descubrir dónde estás espiritualmente y obtén un punto de partida personalizado para tu camino de fe. Toma menos de 2 minutos.",
    journeyButton: "Haz el Quiz Ahora",
    journalEyebrow: "Diario de Fe",
    journalHeading: "Guarda tu camino en un solo lugar",
    journalBody:
      "Para quienes quieren más que inspiración ocasional. Guarda versículos, oraciones y devocionales significativos en tu diario de fe personal y revísalos cuando quieras.",
    journalButton: "Abre Tu Diario",
    adaptiveHeading: "Una experiencia de fe adaptativa que aprende lo que necesitas",
    adaptiveBody:
      "La mayoría de las aplicaciones devocionales le dan el mismo contenido a todos. Faith Companion AI es diferente — entiende tu situación y entrega una Escritura, oración y guía personalizadas, adaptadas exactamente a dónde te encuentras en tu caminar con Dios.",
    faqHeading: "Preguntas frecuentes",
    faqItems: [
      {
        q: "¿Qué es Faith Companion AI?",
        a: "Faith Companion AI es una experiencia de aplicación centrada en la fe cristiana que te ayuda a generar versículos, oraciones, devocionales y resultados de quiz bíblico basados en la Escritura, para tu ánimo y crecimiento diario.",
      },
      {
        q: "¿Esto pertenece a alguna denominación en particular?",
        a: "Está diseñado para ser ampliamente cristiano, basado en la Escritura y útil para una amplia variedad de creyentes.",
      },
      {
        q: "¿Puedo usarlo gratis?",
        a: "Sí. Todas las herramientas son gratuitas, y una cuenta gratuita te permite guardar tu camino en un diario de fe personal.",
      },
      {
        q: "¿Por dónde debería empezar?",
        a: "La mayoría de las personas empiezan con Versículo para ánimo, Oración para una carga actual, o Devocional para una reflexión más profunda.",
      },
    ],
    howItWorksEyebrow: "Cómo funciona",
    howItWorksHeading: "Tres pasos hacia un apoyo espiritual personalizado",
    steps: [
      {
        step: "1",
        title: "Cuéntanos lo que estás viviendo",
        description:
          "Comparte tu situación — ansiedad, duelo, confusión, gratitud, una carga específica. Sin juicio, solo honestidad.",
      },
      {
        step: "2",
        title: "La IA entiende tu situación",
        description:
          "Faith Companion lee el contexto de lo que compartes y encuentra la Escritura, la oración y la guía más relevantes para ti.",
      },
      {
        step: "3",
        title: "Recibe Escritura y guía personalizada",
        description:
          "Recibe un versículo, oración o devocional que hable directamente a tu momento — no una respuesta genérica, sino una hecha para ti.",
      },
    ],
    previewEyebrow: "Míralo en acción",
    previewHeading: "Escritura y guía, personalizadas para ti",
    previewVerse: {
      tag: "Versículo",
      topic: "Tema: Ansiedad y paz",
      quote:
        "Por nada estéis afanosos, sino sean conocidas vuestras peticiones delante de Dios en toda oración y ruego, con acción de gracias.",
      source: "Filipenses 4:6",
      note:
        "Sea lo que sea que te esté pesando hoy, Dios te invita a traérselo -- no después de que lo tengas resuelto, sino ahora mismo, tal como estás.",
    },
    previewPrayer: {
      tag: "Oración",
      situation: "Situación: Sintiéndote perdido e inseguro",
      quote:
        "Padre, vengo a Ti en un momento de incertidumbre. No sé qué dirección tomar, pero confío en que Tú sí lo sabes. Guía mis pasos, calma mi mente, y recuérdame que no estoy caminando este camino solo...",
      footer: "Generado para tu situación",
    },
    previewDevotional: {
      tag: "Devocional",
      topic: "Tema: Confiar en Dios en temporadas difíciles",
      title: "Cuando el Camino Está Oculto",
      body:
        "Proverbios 3:5-6 nos llama a confiar en Jehová de todo corazón y no apoyarnos en nuestra propia prudencia. En las temporadas más difíciles, esto es menos un consuelo y más una decisión -- una elección diaria de soltar lo que no podemos controlar...",
      footer: "+ Reflexión • Oración • Pasos de acción",
    },
    testimonialsEyebrow: "Lo que dice la gente",
    testimonialsHeading: "Historias reales de usuarios diarios",
    testimonials: [
      {
        quote:
          "Esto me ayudó a mantenerme constante en mi fe cuando estaba pasando por un momento difícil. Lo abro cada mañana antes que cualquier otra cosa.",
        name: "María S.",
        detail: "Usuaria del devocional diario",
      },
      {
        quote:
          "Siento que los versículos hablan directamente a mi situación. Escribí lo que estaba viviendo y me dio exactamente lo que necesitaba escuchar.",
        name: "Raquel L.",
        detail: "Usuaria de la herramienta de oración",
      },
      {
        quote:
          "He probado muchas aplicaciones bíblicas. Esta es la primera que realmente se siente personal. Las oraciones no suenan a plantilla -- suenan como si las hubieran escrito para mí.",
        name: "Marco V.",
        detail: "Usuario de versículo y oración",
      },
      {
        quote:
          "Como pastor, recomiendo esto a mi congregación para su tiempo devocional personal. Sólido, basado en la Escritura, nunca superficial.",
        name: "Pastor David K.",
        detail: "Pastor de la comunidad",
      },
      {
        quote:
          "El Quiz Bíblico engancha de la mejor manera. He aprendido más Escritura en seis semanas que en años de asistencia ocasional a la iglesia.",
        name: "Jaime T.",
        detail: "Jugador del Quiz Bíblico",
      },
    ],
    finalHeading: "Comienza Tu Camino de Fe Hoy",
    finalBody:
      "Cuéntanos lo que estás viviendo y recibe exactamente la Escritura, la oración y la guía que necesitas ahora mismo.",
    finalButton: "Comienza Tu Camino de Fe",
    websiteDescription:
      "Versículos, oraciones, devocionales y quizzes bíblicos basados en la Escritura, para tu ánimo y crecimiento diario.",
    softwareDescription: "Una aplicación web centrada en la fe cristiana para versículos, oraciones, devocionales y quizzes bíblicos.",
  },
};

export default async function HomePage() {
  const locale = (await headers()).get("x-locale") === "es" ? "es" : "en";
  const c = HOME[locale];

  const schema = [
    {
      "@context": "https://schema.org",
      "@type": "WebSite",
      name: "Faith Companion AI",
      url: "https://faithcompanionai.com",
      description: c.websiteDescription,
      potentialAction: {
        "@type": "SearchAction",
        target: "https://faithcompanionai.com/resources",
        "query-input": "required name=search_term_string",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "Organization",
      name: "Faith Companion AI",
      url: "https://faithcompanionai.com",
      logo: "https://faithcompanionai.com/brand/icon-192.png",
      contactPoint: {
        "@type": "ContactPoint",
        contactType: "customer support",
        email: "support@faithcompanionai.com",
      },
    },
    {
      "@context": "https://schema.org",
      "@type": "SoftwareApplication",
      name: "Faith Companion AI",
      applicationCategory: "LifestyleApplication",
      operatingSystem: "Web",
      offers: {
        "@type": "Offer",
        price: "0",
        priceCurrency: "USD",
      },
      description: c.softwareDescription,
    },
    {
      "@context": "https://schema.org",
      "@type": "FAQPage",
      mainEntity: c.faqItems.map((item) => ({
        "@type": "Question",
        name: item.q,
        acceptedAnswer: {
          "@type": "Answer",
          text: item.a,
        },
      })),
    },
  ];

  const today = c.dailyGuidance[new Date().getDay()];

  return (
    <main className="mx-auto max-w-6xl px-4 py-10 md:px-6 md:py-14">
      <JsonLd data={schema} />

      <section className="rounded-[32px] p-8 shadow-2xl md:p-12" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="mx-auto max-w-4xl text-center">
          <div className="inline-flex rounded-full px-3 py-1 text-xs font-semibold text-white/70" style={{ background: 'rgba(255,255,255,0.1)', border: '1px solid rgba(255,255,255,0.12)' }}>
            {c.badge}
          </div>

          <h1 className="mt-5 text-4xl font-bold tracking-tight text-white md:text-6xl">
            {c.h1}
          </h1>

          <p className="mx-auto mt-5 max-w-2xl text-sm leading-7 text-white/70 md:text-lg">
            {c.subhead}
          </p>

          <div className="mt-8">
            <HomeCtaLayer />
          </div>

          <div className="mt-6 flex flex-wrap items-center justify-center gap-4 text-xs text-white/50 sm:text-sm">
            {c.bullets.map((b, i) => (
              <span key={b}>
                {i > 0 && <span className="mr-4">•</span>}
                {b}
              </span>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-5 md:grid-cols-3">
        {c.featureCards.map((card) => (
          <Link
            key={card.title}
            href={card.href}
            className="group rounded-[26px] p-6 transition"
            style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
          >
            <div className="inline-flex rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">
              {card.tag}
            </div>

            <h2 className="mt-4 text-2xl font-bold text-white">{card.title}</h2>

            <p className="mt-3 text-sm leading-7 text-white/70">
              {card.description}
            </p>

            <div className="mt-5 text-sm font-semibold text-orange-300">
              {card.openLabel}
            </div>
          </Link>
        ))}
      </section>

      {/* Today's Guidance */}
      <section className="mt-10 rounded-[30px] p-8 md:p-10" style={{ background: 'linear-gradient(135deg, rgba(109,40,217,0.18) 0%, rgba(234,88,12,0.10) 100%)', border: '1px solid rgba(139,92,246,0.25)' }}>
        <div className="flex flex-col gap-6 lg:flex-row lg:items-start lg:gap-10">
          <div className="flex-1 min-w-0">
            <div className="inline-flex items-center gap-2 rounded-full bg-purple-500/20 px-3 py-1 text-xs font-semibold text-purple-300">
              <span className="h-1.5 w-1.5 rounded-full bg-purple-400 animate-pulse inline-block" />
              {c.dailyGuidanceEyebrow}
            </div>

            <h2 className="mt-4 text-2xl font-bold text-white md:text-3xl">{today.title}</h2>

            <p className="mt-3 text-sm leading-7 text-white/75 md:text-base">{today.reflection}</p>

            <blockquote className="mt-5 border-l-2 border-purple-400 pl-4 text-sm italic text-white/70 leading-7">
              {today.scripture}
            </blockquote>

            <div className="mt-5 rounded-xl bg-white/5 px-4 py-3">
              <div className="text-xs font-semibold uppercase tracking-wide text-orange-400">{c.actionStepLabel}</div>
              <p className="mt-1.5 text-sm leading-6 text-white/80">{today.action}</p>
            </div>
          </div>

          <div className="flex flex-col items-start gap-3 lg:w-56 lg:shrink-0 lg:pt-8">
            <Link
              href="/tools/devotional"
              className="inline-flex w-full items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-5 py-3 text-sm font-semibold text-white transition hover:opacity-95"
            >
              {c.dailyGuidanceCta}
            </Link>
            <p className="text-xs text-white/40 text-center w-full">{c.dailyGuidanceCaption}</p>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-[30px] p-8 md:p-10" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="grid gap-8 lg:grid-cols-[1.1fr_0.9fr]">
          <div>
            <h2 className="text-2xl font-bold text-white md:text-3xl">
              {c.overwhelmedHeading}
            </h2>
            <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
              {c.overwhelmedBody}
            </p>

            <div className="mt-6 flex flex-col gap-3 sm:flex-row">
              <Link
                href="/tools/prayer"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
              >
                {c.tryPrayer}
              </Link>

              <Link
                href="/tools/devotional"
                className="inline-flex min-h-[48px] items-center justify-center rounded-full border border-white/15 bg-white/5 px-6 py-3 text-sm font-semibold text-white transition hover:bg-white/10"
              >
                {c.tryDevotional}
              </Link>
            </div>
          </div>

          <div className="grid gap-4">
            {c.reasons.map((item) => (
              <div
                key={item.title}
                className="rounded-[24px] p-5" style={{ background: 'rgba(0,0,0,0.2)', border: '1px solid rgba(255,255,255,0.08)' }}
              >
                <h3 className="text-lg font-bold text-white">{item.title}</h3>
                <p className="mt-2 text-sm leading-7 text-white/70">
                  {item.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      <section className="mt-10 grid gap-6 lg:grid-cols-[1fr_1fr]">
        <div className="rounded-[28px] p-8" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="text-sm font-semibold text-orange-300">{c.journeyEyebrow}</div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {c.journeyHeading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
            {c.journeyBody}
          </p>

          <div className="mt-6">
            <Link
              href={localizedHref("/biblequiz", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white transition hover:opacity-95"
            >
              {c.journeyButton}
            </Link>
          </div>
        </div>

        <div className="rounded-[28px] p-8" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
          <div className="text-sm font-semibold text-orange-300">{c.journalEyebrow}</div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {c.journalHeading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
            {c.journalBody}
          </p>

          <div className="mt-6">
            <Link
              href={localizedHref("/dashboard", locale)}
              className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-white px-6 py-3 text-sm font-semibold text-black transition hover:opacity-90"
            >
              {c.journalButton}
            </Link>
          </div>
        </div>
      </section>

      <section className="mt-10 rounded-[30px] p-8 md:p-10" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="max-w-3xl">
          <h2 className="text-2xl font-bold text-white md:text-3xl">
            {c.adaptiveHeading}
          </h2>
          <p className="mt-4 text-sm leading-7 text-white/70 md:text-base">
            {c.adaptiveBody}
          </p>
        </div>
      </section>

      {/* Daily-verse email capture — logged-out visitors only (server-gated; the footer instance hides on "/") */}
      <div className="mt-10">
        <GuestEmailCapture source="homepage" />
      </div>

      <section className="mt-10">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {c.faqHeading}
        </h2>

        <div className="mt-6 space-y-4">
          {c.faqItems.map((item) => (
            <details
              key={item.q}
              className="rounded-[22px] p-5"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <summary className="cursor-pointer list-none text-sm font-semibold text-white md:text-base">
                {item.q}
              </summary>
              <p className="mt-3 text-sm leading-7 text-white/70 md:text-base">
                {item.a}
              </p>
            </details>
          ))}
        </div>
      </section>

      {/* How it works */}
      <section className="mt-10 rounded-[30px] p-8 md:p-10" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {c.howItWorksEyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {c.howItWorksHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-6 md:grid-cols-3">
          {c.steps.map((item) => (
            <div key={item.step} className="flex flex-col items-start gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 text-sm font-extrabold text-white">
                {item.step}
              </div>
              <h3 className="text-lg font-bold text-white">{item.title}</h3>
              <p className="text-sm leading-7 text-white/65">{item.description}</p>
            </div>
          ))}
        </div>
      </section>

      {/* Product preview */}
      <section className="mt-10">
        <div className="text-center mb-8">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">{c.previewEyebrow}</div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">{c.previewHeading}</h2>
        </div>

        <div className="grid gap-5 md:grid-cols-3">
          {/* AI Verse preview */}
          <div className="rounded-[24px] p-5 flex flex-col gap-3" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">{c.previewVerse.tag}</div>
            <div className="text-xs text-white/50">{c.previewVerse.topic}</div>
            <blockquote className="text-sm leading-7 text-white/85 italic border-l-2 border-purple-500 pl-3">
              &ldquo;{c.previewVerse.quote}&rdquo;
            </blockquote>
            <div className="text-xs text-orange-300 font-semibold">{c.previewVerse.source}</div>
            <p className="text-xs leading-6 text-white/60">
              {c.previewVerse.note}
            </p>
          </div>

          {/* AI Prayer preview */}
          <div className="rounded-[24px] p-5 flex flex-col gap-3" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">{c.previewPrayer.tag}</div>
            <div className="text-xs text-white/50">{c.previewPrayer.situation}</div>
            <p className="text-sm leading-7 text-white/85 italic">
              &ldquo;{c.previewPrayer.quote}&rdquo;
            </p>
            <div className="text-xs text-white/45 mt-auto">{c.previewPrayer.footer}</div>
          </div>

          {/* Devotional preview */}
          <div className="rounded-[24px] p-5 flex flex-col gap-3" style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}>
            <div className="inline-flex w-fit rounded-full bg-white/10 px-3 py-1 text-xs font-semibold text-white/70">{c.previewDevotional.tag}</div>
            <div className="text-xs text-white/50">{c.previewDevotional.topic}</div>
            <div className="text-sm font-bold text-white">{c.previewDevotional.title}</div>
            <p className="text-xs leading-6 text-white/70">
              {c.previewDevotional.body}
            </p>
            <div className="text-xs text-orange-300 font-semibold">{c.previewDevotional.footer}</div>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <section className="mt-10">
        <div className="text-center">
          <div className="text-xs font-semibold uppercase tracking-widest text-orange-400">
            {c.testimonialsEyebrow}
          </div>
          <h2 className="mt-3 text-2xl font-bold text-white md:text-3xl">
            {c.testimonialsHeading}
          </h2>
        </div>

        <div className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {c.testimonials.map((t) => (
            <div
              key={t.name}
              className="flex flex-col justify-between rounded-[24px] p-6"
              style={{ background: 'rgba(255,255,255,0.07)', border: '1px solid rgba(255,255,255,0.1)' }}
            >
              <p className="text-sm leading-7 text-white/75 italic">&ldquo;{t.quote}&rdquo;</p>
              <div className="mt-5 border-t border-white/10 pt-4">
                <div className="text-sm font-semibold text-white">{t.name}</div>
                <div className="text-xs text-white/45">{t.detail}</div>
              </div>
            </div>
          ))}
        </div>
      </section>

      <section className="mt-10 text-center">
        <h2 className="text-2xl font-bold text-white md:text-3xl">
          {c.finalHeading}
        </h2>
        <p className="mx-auto mt-3 max-w-2xl text-sm leading-7 text-white/70 md:text-base">
          {c.finalBody}
        </p>

        <div className="mt-6 flex flex-col items-center justify-center gap-3 sm:flex-row">
          <Link
            href={localizedHref("/biblequiz", locale)}
            className="inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-8 py-3 text-sm font-semibold text-white transition hover:opacity-95"
          >
            {c.finalButton}
          </Link>
        </div>
      </section>
    </main>
  );
}
