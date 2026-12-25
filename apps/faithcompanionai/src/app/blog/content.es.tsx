// src/app/blog/content.es.tsx
// Spanish versions of blog posts, keyed by the English slug. To add one:
//   1. add it here
//   2. add "/blog/<slug>" to TRANSLATED_ROUTES in src/lib/i18n/config.ts
// Posts without an entry keep offering Google's automatic translation.
import type { ReactNode } from "react";
import Link from "next/link";
import type { BlogPost } from "./content";

export type SpanishPost = Pick<
  BlogPost,
  "title" | "excerpt" | "date" | "dateISO" | "readTime" | "keywords" | "description" | "body"
>;

const h2 = "mt-10 scroll-mt-24 text-2xl font-bold text-white md:text-3xl";
const p = "mt-4 text-sm leading-7 text-white/75 md:text-base";
const li = "text-sm leading-7 text-white/75 md:text-base";
const card = "rounded-2xl border border-white/10 bg-white/5 p-5";

type QuizSection = { id: string; heading: string; intro?: string; questions: readonly (readonly [string, string])[] };

// Adapted from the English post rather than translated line by line:
//   - "Jesus wept" is not the shortest verse in Spanish Bibles, so that question changed
//   - Catholic Bibles have 73 books, which many Spanish readers will expect to see
//   - Jonah is cited by chapter because verse numbering differs between Spanish Bibles
//   - a repeated question and a New Testament one in the Old Testament list were replaced
const QUIZ: readonly QuizSection[] = [
  {
    id: "faciles",
    heading: "Preguntas bíblicas fáciles para principiantes",
    intro: "Son ideales para empezar con cualquier edad: no hace falta haber estudiado la Biblia.",
    questions: [
      ["¿Cuántos libros tiene la Biblia?", "66 en la Biblia protestante (39 del Antiguo Testamento y 27 del Nuevo). La Biblia católica tiene 73."],
      ["¿Qué hizo Jesús ante la tumba de su amigo Lázaro?", "Lloró, y después lo resucitó (Juan 11:35–44)"],
      ["¿Quién construyó el arca?", "Noé (Génesis 6–7)"],
      ["¿En qué ciudad nació Jesús?", "En Belén (Lucas 2:4–7)"],
      ["¿Quién bautizó a Jesús?", "Juan el Bautista (Mateo 3:13–17)"],
      ["¿Cuál fue el primer milagro de Jesús?", "Convertir el agua en vino en las bodas de Caná (Juan 2:1–11)"],
      ["¿Cuántos apóstoles escogió Jesús?", "12 (Lucas 6:12–16)"],
      ["¿Quién negó a Jesús tres veces?", "Pedro (Lucas 22:54–62)"],
      ["¿Cuál es el último libro de la Biblia?", "El Apocalipsis"],
      ["¿A quién se lo tragó un gran pez?", "A Jonás (Jonás 1–2)"],
    ],
  },
  {
    id: "antiguo-testamento",
    heading: "Preguntas del Antiguo Testamento (nivel medio)",
    questions: [
      ["¿Quién fue el primer rey de Israel?", "Saúl (1 Samuel 10:1)"],
      ["¿Qué salmo empieza con “Jehová es mi pastor” o “El Señor es mi pastor”?", "El Salmo 23 (22 en algunas Biblias católicas)"],
      ["¿Cuántos días llovió durante el diluvio?", "40 días y 40 noches (Génesis 7:12)"],
      ["¿Quién venció al gigante Goliat con una honda y una piedra?", "David (1 Samuel 17:49–50)"],
      ["¿Qué mujer escondió a los espías israelitas en Jericó?", "Rahab (Josué 2)"],
      ["¿A quién se le atribuyen más salmos?", "Al rey David: 73 de los 150 llevan su nombre en el título"],
      ["¿Qué señal le dio Dios a Noé después del diluvio?", "El arcoíris (Génesis 9:13)"],
      ["¿A quién vendieron como esclavo sus propios hermanos?", "A José (Génesis 37:28)"],
      ["¿Qué le dio Dios a Moisés en el monte Sinaí?", "Los Diez Mandamientos (Éxodo 20)"],
      ["¿Qué profeta subió al cielo en un torbellino, junto a un carro de fuego?", "Elías (2 Reyes 2:11)"],
    ],
  },
  {
    id: "nuevo-testamento",
    heading: "Preguntas del Nuevo Testamento (nivel medio)",
    questions: [
      ["¿Quién escribió más cartas del Nuevo Testamento?", "El apóstol Pablo: 13 llevan su nombre"],
      ["¿Cuáles son los cuatro Evangelios?", "Mateo, Marcos, Lucas y Juan"],
      ["¿A quién se le apareció primero Jesús resucitado?", "A María Magdalena (Marcos 16:9; Juan 20:14–16)"],
      ["¿Cuáles son los dos mandamientos más importantes, según Jesús?", "Amar a Dios y amar al prójimo (Mateo 22:37–39)"],
      ["¿Qué discípulo caminó sobre el agua hacia Jesús?", "Pedro (Mateo 14:28–29)"],
      ["¿Con qué alimentó Jesús a cinco mil personas?", "Con cinco panes y dos peces (Juan 6:1–14)"],
      ["¿Quién quedó ciego en el camino a Damasco?", "Saulo, después conocido como Pablo (Hechos 9:1–9)"],
      ["¿Cuál es el fruto del Espíritu?", "Amor, gozo, paz, paciencia, benignidad, bondad, fe, mansedumbre y templanza (Gálatas 5:22–23)"],
      ["¿Quién le pidió a Pilato el cuerpo de Jesús?", "José de Arimatea (Juan 19:38)"],
      ["¿Qué pudieron hacer los discípulos al recibir el Espíritu Santo en Pentecostés?", "Hablar en otras lenguas (Hechos 2:1–4)"],
    ],
  },
  {
    id: "mujeres",
    heading: "Preguntas sobre mujeres de la Biblia (nivel medio)",
    questions: [
      ["¿Quién le dijo a su suegra: “Tu pueblo será mi pueblo, y tu Dios mi Dios”?", "Rut, a Noemí (Rut 1:16)"],
      ["¿Qué mujer fue jueza y guio a Israel a la victoria?", "Débora (Jueces 4–5)"],
      ["¿Quién llegó a ser reina de Persia y salvó al pueblo judío?", "Ester (Ester 7)"],
      ["¿Quién fue la madre de Juan el Bautista?", "Elisabet, también llamada Isabel (Lucas 1:13)"],
      ["¿Quién le rogó a Dios por un hijo y tuvo a Samuel?", "Ana (1 Samuel 1)"],
      ["¿Qué profetisa dirigió el canto de las mujeres después de cruzar el mar Rojo?", "María (o Miriam), hermana de Aarón y Moisés (Éxodo 15:20–21)"],
      ["¿Qué vendedora de púrpura creyó al escuchar a Pablo en Filipos?", "Lidia (Hechos 16:14–15)"],
      ["¿Quién entregó a Sansón a sus enemigos?", "Dalila (Jueces 16:18–19)"],
      ["¿Quién fue la esposa de Abraham y madre de Isaac?", "Sara (Génesis 21:2–3)"],
      ["¿Qué mujer ungió los pies de Jesús con un perfume muy caro?", "María de Betania, hermana de Marta y Lázaro (Juan 12:3)"],
    ],
  },
  {
    id: "parabolas",
    heading: "Preguntas sobre las parábolas de Jesús (nivel difícil)",
    questions: [
      ["En la parábola del hijo pródigo, ¿qué le dio el padre a su hijo cuando volvió?", "Ropa, un anillo, calzado y una fiesta (Lucas 15:22–23)"],
      ["En la parábola del sembrador, ¿qué pasó con la semilla que cayó entre piedras?", "Brotó, pero se secó porque no tenía raíz (Mateo 13:5–6)"],
      ["En la parábola de las diez vírgenes, ¿por qué cinco eran insensatas?", "Porque no llevaron aceite para sus lámparas (Mateo 25:3)"],
      ["En la parábola de los talentos, ¿qué hizo el siervo que recibió uno solo?", "Lo escondió en la tierra por miedo (Mateo 25:18, 25)"],
      ["¿Qué enseña la parábola del grano de mostaza?", "Que el reino de los cielos empieza pequeño y crece mucho (Mateo 13:31–32)"],
      ["En la parábola del buen samaritano, ¿quién ayudó por fin al hombre herido?", "Un samaritano, de un pueblo con el que los judíos no se trataban (Lucas 10:33; Juan 4:9)"],
      ["En la historia del rico y Lázaro, ¿adónde fue Lázaro al morir?", "Al seno de Abraham (Lucas 16:22)"],
      ["En la parábola de la oveja perdida, ¿qué hace el pastor cuando la encuentra?", "La pone sobre sus hombros y llama a sus amigos para celebrar (Lucas 15:5–6)"],
      ["¿De qué trata la parábola del siervo malvado?", "De un hombre al que le perdonaron una deuda enorme y no quiso perdonar una pequeña (Mateo 18:23–35)"],
      ["En el juicio de las ovejas y los cabritos, ¿qué diferencia a unos de otros?", "Cómo trataron a los hambrientos, los forasteros, los enfermos y los presos (Mateo 25:31–46)"],
    ],
  },
  {
    id: "teologia",
    heading: "Preguntas de teología e historia de la Iglesia (nivel difícil)",
    questions: [
      ["¿Qué significa “justificación por la fe”?", "Que Dios declara justa a la persona por su fe en Cristo y no por sus obras (Romanos 3:28)"],
      ["¿Qué es la unión hipostática?", "La doctrina de que Jesús es plenamente Dios y plenamente hombre en una sola persona (Concilio de Calcedonia, año 451)"],
      ["¿Quién escribió las 95 tesis de Wittenberg?", "Martín Lutero, en 1517. Con ellas empezó la Reforma protestante."],
      ["¿Qué afirmó el Concilio de Nicea en el año 325?", "Que Cristo es plenamente divino, frente al arrianismo"],
      ["¿Qué es la santificación?", "El proceso por el que Dios nos transforma para ser cada vez más como Cristo (2 Corintios 3:18)"],
      ["¿Quién tradujo la Biblia al latín en la versión llamada Vulgata?", "San Jerónimo, por encargo del papa Dámaso I"],
      ["¿Qué significa “sola scriptura”?", "Que solo la Escritura es la autoridad final en la fe y la práctica. Es un principio de la Reforma."],
      ["¿Qué es la Gran Comisión?", "El mandato de Jesús de hacer discípulos en todas las naciones (Mateo 28:19–20)"],
      ["¿En qué año se fecha el Gran Cisma entre Oriente y Occidente?", "En 1054. Separó a la Iglesia católica romana y a la ortodoxa."],
      ["¿Quién fundó el movimiento metodista?", "John Wesley, en la Inglaterra del siglo XVIII"],
    ],
  },
];

