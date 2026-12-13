const { Router } = require('express');
const parkingController = require('../controllers/parkingController');

const router = Router();

//CRUD parking
router.get('/', parkingController.getAll);
router.get('/:id', parkingController.getOne);
router.post('/', parkingController.createOne); //même url que la première route mais pas même requête donc ok!
router.put('/:id', parkingController.updateOne);
router.delete('/:id', parkingController.deleteOne);

//règle métier
router.get('/parking/:id/place', parkingController.getPlaceByParking);

module.exports = router;