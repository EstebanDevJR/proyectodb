const { TipoPago } = require('../models');

exports.createTipoPago = async (req, res) => {
    try {
        const tipoPago = await TipoPago.create(req.body);
        res.status(201).json(tipoPago);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getTiposPago = async (req, res) => {
    try {
        const tiposPago = await TipoPago.findAll();
        res.json(tiposPago);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getTipoPagoById = async (req, res) => {
    try {
        const tipoPago = await TipoPago.findByPk(req.params.id);
        if (tipoPago) {
            res.json(tipoPago);
        } else {
            res.status(404).json({ error: 'Tipo de Pago no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateTipoPago = async (req, res) => {
    try {
        const [updated] = await TipoPago.update(req.body, {
            where: { codigo: req.params.id }
        });
        if (updated) {
            const updatedTipoPago = await TipoPago.findByPk(req.params.id);
            res.json(updatedTipoPago);
        } else {
            res.status(404).json({ error: 'Tipo de Pago no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteTipoPago = async (req, res) => {
    try {
        const deleted = await TipoPago.destroy({
            where: { codigo: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Tipo de Pago no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
