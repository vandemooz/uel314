# uel314
Projet de l'UE 314 - création d'une application complète
##
Pour lancer le projet, lancer :

## Lancer le projet

### Prérequis
- Node.js et npm
- MySQL en cours d'exécution

### Installation

1. Cloner le dépôt `git clone https://github.com/vandemooz/uel314.git`
2. Copier le fichier d'environnement et renseigner vos identifiants MySQL : cf `.env.example`
3. Installer les dépendances `npm install`
4. Lancer le projet : `npm start`

`npm start` exécute automatiquement dans l'ordre :
```
db:create : création de la base de données
db:migrate : application des migrations
db:seed : insertion des données de test
node app.js : lancement du serveur
```
Le serveur écoute ensuite sur le port 3000 : http://localhost:3000.

### Pour mettre à jour la base de données
Pour modifier une migration ou un seeder, il faut relancer `npm run db:setup`.
Pour une modification de structure uniquement, lancer `npm run db:migrate`.

## Ressource utilisées pour le projet
- **What is Node.js?** : https://www.youtube.com/watch?v=P-fDVxjSXEw
- **Express Course** : https://www.youtube.com/watch?v=CnH3kAXSrmU
- **Ressource de cours - How to create a REST API with Node.js and Express** : https://blog.postman.com/how-to-create-a-rest-api-with-node-js-and-express/
- **Construire une API REST avec Node.js et Express** : https://welovedevs.com/articles/node-js-api/ (spécialement leur partie sur la création des routes qui s'appuie sur le même sujet que moi : parking et places de parking)
- **Playlist NodeJS - @HoussamCode** : https://youtube.com/playlist?list=PL_fWONAepR_Bk2SyRkb_WtDxFarD51mr1&si=P8fKj0gdZ3-34a5G (pour la création des routes et du controlleur)
- **How to perform CRUD operations using Sequelize in Node.js** : https://medium.com/@vijaykumard2000/how-to-perform-crud-operations-using-sequelize-in-node-js-cc3d0f46ec47 
- **Tests complets d'API avec Jest et Supertest** : https://pensebetes.sidali.dev/nodejs/tests-api-complets