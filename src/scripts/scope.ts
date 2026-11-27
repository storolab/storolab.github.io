/**
 * Oszilloskop auf der Startseite.
 * Jede Kategorie ist ein Kanal mit eigener Signalform. Die Maus wirkt als Tastkopf.
 */

type Shape = 'square' | 'saw' | 'sine' | 'triangle' | 'pulse';

interface Channel {
  color: string; // Name der Kanalfarbe, z. B. "blue"
  signal: Shape;
}

interface Live extends Channel {
  rgb: string;
  freq: number;
  speed: number;
  phase: number;
}

const TAU = Math.PI * 2;
const frac = (v: number) => v - Math.floor(v);

function wave(shape: Shape, x: number): number {
  switch (shape) {
    case 'square':
      return Math.tanh(Math.sin(TAU * x) * 9);
    case 'saw': {
      const f = frac(x);
      // steile, aber nicht senkrechte Rückflanke
      return f < 0.92 ? (f / 0.92) * 2 - 1 : 1 - ((f - 0.92) / 0.08) * 2;
    }
    case 'triangle':
      return 1 - 4 * Math.abs(frac(x + 0.25) - 0.5);
    case 'pulse': {
      const f = frac(x);
      return f < 0.08 ? 1 : -0.6;
    }
    case 'sine':
    default:
      return Math.sin(TAU * x) + 0.08 * Math.sin(TAU * x * 7.3) + 0.04 * Math.sin(TAU * x * 13.1);
  }
}

