import { expect, it } from "vitest";
import { preparerPurgeForum as calculer } from "./purge-forum-recette.mjs";
const limite="2026-12-05T03:00:00.000Z";
const m={id:"forum-test",espace:"forum",creeLe:"2026-12-04T03:00:00Z"};
it("inclut uniquement les messages du forum avant la limite",()=>expect(calculer([m,{...m,id:"a-la-limite",creeLe:limite},{...m,id:"cas",espace:"litige"},{...m,id:"plainte",espace:"reclamation"}],limite).messages).toEqual(["forum-test"]));
it("sépare les vocaux du forum du stockage des litiges",()=>{
 const result=calculer([{...m,vocal:{bucket:"forum-audios",cle:"forum-test/voix.webm"}},{...m,id:"non",vocal:{bucket:"litiges",cle:"non/voix.webm"}}],limite);
 expect(result.vocaux).toEqual(["forum-test/voix.webm"]);
 expect(result.aExaminer).toEqual(["non"]);
});
it("refuse une date invalide et déduplique les cibles",()=>{
 expect(calculer([m],"2026-02-31T03:00:00.000Z").erreur).toBe("HEURE_LIMITE_INVALIDE");
 expect(calculer([m,m],limite).messages).toEqual(["forum-test"]);
});
