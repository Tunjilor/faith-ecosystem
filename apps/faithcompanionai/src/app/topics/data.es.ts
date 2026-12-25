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
    related: [LINK.fear, LINK.peace, LINK.psalm91, LINK.psalm23, LINK.strength],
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
    related: [LINK.anxiety, LINK.psalm23, LINK.fear, LINK.strength],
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
    related: [LINK.strength, LINK.peace, LINK.psalm23, LINK.healing],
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
    related: [LINK.hope, LINK.psalm91, LINK.anxiety, LINK.peace, LINK.healing],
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
    related: [LINK.psalm23, LINK.strength, LINK.hope, LINK.peace],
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
    related: [LINK.psalm91, LINK.peace, LINK.hope, LINK.healing],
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
    related: [LINK.fear, LINK.psalm23, LINK.anxiety, LINK.strength],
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
};

/** Sections of the /es/topics hub. Every Spanish topic belongs to one. */
export const SPANISH_TOPIC_GROUPS: Array<{ title: string; slugs: string[] }> = [
  { title: "Ansiedad, miedo y paz", slugs: ["anxiety", "fear", "peace"] },
  { title: "Esperanza, fortaleza y sanidad", slugs: ["hope", "strength", "healing"] },
  { title: "Salmos", slugs: ["psalm-23", "psalm-91"] },
];

export function getSpanishTopic(slug: string): SpanishTopic | undefined {
  return Object.prototype.hasOwnProperty.call(SPANISH_TOPICS, slug) ? SPANISH_TOPICS[slug] : undefined;
}
