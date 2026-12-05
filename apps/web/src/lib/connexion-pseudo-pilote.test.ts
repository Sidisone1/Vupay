import { describe, expect, it, vi } from "vitest";
import { comptePilote, connecterPilote, destinationPilote, normaliserPseudo, suitePilote, verifierConfigurationPilote } from "./connexion-pseudo-pilote";

const sandbox = "https://vupaytestfictif.supabase.co";
const base = { actif: "1", contexte: "preview", url: sandbox, sandbox, comptesJson: '{"demo-pilote":"pilot@example.test"}' };

describe("connexion par pseudo du pilote privé", () => {
  it("normalise le pseudo mais n’accepte pas une adresse comme pseudo", () => {
    expect(normaliserPseudo(" DEMO-PILOTE ")).toBe("demo-pilote");
    expect(normaliserPseudo("pilot@example.test")).toBeNull();
  });
  it("ne lit pas une propriété héritée ou un format JSON incorrect", () => {
    expect(comptePilote("{}", "constructor")).toBeNull();
    expect(comptePilote("{", "demo-pilote")).toBeNull();
  });
  it("refuse la production et une activation non explicite", () => {
    expect(verifierConfigurationPilote({ ...base, contexte: "production" })).toBe(false);
    expect(verifierConfigurationPilote({ ...base, actif: undefined })).toBe(false);
  });
  it("exige une URL de sandbox dédiée et exclut le projet actuel", () => {
    expect(verifierConfigurationPilote({ ...base, sandbox: "https://ailleurs.supabase.co" })).toBe(false);
    const prod = "https://pwubrzwwbbmwagehdzfq.supabase.co";
    expect(verifierConfigurationPilote({ ...base, url: prod, sandbox: prod })).toBe(false);
  });
  it("transmet le mot de passe au fournisseur sans le transformer", async () => {
    const verifier = vi.fn(async () => true);
    expect(await connecterPilote(base, "DEMO-PILOTE", " mot de passe ", verifier)).toBe(true);
    expect(verifier).toHaveBeenCalledWith("pilot@example.test", " mot de passe ");
  });
  it("ne tente pas de connexion pour un pseudo non autorisé", async () => {
    const verifier = vi.fn(async () => true);
    expect(await connecterPilote(base, "inconnu", "prototype", verifier)).toBe(false);
    expect(verifier).not.toHaveBeenCalled();
  });
  it("retourne le même refus si le fournisseur rejette ou ne répond pas", async () => {
    expect(await connecterPilote(base, "demo-pilote", "faux", async () => false)).toBe(false);
    expect(await connecterPilote(base, "demo-pilote", "faux", async () => { throw Error("test"); })).toBe(false);
  });
});

describe("retour aux espaces du pilote", () => {
  it("conserve une page d’espace et omet le retour lors d’une entrée directe", () => {
    expect(destinationPilote("/connexion/pilote", "/annonceur/campagnes/nouvelle")).toBe(
      "/connexion/pilote?suite=%2Fannonceur%2Fcampagnes%2Fnouvelle"
    );
    expect(destinationPilote("/connexion/pilote", null)).toBe("/connexion/pilote");
    expect(destinationPilote("/connexion/pilote", "/diffuseur/campagnes", true)).toBe(
      "/connexion/pilote?suite=%2Fdiffuseur%2Fcampagnes&erreur=1"
    );
  });
  it.each(["https://example.test/x", "//example.test", "/admin/../connexion", "/admin?x=y", "/admin/%2f", "/bienvenue"])(
    "ignore une destination hors des espaces du pilote : %s", (suite) => expect(suitePilote(suite)).toBeNull()
  );
});
