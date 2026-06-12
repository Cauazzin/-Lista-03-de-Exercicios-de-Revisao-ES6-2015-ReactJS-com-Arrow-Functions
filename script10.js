class Usuario {
  constructor(id, nome, permissao) {
    this.id = id;
    this.nome = nome;
    this.permissao = permissao;
  }
}

class Relatorio {
  gerar(usuarios) {
    // Desestruturação direta no parâmetro do map
    return usuarios.map(({ id, nome, permissao: role }) => `[ID: ${id}] Usuário ${nome} atua como ${role}.`);
  }
}

// Testando o sistema:
const user1 = new Usuario(1, "Thiago", "Admin");
const user2 = new Usuario(2, "Vanessa", "Editor");

const relatorio = new Relatorio();
console.log(relatorio.gerar([user1, user2]));
// [ '[ID: 1] Usuário Thiago atua como Admin.', '[ID: 2] Usuário Vanessa atua como Editor.' ]