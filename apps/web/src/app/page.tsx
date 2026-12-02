import Link from "next/link";
import { boutonPublic, CarteParcours, ParcoursPublic } from "@/components/ParcoursPublic";

export default function Accueil() {
  return (
    <ParcoursPublic titre="Bienvenue sur Vupay" icone="principale/accueil">
      <div className="space-y-3">
        <section className="rounded-2xl border border-[#e2cfaa] bg-[#f4e9d3] px-4 py-5 text-center">
          <p className="text-[40px] font-extrabold leading-none text-[#005f35]">Vupay</p>
          <h2 className="mt-2 text-[29px] font-extrabold leading-tight">Diffusez. Attirez.<br />Gagnez.</h2>
          <p className="mx-auto mt-2 max-w-xs text-sm">La publicité sociale qui connecte entreprises, diffuseurs et clients.</p>
        </section>
        <div className="grid grid-cols-2 gap-2 text-center">
          <div className="rounded-2xl border border-[#ecd4ad] bg-white px-2 py-3">
            <p className="text-xs text-vupay-doux">Pour les marques</p>
            <p className="mt-2 font-extrabold text-vupay-primaire">Plus de contacts</p>
          </div>
          <div className="rounded-2xl border border-[#ecd4ad] bg-white px-2 py-3">
            <p className="text-xs text-vupay-doux">Pour les partenaires</p>
            <p className="mt-2 font-extrabold text-vupay-primaire">Des gains validés</p>
          </div>
        </div>
        <CarteParcours titre="Je suis une entreprise" texte="Créer et financer une campagne" icone="vupay/annonceur" href="/choisir-profil?espace=annonceur" />
        <CarteParcours titre="Je veux gagner de l’argent" texte="Partager des publicités sur mes réseaux" icone="vupay/parrainage" href="/choisir-profil?espace=diffuseur" />
        <Link href="/choisir-profil" className={boutonPublic}>Commencer</Link>
        <nav aria-label="Découvrir Vupay" className="flex flex-wrap justify-center gap-x-5 gap-y-2 rounded-xl bg-[#eaf2e2] p-3 text-sm font-semibold text-vupay-primaire">
          <Link href="/comment-ca-marche" className="hover:underline">Comment ça marche ?</Link>
          <Link href="/connexion" className="hover:underline">Se connecter</Link>
        </nav>
      </div>
    </ParcoursPublic>
  );
}
