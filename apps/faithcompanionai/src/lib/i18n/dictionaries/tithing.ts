// src/lib/i18n/dictionaries/tithing.ts
// Text for the long-form guide at /tithing. Page metadata lives in
// src/app/tithing/page.tsx.
//
// *word* marks emphasis; the page renders it as <em>.
//
// Spanish verses are quoted from the Reina-Valera 1909 (public domain), with
// spelling modernized by modernizeRv1909 like the rest of the site. Never
// paste a copyrighted translation (RVR1960, NVI, NTV) here.
import { defineDictionary, type Translation } from "../dictionary";
import { modernizeRv1909 } from "../rv1909-text";

const en = {
  hero: {
    eyebrow: "Biblical giving • tithe meaning • how to calculate",
    heading: "What Is Tithing? A Complete Biblical Guide",
    intro:
      "Tithing is one of the oldest acts of worship in Scripture. Whether you are new to the concept or looking to deepen your understanding, this guide walks through what the Bible says, which verses apply, and how to put it into practice.",
    cta: "Calculate Your Tithe Now →",
    points: ["Free calculator", "Gross or net", "Scripture-grounded"],
  },
  definition: {
    eyebrow: "Definition",
    heading: "What Is Tithing?",
    paragraphs: [
      "The word *tithe* comes from the Old English *teotha*, meaning “tenth.” In its simplest definition, tithing is the practice of giving 10% of your income or increase to God — typically through the local church or a ministry. It is an act of worship that acknowledges God as the ultimate source of every resource you have.",
      "The 10% principle appears throughout the Old Testament as a standard of faithful giving. It was not framed as optional generosity but as a foundational act of obedience — returning to God what already belongs to Him.",
      "The Old Testament roots of tithing go back even before the Mosaic Law. Abraham gave a tenth of everything to Melchizedek (Genesis 14:20), and Jacob vowed to give a tenth to God at Bethel (Genesis 28:22). By the time the Law was formally given, the tithe was codified as a specific obligation for God's people — supporting the Levites, the temple, and those in need.",
    ],
  },
  verses: {
    eyebrow: "Scripture",
    heading: "Key Bible Verses on Tithing",
    intro:
      "These passages form the biblical foundation for the practice of tithing across both the Old and New Testament traditions.",
    items: [
      {
        reference: "Malachi 3:10",
        verse:
          '"Bring the whole tithe into the storehouse, that there may be food in my house. Test me in this," says the Lord Almighty, "and see if I will not throw open the floodgates of heaven and pour out so much blessing that there will not be room enough to store it."',
        explanation:
          "This is the most cited tithing verse in the Old Testament. God directly invites His people to test His faithfulness through their obedience in giving — a rare and remarkable promise.",
      },
      {
        reference: "Proverbs 3:9",
        verse: '"Honor the Lord with your wealth, with the firstfruits of all your crops."',
        explanation:
          'The concept of "firstfruits" meant giving from the first and best of what you received, not the leftovers. It reflects a posture of trust — acknowledging that everything comes from God.',
      },
      {
        reference: "Genesis 14:20",
        verse:
          '"And praise be to God Most High, who delivered your enemies into your hand." Then Abram gave him a tenth of everything.',
        explanation:
          "This is one of the earliest recorded tithes in Scripture — Abraham giving a tenth to Melchizedek, the priest of God Most High. It predates the Mosaic Law, showing that the practice of giving a tenth has deep roots.",
      },
      {
        reference: "Leviticus 27:30",
        verse:
          '"A tithe of everything from the land, whether grain from the soil or fruit from the trees, belongs to the Lord; it is holy to the Lord."',
        explanation:
          "Under the Mosaic Law, the tithe was formally established as belonging to God. The language is explicit: it is not a gift from you to God — it already belongs to Him.",
      },
    ],
  },
  versus: {
    heading: "Tithe vs. Offering: What's the Difference?",
    intro:
      "These two terms are often used interchangeably, but they are distinct in both definition and purpose.",
    titheLabel: "The Tithe",
    tithePoints: [
      "Exactly 10% of your income or increase",
      "Considered a baseline obligation in the Old Testament",
      "Typically directed to the local church or storehouse",
      "Described as “holy to the Lord” in Leviticus 27:30",
      "A fixed, consistent percentage — not circumstantial",
    ],
    offeringLabel: "The Offering",
    offeringPoints: [
      "Any gift given above and beyond the tithe",
      "Voluntary — motivated by gratitude or a specific need",
      "Can go to missions, charities, or individuals in need",
      "No fixed amount — given as led by the Spirit",
      "Reflects generosity, not obligation",
    ],
    summary:
      "In practice, many Christians tithe first (10%) and then give offerings as they feel led — treating the tithe as a floor, not a ceiling, for generosity.",
  },
  grossOrNet: {
    heading: "Should You Tithe on Gross or Net Income?",
    intro:
      "This is one of the most common practical questions Christians ask. The Bible does not spell out gross versus net — so thoughtful believers land in different places. Here are both views presented fairly.",
    grossHeading: "Tithe on Gross",
    grossBody:
      "Those who tithe on gross income argue that the\u00a0*firstfruits* principle (Proverbs 3:9) points to giving from your total earnings before deductions. The gross amount reflects what God actually provided — taxes are simply what is owed to Caesar afterward. Many see this as the more generous and faith-forward posture.",
    netHeading: "Tithe on Net",
    netBody:
      "Those who tithe on net (take-home) pay reason that you can only give from what you actually control. You cannot spend the taxes withheld before you receive your paycheck, so giving 10% of what you take home is a faithful and honest reflection of your available increase. Both views are held by sincere, generous believers.",
    ctaText:
      "Not sure what 10% of your income looks like? Our built-in tithe calculator handles both gross and net — weekly, bi-weekly, monthly, or annual.",
    cta: "Try the Calculator →",
  },
  today: {
    heading: "Do Christians Still Tithe Today?",
    intro:
      "This question touches on the relationship between the Old Testament Law and the New Covenant — a topic where faithful theologians hold different views.",
    oldHeading: "The Old Testament View",
    oldBody:
      "Under the Mosaic Law, tithing was commanded and specific — a tenth of crops, herds, and produce went to support the Levites, the temple, and the poor. It was embedded in the covenant life of Israel, tied to land, harvest, and the priesthood system.",
    newHeading: "The New Testament Perspective",
    newBody:
      "The New Testament does not repeat the tithe as a formal law for believers — but it raises the bar on generosity. Paul's instruction in 2 Corinthians reframes giving around the heart, not the percentage:",
    corinthians: {
      verse:
        "“Each of you should give what you have decided in your heart to give, not reluctantly or under compulsion, for God loves a cheerful giver.”",
      reference: "2 Corinthians 9:7",
    },
    jesusBody:
      "At the same time, Jesus did not dismiss tithing — He affirmed it while pointing to something deeper. In Matthew 23:23, He rebuked the Pharisees not for tithing but for neglecting what mattered most:",
    matthew: {
      verse:
        "“Woe to you, teachers of the law and Pharisees, you hypocrites! You give a tenth of your spices — mint, dill and cumin. But you have neglected the more important matters of the law — justice, mercy and faithfulness. You should have practiced the latter, without neglecting the former.”",
      reference: "Matthew 23:23",
    },
    summary:
      "Most Christian traditions today treat tithing as a wise starting point for giving — not a legal requirement, but a meaningful, biblical benchmark that reflects faithful stewardship and a heart oriented toward God rather than money.",
  },
  why: {
    eyebrow: "The practice",
    heading: "Why People Tithe",
    intro:
      "For most believers, tithing is less about obligation and more about what it does to the heart.",
    items: [
      {
        title: "Faith Discipline",
        body: "Tithing is one of the few tangible ways to practice trusting God with something concrete. Writing that check or automating that transfer is an act of belief — that God provides and that His economy works differently than the world's.",
      },
      {
        title: "Generosity Formation",
        body: "Consistently giving trains you away from scarcity thinking. Over time, tithers report that the practice reshapes how they view money entirely — from something to hold tightly to something held loosely.",
      },
      {
        title: "Trust in God's Provision",
        body: "When you tithe, you are not hoping God will cover the gap — you are declaring that He already has. It reframes your finances around sufficiency rather than fear, aligning with Malachi 3:10's promise of overflow.",
      },
      {
        title: "Supporting Ministry",
        body: "The tithe funds the local church — pastors, programs, missions, and outreach. Your giving is part of something larger than a personal spiritual discipline; it is what makes collective ministry possible.",
      },
    ],
  },
  tools: {
    eyebrow: "Resources",
    heading: "Faith Tools to Support Your Giving Journey",
    intro:
      "Practical tools built for believers who want to go beyond reading about faith and actually practice it.",
    open: "Open tool →",
    tithe: {
      name: "Tithe Calculator",
      description:
        "Calculate exactly what 10% of your income looks like — gross, net, weekly, monthly, or annual. Fast and free.",
      tag: "Calculate your tithe",
    },
    prayer: {
      name: "Prayer Generator",
      description:
        "Generate a personal prayer for your giving journey — whether you are just starting to tithe or deepening your generosity practice.",
      tag: "Personalized prayer",
    },
    verse: {
      name: "Bible Verse Generator",
      description:
        "Get scripture tailored to your specific faith question — including verses on generosity, stewardship, and financial trust.",
      tag: "Scripture on demand",
    },
  },
  next: {
    eyebrow: "Next step",
    heading: "Grow Beyond the Calculation",
    body: "Tithing is a starting point, not a finish line. If you are ready to build a deeper, more consistent faith practice — prayer, scripture, and daily devotion are all part of the journey.",
    // The dashboard is English-only, so Spanish sends readers to a translated page.
    primary: { label: "Open Faith Dashboard", href: "/dashboard" },
    prayer: "Generate a Prayer",
    verse: "Find a Verse",
  },
};