const bibleQuizBody: ReactNode = (
  <article>
    <p className={p}>
      ¿Preparas una noche de trivia en la iglesia, un juego para el grupo de jóvenes o un rato en
      familia? Aquí tienes 60 preguntas bíblicas con respuestas y su cita, en seis categorías: desde
      las más fáciles hasta otras que pondrán a prueba a quienes conocen bien la Biblia.
    </p>

    <nav aria-label="Categorías" className={`mt-6 ${card}`}>
      <ul className="space-y-2">
        {QUIZ.map((section) => (
          <li key={section.id} className={li}>
            <a href={`#${section.id}`} className="text-orange-300 underline underline-offset-4 hover:text-orange-200">
              {section.heading}
            </a>
          </li>
        ))}
      </ul>
    </nav>

    {QUIZ.map((section, s) => (
      <section key={section.id} aria-labelledby={section.id}>
        <h2 id={section.id} className={h2}>{section.heading}</h2>
        {section.intro && <p className={p}>{section.intro}</p>}
        <div className="mt-4 space-y-4">
          {section.questions.map(([question, answer], i) => (
            <div key={question} className={card}>
              <div className="text-sm font-semibold text-white">{s * 10 + i + 1}. {question}</div>
              <div className="mt-1 text-sm leading-6 text-white/70">Respuesta: {answer}</div>
            </div>
          ))}
        </div>
      </section>
    ))}

    <h2 className={h2}>Cómo usar estas preguntas bíblicas</h2>
    <ul className="mt-4 list-disc space-y-2 pl-4 marker:text-orange-400">
      <li className={li}><strong>Trivia en la iglesia:</strong> usa cada categoría como una ronda y juega por equipos.</li>
      <li className={li}><strong>Devocional en familia:</strong> elige cinco preguntas por noche y conversen sobre las respuestas.</li>
      <li className={li}><strong>Escuela dominical:</strong> mezcla preguntas fáciles y medias si hay distintas edades.</li>
      <li className={li}><strong>Grupo de jóvenes:</strong> guarda las difíciles para los desempates.</li>
      <li className={li}><strong>Estudio personal:</strong> busca en tu Biblia los pasajes de las preguntas que falles.</li>
    </ul>
    <p className={p}>
      Los nombres y la numeración de algunos versículos pueden variar un poco según la Biblia que uses.
    </p>

    <div className="mt-8 rounded-[24px] border border-white/10 bg-white/5 p-6 text-center">
      <div className="text-lg font-bold text-white">¿Quieres seguir leyendo la Biblia?</div>
      <p className="mt-2 text-sm text-white/65">
        Escribe lo que estás viviendo y encuentra un versículo para ese momento. Es gratis.
      </p>
      <Link
        href="/es/tools/verse"
        className="mt-4 inline-flex min-h-[48px] items-center justify-center rounded-full bg-gradient-to-r from-purple-600 to-orange-500 px-6 py-3 text-sm font-semibold text-white hover:opacity-95"
      >
        Buscar un versículo →
      </Link>
      <p className="mt-4 text-sm text-white/65">
        También puedes jugar nuestra{" "}
        <Link href="/biblequiz" className="underline underline-offset-4 hover:text-white">
          trivia bíblica interactiva (en inglés)
        </Link>
        .
      </p>
    </div>
  </article>
);

const SPANISH_POSTS: Record<string, SpanishPost> = {
  "bible-quiz-questions-and-answers": {
    title: "60 preguntas bíblicas con respuestas (fáciles y difíciles)",
    excerpt:
      "Preguntas del Antiguo y del Nuevo Testamento, mujeres de la Biblia, parábolas e historia de la Iglesia, con respuestas y citas para jugar en grupo o estudiar.",
    date: "25 de diciembre de 2026",
    dateISO: "2026-12-25",
    readTime: "12 min de lectura",
    keywords: ["preguntas bíblicas con respuestas", "preguntas bíblicas fáciles", "preguntas bíblicas para jóvenes", "trivia bíblica"],
    description:
      "60 preguntas bíblicas con respuestas y citas, de fáciles a difíciles. Ideales para jóvenes, familias, escuela dominical y noches de trivia bíblica.",
    body: bibleQuizBody,
  },
};

export function getSpanishPost(slug: string): SpanishPost | undefined {
  return SPANISH_POSTS[slug];
}
