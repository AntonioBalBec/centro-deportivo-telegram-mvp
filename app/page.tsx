export default function HomePage() {
  return (
    <div className="space-y-4">
      <h1 className="text-2xl font-semibold">MVP Centro Deportivo · Telegram</h1>
      <p>Este proyecto incluye:</p>
      <ul className="list-disc pl-6 space-y-1">
        <li>Webhook de Telegram en <code>/api/telegram</code></li>
        <li>Integración con OpenAI para respuestas automáticas</li>
        <li>FAQs de ejemplo y flujos de ventas (agendar / info)</li>
      </ul>
      <div className="space-y-2">
        <h2 className="text-xl font-semibold">Pasos rápidos</h2>
        <ol className="list-decimal pl-6 space-y-1">
          <li>Crea tu bot con <a href="https://t.me/BotFather" target="_blank">BotFather</a> y consigue <code>TELEGRAM_BOT_TOKEN</code>.</li>
          <li>Despliega este proyecto (Vercel recomendado).</li>
          <li>Define <code>TELEGRAM_WEBHOOK_SECRET_TOKEN</code> y configura el webhook (ver README).</li>
          <li>Escribe a tu bot con <code>/start</code>.</li>
        </ol>
      </div>
      <p className="opacity-80 text-sm">Edita FAQs en <code>data/faqs.ts</code>.</p>
    </div>
  );
}
