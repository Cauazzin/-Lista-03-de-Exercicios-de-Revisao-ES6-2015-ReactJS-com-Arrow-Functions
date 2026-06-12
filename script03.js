const configuracao = { tema: "dark", idioma: "pt-BR", notificacao: true };
const chaveDesejada = "tema";

// Extrai a propriedade guardada em 'chaveDesejada' e joga na variável 'valorExtraido'
const { [chaveDesejada]: valorExtraido } = configuracao;

console.log(valorExtraido); // "dark"