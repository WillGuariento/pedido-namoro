const btnSim = document.getElementById("btn-sim");
const btnNao = document.getElementById("btn-nao");
const personagem = document.getElementById("personagem");
const telaInicial = document.getElementById("tela-inicial");
const telaFinal = document.getElementById("tela-final");
const btnVoltar = document.getElementById("btn-voltar");
const coracoesContainer = document.getElementById("coroacoes");
const botoesContainer = document.querySelector(".botoes");

let contadorNao = 0;

// Clicar no "NÃO"
btnNao.addEventListener("click", () => {
  contadorNao++;
  botoesContainer.classList.add("crescendo");

  // Posição centralizada do SIM
  btnSim.style.position = "absolute";
  btnSim.style.left = "50%";
  btnSim.style.top = "50%";
  btnSim.style.transform = `translate(-50%, -50%) scale(${1 + contadorNao * 0.5})`;

  // Mudar imagem do personagem
  if (contadorNao === 1) {
    personagem.src = "img/triste.gif";
  } else if (contadorNao === 2) {
    personagem.src = "img/triste.gif";
  } else if (contadorNao >= 3) {
    personagem.src = "img/triste.gif";
    btnSim.classList.add("grande");
    btnNao.classList.add("sumir");
  }
});

// Clicar no "SIM"
btnSim.addEventListener("click", () => {
  telaInicial.classList.add("hidden");
  telaFinal.classList.remove("hidden");
  gerarCorações();
});

btnVoltar.addEventListener("click", () => {
  telaFinal.classList.add("hidden");
  telaInicial.classList.remove("hidden");
  personagem.src = "img/banguela.gif";
  contadorNao = 0;
  btnNao.disabled = false;
  coracoesContainer.innerHTML = "";

  // Resetar layout dos botões
  botoesContainer.classList.remove("crescendo");
  btnSim.classList.remove("grande");
  btnNao.classList.remove("sumir");

  // Resetar o estilo do botão SIM para o estado inicial
  btnSim.style.position = "relative";
  btnSim.style.left = "auto";
  btnSim.style.top = "auto";
  btnSim.style.transform = "none";
  btnSim.style.zIndex = "2";

  // Resetar também o botão NÃO
  btnNao.style.opacity = "1";
  btnNao.style.transform = "none";
  btnNao.style.pointerEvents = "auto";

  // Garantir centralização no container
  botoesContainer.style.display = "flex";
  botoesContainer.style.justifyContent = "center";
  botoesContainer.style.alignItems = "center";
  botoesContainer.style.gap = "25px";
});


// // Botão de voltar
// btnVoltar.addEventListener("click", () => {
//   telaFinal.classList.add("hidden");
//   telaInicial.classList.remove("hidden");
//   personagem.src = "img/feliz1.gif";
//   contadorNao = 0;
//   btnNao.disabled = false;
//   coracoesContainer.innerHTML = "";

//   // Resetar layout dos botões
//   botoesContainer.classList.remove("crescendo");
//   btnSim.classList.remove("grande");
//   btnNao.classList.remove("sumir");
//   btnSim.style.position = "relative";
//   btnSim.style.transform = "scale(1)";
// });

// Efeito dos corações
function gerarCorações() {
  for (let i = 0; i < 15; i++) {
    const coracao = document.createElement("div");
    coracao.classList.add("coracao");
    coracao.innerHTML = "💖";
    coracao.style.left = Math.random() * 100 + "vw";
    coracao.style.top = "100vh";
    coracao.style.animationDelay = Math.random() * 1 + "s";
    coracoesContainer.appendChild(coracao);

    setTimeout(() => {
      coracao.remove();
    }, 4000);
  }
}
