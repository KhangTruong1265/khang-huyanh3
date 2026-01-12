const express = require('express');
const router = express.Router();
const controller = require('../controllers/variant.controller');

router.get('/product/:productId', controller.getByProduct);
router.post('/', controller.create);
router.put('/:id', controller.updateQuantity);
router.delete('/:id', controller.delete);

module.exports = router;
