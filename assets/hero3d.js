/* 3D data sphere for the hero, plus the tilt that follows the mouse on each project panel. */
{
  const canvas = document.getElementById('sphere');
  const reduce = window.matchMedia('(prefers-reduced-motion: reduce)');
  const N = 700, golden = Math.PI * (3 - Math.sqrt(5));
  const rand = (i, a, b) => { const s = Math.sin(i * a) * b; return s - Math.floor(s); };
  const pts = [];
  for (let i = 0; i < N; i++) {
    const y = 1 - (i / (N - 1)) * 2, r = Math.sqrt(1 - y * y), th = golden * i, j = 1 + rand(i, 12.9898, 43758.5453) * 0.06;
    pts.push([Math.cos(th) * r * j, y * j, Math.sin(th) * r * j]);
  }
  const dust = Array.from({ length: 90 }, (_, i) => [rand(i, 78.233, 43758.5453), rand(i, 39.425, 24634.6345), 0.3 + (i % 5) * 0.25]);
  const hubs = [[0.62, 0.55, 0.56, 'SQL'], [-0.7, 0.3, 0.64, 'PYTHON'], [0.15, -0.8, 0.58, 'BIGQUERY'],
    [-0.4, -0.45, -0.8, 'SHOPIFY API'], [0.8, -0.2, -0.56, 'A/B TESTING'], [-0.1, 0.9, -0.42, 'SCIKIT-LEARN']];
  let rot = 0, tilt = 0.25, targetTilt = 0.25, spin = 0, dpr = 1, raf = 0;

  const dark = () => {
    const t = document.documentElement.dataset.theme;
    return t ? t === 'dark' : window.matchMedia('(prefers-color-scheme: dark)').matches;
  };
  const project = ([x0, y0, z0], cx, cy, R) => {
    const cr = Math.cos(rot), sr = Math.sin(rot), x1 = x0 * cr + z0 * sr, z1 = -x0 * sr + z0 * cr;
    const ct = Math.cos(tilt), st = Math.sin(tilt), y2 = y0 * ct - z1 * st, z2 = y0 * st + z1 * ct, s = 3 / (3 + z2);
    return [cx + x1 * R * s, cy + y2 * R * s, z2, s];
  };
  const resize = () => {
    if (!canvas) return;
    dpr = Math.min(window.devicePixelRatio || 1, 2);
    canvas.width = Math.max(1, canvas.clientWidth * dpr);
    canvas.height = Math.max(1, canvas.clientHeight * dpr);
    draw();
  };
  function draw() {
    if (!canvas) return;
    const g = canvas.getContext('2d'), W = canvas.width, H = canvas.height, d = dpr, night = dark();
    g.clearRect(0, 0, W, H);
    const t = performance.now() / 1000;
    g.fillStyle = night ? 'rgba(185,162,255,0.35)' : 'rgba(124,58,237,0.28)';
    for (const [u, v, sp] of dust) {
      const x = ((u + (reduce.matches ? 0 : t * 0.006 * sp)) % 1) * W;
      g.fillRect(x, v * H, 2 * d, 2 * d);
    }
    const cx = W / 2, cy = H / 2 - 14 * d, R = Math.min(W, H) * 0.33;
    g.strokeStyle = night ? 'rgba(185,162,255,0.3)' : 'rgba(99,102,241,0.25)'; g.lineWidth = d;
    g.beginPath(); g.ellipse(cx, cy, R * 1.32, R * 0.36, -0.25, 0, Math.PI * 2); g.stroke();
    g.beginPath(); g.ellipse(cx, cy, R * 1.18, R * 0.5, 0.5, 0, Math.PI * 2); g.stroke();
    const proj = pts.map((p) => project(p, cx, cy, R)).sort((a, b) => b[2] - a[2]);
    for (const [x, y, z, s] of proj) {
      const f = (1 - z) / 2;
      const r = Math.round(124 + (59 - 124) * (1 - f)), gg = Math.round(58 + (130 - 58) * (1 - f)), b = Math.round(237 + (246 - 237) * (1 - f));
      g.fillStyle = `rgba(${r},${gg},${b},${0.25 + 0.65 * f})`;
      g.beginPath(); g.arc(x, y, (1.1 + 1.6 * f) * s * d, 0, Math.PI * 2); g.fill();
    }
    const hp = hubs.map((h) => { const n = Math.hypot(h[0], h[1], h[2]); return [...project([h[0] / n * 1.08, h[1] / n * 1.08, h[2] / n * 1.08], cx, cy, R), h[3]]; });
    g.strokeStyle = night ? 'rgba(185,162,255,0.4)' : 'rgba(79,70,229,0.35)';
    for (let i = 0; i < hp.length; i++) for (let j = i + 1; j < hp.length; j++) {
      if ((i + j) % 2) continue;
      g.beginPath(); g.moveTo(hp[i][0], hp[i][1]); g.lineTo(hp[j][0], hp[j][1]); g.stroke();
    }
    g.font = `700 ${11 * d}px "JetBrains Mono", monospace`;
    for (const [x, y, z, s, label] of hp) {
      const front = z < 0.2;
      g.fillStyle = front ? (night ? '#b9a2ff' : '#4f46e5') : 'rgba(79,70,229,0.35)';
      g.beginPath(); g.arc(x, y, 5 * d * s, 0, Math.PI * 2); g.fill();
      if (!front) continue;
      const tw = g.measureText(label).width + 14 * d;
      const lx = x + 9 * d + tw > W ? x - 9 * d - tw : x + 9 * d;
      g.fillStyle = night ? 'rgba(21,26,46,0.92)' : 'rgba(255,255,255,0.92)';
      g.strokeStyle = night ? '#3a4166' : '#c7cbe0';
      g.beginPath();
      if (g.roundRect) g.roundRect(lx, y - 11 * d, tw, 22 * d, 5 * d); else g.rect(lx, y - 11 * d, tw, 22 * d);
      g.fill(); g.stroke();
      g.fillStyle = night ? '#e8eaf4' : '#2b3045';
      g.fillText(label, lx + 7 * d, y + 4 * d);
      g.strokeStyle = night ? 'rgba(185,162,255,0.4)' : 'rgba(79,70,229,0.35)';
    }
  }
  const loop = () => {
    cancelAnimationFrame(raf);
    if (reduce.matches) { draw(); return; }
    const step = () => {
      rot += 0.0035 + spin * 0.02; spin *= 0.95; tilt += (targetTilt - tilt) * 0.05;
      draw();
      raf = requestAnimationFrame(step);
    };
    raf = requestAnimationFrame(step);
  };
  if (canvas) {
    canvas.parentElement.addEventListener('pointermove', (e) => {
      const r = canvas.getBoundingClientRect();
      targetTilt = 0.25 + ((e.clientY - r.top) / r.height - 0.5) * 0.6;
      spin = ((e.clientX - r.left) / r.width - 0.5) * 0.3;
      if (reduce.matches) { tilt = targetTilt; draw(); }
    });
    new ResizeObserver(resize).observe(canvas);
    reduce.addEventListener('change', loop);
    resize();
    loop();
  }

  /* panel tilt: follows the pointer while hovered */
  for (const card of document.querySelectorAll('.hud')) {
    card.addEventListener('pointermove', (e) => {
      if (reduce.matches) return;
      const r = card.getBoundingClientRect();
      const px = (e.clientX - r.left) / r.width - 0.5, py = (e.clientY - r.top) / r.height - 0.5;
      card.style.setProperty('--mx', `${(-py * 10).toFixed(2)}deg`);
      card.style.setProperty('--my', `${(px * 12).toFixed(2)}deg`);
    });
    card.addEventListener('pointerleave', () => { card.style.removeProperty('--mx'); card.style.removeProperty('--my'); });
  }
}
