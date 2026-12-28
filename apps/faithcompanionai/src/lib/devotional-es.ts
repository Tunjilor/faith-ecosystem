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

Reglas:
- Español latinoamericano sencillo y natural, tratando al lector de "tú".
- No uses palabras con género para el lector: evita "cansado", "solo/sola", "amado", "bienvenido". Di, por ejemplo, "si sientes cansancio" o "no estás a solas".
- No copies el versículo, no cites otros pasajes y no menciones otras referencias bíblicas.
- El español de 1909 usa palabras antiguas. "Caridad" es amor, "salud" suele ser salvación, "virtud" y "potencia" son poder, "templanza" es dominio propio, "solicitud" y "afán" son preocupación, "flaqueza" es debilidad. Explica con palabras de hoy la idea, sin dar una clase de vocabulario.
- Sé fiel a lo que dice el versículo. No prometas dinero, sanidad ni resultados.
- Mantén un tono general, sin nombres, sin pedir datos y sin tareas.`;

function parse(raw: string) {
  const m = raw.match(/^\s*REFLECTION:\s*([\s\S]+?)\s*^\s*ENCOURAGEMENT:\s*([\s\S]+?)\s*$/m);
  if (!m) return null;
  const clean = (s: string) => formatSpanishReply(s.replace(/\s+/g, " ").trim());
  // Another verse would be quoted from the model's memory, so don't accept it.
  if (m[1].trim().length < 60 || findBibleReferences(m[0]).length > 0) return null;
  return { reflection: clean(m[1]), encouragement: clean(m[2]) };
}

/**
 * The Spanish devotional for a UTC day, in the same labeled format as the
 * English one. Returns "" if the model gives nothing usable twice (callers skip
 * the send). Throws on API/transport errors.
 */
export async function generateDailyDevotionalEs(dayKey: string): Promise<string> {
  const verse = dailyVerseEs(dayKey);
  for (let attempt = 0; attempt < 2; attempt++) {
    const retryNote =
      attempt === 0
        ? ""
        : "\n\nTu respuesta anterior no sirvió: usa las dos etiquetas tal como están y no menciones ninguna otra referencia bíblica.";
    const resp = await getOpenAI().responses.create({
      model: getModel(),
      input: [
        { role: "system", content: SYSTEM },
        { role: "user", content: `Versículo de hoy: "${verse.text}" (${verse.reference})${retryNote}` },
      ],
      temperature: 0.7,
    });
    const parts = parse(extractOutputText(resp));
    if (parts) {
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
