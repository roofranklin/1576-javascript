// 1. Criando um array vazio
const notas = [];

// 2. Preenchendo o array
notas.push(Number(prompt("Digite a primeira nota:"))); // Indice 0 
notas.push(Number(prompt("Digite a segunda nota:"))); // Indice 1
notas.push(Number(prompt("Digite a terceira nota:"))); // Indice 2

console.log(notas); // somente para debugar se está chegando corretamente

// 3. Calculando a média das três notas
const soma = notas[0] + notas[1] + notas[2];
const media = soma / notas.length; // Uso dinâmico do tamanho

// 4. Exibindo no HTML
const resultado = document.getElementById("resultado");

resultado.innerHTML = `
    <p>Notas registradas: ${notas[0]}, ${notas[1]}, ${notas[2]}</p>
    <h3>A média final é: <strong>${media.toFixed(2)}</strong></h3>
`;
