require('dotenv').config();
const { Sequelize } = require('sequelize');

const sequelize = new Sequelize (
    process.env.DB_NAME, 
    process.env.DB_USER, 
    process.env.DB_PASSWORD, 
    {
        host: process.env.DB_HOST, 
        port: process.env.DB_PORT,
        dialect: 'mysql', // obligatoire, même si déjà signaler dans config.js
        // logging: false, pour la phase de test, cette ligne est optionnelle. Quand le loggin est activé (il l'est par défaut), à chaque opération, Sequelize affiche dans la console la requête générée
    });

module.exports = sequelize;