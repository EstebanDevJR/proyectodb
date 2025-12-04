const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Participa = sequelize.define('Participa', {
    codigo_proyecto: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        references: {
            model: 'Proyecto',
            key: 'codigo'
        }
    },
    nif_colaborador: {
        type: DataTypes.STRING(20),
        primaryKey: true,
        references: {
            model: 'Colaborador',
            key: 'nif'
        }
    }
}, {
    tableName: 'Participa',
    timestamps: false
});

module.exports = Participa;
