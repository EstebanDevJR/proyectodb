const express = require('express');
const router = express.Router();
const proyectoController = require('../controllers/proyectoController');

router.post('/', proyectoController.createProyecto);
router.get('/', proyectoController.getProyectos);
router.get('/:id', proyectoController.getProyectoById);
router.put('/:id', proyectoController.updateProyecto);
router.delete('/:id', proyectoController.deleteProyecto);

// Especiales
router.get('/:id/colaboradores', proyectoController.getColaboradoresByProyecto);
router.post('/:id/colaboradores', proyectoController.addColaboradorToProyecto); // Registrar participación
router.get('/:id/inversion', proyectoController.getTotalInvertido);
router.delete('/:id/colaboradores/:nif', proyectoController.removeColaboradorFromProyecto); // Remover participación

module.exports = router;

