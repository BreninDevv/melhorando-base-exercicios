// Crie uma promessa que resolve após 2 segundos.
const promessa = new Promise((resolve, reject) => {
  setTimeout(() => {
    const sucesso = true;
    if (sucesso) {
      resolve("Dados carregados com sucesso!");
    } else {
      reject("Erro ao carregar os dados.");
    }
  }, 2000);
});
console.log("iniciando...");

promessa
  .then((response) => {
    console.log("Sucesso:", response);
  })
  .catch((error) => {
    console.log("erro", error);
  })
  .finally(() => {
    console.log("fim");
  });
