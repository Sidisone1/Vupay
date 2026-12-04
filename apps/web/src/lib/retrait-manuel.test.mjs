import { describe, expect, it } from "vitest";
import { preparerAvisPaiement } from "./retrait-manuel.mjs";

const retrait = { etat: "approuve_a_payer", diffuseurId: "diffuseur-demo" };
const confirmation = { transactionId: " DEMO-MM-24 ", payeLe: "2026-12-04T02:30:00Z" };
const contexte = { role: "service_paiement", agentId: "agent-demo", enregistreLe: "2026-12-04T02:31:00Z" };

describe("enregistrement d’un retrait payé manuellement", () => {
  it("normalise l’ID de transaction", () => expect(preparerAvisPaiement(retrait, confirmation, contexte).paiement.transactionId).toBe("DEMO-MM-24"));
  it("prépare une notification uniquement dans le compte Vupay", () => expect(preparerAvisPaiement(retrait, confirmation, contexte).notification.canal).toBe("vupay"));
  it("adresse la confirmation au diffuseur avec la bonne référence", () => {
    const { notification } = preparerAvisPaiement(retrait, confirmation, contexte);
    expect(notification.destinataireId).toBe("diffuseur-demo");
    expect(notification.message).toContain("DEMO-MM-24");
  });
  it("refuse un ID vide", () => expect(preparerAvisPaiement(retrait, { ...confirmation, transactionId: "  " }, contexte).erreur).toBe("ID_TRANSACTION_REQUIS"));
  it("refuse de marquer à nouveau un paiement déjà enregistré", () => expect(preparerAvisPaiement({ ...retrait, etat: "paye" }, confirmation, contexte).erreur).toBe("ETAT_INVALIDE"));
  it("refuse un rôle non habilité", () => expect(preparerAvisPaiement(retrait, confirmation, { ...contexte, role: "diffuseur" }).erreur).toBe("NON_AUTORISE"));
  it("refuse une heure future", () => expect(preparerAvisPaiement(retrait, { ...confirmation, payeLe: "2026-12-05T02:30:00Z" }, contexte).erreur).toBe("DATE_PAIEMENT_INVALIDE"));
  it("distingue l’heure du paiement et celle de la saisie", () => {
    const { paiement } = preparerAvisPaiement(retrait, confirmation, contexte);
    expect(paiement.payeLe).not.toBe(paiement.enregistreLe);
  });
});
