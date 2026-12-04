# Recette : enregistrer un retrait manuel payé

Le service paiement marque la demande payée **après** le transfert Mobile Money manuel. L’ID de transaction est obligatoire. Deux horodatages distincts sont conservés : heure réelle inscrite sur le reçu et heure de l’enregistrement par l’agent. L’avis contient l’ID de transaction et apparaît **uniquement** dans le compte Vupay du diffuseur. Aucun e-mail ni SMS n’est inclus.

## Version de démonstration

[Retrait et notification Vupay](https://chatgpt.com/space/page_5b11a4d559c48191bbd2fc972305312d), avec référence fictive `DEMO-MM-24`. Aucun service externe appelé. Ce lot contient un module de validation pur et ses tests ; il ne persiste pas de données ni ne débite un solde.

## Avant intégration réelle

Récupérer l’identité et le rôle depuis une session serveur vérifiée, jamais depuis un formulaire. Enregistrer atomiquement la transition de statut et la notification destinataire. Ajouter unicité et idempotence au stockage, contrôle des accès à la notification et journal d’audit. Vérifier que les identifiants légitimes des opérateurs de test correspondent aux règles de format. Tester l’intégration avec deux comptes séparés et un retrait de démonstration ; aucun débit ni transfert réel. Le débit reste une étape antérieure, à l’approbation.
