export interface ClicParrainage {
  articleId: string;
  diffuseurId: string;
  cliqueA: Date;
}

export interface CodePromoAffilie {
  articleId: string;
  diffuseurId: string;
}

interface AchatAAttribuer {
  articleId: string;
  acheteurId: string;
  acheteA: Date;
  dureeParrainageJours: number;
  clics: readonly ClicParrainage[];
  codePromoValide: CodePromoAffilie | null;
}

type Attribution = {
  diffuseurId: string;
  origine: "code_promo" | "clic";
};

const MILLISECONDES_PAR_JOUR = 86_400_000;

/**
 * Applique les priorités V3 aux clics déjà rattachés à l'acheteur et au code
 * déjà vérifié par le serveur. Pour des clics simultanés de diffuseurs
 * différents, l'attribution reste indéterminée.
 */
export function attribuerAchat(achat: AchatAAttribuer): Attribution | null {
  const acheteA = achat.acheteA.getTime();
  const duree = achat.dureeParrainageJours * MILLISECONDES_PAR_JOUR;
  if (!Number.isFinite(acheteA) || !Number.isSafeInteger(duree) ||
      !Number.isInteger(achat.dureeParrainageJours) || duree <= 0) {
    throw new Error("Date d'achat ou durée de parrainage invalide.");
  }

  const code = achat.codePromoValide;
  if (code?.articleId === achat.articleId) {
    return code.diffuseurId === achat.acheteurId
      ? null
      : { diffuseurId: code.diffuseurId, origine: "code_promo" };
  }

  let dernierClicA = -Infinity;
  const derniersDiffuseurs = new Set<string>();
  for (const clic of achat.clics) {
    const cliqueA = clic.cliqueA.getTime();
    if (clic.articleId !== achat.articleId || !Number.isFinite(cliqueA) ||
        cliqueA > acheteA || acheteA - cliqueA >= duree || cliqueA < dernierClicA) {
      continue;
    }
    if (cliqueA > dernierClicA) {
      dernierClicA = cliqueA;
      derniersDiffuseurs.clear();
    }
    derniersDiffuseurs.add(clic.diffuseurId);
  }

  const [diffuseurId] = derniersDiffuseurs;
  if (derniersDiffuseurs.size !== 1 || diffuseurId === achat.acheteurId) return null;
  return { diffuseurId, origine: "clic" };
}
