import { messageCode } from "./regles.ts";

export function requeteBird(telephone: string, code: string, espace: string, canal: string) {
  const destinataire = telephone.startsWith("+") ? telephone : `+${telephone}`;
  if (!/^\+[1-9]\d{7,14}$/.test(destinataire)) throw new Error("Numéro invalide");
  return {
    url: `https://api.bird.com/workspaces/${encodeURIComponent(espace)}/channels/${encodeURIComponent(canal)}/messages`,
    corps: {
      receiver: { contacts: [{ identifierValue: destinataire }] },
      body: { type: "text", text: { text: messageCode(code) } },
    },
  };
}
