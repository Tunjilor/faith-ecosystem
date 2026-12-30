// src/app/topics/data.es.ts
// Spanish versions of topic pages, keyed by the English slug. To add one:
//   1. add it here, and to a group in SPANISH_TOPIC_GROUPS
//   2. add "/topics/<slug>" to TRANSLATED_ROUTES in src/lib/i18n/config.ts
// Topics without an entry keep the English page with the "not translated" notice.
//
// Adapted from the English pages rather than translated line by line. Bible text
// is the public-domain Reina-Valera 1909 with modernizeRv1909() spelling; never
// quote RVR1960, NVI or NTV here. Prayers avoid gendered words for the reader.
import type { TopicData } from "./data";

export type SpanishTopic = Omit<TopicData, "topic" | "label"> & {
  /** Section headings, written out because Spanish needs a different preposition per topic. */
  headings: { eyebrow: string; verses?: string; prayer: string };
  /** Name used on the related-topic links and the /es/topics hub. */
  linkLabel: string;
  datePublished: string;
  related: Array<{ slug: string; label: string }>;
};

const PUBLISHED = "2026-12-25";

const LINK = {
  anxiety: { slug: "anxiety", label: "Versículos para la ansiedad" },
  peace: { slug: "peace", label: "Oración por paz" },
  fear: { slug: "fear", label: "Versículos para el miedo" },
  hope: { slug: "hope", label: "Versículos de esperanza" },
  strength: { slug: "strength", label: "Versículos de fortaleza" },
  healing: { slug: "healing", label: "Oración de sanidad" },
  grief: { slug: "bible-verses-for-grief", label: "Versículos para el duelo" },
  depression: { slug: "bible-verses-for-depression", label: "Versículos para la depresión" },
  loneliness: { slug: "bible-verses-for-loneliness", label: "Versículos para la soledad" },
  family: { slug: "prayer-for-protection-over-my-family", label: "Oración de protección para mi familia" },
  marriage: { slug: "prayer-for-a-struggling-marriage", label: "Oración por un matrimonio en crisis" },
  provision: { slug: "prayer-for-financial-provision", label: "Oración por provisión económica" },
  easter: { slug: "easter", label: "Oraciones de Semana Santa y Pascua" },
  newYear: { slug: "new-year", label: "Oración de Año Nuevo" },
  forgiveness: { slug: "forgiveness", label: "Versículos sobre el perdón" },
  gratitude: { slug: "gratitude", label: "Oración de agradecimiento" },
  faith: { slug: "faith", label: "Versículos sobre la fe" },
  sleep: { slug: "bible-verses-for-when-you-cant-sleep", label: "Oración para dormir en paz" },
  sickParent: { slug: "prayer-for-a-sick-parent", label: "Oración por mi mamá o papá enfermo" },
  psalm121: { slug: "psalm-121", label: "Salmo 121: Mi socorro viene de Jehová" },
  psalm23: { slug: "psalm-23", label: "Salmo 23: El Señor es mi pastor" },
  psalm91: { slug: "psalm-91", label: "Salmo 91: Protección de Dios" },
};

