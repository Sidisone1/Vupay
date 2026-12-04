const lotsFictifs = Object.freeze([
  {id:"F-101",origine:"forum",texte:"Ce serait utile de voir le statut du retrait depuis l’accueil."},
  {id:"F-102",origine:"forum",texte:"Un filtre par catégorie rendrait les campagnes plus faciles à trouver."},
  {id:"F-103",origine:"forum",texte:"Merci pour le service."},
  {id:"T-201",origine:"support",texte:"Pouvez-vous indiquer le délai moyen de vérification d’un retrait ?"},
  {id:"T-202",origine:"support",texte:"Je ne retrouve plus mon mot de passe."},
  {id:"T-203",origine:"support",texte:"J’aimerais pouvoir suivre l’état de ma demande sans contacter le support."}
]);
export function exemplesSupportVupay() { return lotsFictifs.map(x=>({...x})); }
export async function synthetiserSupportRecette({projet, mode, generer}={}) {
  if (projet !== "vupay" || mode !== "recette" || typeof generer !== "function") return {erreur:"RECETTE_NON_AUTORISEE"};
  const sources = exemplesSupportVupay();
  let resultat;
  try { resultat = await generer(sources); } catch { return {erreur:"MODELE_INDISPONIBLE"}; }
  if (!resultat || !Array.isArray(resultat.suggestions) || resultat.suggestions.length>5) return {erreur:"SORTIE_INVALIDE"};
  const index = new Map(sources.map(x=>[x.id,x.origine]));
  const fiches = [];
  for (const s of resultat.suggestions) {
    if (!s || typeof s.theme!=="string" || typeof s.synthese!=="string" ||
        !s.theme.trim() || !s.synthese.trim() || s.theme.length>90 || s.synthese.length>380 ||
        !Array.isArray(s.sources) || s.sources.length<1 || s.sources.length>6 ||
        !s.sources.every(id=>typeof id==="string" && index.has(id))) return {erreur:"SORTIE_INVALIDE"};
    const refs=[...new Set(s.sources)].map(id=>({id,origine:index.get(id)}));
    fiches.push({theme:s.theme.trim(),synthese:s.synthese.trim(),sources:refs});
  }
  return {projet:"vupay",statut:"a_approuver",public:"admin_humain",mode:"recette",suggestions:fiches};
}
