/**
 
 * @param {number} amount //quantos dados serão rodados
 * @param {number} sides //lados do dado rodado
 * @returns {number}  //soma total
 */
const rollDice = (amount, sides) => {
    let total = 0;
    for (let i = 0; i < amount; i++) {
        total += Math.floor(Math.random() * sides) + 1;
    }
    return total;
};


const generateStats = () => {
    return {
        forca: rollDice(3, 6),
        destreza: rollDice(3, 6),
        constituicao: rollDice(3, 6),
        inteligencia: rollDice(3, 6),
        sabedoria: rollDice(3, 6),
        carisma: rollDice(3, 6)
    };
};

module.exports = { rollDice, generateStats };