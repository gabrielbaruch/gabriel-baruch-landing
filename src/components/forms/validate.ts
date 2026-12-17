import { isValidBrPhone } from "@/lib/whatsapp";
import type { FormDef } from "./formDefinitions";

type Values = Record<string, string>;

export function validate(def: FormDef, values: Values): Record<string, string> {
  const errors: Record<string, string> = {};
  for (const f of def.fields) {
    const v = (values[f.name] ?? "").trim();
    if (f.required && !v) errors[f.name] = f.type === "radio" || f.type === "select" ? "Selecione uma opção." : "Campo obrigatório.";
    else if (f.type === "tel" && v && !isValidBrPhone(v)) errors[f.name] = "Informe um WhatsApp válido com DDD.";
    else if (f.name === "nome" && v && v.length < 2) errors[f.name] = "Informe seu nome.";
  }
  return errors;
}
