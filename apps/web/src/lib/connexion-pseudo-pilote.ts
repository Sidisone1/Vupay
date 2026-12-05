type Reglages = {
  actif?: string; contexte?: string; nodeEnv?: string;
  url?: string; sandbox?: string; comptesJson?: string;
};

export function verifierConfigurationPilote(r: Reglages) {
  if (r.actif !== "1" || (r.contexte ? r.contexte !== "preview" : r.nodeEnv !== "development")) return false;
  try {
    const site = new URL(r.url ?? ""), test = new URL(r.sandbox ?? "");
    return site.origin === test.origin && site.protocol === "https:" &&
      site.pathname === "/" && test.pathname === "/" && !site.username && !site.password &&
      !test.username && !test.password && !site.search && !site.hash && !test.search && !test.hash &&
      /^[a-z0-9]+\.supabase\.co$/.test(site.hostname) &&
      !["pwubrzwwbbmwagehdzfq.supabase.co", "exgutqybkhzmjgktreiw.supabase.co"].includes(site.hostname);
  } catch { return false; }
}

export function normaliserPseudo(pseudo: string) {
  const normalise = pseudo.trim().toLowerCase();
  return /^[a-z0-9][a-z0-9._-]{2,29}$/.test(normalise) ? normalise : null;
}

export function comptePilote(json: string | undefined, pseudo: string) {
  const cle = normaliserPseudo(pseudo);
  if (!cle || !json) return null;
  try {
    const table = JSON.parse(json) as unknown;
    if (typeof table !== "object" || !table || Array.isArray(table) ||
        !Object.prototype.hasOwnProperty.call(table, cle)) return null;
    const email = (table as Record<string, unknown>)[cle];
    return typeof email === "string" && email.length <= 254 && /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ? email : null;
  } catch { return null; }
}

export async function connecterPilote(
  reglages: Reglages, pseudo: string, motDePasse: string,
  verifier: (email: string, motDePasse: string) => Promise<boolean>,
) {
  if (!verifierConfigurationPilote(reglages)) return false;
  const email = comptePilote(reglages.comptesJson, pseudo);
  if (!email || !motDePasse || motDePasse.length > 256) return false;
  try { return (await verifier(email, motDePasse)) === true; } catch { return false; }
}

/** Configuration commune au formulaire et à son routage, lue uniquement côté serveur. */
export function reglagesPiloteDepuisEnv(env: NodeJS.ProcessEnv = process.env): Reglages {
  return {
    actif: env.VUPAY_PILOT_AUTH_ENABLED,
    contexte: env.VERCEL_ENV,
    nodeEnv: env.NODE_ENV,
    url: env.NEXT_PUBLIC_SUPABASE_URL,
    sandbox: env.VUPAY_PILOT_SUPABASE_URL,
    comptesJson: env.VUPAY_PILOT_LOGIN_ALIASES,
  };
}

/** Conserve seulement un chemin d’espace. Les droits sont revérifiés par /bienvenue. */
export function suitePilote(suite: unknown): string | null {
  return typeof suite === "string" && suite.length <= 256 &&
    /^\/(annonceur|diffuseur|admin)(\/[a-z0-9_-]+)*\/?$/i.test(suite) ? suite : null;
}

export function destinationPilote(chemin: string, suite: unknown, erreur = false): string {
  const params = new URLSearchParams();
  const valide = suitePilote(suite);
  if (valide) params.set("suite", valide);
  if (erreur) params.set("erreur", "1");
  return params.size ? `${chemin}?${params}` : chemin;
}
