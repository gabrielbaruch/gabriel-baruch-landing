"use client";
import { createContext, useCallback, useContext, useEffect, useRef, useState, type ReactNode } from "react";
import { CloseIcon } from "@/components/Icons";
import { LeadForm } from "./LeadForm";
import { forms, type FormKind } from "./formDefinitions";

const Ctx = createContext<(kind: FormKind) => void>(() => {});
export const useLeadModal = () => useContext(Ctx);

export function LeadModalProvider({ children }: { children: ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  const [kind, setKind] = useState<FormKind | null>(null);
  const [formKey, setFormKey] = useState(0);

  const open = useCallback((k: FormKind) => {
    setKind(k);
    setFormKey((n) => n + 1);
  }, []);
  const close = useCallback(() => ref.current?.close(), []);

  useEffect(() => {
    const d = ref.current;
    if (kind && d && !d.open) {
      d.showModal();
      document.body.style.overflow = "hidden";
    }
  }, [kind, formKey]);

  const def = kind ? forms[kind] : null;

  return (
    <Ctx.Provider value={open}>
      {children}
      <dialog
        ref={ref}
        aria-labelledby="lead-title"
        onClose={() => { document.body.style.overflow = ""; setKind(null); }}
        onClick={(e) => { if (e.target === ref.current) close(); }}
        className="m-0 mt-auto max-h-[92dvh] w-full max-w-none overflow-y-auto rounded-t-3xl bg-ivory-50 p-0 shadow-2xl open:animate-fade-up sm:m-auto sm:max-w-2xl sm:rounded-3xl"
      >
        {def && (
          <div className="relative px-5 pb-8 pt-6 sm:px-10 sm:pb-10 sm:pt-10">
            <div className="mx-auto mb-5 h-1 w-10 rounded-full bg-ivory-200 sm:hidden" aria-hidden />
            <button type="button" onClick={close} aria-label="Fechar formulário" className="absolute right-4 top-4 grid h-10 w-10 place-items-center rounded-full text-stone-500 transition hover:bg-ivory-200 hover:text-forest-950">
              <CloseIcon className="h-5 w-5" />
            </button>
            <p className="eyebrow">{def.eyebrow}</p>
            <h2 id="lead-title" className="mt-2 font-serif text-3xl text-forest-950 sm:text-4xl">{def.title}</h2>
            <p className="mb-7 mt-2 text-[15px] leading-relaxed text-stone-600">{def.description}</p>
            <LeadForm key={formKey} def={def} onSent={close} />
          </div>
        )}
      </dialog>
    </Ctx.Provider>
  );
}

/** Botão que abre o formulário correspondente (pode ser usado em qualquer seção). */
export function OpenFormButton({ kind, className, children }: { kind: FormKind; className: string; children: ReactNode }) {
  const open = useLeadModal();
  return (
    <button type="button" className={className} onClick={() => open(kind)} aria-haspopup="dialog">
      {children}
    </button>
  );
}
