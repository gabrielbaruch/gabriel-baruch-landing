export type FieldType = "text" | "tel" | "select" | "textarea" | "radio";

export type FieldDef = {
  name: string;
  label: string;
  type: FieldType;
  required?: boolean;
  placeholder?: string;
  options?: string[];
  autoComplete?: string;
};

export type FormKind = "buy" | "sell";

export type FormDef = {
  kind: FormKind;
  eyebrow: string;
  title: string;
  description: string;
  messageTitle: string;
  submitLabel: string;
  fields: FieldDef[];
};

const bedrooms = ["1 quarto", "2 quartos", "3 quartos", "4 ou mais"];

export const forms: Record<FormKind, FormDef> = {
  buy: {
    kind: "buy",
    eyebrow: "Quero comprar",
    title: "Vamos encontrar sua casa",
    description: "Leva menos de 1 minuto. Suas respostas seguem direto para o meu WhatsApp.",
    messageTitle: "Olá, Gabriel! Tenho interesse em COMPRAR um imóvel.",
    submitLabel: "Enviar pelo WhatsApp",
    fields: [
      { name: "nome", label: "Nome", type: "text", required: true, placeholder: "Seu nome", autoComplete: "name" },
      { name: "whatsapp", label: "WhatsApp", type: "tel", required: true, placeholder: "(13) 99999-9999", autoComplete: "tel-national" },
      {
        name: "faixa",
        label: "Faixa de valor",
        type: "select",
        required: true,
        options: ["Até R$ 300 mil", "R$ 300 mil a R$ 500 mil", "R$ 500 mil a R$ 800 mil", "R$ 800 mil a R$ 1,2 milhão", "Acima de R$ 1,2 milhão", "Ainda não defini"],
      },
      { name: "regiao", label: "Bairro ou região de interesse", type: "text", placeholder: "Ex.: Centro, Cibratel, Suarão…" },
      { name: "quartos", label: "Quartos", type: "radio", required: true, options: bedrooms },
      { name: "obs", label: "Observações", type: "textarea", placeholder: "Piscina, perto da praia, financiamento…" },
    ],
  },
  sell: {
    kind: "sell",
    eyebrow: "Quero vender",
    title: "Anuncie sua casa comigo",
    description: "Conte um pouco sobre o imóvel. Eu retorno pelo WhatsApp para conversarmos sobre a estratégia de venda.",
    messageTitle: "Olá, Gabriel! Quero ANUNCIAR meu imóvel para venda.",
    submitLabel: "Enviar pelo WhatsApp",
    fields: [
      { name: "nome", label: "Nome do proprietário", type: "text", required: true, placeholder: "Seu nome", autoComplete: "name" },
      { name: "whatsapp", label: "WhatsApp", type: "tel", required: true, placeholder: "(13) 99999-9999", autoComplete: "tel-national" },
      { name: "bairro", label: "Bairro do imóvel", type: "text", required: true, placeholder: "Ex.: Centro" },
      { name: "tipo", label: "Tipo de imóvel", type: "select", required: true, options: ["Casa", "Casa em condomínio", "Sobrado", "Apartamento", "Terreno", "Outro"] },
      { name: "quartos", label: "Quartos", type: "radio", required: true, options: bedrooms },
      { name: "valor", label: "Valor pretendido", type: "text", placeholder: "Ex.: R$ 450.000 (opcional)" },
      { name: "ocupacao", label: "O imóvel está", type: "radio", required: true, options: ["Ocupado", "Desocupado"] },
      { name: "obs", label: "Observações", type: "textarea", placeholder: "Metragem, documentação, urgência…" },
    ],
  },
};
