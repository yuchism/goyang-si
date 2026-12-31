/* 눈고양이 조각상을 누르면 귀가 쫑긋하고, 발자국과 등불빛이 잠깐 나타난다.
   기존 낮·밤 그림을 그대로 쓰고 효과만 캔버스에 얹는다 (tasks/plaza-snowcat-tap.md). */
export function makeSnowcatTap(cfg, { RM }) {
  const P = cfg.snowcatTap;
  let tappedAt = -1e9;
  const tap = (p, x, y, t) => {
    const im = p.im[0];
    if (RM || !im.naturalWidth)
      return false;
    const [px, py] = p.at, w = im.naturalWidth, h = im.naturalHeight;
    const [left, top, right, bottom] = P.hit;
    if (x < px + w * left || x > px + w * right || y < py + h * top || y > py + h * bottom)
      return false;
    tappedAt = t;
    return true;
  };
  const paw = (g, x, y, size, alpha) => {
    g.save();
    g.translate(x, y);
    g.rotate(-0.25);
    g.globalAlpha = alpha;
    g.fillStyle = '#617689';
    g.beginPath();
    g.ellipse(0, 3, size * 0.42, size * 0.33, 0, 0, 7);
    g.fill();
    for (const [dx, dy] of [[-0.44, -0.38], [0, -0.6], [0.44, -0.38]]) {
      g.beginPath();
      g.ellipse(dx * size, dy * size, size * 0.14, size * 0.19, 0, 0, 7);
      g.fill();
    }
    g.restore();
  };
  const draw = (g, p, drawBase, t) => {
    const u = t - tappedAt, active = !RM && u >= 0 && u < P.sec;
    if (active && u < P.earSec) {
      const im = p.im[0], [x, y] = p.at;
      const lift = Math.sin(Math.PI * u / P.earSec) * P.earStretch;
      g.save();
      g.translate(x + im.naturalWidth / 2, y + im.naturalHeight);
      g.scale(1, 1 + lift);
      g.translate(-x - im.naturalWidth / 2, -y - im.naturalHeight);
      drawBase(p);
      g.restore();
    }
    else
      drawBase(p);
    if (!active)
      return;
    const [x, y] = p.at;
    for (let i = 0; i < P.paws.length; i++) {
      const age = u - i * P.pawDelay;
      if (age < 0 || age > P.pawLife)
        continue;
      const opacity = Math.min(1, age / 0.14) * Math.min(1, (P.pawLife - age) / 0.45) * P.pawAlpha;
      paw(g, x + P.paws[i][0], y + P.paws[i][1], P.pawSize, opacity);
    }
    const glow = Math.sin(Math.PI * u / P.sec) * (0.75 + 0.25 * Math.sin(u * 14) ** 2);
    for (const [lx, ly] of P.lanterns) {
      const cx = x + lx, cy = y + ly;
      const gr = g.createRadialGradient(cx, cy, 2, cx, cy, P.glowRadius);
      gr.addColorStop(0, `rgba(255,247,184,${0.85 * glow})`);
      gr.addColorStop(0.45, `rgba(255,213,113,${0.36 * glow})`);
      gr.addColorStop(1, 'rgba(255,213,113,0)');
      g.fillStyle = gr;
      g.beginPath();
      g.arc(cx, cy, P.glowRadius, 0, 7);
      g.fill();
    }
  };
  return { tap, draw };
}
