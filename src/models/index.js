const sequelize = require('../config/database');
const Cliente = require('./Cliente');
const Proyecto = require('./Proyecto');
const Colaborador = require('./Colaborador');
const TipoPago = require('./TipoPago');
const Pago = require('./Pago');
const Participa = require('./Participa');

// Relaciones

// Cliente - Proyecto (1:N)
Cliente.hasMany(Proyecto, { foreignKey: 'codigocliente' });
Proyecto.belongsTo(Cliente, { foreignKey: 'codigocliente' });

// Proyecto - Colaborador (N:M) a través de Participa
Proyecto.belongsToMany(Colaborador, { through: Participa, foreignKey: 'codigo_proyecto', otherKey: 'nif_colaborador' });
Colaborador.belongsToMany(Proyecto, { through: Participa, foreignKey: 'nif_colaborador', otherKey: 'codigo_proyecto' });

// Colaborador - Pago (1:N)
Colaborador.hasMany(Pago, { foreignKey: 'nif_colaborador' });
Pago.belongsTo(Colaborador, { foreignKey: 'nif_colaborador' });

// TipoPago - Pago (1:N)
TipoPago.hasMany(Pago, { foreignKey: 'codigo_tipopago' });
Pago.belongsTo(TipoPago, { foreignKey: 'codigo_tipopago' });

module.exports = {
    sequelize,
    Cliente,
    Proyecto,
    Colaborador,
    TipoPago,
    Pago,
    Participa
};
