# Agent Support Vupay : suggestions en recette

Le runner est réservé à six exemples fictifs de Support et du Forum. Il prépare une synthèse interne à approuver avec identifiants de sources, sans envoyer de message ni lire la base. Il ne contient aucun outil permettant d’écrire de la donnée, d’appliquer une action ou de débiter un solde. Les IDs inventés sont rejetés.

Pour un essai avec un fournisseur autorisé, installer dans le dossier du runner `@openai/agents` et `zod` dans un environnement isolé ; utiliser une version revue. Définir côté serveur `VUPAY_SUPPORT_AI_RECETTE=1`, `VUPAY_SUPPORT_AI_MODEL` et une clé de projet approuvée. Lancer `node tools/support-pilote/agent-openai.mjs` hors production. Les secrets ne sont jamais destinés au front-end ni au dépôt. Les logs du SDK sont désactivés pour cette recette. Les tests emploient un faux fournisseur, sans facturation.

Étape suivante : sélectionner avec le propriétaire des exemples autorisés, limiter et anonymiser les données lisibles par projet et par canal, brancher la file d’approbation et évaluer la précision des suggestions. Les vocaux nécessitent un traitement distinct, non activé ; ne pas les lire ni conserver de copie après la purge du forum. Documentation : https://openai.github.io/openai-agents-js/guides/agents/ .
