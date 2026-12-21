function processarArray(array, callback) {
    const novoArray = []

    for (const elemento of array) {
        novoArray.push(callback(elemento))
    }

    return novoArray;
}

const numeros = [1, 2, 3, 4];

const resultado = processarArray(numeros, n => n * 5);

console.log(resultado);