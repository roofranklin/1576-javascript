function adivinhar() {
    // passo 1. sortear numero entre 1 e 20
    const numeroSecreto = Math.floor(Math.random() * 20) + 1;

    let tentativa = 0;
    let chute = 0;

    // passo 2. loop while (Enquanto for diferente repete)
    while (chute !== numeroSecreto) {

        // Pegando o chute do usuário
        let entrada = prompt("Adivinha o número (1 a 20) ou digite 'sair':");

        if (entrada === null || entrada.toLowerCase() === 'sair') {
            alert("Jogo cancelado! O número era: " + numeroSecreto);
        }

        chute = Number(entrada);
        tentativa++; // Incrementa o contador de tentativas

        if (chute == numeroSecreto) {
            alert(`Parabéns! Você acertou o número ${numeroSecreto} em ${tentativa} tentativas!`);
            document.getElementById("mensagem").innerText = "Vitória! Último número: " + numeroSecreto;
        } else if (chute > numeroSecreto) {
            alert("MENOS! O numero secreto é menor.");
        } else if (chute < numeroSecreto) {
            alert("MAIS! O numero secreto é maior.");
        } 
    }
}