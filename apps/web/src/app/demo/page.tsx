import Link from "next/link";
import { ParcoursPublic } from "@/components/ParcoursPublic";
import { CampagnesDemo } from "./CampagnesDemo";

export default function Demo({ searchParams }: { searchParams: { espace?: string } }) {
  const diffuseur = searchParams.espace === "diffuseur";
  return (
    <ParcoursPublic
      titre={diffuseur ? "Espace diffuseur" : "Espace annonceur"}
      icone={diffuseur ? "vupay/parrainage" : "vupay/annonceur"}
    >
      <div className="space-y-5">
        <p className="rounded-xl bg-[#eaf2e2] p-4 text-sm">
          Mode démo. Les campagnes et les actions de test restent dans ce navigateur.
        </p>
        <nav aria-label="Espaces de démonstration" className="grid grid-cols-2 gap-2">
          {(["annonceur", "diffuseur"] as const).map((espace) => (
            <Link key={espace} href={`/demo?espace=${espace}`}
              aria-current={(diffuseur ? "diffuseur" : "annonceur") === espace ? "page" : undefined}
              className="rounded-xl border border-vupay-trait bg-white p-3 text-center text-sm font-bold capitalize aria-[current=page]:bg-vupay-primaire aria-[current=page]:text-white">
              {espace}
            </Link>
          ))}
        </nav>
        <Link href="/demo/pages" className="block rounded-xl border border-vupay-trait bg-white p-3 text-center text-sm font-bold text-vupay-primaire hover:underline">Voir toutes les pages</Link>
        <CampagnesDemo key={String(diffuseur)} diffuseur={diffuseur} />
      </div>
    </ParcoursPublic>
  );
}
