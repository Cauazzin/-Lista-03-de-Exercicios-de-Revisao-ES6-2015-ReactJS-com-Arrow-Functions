const configCompleta = { apiToken: "xyz123", porta: 8080, logAtivo: true, versao: "1.0" };

// "Separamos" apiToken e porta. O resto vai para o objeto 'configMantida'
const { apiToken, porta, ...configMantida } = configCompleta;

console.log(configMantida); // { logAtivo: true, versao: '1.0' }