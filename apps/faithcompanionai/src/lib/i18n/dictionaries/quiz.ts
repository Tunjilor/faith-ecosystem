// src/lib/i18n/dictionaries/quiz.ts
// Text for the interactive Bible quiz: /biblequiz and /biblequiz/results/[id].
// The questions themselves are data: English in the database, Spanish in
// src/lib/quiz-questions-es.ts.
import { defineDictionary, type Translation } from "../dictionary";

type Category = { id: string; name: string; hover?: string };
type Tier = { label: string; meaning: string; encouragement: string; steps: string[] };

const en = {
  categories: [
    { id: "general", name: "General Bible Knowledge" },
    { id: "women", name: "Women of the Bible" },
    { id: "parables", name: "Jesus' Parables" },
    { id: "christmas", name: "Christmas & the Nativity", hover: "Seasonal: the Christmas story" },
    { id: "thanksgiving", name: "Thanksgiving & Gratitude", hover: "Seasonal: gratitude in Scripture" },
    { id: "new-year", name: "New Year & New Beginnings", hover: "Seasonal: fresh starts in Scripture" },
    { id: "ai", name: "AI Bible Questions", hover: "Fresh AI-generated questions" },
    { id: "theology", name: "Theology", hover: "Fresh AI-generated questions" },
    { id: "history", name: "Church History", hover: "Fresh AI-generated questions" },
  ] as Category[],
  play: {
    heading: "Bible Quiz",
    intro: "Test your Scripture knowledge",
    restart: "Restart",
    restartTitle: "Restart resets today's quiz (if allowed)",
    genericError: "Something went wrong. Please try again.",
    resetError: "You can only reset today's quiz.",
    waking: "The database is waking up. Please try again in a few seconds.",
    unexpected: "Quiz start returned an unexpected response.",
    enterName: "Enter a display name first.",
    nameFailed: "Could not save name.",
    nameSaved: "Saved ✅",
    startFirst: "Start a quiz first.",
    answerAll: "Please answer all questions before submitting.",
    close: "Close",
    playingAs: "Playing as",
    member: "Member",
    guest: "Guest",
    answered: "answered",
    namePlaceholder: "Set your display name",
    saving: "Saving…",
    saveName: "Save name",
    signIn: "Sign in",
    category: "Category:",
    loading: "Loading quiz…",
    perfect: "Perfect score! 🎉",
    excellent: "Excellent work!",
    good: "Good effort!",
    keepGoing: "Keep studying — you've got this!",
    greatJob: "Great job!",
    accountPitch:
      "Create a free account to track your progress and avoid repeat questions. It takes 30 seconds — just your email, no password required.",
    createAccount: "Create Free Account",
    continueGuest: "Continue as Guest",
    viewResults: "View Results",
    playAgain: "Play Again",
    hideAnswers: "Hide Answers",
    seeAnswers: "See Correct Answers",
    noReview: "Review data unavailable for this session.",
    selectCategory: "Select a category above to start.",
    lastQuestion: "Last question of this quiz.",
    questionsLeft: (n: number) => `${n} questions left in this quiz.`,
    question: (n: number, total: number) => `Question ${n} of ${total}`,
    answeredCount: "Answered",
    previous: "Previous",
    next: "Next",
    submitting: "Submitting...",
    submit: "Submit & Share",
    answerToUnlock: "Answer all questions to unlock your shareable results page.",
  },
  review: {
    correct: "Correct",
    incorrect: "Incorrect",
    notAnswered: "Not answered",
    yourAnswer: "Your answer:",
    correctAnswer: "Correct answer:",
    explanation: "Explanation: ",
  },
  results: {
    heading: "Quiz Results",
    intro: "Share your score + review answers",
    category: "Category",
    completed: "Completed:",
    score: "Score",
    another: "Take Another Quiz",
    meaning: "What this result means",
    nextSteps: "What to do next",
    guidance: "Get Personalized Guidance",
    beatThis: "Can anyone beat this score?",
    review: "Review",
    shareText: (tier: string, percent: number) =>
      `I just took a Bible quiz and got "${tier}" (${percent}%).\nIt revealed something about my faith journey I didn't expect.\n\nCan you beat my score? Take the quiz:`,
    tiers: {
      scholar: {
        label: "Bible Scholar",
        meaning:
          "You have a deep, well-rounded knowledge of Scripture. This score reflects someone who spends consistent time in God's Word and takes their faith seriously.",
        encouragement:
          "That kind of depth doesn't happen by accident — it's the fruit of real commitment. You're an encouragement to those around you, whether you realise it or not. Keep going deeper.",
        steps: [
          "Explore a new book of the Bible you rarely visit",
          "Use the Devotional tool to reflect on a passage you know well but want to understand more deeply",
          "Share what you're learning — your insight could be exactly what someone else needs",
        ],
      } as Tier,
      growing: {
        label: "Growing Believer",
        meaning:
          "You have a solid foundation in Scripture and a genuine desire to grow. This score shows real engagement with the Bible — you're building something meaningful.",
        encouragement:
          "You're not just collecting knowledge — you're in motion. Faith is a journey, and you're clearly walking it with intention. Every question you got wrong is just the next thing to discover.",
        steps: [
          "Revisit the questions you missed and spend a few minutes reading the surrounding passage",
          "Try the Verse tool daily for a week — let Scripture speak to where you are right now",
          "Try the Devotional tool for deeper reflection, and save what speaks to you in your journal",
        ],
      } as Tier,
      seeker: {
        label: "Faithful Seeker",
        meaning:
          "You're somewhere in the middle — and that's exactly where growth happens. This score reflects honest engagement with Scripture, even where there are gaps.",
        encouragement:
          "Nobody starts as a scholar. The fact that you showed up, answered every question, and are reading this means something. Your curiosity about God's Word is the most important thing — that's what opens everything else.",
        steps: [
          "Pick one Bible topic that came up in the quiz and read about it this week",
          "Use the Prayer tool to ask God to give you hunger for His Word",
          "Take another quiz in a different category — each one builds your foundation",
        ],
      } as Tier,
      beginner: {
        label: "Earnest Beginner",
        meaning:
          "You're at the start of something. This score reflects where you are right now — not where you're going. Every person who knows the Bible well once stood exactly here.",
        encouragement:
          "Beginning is the hardest part, and you did it. God meets people at every level of knowledge — what matters is the open heart, not the score. You have everything you need to grow from here.",
        steps: [
          "Start with the Gospel of John — it's one of the most accessible books in the Bible",
          "Use the Verse tool to receive daily Scripture matched to what you're going through",
          "Come back and take this quiz again in two weeks — you'll be surprised how much changes",
        ],
      } as Tier,
    },
  },
  share: {
    heading: "Challenge a friend to discover their faith journey",
    withTier: (tier: string) => `You scored as a "${tier}" — see if they can match it.`,
    withoutTier: "Share your result and see how your friends compare.",
    nativeTitle: "My Bible Quiz Result",
    shared: "Shared!",
    shareResult: "Share Your Result",
    copied: "Copied!",
    copyLink: "Copy link",
    onX: "Share on X",
    copyPrompt: "Copy this link:",
    openLink: "Open share link",
  },
  leaderboard: {
    title: "Can anyone beat this score?",
    intro: "Top recent scores in this category.",
    takeQuiz: "Take the quiz",
    loading: "Loading leaderboard...",
    failed: "Could not load leaderboard.",
    empty: "No leaderboard entries yet. Be the first to set the pace.",
    rank: "Rank",
    player: "Player",
    score: "Score",
    date: "Date",
    you: "You",
    footer: "Share your result and challenge friends to beat your score.",
  },
};

