'use strict';
const {
  Model
} = require('sequelize');
module.exports = (sequelize, DataTypes) => {
  class Place extends Model {
    /**
     * Helper method for defining associations.
     * This method is not a part of Sequelize lifecycle.
     * The `models/index` file will call this method automatically.
     */
    static associate(models) {
      // define association here
      Place.belongsTo(models.Parking, { foreignKey: 'parkingId', as: 'parking' });
    }
  }
  Place.init({
    numero: DataTypes.STRING,
    etage: DataTypes.INTEGER,
    type: DataTypes.STRING,
    parkingId: DataTypes.INTEGER
  }, {
    sequelize,
    modelName: 'Place',
  });
  return Place;
};