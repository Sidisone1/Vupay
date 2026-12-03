const cle = process.env.BIRD_WHATSAPP_API_KEY;
const destinataire = process.argv[2];
const region = /^bk_(eu1|us1)_/.exec(cle ?? "")?.[1];

if (!region) {
  throw new Error("Renseigne une clé Bird régionale (bk_us1_… ou bk_eu1_…) dans BIRD_WHATSAPP_API_KEY.");
}
if (!/^\+[1-9]\d{7,14}$/.test(destinataire ?? "")) {
  throw new Error("Indique ton numéro WhatsApp au format international comme argument.");
}

const reponse = await fetch(`https://${region}.platform.bird.com/v1/whatsapp/messages`, {
  method: "POST",
  headers: {
    Authorization: `Bearer ${cle}`,
    "Content-Type": "application/json",
  },
  body: JSON.stringify({
    to: destinataire,
    template: {
      slug: "bird_delivery_update",
      parameters: { ref: "A1B2C3D4", date: "10 Jul 2026" },
    },
  }),
  redirect: "error",
  signal: AbortSignal.timeout(10000),
});

if (!reponse.ok) throw new Error(`Envoi WhatsApp refusé par Bird (HTTP ${reponse.status}).`);
const { id, status } = await reponse.json();
console.log({ id, status });
