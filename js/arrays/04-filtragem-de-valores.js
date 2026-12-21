const idades = [12, 18, 25, 16, 30, 15, 21];

function verificarIdade(idade) {
    return idade >= 18
}

const maioresIdade = idades.filter(verificarIdade);

console.log(maioresIdade);
