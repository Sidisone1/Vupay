# Décisions à prendre — Vupay

Reprises du cahier des charges. À trancher avant ou pendant le lot 1.

| # | Décision | Options | État |
| --- | --- | --- | --- |
| 1 | Disponibilité du nom | Domaine (.africa, .com), comptes TikTok/Facebook, marque OAPI | À vérifier |
| 2 | Agrégateur de décaissement | FeexPay (contrat CI signé), pawaPay, CinetPay — critère : API de payout par pays | Ouvert |
| 3 | Tarifs par pays | Base : vue 2 F / 1 F, clic 20 F / 10 F | À tester |
| 4 | Frais de retrait | Pris en charge par Vupay ou répercutés | Ouvert |
| 5 | Pays de lancement | Mali seul, ou Mali + Côte d'Ivoire | Ouvert |
| 6 | Annonceurs pilotes | Trouver 3 à 5 annonceurs avant le développement | À faire |
| 7 | Structure juridique | Entreprise individuelle ou société (SARL/SAS) pour le multi-pays | Ouvert |
| 8 | Fournisseur OTP | MessageBird SMS dans Supabase Auth | Choisi, configuration à terminer |

## Décisions prises

| Date | Décision | Conséquence |
| --- | --- | --- |
| 17/11/2026 | Couleur de base **verte** et icônes 3D **Bogolan** (porteur de projet) | Remplacée le 20/11/2026 par la **charte V4 validée** (`design/charte/BOGOLAN_VERT_V4.md`) : vert profond `#006B3A`, vert vif `#14AA4D`, crème, ocre, brun. Le vert feuille `#2E6B34` proposé le 17/11 n'est plus utilisé |
| 22/11/2026 | Icônes Bogolan de Vupay régénérées aux couleurs V4 (32 icônes, dont Accueil) | `design/icones/bogolan/vupay/` ; à valider avant de remplacer les icônes de l'app (`apps/web/public/icones/`) |
| 30/11/2026 | **Agrégateur de paiement : LigdiCash** (porteur de projet) | Recharges, paiements intégrés et retraits ; remplace l'option ouverte n° 2 |
| 30/11/2026 | **Aucun paiement à la vue** ; paiement au **clic validé** (tarif fixé par Vupay) et **commission sur les ventes** (fixée par l'annonceur) | `docs/CAHIER_DES_CHARGES_V3_AFFILIATION.md` sections 3 et 5. À réconcilier avec la règle actuelle « seules les actions qualifiées sont payées » (`AGENTS.md`) avant tout développement |
| 30/11/2026 | Vupay ne prend **aucun pourcentage sur les ventes** : il gagne uniquement par sa marge sur le clic | Montant du clic et part du diffuseur à fixer |
| 30/11/2026 | **Durée de parrainage fixée par l'annonceur pour chaque article** (7 jours, 30 jours ou autre) | Dernier clic avant l'achat ; un seul diffuseur par vente |
| 30/11/2026 | **Produits numériques** vendus et payés sur Vupay, affiliation ouverte à tous : **PDF au lancement**, vidéo prévue mais désactivée | Section 4 du cahier des charges V3 |
| 30/11/2026 | Ventes hors application tracées par un **ticket de parrainage** unique (code + QR) | Réserve minimale de **3 commissions** par article, rechargée au fur et à mesure |

| 02/12/2026 | **Fournisseur SMS de connexion : MessageBird** | Remplace le choix Twilio. Configurer le fournisseur MessageBird natif dans Supabase Auth. Voir [Connexion par SMS](CONNEXION_SMS.md). |
