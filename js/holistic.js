import {
  FilesetResolver,
  HolisticLandmarker,
  DrawingUtils,
} from "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/vision_bundle.mjs";

let holisticLandmarker;

async function iniciarHolistic() {
  const vision = await FilesetResolver.forVisionTasks(
    "https://cdn.jsdelivr.net/npm/@mediapipe/tasks-vision/wasm",
  );

  holisticLandmarker = await HolisticLandmarker.createFromOptions(vision, {
    baseOptions: {
      modelAssetPath:
        "https://storage.googleapis.com/mediapipe-models/holistic_landmarker/holistic_landmarker/float16/latest/holistic_landmarker.task",
      delegate: "GPU",
    },
    runningMode: "VIDEO",
  });

  console.log("HolisticLandmarker carregado e pronto!");

  return holisticLandmarker;
}

async function obterHolisticLandmarker() {
  if (!holisticLandmarker) {
    await iniciarHolistic();
  }

  return holisticLandmarker;
}

export { DrawingUtils, HolisticLandmarker, obterHolisticLandmarker };
