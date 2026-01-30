const pool = require('../config/database');

const UserModel = {
    findByEmail: async (email) => {
        const [rows] = await pool.execute('SELECT * FROM USUARIOS WHERE email = ?', [email]);
        return rows[0];
    },

    create: async (email, senhaCriptografada) => {
        const sql = 'INSERT INTO USUARIOS (email, senha) VALUES (?, ?)';
        const [result] = await pool.execute(sql, [email, senhaCriptografada]);
        return result;
    },

    findAll: async () => {
        const [rows] = await pool.execute('SELECT usuario_id, email FROM USUARIOS');
        return rows;
    },

    delete: async (usuario_id) => {
        const sql = 'DELETE FROM USUARIOS WHERE usuario_id = ?';
        const [result] = await pool.execute(sql, [usuario_id]);
        return result;
    }

};

module.exports = UserModel;