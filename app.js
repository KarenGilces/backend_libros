/*
 Despliegue de los endpoint's
*/
const express = require('express');
const cors = require('cors');
require('dotenv').config();
const sequelize = require('./src/config/database');
const db = require('./src/models');
const app = express();
app.use(cors());
app.use(express.json());

app.get('/', (req, res) => {
    res.send('Servidor funcionando...');
});
app.use('/api', require('./src/routes/index')); 

sequelize.authenticate()
    .then(() => {
        console.log('Conectado a la base de datos');
        return db.sequelize.sync({ alter: false });
    })
    .then(() => {
        console.log('Tabla creada correctamente');
    })
    .catch(err => {
        console.error('Error:', err);
    });

const PORT = process.env.PORT || 5000;

app.listen(PORT, () => {
    console.log(`Servidor en http://localhost:${PORT}`);
});

