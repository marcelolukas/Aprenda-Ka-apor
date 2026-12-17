const video = document.getElementById("webcam");
const btnIniciar = document.getElementById("btn-iniciar");
const btnParar = document.getElementById("btn-parar");

let streamAtual = null;

btnIniciar.addEventListener("click", async () => {
  try {
    streamAtual = await navigator.mediaDevices.getUserMedia({ video: true });

    video.srcObeject = streamAtual;
    video.style.display = "block"; // Passa ocupar o espaço ao aparecer na tela;
  } catch (erro) {
    console.error("Erro ou permissão negada:", erro);
  }
});

btnParar.addEventListener("click", () => {
  if (streamAtual) {
    streamAtual.getTracks().foreach((track) => track.stop());
    video.srcObeject = null;
    video.style.display = "none"; //Volta a esconder e libera o espaço
  }
});
