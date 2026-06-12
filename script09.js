const usuariosCadastrados = [
  { nome: "Igor", telefone: "9999-9999" },
  { nome: "Julia" } // Não tem telefone
];

const usuariosTratados = usuariosCadastrados.map(({ nome, telefone = "Não informado" }) => ({
  nome,
  telefone
}));

console.log(usuariosTratados);
// [ { nome: 'Igor', telefone: '9999-9999' }, { nome: 'Julia', telefone: 'Não informado' } ]