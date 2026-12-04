const routes = {
  question_support: ["support","brouillon_reponse"],
  litige: ["support","brouillon_reponse"],
  campagne: ["marketing","brouillon_campagne"],
  dossier_retrait: ["finance","fiche_verification"],
  affectation: ["admin","proposition_affectation"],
  demande_compte: ["comptes","dossier_compte"],
};
/** Le projet du contexte ne vient pas du texte de la demande. */
export function attribuerTache(contexte, demande) {
  if (!contexte || !demande || !contexte.projet || contexte.projet !== demande.projet) return {erreur:"PROJET_INTERDIT"};
  if (!Object.hasOwn(routes, demande.type)) return {statut:"a_orienter_par_humain"};
  const [service, action] = routes[demande.type];
  return {statut:"attribuee",projet:contexte.projet,service,action};
}
