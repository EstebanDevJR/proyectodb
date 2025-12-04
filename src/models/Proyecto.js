const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Proyecto = sequelize.define('Proyecto', {
    codigo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descripcion: {
        type: DataTypes.TEXT
    },
    cuantia: {
        type: DataTypes.DECIMAL(10, 2)
    },
    fechainicio: {
        type: DataTypes.DATEONLY
    },
    codigocliente: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Cliente',
            key: 'codigocliente'
        }
    }
}, {
    tableName: 'Proyecto',
    timestamps: false
});

module.exports = Proyecto;
