const { Router } = require('express');
const placeController = require('../controllers/placeController');

const router = Router();

//CRUD place de parkings
router.get('/', placeController.getAll);
router.get('/:id', placeController.getOne);
router.post('/', placeController.createOne);
router.put('/:id', placeController.updateOne);
router.delete('/:id', placeController.deleteOne);

module.exports = router;