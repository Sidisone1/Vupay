"use client";

import { useEffect, useState, type FormEvent } from "react";
import { boutonPublic } from "@/components/ParcoursPublic";

type Campagne = { titre: string; description: string; budget: number };
type Donnees = { campagnes: Campagne[]; actions: string[] };

const exemple = { titre: "Les ateliers du week-end", description: "Découvrir les ateliers créatifs de Bamako.", budget: 5000 };
const stockage = "vupay-demo-campagnes-v1";
const champs = "mt-1 block w-full rounded-xl border border-vupay-trait bg-white p-3";

export function CampagnesDemo({ diffuseur }: { diffuseur: boolean }) {
  const [donnees, setDonnees] = useState<Donnees>({ campagnes: [exemple], actions: [] });
  const [charge, setCharge] = useState(false);
  const [statut, setStatut] = useState("");

  useEffect(() => {
    try {
      const enregistrement = localStorage.getItem(stockage);
      if (enregistrement) setDonnees(JSON.parse(enregistrement));
    } catch {
      setStatut("Les données de cette démo sont indisponibles dans ce navigateur.");
    }
    setCharge(true);
  }, []);

  function enregistrer(suivant: Donnees, message: string) {
    try {
      localStorage.setItem(stockage, JSON.stringify(suivant));
      setDonnees(suivant);
      setStatut(message);
    } catch {
      setStatut("Le navigateur a refusé d’enregistrer la modification.");
    }
  }

  function creer(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const formulaire = event.currentTarget;
    const valeurs = new FormData(formulaire);
    const titre = String(valeurs.get("titre")).trim();
    const description = String(valeurs.get("description")).trim();
    const budget = Number(valeurs.get("budget"));
    if (!titre || !description || !Number.isSafeInteger(budget) || budget < 1 || budget > 100_000_000) {
      setStatut("Renseigne un titre, une description et un budget entier entre 1 et 100 000 000 FCFA.");
      return;
    }
    if (donnees.campagnes.some((campagne) => campagne.titre.toLowerCase() === titre.toLowerCase())) {
      setStatut("Une campagne porte déjà ce titre dans la démo.");
      return;
    }
    enregistrer({ ...donnees, campagnes: [{ titre, description, budget }, ...donnees.campagnes] }, "Campagne de test enregistrée.");
  }

  if (!charge) return <p role="status">Chargement de la démo…</p>;

  return (
    <div className="space-y-5">
      {!diffuseur && (
        <form onSubmit={creer} className="space-y-3 rounded-2xl border border-vupay-trait bg-vupay-surface p-4">
          <h2 className="text-lg font-bold">Créer une campagne de test</h2>
          <label className="block text-sm font-semibold">Titre<input required name="titre" maxLength={80} className={champs} /></label>
          <label className="block text-sm font-semibold">Description<textarea required name="description" maxLength={240} className={champs} /></label>
          <label className="block text-sm font-semibold">Budget fictif en FCFA<input required name="budget" type="number" min={1} max={100000000} step={1} className={champs} /></label>
          <button className={`${boutonPublic} w-full`}>Enregistrer la campagne</button>
        </form>
      )}
      <p role="status" className="text-sm text-vupay-primaire">{statut}</p>
      <section aria-labelledby="campagnes-demo" className="space-y-3">
        <h2 id="campagnes-demo" className="text-lg font-bold">{diffuseur ? "Campagnes disponibles" : "Mes campagnes de test"}</h2>
        {donnees.campagnes.map((campagne) => {
          const simulee = donnees.actions.includes(campagne.titre);
          return (
            <article key={campagne.titre} className="space-y-2 rounded-2xl border border-vupay-trait bg-white p-4">
              <h3 className="break-words font-bold">{campagne.titre}</h3>
              <p className="break-words text-sm">{campagne.description}</p>
              <p className="text-sm text-vupay-doux">Budget fictif · {campagne.budget.toLocaleString("fr-FR")} FCFA</p>
              {diffuseur ? (
                <button type="button" disabled={simulee}
                  className={`${boutonPublic} w-full disabled:opacity-60`}
                  onClick={() => enregistrer({ ...donnees, actions: [...donnees.actions, campagne.titre] }, "Action de test enregistrée.")}>
                  {simulee ? "Action simulée" : "Simuler une action qualifiée"}
                </button>
              ) : <p className="text-sm font-semibold text-vupay-primaire">{simulee ? "1 action simulée" : "0 action simulée"}</p>}
            </article>
          );
        })}
      </section>
    </div>
  );
}
