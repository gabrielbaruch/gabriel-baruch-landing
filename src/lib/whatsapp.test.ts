import { describe, expect, it } from "vitest";
import { buildLeadMessage, buildWhatsAppUrl, formatBrPhone, isValidBrPhone } from "./whatsapp";

describe("whatsapp utils", () => {
  it("valida telefones brasileiros", () => {
    expect(isValidBrPhone("(13) 99999-1234")).toBe(true);
    expect(isValidBrPhone("13 3422-1234")).toBe(true);
    expect(isValidBrPhone("+55 13 99999-1234")).toBe(true);
    expect(isValidBrPhone("12345")).toBe(false);
    expect(isValidBrPhone("(00) 99999-1234")).toBe(false);
  });

  it("formata telefone enquanto digita", () => {
    expect(formatBrPhone("13999991234")).toBe("(13) 99999-1234");
    expect(formatBrPhone("1334221234")).toBe("(13) 3422-1234");
  });

  it("gera URL com número e mensagem codificada", () => {
    expect(buildWhatsAppUrl("Olá & tchau", "55 13 99999-1234")).toBe(
      "https://wa.me/5513999991234?text=Ol%C3%A1%20%26%20tchau",
    );
    expect(buildWhatsAppUrl("oi", "")).toBe("https://wa.me/?text=oi");
  });

  it("monta mensagem omitindo campos vazios", () => {
    const msg = buildLeadMessage("Teste", [
      { label: "Nome", value: "Ana" },
      { label: "Obs", value: "  " },
    ]);
    expect(msg).toContain("• *Nome:* Ana");
    expect(msg).not.toContain("Obs");
  });
});
