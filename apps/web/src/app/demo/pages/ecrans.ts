import ecrans from "./ecrans.json";

export const rubriques = {
  PUBLIC: { titre: "Découvrir Vupay", icone: "principale/accueil" },
  INSCRIPTION: { titre: "Inscription", icone: "principale/compte" },
  COMPTE: { titre: "Compte et préférences", icone: "principale/compte" },
  DIFFUSEUR: { titre: "Diffuseur", icone: "vupay/parrainage" },
  ANNONCEUR: { titre: "Annonceur", icone: "vupay/annonceur" },
  VISITEUR: { titre: "Visiteur", icone: "vupay/clic-lien" },
  ADMIN: { titre: "Administration", icone: "principale/securite" },
} as const;

type Rubrique = keyof typeof rubriques;
type Ecran = { slug: string; group: Rubrique; title: string; lines: string[] };

export const pages = ecrans as Ecran[];
export const lienEcran = (slug: string) => `/demo/pages/${slug}`;

const destinations: Record<string, { titre: string; href: string }> = {
  "bienvenue-sur-vupay": { titre: "Ouvrir l’accueil", href: "/" },
  "comment-ca-marche": { titre: "Ouvrir la présentation", href: "/comment-ca-marche" },
  "choisir-mon-profil": { titre: "Essayer le choix de profil", href: "/choisir-profil" },
  "se-connecter": { titre: "Ouvrir la connexion", href: "/connexion" },
  "tableau-de-bord": { titre: "Essayer l’espace diffuseur", href: "/demo?espace=diffuseur" },
  "campagnes-disponibles": { titre: "Voir les campagnes de test", href: "/demo?espace=diffuseur" },
  "accueil-annonceur": { titre: "Essayer l’espace annonceur", href: "/demo?espace=annonceur" },
  "creer-une-campagne": { titre: "Créer une campagne de test", href: "/demo?espace=annonceur" },
  "mes-campagnes-entreprise": { titre: "Voir mes campagnes de test", href: "/demo?espace=annonceur" },
};

export function destinationEcran(slug: string) {
  return destinations[slug];
}
