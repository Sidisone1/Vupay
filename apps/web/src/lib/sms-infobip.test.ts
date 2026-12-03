import { describe, expect, it } from "vitest";
import { requeteInfobip } from "../../../../supabase/functions/envoyer-sms/regles";

describe("SMS Infobip", () => {
  it("prépare le SMS de test avec le bon expéditeur et conserve le zéro du code", () => {
    const requete = requeteInfobip("+22370000001", "012345", "https://test.api.infobip.com/", "InfoSMS");
    expect(requete.url).toBe("https://test.api.infobip.com/sms/3/messages");
    expect(requete.corps.messages[0]).toEqual({
      sender: "InfoSMS",
      destinations: [{ to: "22370000001" }],
      content: { text: expect.stringContaining("012345") },
    });
  });

  it("refuse un hôte hors Infobip", () => {
    expect(() => requeteInfobip("+22370000001", "012345", "test.api.infobip.com.example.org", "InfoSMS")).toThrow();
  });
});
