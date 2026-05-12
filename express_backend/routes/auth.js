const AppUser = require('../model/AppUser');
const express = require('express');
const router = express.Router();
const authController = require('../controllers/auth');

router.post('/signup', authController.createUser);
router.post('/login', authController.loginController);

module.exports = router;