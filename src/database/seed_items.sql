-- Inserindo alguns Itens
INSERT INTO ITENS (item_nome, tipo, custo_gp, peso, descricao) VALUES 
('Espada Longa', 'Arma', 10, 1, 'Dano 1d8, versátil'),
('Adaga', 'Arma', 2, 1, 'Dano 1d4, arremessável'),
('Cota de Malha', 'Armadura', 60, 2, 'CA 13 + Mod. Destreza'),
('Tocha', 'Utilitário', 1, 1, 'Ilumina 9m por 1 hora real'),
('Rações (3 dias)', 'Utilitário', 1, 1, 'Alimento básico para aventureiros');

-- Inserindo algumas Magias (Nível 1)
INSERT INTO MAGIAS (magia_nome, nivel, alcance, duracao, descricao) VALUES 
('Míssil Mágico', 1, 'Curto', 'Instantâneo', 'Dano 1d4 automático'),
('Sono', 1, 'Próximo', '1d8 rodadas', 'Coloca criaturas em sono profundo'),
('Cura Leve', 1, 'Toque', 'Instantâneo', 'Cura 1d6 de PV'),
('Luz', 1, 'Toque', '1 hora', 'O objeto tocado brilha como uma tocha');

