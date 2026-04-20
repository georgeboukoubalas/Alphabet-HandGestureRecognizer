// motion.js — STABLE LOW-FPS VERSION (FIXED)

(function () {

  const CFG = {
    BUFFER_SIZE: 30,
    MIN_FRAMES: 8,

    MIN_TOTAL_DX_FOR_Z: 0.04,
    MIN_TOTAL_DY_FOR_J: 0.04,

    MIN_CURVATURE_FOR_J: 0.006,
    MIN_Z_TURNS: 2
  };

  const buf = [];

  function tip(lm) {
    return lm?.[8] ? { x: lm[8].x, y: lm[8].y } : null;
  }

  function reset() {
    buf.length = 0;
  }

  // light smoothing only (important fix)
  function push(p) {
    if (buf.length > 0) {
      const last = buf[buf.length - 1];

      // LESS smoothing (fix lag issue)
      p.x = last.x * 0.6 + p.x * 0.4;
      p.y = last.y * 0.6 + p.y * 0.4;
    }

    buf.push(p);
    if (buf.length > CFG.BUFFER_SIZE) buf.shift();
  }

  function total() {
    if (buf.length < 2) return { dx: 0, dy: 0 };
    return {
      dx: buf[buf.length - 1].x - buf[0].x,
      dy: buf[buf.length - 1].y - buf[0].y
    };
  }

  function curvature() {
    if (buf.length < 3) return 0;

    let sum = 0;
    let count = 0;

    for (let i = 1; i < buf.length - 1; i++) {
      const a = buf[i - 1], b = buf[i], c = buf[i + 1];

      const v1x = b.x - a.x;
      const v1y = b.y - a.y;
      const v2x = c.x - b.x;
      const v2y = c.y - b.y;

      const len1 = Math.hypot(v1x, v1y);
      const len2 = Math.hypot(v2x, v2y);

      if (len1 < 1e-6 || len2 < 1e-6) continue;

      const dot = Math.max(-1, Math.min(1,
        (v1x * v2x + v1y * v2y) / (len1 * len2)
      ));

      sum += Math.acos(dot);
      count++;
    }

    return count ? sum / count : 0;
  }

  function detectJ() {
    if (buf.length < CFG.MIN_FRAMES) return false;

    const { dy } = total();
    const curv = curvature();

    // MUST be downward + curved path
    return (
      dy > CFG.MIN_TOTAL_DY_FOR_J &&
      curv > CFG.MIN_CURVATURE_FOR_J
    );
  }

  function detectZ() {
    if (buf.length < CFG.MIN_FRAMES) return false;

    let turns = 0;
    let lastSign = 0;

    for (let i = 1; i < buf.length; i++) {
      const dx = buf[i].x - buf[i - 1].x;
      const sign = Math.sign(dx);

      if (sign !== 0 && lastSign !== 0 && sign !== lastSign) {
        turns++;
      }

      if (sign !== 0) lastSign = sign;
    }

    const { dx } = total();

    return (
      turns >= CFG.MIN_Z_TURNS &&
      Math.abs(dx) > CFG.MIN_TOTAL_DX_FOR_Z
    );
  }

  // SAFE hook (prevents multiple overwrites)
  let hooked = false;

  const interval = setInterval(() => {

    if (!window.hands || hooked) return;

    const original = window.hands.onResults.bind(window.hands);

    window.hands.onResults((results) => {

      if (results.multiHandLandmarks?.length) {

        const lm = results.multiHandLandmarks[0];
        const p = tip(lm);

        if (p) push(p);

        if (detectJ()) {
          document.getElementById("letter-char").textContent = "J";
          document.getElementById("letter-score").textContent = "Motion J";
          reset();
        }

        if (detectZ()) {
          document.getElementById("letter-char").textContent = "Z";
          document.getElementById("letter-score").textContent = "Motion Z";
          reset();
        }
      }

      original(results);
    });

    hooked = true;
    clearInterval(interval);

  }, 100);

})();