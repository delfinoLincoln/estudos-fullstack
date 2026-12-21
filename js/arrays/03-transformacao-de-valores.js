const numeros = [2, 4, 6, 8, 10];

function calcularQuadrado(num) {
    return num * num;
}

const quadrados = numeros.map(calcularQuadrado);

console.log(quadrados);
