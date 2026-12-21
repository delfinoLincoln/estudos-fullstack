const numeros = [1, 2, 3, 4, 5, 6, 7, 8, 9, 10];

function ehPar(num) {
    return num % 2 === 0;
}

function triplicar(num) {
    return num * 3;
}

const resultado = numeros
    .filter(ehPar)
    .map(triplicar)

console.log(resultado);
