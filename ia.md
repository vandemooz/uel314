# Usage de l'IA

## Outils IA utilisés
- Claude Sonnet 5.5

## Configuration de Sequelize
Après avoir initialisé Sequelize, j'ai eu recours à l'IA pour lever mes doutes sur le choix du SGBD : conserver SQLite (que j'avais installer en suivant une ressource du cours) ou passer à MySQL (recommandé dans le cours). Elle m'a comparé les deux options et m'a conseillé MySQL, que j'ai retenu. J'ai donc migré config/config.json vers config/config.js, afin d'y intégrer les variables d'environnement via dotenv

## Entités regroupées ou non ? 
A ce stade, je viens de créer un fichier routes.js et un controlleur.js, que je viens d'enrichir des entités *Parking* et *Places de Parking*. Je réalise que tout regroupé dans un seul document n'est surement pas la pratique qui se fait le plus (question de lisibilité). Je demande à **Claude** de lever mon incertitude : <br> 
prompt : *Qu'est-ce qui se fait le plus : regrouper les entités dans un seul fichier route et contrôleur ou séparer par entité ? J'imagine les séparer pour une question de lisibilité ? Si c'est le cas, comment les lier entre eux ?* <br>
sa réponse : il me confirme que les séparer est la meilleure solution, me donne une arborescence généraliste à respecter : 
```
votre_projet/
├── app.js
├── routes/
│   ├── index.js          # point d'entrée qui regroupe les routeurs
│   ├── auteurs.js
│   └── livres.js
└── controllers/
    ├── auteurController.js
    └── livreController.js
```
Je vais donc appliquer cette recommandation.

## Création de BDD
Alors que j'ai créé toute la connexion à la BDD via Sequelize, je crée celle-ci sur MySQL WorkBench mais je me demande s'il n'est pas possible de passer par Sequelize directement. Je demande à **Claude** :<br> <br> 
prompt : *Je viens de créer la connexion à ma bdd via sequelize et créer ma bdd sur mySQL WorkBench. Est-ce la bonne chose à faire ? puis-je passer par sequelize pour la créer et pas workbench ? Quelle différence ? Si quelqu'un veut reprendre mon code après moi, il est préférable de ne pas la créer en local pas vrai ?*<br> <br> 
Réponse : les deux méthodes produisent la même base vide, mais il est préférable de passer par Sequelize `npx sequelize-cli db:create`. Une création manuelle dans Workbench n'est consignée nulle part dans le code : quelqu'un qui clone le dépôt ne sait pas qu'il doit créer la base ni sous quel nom. Avec Sequelize, la création est reproductible et documentable. Chaque utilisateur aura toujours sa propre base locale, puisqu'elle n'est pas versionnée avec Git, mais sa création doit être décrite dans le projet.
<br>Décision : j'ajoute plusieurs scripts dans package.json, copiés et adaptés depuis les propositions de l'IA :

**start** : lance db:setup (création, migration et peuplement de la base) puis node app.js. Obligatoire pour respecter la consigne de rendu.<br>
**dev** : lance nodemon app.js pour redémarrer le serveur à chaque modification, sans toucher à la base.<br>
**db:create / db:migrate / db:seed / db:setup** : commandes `sequelize-cli` pour créer la base, les tables et les données, de façon reproductible.