# Pense-bête

## 1. Va dans le dossier du projet

Là où tu as ton docker-compose.yml :

cd chemin/vers/ton/projet/ic-dico


## 2. Relance les containers
docker compose up -d


## 3. Vérifie que ça tourne
docker ps

Tu devrais voir au moins :

ic_dico_mariadb
ic_dico_phpmyadmin


## 4. Ouvre phpMyAdmin

Dans le navigateur :

http://localhost:8080

Identifiants :

user: ic_user
password: ic_pass
database: ic_dico


## 5. Accès console MariaDB si besoin
docker exec -it ic_dico_mariadb mariadb -u ic_user -p ic_dico

Mot de passe :

ic_pass


## 6. Si tu veux juste voir où on en est

Dans phpMyAdmin ou console :

SHOW TABLES;

SELECT COUNT(*) FROM lexical_entry;
SELECT COUNT(*) FROM lexical_form;
SELECT COUNT(*) FROM form_relation;

CALL sp_get_all_relations('information');
CALL sp_get_all_relations('phenomene');
CALL sp_get_all_relations('librairie');


Le bon réflexe maintenant : ne rien modifier tout de suite. On relance, on vérifie que la base est là, puis on refait un mini état des lieux.




docker compose down -v