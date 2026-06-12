const estoque = [
  { produto: "Caneta", preco: 2, quantidade: 10 },
  { produto: "Caderno", preco: 15, quantidade: 2 }
];

const estoqueComTotal = estoque.map(item => ({
  ...item,
  totalItem: item.preco * item.quantidade
}));

console.log(estoqueComTotal);
// [ { produto: 'Caneta', preco: 2, quantidade: 10, totalItem: 20 }, ... ]