/* 
    Objetivos:
    - Adicione "Morango" ao final do array.
    - Adicione "Abacaxi" ao início.
    - Remova o último elemento.
    - Exiba o tamanho do array.
    - Verifique se "Banana" está presente.
*/

const frutas = ["Maçã", "Banana", "Uva"];

console.log(frutas);

// - Adicione "Morango" ao final do array.
console.log(frutas.push("Morango"));

// Adicione "Abacaxi" ao início.
console.log(frutas.unshift("Abacaxi"));

// Remova o último elemento.
console.log(frutas.pop());

// Exiba o tamanho do array.
console.log(frutas.length);

console.log(frutas.includes("Banana"));
