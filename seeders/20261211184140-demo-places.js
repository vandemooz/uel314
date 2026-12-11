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
    await queryInterface.bulkInsert('Places', [
      { numero: 'A01', etage: 0, type: 'standard', parkingId: 1, createdAt: now, updatedAt: now },
      { numero: 'A02', etage: 0, type: 'handicapé', parkingId: 1, createdAt: now, updatedAt: now },
      { numero: 'B01', etage: 1, type: 'standard', parkingId: 2, createdAt: now, updatedAt: now },
      { numero: 'B02', etage: 1, type: 'électrique', parkingId: 2, createdAt: now, updatedAt: now },
      { numero: 'C01', etage: -1, type: 'standard', parkingId: 3, createdAt: now, updatedAt: now },
      { numero: 'C02', etage: -1, type: 'handicapé', parkingId: 3, createdAt: now, updatedAt: now },
      { numero: 'D01', etage: 0, type: 'standard', parkingId: 4, createdAt: now, updatedAt: now },
      { numero: 'D02', etage: 2, type: 'électrique', parkingId: 4, createdAt: now, updatedAt: now },
      { numero: 'E01', etage: 0, type: 'standard', parkingId: 5, createdAt: now, updatedAt: now },
      { numero: 'E02', etage: 1, type: 'standard', parkingId: 5, createdAt: now, updatedAt: now }
    ], {});
  },

  async down (queryInterface, Sequelize) {
    /**
     * Add commands to revert seed here.
     *
     * Example:
     * await queryInterface.bulkDelete('People', null, {});
     */
    await queryInterface.bulkDelete('Places', null, {});
  }
};
