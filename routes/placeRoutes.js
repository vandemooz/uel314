const { Router } = require('express');
const controller = require('../controllers/controller');

const router = Router();

//CRUD place de parkings
router.get('/', controller.getAll);
router.get('/:id', controller.getOne);
router.post('/', controller.createOne);
router.put('/:id', controller.updateOne);
router.delete('/:id', controller.deleteOne);

module.exports = router;