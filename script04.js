const alunos = [
  { nome: "Lucas", notas: [8, 9, 7] },
  { nome: "Mariana", notas: [10, 6, 8] }
];

const resultadoAlunos = alunos.map(({ nome, notas }) => ({
  nome,
  media: notas.reduce((acc, nota) => acc + nota, 0) / notas.length
}));

console.log(resultadoAlunos);
// [ { nome: 'Lucas', media: 8 }, { nome: 'Mariana', media: 8 } ]