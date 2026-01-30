const fichaServices = require('../services/fichaServices');

const fichaController = {
    generate: async (req, res) => {  // gerar ficha
        try {
            const { usuario_id, nome } = req.body;

            if (!usuario_id || !nome) {
                return res.status(400).json({ error: "Faltam dados: usuario_id ou nome." });
            }

            const result = await fichaServices.createCharacter(usuario_id, nome);
            res.status(201).json({ 
                message: "Ficha gerada com sucesso pela sorte dos dados!", 
                ficha_id: result.insertId 
            });
        } catch (error) {
            console.error("Erro ao gerar ficha:", error);
            res.status(500).json({ error: "Erro interno ao gerar ficha." });
        }
    },

    list: async (req, res) => {   // listar as fichas de um usuario
        try {
            const { usuario_id } = req.params;
            const fichas = await fichaServices.listUserCharacters(usuario_id);
            res.status(200).json(fichas);
        } catch (error) {
            console.error("Erro ao listar fichas:", error);
            res.status(500).json({ error: "Erro interno ao listar fichas." });
        }
    },
    
    delete: async (req, res) => {
        try {
            const { id } = req.params; // ID da ficha que vem na URL

            const result = await fichaServices.deleteCharacter(id);

            if (result.affectedRows > 0) {
                res.status(200).json({ message: "Personagem removido com sucesso!" });
            } else {
                res.status(404).json({ error: "Personagem não encontrado." });
            }
        } catch (error) {
            console.error("Erro ao deletar ficha:", error);
            res.status(500).json({ error: "Erro interno ao deletar ficha." });
        }
    }
};

module.exports = fichaController;