# current_draft SQL

Ce dossier est un brouillon de consolidation SQL pour IC-Dico.

Il n'est pas encore une version finale ni une source de vérité validée. Il sert à préparer une organisation plus lisible des scripts sans modifier les fichiers existants dans `database/`.

## Ordre prévu

```text
00_schema.sql
10_procedures.sql
20_seed_base.sql
30_seed_experimental.sql
```

## Statut des fichiers

- `00_schema.sql` part de `database/sql.sql` et conserve `pattern_rule`.
- `10_procedures.sql` part de `database/procedures.sql`, avec retrait des clauses liées à un utilisateur défini, ajout de `DROP PROCEDURE IF EXISTS`, et version à 7 paramètres de `sp_upsert_lexical_form`.
- `20_seed_base.sql` contient seulement les données minimales de référence nécessaires au démarrage.
- `30_seed_experimental.sql` contient les données lexicales exploratoires.

## Prudence

Ce dossier ne change pas `docker-compose.yml`.

Il ne remplace pas automatiquement les scripts existants.

Avant tout usage comme base officielle, il faudra vérifier :

- la compatibilité avec MariaDB ;
- la signature effective des procédures ;
- la rejouabilité des seeds ;
- les cas lexicaux encore discutables.
