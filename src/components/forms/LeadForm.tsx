"use client";
import { useId, useState, type FormEvent } from "react";
import { buttonClass } from "@/components/Button";
import { ArrowIcon, WhatsAppIcon } from "@/components/Icons";
import { buildLeadMessage, buildWhatsAppUrl, formatBrPhone } from "@/lib/whatsapp";
import type { FieldDef, FormDef } from "./formDefinitions";
import { validate } from "./validate";

type Values = Record<string, string>;

const inputCls =
  "w-full rounded-xl border bg-white px-4 py-3.5 text-[16px] text-forest-950 placeholder:text-stone-400 outline-none transition focus:border-gold-500 focus:ring-4 focus:ring-gold-400/20";

export function LeadForm({ def, onSent }: { def: FormDef; onSent?: () => void }) {
  const uid = useId();
  const [values, setValues] = useState<Values>({});
  const [errors, setErrors] = useState<Record<string, string>>({});

  const set = (name: string, value: string) => {
    setValues((s) => ({ ...s, [name]: value }));
    if (errors[name]) setErrors((e) => ({ ...e, [name]: "" }));
  };

  const submit = (e: FormEvent) => {
    e.preventDefault();
    const errs = validate(def, values);
    setErrors(errs);
    const first = def.fields.find((f) => errs[f.name]);
    if (first) {
      document.getElementById(`${uid}-${first.name}`)?.focus();
      return;
    }
    const message = buildLeadMessage(
      def.messageTitle,
      def.fields.map((f) => ({ label: f.label, value: values[f.name] ?? "" })),
    );
    window.open(buildWhatsAppUrl(message), "_blank", "noopener,noreferrer");
    onSent?.();
  };

  const renderField = (f: FieldDef) => {
    const id = `${uid}-${f.name}`;
    const err = errors[f.name];
    const border = err ? "border-red-400" : "border-ivory-200";
    const describedBy = err ? `${id}-err` : undefined;
    const common = { id, name: f.name, "aria-invalid": !!err, "aria-describedby": describedBy, "aria-required": f.required };

    let control;
    if (f.type === "select") {
      control = (
        <select {...common} className={`${inputCls} ${border} appearance-none bg-[url('data:image/svg+xml;utf8,<svg xmlns=%22http://www.w3.org/2000/svg%22 viewBox=%220 0 24 24%22 fill=%22none%22 stroke=%22%23a5864a%22 stroke-width=%222%22><path d=%22m6 9 6 6 6-6%22/></svg>')] bg-[length:18px] bg-[right_14px_center] bg-no-repeat pr-10 ${values[f.name] ? "" : "text-stone-400"}`}
          value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)}>
          <option value="" disabled>Selecione</option>
          {f.options?.map((o) => <option key={o} value={o} className="text-forest-950">{o}</option>)}
        </select>
      );
    } else if (f.type === "radio") {
      control = (
        <div role="radiogroup" id={id} tabIndex={-1} aria-describedby={describedBy} aria-labelledby={`${id}-label`} className="flex flex-wrap gap-2 outline-none">
          {f.options?.map((o) => {
            const active = values[f.name] === o;
            return (
              <label key={o} className={`cursor-pointer select-none rounded-full border px-4 py-2.5 text-sm transition ${active ? "border-forest-900 bg-forest-900 text-ivory-50" : `${err ? "border-red-300" : "border-ivory-200"} bg-white text-forest-900 hover:border-gold-500`}`}>
                <input type="radio" name={f.name} value={o} checked={active} onChange={() => set(f.name, o)} className="sr-only" />
                {o}
              </label>
            );
          })}
        </div>
      );
    } else if (f.type === "textarea") {
      control = <textarea {...common} rows={3} placeholder={f.placeholder} className={`${inputCls} ${border} resize-none`} value={values[f.name] ?? ""} onChange={(e) => set(f.name, e.target.value)} />;
    } else {
      control = (
        <input {...common} type={f.type} inputMode={f.type === "tel" ? "tel" : undefined} autoComplete={f.autoComplete} placeholder={f.placeholder}
          className={`${inputCls} ${border}`} value={values[f.name] ?? ""}
          onChange={(e) => set(f.name, f.type === "tel" ? formatBrPhone(e.target.value) : e.target.value)} />
      );
    }

    return (
      <div key={f.name} className={f.type === "textarea" || f.type === "radio" ? "sm:col-span-2" : ""}>
        {f.type === "radio" ? (
          <span id={`${id}-label`} className="mb-2 block text-[13px] font-medium text-forest-900">{f.label}{f.required && <span className="text-gold-600"> *</span>}</span>
        ) : (
          <label htmlFor={id} className="mb-2 block text-[13px] font-medium text-forest-900">{f.label}{f.required && <span className="text-gold-600"> *</span>}</label>
        )}
        {control}
        {err && <p id={`${id}-err`} role="alert" className="mt-1.5 text-xs text-red-600">{err}</p>}
      </div>
    );
  };

  return (
    <form onSubmit={submit} noValidate className="grid gap-5 sm:grid-cols-2">
      {def.fields.map(renderField)}
      <div className="sm:col-span-2">
        <button type="submit" className={buttonClass("forest", "w-full")}>
          <WhatsAppIcon className="h-5 w-5 text-gold-300" />
          {def.submitLabel}
          <ArrowIcon className="h-4 w-4 transition-transform group-hover:translate-x-1" />
        </button>
        <p className="mt-3 text-center text-xs text-stone-500">Seus dados são usados apenas para este atendimento.</p>
      </div>
    </form>
  );
}
