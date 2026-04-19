// script.js
import { aslList } from './gestures.js';
import { motion, detectJ, detectZ } from './motion.js';

const videoElement = document.getElementById('input-video');
const canvasElement = document.getElementById('output_canvas');
const canvasCtx = canvasElement.getContext('2d');

const letterCharEl = document.getElementById('letter-char');
const letterScoreEl = document.getElementById('letter-score');
const textContentEl = document.getElementById('text-content');
const charCountBadgeEl = document.getElementById('char-count-badge');
const fpsBadgeEl = document.getElementById('fps-badge');
const statusDotEl = document.getElementById('status-dot');
const statusTextEl = document.getElementById('status-text');

let translatedText = '';
let stableLetter = '';
let stableCount = 0;
const STABLE_THRESHOLD = 6;

let lastFrameTime = performance.now();
let fps = 0;

function setStatus(text, color) {
  statusTextEl.textContent = text;
  statusDotEl.style.backgroundColor = color;
}

function updateFPS() {
  const now = performance.now();
  const delta = now - lastFrameTime;
  lastFrameTime = now;
  fps = 1000 / delta;
  fpsBadgeEl.textContent = `${fps.toFixed(1)} FPS`;
}

function addLetter(letter) {
  translatedText += letter;
  textContentEl.textContent = translatedText;
  charCountBadgeEl.textContent = `${translatedText.length} chars`;
}

const hands = new Hands({
  locateFile: (file) => `https://cdn.jsdelivr.net/npm/@mediapipe/hands/${file}`
});

hands.setOptions({
  maxNumHands: 1,
  modelComplexity: 1,
  minDetectionConfidence: 0.7,
  minTrackingConfidence: 0.5
});

const GE = new fp.GestureEstimator(aslList);

hands.onResults((results) => {
  updateFPS();

  canvasCtx.save();
  canvasCtx.clearRect(0, 0, canvasElement.width, canvasElement.height);

  if (results.image) {
    canvasElement.width = results.image.width;
    canvasElement.height = results.image.height;
    canvasCtx.drawImage(results.image, 0, 0, canvasElement.width, canvasElement.height);
  }

  if (results.multiHandLandmarks && results.multiHandLandmarks.length > 0) {
    setStatus('Hand detected', '#34d399');

    const landmarks = results.multiHandLandmarks[0];

    drawConnectors(canvasCtx, landmarks, HAND_CONNECTIONS, { color: '#818cf8', lineWidth: 2 });
    drawLandmarks(canvasCtx, landmarks, { color: '#a5b4fc', lineWidth: 1 });

    const pixelLandmarks = landmarks.map(lm => [
      lm.x * canvasElement.width,
      lm.y * canvasElement.height,
      lm.z
    ]);

    const estimatedGestures = GE.estimate(pixelLandmarks, 7.5);

    // DEBUG OVERLAY
    canvasCtx.fillStyle = "rgba(0,0,0,0.6)";
    canvasCtx.fillRect(0, 0, 260, 120);
    canvasCtx.fillStyle = "#00ff99";
    canvasCtx.font = "16px JetBrains Mono";
    canvasCtx.fillText("GESTURES:", 10, 20);
    estimatedGestures.gestures.forEach((g, i) => {
      canvasCtx.fillText(`${g.name}: ${g.score.toFixed(2)}`, 10, 45 + i * 20);
    });

    let staticLetter = null;
    let staticScore = 0;

    if (estimatedGestures.gestures.length > 0) {
      const bestMatch = estimatedGestures.gestures.reduce((p, c) =>
        (p.score > c.score) ? p : c
      );
      staticLetter = bestMatch.name;
      staticScore = bestMatch.score;
    }

    let motionLetter = null;

    const indexTip = landmarks[8];
    const pinkyTip = landmarks[20];

    if (staticLetter === 'I' || staticLetter === 'J') {
      motion.addPoint(pinkyTip.x, pinkyTip.y);
      if (detectJ(motion.buffer)) {
        motionLetter = 'J';
        motion.clear();
      }
    } else if (staticLetter === 'D' || staticLetter === 'Z') {
      motion.addPoint(indexTip.x, indexTip.y);
      if (detectZ(motion.buffer)) {
        motionLetter = 'Z';
        motion.clear();
      }
    } else {
      motion.clear();
    }

    const finalLetter = motionLetter || staticLetter;

    if (finalLetter) {
      letterCharEl.textContent = finalLetter;
      letterScoreEl.textContent = motionLetter
        ? `Motion: ${finalLetter}`
        : `Confidence: ${(staticScore * 100).toFixed(1)}%`;

      if (finalLetter === stableLetter) {
        stableCount++;
      } else {
        stableLetter = finalLetter;
        stableCount = 1;
      }

      if (stableCount === STABLE_THRESHOLD) {
        addLetter(finalLetter);
      }
    } else {
      letterCharEl.textContent = '—';
      letterScoreEl.textContent = 'Detecting…';
      stableLetter = '';
      stableCount = 0;
      motion.clear();
    }
  } else {
    setStatus('No hand detected', '#f87171');
    letterCharEl.textContent = '—';
    letterScoreEl.textContent = 'Waiting for hand…';
    stableLetter = '';
    stableCount = 0;
    motion.clear();
  }

  canvasCtx.restore();
});

const cameraUtils = new Camera(videoElement, {
  onFrame: async () => {
    await hands.send({ image: videoElement });
  },
  width: 640,
  height: 480
});

setStatus('Initializing…', '#fbbf24');
cameraUtils.start().then(() => {
  setStatus('Camera live', '#34d399');
});