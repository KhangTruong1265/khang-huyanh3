const express = require('express');
const router = express.Router();
const controller = require('../controllers/review.controller');

router.get('/product/:productId', controller.getByProduct);
router.post('/', controller.create);
router.delete('/:id', controller.delete);

module.exports = router;
