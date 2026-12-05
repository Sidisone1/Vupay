# Recette locale du pilote fermé Vupay

La recette rejoue les six migrations et le parcours campagne dans un PostgreSQL en mémoire. Il n'utilise ni l'URL d'une base existante, ni la clé Supabase, ni de compte réel. Les montants et noms des exemples ne sont que des données de test.

```sh
cd supabase/tests
npm ci
npm test
```

Le dossier fictif suit les étapes suivantes : campagne créée en brouillon par l'annonceur, soumission, accès public fermé avant la validation, publication par un modérateur, lien personnel du diffuseur, ouverture de la fiche, action qualifiée unique et mise en pause. La Finance ne peut pas remplacer la modération. Une visite ne crée pas d'action, le clic répété ne valide pas une seconde action et aucune écriture financière n'est créée. Le scénario automatisé est dans `supabase/tests/50_pilote_campagne.sql`.

L'écran de connexion par pseudo est réservé à l'aperçu privé configuré. Dans cet aperçu, le lien « Connexion » et les redirections après expiration reviennent vers le pseudo, pas vers le formulaire SMS. Un retour vers un espace est transmis à la page d'accueil connectée, sans accorder de droit supplémentaire. En dehors de cet aperçu, le pilote reste désactivé et le parcours de connexion existant n'est pas changé.

**Avant d'inviter des testeurs :** utiliser un projet Supabase dédié, désactiver les envois SMS et la création publique sur cet environnement, provisionner les comptes fictifs et vérifier la connexion, la déconnexion, la séparation des rôles et la limitation des tentatives en situation réelle. Voir le [guide de la connexion](RECETTE_CONNEXION_PSEUDO.md). Une vente attribuée, l'annulation d'une vente et toute opération financière ne sont pas validées par ce lot.
