const express = require('express');
const router = express.Router();
const tipoPagoController = require('../controllers/tipoPagoController');

router.post('/', tipoPagoController.createTipoPago);
router.get('/', tipoPagoController.getTiposPago);
router.get('/:id', tipoPagoController.getTipoPagoById);
router.put('/:id', tipoPagoController.updateTipoPago);
router.delete('/:id', tipoPagoController.deleteTipoPago);

module.exports = router;
