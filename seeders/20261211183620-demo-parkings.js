'use strict';

/** @type {import('sequelize-cli').Migration} */
module.exports = {
  async up (queryInterface, Sequelize) {
    /**
     * Add seed commands here.
     *
     * Example:
     * await queryInterface.bulkInsert('People', [{
     *   name: 'John Doe',
     *   isBetaMember: false
     * }], {});
    */
    const now = new Date();
    await queryInterface.bulkInsert('Parkings', [
      {nom: "Parking 1", adresse: "3 Avenue de la République", ville: "Lyon", capacite: 500, createdAt: now, updatedAt: now },
      {nom: "Parking 2", adresse: "10bis rue Victor Hugo", ville: "Montpellier", capacite: 280, createdAt: now, updatedAt: now },
      {nom: "Parking 3", adresse: "57 Avenue des Champs-Elysée", ville: "Paris", capacite: 150, createdAt: now, updatedAt: now },
      {nom: "Parking 4", adresse: "188 Avenue de Jean Paul", ville: "Lille", capacite: 400, createdAt: now, updatedAt: now },
      {nom: "Parking 5", adresse: "1 Quai Saint-Antoine", ville: "Marseille", capacite: 320, createdAt: now, updatedAt: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Parkings', null, {});
  }
};
