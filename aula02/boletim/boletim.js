function gerarBoletim() {
    // passo 1. Criar meu array vazio
    let notas = [];

    // passo 2. Coletar as notas do html
    let nomeAluno = document.getElementById("nome").value;
    let nota1 = document.getElementById("nota1").value;
    let nota2 = document.getElementById("nota2").value;
    let nota3 = document.getElementById("nota3").value;

    let frequencia = document.getElementById("frequencia").value;

    // Importante converter para number assim garantindo o tipo correto.
    notas.push(Number(nota1));
    notas.push(Number(nota2));
    notas.push(Number(nota3));

    //Debug: conferindo se as notas estão chegando:
    console.log("Notas registradas: ", notas);

    // passo 3. processamento do calculo da média com pesos
    // Fórmula: (n1*p1 + n2*p2 + n3*p3) / somaPesos
    const peso1 = 2;
    const peso2 = 3;
    const peso3 = 5;

    // Acessando os valores pelo índice do array
    let somaPonderada = (notas[0] * peso1) + (notas[1] * peso2) + (notas[2] * peso3);
    let mediaFinal = somaPonderada / 10;

    // Plus: exibindo resultado personalizado
    let corNota = 'black';
    let status = 'Analisado';

    if (mediaFinal >= 6 && frequencia >= 70) {
        corNota = 'green';
        status = 'Aprovado'
    } else if (mediaFinal >= 6 && frequencia < 70) {
        corNota = 'orange';
        status = 'Reprovado por falta'
    } else if (mediaFinal < 6 && mediaFinal >= 5 && frequencia >= 70) {
        corNota = 'orange';
        status = 'Em recuperação'
    } else {
        corNota = 'red';
        status = 'Reprovado'
    }

    // passo 4. saída de dados
    let areaBoletim = document.getElementById("boletim-area");

    areaBoletim.innerHTML = `
        <h3>Boletim de: <strong>${nomeAluno}</strong></h3>
        <ul class="lista-notas">
            <li>
                <span>Prova 01 (Peso 2):</span>
                <strong>${notas[0].toFixed(1)}</strong>
            </li>
            <li>
                <span>Prova 02 (Peso 3):</span>
                <strong>${notas[1].toFixed(1)}</strong>
            </li>
            <li>
                <span>Prova 03 (Peso 5):</span>
                <strong>${notas[2].toFixed(1)}</strong>
            </li>
        </ul>

        <div class="resultado-final">
            <p>Média Final:</p>
            <h2 style="color: ${corNota}">
                ${mediaFinal.toFixed(1)}
            </h2>
            <small>Status: ${status}</small> 
        </div>
    `;

}