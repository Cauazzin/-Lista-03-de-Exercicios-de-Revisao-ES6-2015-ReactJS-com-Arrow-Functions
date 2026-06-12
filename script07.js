const dadosBrutos = [
  { usr_id: 1, usr_name: "Alice" },
  { usr_id: 2, usr_name: "Bob" }
];

const usuariosLimpos = dadosBrutos.map(({ usr_id: id, usr_name: nome }) => ({ id, nome }));

console.log(usuariosLimpos); // [ { id: 1, nome: 'Alice' }, { id: 2, nome: 'Bob' } ]