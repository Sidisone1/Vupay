import { describe, expect, it } from "vitest";
import { requeteBird } from "../../../../supabase/functions/envoyer-sms/regles";

describe("SMS Bird", () => {
  it("prépare un SMS pour un numéro malien avec ou sans le signe plus", () => {
    const demande = requeteBird("22370000001", "012345", "espace", "canal");
    expect(demande).toEqual(requeteBird("+22370000001", "012345", "espace", "canal"));
    expect(demande.url).toBe("https://api.bird.com/workspaces/espace/channels/canal/messages");
    expect(demande.corps.receiver.contacts).toEqual([{ identifierValue: "+22370000001" }]);
    expect(demande.corps.body.text.text).toContain("012345");
  });

  it("refuse un numéro ou un code mal formé", () => {
    expect(() => requeteBird("700 000 01", "012345", "espace", "canal")).toThrow();
    expect(() => requeteBird("+22370000001", "abc", "espace", "canal")).toThrow();
  });
});
