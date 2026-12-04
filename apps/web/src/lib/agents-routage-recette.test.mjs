import { expect,it } from "vitest";
import { attribuerTache } from "./agents-routage-recette.mjs";
it.each([["question_support","support"],["litige","support"],["campagne","marketing"],["dossier_retrait","finance"],["affectation","admin"],["demande_compte","comptes"]])("oriente %s vers %s",(type,service)=>expect(attribuerTache({projet:"vupay"},{projet:"vupay",type}).service).toBe(service));
it("soumet un type inconnu à l’humain et refuse un autre projet",()=>{
 const contexte={projet:"vupay"};
 expect(attribuerTache(contexte,{projet:"vupay",type:"supprimer"}).statut).toBe("a_orienter_par_humain");
 expect(attribuerTache(contexte,{projet:"myhotspot",type:"litige"}).erreur).toBe("PROJET_INTERDIT");
});
