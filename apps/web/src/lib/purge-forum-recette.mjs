/** Recette pure : calcule une liste, n’effectue aucune suppression. */
export function preparerPurgeForum(messages, limiteUtc) {
  if (typeof limiteUtc !== "string" || !/^\d{4}-\d\d-\d\dT\d\d:\d\d:\d\d\.\d{3}Z$/.test(limiteUtc)) return { erreur: "HEURE_LIMITE_INVALIDE" };
  const limite = Date.parse(limiteUtc);
  if (!Number.isFinite(limite) || new Date(limite).toISOString() !== limiteUtc) return { erreur: "HEURE_LIMITE_INVALIDE" };
  const messagesCibles = new Set(), vocaux = new Set(), aExaminer = new Set();
  for (const m of messages) {
    if (!m || m.espace !== "forum" || typeof m.id !== "string" || !/^[a-zA-Z0-9_-]+$/.test(m.id)) continue;
    const cree = typeof m.creeLe === "string" ? Date.parse(m.creeLe) : NaN;
    if (!Number.isFinite(cree)) { aExaminer.add(m.id); continue; }
    if (cree >= limite) continue;
    if (m.vocal != null) {
      const k = m.vocal.cle;
      if (m.vocal.bucket !== "forum-audios" || typeof k !== "string" ||
         !k.startsWith(m.id + "/") || !/^[\w.\/-]+$/.test(k) || k.includes("..")) { aExaminer.add(m.id); continue; }
      vocaux.add(k);
    }
    messagesCibles.add(m.id);
  }
  return { simulation: true, messages: [...messagesCibles].sort(), vocaux: [...vocaux].sort(), aExaminer: [...aExaminer].sort() };
}
