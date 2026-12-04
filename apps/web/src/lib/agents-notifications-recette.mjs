/** Simulation : aucune notification n’est envoyée par ces fonctions. */
export function preparerSuiteDuRefus(tache, motifDemande) {
  if (!tache || tache.statut !== "refusee" || !tache.projet || !tache.proposePar) return { erreur:"REFUS_HUMAIN_REQUIS" };
  const motif = typeof motifDemande === "string" ? motifDemande.trim().slice(0, 500) : "";
  return {
    noteInterne: motif ? { pourAgent:tache.proposePar, motif } : null,
    notification: { projet:tache.projet, canal:"compte_vupay", statut:"brouillon",
      message:"Votre dossier a fait l’objet d’une mise à jour. Retrouvez son statut dans votre compte Vupay." }
  };
}
export function preparerReponseSupport(projet, dossierId, texte) {
  if (!projet || !dossierId || typeof texte !== "string" || !texte.trim()) return { erreur:"DOSSIER_INCOMPLET" };
  return { projet, dossierId, canal:"compte_vupay", statut:"brouillon", texte:texte.trim().slice(0,4000) };
}
export function peutAfficherAuClient(avis) {
  return avis?.canal === "compte_vupay" && avis?.statut === "envoi_autorise_par_admin_humain";
}
