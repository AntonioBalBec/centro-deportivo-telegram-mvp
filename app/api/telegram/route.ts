import { NextRequest } from "next/server";
import { FAQS } from "../../../data/faqs";


const BOT_TOKEN = process.env.TELEGRAM_BOT_TOKEN!;
const SECRET = process.env.TELEGRAM_WEBHOOK_SECRET_TOKEN!;
const OPENAI_API_KEY = process.env.OPENAI_API_KEY!;

async function sendMessage(chat_id: number, text: string, reply_markup?: any) {
  await fetch(`https://api.telegram.org/bot${BOT_TOKEN}/sendMessage`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      chat_id,
      text,
      parse_mode: "HTML",
      reply_markup,
      disable_web_page_preview: true,
    }),
  });
}

function findFAQ(text: string): string | null {
  const t = text.toLowerCase().normalize("NFD").replace(/\p{Diacritic}/gu, "");
  for (const f of FAQS) {
    if (f.keywords?.some(k => t.includes(k))) return f.a;
  }
  return null;
}

export async function POST(req: NextRequest) {
  const headerSecret = req.headers.get("x-telegram-bot-api-secret-token");
  if (headerSecret !== SECRET) return new Response("forbidden", { status: 403 });

  const update = await req.json();
  const msg = update.message;
  const cb = update.callback_query;

  const chatId: number | undefined = msg?.chat?.id ?? cb?.message?.chat?.id;
  const text: string = (msg?.text as string) ?? (cb?.data as string) ?? "";

  if (!chatId) return new Response("ok");

  // Handle /start and quick actions
  if (text === "/start") {
    await sendMessage(
      chatId,
      "¡Hola! Soy el asistente del Centro Deportivo. ¿Qué necesitas hoy?",
      {
        inline_keyboard: [[
          { text: "💬 Info / Precios", callback_data: "faq" },
          { text: "📅 Agendar clase de prueba", callback_data: "agendar" }
        ], [
          { text: "🧑‍💻 Abrir Mini App", web_app: { url: "https://tu-dominio/app" } }
        ]]
      }
    );
    return new Response("ok");
  }

  if (text === "faq") {
    await sendMessage(chatId, "Escríbeme tu pregunta (ej. “horarios del sábado”).");
    return new Response("ok");
  }

  if (text === "agendar") {
    await sendMessage(
      chatId,
      "Elige una opción para agendar:",
      { inline_keyboard: [[{ text: "Calendario Web", url: "https://tu-dominio/agendar" }]] }
    );
    return new Response("ok");
  }

  // Simple FAQ keyword match
  const faq = findFAQ(text);
  if (faq) {
    await sendMessage(chatId, faq);
    return new Response("ok");
  }

  // Fallback to OpenAI for general Q&A / sales assistance
  const reply = await aiReply(text);
  await sendMessage(chatId, reply);
  return new Response("ok");
}

async function aiReply(userText: string): Promise<string> {
  const system = `Eres el asistente del Centro Deportivo.
Responde breve y claro. Si detectas intención de agendar, pide día (L-D) y franja (mañana/tarde).
Si piden precios/horarios/ubicación, responde con datos de FAQ si aplica.
Si no sabes, pide confirmar o ofrece contacto humano.`;

  const r = await fetch("https://api.openai.com/v1/chat/completions", {
    method: "POST",
    headers: {
      "Authorization": `Bearer ${OPENAI_API_KEY}`,
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      model: "gpt-4o-mini",
      temperature: 0.3,
      messages: [
        { role: "system", content: system },
        { role: "user", content: userText }
      ]
    })
  });
  const j = await r.json();
  return j?.choices?.[0]?.message?.content ?? "¿Podrías repetirlo?";
}
