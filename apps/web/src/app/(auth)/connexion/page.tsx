import Link from "next/link";
import { boutonPublic, ParcoursPublic } from "@/components/ParcoursPublic";
import { supabaseConfigure } from "@/lib/supabase/utilisateur";
import { FormulaireConnexion } from "./FormulaireConnexion";

export default function Connexion({ searchParams }: { searchParams: { suite?: string; espace?: string } }) {
  const espace = searchParams.espace === "annonceur" ? "annonceur" : searchParams.espace === "diffuseur" ? "diffuseur" : undefined;
  return (
    <ParcoursPublic titre="Connexion" icone="confiance/code-sms">
      <p className="text-sm text-vupay-doux">
        Entrez votre numéro de téléphone pour recevoir un code de connexion à 6 chiffres.
      </p>
      {supabaseConfigure() ? (
        <FormulaireConnexion suite={searchParams.suite ?? null} espace={espace} />
      ) : (
        <p role="alert" className="mt-6 rounded-2xl border border-vupay-alerte bg-white p-4 text-sm">
          La connexion par téléphone est indisponible sur cet aperçu.
        </p>
      )}
      <Link href={`/demo?espace=${espace ?? "annonceur"}`} className={`${boutonPublic} mt-6`}>
        Essayer sans SMS
      </Link>
    </ParcoursPublic>
  );
}
