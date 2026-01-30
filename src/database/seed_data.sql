USE shadowdark_db;

DELETE FROM DIVINDADES;
DELETE FROM ANCESTRALIDADES;
DELETE FROM CLASSES;

INSERT INTO ANCESTRALIDADES (ances_nome) VALUES 
('Anão'), 
('Goblin'), 
('Elfo'), 
('Humano'), 
('Meio-orc');

INSERT INTO CLASSES (classe_nome, classe_dado_vida) VALUES 
('Guerreiro', 8), 
('Ladrão', 4), 
('Mago', 4), 
('Sacerdote', 6);

INSERT INTO DIVINDADES (divin_nome, divin_descricao) VALUES 
('Santa Terragnis', 'Ordeira - Justiça, honra e proteção'), 
('Gede', 'Neutra - Destino, morte e ciclos naturais'), 
('Madeera, A Pactuadora', 'Ordeira - Leis, contratos e ordem social'), 
('Ord', 'Neutro - Equilíbrio, neutralidade e observação'), 
('Memnon', 'Caótico - Destruição, fogo e guerra'), 
('Ramlaat', 'Caótico - Tempestades, fúria e o vazio'), 
('Shune, a Maléfica', 'Caótica - Feitiçaria vil, sombras e malícia'), 
('Os Perdidos', 'Desconhecido - Deuses antigos e esquecidos');