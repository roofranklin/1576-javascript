// passo 1. Criando o Map
const meuDicionario = new Map();

// passo 2. popular com dados iniciais
meuDicionario.set("html", "Linguagem de marcação e hipertexto");
meuDicionario.set("css", "Estiliza a aparencia");
meuDicionario.set("js", "Linguagem de programação para comportamento");

console.log(meuDicionario);

function cadastrarDefinicao() {

    let chave = document.getElementById("chaveNova").value.toLowerCase();
    let valor = document.getElementById("valorNovo").value;

    if (chave && valor){
        // .set ADICIONA ou ATUALIZA se já existir
        meuDicionario.set(chave, valor);
        alert(`Palavra "${chave}" salva com sucesso!`)

        // Limpar os campos
        document.getElementById("chaveNova").value = "";
        document.getElementById("valorNovo").value = "";

    } else {
        alert("Preenha palavra e significado!");
    }
}

function pesquisarTermo() {

    let busca = document.getElementById("termoBusca").value.toLowerCase();
    let box = document.getElementById("resultadoDicionario");

    box.style.display = "block" // Mostra a caixinha com a resposta

    // passo 3. verificando se existe com o has()
    if (meuDicionario.has(busca)) {
        // passo 4. se tiver eu recupero com o get()
        let definicao = meuDicionario.get(busca);

        box.innerHTML = `✅ <strong>${busca.toUpperCase()}</strong>:<br>${definicao}`;
        box.style.backgroundColor = "#ffeaa7"
    } else {
        box.innerHTML = `❌ A palavra "${busca}" não foi encontrada!`
        box.style.backgroundColor = "#ff7675"; // Vermelho (Erro)
    }
}