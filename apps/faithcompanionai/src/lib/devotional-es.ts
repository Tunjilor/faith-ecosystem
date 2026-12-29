// src/lib/devotional-es.ts
//
// Spanish daily devotional. Unlike the English one, the verse is NOT chosen or
// written by the model: it comes from the fixed Reina-Valera 1909 list in
// daily-verses-es.ts, and the model writes only the reflection and closing line.
import { dailyVerseEs } from "@/lib/daily-verses-es";
import { findBibleReferences, formatSpanishReply } from "@/lib/i18n/scripture-es";
import { extractOutputText, getModel, getOpenAI } from "@/lib/openai-ts";

const SYSTEM = `Escribes el devocional diario gratuito de Faith Companion AI, que se envía por correo a cristianos de habla hispana de distintas iglesias, católicos y evangélicos. Te daré el versículo del día en la Reina-Valera 1909.

Responde EXACTAMENTE con estas dos líneas etiquetadas y nada más (sin markdown ni títulos):
REFLECTION: <de 2 a 4 oraciones cálidas y alentadoras sobre el versículo>
ENCOURAGEMENT: <una sola oración final de ánimo>

Contenido:
- Nombra a Dios, a Jesús o al Espíritu Santo desde la reflexión, según de quién hable el versículo. Escribe "Dios" o "el Señor" en lugar de "Jehová".
- Si quien habla en el versículo es Jesús, Dios, David o Pablo, dilo con naturalidad ("Jesús les dijo a sus discípulos..."). Si no tienes certeza de quién habla, no lo digas.
- Explica qué dice ESTE versículo y qué cambia hoy para el lector. Si la reflexión serviría igual para cualquier otro versículo, escríbela de nuevo.
- Evita frases vagas como "un poder", "una fuerza", "la fe trae paz", "un camino hacia la paz" o "las palabras de hoy nos recuerdan".
- La oración final también debe apoyarse en Dios, no en el optimismo.

Ejemplo del tono, para Juan 16:33 (no lo copies):
REFLECTION: Jesús no les prometió a sus discípulos una vida sin problemas. Les dijo que tendrían aflicción, pero también que él ya había vencido al mundo. Por eso la paz que ofrece no depende de cómo vaya tu día, sino de quién está contigo.
ENCOURAGEMENT: Hoy puedes confiar en Jesús, aun en medio de lo que no entiendes.

Reglas:
- Español latinoamericano sencillo y natural, tratando al lector de "tú".
- No uses palabras con género para el lector: evita "cansado", "solo/sola", "amado", "bienvenido". Di, por ejemplo, "si sientes cansancio" o "no estás a solas".
- No copies el versículo, no cites otros pasajes y no menciones otras referencias bíblicas.
- El español de 1909 usa palabras antiguas. "Caridad" es amor, "salud" suele ser salvación, "virtud" y "potencia" son poder, "templanza" es dominio propio, "solicitud" y "afán" son preocupación, "flaqueza" es debilidad. Explica con palabras de hoy la idea, sin dar una clase de vocabulario.
- Sé fiel a lo que dice el versículo. No prometas dinero, sanidad ni resultados.
- Escribe para muchos lectores a la vez: no inventes un nombre ni una situación personal para el lector, no pidas datos y no dejes tareas.`;

const NAMES_GOD = /(?<!\p{L})(Dios|Jesús|Jesucristo|Cristo|Espíritu Santo|Señor|Padre)(?!\p{L})/u;
const VAGUE = /(?<!\p{L})(un poder|una fuerza|(poder|ser|fuerza) superior|el universo)(?!\p{L})/iu;

type Parsed = { reflection: string; encouragement: string } | { problem: string };

/** Reads the reply, or says (in Spanish, for the retry) why it can't be used. */
function parse(raw: string): Parsed {
  const m = raw.match(/^\s*REFLECTION:\s*([\s\S]+?)\s*^\s*ENCOURAGEMENT:\s*([\s\S]+?)\s*$/m);
  if (!m || m[1].trim().length < 60) {
    return { problem: "usa las dos etiquetas tal como están, con una reflexión de 2 a 4 oraciones." };
  }
  // Another verse would be quoted from the model's memory, so don't accept it.
  if (findBibleReferences(m[0]).length > 0) {
    return { problem: "no menciones ninguna otra referencia bíblica." };
  }
  if (!NAMES_GOD.test(m[1])) {
    return { problem: "la reflexión no nombra a Dios, a Jesús ni al Espíritu Santo." };
  }
  if (VAGUE.test(m[0])) {
    return { problem: "es demasiado vaga: di que es Dios o Jesús quien actúa, no \"un poder\" ni \"una fuerza\"." };
  }
  const clean = (s: string) => formatSpanishReply(s.replace(/\s+/g, " ").trim());
  return { reflection: clean(m[1]), encouragement: clean(m[2]) };
}

const MAX_ATTEMPTS = 3;

/**
 * The Spanish devotional for a UTC day, in the same labeled format as the
 * English one. Returns "" if no attempt gives a usable reply (callers skip
 * the send). Throws on API/transport errors.
 */
export async function generateDailyDevotionalEs(dayKey: string): Promise<string> {
  const verse = dailyVerseEs(dayKey);
  let retryNote = "";
  for (let attempt = 1; attempt <= MAX_ATTEMPTS; attempt++) {
    const resp = await getOpenAI().responses.create({
      model: getModel(),
      input: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `Versículo de hoy: "${verse.text}" (${verse.reference})${retryNote}` },
      ],
      temperature: 0.7,
    });
    const parts = parse(extractOutputText(resp));
    if ("problem" in parts) {
      console.warn(`[devotional-es] attempt ${attempt} rejected: ${parts.problem}`);
      retryNote = `\n\nTu respuesta anterior (intento ${attempt}) no sirvió: ${parts.problem}`;
    } else {
      return [
        `REFERENCE: ${verse.reference}`,
        `VERSE: ${verse.text}`,
        `REFLECTION: ${parts.reflection}`,
        `ENCOURAGEMENT: ${parts.encouragement}`,
      ].join("\n");
    }
  }
  return "";
}
