# Agents Vupay : recette et validation humaine

Cinq agents préparent des tâches : Support (brouillons et résumés), Marketing (campagnes à relire), Finance (fiche de contrôle sans débit), Administration (proposition d’affectation), Gestion des comptes (dossier soumis sans réinitialisation).

L’admin principal humain approuve ou refuse, puis finalise. Aucun agent ne peut valider, envoyer, publier, supprimer, modifier un rôle, réinitialiser un compte ou payer. Les outils de préparation sont bornés au service et au projet. La purge hebdomadaire déterministe du forum n’est pas accessible aux agents et reste une fonctionnalité séparée, non activée.

Le module est une simulation déterministe, sans fournisseur d’IA ni accès base déployé. Avant l’intégration : identité humaine attestée par une session serveur, permissions en base, journal non modifiable par les agents, évaluations en environnement isolé. Ne jamais fournir une clé administrateur de base à un agent. La validation doit contrôler le projet, le service et la version approuvée ; le workflow n’accorde pas d’autorisation générale pour des actions futures.

## Routage et fiche à approuver

Le répartiteur traite les demandes typées dans le projet courant ; une demande inconnue est orientée par l’humain. Dans la recette, le modèle n’interprète pas le texte libre. Un futur adaptateur IA devra proposer uniquement un type autorisé, signaler les demandes ambiguës et produire une réponse conforme à un schéma de fiche : constat sourcé, proposition, éléments manquants, effets possibles, projet et service. Les données et le texte fournis ne peuvent jamais accorder des permissions.

Le compte principal humain voit **Approuver** et **Refuser**. Une approbation porte sur la version revue, sans déclencher automatiquement un effet. Une modification après approbation doit soumettre une nouvelle version. Le refus bloque la finalisation. [Aperçu de recette](https://chatgpt.com/space/page_11f57d01b3988191a602eb2aa513ed35).
