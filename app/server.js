const express = require('express');
const cors = require('cors');
require('dotenv').config();

const duenoRoutes = require('./routes/duenoRoutes');
const mascotaRoutes = require('./routes/mascotaRoutes');

const app = express();
const PORT = process.env.PORT || 3001;

app.use(cors());
app.use(express.json());

app.use('/api/duenos', duenoRoutes); 

app.use('/api/mascotas', mascotaRoutes); 

app.get('/', (req, res) => {
  res.send('Servidor MERN-MySQL Activo');
});

app.listen(PORT, () => {
    console.log(`🚀 Servidor Express escuchando en http://localhost:${PORT}`);
});