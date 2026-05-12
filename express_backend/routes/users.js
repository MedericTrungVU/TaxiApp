const AppUser = require('../model/AppUser');
const express = require('express');
const router = express.Router();
const userController = require('../controllers/users');

router.get('/', userController.getUser);
// router.post('/', userController.createUser);
// router.post('/login', userController.loginController);

module.exports = router;