import Link from "next/link";
import { notFound, redirect } from "next/navigation";
import { connecterPilote, verifierConfigurationPilote } from "@/lib/connexion-pseudo-pilote";
import { supabaseServeur } from "@/lib/supabase/server";

export const dynamic = "force-dynamic";

function reglages() {
  return {
    actif: process.env.VUPAY_PILOT_AUTH_ENABLED,
    contexte: process.env.VERCEL_ENV,
    nodeEnv: process.env.NODE_ENV,
    url: process.env.NEXT_PUBLIC_SUPABASE_URL,
    sandbox: process.env.VUPAY_PILOT_SUPABASE_URL,
    comptesJson: process.env.VUPAY_PILOT_LOGIN_ALIASES,
  };
}

async function connexion(form: FormData) {
  "use server";
  const conf = reglages();
  if (!verifierConfigurationPilote(conf)) notFound();
  const pseudo = form.get("pseudo"), secret = form.get("motDePasse");
  const ok = typeof pseudo === "string" && typeof secret === "string" &&
    await connecterPilote(conf, pseudo, secret, async (email, password) => {
      const client = await supabaseServeur();
      const { data, error } = await client.auth.signInWithPassword({ email, password });
      return !error && Boolean(data.session);
    });
  redirect(ok ? "/bienvenue" : "/connexion/pilote?erreur=1");
}

export default async function ConnexionPilote({ searchParams }: { searchParams: Promise<{ erreur?: string }> }) {
  if (!verifierConfigurationPilote(reglages())) notFound();
  const { erreur } = await searchParams;
  return (
    <main className="mx-auto max-w-md space-y-5 p-5">
      <Link href="/">Retour à l’accueil</Link>
      <h1 className="text-2xl font-bold">Connexion Vupay</h1>
      <p>Préproduction. Utilisez uniquement un compte de test créé pour ce pilote.</p>
      <form action={connexion} className="space-y-4">
        <div><label className="block font-semibold" htmlFor="pseudo">Votre pseudo</label>
        <input className="w-full rounded border p-3" id="pseudo" name="pseudo" autoComplete="username"
          autoCapitalize="none" spellCheck={false} required minLength={3} maxLength={30} /></div>
        <div><label className="block font-semibold" htmlFor="motDePasse">Votre mot de passe</label>
        <input className="w-full rounded border p-3" id="motDePasse" name="motDePasse" type="password"
          autoComplete="current-password" required maxLength={256} /></div>
        {erreur === "1" && <p role="alert">Pseudo ou mot de passe incorrect.</p>}
        <button className="w-full rounded bg-emerald-800 p-3 font-semibold text-white" type="submit">Se connecter</button>
      </form>
    </main>
  );
}
