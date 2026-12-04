import { expect,it } from "vitest";
import { synthetiserSupportRecette as synthese } from "./support-suggestions-recette.mjs";
const gen=async()=>({suggestions:[{theme:"Suivi",synthese:"Simplifier le statut du retrait.",sources:["F-101","T-201","T-201"]}]});
const base={projet:"vupay",mode:"recette",generer:gen};
it("crée un brouillon interne et trace les deux origines",async()=>{
 const r=await synthese(base);
 expect(r.statut).toBe("a_approuver");
 expect(r.public).toBe("admin_humain");
 expect(r.suggestions[0].sources.map(x=>x.origine)).toEqual(["forum","support"]);
});
it("refuse un projet différent et la production",async()=>{
 expect((await synthese({...base,projet:"autre"})).erreur).toBe("RECETTE_NON_AUTORISEE");
 expect((await synthese({...base,mode:"production"})).erreur).toBe("RECETTE_NON_AUTORISEE");
});
it("refuse les sources inventées",async()=>expect((await synthese({...base,generer:async()=>({suggestions:[{theme:"Faux",synthese:"Test",sources:["X"]}]})})).erreur).toBe("SORTIE_INVALIDE"));
