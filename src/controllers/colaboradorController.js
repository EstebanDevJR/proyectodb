const { Colaborador, Pago, sequelize } = require('../models');

exports.createColaborador = async (req, res) => {
    try {
        const colaborador = await Colaborador.create(req.body);
        res.status(201).json(colaborador);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getColaboradores = async (req, res) => {
    try {
        const colaboradores = await Colaborador.findAll();
        res.json(colaboradores);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getColaboradorById = async (req, res) => {
    try {
        const colaborador = await Colaborador.findByPk(req.params.id);
        if (colaborador) {
            res.json(colaborador);
        } else {
            res.status(404).json({ error: 'Colaborador no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateColaborador = async (req, res) => {
    try {
        const [updated] = await Colaborador.update(req.body, {
            where: { nif: req.params.id }
        });
        if (updated) {
            const updatedColaborador = await Colaborador.findByPk(req.params.id);
            res.json(updatedColaborador);
        } else {
            res.status(404).json({ error: 'Colaborador no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteColaborador = async (req, res) => {
    try {
        const deleted = await Colaborador.destroy({
            where: { nif: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Colaborador no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Listar pagos de un colaborador
exports.getPagosByColaborador = async (req, res) => {
    try {
        const pagos = await Pago.findAll({
            where: { nif_colaborador: req.params.id }
        });
        res.json(pagos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Total pagado a un colaborador
exports.getTotalPagado = async (req, res) => {
    try {
        const total = await Pago.sum('cantidad', {
            where: { nif_colaborador: req.params.id }
        });
        res.json({ nif: req.params.id, totalPagado: total || 0 });
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
