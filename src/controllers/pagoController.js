const { Pago } = require('../models');

exports.createPago = async (req, res) => {
    try {
        const pago = await Pago.create(req.body);
        res.status(201).json(pago);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getPagos = async (req, res) => {
    try {
        const pagos = await Pago.findAll();
        res.json(pagos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getPagoById = async (req, res) => {
    try {
        const pago = await Pago.findByPk(req.params.id);
        if (pago) {
            res.json(pago);
        } else {
            res.status(404).json({ error: 'Pago no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updatePago = async (req, res) => {
    try {
        const [updated] = await Pago.update(req.body, {
            where: { numpago: req.params.id }
        });
        if (updated) {
            const updatedPago = await Pago.findByPk(req.params.id);
            res.json(updatedPago);
        } else {
            res.status(404).json({ error: 'Pago no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deletePago = async (req, res) => {
    try {
        const deleted = await Pago.destroy({
            where: { numpago: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Pago no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
