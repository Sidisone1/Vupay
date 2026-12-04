# Purge hebdomadaire du forum Vupay

Chaque samedi, préparer un nettoyage du lot de messages du forum accumulés avant le passage, texte et vocaux. Conserver les messages à la date limite ou après. Créneau retenu : samedi à 03 h, heure de Bamako. Les litiges, réclamations, pièces et écritures financières restent hors périmètre.

Support signale un message ; seul l’admin principal peut supprimer manuellement un message du forum. Le service planifié, limité au forum, est distinct des rôles humains.

La présente branche contient un planificateur en **simulation**, sans action de suppression. Les exemples ne sont pas une migration ni une configuration en production. Une future intégration utilisera [Supabase Cron](https://supabase.com/docs/guides/cron), des horodatages serveur, une fenêtre fixe, un verrou de traitement et des lots rejouables. Les vocaux sont retirés uniquement via [l’API Storage](https://supabase.com/docs/guides/storage/management/delete-objects), dans un espace de stockage réservé. Enregistrer les volumes et échecs, jamais le texte ni l’audio. Une purge de rattrapage garde la même limite mobile confirmée et n’élargit pas le périmètre.

Avant activation : forum et stockage isolés, contrôles serveur pour l’admin, recette en base de test, vérifier le déclenchement au créneau de Bamako, signalement de toute erreur. Aucun job activé par cette PR.
