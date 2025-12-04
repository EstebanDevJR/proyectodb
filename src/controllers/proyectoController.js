const { Proyecto, Colaborador, Participa } = require('../models');

exports.createProyecto = async (req, res) => {
    try {
        const proyecto = await Proyecto.create(req.body);
        res.status(201).json(proyecto);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.getProyectos = async (req, res) => {
    try {
        const proyectos = await Proyecto.findAll();
        res.json(proyectos);
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.getProyectoById = async (req, res) => {
    try {
        const proyecto = await Proyecto.findByPk(req.params.id);
        if (proyecto) {
            res.json(proyecto);
        } else {
            res.status(404).json({ error: 'Proyecto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

exports.updateProyecto = async (req, res) => {
    try {
        const [updated] = await Proyecto.update(req.body, {
            where: { codigo: req.params.id }
        });
        if (updated) {
            const updatedProyecto = await Proyecto.findByPk(req.params.id);
            res.json(updatedProyecto);
        } else {
            res.status(404).json({ error: 'Proyecto no encontrado' });
        }
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

exports.deleteProyecto = async (req, res) => {
    try {
        const deleted = await Proyecto.destroy({
            where: { codigo: req.params.id }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Proyecto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Listar colaboradores de un proyecto
exports.getColaboradoresByProyecto = async (req, res) => {
    try {
        const proyecto = await Proyecto.findByPk(req.params.id, {
            include: {
                model: Colaborador,
                through: { attributes: [] } // No incluir atributos de la tabla intermedia
            }
        });
        if (proyecto) {
            res.json(proyecto.Colaboradors);
        } else {
            res.status(404).json({ error: 'Proyecto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Registrar participación
exports.addColaboradorToProyecto = async (req, res) => {
    const { codigo_proyecto, nif_colaborador } = req.body;
    try {
        const participacion = await Participa.create({ codigo_proyecto, nif_colaborador });
        res.status(201).json(participacion);
    } catch (error) {
        res.status(400).json({ error: error.message });
    }
};

// Endpoint especial: Total invertido por proyecto (Devuelve la cuantía)
exports.getTotalInvertido = async (req, res) => {
    try {
        const proyecto = await Proyecto.findByPk(req.params.id);
        if (proyecto) {
            res.json({ codigo: proyecto.codigo, totalInvertido: proyecto.cuantia });
        } else {
            res.status(404).json({ error: 'Proyecto no encontrado' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

// Endpoint especial: Remover colaborador de un proyecto
exports.removeColaboradorFromProyecto = async (req, res) => {
    const { id, nif } = req.params;
    try {
        const deleted = await Participa.destroy({
            where: {
                codigo_proyecto: id,
                nif_colaborador: nif
            }
        });
        if (deleted) {
            res.status(204).send();
        } else {
            res.status(404).json({ error: 'Participación no encontrada' });
        }
    } catch (error) {
        res.status(500).json({ error: error.message });
    }
};

