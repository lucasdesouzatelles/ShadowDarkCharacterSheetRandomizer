const express = require('express');
const cors = require('cors');
const path = require('path');
require('dotenv').config();

const userRoutes = require('./routes/userRoutes');
const fichaRoutes = require('./routes/fichaRoutes'); 

const errorMiddleware = require('./middlewares/errorMiddleware');

const app = express();

console.log(" Inicializando as configurações do App Shadowdark...");

app.use(cors()); 
app.use(express.json()); 


app.use(express.static(path.join(__dirname, 'index'))); 

console.log("      - 🛤️ Rotas de Usuário: /users");
app.use('/users', userRoutes);

console.log("      - 🛤️ Rotas de Fichas: /fichas");
app.use('/fichas', fichaRoutes);

app.use(errorMiddleware);

module.exports = app;