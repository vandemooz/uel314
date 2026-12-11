const { Router } = require('express');
const controller = require('../controllers/controller');

const router = Router();

//CRUD parking
router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', controller.createOne); //même url que la première route mais pas même requête donc ok!
router.put('/:id', controller.updateOne);
router.delete('/:id', controller.deleteOne);

//règle métier
router.get('/parking/:id/place', controller.getPlaceByParking);

module.exports = router;