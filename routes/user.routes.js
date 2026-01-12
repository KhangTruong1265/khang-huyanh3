const express = require('express');
const router = express.Router();
const userController = require('../controllers/user.controller');

// user
router.get('/', userController.getAll);

// auth gộp vào user
router.post('/register', userController.register);
router.post('/login', userController.login);

module.exports = router;