const es: Translation<typeof en> = {
  categories: [
    { id: "general", name: "Conocimiento bíblico general" },
    { id: "women", name: "Mujeres de la Biblia" },
    { id: "parables", name: "Las parábolas de Jesús" },
    { id: "theology", name: "Teología" },
    { id: "history", name: "Historia de la Iglesia" },
  ],
  play: {
    heading: "Trivia bíblica",
    intro: "Pon a prueba cuánto sabes de la Biblia",
    restart: "Reiniciar",
    restartTitle: "Empezar otra vez",
    genericError: "Algo salió mal. Inténtalo de nuevo.",
    resetError: "Solo puedes reiniciar la trivia de hoy.",
    waking: "Estamos preparando la trivia. Inténtalo de nuevo en unos segundos.",
    unexpected: "No pudimos cargar la trivia. Inténtalo de nuevo.",
    enterName: "Primero escribe tu nombre.",
    nameFailed: "No se pudo guardar el nombre.",
    nameSaved: "Guardado ✅",
    startFirst: "Primero elige una categoría.",
    answerAll: "Responde todas las preguntas antes de terminar.",
    close: "Cerrar",
    playingAs: "Juegas como",
    member: "Miembro",
    guest: "Invitado",
    answered: "respondidas",
    namePlaceholder: "Escribe tu nombre",
    saving: "Guardando…",
    saveName: "Guardar nombre",
    signIn: "Iniciar sesión",
    category: "Categoría:",
    loading: "Cargando la trivia…",
    perfect: "¡Puntaje perfecto! 🎉",
    excellent: "¡Excelente trabajo!",
    good: "¡Buen esfuerzo!",
    keepGoing: "Sigue estudiando, ¡tú puedes!",
    greatJob: "¡Bien hecho!",
    accountPitch:
      "Crea una cuenta gratis para guardar tu progreso. Solo necesitas tu correo, sin contraseña.",
    createAccount: "Crear cuenta gratis",
    continueGuest: "Seguir como invitado",
    viewResults: "Ver resultados",
    playAgain: "Jugar otra vez",
    hideAnswers: "Ocultar respuestas",
    seeAnswers: "Ver respuestas correctas",
    noReview: "Las respuestas de esta partida no están disponibles.",
    selectCategory: "Elige una categoría para empezar.",
    lastQuestion: "Última pregunta de esta trivia.",
    questionsLeft: (n: number) => `Quedan ${n} preguntas en esta trivia.`,
    question: (n: number, total: number) => `Pregunta ${n} de ${total}`,
    answeredCount: "Respondidas",
    previous: "Anterior",
    next: "Siguiente",
    submitting: "Enviando...",
    submit: "Terminar y compartir",
    answerToUnlock: "Responde todas las preguntas para ver tu página de resultados.",
  },
  review: {
    correct: "Correcta",
    incorrect: "Incorrecta",
    notAnswered: "Sin responder",
    yourAnswer: "Tu respuesta:",
    correctAnswer: "Respuesta correcta:",
    explanation: "Explicación: ",
  },
  results: {
    heading: "Resultados de la trivia",
    intro: "Comparte tu puntaje y repasa las respuestas",
    category: "Categoría",
    completed: "Fecha:",
    score: "Puntaje",
    another: "Jugar otra trivia",
    meaning: "Qué significa este resultado",
    nextSteps: "Qué puedes hacer ahora",
    guidance: "Crear un devocional para mí",
    beatThis: "¿Alguien puede superar este puntaje?",
    review: "Repaso",
    shareText: (tier: string, percent: number) =>
      `Jugué una trivia bíblica y mi resultado fue “${tier}” (${percent}%).\n\n¿Puedes superar mi puntaje? Juega aquí:`,
    tiers: {
      scholar: {
        label: "Gran conocimiento bíblico",
        meaning:
          "Conoces muy bien las Escrituras. Este puntaje suele ser fruto de pasar tiempo con la Palabra de Dios de forma constante.",
        encouragement:
          "Ese conocimiento no llega por casualidad: es fruto de tu dedicación. Animas a quienes te rodean, aunque no siempre lo notes. Sigue profundizando.",
        steps: [
          "Lee un libro de la Biblia que casi nunca visitas",
          "Crea un devocional sobre un pasaje que ya conoces y quieres entender mejor",
          "Comparte lo que aprendes: puede ser justo lo que otra persona necesita",
        ],
      },
      growing: {
        label: "En pleno crecimiento",
        meaning:
          "Tienes una base sólida en las Escrituras y un deseo sincero de crecer. Este puntaje muestra que pasas tiempo con la Biblia.",
        encouragement:
          "La fe es un camino y lo estás recorriendo con intención. Cada pregunta que fallaste es simplemente lo próximo que vas a descubrir.",
        steps: [
          "Vuelve a las preguntas que fallaste y lee el pasaje completo en tu Biblia",
          "Busca un versículo cada día durante una semana",
          "Crea un devocional y guarda en tu diario lo que más te hable",
        ],
      },
      seeker: {
        label: "Corazón que busca",
        meaning:
          "Estás a mitad de camino, y ahí es donde se crece. Este puntaje refleja un interés sincero por las Escrituras, aunque todavía haya cosas por aprender.",
        encouragement:
          "Nadie empieza sabiéndolo todo. Respondiste cada pregunta y sigues aquí, y eso ya dice mucho. Tu curiosidad por la Palabra de Dios es lo más importante.",
        steps: [
          "Elige un tema de la trivia y lee sobre él esta semana",
          "Crea una oración para pedirle a Dios hambre de su Palabra",
          "Juega otra categoría: cada una fortalece tu base",
        ],
      },
      beginner: {
        label: "Un buen comienzo",
        meaning:
          "Estás empezando algo valioso. Este puntaje muestra dónde estás hoy, no hasta dónde vas a llegar. Todos los que conocen bien la Biblia empezaron aquí.",
        encouragement:
          "Empezar es lo más difícil, y ya lo hiciste. Dios nos recibe sin importar cuánto sabemos: lo que cuenta es un corazón dispuesto, no el puntaje.",
        steps: [
          "Empieza por el Evangelio de Juan, uno de los libros más fáciles de leer",
          "Busca un versículo para lo que estás viviendo",
          "Vuelve a jugar en dos semanas: te va a sorprender cuánto aprendiste",
        ],
      },
    },
  },
  share: {
    heading: "Reta a un amigo a jugar",
    withTier: (tier: string) => `Tu resultado fue “${tier}”. ¿Podrá igualarlo?`,
    withoutTier: "Comparte tu resultado y compáralo con el de tus amigos.",
    nativeTitle: "Mi resultado en la trivia bíblica",
    shared: "¡Compartido!",
    shareResult: "Compartir mi resultado",
    copied: "¡Copiado!",
    copyLink: "Copiar enlace",
    onX: "Compartir en X",
    copyPrompt: "Copia este enlace:",
    openLink: "Abrir el enlace para compartir",
  },
  leaderboard: {
    title: "¿Alguien puede superar este puntaje?",
    intro: "Los mejores puntajes de esta categoría.",
    takeQuiz: "Jugar la trivia",
    loading: "Cargando la tabla...",
    failed: "No pudimos cargar la tabla.",
    empty: "Aún no hay puntajes. ¡Sé la primera persona en aparecer!",
    rank: "Lugar",
    player: "Jugador",
    score: "Puntaje",
    date: "Fecha",
    you: "Tú",
    footer: "Comparte tu resultado y reta a tus amigos a superarlo.",
  },
};

export const quiz = defineDictionary(en, es);
