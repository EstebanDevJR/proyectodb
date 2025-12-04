const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');

const Pago = sequelize.define('Pago', {
    numpago: {
        type: DataTypes.INTEGER,
        primaryKey: true,
        autoIncrement: true
    },
    concepto: {
        type: DataTypes.STRING(255)
    },
    cantidad: {
        type: DataTypes.DECIMAL(10, 2),
        allowNull: false
    },
    fechapago: {
        type: DataTypes.DATEONLY
    },
    nif_colaborador: {
        type: DataTypes.STRING(20),
        references: {
            model: 'Colaborador',
            key: 'nif'
        }
    },
    codigo_tipopago: {
        type: DataTypes.INTEGER,
        references: {
            model: 'Tipo_Pago',
            key: 'codigo'
        }
    }
}, {
    tableName: 'Pago',
    timestamps: false
});

module.exports = Pago;
