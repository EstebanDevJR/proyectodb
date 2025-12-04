const express = require('express');
const router = express.Router();

const clienteRoutes = require('./clienteRoutes');
const proyectoRoutes = require('./proyectoRoutes');
const colaboradorRoutes = require('./colaboradorRoutes');
const pagoRoutes = require('./pagoRoutes');
const tipoPagoRoutes = require('./tipoPagoRoutes');

router.use('/clientes', clienteRoutes);
router.use('/proyectos', proyectoRoutes);
router.use('/colaboradores', colaboradorRoutes);
router.use('/pagos', pagoRoutes);
router.use('/tipos-pago', tipoPagoRoutes);

module.exports = router;
