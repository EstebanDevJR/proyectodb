const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const TipoPago = sequelize.define('Tipo_Pago', {
    codigo: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    descripcion: {
        type: DataTypes.STRING(100),
        allowNull: false
    }
}, {
    tableName: 'Tipo_Pago',
    timestamps: false
});

module.exports = TipoPago;
