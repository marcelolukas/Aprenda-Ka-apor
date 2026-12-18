import {
  DrawingUtils,
  FilesetResolver,
  HolisticLandmarker,
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.mjs";

// Guarda a Promise de inicialização para que o modelo, que é pesado, seja
// carregado somente uma vez mesmo se a função abaixo for chamada novamente.
let promessaHolistic = null;

async function criarHolisticLandmarker() {
  // Localiza os arquivos WebAssembly usados pelo MediaPipe no navegador.
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm",
  );

  // Cria o detector no modo VIDEO, necessário para processar os frames da
  // webcam continuamente. O delegate GPU acelera esse processamento.
  const holisticLandmarker = await HolisticLandmarker.createFromOptions(
    vision,
    {
      baseOptions: {
        modelAssetPath:
          "https://storage.googleapis.com/mediapipe-models/holistic_landmarker/holistic_landmarker/float16/latest/holistic_landmarker.task",
        delegate: "GPU",
      },
      runningMode: "VIDEO",
    },
  );

  console.log("HolisticLandmarker carregado e pronto!");
  return holisticLandmarker;
}

export function obterHolisticLandmarker() {
  // Na primeira chamada, começa o download e a criação do detector. Nas
  // chamadas seguintes, devolve a mesma Promise e evita carregar outro modelo.
  if (!promessaHolistic) {
    promessaHolistic = criarHolisticLandmarker().catch((erro) => {
      // Permite uma nova tentativa caso o download ou a inicialização falhe.
      promessaHolistic = null;
      throw erro;
    });
  }

  return promessaHolistic;
}

// Estas classes também são usadas no módulo responsável pela webcam para
// desenhar os pontos e acessar as conexões oficiais de mãos, corpo e rosto.
export { DrawingUtils, HolisticLandmarker };