export const SPANISH_TOPICS: Record<string, SpanishTopic> = {
  anxiety: {
    linkLabel: LINK.anxiety.label,
    title: "Versículos para la ansiedad",
    description:
      "Versículos de la Biblia para la ansiedad, una oración para calmar la mente y un paso sencillo para hoy. Encuentra paz en la Palabra de Dios.",
    headings: {
      eyebrow: "Biblia y ansiedad",
      verses: "Versículos bíblicos para la ansiedad",
      prayer: "Oración para la ansiedad",
    },
    datePublished: PUBLISHED,
    intro:
      "La ansiedad toca a millones de personas, y la Biblia le habla de frente al corazón preocupado. Estos versículos no son frases bonitas para salir del paso: han sostenido a creyentes durante siglos. Aquí encontrarás pasajes para la ansiedad, una oración que puedes hacer ahora mismo y un paso sencillo para hoy.",
    verses: [
      {
        ref: "Filipenses 4:6–7 (RV1909)",
        text: "Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias. Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.",
        context: "Pablo escribió esto desde la prisión. La paz de Dios no depende de que todo esté en orden.",
      },
      {
        ref: "Mateo 6:34 (RV1909)",
        text: "Así que, no os congojéis por el día de mañana; que el día de mañana traerá su fatiga: basta al día su afán.",
        context: "“Congojarse” es angustiarse. Muchas veces cargamos hoy con problemas de mañana, y Jesús nos invita a volver al presente.",
      },
      {
        ref: "Isaías 41:10 (RV1909)",
        text: "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
        context: "Dios no promete que no habrá dificultades. Promete estar contigo y sostenerte en ellas.",
      },
      {
        ref: "1 Pedro 5:7 (RV1909)",
        text: "Echando toda vuestra solicitud en él, porque él tiene cuidado de vosotros.",
        context: "“Solicitud” aquí significa preocupación. La imagen es la de soltar una carga pesada y dejarla en manos de Dios.",
      },
      {
        ref: "Salmo 94:19 (RV1909)",
        text: "En la multitud de mis pensamientos dentro de mí, tus consolaciones alegraban mi alma.",
        context: "Cuando los pensamientos se multiplican y no te dejan descansar, el consuelo de Dios alcanza también ese lugar.",
      },
    ],
    reflection:
      "La ansiedad te dice que tienes que resolverlo todo sin ayuda: preverlo, evitarlo, arreglarlo. La Biblia cuenta otra historia. De principio a fin, Dios repite el mismo mensaje: “Yo estoy contigo”.\n\nFilipenses 4:6–7 no dice que nunca sentirás ansiedad. Te dice qué hacer cuando llegue: llevársela a Dios. La situación no siempre cambia de inmediato, pero él ofrece una paz que no se explica por las circunstancias.\n\nBuscar ayuda también es parte del camino. Si la ansiedad no te deja dormir, trabajar o disfrutar la vida, hablar con un médico, un psicólogo o tu pastor no es falta de fe.",
    prayer:
      "Padre celestial, traigo una ansiedad que no logro soltar. Tú conoces la situación exacta: la incertidumbre, el temor y todos los “¿y si…?” que dan vueltas en mi mente.\n\nTu Palabra me invita a presentarte todo en oración y con gratitud, y eso hago ahora. Gracias por este día, aun con sus dificultades. Gracias porque nada de lo que enfrento te toma por sorpresa.\n\nReconozco que he querido controlar lo que no está en mis manos. Perdóname por las veces que he dudado de tu cuidado.\n\nSeñor, dame tu paz, la que guarda el corazón y la mente aunque nada haya cambiado a mi alrededor. Ayúdame a dar el siguiente paso y a dejar lo demás en tus manos.\n\nQue se haga tu voluntad y no la mía. En el nombre de Jesús, amén.",
    actionStep:
      "Escribe en una hoja lo que más te preocupa en este momento. Debajo escribe: “Dios lo sabe y está conmigo”. Luego toma cinco minutos y ora Filipenses 4:6–7 en voz alta por esa preocupación, con nombre y todo.",
    prayerCta: {
      text: "¿Hay algo específico que te preocupa ahora? Cuéntanos qué te pesa y recibe una oración basada en la Biblia, escrita para tu situación.",
      buttonLabel: "Crear una oración para mi ansiedad",
    },
    related: [LINK.fear, LINK.peace, LINK.depression, LINK.psalm91, LINK.strength],
    faqs: [
      {
        question: "¿Qué dice la Biblia sobre la ansiedad?",
        answer:
          "La Biblia habla de la ansiedad con frecuencia y sin condenar a quien la siente. Filipenses 4:6–7 invita a llevar cada preocupación a Dios en oración y promete una paz “que sobrepuja todo entendimiento”. 1 Pedro 5:7 anima a echar sobre él toda preocupación, “porque él tiene cuidado de vosotros”.",
      },
      {
        question: "¿Qué dijo Jesús sobre la ansiedad?",
        answer:
          "En Mateo 6:25–34, Jesús habló de las aves del cielo y los lirios del campo, a los que Dios cuida, y recordó que nosotros valemos mucho más. Su enseñanza central es buscar primero el reino de Dios y vivir un día a la vez: “basta al día su afán” (Mateo 6:34).",
      },
      {
        question: "¿Es pecado sentir ansiedad?",
        answer:
          "Sentir miedo o preocupación es una reacción humana, y Jesús mismo pasó por una profunda angustia en Getsemaní (Lucas 22:44). Muchos maestros cristianos entienden Filipenses 4:6 como una invitación a llevarle a Dios lo que sentimos, no como una condena por sentirlo.",
      },
      {
        question: "¿Cuál es una buena oración para la ansiedad?",
        answer:
          "Una oración sencilla y sincera: dile a Dios exactamente qué te preocupa, dale gracias por algo concreto y pídele su paz. Arriba tienes una oración completa, y con nuestra herramienta gratuita puedes crear una para tu situación.",
      },
    ],
  },

  peace: {
    linkLabel: LINK.peace.label,
    title: "Oración por paz en momentos difíciles",
    description:
      "Una oración por paz para momentos de estrés, versículos de la Biblia que dan calma y un paso sencillo para hoy, cuando la vida se siente demasiado pesada.",
    headings: {
      eyebrow: "Biblia y paz",
      verses: "Versículos bíblicos sobre la paz",
      prayer: "Oración por paz",
    },
    datePublished: PUBLISHED,
    intro:
      "La paz que Dios ofrece no se parece a ninguna otra. No depende de que todo esté resuelto, sino de saber que él está presente y que no ha perdido el control. Aquí tienes versículos que dan calma, una oración por paz para momentos difíciles y un paso pequeño hacia la quietud.",
    verses: [
      {
        ref: "Juan 14:27 (RV1909)",
        text: "La paz os dejo, mi paz os doy: no como el mundo la da, yo os la doy. No se turbe vuestro corazón, ni tenga miedo.",
        context: "Jesús dijo esto a sus discípulos pocas horas antes de ser arrestado. Dio paz en el momento más turbulento.",
      },
      {
        ref: "Filipenses 4:6–7 (RV1909)",
        text: "Por nada estéis afanosos; sino sean notorias vuestras peticiones delante de Dios en toda oración y ruego, con hacimiento de gracias. Y la paz de Dios, que sobrepuja todo entendimiento, guardará vuestros corazones y vuestros entendimientos en Cristo Jesús.",
        context: "Pablo describe la paz como un guardia que protege el corazón y la mente.",
      },
      {
        ref: "Isaías 26:3 (RV1909)",
        text: "Tú le guardarás en completa paz, cuyo pensamiento en ti persevera; porque en ti se ha confiado.",
        context: "En hebreo, “completa paz” es shalom shalom: la palabra se repite para darle fuerza.",
      },
      {
        ref: "Romanos 5:1 (RV1909)",
        text: "Justificados pues por la fe, tenemos paz para con Dios por medio de nuestro Señor Jesucristo.",
        context: "Esta es la base de toda otra paz: una relación restaurada con Dios.",
      },
      {
        ref: "Salmo 4:8 (RV1909)",
        text: "En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.",
        context: "Una buena oración para antes de dormir: dejar en manos de Dios la noche y lo que traiga mañana.",
      },
    ],
    reflection:
      "Pablo dice que la paz de Dios “sobrepuja todo entendimiento”, es decir, va más allá de lo que podemos explicar. No es una paz que tenga sentido por las circunstancias, sino una que existe a pesar de ellas. Por eso él podía escribir con gozo desde la cárcel.\n\nEsta paz no consiste en dejar de sentir ni en fingir que todo está bien. Es la confianza de que Dios está presente, de que es bueno y de que el final está seguro en sus manos.\n\nNo hace falta resolver todos tus problemas para recibirla. Puedes empezar hoy, llevándolos a quien puede sostenerlos.",
    prayer:
      "Señor Jesús, tú prometiste una paz que el mundo no puede dar. Hoy la necesito.\n\nMi mente vuelve una y otra vez a [el problema / la incertidumbre / el conflicto], y no logro soltarlo.\n\nAyúdame a entregarte cada pensamiento que me inquieta. Guarda mi corazón y mi mente. Dame la calma que no puedo conseguir por mi cuenta.\n\nGracias porque por medio de ti tengo paz con Dios. Ayúdame a vivir hoy desde esa verdad. Que tu paz gobierne mi corazón y se note en la manera en que trato a los demás. Amén.",
    actionStep:
      "Mañana, antes de mirar el teléfono, toma cinco minutos en silencio y lee Juan 14:27 despacio tres veces. Después escribe lo que más te está quitando la paz y, al lado, pon: “Esto se lo entrego a Dios”.",
    prayerCta: {
      text: "¿Algo te está quitando la paz en este momento? Cuéntanos qué es y recibe una oración basada en la Biblia para lo que estás viviendo.",
      buttonLabel: "Crear una oración por paz",
    },
    related: [LINK.anxiety, LINK.sleep, LINK.forgiveness, LINK.psalm23],
  },

  fear: {
    linkLabel: LINK.fear.label,
    title: "Versículos para el miedo",
    description:
      "Versículos de la Biblia para cuando tienes miedo, una oración y un devocional de 5 minutos sobre Isaías 41:10. Encuentra valor en la presencia de Dios.",
    headings: {
      eyebrow: "Biblia y miedo",
      verses: "Versículos bíblicos para el miedo",
      prayer: "Oración para cuando tienes miedo",
    },
    datePublished: PUBLISHED,
    intro:
      "Tener miedo es humano, y la Biblia no te avergüenza por eso. “No temas” aparece una y otra vez en sus páginas, no como un regaño, sino como una promesa: no estás enfrentando esto a solas. Estos versículos no buscan borrar el miedo a la fuerza, sino recordarte quién es más grande que aquello que te asusta.",
    verses: [
      {
        ref: "Isaías 41:10 (RV1909)",
        text: "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
        context: "La promesa no es que no habrá peligro, sino que Dios estará contigo en medio de él.",
      },
      {
        ref: "Salmo 34:4 (RV1909)",
        text: "Busqué a Jehová, y él me oyó, y libróme de todos mis temores.",
        context: "El miedo es algo que puedes llevarle a Dios, no algo que debas esconderle.",
      },
      {
        ref: "2 Timoteo 1:7 (RV1909)",
        text: "Porque no nos ha dado Dios el espíritu de temor, sino el de fortaleza, y de amor, y de templanza.",
        context: "“Templanza” es dominio propio. El miedo es real, pero no define quién eres.",
      },
      {
        ref: "Salmo 56:3 (RV1909)",
        text: "En el día que temo, yo en ti confío.",
        context: "El miedo y la confianza pueden estar en la misma frase. Ser valiente es decidir en quién te apoyas.",
      },
      {
        ref: "Josué 1:9 (RV1909)",
        text: "Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.",
        context: "Dios le pidió valor a Josué y le dio la razón para tenerlo: iría con él.",
      },
      {
        ref: "Salmo 27:1 (RV1909)",
        text: "Jehová es mi luz y mi salvación: ¿de quién temeré? Jehová es la fortaleza de mi vida: ¿de quién he de atemorizarme?",
        context: "David responde al miedo con preguntas que lo ponen en su lugar.",
      },
      {
        ref: "Deuteronomio 31:6 (RV1909)",
        text: "Esforzaos y cobrad ánimo; no temáis, ni tengáis miedo de ellos: que Jehová tu Dios es el que va contigo: no te dejará ni te desamparará.",
        context: "La presencia de Dios dura más que cualquier temporada de temor.",
      },
    ],
    reflection:
      "Ponle nombre a tu miedo; si te ayuda, escríbelo. Luego lee despacio el Salmo 56:3 y piensa en tu propia situación. El miedo suele perder fuerza cuando se lo contamos a Dios en lugar de repasarlo a solas.\n\nSi tienes miedo porque alguien te hace daño o te amenaza, tu seguridad es lo primero. Busca a una persona de confianza o llama a los servicios de emergencia de tu país.",
    prayer:
      "Padre, tengo miedo y no voy a fingir lo contrario. Tú ya lo sabes. Acércate a mí en este momento. Calma lo que yo no puedo calmar. Recuérdame que estás aquí, que vas delante de mí y que nada de lo que enfrento es más grande que tú. Pongo mi confianza en ti; ayúdame a confiar más. En el nombre de Jesús, amén.",
    devotional: {
      heading: "Devocional de 5 minutos: cuatro promesas en un versículo",
      passage: { ref: "Isaías 41:10 (RV1909)", text: "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia." },
      reflection:
        "Lee Isaías 41:10 despacio y busca sus cuatro promesas: “yo soy contigo” (su presencia), “yo soy tu Dios” (le perteneces), “siempre te ayudaré” (su ayuda) y “siempre te sustentaré” (su mano firme cuando la tuya se cansa). El miedo dice que nadie te acompaña. Este versículo responde a cada parte de esa mentira.",
      question: "¿En cuál de las cuatro promesas necesitas apoyarte más hoy: su presencia, su amor por ti, su ayuda o su mano firme?",
    },
    reflectionQuestions: {
      heading: "Para reflexionar o conversar",
      questions: [
        "¿Qué te está diciendo el miedo? ¿Es verdad?",
        "¿Cómo te ayudó Dios en un miedo del pasado?",
        "¿Qué paso pequeño de confianza podrías dar hoy?",
      ],
    },
    discussionGuide: {
      heading: "Para grupos pequeños y familias",
      text: "Cada persona cuenta un miedo que se sienta cómoda compartiendo y elige uno de los versículos de arriba. Después, cada quien ora por la persona que tiene a su izquierda.",
    },
    prayerCta: {
      text: "¿Tienes miedo de algo específico? Cuéntanos qué enfrentas y recibe una oración basada en la Biblia para este momento.",
      buttonLabel: "Crear una oración para este momento",
    },
    related: [LINK.anxiety, LINK.psalm91, LINK.peace, LINK.strength, LINK.hope],
  },

  hope: {
    linkLabel: LINK.hope.label,
    title: "Versículos de esperanza",
    description:
      "Versículos de la Biblia sobre la esperanza, una oración y un paso sencillo para cuando sientes que ya no puedes más. Ánimo que se apoya en Dios.",
    headings: {
      eyebrow: "Biblia y esperanza",
      verses: "Versículos bíblicos de esperanza",
      prayer: "Oración por esperanza",
    },
    datePublished: PUBLISHED,
    intro:
      "La esperanza de la Biblia no es un simple deseo de que todo salga bien. Es una confianza firme que se apoya en cómo es Dios. Cuando el panorama se ve oscuro y el futuro no está claro, la Palabra le da a la esperanza un lugar sólido donde pararse. Aquí tienes versículos, una reflexión, una oración y un paso sencillo.",
    verses: [
      {
        ref: "Jeremías 29:11 (RV1909)",
        text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
        context: "Dios habló así a un pueblo en el exilio, cuya situación parecía perdida. Sus planes suelen tomar más tiempo que los nuestros.",
      },
      {
        ref: "Romanos 15:13 (RV1909)",
        text: "Y el Dios de esperanza os llene de todo gozo y paz creyendo, para que abundéis en esperanza por la virtud del Espíritu Santo.",
        context: "“Virtud” aquí significa poder. La esperanza no sale de la fuerza de voluntad: es un regalo del Espíritu.",
      },
      {
        ref: "Romanos 8:24–25 (RV1909)",
        text: "Porque en esperanza somos salvos; mas la esperanza que se ve, no es esperanza; porque lo que alguno ve, ¿a qué esperarlo? Empero si lo que no vemos esperamos, por paciencia esperamos.",
        context: "Pablo une la esperanza con la paciencia: esperar lo que todavía no se ve.",
      },
      {
        ref: "Salmo 31:24 (RV1909)",
        text: "Esforzaos todos vosotros los que esperáis en Jehová, y tome vuestro corazón aliento.",
        context: "Esperar en Dios no es resignarse. Es recibir ánimo para seguir.",
      },
      {
        ref: "Lamentaciones 3:22–23 (RV1909)",
        text: "Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",
        context: "Estas palabras se escribieron tras la destrucción de Jerusalén, y aun así hablan de una misericordia nueva cada mañana.",
      },
    ],
    reflection:
      "La esperanza de la que habla Pablo en Romanos 8 no se basa en que las cosas vayan bien. Se basa en la resurrección: en un Dios que venció a la misma muerte.\n\nEsa esperanza cambia la manera de vivir mientras esperas. Te permite actuar con valor, tener paciencia con otros y atravesar días duros sin rendirte.\n\nSi hoy tu esperanza se siente débil, quizá solo necesita alimento. Crece con la Palabra, con la oración y al recordar lo que Dios ya ha hecho. Y si sientes que ya no quieres seguir viviendo, no lo lleves a solas: habla hoy mismo con alguien de confianza o llama a la línea de crisis o de emergencia de tu país.",
    prayer:
      "Padre, vengo a ti cuando mi esperanza se siente débil. Las circunstancias me han desgastado y me cuesta imaginar un futuro distinto al día de hoy.\n\nTu Palabra dice que eres el Dios de esperanza y que llenas de gozo y paz a quienes confían en ti. Quiero confiar en ti. Ayúdame donde mi fe no alcanza.\n\nGracias porque tus misericordias son nuevas cada mañana. Aunque no vea el camino, tu fidelidad no ha cambiado.\n\nLléname de una esperanza que no dependa de las circunstancias. Que tu Espíritu Santo me recuerde que sigues obrando, incluso ahora, incluso aquí. En el nombre de Jesús, amén.",
    actionStep:
      "Escribe tres cosas que Dios ya hizo en tu vida y que en su momento parecían imposibles. Cuando te falte la esperanza, lee la lista. Después nombra en oración lo que estás esperando ahora.",
    prayerCta: {
      text: "¿Hay una situación en la que te cuesta tener esperanza? Cuéntanos qué pasa y recibe una oración basada en la Biblia para ese momento.",
      buttonLabel: "Crear una oración por esperanza",
    },
    related: [LINK.strength, LINK.newYear, LINK.depression, LINK.grief, LINK.peace],
  },

  strength: {
    linkLabel: LINK.strength.label,
    title: "Versículos de fortaleza",
    description:
      "Versículos de la Biblia sobre la fortaleza, una oración para pedir fuerzas a Dios y un paso sencillo para cuando sientes cansancio o debilidad.",
    headings: {
      eyebrow: "Biblia y fortaleza",
      verses: "Versículos bíblicos de fortaleza",
      prayer: "Oración para pedir fuerzas",
    },
    datePublished: PUBLISHED,
    intro:
      "A todos nos llega el momento en que ya no damos más: en el cuerpo, en las emociones o en la fe. La Biblia no lo minimiza. Te encuentra en tu debilidad y te señala una fuerza que no viene de ti. Aquí tienes versículos de fortaleza, una oración para pedir fuerzas y un paso sencillo.",
    verses: [
      {
        ref: "Isaías 40:31 (RV1909)",
        text: "Mas los que esperan a Jehová tendrán nuevas fuerzas; levantarán las alas como águilas; correrán, y no se cansarán; caminarán, y no se fatigarán.",
        context: "Las fuerzas se renuevan al esperar en Dios, no al exigirte más.",
      },
      {
        ref: "Filipenses 4:13 (RV1909)",
        text: "Todo lo puedo en Cristo que me fortalece.",
        context: "Pablo no promete que lograrás todo lo que te propongas. Habla de tener contentamiento y resistir, en la abundancia y en la escasez.",
      },
      {
        ref: "2 Corintios 12:9 (RV1909)",
        text: "Y me ha dicho: Bástate mi gracia; porque mi potencia en la flaqueza se perfecciona.",
        context: "Pablo pidió que Dios le quitara una debilidad. La respuesta fue una gracia suficiente para vivir con ella.",
      },
      {
        ref: "Salmo 46:1 (RV1909)",
        text: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
        context: "Dios no llega tarde: es un auxilio cercano en el momento del problema.",
      },
      {
        ref: "Josué 1:9 (RV1909)",
        text: "Mira que te mando que te esfuerces y seas valiente: no temas ni desmayes, porque Jehová tu Dios será contigo en donde quiera que fueres.",
        context: "Dios animó así a Josué cuando le tocó guiar al pueblo después de Moisés, una tarea enorme.",
      },
    ],
    reflection:
      "Isaías 40:31 une las nuevas fuerzas con esperar en Dios, no con el esfuerzo ni con la fuerza de voluntad. El verbo hebreo que se traduce como “tendrán nuevas” también se usa para hablar de cambiar una cosa por otra, como quien entrega sus fuerzas gastadas y recibe otras.\n\nEsa fuerza suele llegar justo cuando reconoces que no la tienes: en la quietud, en la oración, en una rendición sincera.\n\nSi hoy sientes agotamiento, la invitación no es a empujar más. Es a esperar en el Dios que renueva, y también a descansar y dejar que otros te ayuden.",
    prayer:
      "Señor, siento un cansancio que no se quita solo con dormir. He seguido adelante como he podido y se me acaban las fuerzas.\n\nTu Palabra dice que quienes esperan en ti tendrán nuevas fuerzas. Hoy elijo esperar en ti, aunque no lo sienta y aunque no vea cómo van a mejorar las cosas.\n\nGracias porque tu poder se perfecciona en la debilidad. Mis límites no son un problema para ti. Ayúdame a dejar de depender solo de mi esfuerzo y a descansar en el tuyo.\n\nDame la fuerza que necesito para el día de hoy. Lo demás te lo confío a ti. En el nombre de Jesús, amén.",
    actionStep:
      "Piensa en algo que has estado cargando solo con tus fuerzas y entrégaselo a Dios en voz alta. Después descansa quince minutos, sin hacer nada productivo, e invita a Dios a ese descanso.",
    prayerCta: {
      text: "¿Hay algo que te está dejando sin fuerzas? Cuéntanos qué es y recibe una oración basada en la Biblia para este momento.",
      buttonLabel: "Crear una oración para pedir fuerzas",
    },
    related: [LINK.faith, LINK.hope, LINK.psalm91, LINK.anxiety, LINK.healing],
    faqs: [
      {
        question: "¿Qué dice la Biblia sobre la fortaleza?",
        answer:
          "La Biblia habla de una fuerza que viene de Dios y no de la voluntad propia. Isaías 40:31 dice que “los que esperan a Jehová tendrán nuevas fuerzas”, y el Salmo 46:1 lo llama “nuestro pronto auxilio en las tribulaciones”. En lugar de pedirte que te esfuerces más, te invita a apoyarte en él.",
      },
      {
        question: "¿Cuál es el mejor versículo para pedir fuerzas?",
        answer:
          "Dos de los más conocidos son Isaías 40:31 y Filipenses 4:13. El segundo, “Todo lo puedo en Cristo que me fortalece”, a veces se lee como una promesa de lograr cualquier meta. En su contexto, Pablo habla de vivir con contentamiento tanto en la necesidad como en la abundancia.",
      },
      {
        question: "¿Qué significa “mi potencia en la flaqueza se perfecciona”?",
        answer:
          "Es la respuesta que Dios le dio a Pablo en 2 Corintios 12:9, cuando él pidió ser librado de lo que llama “un aguijón en mi carne”. “Flaqueza” es debilidad y “potencia” es poder. Dios no quitó la dificultad, pero le aseguró que su gracia bastaba y que su poder se ve con más claridad en nuestros límites.",
      },
      {
        question: "¿Cómo le pido fuerzas a Dios?",
        answer:
          "Dile con sinceridad qué te está agotando y pídele fuerzas para el día de hoy. Puedes usar la oración de esta página o crear una para tu situación con nuestra herramienta gratuita.",
      },
    ],
  },

  healing: {
    linkLabel: LINK.healing.label,
    title: "Oración de sanidad y versículos",
    description:
      "Oración de sanidad y versículos de la Biblia para pedir salud del cuerpo, del corazón y del alma. Palabras de consuelo para ti o para un ser querido.",
    headings: {
      eyebrow: "Biblia y sanidad",
      verses: "Versículos bíblicos de sanidad",
      prayer: "Oración de sanidad",
    },
    datePublished: PUBLISHED,
    intro:
      "En la Biblia, la sanidad abarca más que el cuerpo. También incluye las heridas del corazón, el perdón, las relaciones rotas y la vida espiritual. Aquí tienes versículos de sanidad, una oración que puedes hacer hoy por ti o por alguien que amas y un paso sencillo.",
    verses: [
      {
        ref: "Isaías 53:5 (RV1909)",
        text: "Mas él herido fue por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados.",
        context: "Los cristianos leen aquí un anuncio de Cristo, que por su sacrificio nos reconcilia con Dios.",
      },
      {
        ref: "Jeremías 30:17 (RV1909)",
        text: "Mas yo haré venir sanidad para ti, y te sanaré de tus heridas, dice Jehová.",
        context: "Dios habló así a un pueblo herido. Restaurar es parte de su corazón.",
      },
      {
        ref: "Jeremías 17:14 (RV1909)",
        text: "Sáname, oh Jehová, y seré sano; sálvame, y seré salvo: porque tú eres mi alabanza.",
        context: "Una oración directa y sincera. La Biblia misma nos enseña que está bien pedirle sanidad a Dios.",
      },
      {
        ref: "Santiago 5:14–15 (RV1909)",
        text: "¿Está alguno enfermo entre vosotros? llame a los ancianos de la iglesia, y oren por él, ungiéndole con aceite en el nombre del Señor. Y la oración de fe salvará al enfermo, y el Señor lo levantará.",
        context: "No tienes que atravesar la enfermedad a solas. Dios también obra por medio de la comunidad que ora.",
      },
      {
        ref: "Salmo 103:2–3 (RV1909)",
        text: "Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios. El es quien perdona todas tus iniquidades, el que sana todas tus dolencias.",
        context: "El salmo pone el perdón y la sanidad uno al lado del otro: los dos vienen del mismo Dios.",
      },
    ],
    reflection:
      "Jesús sanó cuerpos, pero también tocó la vergüenza, la soledad, el temor y el duelo. Se acercó a los leprosos que todos evitaban y lloró ante la tumba de su amigo Lázaro.\n\nLa Biblia usa la palabra hebrea shalom, que significa paz y también plenitud. Esa clase de sanidad puede empezar aunque la situación física no cambie todavía.\n\nNo siempre sabemos cuándo ni cómo responderá Dios, y una enfermedad que continúa no significa que te falte fe. Orar y recibir atención médica van de la mano: sigue tu tratamiento y habla con tu médico antes de cambiarlo.",
    prayer:
      "Padre, vengo a ti porque necesito sanidad: [para mi cuerpo / para mi corazón / para la persona que amo]. Tú sabes exactamente qué está herido.\n\nTu Palabra dice que sanas a los quebrantados de corazón y vendas sus heridas. Creo en ti; ayúdame donde mi fe no alcanza.\n\nTe pido que toques lo que está enfermo, en la forma y en el tiempo que tú sabes. Guía a los médicos y a todos los que cuidan de mí o de los míos.\n\nY mientras espero, dame paz. Que tu presencia sea mi primer consuelo, incluso antes de ver un cambio. En el nombre de Jesús, amén.",
    actionStep:
      "Piensa en lo que más necesita sanidad hoy y ora con las palabras de Jeremías 17:14: “Sáname, oh Jehová, y seré sano”. Después pídele a alguien de confianza que ore contigo esta semana.",
    prayerCta: {
      text: "¿Estás orando por una enfermedad o una herida del corazón? Cuéntanos qué pasa y recibe una oración personal para esa situación.",
      buttonLabel: "Crear una oración de sanidad",
    },
    related: [LINK.sickParent, LINK.psalm23, LINK.strength, LINK.hope],
  },

  "psalm-23": {
    linkLabel: LINK.psalm23.label,
    title: "Salmo 23: texto y significado",
    description:
      "Lee el Salmo 23 completo en la Reina-Valera 1909, con una explicación sencilla de su significado y una oración de consuelo para momentos difíciles.",
    headings: { eyebrow: "Salmo de consuelo", prayer: "Oración basada en el Salmo 23" },
    datePublished: PUBLISHED,
    intro:
      "“Jehová es mi pastor; nada me faltará”. Muchas personas buscan el Salmo 23 junto a la cama de un hospital, en un funeral o en una noche sin dormir. No promete un camino fácil. Promete un Pastor que camina contigo en cada paso. Aquí tienes el salmo completo, su significado y una oración para el valle que estés cruzando.",
    verses: [],
    passage: { ref: "Salmo 23 (RV1909)", text: "1 Jehová es mi pastor; nada me faltará.\n2 En lugares de delicados pastos me hará yacer: junto a aguas de reposo me pastoreará.\n3 Confortará mi alma; guiaráme por sendas de justicia por amor de su nombre.\n4 Aunque ande en valle de sombra de muerte, no temeré mal alguno; porque tú estarás conmigo: tu vara y tu cayado me infundirán aliento.\n5 Aderezarás mesa delante de mí, en presencia de mis angustiadores: ungiste mi cabeza con aceite: mi copa está rebosando.\n6 Ciertamente el bien y la misericordia me seguirán todos los días de mi vida: y en la casa de Jehová moraré por largos días." },
    meaning:
      "La tradición atribuye este salmo a David, que fue pastor antes de ser rey. Él presenta a Dios como el pastor y a nosotros como las ovejas, que necesitan que alguien las lleve al alimento (los “delicados pastos”), al agua tranquila (las “aguas de reposo”) y a un lugar seguro. “Nada me faltará” no significa que tendrás todo lo que deseas, sino que Dios cuida de lo que de verdad necesitas.\n\nEl centro del salmo es el versículo 4: “Aunque ande en valle de sombra de muerte, no temeré mal alguno”. El valle es un lugar por el que se camina, no el destino. Y ahí algo cambia: David deja de hablar sobre Dios y empieza a hablarle a él, “porque tú estarás conmigo”. La vara y el cayado eran las herramientas del pastor para defender y guiar al rebaño.\n\nEl salmo no termina en la oscuridad, sino en una mesa servida y en una casa: “en la casa de Jehová moraré por largos días”.",
    reflection:
      "Sea cual sea tu valle (un duelo, un temor, una temporada que parece no terminar), el Salmo 23 no te pide fingir que hay luz. Te recuerda que no lo cruzas a solas. No tienes que sentir valentía; basta con dar el siguiente paso, porque el Pastor marca el ritmo.\n\nFíjate también en el versículo 6: el bien y la misericordia no son algo que debas perseguir. Son ellos los que te siguen “todos los días de mi vida”.",
    prayer:
      "Señor, tú eres mi pastor, y hoy camino por un valle que no elegí. Tú conoces la pérdida, el temor y la sombra que me acompaña cada mañana.\n\nGracias porque no me has dejado sin compañía. Llévame junto a aguas de reposo cuando mi mente no descansa, y conforta mi alma un día a la vez.\n\nAyúdame a recordar que este valle es un lugar de paso y que tu bien y tu misericordia me siguen también aquí. Amén.",
    actionStep:
      "Lee el Salmo 23 despacio y en voz alta. Detente en el versículo 4 y repite: “Tú estarás conmigo”. Hazlo otra vez cuando sientas que el valle no termina.",
    prayerCta: {
      text: "¿Estás pasando por una pérdida o un momento muy duro? Cuéntanos qué vives y recibe una oración personal de consuelo.",
      buttonLabel: "Crear una oración de consuelo",
    },
    related: [LINK.grief, LINK.psalm91, LINK.peace, LINK.hope, LINK.healing],
    faqs: [
      {
        question: "¿Qué significa “Jehová es mi pastor; nada me faltará”?",
        answer:
          "Significa que Dios cuida de ti como un buen pastor cuida de sus ovejas: te guía, te alimenta y te protege. No es una promesa de tener todo lo que quieres, sino de que él provee lo que de verdad necesitas. Otras Biblias en español dicen “El Señor es mi pastor”.",
      },
      {
        question: "¿Quién escribió el Salmo 23?",
        answer:
          "El título del salmo dice “Salmo de David”, y la tradición lo atribuye al rey David, que cuidó ovejas en su juventud (1 Samuel 16:11).",
      },
      {
        question: "¿Por qué en algunas Biblias católicas aparece como Salmo 22?",
        answer:
          "Porque la numeración griega y latina une los Salmos 9 y 10, así que muchos salmos llevan un número menos. Por eso puedes verlo escrito como Salmo 23 (22). Es el mismo salmo.",
      },
    ],
  },

  "psalm-91": {
    linkLabel: LINK.psalm91.label,
    title: "Salmo 91: texto y significado",
    description:
      "Lee el Salmo 91 completo en la Reina-Valera 1909, con una explicación sencilla de su significado y una oración de protección para ti y tu familia.",
    headings: { eyebrow: "Salmo de protección", prayer: "Oración de protección del Salmo 91" },
    datePublished: PUBLISHED,
    intro:
      "Cuando el miedo aprieta (un diagnóstico, un peligro, una noche en la que esperas lo peor), muchos creyentes vuelven al Salmo 91. No finge que el peligro no existe; te recuerda que Dios es más grande. Aquí tienes el salmo completo, lo que significa y una oración de protección.",
    verses: [],
    passage: { ref: "Salmo 91 (RV1909)", text: "1 El que habita al abrigo del Altísimo, morará bajo la sombra del Omnipotente.\n2 Diré yo a Jehová: Esperanza mía, y castillo mío; mi Dios, en él confiaré.\n3 Y él te librará del lazo del cazador: de la peste destruidora.\n4 Con sus plumas te cubrirá, y debajo de sus alas estarás seguro: escudo y adarga es su verdad.\n5 No tendrás temor de espanto nocturno, ni de saeta que vuele de día;\n6 Ni de pestilencia que ande en oscuridad, ni de mortandad que en medio del día destruya.\n7 Caerán a tu lado mil, y diez mil a tu diestra: mas a ti no llegará.\n8 Ciertamente con tus ojos mirarás, y verás la recompensa de los impíos.\n9 Porque tú has puesto a Jehová, que es mi esperanza, al Altísimo por tu habitación,\n10 No te sobrevendrá mal, ni plaga tocará tu morada.\n11 Pues que a sus ángeles mandará acerca de ti, que te guarden en todos tus caminos.\n12 En las manos te llevarán, porque tu pie no tropiece en piedra.\n13 Sobre el león y el basilisco pisarás; hollarás al cachorro del león y al dragón.\n14 Por cuanto en mí ha puesto su voluntad, yo también lo libraré: pondrélo en alto, por cuanto ha conocido mi nombre.\n15 Me invocará, y yo le responderé: con él estaré yo en la angustia: lo libraré, y le glorificaré.\n16 Saciarélo de larga vida, y mostraréle mi salud." },
    meaning:
      "El Salmo 91 trata de refugiarse en Dios. Su imagen central es la de un ave que cubre a sus crías: “Con sus plumas te cubrirá, y debajo de sus alas estarás seguro”. El salmista nombra los peligros de su mundo (la trampa del cazador, la peste, la guerra, las fieras) y a cada uno responde con la cercanía de Dios.\n\nAlgunas palabras de esta versión antigua necesitan explicación. Una “saeta” es una flecha, una “adarga” es un escudo y “mostraréle mi salud” quiere decir “le mostraré mi salvación”.\n\nEste salmo no es un amuleto ni una garantía de que nunca pasará nada malo. En la Biblia, personas fieles también sufrieron. El tentador incluso citó este salmo ante Jesús (Mateo 4:6), y él se negó a poner a prueba a Dios. La promesa es más profunda: Dios dice “con él estaré yo en la angustia” (v. 15), y ni siquiera la muerte puede separarnos de su amor (Romanos 8:38–39).",
    reflection:
      "Quizá no esquivas flechas, pero sabes cuál es tu “espanto nocturno”: la preocupación que te despierta a las tres de la mañana, la situación que no puedes controlar.\n\nEl salmo te invita a habitar “al abrigo del Altísimo”. Habitar es más que correr a Dios en una emergencia y luego irse; es hacer de él tu hogar. La protección de la que habla no es tanto un muro alrededor de tus circunstancias como Alguien a quien puedes volver cada día.",
    prayer:
      "Padre, tú eres mi esperanza y mi castillo, y hoy necesito recordarlo. Tú sabes a qué le tengo miedo y qué cosas no puedo resolver.\n\nCúbreme bajo tus alas, y cubre también a mi familia y a las personas que amo. Calma el temor que vuelve cada noche. Guárdanos al salir y al regresar.\n\nEnséñame a vivir cerca de ti todos los días, no solo cuando tengo miedo. Y pase lo que pase, sostenme en la verdad de que te pertenezco, en la vida y en la muerte. En el nombre de Jesús, amén.",
    actionStep:
      "Esta noche, antes de dormir, lee el Salmo 91 despacio y en voz alta. Detente en el versículo 4 y conviértelo en oración: “Cúbreme con tus plumas; que tu verdad sea mi escudo”. Deja la Biblia abierta donde la veas por la mañana.",
    prayerCta: {
      text: "¿Enfrentas un miedo o un peligro específico? Cuéntanos qué pasa y recibe una oración de protección para tu situación.",
      buttonLabel: "Crear una oración de protección",
    },
    related: [LINK.family, LINK.fear, LINK.psalm23, LINK.anxiety, LINK.strength],
    faqs: [
      {
        question: "¿Para qué sirve el Salmo 91?",
        answer:
          "Muchos creyentes lo oran cuando sienten miedo, ante un peligro, antes de dormir o por la protección de su familia. No es una fórmula mágica, sino una manera de recordar que Dios es refugio y de poner la confianza en él.",
      },
      {
        question: "¿Qué significa “El que habita al abrigo del Altísimo”?",
        answer:
          "“Abrigo” quiere decir refugio. Habla de alguien que vive cerca de Dios y confía en él cada día, no solo en las emergencias. “Morará bajo la sombra del Omnipotente” describe descansar bajo su protección.",
      },
      {
        question: "¿Por qué en algunas Biblias católicas aparece como Salmo 90?",
        answer:
          "Porque la numeración griega y latina une los Salmos 9 y 10, así que muchos salmos llevan un número menos. Por eso puedes verlo escrito como Salmo 91 (90). Es el mismo salmo.",
      },
    ],
  },

  "bible-verses-for-grief": {
    linkLabel: LINK.grief.label,
    title: "Versículos para el duelo",
    description:
      "Versículos de consuelo para el duelo, una oración por la pérdida de un ser querido y un devocional corto. Dios está cerca de quien tiene el corazón roto.",
    headings: {
      eyebrow: "Biblia y duelo",
      verses: "Versículos bíblicos para el duelo",
      prayer: "Oración por la pérdida de un ser querido",
    },
    datePublished: PUBLISHED,
    intro:
      "El duelo no avanza en línea recta ni tiene una fecha límite. Tanto si la pérdida es reciente como si llevas meses cargándola en silencio, la Biblia no te apura ni le quita importancia a tu dolor. Aquí tienes versículos de consuelo, una oración para cuando faltan las palabras y un paso pequeño para hoy.",
    verses: [
      {
        ref: "Salmo 34:18 (RV1909)",
        text: "Cercano está Jehová a los quebrantados de corazón; y salvará a los contritos de espíritu.",
        context: "Dios no se aleja de quien sufre. Es ahí donde el salmo dice que está cerca.",
      },
      {
        ref: "Mateo 5:4 (RV1909)",
        text: "Bienaventurados los que lloran: porque ellos recibirán consolación.",
        context: "Jesús llama bienaventurados a los que lloran. Tus lágrimas no son falta de fe.",
      },
      {
        ref: "Juan 11:25 (RV1909)",
        text: "Dícele Jesús: Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá.",
        context: "Jesús le dijo esto a Marta cuando acababa de perder a su hermano Lázaro.",
      },
      {
        ref: "Salmo 147:3 (RV1909)",
        text: "El sana a los quebrantados de corazón, y liga sus heridas.",
        context: "“Liga” quiere decir venda. Sanar de una pérdida toma tiempo, y Dios lo hace con cuidado.",
      },
      {
        ref: "Apocalipsis 21:4 (RV1909)",
        text: "Y limpiará Dios toda lágrima de los ojos de ellos; y la muerte no será más; y no habrá más llanto, ni clamor, ni dolor: porque las primeras cosas son pasadas.",
        context: "El dolor es real, pero no es para siempre. Esta es la promesa del final de la historia.",
      },
    ],
    prayer:
      "Padre, estoy de duelo, y hay días en que el peso parece más de lo que puedo cargar. Tú sabes a quién perdí y conoces el vacío que dejó: las conversaciones que ya no tendremos, las costumbres que compartíamos y la tristeza que llega cuando menos la espero.\n\nGracias porque estás cerca de los que tienen el corazón roto. Consuélame donde nadie más puede llegar. Ayúdame a no avergonzarme de cuánto me duele ni de cuánto tiempo necesito para sanar.\n\nSostén mi esperanza cuando yo no pueda. Recuérdame que la muerte no tiene la última palabra.\n\nHasta el día en que ya no haya llanto, sé mi consuelo y mi fuerza, una mañana a la vez. En el nombre de Jesús, amén.",
    actionStep:
      "No lo cargues hoy en silencio. Di en voz alta el nombre de la persona que perdiste y cuéntale a Dios cómo estás, aunque solo puedas decir: “Me duele”. Después lee despacio el Salmo 34:18.",
    devotional: {
      heading: "Devocional de 5 minutos: Jesús también lloró",
      passage: { ref: "Juan 11:33–35 (RV1909)", text: "Jesús entonces, como la vio llorando, y a los Judíos que habían venido juntamente con ella llorando, se conmovió en espíritu, y turbóse, Y dijo: ¿Dónde le pusisteis? Dícenle: Señor, ven, y ve. Y lloró Jesús." },
      reflection:
        "Jesús estaba a punto de resucitar a Lázaro. Sabía cómo terminaría ese día, y aun así lloró. No regañó a las hermanas por su tristeza ni las apuró para que se sintieran mejor. Primero las acompañó en su dolor.\n\nAsí se acerca Dios a tu duelo. No te mira de lejos esperando que lo superes. Llorar no es falta de fe: es algo que Jesús mismo hizo.",
      question: "¿En qué parte de tu duelo necesitas recordar hoy que Dios te acompaña sin apurarte?",
    },
    reflectionQuestions: {
      heading: "Para reflexionar o conversar",
      questions: [
        "¿Qué recuerdo de tu ser querido te da más consuelo hoy?",
        "¿Dónde has sentido la cercanía de Dios en este tiempo, o dónde has sentido su ausencia?",
        "¿Qué te gustaría que los demás entendieran sobre lo que estás viviendo?",
      ],
    },
    discussionGuide: {
      heading: "Para grupos pequeños y familias",
      text: "Si viven esta pérdida en familia o en grupo, lean los versículos y la oración en voz alta. Después, dejen que cada persona responda una de las preguntas, si quiere, sin corregirla ni apurarla. No se trata de arreglar la tristeza de nadie, sino de acompañarse.\n\nSi pasa el tiempo y el dolor no deja vivir el día a día, un consejero o un grupo de apoyo para el duelo puede ser de gran ayuda.",
    },
    prayerCta: {
      text: "¿Quieres una oración para tu pérdida? Cuéntanos a quién extrañas y qué momentos son los más difíciles, y recibe palabras escritas para ti.",
      buttonLabel: "Crear una oración para mi duelo",
    },
    related: [LINK.psalm23, LINK.loneliness, LINK.depression, LINK.hope],
  },

  "bible-verses-for-depression": {
    linkLabel: LINK.depression.label,
    title: "Versículos para la depresión",
    description:
      "Versículos de la Biblia para la depresión y la tristeza profunda, una oración sencilla y un paso pequeño para hoy. Dios está cerca y hay ayuda para ti.",
    headings: {
      eyebrow: "Biblia y depresión",
      verses: "Versículos bíblicos para la depresión",
      prayer: "Oración para la depresión",
    },
    datePublished: PUBLISHED,
    intro:
      "Si hoy todo se siente pesado, queremos decirte dos cosas: hay ayuda para ti, y sentirte así no significa que tu fe haya fallado. La Biblia está llena de personas que sufrieron y se lo dijeron a Dios con sinceridad. Aquí tienes versículos para leer sin prisa, una oración para cuando no encuentras palabras y un paso pequeño.\n\nSi estás pensando en quitarte la vida o sientes que corres peligro, no esperes: llama ahora a la línea de crisis o al número de emergencia de tu país, o pídele a alguien de confianza que se quede contigo.",
    verses: [
      {
        ref: "Salmo 34:18 (RV1909)",
        text: "Cercano está Jehová a los quebrantados de corazón; y salvará a los contritos de espíritu.",
        context: "Aunque lo sientas lejos, el salmo dice que Dios está cerca de quien tiene el corazón roto.",
      },
      {
        ref: "Salmo 42:11 (RV1909)",
        text: "¿Por qué te abates, oh alma mía, y por qué te conturbas en mí? Espera a Dios; porque aun le tengo de alabar.",
        context: "El salmista le habla con sinceridad a su propia alma abatida. La fe y la tristeza pueden vivir en el mismo corazón.",
      },
      {
        ref: "Isaías 43:2 (RV1909)",
        text: "Cuando pasares por las aguas, yo seré contigo; y por los ríos, no te anegarán.",
        context: "“Anegar” es ahogar. Dios no promete que no habrá aguas profundas, sino que estará contigo en ellas.",
      },
      {
        ref: "Mateo 11:28 (RV1909)",
        text: "Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.",
        context: "La invitación sigue en pie aunque lo único que puedas llevarle sea tu cansancio.",
      },
    ],
    reflection:
      "La depresión no es una señal de poca fe. El profeta Elías, después de una gran victoria, llegó a decirle a Dios: “Baste ya”. Dios no lo regañó. Lo dejó dormir y le dio de comer, dos veces, antes de pedirle que siguiera su camino (1 Reyes 19:4–8).\n\nLa depresión es una condición de salud que se puede tratar. Hablar con un médico o un psicólogo, ir a terapia o tomar un medicamento recetado no va en contra de la fe. Muchas veces Dios nos ayuda por medio de otras personas, y dejarlas entrar es un paso valiente.",
    prayer:
      "Padre, siento un cansancio que no sé explicar. Hay días en que hasta lo más sencillo me pesa. Tú ves la tristeza que escondo y los pensamientos que me desgastan.\n\nEncuéntrame aquí con tu misericordia. Recuérdame que no soy una carga para ti y que mi vida importa, incluso cuando no puedo sentirlo.\n\nDame fuerzas para hoy, no para todos los días que vienen. Rodéame de personas pacientes y buenas, y ayúdame a recibir apoyo, descanso y tratamiento sin vergüenza.\n\nSeñor, cuando la esperanza se sienta lejos, sostenla por mí. Quédate cerca en la oscuridad y recuérdame que este no es el final de mi historia. En el nombre de Jesús, amén.",
    actionStep:
      "Dile hoy a una persona de confianza cómo estás de verdad. No necesitas las palabras perfectas: “No estoy bien y necesito hablar” es suficiente para empezar.",
    devotional: {
      heading: "Devocional de 5 minutos para un día pesado",
      passage: { ref: "Lamentaciones 3:22–23 (RV1909)", text: "Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad." },
      reflection:
        "Quien escribió esto sufría de verdad: el libro se llama Lamentaciones. En medio de esa oscuridad dice algo sorprendente: “no somos consumidos”. El dolor es real, pero la misericordia de Dios no se acaba.\n\nFíjate en que esas misericordias son nuevas “cada mañana”. No tienes que cargar hoy con todos los días que vienen. Basta con recibir la ayuda de hoy, y mañana habrá más.",
      question: "¿Qué ayuda necesitas pedirle a Dios, y a otra persona, solo para el día de hoy?",
    },
    discussionGuide: {
      heading: "Si acompañas a alguien con depresión",
      text: "Tu presencia tranquila vale más que cualquier respuesta. Escucha sin corregir ni apurar, y pregunta: “¿Cómo puedo ayudarte esta semana?”. Ofrécete para acompañar a la persona a una cita o a buscar un profesional.\n\nSi habla de no querer vivir, tómalo en serio. Pregúntale directamente si está pensando en quitarse la vida, quédate con ella y busquen ayuda de inmediato en una línea de crisis o en los servicios de emergencia.",
    },
    prayerCta: {
      text: "¿Quieres una oración para lo que estás viviendo hoy? Cuéntanos lo que quieras, con pocas o muchas palabras, y recibe una oración personal.",
      buttonLabel: "Crear una oración para mí",
    },
    related: [LINK.hope, LINK.loneliness, LINK.anxiety, LINK.psalm23],
    faqs: [
      {
        question: "¿Qué dice la Biblia sobre la depresión?",
        answer:
          "La Biblia no usa la palabra “depresión” como la usamos hoy, pero muestra a personas de fe en una profunda tristeza, como Elías (1 Reyes 19) y los autores de varios salmos. En esos pasajes, Dios escucha, acompaña y cuida. El Salmo 34:18 dice: “Cercano está Jehová a los quebrantados de corazón”.",
      },
      {
        question: "¿Es pecado tener depresión?",
        answer:
          "No. La depresión es una condición de salud, no una falta moral ni una prueba de poca fe. Necesita cuidado y tratamiento, igual que otras enfermedades.",
      },
      {
        question: "¿Puedo orar y también ir al psicólogo o tomar medicamentos?",
        answer:
          "Sí. La oración y la atención profesional pueden ir juntas. Si ya tienes un tratamiento, no lo dejes ni lo cambies sin hablar con tu médico.",
      },
    ],
  },

  "bible-verses-for-loneliness": {
    linkLabel: LINK.loneliness.label,
    title: "Versículos para la soledad",
    description:
      "Versículos de la Biblia para la soledad, una oración y un paso sencillo para cuando sientes que nadie te ve. Dios promete estar contigo todos los días.",
    headings: {
      eyebrow: "Biblia y soledad",
      verses: "Versículos bíblicos para la soledad",
      prayer: "Oración para la soledad",
    },
    datePublished: PUBLISHED,
    intro:
      "La soledad puede doler en una casa vacía o en medio de mucha gente. A veces llega al mudarse lejos de la familia, después de una pérdida o sin una razón clara. La Biblia responde con una promesa que se repite de principio a fin: Dios está contigo. Aquí tienes versículos, una oración y un paso sencillo para acercarte a otros.",
    verses: [
      {
        ref: "Deuteronomio 31:8 (RV1909)",
        text: "Y Jehová es el que va delante de ti; él será contigo, no te dejará, ni te desamparará; no temas, ni te intimides.",
        context: "Dios no solo te acompaña: también va delante de ti.",
      },
      {
        ref: "Salmo 27:10 (RV1909)",
        text: "Aunque mi padre y mi madre me dejaran, Jehová con todo me recogerá.",
        context: "“Con todo” significa aun así. Aunque falten las personas más cercanas, Dios te recibe.",
      },
      {
        ref: "Salmo 68:6 (RV1909)",
        text: "El Dios que hace habitar en familia los solos.",
        context: "Dios se fija en quien está solo y quiere darle un lugar donde pertenecer.",
      },
      {
        ref: "Mateo 28:20 (RV1909)",
        text: "He aquí, yo estoy con vosotros todos los días, hasta el fin del mundo.",
        context: "Con estas palabras termina el Evangelio de Mateo: una promesa para todos los días.",
      },
      {
        ref: "Salmo 25:16 (RV1909)",
        text: "Mírame, y ten misericordia de mí; porque estoy solo y afligido.",
        context: "La Biblia le pone palabras a la soledad. Puedes decirle a Dios exactamente cómo te sientes.",
      },
    ],
    reflection:
      "Estar a solas y sentir soledad no son lo mismo. Un rato a solas puede dar descanso; la soledad se siente como una ausencia. Dios está tan presente en un cuarto vacío como en una iglesia llena, y recordarlo puede aliviar parte del peso.\n\nPero Dios también nos hizo para vivir con otros, y muchas veces responde a la soledad por medio de personas. Por eso el camino tiene dos partes: apoyarte en él y atreverte a buscar a alguien. Si la soledad dura mucho o viene con una tristeza que no se va, cuéntaselo a un médico, a un consejero o a tu pastor.",
    prayer:
      "Padre, hoy la soledad me pesa. Tú conoces mi deseo de que alguien me vea, me escuche y me quiera.\n\nGracias porque prometiste no dejarme ni desampararme. Ayúdame a sentir que estás cerca, aquí mismo, en este silencio.\n\nLlévame a un lugar donde pueda pertenecer. Pon en mi camino a personas buenas y dame valor para buscarlas en lugar de esconderme. Muéstrame también a quién puedo acompañar yo.\n\nMientras tanto, sé tú mi compañía. En el nombre de Jesús, amén.",
    actionStep:
      "Da hoy un paso pequeño hacia alguien: manda un mensaje a una persona con la que hace tiempo no hablas, acepta una invitación o llama a un familiar. Después cuéntale a Dios en dos minutos cómo te sientes.",
    prayerCta: {
      text: "¿Te sientes así por algo en especial? Cuéntanos qué estás viviendo y recibe una oración personal.",
      buttonLabel: "Crear una oración para la soledad",
    },
    related: [LINK.depression, LINK.grief, LINK.hope, LINK.peace],
  },

  "prayer-for-protection-over-my-family": {
    linkLabel: LINK.family.label,
    title: "Oración de protección para mi familia",
    description:
      "Una oración de protección para tu familia, tus hijos y tu hogar, con versículos de la Biblia sobre el cuidado de Dios y un paso sencillo para esta noche.",
    headings: {
      eyebrow: "Biblia y familia",
      verses: "Versículos de protección para la familia",
      prayer: "Oración de protección para mi familia",
    },
    datePublished: PUBLISHED,
    intro:
      "Cuando amas a tu familia quieres protegerla, y también te preocupas, porque no puedes cuidar cada camino que recorren ni cada decisión que toman. Lo que sí puedes hacer es ponerlos cada día en las manos de Dios. Aquí tienes versículos sobre su cuidado, una oración por tu hogar y un paso sencillo.",
    verses: [
      {
        ref: "Salmo 121:7–8 (RV1909)",
        text: "Jehová te guardará de todo mal: él guardará tu alma. Jehová guardará tu salida y tu entrada, desde ahora y para siempre.",
        context: "Dios cuida las salidas y los regresos de cada día, también cuando tú no puedes estar.",
      },
      {
        ref: "Números 6:24–26 (RV1909)",
        text: "Jehová te bendiga, y te guarde: Haga resplandecer Jehová su rostro sobre ti, y haya de ti misericordia: Jehová alce a ti su rostro, y ponga en ti paz.",
        context: "Es la bendición que Dios les dio a los sacerdotes para su pueblo. Puedes decirla sobre tus hijos.",
      },
      {
        ref: "Proverbios 18:10 (RV1909)",
        text: "Torre fuerte es el nombre de Jehová: a él correrá el justo, y será levantado.",
        context: "“Levantado” aquí significa puesto a salvo, en un lugar alto. La seguridad está en Dios, no solo en nuestra vigilancia.",
      },
      {
        ref: "Isaías 54:13 (RV1909)",
        text: "Y todos tus hijos serán enseñados de Jehová; y multiplicará la paz de tus hijos.",
        context: "Dios se ocupa también del corazón y de la paz de los hijos, no solo de su seguridad física.",
      },
      {
        ref: "2 Tesalonicenses 3:3 (RV1909)",
        text: "Mas fiel es el Señor, que os confirmará y guardará del mal.",
        context: "“Confirmará” quiere decir que los hará firmes. Nuestra confianza se apoya en la fidelidad de Dios.",
      },
    ],
    reflection:
      "Orar por la protección de tu familia no es un escudo mágico. Las familias de fe también pasan por momentos duros. Lo que hace esta oración es llevar a los tuyos de tus manos, que no alcanzan para todo, a las manos de quien los ama aún más que tú.\n\nEse cambio importa, porque el miedo a todo lo que podría pasar puede adueñarse de un hogar. Ora, toma las medidas prudentes que estén a tu alcance y vuelve a entregárselos a Dios cada vez que la preocupación regrese.\n\nSi alguien de tu familia corre peligro en casa o fuera de ella, busca ayuda de inmediato con las autoridades o los servicios de emergencia. Pedir ayuda también es proteger.",
    prayer:
      "Padre, pongo a mi familia en tus manos. Tú conoces a cada uno por su nombre: [di aquí sus nombres].\n\nGuarda su salida y su entrada, su cuerpo y su corazón. Protégelos del mal que veo y del que no veo. Donde yo no pueda estar, quédate tú.\n\nCuida a los que están lejos y a los que viajan. Danos sabiduría para tomar buenas decisiones y personas buenas a nuestro alrededor.\n\nCalma en mí el miedo que quiere controlarlo todo. Acércanos a ti y que tu paz descanse sobre nuestro hogar. En el nombre de Jesús, amén.",
    actionStep:
      "Esta noche ora por cada persona de tu familia por su nombre, en voz alta si puedes. Hazlo costumbre: una bendición de un minuto en la puerta, en la mesa o antes de dormir.",
    prayerCta: {
      text: "¿Te preocupa algo específico de tu familia? Cuéntanos qué pasa y recibe una oración de protección para esa situación.",
      buttonLabel: "Crear una oración por mi familia",
    },
    related: [LINK.psalm91, LINK.psalm121, LINK.marriage, LINK.provision],
  },

  "prayer-for-a-struggling-marriage": {
    linkLabel: LINK.marriage.label,
    title: "Oración por un matrimonio en crisis",
    description:
      "Una oración por un matrimonio en crisis, versículos de la Biblia sobre el amor y el perdón y un paso sencillo para acercarse de nuevo.",
    headings: {
      eyebrow: "Biblia y matrimonio",
      verses: "Versículos bíblicos para el matrimonio",
      prayer: "Oración por mi matrimonio",
    },
    datePublished: PUBLISHED,
    intro:
      "Hay temporadas en que el matrimonio se parece más a sobrevivir bajo el mismo techo que a caminar juntos: la distancia, las mismas discusiones, el amor escondido debajo del cansancio. No necesitas tenerlo todo resuelto para llevárselo a Dios. Aquí tienes versículos, una oración y un paso sencillo.\n\nEsta página habla de problemas difíciles, no de violencia. Si tu pareja te golpea, te amenaza o te controla, tu seguridad es lo primero: busca a alguien de confianza o llama a una línea de ayuda o a los servicios de emergencia de tu país.",
    verses: [
      {
        ref: "1 Corintios 13:4–5 (RV1909)",
        text: "La caridad es sufrida, es benigna; la caridad no tiene envidia, la caridad no hace sinrazón, no se ensancha; No es injuriosa, no busca lo suyo, no se irrita, no piensa el mal.",
        context: "En esta versión, “caridad” significa amor y “sufrida” significa paciente. Pablo describe el amor como algo que se practica cada día.",
      },
      {
        ref: "Eclesiastés 4:9–10 (RV1909)",
        text: "Mejores son dos que uno; porque tienen mejor paga de su trabajo. Porque si cayeren, el uno levantará a su compañero: mas ¡ay del solo! que cuando cayere, no habrá segundo que lo levante.",
        context: "Dos personas pueden levantarse la una a la otra. Un mal momento también puede ser una oportunidad para hacerlo.",
      },
      {
        ref: "Efesios 4:2–3 (RV1909)",
        text: "Con toda humildad y mansedumbre, con paciencia soportando los unos a los otros en amor; Solícitos a guardar la unidad del Espíritu en el vínculo de la paz.",
        context: "La unidad se cuida con humildad y paciencia de los dos lados. “Soportar” aquí es tenerse paciencia, no aguantar maltrato.",
      },
      {
        ref: "Efesios 4:32 (RV1909)",
        text: "Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos a los otros, como también Dios os perdonó en Cristo.",
        context: "El perdón abre una puerta. La confianza se reconstruye después, con el tiempo y con hechos.",
      },
    ],
    reflection:
      "Es fácil repasar la lista de errores del otro. Cuesta más preguntarse: “¿Qué me toca a mí?”. Esa pregunta no te hace responsable de todo, pero sí te da un lugar por donde empezar.\n\nTampoco tienen que hacerlo sin ayuda. Un consejero matrimonial, un pastor o un sacerdote con experiencia puede ayudarlos a escucharse de nuevo. Buscar apoyo a tiempo no es un fracaso.\n\nOrar por tu matrimonio no garantiza lo que decidirá la otra persona. Sí te permite caminar con Dios en medio de esto, con honestidad y con esperanza.",
    prayer:
      "Padre, mi matrimonio está pasando por un momento difícil, y hay días en que no sé cómo acortar la distancia entre nosotros. Tú conoces cada palabra que nos dijimos y cada herida que llevamos.\n\nAblanda mi corazón donde se ha endurecido. Dame paciencia cuando siento que ya no me queda. Donde hay amargura, trae perdón. Donde hay silencio, abre un camino para volver a hablar.\n\nDanos sabiduría para pedir ayuda y humildad para recibirla. Sana lo que no podemos sanar por nuestra cuenta.\n\nMuéstrame qué me toca cambiar a mí, y empieza por ahí. En el nombre de Jesús, amén.",
    actionStep:
      "Antes de repasar otra vez los errores de tu pareja, lee 1 Corintios 13:4–5 y pregúntale a Dios en qué puedes crecer tú esta semana. Después da un paso pequeño hoy: un gracias sincero, una disculpa o diez minutos juntos sin teléfonos.",
    prayerCta: {
      text: "¿Qué está pasando en tu matrimonio? Cuéntanos lo que quieras compartir y recibe una oración basada en la Biblia para su situación.",
      buttonLabel: "Crear una oración por mi matrimonio",
    },
    related: [LINK.forgiveness, LINK.family, LINK.peace, LINK.hope],
  },

  "prayer-for-financial-provision": {
    linkLabel: LINK.provision.label,
    title: "Oración por provisión económica",
    description:
      "Una oración por provisión económica para cuando el dinero no alcanza, versículos de la Biblia sobre el cuidado de Dios y un paso práctico para hoy.",
    headings: {
      eyebrow: "Biblia y finanzas",
      verses: "Versículos bíblicos sobre la provisión de Dios",
      prayer: "Oración por provisión económica",
    },
    datePublished: PUBLISHED,
    intro:
      "La preocupación por el dinero se mete en todo: las cuentas a medianoche, el susto cuando llega una factura, la vergüenza de no estar donde esperabas. Dios no es ajeno a eso, y pasar por dificultades no significa que lo hayas decepcionado. Aquí tienes versículos sobre su provisión, una oración para cuando el dinero no alcanza y un paso práctico.",
    verses: [
      {
        ref: "Mateo 6:26 (RV1909)",
        text: "Mirad las aves del cielo, que no siembran, ni siegan, ni allegan en alfolíes; y vuestro Padre celestial las alimenta. ¿No sois vosotros mucho mejores que ellas?",
        context: "“Alfolíes” son graneros. Si Dios alimenta a las aves, tampoco se ha olvidado de ti.",
      },
      {
        ref: "Mateo 6:33 (RV1909)",
        text: "Mas buscad primeramente el reino de Dios y su justicia, y todas estas cosas os serán añadidas.",
        context: "Jesús habla aquí de comida, bebida y ropa: lo necesario para vivir. Nos invita a poner a Dios primero y a confiar en su cuidado.",
      },
      {
        ref: "Filipenses 4:19 (RV1909)",
        text: "Mi Dios, pues, suplirá todo lo que os falta conforme a sus riquezas en gloria en Cristo Jesús.",
        context: "Pablo escribió esto para dar gracias a una iglesia que lo había ayudado con dinero. Dios suele proveer por medio de otras personas.",
      },
      {
        ref: "Hebreos 13:5 (RV1909)",
        text: "Sean las costumbres vuestras sin avaricia; contentos de lo presente; porque él dijo: No te desampararé, ni te dejaré.",
        context: "La razón para estar tranquilos no es cuánto tenemos, sino quién no nos deja.",
      },
      {
        ref: "Mateo 6:11 (RV1909)",
        text: "Danos hoy nuestro pan cotidiano.",
        context: "Jesús nos enseñó a pedir lo de hoy. Está bien orar por algo tan concreto como la comida.",
      },
    ],
    reflection:
      "Dios promete cuidar de nosotros, no hacernos ricos. El mismo Pablo que escribió “suplirá todo lo que os falta” también pasó hambre y necesidad (Filipenses 4:12). La falta de dinero no es un castigo ni una señal de poca fe.\n\nConfiar en Dios y actuar van juntos: hacer un presupuesto, hablar con quien le debes, buscar trabajo o pedir ayuda a tu iglesia o a una organización de tu comunidad.\n\nCuídate de quien te prometa dinero o un milagro económico a cambio de una ofrenda. El cuidado de Dios no se compra.",
    prayer:
      "Padre, las cuentas no salen y la preocupación me sigue hasta la noche. Tú sabes exactamente cuánto debo, qué me falta y qué me da miedo.\n\nGracias porque cuidas hasta de las aves. Danos hoy nuestro pan de cada día. Provee lo que mi familia necesita: trabajo, alimento, un techo y salud.\n\nDame sabiduría para usar bien lo que tengo, valor para hablar con sinceridad de mis deudas y humildad para aceptar ayuda.\n\nCalma la angustia que me dice que todo depende de mí. Ayúdame a buscarte primero, y cuando tenga más de lo necesario, haz que me acuerde de compartir. En el nombre de Jesús, amén.",
    actionStep:
      "Escribe la cantidad que más te preocupa y, debajo, Filipenses 4:19. Luego da hoy un paso práctico: una conversación sincera, un pago pequeño o una lista de tus gastos del mes.",
    prayerCta: {
      text: "¿Hay una deuda, una factura o un gasto que te quita el sueño? Cuéntanos qué enfrentas y recibe una oración para tu situación.",
      buttonLabel: "Crear una oración por provisión",
    },
    related: [LINK.anxiety, LINK.family, LINK.peace, LINK.hope],
    faqs: [
      {
        question: "¿Está bien pedirle dinero a Dios?",
        answer:
          "Sí, puedes pedirle lo que necesitas con toda confianza. Jesús enseñó a orar: “Danos hoy nuestro pan cotidiano” (Mateo 6:11). La Biblia también invita a estar contentos con lo que tenemos y a no poner el corazón en el dinero (Hebreos 13:5).",
      },
      {
        question: "¿Qué significa “Mi Dios, pues, suplirá todo lo que os falta”?",
        answer:
          "Es una frase de Filipenses 4:19. Pablo se la escribe a una iglesia generosa que lo había ayudado, y les asegura que Dios cuidará también de ellos. Habla de necesidades, no de lujos ni de riqueza garantizada.",
      },
    ],
  },

  "new-year": {
    linkLabel: LINK.newYear.label,
    title: "Oración de Año Nuevo 2027 y versículos",
    description:
      "Oración de Año Nuevo 2027, una oración de fin de año para dar gracias, una oración corta en familia y versículos de la Biblia para empezar de nuevo.",
    headings: {
      eyebrow: "Biblia y Año Nuevo",
      verses: "Versículos bíblicos para el Año Nuevo",
      prayer: "Oración para recibir el Año Nuevo",
    },
    datePublished: PUBLISHED,
    intro:
      "El Año Nuevo nos invita a soltar lo que quedó atrás y a mirar lo que viene. A veces llega con ilusión, a veces con preocupación, y muchas veces con las dos cosas. Aquí tienes versículos para empezar de nuevo, una oración de fin de año, otra corta para hacer en familia a la medianoche y una oración para poner el 2027 en las manos de Dios.",
    verses: [
      {
        ref: "Isaías 43:18–19 (RV1909)",
        text: "No os acordéis de las cosas pasadas, ni traigáis a memoria las cosas antiguas. He aquí que yo hago cosa nueva: presto saldrá a luz: ¿no la sabréis? Otra vez pondré camino en el desierto, y ríos en la soledad.",
        context: "“Soledad” aquí es un lugar desierto. Dios puede abrir camino donde hoy no ves ninguno.",
      },
      {
        ref: "Lamentaciones 3:22–23 (RV1909)",
        text: "Es por la misericordia de Jehová que no somos consumidos, porque nunca decayeron sus misericordias. Nuevas son cada mañana; grande es tu fidelidad.",
        context: "La misericordia de Dios no se renueva solo en enero. Llega cada mañana del año.",
      },
      {
        ref: "Salmo 90:12 (RV1909)",
        text: "Enséñanos de tal modo a contar nuestros días, que traigamos al corazón sabiduría.",
        context: "“Contar nuestros días” es recordar que el tiempo es un regalo y pedir sabiduría para vivirlo bien.",
      },
      {
        ref: "2 Corintios 5:17 (RV1909)",
        text: "De modo que si alguno está en Cristo, nueva criatura es: las cosas viejas pasaron; he aquí todas son hechas nuevas.",
        context: "El comienzo más profundo no es un propósito de enero, sino la vida nueva que Dios da en Cristo.",
      },
      {
        ref: "Filipenses 3:13–14 (RV1909)",
        text: "Hermanos, yo mismo no hago cuenta de haberlo ya alcanzado; pero una cosa hago: olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, Prosigo al blanco, al premio de la soberana vocación de Dios en Cristo Jesús.",
        context: "“Blanco” es la meta. Pablo no hace una lista de diez propósitos: “una cosa hago”.",
      },
      {
        ref: "Jeremías 29:11 (RV1909)",
        text: "Porque yo sé los pensamientos que tengo acerca de vosotros, dice Jehová, pensamientos de paz, y no de mal, para daros el fin que esperáis.",
        context: "Dios le habló así a un pueblo en el exilio. No prometía un año fácil, sino un futuro con él.",
      },
      {
        ref: "Proverbios 3:5–6 (RV1909)",
        text: "Fíate de Jehová de todo tu corazón, y no estribes en tu prudencia. Reconócelo en todos tus caminos, y él enderezará tus veredas.",
        context: "“No estribes” quiere decir no te apoyes. Un buen consejo para un año que todavía no conoces.",
      },
      {
        ref: "Salmo 121:8 (RV1909)",
        text: "Jehová guardará tu salida y tu entrada, desde ahora y para siempre.",
        context: "Una promesa para cada salida y cada regreso, de enero a diciembre.",
      },
    ],
    contentSections: [
      {
        kind: "prose",
        heading: "Oración de fin de año para dar gracias",
        body: "Padre, gracias por este año que termina. Gracias por los días buenos, por las personas que me acompañaron, por el pan en la mesa y por cada vez que me cuidaste sin que yo me diera cuenta.\n\nTe entrego también lo que dolió: las pérdidas, los planes que no salieron y las palabras que quisiera no haber dicho. Perdóname por mis errores y ayúdame a perdonar a quienes me hirieron.\n\nHasta aquí nos ayudaste, Señor. Cierro este año con gratitud y lo dejo en tus manos. En el nombre de Jesús, amén.",
        callout:
          "“Hasta aquí nos ayudó Jehová” (1 Samuel 7:12, RV1909). Samuel levantó una piedra para que el pueblo recordara la ayuda de Dios. Tú puedes escribir tres cosas por las que das gracias este año.",
      },
      {
        kind: "prose",
        heading: "Oración corta de Año Nuevo para la familia",
        body: "Señor, gracias por permitirnos llegar juntos a este nuevo año. Bendice nuestro hogar en 2027. Danos salud, trabajo, paz y paciencia para querernos bien. Cuida a los que están lejos y consuela a quienes hoy extrañan a alguien. Ve delante de nosotros cada día. En el nombre de Jesús, amén.",
        callout:
          "Pueden leerla a la medianoche, antes de los abrazos o alrededor de la mesa. Si hay niños, dejen que cada uno diga una cosa por la que quiere dar gracias.",
      },
      {
        kind: "prose",
        heading: "Propósitos de Año Nuevo que acercan a Dios",
        body: "Muchos propósitos se apoyan solo en la fuerza de voluntad, y por eso se acaban pronto. En lugar de una lista larga, elige uno o dos pasos pequeños: leer un Evangelio completo, orar cinco minutos antes de mirar el teléfono, aprender un versículo al mes, visitar o llamar a alguien que está solo, o dar el primer paso para perdonar.\n\nSi un día fallas, no has arruinado el año. Las misericordias de Dios “nuevas son cada mañana”, también en febrero.",
      },
      {
        kind: "moodVerses",
        heading: "Elige una palabra para tu año",
        intro:
          "Algunas personas escogen una sola palabra para orar con ella todo el año. Elige la que más necesites, busca su versículo y ponla donde la veas cada día.",
        groups: [
          { mood: "Esperanza", ref: "Romanos 15:13", note: "Para cuando el futuro se ve incierto y necesitas recordar que Dios sigue obrando." },
          { mood: "Confianza", ref: "Proverbios 3:5", note: "Para las decisiones que no puedes controlar por completo." },
          { mood: "Paz", ref: "Isaías 26:3", note: "Para una mente cansada de preocuparse." },
          { mood: "Valor", ref: "Josué 1:9", note: "Para empezar algo nuevo, aunque dé miedo." },
          { mood: "Gratitud", ref: "Salmo 103:2", note: "Para no olvidar lo bueno que Dios ya ha hecho." },
          { mood: "Gozo", ref: "Nehemías 8:10", note: "Para sacar fuerzas de la alegría que viene de Dios." },
        ],
      },
    ],
    reflection:
      "Un año nuevo no es un examen. No tienes que cruzar la medianoche cargando cada error del año pasado ni prometer que ahora sí lo harás todo bien.\n\nLa Biblia pone el comienzo en otro lugar: en la misericordia de Dios, que se renueva cada mañana, hayas cumplido o no tus propósitos. Por eso puedes mirar lo que viene con honestidad, tanto lo que te ilusiona como lo que te asusta. No sabemos qué traerá el año, pero sí quién va con nosotros.",
    prayer:
      "Padre, empiezo este año en tu presencia. Te traigo mis planes, mis sueños y todo lo que todavía no puedo ver.\n\nGracias porque tus misericordias son nuevas cada mañana. Recibo tu perdón por lo que hice mal y te pido ayuda para soltar lo que ya pasó.\n\nNo sé qué traerá el 2027, pero confío en ti. Guía mis pasos y endereza mis caminos. Abre las puertas que convienen, cierra las que me harían daño y dame sabiduría para notar la diferencia.\n\nBendice a mi familia. Danos salud, trabajo y un corazón dispuesto a ayudar. Si llegan días difíciles, recuérdanos que no los vivimos sin ti.\n\nVe delante de mí en cada día de este año. En el nombre de Jesús, amén.",
    actionStep:
      "Elige uno de los versículos de esta página para que te acompañe en 2027. Escríbelo en una hoja o ponlo en la pantalla de tu teléfono, y vuelve a él cuando el año se ponga difícil.",
    devotional: {
      heading: "Devocional de 5 minutos para empezar el año",
      passage: { ref: "Filipenses 3:13–14 (RV1909)", text: "Hermanos, yo mismo no hago cuenta de haberlo ya alcanzado; pero una cosa hago: olvidando ciertamente lo que queda atrás, y extendiéndome a lo que está delante, Prosigo al blanco, al premio de la soberana vocación de Dios en Cristo Jesús." },
      reflection:
        "Pablo mira en dos direcciones. Atrás están sus errores y también sus logros. Adelante está la vida a la que Dios lo llama. “Olvidar” no significa borrar la memoria, sino no dejar que el pasado decida quién eres.\n\nFíjate en que dice “una cosa hago”, no diez. El año nuevo no te pide arreglar toda tu vida en enero. Te pide volver la mirada a Dios y dar el siguiente paso.",
      question: "¿Qué necesitas dejar atrás este año, y cuál es la única cosa hacia la que quieres avanzar?",
    },
    reflectionQuestions: {
      heading: "Para conversar en familia",
      questions: [
        "¿Cuál fue el mejor momento de este año?",
        "¿Qué fue lo más difícil, y quién te ayudó?",
        "¿Qué le quieres pedir a Dios para el 2027?",
      ],
    },
    hardSeason: {
      heading: "Si este fin de año es difícil",
      text: "No todos llegan a la medianoche con ganas de celebrar. Puede faltar alguien en la mesa, estar lejos la familia o pesar un año muy duro. No tienes que fingir alegría. Dios está cerca también en una noche callada.\n\nSi la tristeza es muy fuerte, llama a alguien de confianza. Si piensas en hacerte daño, busca ayuda de inmediato en una línea de crisis o en los servicios de emergencia de tu país.",
      links: [LINK.grief, LINK.loneliness, LINK.depression],
    },
    toolCtas: {
      heading: "Empieza el año con una oración para ti",
      intro: "Cuéntanos qué esperas del 2027 o qué te preocupa, y recibe palabras basadas en la Biblia para tu situación.",
      buttons: [
        { href: "/tools/prayer", label: "Crear mi oración de Año Nuevo" },
        { href: "/tools/verse", label: "Buscar un versículo para el año" },
      ],
    },
    prayerCta: {
      text: "¿Empiezas el año con una decisión, un miedo o un sueño en el corazón? Cuéntanos qué es y recibe una oración personal.",
      buttonLabel: "Crear una oración para mi año",
    },
    related: [LINK.gratitude, LINK.hope, LINK.family, LINK.provision],
    faqs: [
      {
        question: "¿Cuál es una buena oración para recibir el Año Nuevo?",
        answer:
          "Una que ponga el año en manos de Dios: dale gracias por lo vivido, pide perdón, encomiéndale tus planes y tu familia y pide sabiduría para lo que viene. En esta página tienes una oración completa para el 2027 y otra corta para hacer en familia.",
      },
      {
        question: "¿Qué versículo puedo leer en Año Nuevo?",
        answer:
          "Algunos de los más conocidos son Isaías 43:18–19 (“yo hago cosa nueva”), Lamentaciones 3:22–23 (“Nuevas son cada mañana”), Salmo 90:12 y Proverbios 3:5–6. Para una bendición en familia puedes leer Números 6:24–26.",
      },
      {
        question: "¿Qué salmo se puede leer para despedir el año?",
        answer:
          "El Salmo 103 es muy apropiado para dar gracias: “no olvides ninguno de sus beneficios” (Salmo 103:2). El Salmo 90 habla del paso del tiempo, y el Salmo 121 pide el cuidado de Dios para lo que viene.",
      },
    ],
  },

  forgiveness: {
    linkLabel: LINK.forgiveness.label,
    title: "Versículos sobre el perdón",
    description:
      "Qué dice la Biblia sobre el perdón: versículos para recibir el perdón de Dios y para perdonar a otros, una oración y un paso sencillo para hoy.",
    headings: {
      eyebrow: "Biblia y perdón",
      verses: "Versículos bíblicos sobre el perdón",
      prayer: "Oración de perdón",
    },
    datePublished: PUBLISHED,
    intro:
      "Perdonar es una de las cosas más liberadoras de la vida cristiana, y también una de las más difíciles. La Biblia habla de los dos lados: recibir el perdón de Dios y perdonar a quien nos hirió. Aquí tienes versículos, una reflexión sobre lo que el perdón es y lo que no es, una oración y un paso sencillo.",
    verses: [
      {
        ref: "1 Juan 1:9 (RV1909)",
        text: "Si confesamos nuestros pecados, él es fiel y justo para que nos perdone nuestros pecados, y nos limpie de toda maldad.",
        context: "El perdón no depende de que lo merezcamos, sino de que Dios es fiel.",
      },
      {
        ref: "Salmo 103:12 (RV1909)",
        text: "Cuanto está lejos el oriente del occidente, hizo alejar de nosotros nuestras rebeliones.",
        context: "El oriente y el occidente nunca se juntan. Así de lejos pone Dios nuestros pecados.",
      },
      {
        ref: "Isaías 1:18 (RV1909)",
        text: "Venid luego, dirá Jehová, y estemos a cuenta: si vuestros pecados fueren como la grana, como la nieve serán emblanquecidos: si fueren rojos como el carmesí, vendrán a ser como blanca lana.",
        context: "La “grana” y el “carmesí” son tintes rojos muy difíciles de quitar. Para Dios no hay mancha imposible.",
      },
      {
        ref: "Efesios 4:32 (RV1909)",
        text: "Antes sed los unos con los otros benignos, misericordiosos, perdonándoos los unos a los otros, como también Dios os perdonó en Cristo.",
        context: "Perdonamos porque primero fuimos perdonados.",
      },
      {
        ref: "Mateo 18:21–22 (RV1909)",
        text: "Entonces Pedro, llegándose a él, dijo: Señor, ¿cuántas veces perdonaré a mi hermano que pecare contra mí? ¿hasta siete? Jesús le dice: No te digo hasta siete, mas aun hasta setenta veces siete.",
        context: "Jesús no da un número para llevar la cuenta. Invita a dejar de contar.",
      },
    ],
    reflection:
      "A veces no perdonamos porque creemos que perdonar es decir que no pasó nada. No es así. Perdonar es soltar la deuda y dejar la justicia en manos de Dios, sin negar el daño.\n\nPerdonar tampoco es lo mismo que reconciliarse. La confianza se reconstruye con tiempo, arrepentimiento y hechos, y no siempre es posible ni seguro. Si alguien te maltrata, puedes trabajar en el perdón y a la vez poner distancia, denunciar y pedir ayuda.\n\nCon el perdón de Dios pasa algo parecido: no lo recibes escondiendo tus faltas, sino confesándolas. Y si lo más difícil es perdonarte a ti, recuerda que Dios ya conoce lo que hiciste y aun así te invita a acercarte.",
    prayer:
      "Padre, necesito tu perdón. He dicho y hecho cosas de las que me arrepiento, y hoy te las confieso: [cuéntale a Dios con tus palabras].\n\nTu Palabra dice que si confesamos nuestros pecados, tú eres fiel y justo para perdonarnos. Recibo ese perdón. Ayúdame a reparar el daño que pueda reparar.\n\nTambién te pido ayuda para perdonar a [nombre o situación]. La herida es real, y no puedo hacerlo solo con mis fuerzas. Pongo en tus manos lo que me hicieron y te entrego mi deseo de venganza.\n\nLíbrame del peso de la culpa y de la amargura. Dame sabiduría para saber cuándo acercarme y cuándo cuidar mi distancia. En el nombre de Jesús, amén.",
    actionStep:
      "Escribe algo que te pese en la conciencia, ora 1 Juan 1:9 sobre eso y escribe encima: “Perdonado”. Si hay alguien a quien pedirle perdón, piensa hoy en cómo empezar esa conversación.",
    prayerCta: {
      text: "¿Te pesa una culpa o te cuesta perdonar a alguien? Cuéntanos la situación y recibe una oración basada en la Biblia para ese momento.",
      buttonLabel: "Crear una oración de perdón",
    },
    related: [LINK.marriage, LINK.peace, LINK.faith, LINK.gratitude],
    faqs: [
      {
        question: "¿Qué dice la Biblia sobre el perdón?",
        answer:
          "Dice que Dios perdona a quien confiesa sus pecados (1 Juan 1:9) y nos llama a perdonar a otros “como también Dios os perdonó en Cristo” (Efesios 4:32). Jesús le dijo a Pedro que perdonara “hasta setenta veces siete” (Mateo 18:22).",
      },
      {
        question: "¿Perdonar significa olvidar?",
        answer:
          "No. Puedes perdonar y seguir recordando lo que pasó. Perdonar es dejar de cobrar la deuda y no buscar venganza (Romanos 12:19). No obliga a fingir que no dolió ni a confiar de inmediato.",
      },
      {
        question: "¿Tengo que reconciliarme con quien me hizo daño?",
        answer:
          "No siempre. La reconciliación necesita a las dos personas, y también arrepentimiento y seguridad. Romanos 12:18 dice: “Si se puede hacer, cuanto está en vosotros, tened paz con todos los hombres”. Si hay abuso o amenazas, tu seguridad es lo primero.",
      },
    ],
  },

  gratitude: {
    linkLabel: LINK.gratitude.label,
    title: "Oración de agradecimiento a Dios",
    description:
      "Una oración de agradecimiento a Dios, versículos de la Biblia para dar gracias y un paso sencillo para notar lo bueno, también en días difíciles.",
    headings: {
      eyebrow: "Biblia y gratitud",
      verses: "Versículos bíblicos para dar gracias",
      prayer: "Oración de agradecimiento a Dios",
    },
    datePublished: PUBLISHED,
    intro:
      "Dar gracias aparece una y otra vez en la Biblia, y no solo para los días buenos. La gratitud nos ayuda a ver lo que Dios ya puso en nuestra vida cuando la mirada se nos va a lo que falta. Aquí tienes versículos, una oración de agradecimiento y un paso sencillo para practicarla hoy.",
    verses: [
      {
        ref: "1 Tesalonicenses 5:18 (RV1909)",
        text: "Dad gracias en todo; porque esta es la voluntad de Dios para con vosotros en Cristo Jesús.",
        context: "Dice “en todo”, no “por todo”. Puedes dar gracias en medio de algo difícil sin llamar bueno a lo que duele.",
      },
      {
        ref: "Salmo 107:1 (RV1909)",
        text: "Alabad a Jehová, porque es bueno; porque para siempre es su misericordia.",
        context: "La razón para dar gracias no cambia con el día: Dios es bueno.",
      },
      {
        ref: "Salmo 103:2 (RV1909)",
        text: "Bendice, alma mía a Jehová, y no olvides ninguno de sus beneficios.",
        context: "David se habla a sí mismo para no olvidar. Recordar también es una forma de orar.",
      },
      {
        ref: "Santiago 1:17 (RV1909)",
        text: "Toda buena dádiva y todo don perfecto es de lo alto, que desciende del Padre de las luces, en el cual no hay mudanza, ni sombra de variación.",
        context: "“Dádiva” es regalo. Detrás de cada cosa buena está la generosidad de Dios.",
      },
      {
        ref: "Colosenses 3:17 (RV1909)",
        text: "Y todo lo que hacéis, sea de palabra, o de hecho, hacedlo todo en el nombre del Señor Jesús, dando gracias a Dios Padre por él.",
        context: "La gratitud cabe en lo de todos los días: el trabajo, la cocina, una conversación.",
      },
    ],
    reflection:
      "En Lucas 17:11–19, Jesús sanó a diez leprosos y solo uno volvió a darle las gracias. Los otros nueve también recibieron el regalo, pero siguieron de largo. Es fácil parecerse a ellos cuando vamos con prisa.\n\nLa gratitud no siempre empieza como un sentimiento. Muchas veces empieza con detenerse y nombrar algo concreto: una persona, una comida, un problema que no fue tan grave.\n\nTampoco sirve para tapar la tristeza. Los salmos agradecen y lloran, a veces en la misma página. Puedes hacer las dos cosas delante de Dios.",
    prayer:
      "Padre, hoy no vengo a pedirte, sino a darte gracias.\n\nGracias por [algo concreto de este día]. Gracias por la vida, por las personas que me quieren, por la comida y por el lugar donde duermo. Gracias por lo que recibí hoy sin darme cuenta.\n\nGracias por acompañarme en los momentos difíciles, por las puertas que abriste y también por las que cerraste para cuidarme.\n\nPerdóname cuando me comparo con otros y solo veo lo que me falta. Enséñame a notar tus regalos y a compartirlos con quien tiene menos.\n\nSobre todo, gracias por tu amor en Jesús. En su nombre, amén.",
    actionStep:
      "Escribe tres cosas concretas de hoy por las que das gracias. Después mándale un mensaje a una de las personas de tu lista y dile exactamente qué le agradeces.",
    prayerCta: {
      text: "¿Quieres dar gracias por algo especial? Cuéntanos qué pasó y recibe una oración de agradecimiento escrita para ese momento.",
      buttonLabel: "Crear una oración de agradecimiento",
    },
    related: [LINK.newYear, LINK.faith, LINK.provision, LINK.peace],
    faqs: [
      {
        question: "¿Cómo doy gracias a Dios en una oración?",
        answer:
          "Habla con sencillez y sé concreto. Nombra algo de hoy, dale gracias por quién es él y no solo por lo que da, y termina pidiéndole un corazón agradecido. Puedes usar la oración de esta página y cambiar las partes entre corchetes.",
      },
      {
        question: "¿Qué salmo puedo leer para dar gracias?",
        answer:
          "Los Salmos 100, 103, 107 y 136 son muy conocidos. El Salmo 136 repite en cada versículo que la misericordia de Dios es para siempre, por eso funciona muy bien para leerlo en grupo o en familia.",
      },
    ],
  },

  faith: {
    linkLabel: LINK.faith.label,
    title: "Versículos sobre la fe",
    description:
      "Versículos de la Biblia sobre la fe, una oración para pedirle a Dios más fe y un paso sencillo para cuando tienes dudas o te cuesta confiar.",
    headings: {
      eyebrow: "Biblia y fe",
      verses: "Versículos bíblicos sobre la fe",
      prayer: "Oración para pedir más fe",
    },
    datePublished: PUBLISHED,
    intro:
      "Tener fe no es no tener dudas. Es decidir confiar en Dios aun con preguntas sin responder. La Biblia explica qué es la fe y la muestra en personas comunes que también tropezaron. Aquí tienes versículos sobre la fe, una reflexión, una oración para pedir más fe y un paso sencillo.",
    verses: [
      {
        ref: "Hebreos 11:1 (RV1909)",
        text: "Es pues la fe la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven.",
        context: "La fe es confiar en lo que Dios ha dicho, aunque todavía no se vea.",
      },
      {
        ref: "Romanos 10:17 (RV1909)",
        text: "Luego la fe es por el oir; y el oir por la palabra de Dios.",
        context: "La fe crece al escuchar la Palabra. Leer la Biblia, aunque sea poco cada día, la alimenta.",
      },
      {
        ref: "Marcos 9:24 (RV1909)",
        text: "Y luego el padre del muchacho dijo clamando: Creo, ayuda mi incredulidad.",
        context: "Es una de las oraciones más sinceras de los Evangelios, y Jesús ayudó a este padre.",
      },
      {
        ref: "2 Corintios 5:7 (RV1909)",
        text: "Porque por fe andamos, no por vista.",
        context: "Andar por fe es dar el siguiente paso sin ver todavía todo el camino.",
      },
      {
        ref: "Efesios 2:8 (RV1909)",
        text: "Porque por gracia sois salvos por la fe; y esto no de vosotros, pues es don de Dios.",
        context: "“Don” es regalo. La salvación no se gana: se recibe.",
      },
      {
        ref: "Santiago 2:17 (RV1909)",
        text: "Así también la fe, si no tuviere obras, es muerta en sí misma.",
        context: "La fe verdadera se nota en lo que hacemos por Dios y por los demás.",
      },
    ],
    reflection:
      "Un padre desesperado le llevó su hijo a Jesús y le dijo: “Creo, ayuda mi incredulidad”. No fingió una fe perfecta. Llevó la que tenía, con todo y sus dudas, y Jesús sanó a su hijo.\n\nSi hoy tu fe se siente pequeña, no eres la única persona a la que le pasa. Gedeón, Elías, Tomás y Pedro también dudaron. Lo que cuenta es hacia dónde te vuelves cuando dudas.\n\nY si una oración no recibió la respuesta que esperabas, eso no prueba que te faltó fe. En la Biblia, personas de mucha fe también esperaron, lloraron y no entendieron.",
    prayer:
      "Señor, creo; ayuda mi incredulidad.\n\nHay partes de mi vida en las que me cuesta confiar en ti. Tú sabes cuáles son: [nómbralas aquí].\n\nGracias porque no me pides una fe perfecta. Toma la que tengo, aunque sea pequeña como un grano de mostaza, y hazla crecer.\n\nHáblame por medio de tu Palabra. Recuérdame lo que ya has hecho en mi vida. Pon cerca de mí a personas que me animen a creer, y ayúdame a vivir lo que digo que creo.\n\nConfío en ti, y donde todavía no puedo, sostenme tú. En el nombre de Jesús, amén.",
    actionStep:
      "Escribe algo que te cueste confiarle a Dios y ora con las palabras de Marcos 9:24: “Creo, ayuda mi incredulidad”. Después lee Hebreos 11 y fíjate en cuántas de esas personas tuvieron que esperar.",
    prayerCta: {
      text: "¿Hay algo en lo que te cuesta confiar? Cuéntanos qué es y recibe una oración basada en la Biblia para ese momento.",
      buttonLabel: "Crear una oración por mi fe",
    },
    related: [LINK.hope, LINK.strength, LINK.gratitude, LINK.anxiety],
    faqs: [
      {
        question: "¿Qué es la fe según la Biblia?",
        answer:
          "Hebreos 11:1 la llama “la sustancia de las cosas que se esperan, la demostración de las cosas que no se ven”. En palabras sencillas, es confiar en Dios y en lo que ha prometido, aunque todavía no lo veamos.",
      },
      {
        question: "¿Cómo puedo tener más fe?",
        answer:
          "Romanos 10:17 dice que la fe viene por oír la palabra de Dios. Ayuda leer la Biblia con constancia, orar con sinceridad, recordar lo que Dios ya ha hecho y caminar con otros creyentes. También puedes pedírsela, como el padre de Marcos 9:24.",
      },
      {
        question: "¿Está mal tener dudas?",
        answer:
          "Tener dudas es parte del camino de muchos creyentes. Tomás dudó de la resurrección, y Jesús se le acercó y le habló (Juan 20:24–29). Puedes llevarle tus preguntas a Dios y conversarlas con alguien de confianza en tu iglesia.",
      },
    ],
  },

  "bible-verses-for-when-you-cant-sleep": {
    linkLabel: LINK.sleep.label,
    title: "Oración para dormir en paz y versículos",
    description:
      "Una oración para dormir en paz, versículos de la Biblia para leer antes de acostarte y un paso sencillo para calmar la mente cuando no puedes dormir.",
    headings: {
      eyebrow: "Biblia y descanso",
      verses: "Versículos bíblicos para dormir en paz",
      prayer: "Oración para dormir en paz",
    },
    datePublished: PUBLISHED,
    intro:
      "Es tarde, la casa está en silencio y tu mente no se detiene: repasa el día, ensaya el de mañana, imagina lo peor. Si estás leyendo esto de madrugada, Dios está despierto contigo. Aquí tienes una oración para dormir en paz, versículos para calmar los pensamientos y algo sencillo que puedes hacer antes de volver a cerrar los ojos.",
    verses: [
      {
        ref: "Salmo 4:8 (RV1909)",
        text: "En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado.",
        context: "Una oración corta para aprender de memoria y repetir al apagar la luz.",
      },
      {
        ref: "Salmo 121:3–4 (RV1909)",
        text: "No dará tu pie al resbaladero; ni se dormirá el que te guarda. He aquí, no se adormecerá ni dormirá el que guarda a Israel.",
        context: "Puedes cerrar los ojos porque Dios no los cierra.",
      },
      {
        ref: "Proverbios 3:24 (RV1909)",
        text: "Cuando te acostares, no tendrás temor; antes te acostarás, y tu sueño será suave.",
        context: "Este proverbio habla de la tranquilidad de quien vive con la sabiduría de Dios.",
      },
      {
        ref: "Salmo 3:5 (RV1909)",
        text: "Yo me acosté, y dormí, y desperté; porque Jehová me sostuvo.",
        context: "Según el título del salmo, David lo escribió cuando huía de su hijo Absalón. Aun así, durmió.",
      },
      {
        ref: "Mateo 11:28 (RV1909)",
        text: "Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.",
        context: "“Trabajados” quiere decir cansados. La invitación también es para esta noche.",
      },
    ],
    prayer:
      "Padre, es tarde y todavía no puedo dormir.\n\nMi cuerpo está cansado, pero mi mente sigue dando vueltas. Repaso lo que pasó hoy y me preocupa lo que puede pasar mañana.\n\nGracias porque estás despierto conmigo. Mientras descanso, tú cuidas a los que amo y todo lo que no puedo controlar. Esta noche no tengo que sostenerlo todo.\n\nPongo este día en tus manos, con lo bueno y con lo que no salió bien. Dejo también el día de mañana.\n\nCalma mis pensamientos. Que tu paz llene este cuarto y esta casa. Guárdanos durante la noche y danos un sueño tranquilo. En el nombre de Jesús, amén.",
    actionStep:
      "Deja el teléfono y respira despacio. Con cada respiración, repite una parte del Salmo 4:8: “En paz me acostaré” al tomar aire, “y asimismo dormiré” al soltarlo. Si una preocupación vuelve, anótala en un papel para mañana.",
    devotional: {
      heading: "Devocional de 5 minutos para una noche sin dormir",
      passage: { ref: "Salmo 4:8 (RV1909)", text: "En paz me acostaré, y asimismo dormiré; porque solo tú, Jehová, me harás estar confiado." },
      reflection:
        "Estar despierto cuando todos duermen puede sentirse muy solitario. La oscuridad parece más grande y los problemas también.\n\nFíjate en que el salmista no espera a que todo esté resuelto para acostarse. Descansa porque sabe quién lo cuida. Dormir es un pequeño acto de confianza: es reconocer que no nos toca sostener el mundo esta noche.\n\nNo tienes que resolver el día de mañana antes de dormir. Solo tienes que dejarlo, por unas horas, en manos de quien nunca duerme.",
      question: "¿Qué estás tratando de vigilar esta noche que podrías dejar en manos de Dios hasta mañana?",
    },
    discussionGuide: {
      heading: "Para orar con los niños antes de dormir",
      text: "Lean juntos el Salmo 4:8 y dejen que cada uno diga algo bueno del día y algo que le preocupa. Pueden terminar con esta oración corta: “Dios, gracias por este día. Cuida nuestra casa esta noche y danos un sueño tranquilo. Amén”.\n\nSi a ti o a tu hijo le cuesta dormir casi todas las noches durante varias semanas, vale la pena hablarlo con un médico.",
    },
    prayerCta: {
      text: "¿Qué te tiene despierto esta noche? Cuéntanos qué da vueltas en tu mente y recibe una oración para descansar.",
      buttonLabel: "Crear una oración para descansar",
    },
    related: [LINK.psalm121, LINK.psalm91, LINK.anxiety, LINK.peace],
    faqs: [
      {
        question: "¿Qué salmo es bueno para dormir?",
        answer:
          "El Salmo 4 es uno de los favoritos para la noche, porque termina así: “En paz me acostaré, y asimismo dormiré”. También puedes leer el Salmo 23, el Salmo 91 o el Salmo 121, que dice que Dios “no se adormecerá ni dormirá”.",
      },
      {
        question: "¿Cuál es una oración corta para dormir?",
        answer:
          "Puedes decir: “Señor, gracias por este día. Dejo en tus manos mis preocupaciones y a las personas que amo. Cuídanos esta noche y dame un sueño tranquilo. Amén”.",
      },
    ],
  },

  "prayer-for-a-sick-parent": {
    linkLabel: LINK.sickParent.label,
    title: "Oración por mi mamá o papá enfermo",
    description:
      "Una oración por tu mamá o tu papá enfermo, versículos de consuelo y un paso sencillo para acompañar, de cerca o de lejos, a quien siempre te cuidó.",
    headings: {
      eyebrow: "Biblia y familia",
      verses: "Versículos para cuando un padre o una madre está enfermo",
      prayer: "Oración por mi mamá o mi papá",
    },
    datePublished: PUBLISHED,
    intro:
      "Cuando se enferma tu mamá o tu papá, la persona que te cuidó ahora necesita tu cuidado, y ese cambio puede dar miedo y cansar mucho. Duele también cuando vives lejos y no puedes estar a su lado. No necesitas palabras perfectas. Aquí tienes versículos, una oración que puedes hacer junto a su cama o a la distancia y un paso sencillo.",
    verses: [
      {
        ref: "Salmo 41:3 (RV1909)",
        text: "Jehová lo sustentará sobre el lecho del dolor: mullirás toda su cama en su enfermedad.",
        context: "“Mullir” la cama es acomodarla para que esté suave. El salmo imagina a Dios atendiendo con ternura al enfermo.",
      },
      {
        ref: "Isaías 46:4 (RV1909)",
        text: "Y hasta la vejez yo mismo, y hasta las canas os soportaré yo: yo hice, yo llevaré, yo soportaré y guardaré.",
        context: "“Soportaré” aquí significa que Dios los sostendrá. Es una promesa para las canas y la vejez.",
      },
      {
        ref: "Isaías 41:10 (RV1909)",
        text: "No temas, que yo soy contigo; no desmayes, que yo soy tu Dios que te esfuerzo: siempre te ayudaré, siempre te sustentaré con la diestra de mi justicia.",
        context: "Esta promesa también es para ti, que acompañas y sientes que no puedes arreglar nada.",
      },
      {
        ref: "Salmo 46:1 (RV1909)",
        text: "Dios es nuestro amparo y fortaleza, nuestro pronto auxilio en las tribulaciones.",
        context: "Dios es fortaleza para quien está en la cama y para quien espera en el pasillo.",
      },
      {
        ref: "Mateo 11:28 (RV1909)",
        text: "Venid a mí todos los que estáis trabajados y cargados, que yo os haré descansar.",
        context: "Cuidar a alguien cansa. Jesús invita a descansar también a quien cuida.",
      },
    ],
    reflection:
      "Pocas cosas se sienten tan difíciles como amar a alguien y no poder sanarlo. Puedes hacer preguntas, dar las medicinas, llamar cada noche, y aun así lo que más quieres no está en tus manos.\n\nNo te toca salvar a tus padres. Te toca ser su hijo o su hija, y dejar que Dios cargue lo que tú no puedes. Pedir ayuda a tus hermanos, a la familia, a la iglesia o al personal médico no es fallarles: es cuidarlos mejor.\n\nSi vives lejos, tu amor también llega. Una llamada, una nota de voz o una oración por teléfono puede ser el mejor momento de su día.",
    prayer:
      "Padre, hoy te pido por mi [mamá / papá]. Tú conoces su cuerpo, su historia y todo lo que siente en este momento.\n\nTe pido sanidad. Alivia su dolor, dale descanso y quita su temor. Da sabiduría a los médicos y paciencia y ternura a quienes le cuidan.\n\nDame también fuerzas a mí. Ayúdame a acompañar con calma, a escuchar y a decir a tiempo lo que quiero decirle. Si estoy lejos, llega tú donde yo no puedo llegar.\n\nUne a nuestra familia y ayúdanos a repartirnos la carga con amor.\n\nPase lo que pase, confío en que está en tus manos, que son más fuertes y más tiernas que las mías. En el nombre de Jesús, amén.",
    actionStep:
      "Pasa hoy diez minutos con tu mamá o tu papá sin teléfono ni prisa, y léele el Salmo 41:3 en voz alta. Si vives lejos, mándale una nota de voz: dile que le quieres y que hoy oraste por su salud.",
    discussionGuide: {
      heading: "Para hermanos y familia",
      text: "Lean juntos los versículos y la oración, en persona o por videollamada. Después, que cada quien diga una manera concreta de ayudar: una comida, un turno en el hospital, un gasto, una llamada diaria. El cuidado no debería caer sobre una sola persona.",
    },
    prayerCta: {
      text: "¿Quieres una oración para su situación? Cuéntanos qué enfermedad enfrenta y cómo te sientes, y recibe palabras escritas para este momento.",
      buttonLabel: "Crear una oración por mi mamá o papá",
    },
    related: [LINK.healing, LINK.strength, LINK.psalm23, LINK.family, LINK.sleep],
  },

  "psalm-121": {
    linkLabel: LINK.psalm121.label,
    title: "Salmo 121: texto y significado",
    description:
      "Lee el Salmo 121 completo en la Reina-Valera 1909, con una explicación sencilla de su significado y una oración para pedir la ayuda y el cuidado de Dios.",
    headings: { eyebrow: "Salmo de ayuda", prayer: "Oración basada en el Salmo 121" },
    datePublished: PUBLISHED,
    intro:
      "El Salmo 121 es una canción para el camino. Se cree que los peregrinos la cantaban al subir a Jerusalén, con un viaje largo y a veces peligroso por delante. Muchas personas vuelven a él antes de un viaje, al despedir a un hijo o cuando necesitan recordar quién las cuida. Aquí tienes el salmo completo, su significado y una oración.",
    verses: [],
    passage: { ref: "Salmo 121 (RV1909)", text: "1 Alzaré mis ojos a los montes, de donde vendrá mi socorro.\n2 Mi socorro viene de Jehová, que hizo los cielos y la tierra.\n3 No dará tu pie al resbaladero; ni se dormirá el que te guarda.\n4 He aquí, no se adormecerá ni dormirá el que guarda a Israel.\n5 Jehová es tu guardador: Jehová es tu sombra a tu mano derecha.\n6 El sol no te fatigará de día, ni la luna de noche.\n7 Jehová te guardará de todo mal: él guardará tu alma.\n8 Jehová guardará tu salida y tu entrada, desde ahora y para siempre." },
    meaning:
      "El salmo empieza con alguien que mira a los montes y piensa en la ayuda que necesita. La respuesta llega en el versículo 2: “Mi socorro viene de Jehová, que hizo los cielos y la tierra”. La ayuda no sale de los montes, sino de quien los creó.\n\nDesde ahí se repite una idea: Dios guarda. Es “tu guardador”, no se duerme, es “sombra” bajo el sol fuerte y cuida “tu salida y tu entrada”, es decir, toda la vida diaria. “No dará tu pie al resbaladero” significa que no te dejará caer.\n\nEl salmo no promete un viaje sin problemas. Quienes lo cantaban sabían que el camino era duro. Lo que promete es que Dios no los perderá de vista ni un momento, “desde ahora y para siempre”.",
    reflection:
      "Hay mucho que no puedes controlar: el camino, el futuro, lo que les pasa a los que amas cuando no estás con ellos. El Salmo 121 no te pide que lo controles. Te recuerda que alguien vela mientras tú duermes.\n\nQuizá por eso acompaña a tantas familias separadas por la distancia. Puedes orarlo por quien salió temprano a trabajar, por quien viaja o por quien vive en otro país. Donde tú no llegas, Dios ya está.",
    prayer:
      "Señor, tú hiciste los cielos y la tierra, y aun así te fijas en mí. Hoy levanto mis ojos y te pido ayuda.\n\nGuarda mi salida y mi entrada. Cuida a [di aquí los nombres de quienes amas], sobre todo cuando no puedo estar a su lado. Que su pie no resbale y que lleguen con bien.\n\nSé mi sombra en los días pesados y mi compañía en la noche. Cuando el miedo quiera quitarme el sueño, recuérdame que tú no duermes.\n\nDescanso en tu cuidado, desde ahora y para siempre. En el nombre de Jesús, amén.",
    actionStep:
      "Aprende de memoria el versículo 8: “Jehová guardará tu salida y tu entrada, desde ahora y para siempre”. Dilo mañana al salir de casa, por ti y por cada persona de tu familia.",
    prayerCta: {
      text: "¿Vas a viajar, empiezas algo nuevo o te preocupa alguien que está lejos? Cuéntanos y recibe una oración para pedir el cuidado de Dios.",
      buttonLabel: "Crear una oración de cuidado",
    },
    related: [LINK.psalm91, LINK.psalm23, LINK.family, LINK.sleep],
    faqs: [
      {
        question: "¿Qué significa “Alzaré mis ojos a los montes”?",
        answer:
          "Es la imagen de un viajero que mira las montañas y piensa en la ayuda que necesita. Muchas traducciones modernas lo escriben como una pregunta: ¿de dónde vendrá mi ayuda? El versículo 2 responde que viene de Dios, “que hizo los cielos y la tierra”.",
      },
      {
        question: "¿Cuándo se puede orar el Salmo 121?",
        answer:
          "En cualquier momento. Muchos lo leen antes de un viaje, al empezar algo nuevo, al despedirse de un ser querido o antes de dormir.",
      },
      {
        question: "¿Por qué en algunas Biblias católicas aparece como Salmo 120?",
        answer:
          "Porque la numeración griega y latina une los Salmos 9 y 10, así que muchos salmos llevan un número menos. Por eso puedes verlo escrito como Salmo 121 (120). Es el mismo salmo.",
      },
    ],
  },

  easter: {
    linkLabel: LINK.easter.label,
    title: "Semana Santa 2027: oraciones y versículos",
    description:
      "Oraciones para el Domingo de Ramos, Jueves Santo, Viernes Santo y Domingo de Pascua 2027, con versículos de la Biblia y lecturas para cada día de Semana Santa.",
    headings: {
      eyebrow: "Biblia y Semana Santa",
      verses: "Versículos bíblicos para Semana Santa y Pascua",
      prayer: "Oración para el Domingo de Pascua",
    },
    datePublished: "2026-12-30",
    intro:
      "La Semana Santa recorre los últimos días de Jesús: la entrada en Jerusalén, la última cena, la cruz, el silencio del sábado y la mañana de la resurrección. Aquí tienes una lectura de la Biblia para cada día, oraciones para el Domingo de Ramos, el Jueves Santo, el Viernes Santo y el Domingo de Pascua, y versículos para meditar o compartir en familia.",
    verses: [
      {
        ref: "Mateo 28:5–6 (RV1909)",
        text: "Y respondiendo el ángel, dijo a las mujeres: No temáis vosotras; porque yo sé que buscáis a Jesús, que fue crucificado. No está aquí; porque ha resucitado, como dijo. Venid, ved el lugar donde fue puesto el Señor.",
        context: "El anuncio junto al sepulcro empieza quitando el temor y termina con una invitación: acercarse y ver.",
      },
      {
        ref: "Juan 11:25–26 (RV1909)",
        text: "Dícele Jesús: Yo soy la resurrección y la vida: el que cree en mí, aunque esté muerto, vivirá. Y todo aquel que vive y cree en mí, no morirá eternamente. ¿Crees esto?",
        context: "Jesús se lo dijo a Marta, que lloraba la muerte de su hermano Lázaro. Primero se ofreció él mismo y después le hizo una pregunta.",
      },
      {
        ref: "Isaías 53:5 (RV1909)",
        text: "Mas él herido fue por nuestras rebeliones, molido por nuestros pecados: el castigo de nuestra paz sobre él; y por su llaga fuimos nosotros curados.",
        context: "Los cristianos leen estas palabras de Isaías en Viernes Santo, como una imagen de lo que Jesús cargó en la cruz.",
      },
      {
        ref: "Romanos 5:8 (RV1909)",
        text: "Mas Dios encarece su caridad para con nosotros, porque siendo aún pecadores, Cristo murió por nosotros.",
        context: "“Encarece su caridad” quiere decir que muestra lo grande que es su amor. Dios no esperó a que cambiáramos para amarnos.",
      },
      {
        ref: "Juan 13:34 (RV1909)",
        text: "Un mandamiento nuevo os doy: Que os améis unos a otros: como os he amado, que también os améis los unos a los otros.",
        context: "Jesús dio este mandamiento la noche del jueves, después de lavarles los pies a sus discípulos.",
      },
      {
        ref: "Romanos 6:4 (RV1909)",
        text: "Porque somos sepultados juntamente con él a muerte por el bautismo; para que como Cristo resucitó de los muertos por la gloria del Padre, así también nosotros andemos en novedad de vida.",
        context: "La Pascua también habla de hoy. Pablo une la resurrección de Jesús con una manera nueva de vivir.",
      },
      {
        ref: "1 Pedro 1:3 (RV1909)",
        text: "Bendito el Dios y Padre de nuestro Señor Jesucristo, que según su grande misericordia nos ha regenerado en esperanza viva, por la resurrección de Jesucristo de los muertos.",
        context: "Pedro había negado a Jesús. Años después escribe sobre una esperanza viva, porque Jesús vive.",
      },
      {
        ref: "Juan 20:29 (RV1909)",
        text: "Dícele Jesús: Porque me has visto, Tomás, creíste: bienaventurados los que no vieron y creyeron.",
        context: "Jesús se lo dijo a Tomás, y también a todos los que creen sin haber estado en aquella habitación.",
      },
    ],
    contentSections: [
      {
        kind: "verseList",
        heading: "Lecturas para cada día de Semana Santa",
        intro:
          "Una lectura corta para cada día. Los Evangelios no dan la fecha de todo lo que pasó esa semana, así que las lecturas del lunes al miércoles siguen un orden habitual, no un calendario exacto.",
        items: [
          { ref: "Domingo de Ramos: Mateo 21:1–11", note: "Jesús entra en Jerusalén y la gente grita “Hosanna”." },
          { ref: "Lunes Santo: Mateo 21:12–17", note: "Echa del templo a los vendedores y sana a ciegos y cojos." },
          { ref: "Martes Santo: Mateo 22:34–40", note: "Enseña el gran mandamiento: amar a Dios y al prójimo." },
          { ref: "Miércoles Santo: Mateo 26:6–16", note: "Una mujer lo unge con perfume, y Judas acuerda entregarlo." },
          { ref: "Jueves Santo: Lucas 22:14–23 y Juan 13:1–17", note: "La última cena y el lavatorio de los pies." },
          { ref: "Viernes Santo: Juan 19:16–30", note: "La crucifixión y la muerte de Jesús." },
          { ref: "Sábado Santo: Mateo 27:57–66", note: "La sepultura, la piedra sellada y la espera." },
          { ref: "Domingo de Pascua: Juan 20:1–18", note: "El sepulcro vacío, y María Magdalena oye su nombre." },
        ],
      },
      {
        kind: "prose",
        heading: "Oración para el Domingo de Ramos",
        body: "Señor Jesús, hoy te recibo como aquella gente que tendía sus mantos en el camino. ¡Hosanna! Sálvanos, Señor.\n\nEntra también en mi casa y en mis preocupaciones. Ayúdame a seguirte no solo cuando hay cantos y ramas, sino también en los días difíciles. Que esta Semana Santa no pase de largo. Dame un corazón atento para caminar contigo hasta la cruz y hasta la mañana de la Pascua. Amén.",
      },
      {
        kind: "prose",
        heading: "Oración para el Jueves Santo",
        body: "Jesús, en tu última noche te arrodillaste para lavar los pies de tus amigos. Sabías que uno te entregaría, que otro te negaría y que los demás saldrían huyendo, y aun así los amaste hasta el fin.\n\nGracias por el pan y la copa, y por tu mandamiento de amarnos unos a otros. Enséñame a servir sin buscar aplausos y a tratar con paciencia a quien me cuesta amar. Quédate conmigo en mis noches de angustia, como en Getsemaní, y ayúdame a decir: “no como yo quiero, sino como tú”. Amén.",
      },
      {
        kind: "prose",
        heading: "Oración para el Viernes Santo",
        body: "Señor Jesús, hoy me detengo ante tu cruz. No quiero pasar de prisa hacia el domingo.\n\nGracias por amarnos hasta el final. Te traicionó un amigo, se burlaron de ti, y aun así oraste: “Padre, perdónalos”. Perdóname también a mí por el mal que hice y por el bien que dejé de hacer.\n\nAcompaña a quienes sufren hoy: a los enfermos, a quienes lloran a alguien y a quienes se sienten en abandono. Tú conoces ese dolor. Enséñame a estar cerca de los demás como tú has estado cerca de mí.\n\nEn tus manos dejo este día, y espero la mañana. Amén.",
      },
    ],
    reflection:
      "La primera Pascua fue callada. No hubo multitudes, solo un huerto muy temprano y una mujer que lloraba. María Magdalena buscaba un cuerpo. Se encontró con Jesús vivo, y no lo reconoció hasta que él dijo su nombre.\n\nEso consuela si no llegas a la Pascua con ganas de celebrar. Los discípulos tenían miedo y habían cerrado las puertas. Tomás dudaba. Pedro cargaba el recuerdo de haber negado a su maestro. Jesús se acercó a cada uno tal como estaba.\n\nTú también puedes llegar así, con alegría, con preguntas o con dolor. La resurrección no depende de lo que sientas este año.",
    prayer:
      "Señor resucitado, gracias por esta mañana. La piedra ya no está en su lugar, y la muerte no tiene la última palabra.\n\nGracias por la cruz, donde mostraste hasta dónde llega tu amor. Gracias por el sepulcro vacío, porque nada pudo detenerte.\n\nTe traigo lo que en mi vida parece cerrado: el miedo, la culpa, la esperanza que ya había soltado. Pon vida nueva ahí. Llámame por mi nombre, como llamaste a María, y ayúdame a reconocer tu voz.\n\nBendice a mi familia y a quienes están lejos. Consuela a los que hoy extrañan a alguien, y sostenlos con la promesa de la resurrección.\n\nEnvíame, como a ella, con una buena noticia para compartir. En el nombre de Jesús, amén.",
    actionStep:
      "El Domingo de Pascua, antes de mirar el teléfono, lee Juan 20:1–18 despacio. Cuando Jesús diga “María”, haz una pausa y pon ahí tu nombre. Después dale gracias por una sola cosa.",
    devotional: {
      heading: "Devocional de 5 minutos para la Pascua",
      passage: { ref: "Juan 20:15–16 (RV1909)", text: "Dícele Jesús: Mujer, ¿por qué lloras? ¿a quién buscas? Ella, pensando que era el hortelano, dícele: Señor, si tú lo has llevado, dime dónde lo has puesto, y yo lo llevaré. Dícele Jesús: ¡María! Volviéndose ella, dícele: ¡Rabboni! que quiere decir, Maestro." },
      reflection:
        "“Hortelano” es el que cuida el huerto. María tenía delante la respuesta a su oración y no podía verla. El dolor a veces hace eso.\n\nJesús no la regañó ni le dio una explicación. Dijo una sola palabra, su nombre, y ella lo reconoció. Después le dio una tarea: ir a contárselo a los demás. Quien llevó primero la noticia de la Pascua había estado llorando un momento antes.",
      question: "¿En qué lugar de tu vida, donde hoy solo ves una pérdida, podría estar Jesús cerca de ti?",
    },
    reflectionQuestions: {
      heading: "Para conversar en familia",
      questions: [
        "¿A quién te pareces más este año: a María, a Pedro, a Tomás o a los dos que iban a Emaús? ¿Por qué?",
        "¿Qué nos enseña Jesús al lavar los pies de sus discípulos?",
        "¿Qué recuerdos o costumbres de Semana Santa quieres pasar a los más pequeños?",
      ],
    },
    toolCtas: {
      heading: "Una oración para tu Semana Santa",
      intro: "Cuéntanos qué llevas en el corazón y recibe palabras basadas en la Biblia para tu situación.",
      buttons: [
        { href: "/tools/prayer", label: "Crear mi oración de Semana Santa" },
        { href: "/tools/verse", label: "Buscar un versículo de esperanza" },
      ],
    },
    quizLink: {
      href: "/biblequiz?category=easter",
      label: "¿Cuánto sabes de esta historia? Juega la trivia de Semana Santa y Pascua",
    },
    hardSeason: {
      heading: "Si esta Semana Santa es difícil",
      text: "Estos días pueden doler cuando falta alguien, cuando la familia está lejos o cuando la fe se siente débil. No tienes que fingir alegría. La primera Pascua empezó con lágrimas, y Jesús se acercó a quien lloraba.\n\nSi la tristeza es muy fuerte, llama a alguien de confianza. Si piensas en hacerte daño, busca ayuda de inmediato en una línea de crisis o en los servicios de emergencia de tu país.",
      links: [LINK.grief, LINK.loneliness, LINK.depression],
    },
    prayerCta: {
      text: "¿Qué llevas en el corazón esta Semana Santa? Cuéntanos y recibe una oración basada en la Biblia para lo que estás viviendo.",
      buttonLabel: "Crear una oración para mí",
    },
    related: [LINK.hope, LINK.faith, LINK.forgiveness, LINK.gratitude],
    faqs: [
      {
        question: "¿Cuándo es Semana Santa en 2027?",
        answer:
          "Va del Domingo de Ramos, 21 de marzo, al Domingo de Pascua, 28 de marzo de 2027. El Jueves Santo es el 25 de marzo y el Viernes Santo, el 26. El Miércoles de Ceniza es el 10 de febrero. La mayoría de las iglesias ortodoxas celebra la Pascua el 2 de mayo de 2027.",
      },
      {
        question: "¿Por qué cambia cada año la fecha de Semana Santa?",
        answer:
          "Porque la Pascua se calcula también con la luna. Se celebra el domingo después de la primera luna llena a partir del 21 de marzo, según las tablas de la Iglesia. Por eso, en las iglesias católicas y protestantes cae entre el 22 de marzo y el 25 de abril.",
      },
      {
        question: "¿Qué leer de la Biblia en Semana Santa?",
        answer:
          "La historia completa está en Mateo 21–28, Marcos 11–16, Lucas 19–24 y Juan 12–21. Si tienes poco tiempo, lee Juan 19 el Viernes Santo y Juan 20 el Domingo de Pascua. Arriba tienes una lectura corta para cada día.",
      },
      {
        question: "¿Cuál es una oración corta para Semana Santa?",
        answer:
          "Puedes decir: “Señor Jesús, gracias por tu amor en la cruz y por la esperanza de tu resurrección. Perdóname, acompáñame y ayúdame a amar como tú. Amén”. Arriba tienes oraciones más largas para el Domingo de Ramos, el Jueves Santo, el Viernes Santo y el Domingo de Pascua.",
      },
      {
        question: "¿Qué diferencia hay entre Semana Santa y Pascua?",
        answer:
          "La Semana Santa recuerda los últimos días de Jesús y termina con el Domingo de Pascua, que celebra su resurrección. En el calendario de muchas iglesias, la Pascua no es un solo día: dura cincuenta días, hasta Pentecostés.",
      },
    ],
  },
};

