const express = require('express');
const router = express.Router();

// Importa tus rutas de libros
router.use('/libros', require('./libro.routes'));

module.exports = router;