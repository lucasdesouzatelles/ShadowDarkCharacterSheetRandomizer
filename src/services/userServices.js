const UserModel = require('../models/userModels');
const bcrypt = require('bcrypt');

const registerUser = async (email, senha) => {
    const existingUser = await UserModel.findByEmail(email);
    if (existingUser) throw new Error('Este e-mail já está em uso na masmorra!');
    const salt = await bcrypt.genSalt(10);
    const senhaHash = await bcrypt.hash(senha, salt);
    return await UserModel.create(email, senhaHash);
};

const loginUser = async (email, password) => {
    const user = await UserModel.findByEmail(email);
    if (!user) throw new Error('Usuário não encontrado!');

    const isMatch = await bcrypt.compare(password, user.senha);
    if (!isMatch) throw new Error('Senha incorreta!');

    return { id: user.usuario_id, email: user.email };
};

const deleteUser = async (usuario_id) => {
    return await UserModel.delete(usuario_id);
};

module.exports = { registerUser, loginUser, deleteUser }; // Não esqueça de exportar
