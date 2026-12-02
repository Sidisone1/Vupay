import Image from "next/image";
import Link from "next/link";
import type { ReactNode } from "react";

export const profilsPublics = [
  { id: "annonceur", titre: "Entreprise · Annonceur", texte: "Attirez des clients avec vos campagnes", icone: "vupay/annonceur" },
  { id: "diffuseur", titre: "Diffuseur · Partenaire", texte: "Partagez les publicités et gagnez", icone: "vupay/parrainage" },
] as const;

export const boutonPublic = "block rounded-2xl bg-gradient-to-r from-[#008638] to-[#00612e] px-4 py-3 text-center font-bold text-white hover:brightness-110 focus-visible:outline focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-vupay-primaire";

export function IconeParcours({ nom }: { nom: string }) {
  return <Image src={`/icones/${nom}.png`} width={44} height={44} alt="" className="h-11 w-11 shrink-0 object-contain" />;
}

export function ParcoursPublic({ titre, icone, children }: { titre: string; icone: string; children: ReactNode }) {
  return (
    <main className="mx-auto flex min-h-screen max-w-lg flex-col bg-[#fcf5e8] text-vupay-encre sm:border-x sm:border-vupay-trait">
      <header className="bg-gradient-to-r from-[#065832] to-[#064628] px-4 py-7 text-center">
        <Link href="/" className="text-3xl font-black tracking-tight text-white" aria-label="Vupay, accueil">
          <span className="text-[#ffb539]">V</span>upay
        </Link>
      </header>
      <div className="flex-1 px-4 pb-12 pt-5">
        <div className="mb-10 flex items-center gap-3">
          <IconeParcours nom={icone} />
          <h1 className="text-[22px] font-extrabold tracking-tight">{titre}</h1>
        </div>
        {children}
      </div>
      <div aria-hidden="true" className="h-7 bg-[#0b6037]" />
    </main>
  );
}

export function CarteParcours({ titre, texte, icone, href }: { titre: string; texte: string; icone: string; href?: string }) {
  const classes = "flex items-center gap-3 rounded-2xl border border-[#ecd4ad] bg-[#fffaf2] px-3 py-2";
  const contenu = (
    <>
      <IconeParcours nom={icone} />
      <div className="flex-1">
        <p className="text-sm font-bold">{titre}</p>
        <p className="mt-0.5 text-xs text-vupay-doux">{texte}</p>
      </div>
      {href && <span aria-hidden="true" className="text-xl font-bold text-vupay-primaire">›</span>}
    </>
  );
  return href ? <Link href={href} className={`${classes} hover:bg-white`}>{contenu}</Link> : <div className={classes}>{contenu}</div>;
}
