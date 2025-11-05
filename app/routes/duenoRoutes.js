const express = require('express');
const router = express.Router();
const duenoController = require('../controllers/duenoController');

router.post('/registro', duenoController.crearPropietario);

router.post('/login', duenoController.loginPropietario);

module.exports = router;