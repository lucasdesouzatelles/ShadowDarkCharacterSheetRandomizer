const FichaModel = require('../models/fichaModels');
const { generateStats, rollDice } = require('../rolagens/rolagemDado');

const fichaServices = {
    createCharacter: async (usuario_id, nome) => {
        const stats = generateStats();
        const ancestralidade_id = Math.floor(Math.random() * 5) + 1;
        const classe_id = Math.floor(Math.random() * 4) + 1;
        const divindade_id = Math.floor(Math.random() * 8) + 1;

        // REGRA: 3d6 * 5 de ouro inicial. Se for Goblin (ID 2), moedas = 0.
        let moedasIniciais = (ancestralidade_id === 2) ? 0 : rollDice(3, 6) * 5;

        const novaFicha = {
            usuario_id,
            nome,
            ...stats,
            pv_max: rollDice(1, 8), 
            gp: moedasIniciais,
            classe_id,
            ancestralidade_id,
            divindade_id,
            alinhamento: ['Ordeiro', 'Neutro', 'Caótico'][Math.floor(Math.random() * 3)]
        };

        const result = await FichaModel.create(novaFicha);
        const ficha_id = result.insertId;

        // Equipamento inicial básico (Ex: Espada Longa ID 1 e Tocha ID 4)
        await FichaModel.vincularItem(ficha_id, 1, 1);
        await FichaModel.vincularItem(ficha_id, 4, 1);
        
        // Se for Mago (ID 3), ganha uma magia aleatória de nível 1
        if (classe_id === 3) {
            const magiaSorteada = Math.floor(Math.random() * 4) + 1;
            await FichaModel.vincularMagia(ficha_id, magiaSorteada);
        }

        return result;
    },

    listUserCharacters: async (usuario_id) => {
        return await FichaModel.findByUser(usuario_id);
    },

    deleteCharacter: async (idFicha) => {
        return await FichaModel.deletarFicha(idFicha);
    }
};

module.exports = fichaServices;