> Copie du document « Vupay — Cahier des charges » (Claude Docs, 30/11/2026). La version de référence reste le document en ligne :
> https://claude.ai/artifact/H7y5hHgmDdfSYggPx4wJCm
>
> Remplace, pour la rémunération et l'affiliation, le cahier des charges du 17/11/2026 (`docs/CAHIER_DES_CHARGES.md`).

# Vupay — Cahier des charges

Nov 30, 2026 · @SAM

## 1. Présentation du projet

Vupay met en relation des annonceurs, qui financent des campagnes, et des diffuseurs, qui publient ces publicités dans leurs contenus éphémères. Les diffuseurs peuvent être rémunérés pour une action vérifiée sur la fiche et pour une vente attribuée.

- **Canaux de diffusion** : statut WhatsApp, stories Instagram, Facebook, TikTok, Snapchat et autres réseaux à stories. Les publications permanentes de page ou de profil ne sont pas concernées.
- **Marché** : plusieurs pays de l'UEMOA, retraits par Mobile Money.
- **Inspiration** : le modèle WhatsPay, adapté pour supprimer la vue déclarée, invérifiable.
- **Produits** : produits numériques vendus et payés sur Vupay (PDF au lancement, vidéo prévue mais désactivée), et produits physiques vendus hors application.

## 2. Acteurs et rôles

| Acteur | Rôle | Actions principales |
| --- | --- | --- |
| Annonceur | Finance et crée les campagnes | Recharge son budget, crée une campagne, fixe la commission sur les ventes et la durée de parrainage de chaque article, suit les résultats, confirme les ventes hors ligne |
| Diffuseur | Publie les pubs dans ses statuts et stories | Choisit des campagnes, récupère son lien et son code uniques, publie, suit ses gains, retire par Mobile Money |
| Administrateur Vupay | Contrôle et arbitre | Valide les campagnes, surveille la fraude, bloque ou libère les gains, gère les litiges |

## 3. Modèle de rémunération

Le diffuseur est rémunéré selon le principe du parrainage : chaque visiteur venu par son lien est enregistré à son nom, et chaque achat de ce visiteur lui rapporte une **commission**. Le diffuseur reçoit aussi un petit **paiement par action vérifiée sur la fiche, au tarif fixé par Vupay. La commission sur chaque vente est fixée par l'annonceur**. Les vues ne sont pas payées : aucune plateforme ne permet de les vérifier sur un statut WhatsApp. Vupay ne prend aucun pourcentage sur les ventes : il gagne uniquement sur les campagnes, par sa marge sur l’action vérifiée.

| Élément | Qui le fixe | Quand il est décompté |
| --- | --- | --- |
| Prix par action | Vupay | À chaque action vérifiée par les règles de la section 5 |
| Commission par achat | L'annonceur, en montant fixe ou en pourcentage | À chaque achat attribué selon la section 5 |
| Marge Vupay | Vupay | Incluse dans le prix de l’action payé par l'annonceur. Aucun pourcentage sur les ventes |

Chaque campagne combine les deux : l’action vérifiée au tarif fixé par Vupay et la commission sur les ventes fixée par l'annonceur. Elle s'arrête automatiquement quand le budget de l'annonceur est épuisé.

## 4. Produits numériques et affiliation

Les produits numériques sont vendus et payés sur Vupay, et tout utilisateur inscrit peut les promouvoir comme affilié. Le PDF est actif au lancement ; la vidéo est prévue mais désactivée.

| Type de produit | Exemples | État |
| --- | --- | --- |
| PDF | Formation, ebook, guide, modèle | Actif au lancement |
| Vidéo | Formation en vidéo | Prévue, désactivée |

**Mise en vente par l'annonceur**

