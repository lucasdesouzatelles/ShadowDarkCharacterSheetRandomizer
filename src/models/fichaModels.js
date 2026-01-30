const pool = require('../config/database');

const FichaModel = {
    create: async (dados) => {
        const sql = `
            INSERT INTO FICHAS (
                usuario_id, nome, forca, inteligencia, destreza, 
                sabedoria, constituicao, carisma, pv_max, gp, 
                nivel, classe_id, ancestralidade_id, divindade_id, alinhamento
            ) VALUES (?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?, ?)`;
        
        const params = [
            dados.usuario_id, dados.nome, dados.forca, dados.inteligencia, 
            dados.destreza, dados.sabedoria, dados.constituicao, dados.carisma, 
            dados.pv_max, dados.gp, 1, dados.classe_id, dados.ancestralidade_id, 
            dados.divindade_id, dados.alinhamento
        ];
        const [result] = await pool.execute(sql, params);
        return result;
    },

    deletarFicha: async(idFicha) => {
        const [result] = await pool.execute('DELETE FROM FICHAS WHERE ficha_id = ?', [idFicha]);
        return result;
    },

    findByUser: async (usuario_id) => {
        const sql = `
            SELECT f.*, a.ances_nome AS raca_nome, c.classe_nome, d.divin_nome,
            (SELECT GROUP_CONCAT(i.item_nome SEPARATOR ', ') FROM FICHA_ITENS fi 
             JOIN ITENS i ON fi.item_id = i.item_id WHERE fi.ficha_id = f.ficha_id) as itens,
            (SELECT GROUP_CONCAT(m.magia_nome SEPARATOR ', ') FROM FICHA_MAGIAS fm 
             JOIN MAGIAS m ON fm.magia_id = m.magia_id WHERE fm.ficha_id = f.ficha_id) as magias
            FROM FICHAS f
            LEFT JOIN ANCESTRALIDADES a ON f.ancestralidade_id = a.ances_id
            LEFT JOIN CLASSES c ON f.classe_id = c.classe_id
            LEFT JOIN DIVINDADES d ON f.divindade_id = d.divin_id
            WHERE f.usuario_id = ?`;
        const [rows] = await pool.execute(sql, [usuario_id]);
        return rows;
    },

    vincularItem: async (ficha_id, item_id, qtd) => {
        return await pool.execute('INSERT INTO FICHA_ITENS (ficha_id, item_id, quantidade) VALUES (?, ?, ?)', [ficha_id, item_id, qtd]);
    },

    vincularMagia: async (ficha_id, magia_id) => {
        return await pool.execute('INSERT INTO FICHA_MAGIAS (ficha_id, magia_id) VALUES (?, ?)', [ficha_id, magia_id]);
    }
};

module.exports = FichaModel;