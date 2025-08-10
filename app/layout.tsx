export const metadata = {
  title: "Centro Deportivo - Telegram MVP",
  description: "MVP conversacional con Telegram y OpenAI",
};

import "./globals.css";
import React from "react";

export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="es">
      <body className="min-h-screen antialiased">
        <main className="max-w-xl mx-auto p-4">{children}</main>
      </body>
    </html>
  );
}
