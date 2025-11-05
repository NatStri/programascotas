const express = require('express');
const router = express.Router();
const mascotaController = require('../controllers/mascotaController');
const { authMiddleware } = require('../middlewares/authMiddleware');

router.use(authMiddleware); 

router.post('/', mascotaController.crearMascota);
router.get('/', mascotaController.listarMascotas);
router.put('/:id', mascotaController.modificarMascota);
router.delete('/:id', mascotaController.eliminarMascota);

module.exports = router;