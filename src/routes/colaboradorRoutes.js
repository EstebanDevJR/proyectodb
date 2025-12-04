const express = require('express');
const router = express.Router();
const colaboradorController = require('../controllers/colaboradorController');

router.post('/', colaboradorController.createColaborador);
router.get('/', colaboradorController.getColaboradores);
router.get('/:id', colaboradorController.getColaboradorById);
router.put('/:id', colaboradorController.updateColaborador);
router.delete('/:id', colaboradorController.deleteColaborador);

// Especiales
router.get('/:id/pagos', colaboradorController.getPagosByColaborador);
router.get('/:id/total-pagado', colaboradorController.getTotalPagado);

module.exports = router;
