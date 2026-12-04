export function preparerAvisPaiement(retrait, confirmation, contexte) {
  if (contexte.role !== "service_paiement") return { erreur: "NON_AUTORISE" };
  if (retrait.etat !== "approuve_a_payer") return { erreur: "ETAT_INVALIDE" };
  const id = typeof confirmation.transactionId === "string" ? confirmation.transactionId.trim() : "";
  if (!/^[a-zA-Z0-9._:/-]{3,128}$/.test(id)) return { erreur: "ID_TRANSACTION_REQUIS" };
  const heure = Date.parse(confirmation.payeLe);
  const enregistrement = Date.parse(contexte.enregistreLe);
  if (!Number.isFinite(heure) || !Number.isFinite(enregistrement) || heure > enregistrement) {
    return { erreur: "DATE_PAIEMENT_INVALIDE" };
  }
  return {
    paiement: { transactionId: id, payeLe: confirmation.payeLe, enregistreLe: contexte.enregistreLe, agentId: contexte.agentId, etat: "paye" },
    notification: { destinataireId: retrait.diffuseurId, canal: "vupay", type: "retrait_paye",
      message: `Votre retrait a été payé. ID de transaction : ${id}. Veuillez consulter votre solde Mobile Money.` }
  };
}
