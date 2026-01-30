const userService = require('../services/userServices');
const UserModel = require('../models/userModels');

const userController = {
    register: async (req, res) => { // cadastro
        try {
            const { email, password } = req.body;
            const result = await userService.registerUser(email, password);
            res.status(201).json({ message: "Usuário criado!", id: result.insertId });
        } catch (error) {
            res.status(400).json({ error: error.message });
        }
    },

    login: async (req, res) => {    // login
        try {
            const { email, password } = req.body;
            const user = await userService.loginUser(email, password);
            // O index.html espera receber data.user.id
            res.status(200).json({ message: "Bem-vindo!", user });
        } catch (error) {
            res.status(401).json({ error: error.message });
        }
    },

    listAll: async (req, res) => {   // usuarios (listar no rest)
        try {
            const usuarios = await UserModel.findAll(); 
            res.status(200).json(usuarios);
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    },

    delete: async (req, res) => {
        try {
            const { id } = req.params;
            const result = await userService.deleteUser(id);

            if (result.affectedRows > 0) {
                res.status(200).json({ message: "Sua conta foi banida para o abismo com sucesso." });
            } else {
                res.status(404).json({ error: "Usuário não encontrado." });
            }
        } catch (error) {
            res.status(500).json({ error: error.message });
        }
    }
};

module.exports = userController;