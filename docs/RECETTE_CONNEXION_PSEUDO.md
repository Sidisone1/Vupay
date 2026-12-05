# Connexion par pseudo : pilote privé

Branche basée sur `codex/vupay-pilote`. Le nouvel écran est `/connexion/pilote` ; dans l’aperçu privé correctement configuré, les liens vers `/connexion` basculent vers ce formulaire. Ailleurs, la connexion historique reste inchangée. Le formulaire pilote n’envoie ni SMS, ni code d’authentification, ni e-mail. Le pilote n’ouvre pas d’inscriptions publiques.

## Conditions pour un essai réel

Utiliser uniquement un aperçu privé avec accès restreint et un nouveau projet Supabase de recette. Provisionner côté recette des comptes fictifs avec mot de passe et profils séparés. Configurer exclusivement sur cet aperçu les variables `NEXT_PUBLIC_SUPABASE_URL`, `NEXT_PUBLIC_SUPABASE_ANON_KEY`, `VUPAY_PILOT_SUPABASE_URL` (même URL de recette), `VUPAY_PILOT_AUTH_ENABLED=1` et `VUPAY_PILOT_LOGIN_ALIASES` (objet JSON privé qui rattache les pseudos aux identifiants e-mail des seuls comptes fictifs). Laissez production et les bases Vupay existantes inchangées.

Vérifier ensuite un compte valide, un mot de passe incorrect, un pseudo inconnu, la fermeture de session, la séparation des rôles et l’absence de SMS. Avant ouverture publique, remplacer l’index d’alias provisoire par une source serveur protégée, valider la limitation des tentatives devant le serveur, éviter les différences observables pour les comptes inconnus et approuver les parcours d’inscription, de récupération et de migration. Aucun retrait réel.

La [recette locale du pilote](RECETTE_PILOTE_LOCALE.md) permet de rejouer le parcours campagnes sans base distante. Elle ne remplace pas un essai de session Supabase dédié.
