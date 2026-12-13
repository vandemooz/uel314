const { Place } = require('../models');

const createOne = async (req, res) => {
 try {
    const place = await Place.create(req.body);
    res.status(201).json(place);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getAll = async (req, res) => {
  try {
    const place = await Place.findAll();
    res.status(200).json(place);
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const getOne = async (req, res) => {
  try {
    const place = await Place.findByPk(req.params.id);
    if (place) {
      res.status(200).json(place);
    } else {
      res.status(404).json({ error: 'place not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const updateOne= async (req, res) => {
  try {
    const [updated] = await Place.update(req.body, {
      where: { id: req.params.id }
    });
    if (updated) {
      const updatedPlace = await Place.findByPk(req.params.id);
      res.status(200).json(updatedPlace);
    } else {
      res.status(404).json({ error: 'Place not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

const deleteOne = async (req, res) => {
  try {
    const deleted = await Place.destroy({
      where: { id: req.params.id }
    });
    if (deleted) {
      res.status(204).json();
    } else {
      res.status(404).json({ error: 'Place not found' });
    }
  } catch (err) {
    res.status(500).json({ error: err.message });
  }
};

module.exports =  {getAll, getOne, createOne, updateOne, deleteOne}