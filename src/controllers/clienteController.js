const { Cliente, Proyecto } = require('../models');

exports.createCliente = async (req, res) => {
    try {
        const cliente = await Cliente.create(req.body);
        res.status(201).json(cliente);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getClientes = async (req, res) => {
    try {
        const clientes = await Cliente.findAll();
        res.json(clientes);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getClienteById = async (req, res) => {
    try {
        const cliente = await Cliente.findByPk(req.params.id);
        if (cliente) {
            res.json(cliente);
        } else {
            res.status(404).json({ error: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateCliente = async (req, res) => {
    try {
        const [updated] = await Cliente.update(req.body, {
            where: { codigocliente: req.params.id }
        });
        if (updated) {
            const updatedCliente = await Cliente.findByPk(req.params.id);
            res.json(updatedCliente);
        } else {
            res.status(404).json({ error: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteCliente = async (req, res) => {
    try {
        const deleted = await Cliente.destroy({
            where: { codigocliente: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Cliente no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Listar proyectos de un cliente
exports.getProyectosByCliente = async (req, res) => {
    try {
        const proyectos = await Proyecto.findAll({
            where: { codigocliente: req.params.id }
        });
        res.json(proyectos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};
