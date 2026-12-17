/**
 * Configuração central da landing page.
 * Edite APENAS este arquivo para atualizar contatos, links e imagens.
 *
 * ⚠️ Preencha `whatsapp` (somente números, com DDI 55 + DDD) e `instagram`
 *    antes de publicar. Enquanto vazios, os botões de WhatsApp levam ao
 *    WhatsApp sem destinatário e o link do Instagram fica oculto.
 */
export const siteConfig = {
  name: "Gabriel Baruch",
  role: "Corretor de Imóveis",
  creci: "CRECI-SP 287.495-F",
  region: "Itanhaém e região",
  city: "Itanhaém - SP",
  agency: "FCX Imobiliária",

  /** URL pública da página (ex.: https://gabrielbaruch.vercel.app). Pode ser definida via NEXT_PUBLIC_SITE_URL. */
  url: process.env.NEXT_PUBLIC_SITE_URL ?? "https://gabriel-baruch.vercel.app",

  contact: {
    /** Ex.: "5513999999999" — PREENCHER */
    whatsapp: "5513991424036",
    /** Usuário do Instagram sem @ — PREENCHER */
    instagram: "baruch.corretor",
    agencySite: "https://fcximobiliaria.com.br",
  },

  /** Mensagem padrão do botão flutuante / CTAs genéricos */
  defaultMessage:
    "Olá, Gabriel! Vim pelo seu Instagram e gostaria de conversar sobre imóveis em Itanhaém.",

  /** Imagens ilustrativas (não representam imóveis à venda). Substitua por fotos próprias em /public quando tiver. */
  images: {
    hero: "https://images.unsplash.com/photo-1600596542815-ffad4c1539a9?auto=format&fit=crop&w=1920&q=80",
    buy: "https://images.unsplash.com/photo-1600607687939-ce8a6c25118c?auto=format&fit=crop&w=1400&q=80",
    sell: "https://images.unsplash.com/photo-1600585154340-be6161a56a0c?auto=format&fit=crop&w=1400&q=80",
    /** Foto profissional do corretor, ex.: "/gabriel.jpg". Vazio = placeholder elegante. */
    portrait: "",
  },
} as const;

export type SiteConfig = typeof siteConfig;
