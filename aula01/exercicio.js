const nome = prompt("Quel o nome do aluno?");
const notaA = Number(prompt("Nota da prova 1:"));
const notaB = Number(prompt("Nota da prova 2:"));

// Pesos
const pesoA = 4;
const pesoB = 6;

// Cálculo ponderado
const mediaPonderada = (notaA * pesoA + notaB * pesoB) / (pesoA + pesoB);

alert("Olá " + nome + " sua média final é: " + mediaPonderada);