/** Sections of the /es/topics hub. Every Spanish topic belongs to one. */
export const SPANISH_TOPIC_GROUPS: Array<{ title: string; slugs: string[] }> = [
  { title: "Año Nuevo y Semana Santa", slugs: ["new-year", "easter"] },
  { title: "Ansiedad, miedo y paz", slugs: ["anxiety", "fear", "peace", "bible-verses-for-when-you-cant-sleep"] },
  {
    title: "Duelo, depresión y soledad",
    slugs: ["bible-verses-for-grief", "bible-verses-for-depression", "bible-verses-for-loneliness"],
  },
  {
    title: "Familia y finanzas",
    slugs: [
      "prayer-for-protection-over-my-family",
      "prayer-for-a-struggling-marriage",
      "prayer-for-financial-provision",
    ],
  },
  { title: "Esperanza, fortaleza y sanidad", slugs: ["hope", "strength", "healing", "prayer-for-a-sick-parent"] },
  { title: "Fe, perdón y gratitud", slugs: ["faith", "forgiveness", "gratitude"] },
  { title: "Salmos", slugs: ["psalm-23", "psalm-91", "psalm-121"] },
];

export function getSpanishTopic(slug: string): SpanishTopic | undefined {
  return Object.prototype.hasOwnProperty.call(SPANISH_TOPICS, slug) ? SPANISH_TOPICS[slug] : undefined;
}
