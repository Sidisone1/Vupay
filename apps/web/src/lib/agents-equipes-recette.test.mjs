import { expect, it } from "vitest";
import { preparerTache, traiterDecisionHumaine } from "./agents-equipes-recette.mjs";
const principal={type:"humain",role:"admin_principal",id:"principal",projet:"vupay"};
const support={type:"agent",service:"support",id:"support-demo",projet:"vupay"};
const d={id:"t1",projet:"vupay",categorie:"support",action:"brouillon_reponse"};
const a="2026-12-04T03:40:00Z";
it("réserve les actions aux services habilités et au projet courant",()=>{
 expect(preparerTache(support,d).statut).toBe("a_approuver");
 expect(preparerTache(support,{...d,projet:"autre"}).erreur).toBe("ACCES_REFUSE");
 expect(preparerTache({...support,service:"comptes"},d).erreur).toBe("ACTION_INTERDITE");
});
it("interdit les effets externes aux agents",()=>{
 for(const action of ["envoyer","supprimer","publier","payer","reinitialiser","modifier_droits"])
   expect(preparerTache(support,{...d,action}).erreur).toBe("ACTION_INTERDITE");
});
it("ne finalise qu’après approbation et par un admin principal humain",()=>{
 const t=preparerTache(support,d);
 expect(traiterDecisionHumaine({...support,role:"admin_principal"},t,"approuver",a).erreur).toBe("APPROBATION_HUMAINE_REQUISE");
 expect(traiterDecisionHumaine(principal,t,"finaliser",a).erreur).toBe("TRANSITION_INTERDITE");
 const p=traiterDecisionHumaine(principal,t,"approuver",a);
 expect(traiterDecisionHumaine(principal,p,"finaliser",a).statut).toBe("finalisee_par_humain");
});
