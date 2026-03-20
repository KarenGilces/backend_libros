const { Libro } = require('../models'); // Ajusta la ruta según tu estructura

// Función de ayuda para respuestas exitosas
const respuestaExitosa = (res, status, mensaje, data) => {
    return res.status(status).json({
        ok: true,
        mensaje,
        data
    });
};

// Función de ayuda para respuestas con error
const respuestaErronea = (res, status, mensaje, error) => {
    return res.status(status).json({
        ok: false,
        mensaje,
        error
    });
};

// Obtener todos los libros
const obtenerLibros = async (req, res) => {
    try {
        const libros = await Libro.findAll();
        return respuestaExitosa(res, 200, 'Se obtuvieron todos los libros con éxito.', libros);
    } catch (error) {
        return respuestaErronea(res, 500, 'Error al obtener los libros.', error.message);
    }
};



module.exports = {
    obtenerLibros
};

