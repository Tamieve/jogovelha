
// Selecionando os elementos do HTML
const celulas = document.querySelectorAll(".celula");
const mensagem = document.querySelector(".mensagem");
const botaoReiniciar = document.querySelector("#reiniciar");

// Variáveis do jogo
let jogadorAtual = "X";
let jogoAtivo = true;

// Combinações vencedoras
const combinacoesVencedoras = [
    [0, 1, 2],
    [3, 4, 5],
    [6, 7, 8],
    [0, 3, 6],
    [1, 4, 7],
    [2, 5, 8],
    [0, 4, 8],
    [2, 4, 6]
];

// Função para realizar uma jogada
function fazerJogada(evento) {

    const celula = evento.target;

    // Verifica se a casa está ocupada
    if (celula.textContent !== "" || !jogoAtivo) {
        return;
    }

    // Marca X ou O
    celula.textContent = jogadorAtual;

    // Verifica se alguém venceu
    verificarVencedor();

    // Troca o jogador
    if (jogoAtivo) {

        jogadorAtual = jogadorAtual === "X" ? "O" : "X";

        mensagem.textContent = "Vez do jogador: " + jogadorAtual;
    }
}

// Função para verificar o vencedor
function verificarVencedor() {

    for (let combinacao of combinacoesVencedoras) {

        const [a, b, c] = combinacao;

        if (
            celulas[a].textContent !== "" &&
            celulas[a].textContent === celulas[b].textContent &&
            celulas[a].textContent === celulas[c].textContent
        ) {

            mensagem.textContent = "Jogador " + jogadorAtual + " venceu! 🎉";

            jogoAtivo = false;

            return;
        }
    }

    // Verifica se houve empate
    const todasOcupadas = [...celulas].every(
        celula => celula.textContent !== ""
    );

    if (todasOcupadas) {

        mensagem.textContent = "Empate! 🤝";

        jogoAtivo = false;
    }
}

// Função para reiniciar o jogo
function reiniciarJogo() {

    celulas.forEach(celula => {
        celula.textContent = "";
    });

    jogadorAtual = "X";
    jogoAtivo = true;

    mensagem.textContent = "Vez do jogador: X";
}

// Eventos de clique
celulas.forEach(celula => {
    celula.addEventListener("click", fazerJogada);
});

// Evento do botão reiniciar
botaoReiniciar.addEventListener("click", reiniciarJogo);
