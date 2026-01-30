USE shadowdark_db;

CREATE TABLE IF NOT EXISTS USUARIOS (
    usuario_id INT AUTO_INCREMENT PRIMARY KEY,
    email VARCHAR(150) NOT NULL UNIQUE,
    senha VARCHAR(255) NOT NULL 
);

CREATE TABLE IF NOT EXISTS ANCESTRALIDADES (
    ances_id INT AUTO_INCREMENT PRIMARY KEY,
    ances_nome VARCHAR(50) NOT NULL UNIQUE
);

CREATE TABLE IF NOT EXISTS DIVINDADES (
    divin_id INT AUTO_INCREMENT PRIMARY KEY,
    divin_nome VARCHAR(50) NOT NULL,
    divin_descricao TEXT 
);

CREATE TABLE IF NOT EXISTS CLASSES (
    classe_id INT AUTO_INCREMENT PRIMARY KEY,
    classe_nome VARCHAR(50) NOT NULL, 
    classe_dado_vida INT NOT NULL     
);

CREATE TABLE IF NOT EXISTS FICHAS (
    ficha_id INT AUTO_INCREMENT PRIMARY KEY,
    usuario_id INT NOT NULL,
    nome VARCHAR(100) NOT NULL,
   
    forca INT DEFAULT 10,
    inteligencia INT DEFAULT 10,
    destreza INT DEFAULT 10,
    sabedoria INT DEFAULT 10,
    constituicao INT DEFAULT 10,
    carisma INT DEFAULT 10,
    
    pv_max INT,
    ca INT,
    nivel INT DEFAULT 1,
    xp INT DEFAULT 0,
    
    classe_id INT,
    ancestralidade_id INT,
    divindade_id INT,
    alinhamento ENUM('Ordeiro', 'Neutro', 'Caótico'), 
    
    CONSTRAINT fk_ficha_usuario FOREIGN KEY (usuario_id) REFERENCES USUARIOS(usuario_id) ON DELETE CASCADE,
    CONSTRAINT fk_ficha_classe FOREIGN KEY (classe_id) REFERENCES CLASSES(classe_id),
    CONSTRAINT fk_ficha_ancestralidade FOREIGN KEY (ancestralidade_id) REFERENCES ANCESTRALIDADES(ances_id),
    CONSTRAINT fk_ficha_divindade FOREIGN KEY (divindade_id) REFERENCES DIVINDADES(divin_id)
);

ALTER TABLE FICHAS ADD COLUMN gp INT DEFAULT 0;