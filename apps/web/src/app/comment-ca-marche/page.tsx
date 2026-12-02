import Link from "next/link";
import { boutonPublic, CarteParcours, ParcoursPublic } from "@/components/ParcoursPublic";

const etapes = [
  ["L’entreprise lance une campagne", "Elle définit le visuel, la destination et le budget.", "vupay/annonceur"],
  ["Le partenaire diffuse", "Il partage son lien unique dans un statut ou une story.", "vupay/campagne"],
  ["Le visiteur découvre", "Le lien ouvre la fiche produit Vupay.", "vupay/clic-lien"],
  ["Le visiteur contacte ou achète", "Il peut ouvrir WhatsApp, le catalogue ou la boutique.", "principale/paiement"],
  ["Vupay vérifie les actions", "Seules les actions qualifiées et validées peuvent être rémunérées.", "principale/securite"],
];

export default function CommentCaMarche() {
  return (
    <ParcoursPublic titre="Comment ça marche ?" icone="vupay/statistiques">
      <ol className="mb-4 space-y-2">
        {etapes.map(([titre, texte, icone], index) => (
          <li key={titre}><CarteParcours titre={`${index + 1}. ${titre}`} texte={texte} icone={icone} /></li>
        ))}
      </ol>
      <Link href="/choisir-profil" className={boutonPublic}>Créer mon compte</Link>
    </ParcoursPublic>
  );
}
