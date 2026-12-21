const numeros = [4, 8, 12, 17, 20, 25];

// const impar = numeros.find(num => num % 2 !== 0)

function ehImpar(num) {
    return num % 2 !== 0;
}

const impar = numeros.find(ehImpar);

console.log(impar);
