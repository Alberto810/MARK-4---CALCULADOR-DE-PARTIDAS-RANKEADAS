// Função para calcular saldo e nível
function calcularRanking(vitorias, derrotas) {

    // Calcula saldo
    let saldoVitorias = vitorias - derrotas;

    // Variável para armazenar o nível
    let nivel = "";

    // Decide o nível de acordo com vitórias
    if (vitorias < 10) {
        nivel = "Ferro";
    } else if (vitorias > 11 && vitorias <= 50) {
        nivel = "Bronze";
    } else if (vitorias > 50 && vitorias <= 80) {
        nivel = "Prata";
    } else if (vitorias > 80 && vitorias <= 90) {
        nivel = "Ouro";
    } else if (vitorias > 90 && vitorias <= 100) {
        nivel = "Diamante";
    } else if (vitorias > 100) {
        nivel = "Lendário";
    } else {
        nivel = "Imortal";
    }

    // Retorna uma mensagem
    return `O Herói tem de saldo de ${saldoVitorias} está no nível de ${nivel}`;
}

// ---------------------------
// Exemplo de uso com loop
// ---------------------------

for (let i = 0; i < 3; i++) {
    // Simulação de jogadores diferentes
    let vitorias = Math.floor(Math.random() * 120); // random de 0 a 119
    let derrotas = Math.floor(Math.random() * 50);  // random de 0 a 49

    console.log(calcularRanking(vitorias, derrotas));
}
