const { Router } = require('express');
const controller = require('../controllers/controller');

const router = Router();

//CRUD parking
router.get('/parking', controller.getAll);
router.get('/parking/:id', controller.getOne);
router.post('/parking', controller.createOne); //même url que la première route mais pas même requête donc ok!
router.put('/parking/:id', controller.updateOne);
router.delete('/parking/:id', controller.deleteOne);

//CRUD place de parkings
router.get('/place', controller.getAll);
router.get('/place/:id', controller.getOne);
router.post('/place', controller.createOne);
router.put('/place/:id', controller.updateOne);
router.delete('/place/:id', controller.deleteOne);

//règle métier
router.get('/parking/:id/place', controller.getPlaceByParking);

module.exports = router;