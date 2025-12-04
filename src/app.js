const express = require('express');
const bodyParser = require('body-parser');
const cors = require('cors');
const { sequelize } = require('./models');
const routes = require('./routes');

const app = express();
const PORT = process.env.PORT || 3000;

app.use(cors());
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));

app.use('/api', routes);

const path = require('path');
app.use(express.static(path.join(__dirname, '../public')));

// app.get('/', (req, res) => {
//     res.send('API de Gestión de Proyectos funcionando correctly.');
// });

// Sincronización con la base de datos y arranque del servidor
sequelize.sync({ force: false }) // force: false para no borrar datos existentes
    .then(() => {
        console.log('Base de datos sincronizada.');
        app.listen(PORT, () => {
            console.log(`Servidor corriendo en http://localhost:${PORT}`);
        });
    })
    .catch(err => {
        console.error('Error al sincronizar la base de datos:', err);
    });
