import {
  DrawingUtils,
  HolisticLandmarker,
  obterHolisticLandmarker,
} from "./holistic.js";

// Elementos da interface usados para abrir a câmera, exibir sua imagem e
// desenhar os pontos detectados sobre o vídeo.
const video = document.getElementById("webcam");
const btnIniciar = document.getElementById("btn-iniciar");
const btnFechar = document.getElementById("btn-fechar");
const canvas = document.getElementById("canvas-landmarks");
const ctx = canvas.getContext("2d");
const desenho = new DrawingUtils(ctx);

// Estado da câmera e da detecção. O animationId permite cancelar exatamente o
// próximo frame agendado quando a câmera for fechada.
let streamAtual = null;
let animationId = null;
let ultimoTempoVideo = -1;
let holisticLandmarker = null;

function ajustarCanvasAoVideo() {
  // O canvas precisa ter a mesma resolução interna do vídeo. Sem isso, os
  // landmarks seriam desenhados em posições ou proporções incorretas.
  canvas.width = video.videoWidth;
  canvas.height = video.videoHeight;
}

function desenharGrupo(landmarks, conexoes, cor) {
  // Cada item representa uma pessoa/mão detectada. Primeiro desenha as linhas
  // entre os pontos e, em seguida, desenha os próprios pontos.
  for (const pontos of landmarks) {
    desenho.drawConnectors(pontos, conexoes, {
      color: cor,
      lineWidth: 3,
    });
    desenho.drawLandmarks(pontos, {
      color: cor,
      radius: 2,
    });
  }
}

function desenharResultados(resultados) {
  // Apaga os landmarks do frame anterior antes de desenhar os atuais.
  ctx.clearRect(0, 0, canvas.width, canvas.height);
  // Corpo, mão esquerda e mão direita usam conexões e cores diferentes para
  // facilitar a visualização dos resultados.
  desenharGrupo(
    resultados.poseLandmarks,
    HolisticLandmarker.POSE_CONNECTIONS,
    "#fed859",
  );
  desenharGrupo(
    resultados.leftHandLandmarks,
    HolisticLandmarker.HAND_CONNECTIONS,
    "#00ff88",
  );
  desenharGrupo(
    resultados.rightHandLandmarks,
    HolisticLandmarker.HAND_CONNECTIONS,
    "#00c8ff",
  );

  // Para o rosto, desenha apenas os contornos. Isso evita preencher a imagem
  // com todos os centenas de pontos da malha facial.
  for (const pontos of resultados.faceLandmarks) {
    desenho.drawConnectors(pontos, HolisticLandmarker.FACE_LANDMARKS_CONTOURS, {
      color: "#ffffff",
      lineWidth: 1,
    });
  }

  console.log(resultados.rightHandLandmarks[0]?.[0]);
}

function loopDeteccao() {
  // O frame que chamou esta função já foi executado; por isso seu ID deixa de
  // representar uma animação pendente.
  animationId = null;

  // Não continua o ciclo se a câmera foi fechada ou o modelo não foi criado.
  if (!streamAtual || !holisticLandmarker) return;

  // requestAnimationFrame pode executar mais vezes do que a câmera produz
  // imagens. A comparação com currentTime evita processar o mesmo frame duas
  // vezes e gastar processamento sem necessidade.
  if (
    video.readyState >= video.HAVE_CURRENT_DATA &&
    video.currentTime !== ultimoTempoVideo
  ) {
    ultimoTempoVideo = video.currentTime;

    try {
      // Envia o frame atual ao MediaPipe. O timestamp em milissegundos é
      // obrigatório no modo VIDEO. O callback recebe os landmarks encontrados.
      holisticLandmarker.detectForVideo(
        video,
        performance.now(),
        desenharResultados,
      );
    } catch (erro) {
      // Evita uma repetição infinita de erros caso a detecção falhe.
      console.error("Erro durante a detecção dos movimentos:", erro);
      pararDeteccao();
      return;
    }
  }

  // Agenda a próxima verificação somente depois de terminar o frame atual.
  animationId = requestAnimationFrame(loopDeteccao);
}

function pararDeteccao() {
  // Cancela o próximo frame já agendado, caso exista.
  if (animationId !== null) {
    cancelAnimationFrame(animationId);
    animationId = null;
  }

  // Prepara o estado para uma futura reabertura e remove os últimos pontos.
  ultimoTempoVideo = -1;
  ctx.clearRect(0, 0, canvas.width, canvas.height);
}

function encerrarCamera() {
  pararDeteccao();

  if (streamAtual) {
    // Parar todas as tracks libera de fato o dispositivo e apaga o indicador
    // de câmera em uso exibido pelo navegador.
    streamAtual.getTracks().forEach((track) => track.stop());
    streamAtual = null;
  }

  // Desconecta o fluxo do vídeo e restaura a interface inicial.
  video.pause();
  video.srcObject = null;
  video.classList.remove("ativo");
  canvas.classList.remove("ativo");
  btnFechar.classList.remove("ativo");
}

btnIniciar.addEventListener("click", async () => {
  // Impede a abertura de uma segunda captura enquanto já existe uma ativa.
  if (streamAtual) return;

  // Evita cliques repetidos durante o carregamento do modelo e da permissão.
  btnIniciar.disabled = true;

  try {
    // Primeiro garante que o detector esteja pronto; depois solicita acesso à
    // webcam. As duas operações são assíncronas e podem demorar na primeira vez.
    holisticLandmarker = await obterHolisticLandmarker();
    streamAtual = await navigator.mediaDevices.getUserMedia({
      video: true,
      audio: false,
    });

    video.srcObject = streamAtual;
    // Aguarda o vídeo realmente começar antes de consultar suas dimensões.
    await video.play();

    ajustarCanvasAoVideo();
    // As classes controlam a exibição do vídeo, canvas e botão de fechar.
    video.classList.add("ativo");
    canvas.classList.add("ativo");
    btnFechar.classList.add("ativo");

    // Esta é a chamada inicial; as próximas são agendadas dentro do próprio loop.
    animationId = requestAnimationFrame(loopDeteccao);
  } catch (erro) {
    encerrarCamera();
    console.error("Erro ao iniciar a câmera ou o detector:", erro);
    alert(
      "Erro ao iniciar a câmera. Verifique a permissão e se ela não está em uso.",
    );
  } finally {
    btnIniciar.disabled = false;
  }
});

btnFechar.addEventListener("click", (evento) => {
  // Evita que o clique acione algum elemento pai e encerra câmera e detecção.
  evento.stopPropagation();
  encerrarCamera();
});

// Também libera a câmera se a página for fechada, recarregada ou deixada.
window.addEventListener("pagehide", encerrarCamera);
