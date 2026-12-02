# État du projet Vupay — 23 novembre 2026

Document de reprise : toute personne ou toute IA qui reprend le projet commence ici, puis lit `AGENTS.md`.

## Point de reprise — 2 décembre 2026

Branche de travail : `codex/attribution-affiliation-v3`.

- [Attribution V3](../apps/web/src/lib/attribution-affiliation.ts) : un code promo vérifié pour l'article prime sur le dernier clic rattaché à l'acheteur pendant la fenêtre de parrainage. Un auto-achat ne donne aucune attribution.
- La fenêtre expire à la fin du nombre de jours configuré. Si deux diffuseurs ont le même horodatage pour le dernier clic, l'achat reste sans attribution.
- [Tests d'attribution](../apps/web/src/lib/attribution-affiliation.test.ts) : priorité du code, article et fenêtre, auto-achat, clics simultanés et durée invalide.
- Vérification locale : 94 tests Vitest réussis, vérification TypeScript et compilation Next.js réussies.
- Prochaine étape : persister les parrainages par article côté serveur, puis brancher cette règle à la confirmation d'un achat. Le test de bout en bout attend ce branchement et une vente de test avec clic et code promo.
- Vercel : le dernier déploiement vérifié de `vupay-preview` provient de `Sidisone1/SS-DROPSHIP`. Pour un aperçu Vupay, il faut un déploiement issu de `Sidisone1/Vupay`, avec `apps/web` comme dossier de l'application.

## Le produit en une phrase

Vupay met en relation des **annonceurs** (entreprises d'Afrique de l'Ouest) et des **diffuseurs** (particuliers) qui partagent des publicités dans leurs statuts WhatsApp, Instagram ou Facebook. Le lien du diffuseur ouvre une **fiche produit Vupay** ; seules les **actions qualifiées** sur cette fiche (numéro WhatsApp, catalogue, message, achat) pourront être rémunérées. **Les vues et les simples visites ne sont jamais payées.**

> **Mise à jour du 30/11/2026** : le porteur du projet a validé un modèle d'affiliation (clic validé payé au tarif Vupay, commission sur les ventes fixée par l'annonceur, produits numériques PDF vendus sur Vupay, paiements via LigdiCash). Voir `docs/CAHIER_DES_CHARGES_V3_AFFILIATION.md` et `docs/DECISIONS.md`. Le paiement du clic est à réconcilier avec la règle « seules les actions qualifiées sont payées » avant de reprendre le développement.

## Où en sont les étapes (feuille de route : `docs/ROADMAP_V2.md`, issues GitHub #7 à #15)

| Étape | État | Détail |
| --- | --- | --- |
| 0. Reprise et cadrage | Fait | `docs/PRODUIT_V2_CLICS_QUALIFIES.md` |
| 1. Design | Maquettes faites, validation visuelle à terminer | `design/` |
| 2. Comptes et permissions | Construit et testé ; essai réel à faire | `docs/ETAPE_2_COMPTES.md` |
| 3. Publicités | Construit et testé ; essai réel à faire | `docs/ETAPE_3_PUBLICITES.md` |
| 4. Traçabilité | Construit et testé ; essai réel à faire | `docs/ETAPE_4_TRACABILITE.md` |
| 5. Finance | Bloqué : tarifs, marge, seuils et agrégateur de paiement **non décidés** | — |
| 6. Pilotage | À faire | — |
| 7. Pilote Bamako | À planifier | — |
| 8. Expansion | Plus tard | — |

## Infrastructure

| Élément | État |
| --- | --- |
| Code | GitHub `Sidisone1/Vupay` ; application Next.js 14 dans `apps/web` |
| Base | Supabase **vupay-v2** (Paris, `pwubrzwwbbmwagehdzfq`), migrations `0001` à `0006` appliquées, identiques au dépôt |
| Ancien projet Supabase « vupay » (Londres) | Version antérieure, vide, non utilisée ; à supprimer par le porteur du projet |
| SMS de connexion | Fonction `envoyer-sms` (Orange) déployée, inactive tant que le compte Orange Developer n'est pas branché (`docs/CONNEXION_SMS.md`) |
| Site en ligne (Vercel) | **Pas encore créé** : le connecteur n'a pas le droit ; à faire par le porteur (`docs/MISE_EN_SERVICE.md`) |

## Tests

- `cd apps/web && npm test` : règles côté application (Vitest), 78 tests.
- `PGHOST=… PGUSER=postgres supabase/tests/lancer.sh` : droits et règles en base sur un Postgres local, 198 vérifications (`10_comptes_permissions`, `20_administration`, `30_publicites`, `40_tracabilite`).
- `cd apps/web && npm run typecheck && npm run build`.

## Décisions importantes (et pourquoi)

1. **Pas de rémunération aux vues** : ni l'API officielle de WhatsApp ni aucun outil fiable ne mesure les vues des statuts (`docs/MESURE_VUES_WHATSAPP.md`). Contrainte en base : `campagne_sans_vues`.
2. **Les migrations n'effacent jamais rien** (aucun `drop`) : Supabase exige une confirmation manuelle pour tout effacement et le porteur du projet n'est pas technique. On modifie en place (`alter policy`, nouvelles colonnes). Conséquence : `profiles.role` (V1) existe encore, inutilisée et protégée.
3. **La base est l'arbitre** : toutes les règles de droits sont en RLS et en déclencheurs, testées par le rôle réel de chaque utilisateur. Le code de l'application reprend les mêmes règles pour guider l'interface (`apps/web/src/lib/permissions.ts`).
4. **Visites et actions enregistrées uniquement par le serveur** (clé service) : sinon n'importe qui pourrait fabriquer de faux visiteurs.
5. **Une personne ne compte qu'une fois par campagne et par bouton** : index unique `contact_actions_unique`.
6. **SMS par Orange** (tous opérateurs du pays) au Mali, en Côte d'Ivoire, au Sénégal, au Burkina Faso, en Guinée-Bissau et en Guinée ; agrégateur à choisir pour le Togo, le Bénin et le Niger.
7. **Montants en entiers FCFA**, tout mouvement d'argent par `ledger_entries` (étape 5).

## Ce qui attend le porteur du projet

1. Créer le site sur Vercel et y mettre les variables d'environnement (`docs/MISE_EN_SERVICE.md`).
2. Ouvrir le compte Orange Developer et brancher le SMS (`docs/CONNEXION_SMS.md`).
3. Se connecter une première fois, puis faire nommer le premier super admin.
4. Décider des tarifs par action, de la marge, des seuils et de l'agrégateur Mobile Money (débloque l'étape 5).
5. Valider les maquettes (étape 1) et dire s'il faut ajouter la Guinée (Conakry) aux pays.
6. Supprimer l'ancien projet Supabase « vupay ».

## Carte du code

| Dossier | Contenu |
| --- | --- |
| `apps/web/src/lib/` | Règles métier pures et testées (permissions, téléphones, pièces, destinations, campagnes, traçabilité, statistiques…) |
| `apps/web/src/app/` | Écrans : `connexion`, `bienvenue`, `diffuseur/`, `annonceur/`, `admin/`, fiche publique `p/[slug]`, liens `c/[code]` |
| `supabase/migrations/` | Schéma, règles d'accès, fonctions |
| `supabase/tests/` | Tests SQL et leur lanceur |
| `supabase/functions/` | Fonctions serveur (`envoyer-sms` active ; `retrait`, `verifier-preuve` : V1, non actives) |
| `docs/` | Cahier des charges, cadrage V2, étapes, mise en service, décisions |
| `design/` | Charte, icônes Bogolan, maquettes |