1. Il téléverse le PDF et ajoute le titre, la description, la couverture et le prix.
2. Il fixe la commission de l'affilié en pourcentage et la durée de parrainage.
3. Il choisit un programme public (visible de tous dans le catalogue) ou sur invitation.
4. Il ajoute un kit de promotion : visuels verticaux et textes prêts pour WhatsApp et les stories.
5. Vupay vérifie le produit (contenu autorisé, droits d'auteur), puis le publie.

**Achat et livraison**

1. Le client clique sur le lien d'un affilié et arrive sur la page de vente Vupay.
2. Il paie en Mobile Money via LigdiCash.
3. La commission de l'affilié est prélevée automatiquement, le reste est versé à l'annonceur. Vupay ne prend aucun pourcentage.
4. Le client accède immédiatement au PDF dans son espace « Mes achats » et reçoit son lien de téléchargement.

**Protection des PDF**

- Filigrane nominatif : le nom et le numéro de l'acheteur sont inscrits sur chaque page, ce qui décourage le partage.
- Lien de téléchargement personnel, qui expire et n'est utilisable qu'un nombre limité de fois.
- Lecture possible directement dans l'application.

**Catalogue d'affiliation**

- Liste des produits à promouvoir, avec le prix, la commission en francs et le taux de conversion.
- Bouton « Obtenir mon lien » : lien d'affiliation et kit de promotion en un clic.
- Statistiques par lien : clics, ventes, gains.

**Fonctionnalités retenues des plateformes de référence**

| Fonctionnalité | Vue chez | Phase |
| --- | --- | --- |
| Codes promo et réductions | Chariow | Lancement |
| Kit de promotion fourni par l'annonceur | PartnerStack | Lancement |
| Programme public ou sur invitation | PartnerStack | Lancement |
| Commission en pourcentage fixée par l'annonceur, statistiques par lien | Chariow, PartnerStack | Lancement |
| Niveaux d'affiliés avec commission bonus pour les meilleurs | PartnerStack | Plus tard |
| Commissions différentes par groupe d'affiliés | PartnerStack | Plus tard |
| Packs de plusieurs produits | Chariow | Plus tard |
| Relance des paniers abandonnés par WhatsApp | Chariow | Plus tard |
| Visuel de performance partageable (ventes, gains) | Chariow | Plus tard |
| Rédaction des descriptions par IA | Chariow | Plus tard |
| Webhooks et API pour les annonceurs | Chariow | Plus tard |
| Lien de vente unique et sécurisé par produit | Maketou | Lancement |
| Offre complémentaire proposée après l'achat | Maketou | Plus tard |
| Pixels Facebook, Google et TikTok pour les annonceurs | Maketou | Plus tard |
| Badges par paliers de ventes, de Bronze à Diamant | Maketou | Plus tard |
| Export des ventes et des statistiques | Maketou | Plus tard |
| Catalogue de produits prêts à revendre (droits de revente) | Maketou | Plus tard |

## 5. Mécanisme de parrainage : du clic à la commission

Vupay fonctionne comme un programme d'affiliation : le clic sur le lien enregistre le visiteur au nom du diffuseur, et si ce visiteur achète, le diffuseur touche une petite commission sur la vente.

1. **Lien de parrainage** : chaque diffuseur reçoit un lien unique par campagne, par exemple `vupay.link/c12-d845` (campagne 12, diffuseur 845), et un code promo à son nom.
2. **Clic** : le visiteur clique dans le statut ou la story. Le serveur Vupay enregistre l'identifiant du diffuseur, la date et l'heure, l'appareil, une empreinte de l’adresse IP et le pays, puis redirige vers la page produit.
3. **Marquage du visiteur** : Vupay dépose sur l'appareil un identifiant de parrainage qui rattache ce visiteur au diffuseur pendant la fenêtre de parrainage.
4. **Rattachement du filleul** : si le visiteur crée un compte ou paie avec son numéro Mobile Money, il devient le filleul du diffuseur. Ce lien est enregistré côté serveur et ne dépend plus de l'appareil.
5. **Achat** : si le visiteur achète un article pendant la durée de parrainage de cet article, la vente est attribuée au diffuseur et sa commission passe « en attente ».
6. **Validation** : sans annulation ni remboursement pendant la rétention, la commission devient « disponible » et retirable.

**Règles d'attribution**

| Règle | Valeur proposée |
| --- | --- |
| Durée de la fenêtre de parrainage après un clic | Fixée par l'annonceur pour chaque article : par exemple 7 jours, 30 jours ou une autre durée |
| Plusieurs diffuseurs cliqués par le même visiteur | Le dernier clic avant l'achat l'emporte |
| Code promo saisi à l'achat | Il l'emporte sur le lien |
| Nombre de diffuseurs par vente | Un seul |
| Achat fait par le diffuseur lui-même | Aucune commission |
| Vente annulée ou remboursée pendant la rétention | Commission annulée |

**Comment l'achat est constaté**

Les produits numériques sont toujours payés sur Vupay via LigdiCash : la vente est prouvée. Les produits physiques passent par le ticket, le code ou l'API de l'annonceur.

| Méthode | Fonctionnement | Fiabilité | Usage |
| --- | --- | --- | --- |
| Paiement intégré (LigdiCash) | Le lien mène à une page produit Vupay. Le client paie en Mobile Money. La commission du diffuseur est prélevée automatiquement, le reste va à l'annonceur. | Très forte | Par défaut |
| Code promo du diffuseur | Le client donne le code à l'annonceur, qui le saisit dans son tableau de bord pour valider la vente. | Moyenne | Ventes en boutique ou à la livraison |
| Bouton « Commander sur WhatsApp » | Message prérempli contenant le code du diffuseur. L'annonceur confirme la vente dans son tableau de bord. | Faible, déclarative | Annonceurs qui vendent par discussion |
| Site de l'annonceur (API Vupay) | Le lien redirige vers le site de l'annonceur avec l'identifiant du diffuseur (?ref=d845). Le site le conserve et, à chaque commande, envoie à Vupay la référence, l'article et le montant. | Forte, si l'intégration est bien faite | Annonceurs qui ont leur propre boutique en ligne |

**Action vérifiée (tarif fixé par Vupay)**

Une action vérifiée sur la fiche, par exemple toucher le bouton WhatsApp, peut être payée au diffuseur en plus de la commission sur les ventes. Le clic sur le lien partagé sert à l’attribution. Les critères ci-dessous s’appliquent aux actions rémunérables :

- Une seule action payée par appareil, par campagne et par 24 heures.
- Action venant d'un pays hors de la zone ciblée : enregistré, non payé.
- Robots, navigateurs automatisés et actions en rafale : rejetés.
- Action venant de l'appareil du diffuseur : rejeté.
- Plafond d’actions payées par diffuseur et par jour, fixé par Vupay.

Vupay sait qu'un appareil a cliqué, pas qui est la personne. L'identité n'est connue que si le visiteur la donne en créant un compte ou en payant.

**Limites du cookie de parrainage**

Le cookie est perdu si le client change de téléphone ou de navigateur, vide ses données, ou ouvre le lien dans le navigateur intégré d'Instagram, Facebook ou TikTok puis achète plus tard dans un autre navigateur. La parade est le rattachement par numéro : Vupay demande le numéro du client le plus tôt possible et le lie au diffuseur côté serveur.

**Ventes hors application : le ticket de parrainage**

Quand le client n'achète pas sur Vupay, c'est le ticket de parrainage qui dit à l'annonceur de quel diffuseur il vient. Chaque clic peut produire un ticket unique, que le client présente au moment d'acheter.

1. **Clic** : le client clique sur le lien du diffuseur et arrive sur la fiche article Vupay.
2. **Ticket** : la fiche propose « Obtenir mon ticket », avec le prix, la réduction éventuelle et la date limite. Le client donne son numéro, et Vupay crée un ticket unique, par exemple `VP-7K3Q`, avec un QR code.
3. **Enregistrement** : Vupay relie ce ticket au clic, au diffuseur, à l'article et à la durée de parrainage fixée par l'annonceur.
4. **Envoi** : le ticket s'affiche à l'écran et peut être envoyé au client par WhatsApp ou SMS.
5. **Achat** : le client montre le ticket en boutique, à la livraison, ou l'envoie par WhatsApp. Le bouton « Commander sur WhatsApp » insère le ticket dans le message prérempli.
6. **Validation** : l'annonceur scanne le QR code ou saisit le code dans son application Vupay, puis indique le montant de la vente. Vupay lui affiche l'article et le diffuseur (son pseudo), et crée la commission en attente.

**Règles du ticket**

| Règle | Valeur |
| --- | --- |
| Validité | La durée de parrainage de l'article, fixée par l'annonceur |
| Usage | Une seule vente par ticket |
| Ticket expiré ou déjà utilisé | Refusé à la validation |
| Article | Le ticket est lié à l'article cliqué ; l'annonceur peut l'étendre à toute sa boutique |
| Avantage client | Réduction facultative fixée par l'annonceur, accordée seulement sur présentation du ticket |

**Contrôle des ventes non déclarées**

- **Intérêt du client** : la réduction pousse le client à montrer son ticket, donc la vente est plus difficile à cacher.
- **Confirmation par le client** : après la date limite, Vupay peut demander au client s'il a acheté. Un « oui » sans validation de l'annonceur ouvre une alerte.
- **Suivi par annonceur** : Vupay compare les tickets créés et les ventes validées. Un taux anormalement bas baisse la note de confiance de l'annonceur et peut suspendre ses campagnes.

## 6. Responsabilités et visibilité des données

Le système constate les achats tout seul quand c'est possible. L'annonceur déclare seulement les ventes faites hors de Vupay. Le diffuseur et le client ne déclarent jamais rien.

**Qui signale l'achat à Vupay**

| Cas d'achat | Qui le signale | Comment |
| --- | --- | --- |
| Paiement sur Vupay | LigdiCash, automatiquement | Confirmation de paiement envoyée au serveur Vupay |
| Achat sur le site de l'annonceur | Le site de l'annonceur, automatiquement | Appel de l'API Vupay à chaque commande |
| Boutique ou WhatsApp | L'annonceur, manuellement | Saisie du code du diffuseur et validation de la vente dans son tableau de bord |
| Annulation ou remboursement | LigdiCash ou l'annonceur | La commission passe en « annulée » |

**Qui voit quoi**

| Information | Diffuseur | Annonceur | Client | Administrateur |
| --- | --- | --- | --- | --- |
| Clics (nombre, date, pays) | Les siens | Par diffuseur | Non | Tout |
| Ventes attribuées et montants | Les siennes | Toutes ses ventes | Non | Tout |
| Article acheté | Nom du produit | Oui | Oui | Oui |
| Identité et numéro de l'acheteur | Non | Oui, pour livrer | Oui, les siens | Oui |
| Identité du diffuseur | Oui, la sienne | Pseudo et performances seulement | Non | Oui |
| Commissions et gains | Les siens, en attente et disponibles | Ce qu'il doit | Non | Tout |
| Actions rejetées | Motif simple | Motif simple | Non | Détail complet |
| Alertes de fraude | Non | Non | Non | Oui |

- **Le diffuseur ne voit pas qui a acheté** : ses contacts n'ont pas à savoir qu'il voit leurs achats, et cela évite les pressions.
- **L'annonceur voit l'acheteur** pour livrer, mais pas le numéro du diffuseur, pour éviter qu'il contourne Vupay.
- **L'administrateur voit tout** pour arbitrer les litiges et détecter la fraude.

## 7. Anti-fraude

Chaque fraude connue a sa parade, et aucun gain ne devient retirable avant la fin d'une période de rétention.

| Fraude | Parade |
| --- | --- |
| Le diffuseur clique sur son propre lien | Rejet de l'appareil du diffuseur, dédoublonnage par appareil et adresse IP |
| Clics de proches ou de groupes d'entraide | Plafond journalier, détection d'adresses IP et d'appareils récurrents entre diffuseurs |
| Robots et clics automatisés | Filtre des navigateurs automatisés, des clics en rafale et des visites sans temps passé sur la page |
| Beaucoup de clics, aucun achat | Alerte sur le ratio clics/achats, revue manuelle, gel des gains |
| Auto-achat puis remboursement | Commission bloquée jusqu'à la fin de la période de rétention |
| L'annonceur sous-déclare ses ventes | Paiement intégré par défaut, comparaison des ventes déclarées avec les clics, note de confiance de l'annonceur |
| Comptes multiples d'un même diffuseur | Un compte par numéro Mobile Money vérifié, contrôle des appareils partagés |

**Période de rétention** : les gains passent de « en attente » à « disponibles » après 5 à 7 jours pour les actions rémunérables, et après le délai de remboursement de l'annonceur pour les achats. Un administrateur peut geler un gain suspect pendant l'enquête.

## 8. Paiements et portefeuilles

L'annonceur paie avant de diffuser, et le diffuseur retire seulement des gains disponibles : Vupay ne doit jamais payer un diffuseur avec de l'argent pas encore encaissé.

- **Agrégateur** : LigdiCash, pour les recharges, les paiements intégrés et les retraits.
- **Portefeuille annonceur** : rechargement préalable en Mobile Money. Le budget d'une campagne est réservé au lancement, puis débité à chaque action ou achat validé.
- **Portefeuille diffuseur** : deux soldes, « en attente » et « disponible » (section 7).
- **Retraits** : vers le numéro Mobile Money vérifié du diffuseur, dans les pays UEMOA couverts, avec un montant minimum de retrait.
- **Historique** : chaque mouvement est tracé et consultable par l'annonceur et le diffuseur concernés.

**Budget des actions vérifiées**

- Prépayé, débité à chaque action vérifiée.
- À zéro, la campagne se met en pause : les liens restent actifs, mais les nouvelles actions ne sont plus payées, et les diffuseurs sont prévenus.
- Une recharge relance la campagne.

**Réserve des commissions**

- **Paiement intégré** : aucune réserve. La commission est prélevée directement sur le paiement du client.
- **Ventes hors application** : l'annonceur garde une réserve minimale de 3 commissions par article. Exemple : 10 % sur un article à 100 000 F, soit 10 000 F par vente, donc 30 000 F de réserve.
- Chaque vente validée est payée depuis la réserve. L'annonceur la recomplète au fur et à mesure pour revenir à 3 commissions.
- Sous 3 commissions, l'annonceur reçoit une alerte. Sous 1 commission, Vupay arrête de créer des tickets pour cet article.
- L'article sort de la campagne quand le stock déclaré est épuisé.
- Les tickets déjà distribués restent valables. Si une vente dépasse la réserve, le solde de l'annonceur devient négatif : il ne peut plus lancer de campagne avant de recharger, et le diffuseur est payé dès la recharge.
- En fin de campagne, le reste du budget et de la réserve est rendu à l'annonceur ou reporté sur sa prochaine campagne.

## 9. Charte visuelle et maquettes

La référence est la maquette Canva « VUPAY — Projet complet UI UX Bogolan — 48 écrans ». Les nouveaux écrans doivent être synchronisés avec elle.

- Icônes inspirées du bogolan.
- Couleurs des opérateurs Mobile Money et des statuts : à ne pas modifier.
- Écrans à ajouter pour ce modèle : liens et codes du diffuseur, tableau des actions validées et rejetées, gains en attente et disponibles, page produit avec paiement intégré, validation des ventes par code côté annonceur, alertes de fraude côté administrateur, catalogue d'affiliation, mise en vente d'un PDF, espace « Mes achats ».

## 10. Points à valider

- [ ] Prix de l’action payé par l'annonceur et part reversée au diffuseur (la différence est la marge Vupay).
- [ ] Durée de rétention des gains (5 ou 7 jours) et montant minimum de retrait.
- [ ] Durées de parrainage minimale et maximale que l'annonceur peut choisir, et durée du rattachement d'un filleul.
- [ ] Pays UEMOA ouverts au lancement.
- [ ] Conditions et frais LigdiCash pour les paiements intégrés et les retraits.
- [ ] Mise à jour des conditions générales Vupay si elles mentionnent un paiement à la vue.
- [ ] Règles de protection des données personnelles applicables dans chaque pays (adresses IP, numéros).
- [ ] Mention de transparence affichée au client, par exemple « lien partagé par un diffuseur Vupay ».
- [ ] Format de l'API de déclaration des ventes pour les sites des annonceurs.
- [ ] Canal d'envoi du ticket (WhatsApp officiel ou SMS) et son coût par message.
- [ ] Seuil d'alerte entre tickets créés et ventes validées par annonceur.
- [ ] Qui paie les frais LigdiCash sur une vente de produit numérique (proposé : déduits de la part de l'annonceur).
- [ ] Taille maximale d'un PDF et règles de remboursement des produits numériques.
- [ ] Date d'activation de la vidéo.