export function mountScope(canvas: HTMLCanvasElement, channels: Channel[]): void {
  const ctx = canvas.getContext('2d');
  if (!ctx) return;

  const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
  const presets: Record<Shape, { freq: number; speed: number }> = {
    square: { freq: 3.2, speed: 0.05 },
    saw: { freq: 4.1, speed: -0.07 },
    sine: { freq: 2.4, speed: 0.09 },
    triangle: { freq: 3.6, speed: 0.06 },
    pulse: { freq: 5, speed: 0.04 },
  };

  let live: Live[] = [];
  let colors = { grid: '', dark: true };
  let w = 0;
  let h = 0;
  let dpr = 1;
  let raf = 0;
  let visible = true;
  let start = performance.now();
  const pointer = { x: -9999, y: -9999, strength: 0, target: 0 };

  function readColors(): void {
    const cs = getComputedStyle(canvas);
    colors = {
      grid: cs.getPropertyValue('--rule').trim() || '#222d4a',
      dark: document.documentElement.dataset.theme !== 'light',
    };
    live = channels.map((c, i) => ({
      ...c,
      rgb: cs.getPropertyValue(`--ch-${c.color}`).trim() || '#5c8dff',
      freq: presets[c.signal].freq,
      speed: presets[c.signal].speed,
      phase: i * 0.37,
    }));
  }

  function resize(): void {
    const rect = canvas.getBoundingClientRect();
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    w = rect.width;
    h = rect.height;
    canvas.width = Math.round(w * dpr);
    canvas.height = Math.round(h * dpr);
    ctx!.setTransform(dpr, 0, 0, dpr, 0, 0);
  }

  function drawGrid(): void {
    const c = ctx!;
    const cols = 10;
    const rows = 8;
    const cw = w / cols;
    const rh = h / rows;
    c.save();
    c.strokeStyle = colors.grid;
    c.globalAlpha = colors.dark ? 0.55 : 0.8;
    c.lineWidth = 1;
    c.beginPath();
    for (let i = 1; i < cols; i++) {
      const x = Math.round(i * cw) + 0.5;
      c.moveTo(x, 0);
      c.lineTo(x, h);
    }
    for (let j = 1; j < rows; j++) {
      const y = Math.round(j * rh) + 0.5;
      c.moveTo(0, y);
      c.lineTo(w, y);
    }
    c.stroke();

    // Feinteilung auf den Mittelachsen
    c.globalAlpha = colors.dark ? 0.8 : 1;
    c.beginPath();
    const cx = Math.round(w / 2) + 0.5;
    const cy = Math.round(h / 2) + 0.5;
    for (let i = 0; i < cols * 5; i++) {
      const x = Math.round((i * cw) / 5) + 0.5;
      c.moveTo(x, cy - 3);
      c.lineTo(x, cy + 3);
    }
    for (let j = 0; j < rows * 5; j++) {
      const y = Math.round((j * rh) / 5) + 0.5;
      c.moveTo(cx - 3, y);
      c.lineTo(cx + 3, y);
    }
    c.stroke();
    c.restore();
  }

  function draw(now: number): void {
    const c = ctx!;
    const t = reduced ? 0 : (now - start) / 1000;
    // Einmaliger Sweep beim Laden
    const sweepRaw = reduced ? 1 : Math.min(1, t / 1.6);
    const sweep = 1 - Math.pow(1 - sweepRaw, 3);
    const limit = sweep * w;

    pointer.strength += (pointer.target - pointer.strength) * 0.08;

    c.clearRect(0, 0, w, h);
    drawGrid();

    const n = live.length;
    const top = h * 0.3;
    const bottom = h * 0.86;
    const lane = n > 1 ? (bottom - top) / (n - 1) : 0;
    const amp = Math.min(h * 0.075, 56);
    const step = Math.max(1.5, w / 700);
    const sigma = Math.max(90, w * 0.08);

    c.save();
    c.globalCompositeOperation = colors.dark ? 'lighter' : 'source-over';
    c.lineJoin = 'round';
    c.lineCap = 'round';

    live.forEach((ch, i) => {
      const base = n > 1 ? top + i * lane : h * 0.6;
      const path = new Path2D();
      let headY = base;
      for (let x = 0; x <= limit; x += step) {
        const u = x / w;
        const near = Math.exp(-((x - pointer.x) ** 2) / (2 * sigma * sigma)) * pointer.strength;
        const nearY = Math.exp(-((base - pointer.y) ** 2) / (2 * (lane || h) ** 2));
        const probe = near * nearY;
        const v = wave(ch.signal, u * ch.freq * (1 + probe * 0.35) + ch.phase + t * ch.speed);
        const jitter = probe * Math.sin(x * 0.21 + t * 22) * 0.18;
        const y = base - (v + jitter) * amp * (1 + probe * 0.9);
        if (x === 0) path.moveTo(x, y);
        else path.lineTo(x, y);
        headY = y;
      }

      if (colors.dark) {
        c.strokeStyle = ch.rgb;
        c.globalAlpha = 0.16;
        c.lineWidth = 8;
        c.stroke(path);
        c.globalAlpha = 0.35;
        c.lineWidth = 3.5;
        c.stroke(path);
      }
      c.globalAlpha = colors.dark ? 0.95 : 0.9;
      c.lineWidth = 1.6;
      c.strokeStyle = ch.rgb;
      c.stroke(path);

      // Leuchtpunkt am Strahlkopf während des Sweeps
      if (sweepRaw < 1) {
        c.globalAlpha = 1;
        c.fillStyle = ch.rgb;
        c.beginPath();
        c.arc(limit, headY, 3, 0, TAU);
        c.fill();
        c.globalAlpha = 0.25;
        c.beginPath();
        c.arc(limit, headY, 12, 0, TAU);
        c.fill();
      }
    });
    c.restore();

    // Cursor-Linie des Tastkopfs
    if (pointer.strength > 0.02) {
      c.save();
      c.globalAlpha = 0.35 * pointer.strength;
      c.strokeStyle = colors.dark ? '#e8ecf5' : '#0e1528';
      c.setLineDash([3, 5]);
      c.beginPath();
      c.moveTo(Math.round(pointer.x) + 0.5, 0);
      c.lineTo(Math.round(pointer.x) + 0.5, h);
      c.stroke();
      c.restore();
    }
  }

  function loop(now: number): void {
    draw(now);
    if (!reduced && visible && !document.hidden) raf = requestAnimationFrame(loop);
    else raf = 0;
  }

  function kick(): void {
    if (!raf && !reduced) raf = requestAnimationFrame(loop);
  }

  readColors();
  resize();

  if (reduced) {
    draw(performance.now());
  } else {
    start = performance.now();
    kick();
  }

  new ResizeObserver(() => {
    resize();
    if (reduced) draw(performance.now());
  }).observe(canvas);

  new IntersectionObserver(([entry]) => {
    visible = entry?.isIntersecting ?? true;
    if (visible) kick();
  }).observe(canvas);

  document.addEventListener('visibilitychange', () => !document.hidden && kick());

  window.addEventListener('themechange', () => {
    readColors();
    if (reduced) draw(performance.now());
  });

  if (!reduced) {
    const host = canvas.parentElement ?? canvas;
    host.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      pointer.x = e.clientX - r.left;
      pointer.y = e.clientY - r.top;
      pointer.target = 1;
    });
    host.addEventListener('pointerleave', () => {
      pointer.target = 0;
    });
  }
}
