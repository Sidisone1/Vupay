import { boutonPublic, IconeParcours, ParcoursPublic, profilsPublics } from "@/components/ParcoursPublic";

export default function ChoisirProfil({ searchParams }: { searchParams: { espace?: string } }) {
  const selection = searchParams.espace === "diffuseur" ? "diffuseur" : "annonceur";

  return (
    <ParcoursPublic titre="Choisir mon profil" icone="vupay/annonceur">
      <p className="mb-3 rounded-xl bg-[#eaf2e2] p-4 text-sm">Un seul compte permet d’activer les deux profils.</p>
      <form action="/connexion" method="get" className="space-y-3" aria-label="Choix du profil">
        {profilsPublics.map(({ id, titre, texte, icone }) => (
          <label key={id} className="flex cursor-pointer items-center gap-3 rounded-2xl border border-[#ecd4ad] bg-[#fffaf2] p-3 hover:bg-white">
            <IconeParcours nom={icone} />
            <span className="flex-1">
              <span className="block text-sm font-bold">{titre}</span>
              <span className="block text-xs text-vupay-doux">{texte}</span>
            </span>
            <input type="radio" name="espace" value={id} defaultChecked={id === selection} className="h-4 w-4 accent-vupay-primaire" />
          </label>
        ))}
        <button formAction="/demo" className={`${boutonPublic} w-full`}>Essayer sans SMS</button>
        <button className="w-full rounded-xl border border-vupay-trait bg-white p-3 text-sm font-bold">Connexion par SMS</button>
      </form>
    </ParcoursPublic>
  );
}
