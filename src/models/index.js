const sequelize = require('../config/database');
;

// Importar modelo
const Libro = require('./libro.model');

const db = {
    sequelize,
    Libro
};

module.exports = db;