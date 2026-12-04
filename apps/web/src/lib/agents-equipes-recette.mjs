const catalogues = {
  support: { categorie:"support", type:"brouillon_reponse", titre:"Réponse et transmission au support" },
  marketing: { categorie:"marketing", type:"brouillon_campagne", titre:"Projet de campagne et texte à relire" },
  finance: { categorie:"finance", type:"fiche_verification", titre:"Fiche de vérification du retrait, sans montant transmis" },
  admin: { categorie:"admin", type:"proposition_affectation", titre:"Proposition d’attribution de tâche" },
  comptes: { categorie:"comptes", type:"dossier_compte", titre:"Dossier de compte à vérifier" },
};
const effets = new Set(["envoyer","publier","supprimer","modifier_droits","reinitialiser","payer"]);
const idValide = id => typeof id === "string" && /^[a-zA-Z0-9_-]{1,64}$/.test(id);

/** Les identités ci-dessous doivent être garanties par le serveur avant intégration. */
export function preparerTache(acteur, demande) {
  if (!acteur || acteur.type !== "agent" || !idValide(acteur.id) || !idValide(acteur.projet)
      || !demande || acteur.projet !== demande.projet || !idValide(demande.id)) return { erreur:"ACCES_REFUSE" };
  const p = Object.hasOwn(catalogues, acteur.service) ? catalogues[acteur.service] : null;
  if (!p || p.categorie !== demande.categorie || demande.action !== p.type || effets.has(demande.action)) return { erreur:"ACTION_INTERDITE" };
  return { id:demande.id, statut:"a_approuver", projet:acteur.projet, service:acteur.service,
    type:p.type, titre:p.titre, proposePar:acteur.id, mode:"simulation" };
}

export function traiterDecisionHumaine(acteur, tache, evenement, horodatage) {
  if (!acteur || acteur.type !== "humain" || acteur.role !== "admin_principal" ||
      !tache || acteur.projet !== tache.projet || !idValide(acteur.id)) return { erreur:"APPROBATION_HUMAINE_REQUISE" };
  if (typeof horodatage !== "string" || !Number.isFinite(Date.parse(horodatage))) return { erreur:"HORODATAGE_INVALIDE" };
  const transition = tache.statut === "a_approuver"
    ? { approuver:"approuvee", refuser:"refusee" }
    : tache.statut === "approuvee" ? { finaliser:"finalisee_par_humain" } : {};
  const statut = Object.hasOwn(transition, evenement) ? transition[evenement] : null;
  if (!statut) return { erreur:"TRANSITION_INTERDITE" };
  return { ...tache, statut, journal:[...(tache.journal ?? []),{ evenement, acteur:acteur.id, a:horodatage }] };
}
