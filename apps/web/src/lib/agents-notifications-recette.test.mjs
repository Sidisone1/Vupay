import { expect,it } from "vitest";
import { preparerSuiteDuRefus,preparerReponseSupport,peutAfficherAuClient } from "./agents-notifications-recette.mjs";
const t={statut:"refusee",projet:"vupay",proposePar:"finance-test"};
it("rend le motif facultatif et réserve sa lecture à l’agent",()=>{
 expect(preparerSuiteDuRefus(t,"").noteInterne).toBeNull();
 const suite=preparerSuiteDuRefus(t,"Motif interne confidentiel");
 expect(suite.noteInterne).toEqual({pourAgent:"finance-test",motif:"Motif interne confidentiel"});
 expect(suite.notification.message).not.toContain("Motif interne");
 expect(peutAfficherAuClient(suite.notification)).toBe(false);
});
it("ne rend pas un brouillon de réponse visible au client",()=>{
 const avis=preparerReponseSupport("vupay","rec-demo","Réponse à relire");
 expect(peutAfficherAuClient(avis)).toBe(false);
 expect(peutAfficherAuClient({...avis,statut:"envoi_autorise_par_admin_humain"})).toBe(true);
});
it("exige un état de refus pour préparer la suite",()=>expect(preparerSuiteDuRefus({...t,statut:"a_approuver"}).erreur).toBe("REFUS_HUMAIN_REQUISE"));
