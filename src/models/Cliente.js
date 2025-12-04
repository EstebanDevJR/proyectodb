const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Cliente = sequelize.define('Cliente', {
    codigocliente: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true // Assuming auto-increment for integer PKs if not specified otherwise, though the SQL script inserts manual IDs. I'll keep it flexible.
    },
    telefono: {
        type: DataTypes.STRING(20)
    },
    domicilio: {
        type: DataTypes.STRING(255)
    },
    razonsocial: {
        type: DataTypes.STRING(100),
        allowNull: false
    }
}, {
    tableName: 'Cliente',
    timestamps: false // The SQL script didn't have created_at/updated_at
});

module.exports = Cliente;
