const matriz = [[1, 2], [3, 4], [5, 6]];

// Desestrutura apenas o primeiro elemento (indice 0) de cada sub-array
const primeiraColuna = matriz.map(([primeiroElemento]) => primeiroElemento);

console.log(primeiraColuna); // [1, 3, 5]