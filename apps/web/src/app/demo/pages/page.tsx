import Link from "next/link";
import { ParcoursPublic } from "@/components/ParcoursPublic";
import { lienEcran, pages, rubriques } from "./ecrans";

export default function ToutesLesPages() {
  return (
    <ParcoursPublic titre="Toutes les pages Vupay" icone="principale/accueil">
      <div className="space-y-6">
        <p className="rounded-xl bg-[#eaf2e2] p-4 text-sm">
          Explore les {pages.length} écrans du parcours. Les écrans de présentation utilisent des données fictives. Les actions disponibles ouvrent la démo interactive.
        </p>
        {Object.entries(rubriques).map(([groupe, { titre }]) => (
          <section key={groupe} aria-labelledby={groupe} className="space-y-2">
            <h2 id={groupe} className="text-lg font-extrabold">{titre}</h2>
            <ul className="divide-y divide-vupay-trait rounded-2xl border border-vupay-trait bg-vupay-surface">
              {pages.filter((page) => page.group === groupe).map((page) => (
                <li key={page.slug}>
                  <Link href={lienEcran(page.slug)} className="flex items-center justify-between gap-3 px-4 py-3 text-sm font-semibold hover:underline">
                    {page.title}<span aria-hidden="true" className="text-vupay-primaire">›</span>
                  </Link>
                </li>
              ))}
            </ul>
          </section>
        ))}
        <Link href="/demo" className="font-bold text-vupay-primaire hover:underline">Retour à la démo interactive</Link>
      </div>
    </ParcoursPublic>
  );
}
