export type FAQ = { q: string; a: string; keywords?: string[] };

export const FAQS: FAQ[] = [
  { q: "Precios de membresía", a: "Plan Mensual: $899 MXN · Trimestral: $2,499 MXN · Familiar (2+): desde $1,599 MXN. *Precios de ejemplo.*", keywords: ["precio", "costo", "membresia", "membresía"] },
  { q: "Ubicación", a: "Estamos en Av. Ejemplo 123, San Luis Potosí. Estacionamiento propio.", keywords: ["ubicacion", "ubicación", "donde", "direccion"] },
  { q: "Horarios", a: "L-V 6:00–22:00 · S 7:00–18:00 · D 8:00–14:00. Clases varían por disciplina.", keywords: ["horario", "horarios", "abren", "cierran"] },
  { q: "Clase de prueba", a: "La clase de prueba es sin costo con registro previo. Trae toalla y ropa cómoda.", keywords: ["prueba", "demo", "gratis"] },
  { q: "Requisitos", a: "Para la inscripción: INE o identificación y método de pago.", keywords: ["requisitos", "inscripcion", "inscripción"] },
  { q: "Métodos de pago", a: "Aceptamos tarjetas, transferencia y pago en recepción.", keywords: ["pago", "pagos", "tarjeta", "efectivo"] },
  { q: "Plan familiar", a: "Tenemos plan familiar con descuento progresivo. Pide detalles en recepción.", keywords: ["familiar", "familia"] },
  { q: "Clases infantiles", a: "Contamos con clases para niñas y niños a partir de 6 años.", keywords: ["ninos", "niños", "infantil"] },
  { q: "Regaderas y lockers", a: "Sí, contamos con regaderas y lockers. Lleva tu candado.", keywords: ["regaderas", "duchas", "lockers"] },
  { q: "Bici", a: "Tenemos biciestacionamiento seguro dentro del complejo.", keywords: ["bici", "bicicleta"] },
];