const es: Translation<typeof en> = {
  hero: {
    eyebrow: "Dar según la Biblia • qué significa el diezmo • cómo calcularlo",
    heading: "¿Qué es el diezmo? Guía bíblica completa",
    intro:
      "El diezmo es uno de los actos de adoración más antiguos de las Escrituras. Si el tema es nuevo para ti o quieres entenderlo mejor, esta guía explica qué dice la Biblia, cuáles son los versículos clave y cómo ponerlo en práctica.",
    cta: "Calcula tu diezmo ahora →",
    points: ["Calculadora gratis", "Ingresos brutos o netos", "Con base en la Biblia"],
  },
  definition: {
    eyebrow: "Definición",
    heading: "¿Qué es el diezmo y cuánto se da?",
    paragraphs: [
      "La palabra *diezmo* viene del latín *decimus*, que significa “décimo”. Diezmar es dar a Dios la décima parte, es decir, el 10% de tus ingresos, por lo general a través de tu iglesia local o de un ministerio. Es un acto de adoración que reconoce a Dios como la fuente de todo lo que tienes.",
      "Para saber cuánto es, multiplica tus ingresos por 0.10. El diezmo de 1,000 es 100, el de 2,000 es 200 y el de 10,000 es 1,000, sea cual sea la moneda de tu país.",
      "El principio del 10% aparece en distintas partes del Antiguo Testamento como medida de fidelidad al dar. No se presentaba como una generosidad opcional, sino como un acto básico de obediencia: devolverle a Dios lo que ya es suyo.",
      "Sus raíces son anteriores a la ley de Moisés. Abraham le dio a Melquisedec la décima parte de todo (Génesis 14:20) y Jacob prometió en Betel apartar el diezmo para Dios (Génesis 28:22). Más tarde, la Ley estableció el diezmo como una obligación específica del pueblo de Dios, para sostener a los levitas, el templo y a los necesitados.",
    ],
  },
  verses: {
    eyebrow: "Escrituras",
    heading: "Versículos clave de la Biblia sobre el diezmo",
    intro:
      "Estos pasajes son la base bíblica de la práctica del diezmo. El texto es de la Reina-Valera 1909, con ortografía actualizada.",
    items: [
      {
        reference: "Malaquías 3:10 (RV1909)",
        verse: modernizeRv1909(
          "Traed todos los diezmos al alfolí, y haya alimento en mi casa; y probadme ahora en esto, dice Jehová de los ejércitos, si no os abriré las ventanas de los cielos, y vaciaré sobre vosotros bendición hasta que sobreabunde.",
        ),
        explanation:
          "Es el versículo sobre el diezmo más citado del Antiguo Testamento. El *alfolí* era el granero o almacén del templo. Dios invita a su pueblo a poner a prueba su fidelidad por medio de la obediencia al dar, una promesa poco común y extraordinaria.",
      },
      {
        reference: "Proverbios 3:9 (RV1909)",
        verse: modernizeRv1909("Honra á Jehová de tu sustancia, y de las primicias de todos tus frutos."),
        explanation:
          "Dar las *primicias* significaba entregar lo primero y lo mejor de lo recibido, no lo que sobraba. Refleja una actitud de confianza: reconocer que todo viene de Dios.",
      },
      {
        reference: "Génesis 14:20 (RV1909)",
        verse: modernizeRv1909(
          "Y bendito sea el Dios alto, que entregó tus enemigos en tu mano. Y dióle Abram los diezmos de todo.",
        ),
        explanation:
          "Es uno de los primeros diezmos que registra la Biblia: Abraham le da la décima parte a Melquisedec, sacerdote del Dios Altísimo. Ocurrió antes de la ley de Moisés, lo que muestra que la práctica de dar la décima parte tiene raíces profundas.",
      },
      {
        reference: "Levítico 27:30 (RV1909)",
        verse: modernizeRv1909(
          "Y todas las décimas de la tierra, así de la simiente de la tierra como del fruto de los árboles, de Jehová son: es cosa consagrada á Jehová.",
        ),
        explanation:
          "La ley de Moisés estableció formalmente que el diezmo pertenece a Dios. El lenguaje es explícito: no es un regalo que tú le haces a Dios, sino algo que ya es suyo.",
      },
    ],
  },
  versus: {
    heading: "Diezmo y ofrenda: ¿cuál es la diferencia?",
    intro:
      "Muchas veces estas dos palabras se usan como si fueran lo mismo, pero su definición y su propósito son distintos.",
    titheLabel: "El diezmo",
    tithePoints: [
      "Es exactamente el 10% de tus ingresos",
      "En el Antiguo Testamento era una obligación básica",
      "Por lo general se entrega a la iglesia local",
      "Levítico 27:30 lo llama “cosa consagrada a Jehová”",
      "Es un porcentaje fijo y constante, que no depende de las circunstancias",
    ],
    offeringLabel: "La ofrenda",
    offeringPoints: [
      "Es todo lo que das además del diezmo",
      "Es voluntaria y nace de la gratitud o de una necesidad concreta",
      "Puede ser para misiones, obras de caridad o personas necesitadas",
      "No tiene un monto fijo: se da según la guía del Espíritu",
      "Refleja generosidad, no obligación",
    ],
    summary:
      "En la práctica, muchos cristianos primero dan el diezmo (10%) y después ofrendan según lo sienten en su corazón. Para ellos, el diezmo es el punto de partida de la generosidad, no el límite.",
  },
  grossOrNet: {
    heading: "¿El diezmo se da sobre los ingresos brutos o netos?",
    intro:
      "Es una de las preguntas prácticas más comunes entre los cristianos. La Biblia no habla de ingresos brutos o netos, así que hay creyentes sinceros con opiniones distintas. Estas son las dos posturas.",
    grossHeading: "Diezmar sobre los ingresos brutos",
    grossBody:
      "Quienes diezman sobre sus ingresos brutos señalan que el principio de las *primicias* (Proverbios 3:9) apunta a dar del total que ganas, antes de cualquier descuento. El monto bruto refleja lo que Dios realmente proveyó, y los impuestos son lo que después se le debe al César. Muchos la consideran la postura más generosa y de mayor fe.",
    netHeading: "Diezmar sobre los ingresos netos",
    netBody:
      "Quienes diezman sobre sus ingresos netos razonan que solo puedes dar de lo que de verdad está en tus manos. No puedes disponer de los impuestos que te descuentan antes de recibir tu pago, así que dar el 10% de lo que recibes es una forma fiel y honesta de diezmar. Hay creyentes sinceros y generosos en ambas posturas.",
    ctaText:
      "¿No sabes cuánto es el 10% de tus ingresos? Nuestra calculadora de diezmo sirve para ingresos brutos o netos: por semana, cada dos semanas, por mes o por año.",
    cta: "Usar la calculadora →",
  },
  today: {
    heading: "¿Los cristianos deben diezmar hoy?",
    intro:
      "Esta pregunta tiene que ver con la relación entre la Ley del Antiguo Testamento y el nuevo pacto, un tema en el que teólogos fieles tienen opiniones distintas.",
    oldHeading: "El Antiguo Testamento",
    oldBody:
      "Bajo la ley de Moisés, el diezmo era un mandamiento específico: la décima parte de las cosechas y del ganado sostenía a los levitas, el templo y a los pobres. Formaba parte de la vida de Israel bajo el pacto y estaba ligado a la tierra, la cosecha y el sacerdocio.",
    newHeading: "El Nuevo Testamento",
    newBody:
      "El Nuevo Testamento no repite el diezmo como una ley formal para los creyentes, pero llama a una generosidad aún mayor. En 2 Corintios, Pablo pone el énfasis en el corazón y no en el porcentaje:",
    corinthians: {
      verse: modernizeRv1909(
        "“Cada uno dé como propuso en su corazón: no con tristeza, ó por necesidad; porque Dios ama el dador alegre.”",
      ),
      reference: "2 Corintios 9:7 (RV1909)",
    },
    jesusBody:
      "Al mismo tiempo, Jesús no rechazó el diezmo: lo afirmó y señaló algo más profundo. En Mateo 23:23 no reprendió a los fariseos por diezmar, sino por descuidar lo más importante:",
    matthew: {
      verse: modernizeRv1909(
        "“¡Ay de vosotros, escribas y Fariseos, hipócritas! porque diezmáis la menta y el eneldo y el comino, y dejasteis lo que es lo más grave de la ley, es á saber, el juicio y la misericordia y la fe: esto era menester hacer, y no dejar lo otro.”",
      ),
      reference: "Mateo 23:23 (RV1909)",
    },
    summary:
      "Hoy, muchas tradiciones cristianas ven el diezmo como un buen punto de partida para dar: no como un requisito legal, sino como una referencia bíblica valiosa que refleja una buena administración y un corazón puesto en Dios y no en el dinero.",
  },
  why: {
    eyebrow: "La práctica",
    heading: "¿Por qué se da el diezmo?",
    intro:
      "Para muchos creyentes, el diezmo tiene menos que ver con la obligación y más con lo que produce en el corazón.",
    items: [
      {
        title: "Disciplina de fe",
        body: "El diezmo es una de las formas más concretas de practicar la confianza en Dios. Apartar ese dinero o programar esa transferencia es un acto de fe: creer que Dios provee y que su economía funciona de otra manera que la del mundo.",
      },
      {
        title: "Un corazón generoso",
        body: "Dar con constancia te ayuda a dejar de pensar desde la escasez. Con el tiempo, muchas personas que diezman cuentan que cambió su manera de ver el dinero: dejaron de aferrarse a él y aprendieron a soltarlo.",
      },
      {
        title: "Confianza en la provisión de Dios",
        body: "Diezmar es declarar que confías en que Dios suplirá lo que necesitas. Te ayuda a ver tus finanzas desde la confianza y no desde el temor, en línea con la promesa de bendición de Malaquías 3:10.",
      },
      {
        title: "Apoyo al ministerio",
        body: "El diezmo sostiene a la iglesia local: pastores, programas, misiones y ayuda a la comunidad. Lo que das es parte de algo más grande que una disciplina espiritual personal; hace posible el ministerio de todos.",
      },
    ],
  },
  tools: {
    eyebrow: "Recursos",
    heading: "Herramientas de fe para acompañarte al dar",
    intro:
      "Herramientas prácticas para creyentes que quieren ir más allá de leer sobre la fe y vivirla cada día.",
    open: "Abrir herramienta →",
    tithe: {
      name: "Calculadora de diezmo",
      description:
        "Calcula exactamente cuánto es el 10% de tus ingresos, brutos o netos, por semana, mes o año. Rápida y gratis.",
      tag: "Calcula tu diezmo",
    },
    prayer: {
      name: "Generador de oraciones",
      description:
        "Crea una oración personal para este camino, ya sea que apenas empieces a diezmar o que quieras crecer en generosidad.",
      tag: "Oración personalizada",
    },
    verse: {
      name: "Generador de versículos bíblicos",
      description:
        "Encuentra versículos para tu pregunta de fe, por ejemplo sobre la generosidad, la buena administración y la confianza en Dios con el dinero.",
      tag: "Versículos para ti",
    },
  },
  next: {
    eyebrow: "Siguiente paso",
    heading: "Más allá del cálculo",
    body: "El diezmo es un punto de partida, no la meta. Si quieres una vida de fe más profunda y constante, la oración, la lectura de la Biblia y el devocional diario también son parte del camino.",
    primary: { label: "Calcular mi diezmo", href: "/tools/tithe" },
    prayer: "Crear una oración",
    verse: "Buscar un versículo",
  },
};

export const tithing = defineDictionary(en, es);
