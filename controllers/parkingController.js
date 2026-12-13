const { Parking, Place } = require('../models');

const createOne = async (req, res) => {
 try {
    const parking = await Parking.create(req.body);
    res.status(201).json(parking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const parking = await Parking.findAll();
    res.status(200).json(parking);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const parking = await Parking.findByPk(req.params.id);
    if (parking) {
      res.status(200).json(parking);
    } else {
      res.status(404).json({ error: 'parking not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateOne= async (req, res) => {
  try {
    const [updated] = await Parking.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedParking = await Parking.findByPk(req.params.id);
      res.status(200).json(updatedParking);
    } else {
      res.status(404).json({ error: 'Parking not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteOne = async (req, res) => {
  try {
    const deleted = await Parking.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.status(204).json();
    } else {
      res.status(404).json({ error: 'Parking not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getPlaceByParking = async (req, res) => {
  try {
    const places = await Place.findAll({
      where: { parkingId: req.params.id }
    });
    res.status(200).json(places);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports =  {getAll, getOne, createOne, updateOne, deleteOne, getPlaceByParking}