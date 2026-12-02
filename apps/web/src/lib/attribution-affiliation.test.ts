import { describe, expect, it } from "vitest";
import { attribuerAchat, type ClicParrainage } from "./attribution-affiliation";

const achat = {
  articleId: "article",
  acheteurId: "acheteur",
  acheteA: new Date("2026-12-02T12:00:00Z"),
  dureeParrainageJours: 2,
  codePromoValide: null,
};

function clic(diffuseurId: string, date: string, articleId = achat.articleId): ClicParrainage {
  return { articleId, diffuseurId, cliqueA: new Date(date) };
}

const clicRecent = clic("recent", "2026-12-02T11:00:00Z");

describe("attribution d'un achat V3", () => {
  it("retient le dernier clic de l'article dans la fenêtre, quel que soit l'ordre", () => {
    const clics = [
      clicRecent,
      clic("futur", "2026-12-02T13:00:00Z"),
      clic("autre", "2026-12-02T11:45:00Z", "autre-article"),
      clic("ancien", "2026-12-01T12:00:00Z"),
    ];
    const attendu = { diffuseurId: "recent", origine: "clic" };
    expect(attribuerAchat({ ...achat, clics })).toEqual(attendu);
    expect(attribuerAchat({ ...achat, clics: [...clics].reverse() })).toEqual(attendu);
  });

  it("donne la priorité au code valide de l'article", () => {
    const codePromoValide = { articleId: achat.articleId, diffuseurId: "promo" };
    expect(attribuerAchat({ ...achat, clics: [clicRecent], codePromoValide }))
      .toEqual({ diffuseurId: "promo", origine: "code_promo" });
    expect(attribuerAchat({
      ...achat,
      clics: [clicRecent],
      codePromoValide: { ...codePromoValide, articleId: "autre" },
    })).toEqual({ diffuseurId: "recent", origine: "clic" });
  });

  it("exclut les auto-achats même en présence d'un autre clic", () => {
    const autoClic = clic(achat.acheteurId, "2026-12-02T11:30:00Z");
    expect(attribuerAchat({ ...achat, clics: [autoClic, clicRecent] })).toBeNull();
    expect(attribuerAchat({
      ...achat,
      clics: [clicRecent],
      codePromoValide: { articleId: achat.articleId, diffuseurId: achat.acheteurId },
    })).toBeNull();
  });

  it("exclut le clic à l'instant exact de l'expiration", () => {
    const expire = clic("ancien", "2026-11-30T12:00:00Z");
    expect(attribuerAchat({ ...achat, clics: [expire] })).toBeNull();
  });

  it("laisse les clics simultanés de diffuseurs différents sans attribution", () => {
    const autre = { ...clicRecent, diffuseurId: "autre" };
    expect(attribuerAchat({ ...achat, clics: [clicRecent, autre, clicRecent] })).toBeNull();
    expect(attribuerAchat({ ...achat, clics: [clicRecent, clicRecent] }))
      .toEqual({ diffuseurId: "recent", origine: "clic" });
  });

  it("refuse une durée de parrainage invalide", () => {
    expect(() => attribuerAchat({ ...achat, clics: [], dureeParrainageJours: 1.5 }))
      .toThrow("durée de parrainage invalide");
  });
});
