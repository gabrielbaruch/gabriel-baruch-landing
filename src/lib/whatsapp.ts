import { siteConfig } from "@/config/site";

export function onlyDigits(value: string): string {
  return value.replace(/\D/g, "");
}

/** Valida telefone brasileiro: DDD + 8/9 dígitos, com ou sem DDI 55. */
export function isValidBrPhone(value: string): boolean {
  let d = onlyDigits(value);
  if (d.length >= 12 && d.startsWith("55")) d = d.slice(2);
  return /^[1-9]{2}9?\d{8}$/.test(d);
}

export function formatBrPhone(value: string): string {
  const d = onlyDigits(value).slice(0, 11);
  if (d.length <= 2) return d.length ? `(${d}` : "";
  if (d.length <= 6) return `(${d.slice(0, 2)}) ${d.slice(2)}`;
  if (d.length <= 10) return `(${d.slice(0, 2)}) ${d.slice(2, 6)}-${d.slice(6)}`;
  return `(${d.slice(0, 2)}) ${d.slice(2, 7)}-${d.slice(7)}`;
}

export function buildWhatsAppUrl(message: string, phone: string = siteConfig.contact.whatsapp): string {
  const text = encodeURIComponent(message);
  const number = onlyDigits(phone);
  return number ? `https://wa.me/${number}?text=${text}` : `https://wa.me/?text=${text}`;
}

export type Field = { label: string; value: string };

/** Monta mensagem estruturada com título e campos (campos vazios são omitidos). */
export function buildLeadMessage(title: string, fields: Field[]): string {
  const lines = fields
    .filter((f) => f.value.trim() !== "")
    .map((f) => `• *${f.label}:* ${f.value.trim()}`);
  return [`*${title}*`, "", ...lines, "", "Enviado pela página do Gabriel Baruch."].join("\n");
}
