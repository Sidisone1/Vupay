import Image from "next/image";
import Link from "next/link";
import { notFound } from "next/navigation";
import { boutonPublic, ParcoursPublic } from "@/components/ParcoursPublic";
import { destinationEcran, lienEcran, pages, rubriques } from "../ecrans";

export function generateStaticParams() {
  return pages.map(({ slug }) => ({ ecran: slug }));
}

export const dynamicParams = false;

export function generateMetadata({ params }: { params: { ecran: string } }) {
  const page = pages.find(({ slug }) => slug === params.ecran);
  return { title: page ? `${page.title} · Démo Vupay` : "Vupay" };
}

export default function EcranDemo({ params }: { params: { ecran: string } }) {
  const index = pages.findIndex(({ slug }) => slug === params.ecran);
  const page = pages[index];
  if (!page) notFound();

  const rubrique = rubriques[page.group];
  const destination = destinationEcran(page.slug);
  const precedent = pages[index - 1];
  const suivant = pages[index + 1];

  return (
    <ParcoursPublic titre={page.title} icone={rubrique.icone}>
      <div className="space-y-4">
        <div className="flex flex-wrap items-center justify-between gap-2 rounded-xl bg-[#eaf2e2] p-3 text-sm">
          <Link href={`/demo/pages#${page.group}`} className="font-bold text-vupay-primaire hover:underline">Toutes les pages</Link>
          <span>{rubrique.titre} · Aperçu</span>
        </div>
        {destination && <Link href={destination.href} className={boutonPublic}>{destination.titre}</Link>}
        <figure className="overflow-hidden rounded-2xl border border-vupay-trait bg-vupay-surface">
          <Image
            src={`/maquettes-vupay/${page.slug}.png`}
            width={304}
            height={657}
            sizes="(max-width: 480px) calc(100vw - 2rem), 304px"
            alt={`Maquette Canva de l’écran « ${page.title} »`}
            className="mx-auto h-auto w-full max-w-[390px]"
            unoptimized
          />
        </figure>
        <details className="rounded-xl border border-vupay-trait bg-vupay-surface px-4 py-3">
          <summary className="cursor-pointer text-sm font-bold">Lire le contenu de la maquette</summary>
          <ul className="mt-2 space-y-2 text-sm">
            {page.lines.map((ligne, position) => <li key={position} className="break-words">{ligne}</li>)}
          </ul>
        </details>
        <nav aria-label="Parcourir les écrans" className="grid grid-cols-2 gap-2 text-sm font-bold">
          {precedent && <Link className="rounded-xl border border-vupay-trait bg-white p-3" href={lienEcran(precedent.slug)}>← {precedent.title}</Link>}
          {suivant && <Link className="col-start-2 rounded-xl border border-vupay-trait bg-white p-3 text-right" href={lienEcran(suivant.slug)}>{suivant.title} →</Link>}
        </nav>
      </div>
    </ParcoursPublic>
  );
}
