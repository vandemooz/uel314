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