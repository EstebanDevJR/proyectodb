const { Sequelize } = require('sequelize');
const path = require('path');

// Usamos SQLite para facilitar la ejecución local sin necesidad de servidor de BD externo.
// El archivo de la base de datos se creará en la raíz del proyecto como 'database.sqlite'.
const sequelize = new Sequelize({
    dialect: 'sqlite',
    storage: path.join(__dirname, '../../database.sqlite'),
    logging: false // Set to console.log to see SQL queries
});

module.exports = sequelize;
