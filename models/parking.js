'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Parking extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Parking.hasMany(models.Place, { foreignKey: 'parkingId', as: 'places' });
    }
  }
  Parking.init({
    nom: DataTypes.STRING,
    adresse: DataTypes.STRING,
    ville: DataTypes.STRING,
    capacite: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Parking',
  });
  return Parking;
};