# Centro Deportivo · Telegram MVP

MVP de sistema conversacional usando **Telegram Bot API + Next.js (App Router) + OpenAI**.

## Requisitos
- Node 18+
- Token de bot de Telegram (creado con [@BotFather](https://t.me/BotFather))
- `OPENAI_API_KEY`

## Instalación
```bash
pnpm i   # o npm i / yarn
cp .env.example .env.local
# Edita .env.local con tus claves
```

## Desarrollo
```bash
pnpm dev   # o npm run dev
```

## Despliegue (Vercel recomendado)
1. Importa el repo en Vercel.
2. Define variables de entorno en el proyecto:
   - `TELEGRAM_BOT_TOKEN`
   - `TELEGRAM_WEBHOOK_SECRET_TOKEN`
   - `OPENAI_API_KEY`
3. Despliega. Obtén la URL pública, por ejemplo: `https://tu-app.vercel.app`

## Webhook de Telegram
Configura el webhook apuntando a `/api/telegram` y usando un **secret token** (debe coincidir con `TELEGRAM_WEBHOOK_SECRET_TOKEN`).

Ejemplo:
```bash
BOT_TOKEN=123456:ABC...   # tu token
WEBHOOK_URL=https://tu-app.vercel.app/api/telegram
SECRET=una_cadena_segura

curl -X POST "https://api.telegram.org/bot${BOT_TOKEN}/setWebhook"   -d "url=${WEBHOOK_URL}"   -d "secret_token=${SECRET}"   -d 'allowed_updates=["message","callback_query"]'
```

> Telegram enviará el header `X-Telegram-Bot-Api-Secret-Token` en cada POST. El handler lo valida.

## Uso
1. Escribe a tu bot en Telegram con `/start`.
2. Usa los botones para **Info/Precios** o **Agendar** (link externo).
3. Pregunta libremente; si coincide con una FAQ, el bot responde directo; si no, **OpenAI** genera una respuesta breve.

## Personalización rápida
- Edita FAQs en `data/faqs.ts`.
- Ajusta prompts en `app/api/telegram/route.ts`.
- Cambia el enlace de agenda en el callback `"agendar"`.

## Notas
- Enviar mensajes proactivos requiere que el usuario haya iniciado el chat alguna vez.
- Para Mini App de Telegram, cambia el URL del botón `web_app`.
- Para producción, considera añadir persistencia (Supabase/pgvector), métricas y panel de admin.
