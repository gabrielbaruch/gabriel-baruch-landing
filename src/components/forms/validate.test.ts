import { describe, expect, it } from "vitest";
import { validate } from "./validate";
import { forms } from "./formDefinitions";

describe("validação dos formulários", () => {
  it("exige campos obrigatórios do formulário de compra", () => {
    const e = validate(forms.buy, {});
    expect(Object.keys(e).sort()).toEqual(["faixa", "nome", "quartos", "whatsapp"]);
  });
  it("rejeita WhatsApp inválido", () => {
    expect(validate(forms.sell, { whatsapp: "123" }).whatsapp).toMatch(/válido/);
  });
  it("aceita formulário de venda completo", () => {
    expect(
      validate(forms.sell, { nome: "João", whatsapp: "(13) 99999-1234", bairro: "Centro", tipo: "Casa", quartos: "2 quartos", ocupacao: "Ocupado" }),
    ).toEqual({});
  });
});
