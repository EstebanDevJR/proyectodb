const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Colaborador = sequelize.define('Colaborador', {
    nif: {
        type: DataTypes.STRING(20),
        primaryKey: true
    },
    nombre: {
        type: DataTypes.STRING(100),
        allowNull: false
    },
    banco: {
        type: DataTypes.STRING(100)
    },
    domicilio: {
        type: DataTypes.STRING(255)
    },
    telefono: {
        type: DataTypes.STRING(20)
    },
    numcuenta: {
        type: DataTypes.STRING(50)
    }
}, {
    tableName: 'Colaborador',
    timestamps: false
});

module.exports = Colaborador;
