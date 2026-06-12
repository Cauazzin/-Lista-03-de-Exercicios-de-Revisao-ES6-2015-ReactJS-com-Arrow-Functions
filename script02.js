const ids = [101, 102, 103];
const nomes = ["Ana", "Carlos", "Bia"];

const usuariosConectados = ids.map((id, index) => ({ id, nome: nomes[index] }));

console.log(usuariosConectados);
// [ { id: 101, nome: 'Ana' }, { id: 102, nome: 'Carlos' }, { id: 103, nome: 'Bia' } ]