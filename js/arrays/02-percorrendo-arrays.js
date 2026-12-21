const nomes = ["Lucas", "Pedro", "Maria", "Ana"];

/* 
nomes.forEach(nome => {
    console.log(`Olá, ${nome}!`);
}); 
*/

function saudar(nome) {
    console.log(`Olá, ${nome}`);
}

nomes.forEach(saudar)