
const comecar = document.getElementById("comecar");
const game = document.getElementById("game");
const fugir = document.getElementById("fugir");
const final = document.getElementById("final");
const repetir = document.getElementById("repetir");
const somBotao = document.getElementById("som");

let somLigado = true;
let audioContext;
let tentativas = 0;

function iniciarAudio() {
  if (!audioContext) {
    audioContext = new (window.AudioContext || window.webkitAudioContext)();
  }
  if (audioContext.state === "suspended") {
    audioContext.resume();
  }
}

// Efeitos sonoros criados pelo próprio navegador
function tocarNota(frequencia, duracao = 0.2, tipo = "sine") {
  if (!somLigado) return;

  iniciarAudio();

  const oscilador = audioContext.createOscillator();
  const volume = audioContext.createGain();

  oscilador.type = tipo;
  oscilador.frequency.value = frequencia;

  volume.gain.setValueAtTime(0.15, audioContext.currentTime);
  volume.gain.exponentialRampToValueAtTime(
    0.001,
    audioContext.currentTime + duracao
  );

  oscilador.connect(volume);
  volume.connect(audioContext.destination);

  oscilador.start();
  oscilador.stop(audioContext.currentTime + duracao);
}

function risada() {
  [500, 700, 400, 800, 500, 900].forEach((nota, i) => {
    setTimeout(() => tocarNota(nota, 0.2, "square"), i * 180);
  });
}

function surpresaSonora() {
  [300, 450, 650, 900, 1200].forEach((nota, i) => {
    setTimeout(() => tocarNota(nota, 0.15), i * 120);
  });
}

comecar.addEventListener("click", () => {
  iniciarAudio();
  comecar.classList.add("hidden");
  game.classList.remove("hidden");
  surpresaSonora();
});

function moverBotao() {
  if (tentativas >= 6) {
    mostrarFinal();
    return;
  }

  tentativas++;

  const largura = window.innerWidth;
  const altura = window.innerHeight;

  const maxX = Math.max(10, largura - fugir.offsetWidth - 20);
  const maxY = Math.max(10, altura - fugir.offsetHeight - 20);

  fugir.style.position = "fixed";
  fugir.style.left = Math.random() * maxX + "px";
  fugir.style.top = Math.random() * maxY + "px";

  tocarNota(250 + tentativas * 100, 0.12, "square");

  if (tentativas === 3) {
    document.querySelector("#game p").textContent =
      "KKKK! O botão está fugindo de você! 😂";
  }
}

fugir.addEventListener("pointerenter", moverBotao);
fugir.addEventListener("click", moverBotao);

function mostrarFinal() {
  game.classList.add("hidden");
  fugir.style.position = "relative";
  fugir.style.left = "auto";
  fugir.style.top = "auto";

  final.classList.remove("hidden");

  document.getElementById("titulo").textContent = "SURPRESA!";
  document.getElementById("mensagem").textContent =
    "A pegadinha terminou!";

  risada();
}

repetir.addEventListener("click", () => {
  tentativas = 0;

  final.classList.add("hidden");
  comecar.classList.remove("hidden");

  document.getElementById("titulo").textContent =
    "UMA SURPRESA PARA VOCÊ!";

  document.getElementById("mensagem").textContent =
    "Você está preparado para descobrir algo incrível?";

  document.querySelector("#game p").textContent =
    "Você realmente acha que vai conseguir clicar? 😂";
});

somBotao.addEventListener("click", () => {
  somLigado = !somLigado;
  somBotao.textContent = somLigado
    ? "🔊 Som: ligado"
    : "🔇 Som: desligado";

  if (somLigado) {
    iniciarAudio();
    tocarNota(700);
  }
});
