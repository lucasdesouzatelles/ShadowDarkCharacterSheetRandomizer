USE shadowdark_db;

-- Tabela de Itens 
CREATE TABLE IF NOT EXISTS ITENS (
    item_id INT AUTO_INCREMENT PRIMARY KEY,
    item_nome VARCHAR(100) NOT NULL,
    tipo ENUM('Arma', 'Armadura', 'Utilitário', 'Tesouro') NOT NULL,
    custo_gp INT DEFAULT 0,
    peso INT DEFAULT 1, -- Espaços inventário
    descricao TEXT
);

-- Tabela de Magias
CREATE TABLE IF NOT EXISTS MAGIAS (
    magia_id INT AUTO_INCREMENT PRIMARY KEY,
    magia_nome VARCHAR(100) NOT NULL,
    nivel INT NOT NULL,
    alcance VARCHAR(50),
    duracao VARCHAR(50),
    descricao TEXT
);


CREATE TABLE IF NOT EXISTS FICHA_ITENS (
    ficha_id INT NOT NULL,
    item_id INT NOT NULL,
    quantidade INT DEFAULT 1,
    PRIMARY KEY (ficha_id, item_id),
    FOREIGN KEY (ficha_id) REFERENCES FICHAS(ficha_id) ON DELETE CASCADE,
    FOREIGN KEY (item_id) REFERENCES ITENS(item_id) ON DELETE CASCADE
);

-- Tabela Grimório 
CREATE TABLE IF NOT EXISTS FICHA_MAGIAS (
    ficha_id INT NOT NULL,
    magia_id INT NOT NULL,
    PRIMARY KEY (ficha_id, magia_id),
    FOREIGN KEY (ficha_id) REFERENCES FICHAS(ficha_id) ON DELETE CASCADE,
    FOREIGN KEY (magia_id) REFERENCES MAGIAS(magia_id) ON DELETE CASCADE
);

USE shadowdark_db;

INSERT INTO ITENS (item_id, item_nome, tipo, custo_gp, peso, descricao) VALUES 
(1, 'Espada Longa', 'Arma', 10, 1, 'Dano 1d8, versátil'),
(4, 'Tocha', 'Utilitário', 1, 1, 'Ilumina 9m por 1 hora real');


INSERT INTO MAGIAS (magia_id, magia_nome, nivel, alcance, duracao, descricao) VALUES 
(1, 'Míssil Mágico', 1, 'Curto', 'Instantâneo', 'Dano 1d4 automático'),
(2, 'Sono', 1, 'Próximo', '1d8 rodadas', 'Coloca criaturas em sono profundo'),
(3, 'Cura Leve', 1, 'Toque', 'Instantâneo', 'Cura 1d6 de PV'),
(4, 'Luz', 1, 'Toque', '1 hora', 'Brilha como uma tocha');
