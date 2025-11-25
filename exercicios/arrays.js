// Faça uma função que calcula a média de um array.
function media(arr) {
  const soma = arr.reduce((acc, numero) => acc + numero, 0);
  const media = soma / arr.length;

  console.log(media);
}
media([1, 4, 6, 7, 3, 3]);
