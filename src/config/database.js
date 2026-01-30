const mysql = require('mysql2/promise'); // promises
require('dotenv').config(); // carrega as variáveis do .env

// Criação do Pool
const pool = mysql.createPool({
    host: process.env.DB_HOST,
    user: process.env.DB_USER,
    password: process.env.DB_PASSWORD,
    database: process.env.DB_NAME,
    port: process.env.DB_PORT,
    waitForConnections: true,
    connectionLimit: 10, // n de  conexões simultâneas
    queueLimit: 0
});

// teste
pool.getConnection()
    .then(conn => {
        console.log("Conectado ao banco com sucesso!");
        conn.release(); // conexão para o pool
    })
    .catch(err => {
        console.error("Erro ao conectar no banco de dados:", err.message);
    });

module.exports = pool;