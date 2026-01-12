const express = require('express');
const router = express.Router();
const controller = require('../controllers/order.controller');

router.post('/', controller.create);
router.get('/user/:userId', controller.getByUser);
router.put('/:id/status', controller.updateStatus);

module.exports = router;
