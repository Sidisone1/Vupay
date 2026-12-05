-- Un seul dossier fictif traverse le pilote : annonceur, modération, diffuseur, public et suivi.
-- Les paiements, retraits et ventes affiliées ne font pas partie de ce lot.
\set ON_ERROR_STOP on
\set annonceur '''22222222-2222-2222-2222-222222222222'''
\set autre '''33333333-3333-3333-3333-333333333333'''
\set moderateur '''44444444-4444-4444-4444-444444444444'''
\set finance '''55555555-5555-5555-5555-555555555555'''

reset role;
update tests.compteur set n = 0;
set role authenticated;
select set_config('request.jwt.claim.sub', :annonceur, false);
insert into campaigns (id, annonceur_id, titre, texte, prix, chemin_creatif, debut, fin)
values ('a1000000-0000-4000-8000-000000000001', 'aaaaaaaa-aaaa-aaaa-aaaa-aaaaaaaaaaaa',
        'Campagne pilote fictive', 'Exemple sans achat ni paiement', 15000,
        :annonceur || '/recette.jpg', current_date - 1, current_date + 7);
insert into campaign_destinations (campagne_id, type, url, libelle)
values ('a1000000-0000-4000-8000-000000000001', 'numero_whatsapp', 'https://wa.me/22370000002', 'Contact');
select set_config('vupay.pilote_slug',
  (select slug from campaigns where id = 'a1000000-0000-4000-8000-000000000001'), false);
select tests.ok((select statut = 'brouillon' from campaigns where id = 'a1000000-0000-4000-8000-000000000001'),
  'le dossier de recette commence en brouillon');
update campaigns set statut = 'en_moderation' where id = 'a1000000-0000-4000-8000-000000000001';
select tests.ok((select statut = 'en_moderation' from campaigns where id = 'a1000000-0000-4000-8000-000000000001'),
  'la campagne complète passe en modération');

set role anon;
select set_config('request.jwt.claim.sub', '', false);
select tests.ok(fiche_publique(current_setting('vupay.pilote_slug')) is null,
  'la fiche reste privée avant approbation');
set role authenticated;
select set_config('request.jwt.claim.sub', :autre, false);
select tests.refuse($$select accepter_campagne('a1000000-0000-4000-8000-000000000001', 'whatsapp')$$,
  'aucun lien de diffusion avant validation');
select set_config('request.jwt.claim.sub', :finance, false);
select tests.invisible($$update campaigns set statut = 'active' where id = 'a1000000-0000-4000-8000-000000000001'$$,
  'la Finance ne peut pas approuver la campagne');
select set_config('request.jwt.claim.sub', :moderateur, false);
select tests.ok(tests.lignes($$update campaigns set statut = 'active'
  where id = 'a1000000-0000-4000-8000-000000000001'$$) = 1,
  'seule la modération habilitée met le dossier en ligne');
select set_config('request.jwt.claim.sub', :autre, false);
select set_config('vupay.pilote_lien', accepter_campagne('a1000000-0000-4000-8000-000000000001', 'whatsapp'), false);
select tests.ok(accepter_campagne('a1000000-0000-4000-8000-000000000001', 'whatsapp') = current_setting('vupay.pilote_lien'),
  'un seul lien personnel pour le diffuseur et le réseau');

set role service_role;
select set_config('request.jwt.claim.sub', '', false);
select tests.ok(enregistrer_visite(current_setting('vupay.pilote_lien'), 'pilote-visiteur', 'pilote-emprunte', 'mobile', false)
  = current_setting('vupay.pilote_slug'), 'le lien ouvre la bonne fiche');
reset role;
select tests.ok((select count(*) from contact_actions where campagne_id = 'a1000000-0000-4000-8000-000000000001') = 0,
  'la visite seule ne crée pas une action');
update page_visits set visite_le = now() - interval '10 seconds'
where campagne_id = 'a1000000-0000-4000-8000-000000000001';
set role service_role;
select tests.ok((select statut = 'validee' from enregistrer_action(current_setting('vupay.pilote_lien'),
  'numero_whatsapp', 'pilote-visiteur', 'pilote-emprunte', false)),
  'le contact après lecture de la fiche est comptabilisé');
select tests.ok((select statut = 'refusee' from enregistrer_action(current_setting('vupay.pilote_lien'),
  'numero_whatsapp', 'pilote-visiteur', 'pilote-emprunte', false)),
  'une répétition ne valide pas une seconde action');
reset role;
select tests.ok((select count(*) from contact_actions
  where campagne_id = 'a1000000-0000-4000-8000-000000000001' and statut = 'validee') = 1,
  'le tableau ne doit compter qu’une action qualifiée');
set role authenticated;
select set_config('request.jwt.claim.sub', :moderateur, false);
update campaigns set statut = 'en_pause' where id = 'a1000000-0000-4000-8000-000000000001';
set role anon;
select set_config('request.jwt.claim.sub', '', false);
select tests.ok((fiche_publique(current_setting('vupay.pilote_slug')) ->> 'disponible')::boolean = false,
  'la mise en pause rend la fiche indisponible');
reset role;
select tests.ok((select count(*) from ledger_entries) = 0,
  'aucune opération d’argent sur ce pilote de recette');
