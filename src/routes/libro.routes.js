const express = require('express');
const router = express.Router();
const controller = require('../controllers/libro.controller');

// Definición de rutas
router.get('/libros', controller.obtenerLibros);          // GET /libros
router.get('/:id', controller.obtenerLibroPorId);   // GET /libros/:id
router.post('/libros', controller.crearLibro);           // POST /libros
router.put('/:id', controller.actualizarLibro);    // PUT /libros/:id
router.delete('/:id', controller.eliminarLibro);   // DELETE /libros/:id

module.exports = router;