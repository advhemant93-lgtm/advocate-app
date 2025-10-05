const express = require('express');
const router = express.Router();
const authController = require('../controllers/authController');
const validate = require('../middleware/validate');

router.post('/register', validate({ required: ['name','email','password'] }), authController.register);
router.post('/login', validate({ required: ['email','password'] }), authController.login);

module.exports = router;
