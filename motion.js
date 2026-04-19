// motion.js — tuned version

export const motion = {
  buffer: [],
  maxLength: 20,

  addPoint(x, y) {
    this.buffer.push({ x, y, t: performance.now() });
    if (this.buffer.length > this.maxLength) {
      this.buffer.shift();
    }
  },

  clear() {
    this.buffer = [];
  }
};

// Helper: get direction of movement
function delta(buffer) {
  if (buffer.length < 2) return { dx: 0, dy: 0 };
  const first = buffer[0];
  const last = buffer[buffer.length - 1];
  return { dx: last.x - first.x, dy: last.y - first.y };
}

// Detect J: down → right (real direction, not mirrored)
export function detectJ(buffer) {
  if (buffer.length < 8) return false;

  const { dx, dy } = delta(buffer);

  // J shape: mostly downward, slight rightward curve
  const down = dy > 0.10;      // more forgiving
  const right = dx > 0.05;     // small right movement allowed

  return down && right;
}

// Detect Z: right → left → right (zig-zag)
export function detectZ(buffer) {
  if (buffer.length < 10) return false;

  // Split buffer into thirds
  const third = Math.floor(buffer.length / 3);
  const A = buffer.slice(0, third);
  const B = buffer.slice(third, third * 2);
  const C = buffer.slice(third * 2);

  const dA = delta(A);
  const dB = delta(B);
  const dC = delta(C);

  // Real direction (not mirrored):
  // A: move right
  // B: move left
  // C: move right
  const right1 = dA.dx > 0.05;
  const left  = dB.dx < -0.05;
  const right2 = dC.dx > 0.05;

  return right1 && left && right2;
}