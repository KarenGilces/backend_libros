const { DataTypes } = require('sequelize');
const sequelize = require('../config/database');


const Libro = sequelize.define('Libro', {
    id: {
        type: DataTypes.INTEGER.UNSIGNED,
        autoIncrement: true,
        primaryKey: true
    },
    titulo: {
        type: DataTypes.STRING,
        allowNull: false
    },
    autor: {
        type: DataTypes.STRING,
        allowNull: false
    },
    editorial: {
        type: DataTypes.STRING
    },
    anio_publicacion: {
        type: DataTypes.INTEGER
    },
    categoria: {
        type: DataTypes.STRING
    },
    disponible: {
        type: DataTypes.BOOLEAN,
        defaultValue: true
   }
}, {
  timestamps: false 
});

module.exports = Libro;