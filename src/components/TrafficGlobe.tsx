import { memo, useEffect, useRef } from 'react';

// Natural Earth 110m land, sampled at 2° intervals. Each band stores pairs of
// land boundaries, so this globe needs neither a tile service nor WebGL.
const bands = `6,7,8,10;7,13,21,22;8,10,11,15,18,19;9,11,12,18,31,32;9,13,16,21,35,38,41,42;8,10,12,15,18,23,34,35,38,45;10,12,15,18,21,26,38,39,40,41,42,54;3,11,12,13,15,16,17,18,19,20,23,28,36,39,45,65;0,1,3,19,21,23,25,28,38,43,44,70;1,2,3,20,21,24,27,29,33,35,40,42,43,45,46,76;
3,20,25,26,29,31,43,45,46,82;4,21,25,27,32,33,45,48,49,81,83,85;5,7,11,22,26,30,48,51,53,83,88,89;13,25,28,32,47,48,51,53,55,87,92,93;14,28,29,35,49,51,57,90,96,98;15,29,30,37,51,52,53,54,55,97,101,102;16,38,55,102;19,38,40,41,58,105;19,37,38,39,42,43,61,74,75,109;20,40,41,42,63,68,69,74,75,76,77,80,82,112;
20,40,63,67,70,71,72,76,81,83,85,114,117,119;21,41,65,68,71,72,73,78,79,82,83,87,89,117;22,41,66,70,76,77,78,79,80,89,91,116,119,120,124,125;23,41,68,71,74,76,83,92,94,121,123,124,127,128;24,42,71,78,88,122,125,126,127,131;26,42,72,81,90,126,130,131;27,28,29,42,73,84,86,89,90,129;30,37,42,43,74,100,101,132;29,30,31,37,43,44,74,95,96,102,104,133;32,37,75,97,98,105,106,107,112,135,136,137;
34,38,45,46,75,99,101,110,115,137,138,139;35,39,42,43,47,49,76,101,102,111,118,125,127,134,135,136;11,12,36,40,42,44,51,52,77,103,104,112,119,125,129,135,136,137;38,44,78,105,106,112,121,125,131,137,144,145;42,47,79,107,108,111,123,126,134,140,145,146;45,47,79,108,109,110,124,127,135,136,137,141,146,148;46,47,52,55,81,110,112,114,126,128,139,142,148,149;49,59,82,114,127,128;51,60,84,114,129,130,139,140,151,152;51,63,85,87,88,89,92,114,137,138,139,141,147,149;
51,65,95,113,139,140,141,142,146,149;50,65,95,112,139,141,145,149,150,151;50,67,94,111,140,142,145,149,155,157;50,70,95,110,141,143,145,148,149,151,154,155,156,157,158,161;49,71,95,109,141,142,150,151,158,162;50,72,96,109,142,146,158,163,167,168;50,72,95,109,159,160,161,163;50,70,95,108,158,159;50,69,94,107,111,112,151,154,156,157;50,68,93,107,110,111,147,152,155,157;
52,67,92,105,107,110,145,152,153,156;52,66,91,102,106,108,142,154;51,65,90,100,104,107,138,154;51,63,90,99,103,105,135,153;50,60,88,97,101,103,133,151;49,58,87,95,131,148;47,57,86,92,129,145;46,55,85,90,126,142;45,53,83,87,124,128,132,139;44,50,121,122,129,135;
43,49,128,132;41,46,138,139;40,43,123,124,134,135;39,42,119,120,129,130;37,40,122,124;36,39;34,37;33,35;32,33;31,33`.split(';');
const rad = Math.PI / 180;
const land = bands.flatMap((row, i) => {
  const y = (83 - i * 2) * rad;
  const stops = row.split(',').map(Number);
  const n = Math.round(180 * Math.cos(y));
  const points = [];
  for (let j = 0; j < stops.length; j += 2) {
    for (let k = stops[j]; k < stops[j + 1]; k++) {
      const x = ((k + .5) / n * 360 - 180) * rad;
      points.push([Math.sin(x) * Math.cos(y), Math.cos(x) * Math.cos(y), Math.sin(y)]);
    }
  }
  return points;
});

function paint(ctx: CanvasRenderingContext2D, t: number) {
  const r = 124;
  const lon = 63 + Math.sin(t * .18) * 16;
  const sin = Math.sin(lon * rad), cos = Math.cos(lon * rad);
  const tilt = 19 * rad, a = Math.sin(tilt), b = Math.cos(tilt);
  ctx.clearRect(-160, -160, 320, 320);
  function dot(x: number, y: number, radius: number, fill: string | CanvasGradient) {
    ctx.beginPath(); ctx.arc(x, y, radius, 0, 2 * Math.PI); ctx.fillStyle = fill; ctx.fill();
  }
  const glow = ctx.createRadialGradient(0, 0, r - 2, 0, 0, 158);
  glow.addColorStop(0, '#237ff552'); glow.addColorStop(.32, '#237ff51f'); glow.addColorStop(1, '#237ff500');
  dot(0, 0, 158, glow);
  const sphere = ctx.createRadialGradient(0, 16, 12, 0, 3, 130);
  sphere.addColorStop(0, '#030e20'); sphere.addColorStop(.73, '#061b3b'); sphere.addColorStop(.92, '#093876'); sphere.addColorStop(1, '#327fdd');
  dot(0, 0, r, sphere);
  ctx.lineWidth = .9; ctx.strokeStyle = '#68bcffcc'; ctx.stroke();
  function project(lat: number, lng: number) {
    const p = lat * rad, q = (lng - lon) * rad;
    const z = Math.cos(p) * Math.cos(q);
    return [r * Math.cos(p) * Math.sin(q), r * (a * z - b * Math.sin(p)), a * Math.sin(p) + b * z];
  }
  ctx.beginPath();
  for (let k = -8; k <= 8; k++) {
    for (let n = 0; n < 2; n++) {
      let on = false;
      if (n && Math.abs(k) > 3) continue;
      for (let l = -90; l <= 90; l += 3) {
        const [x, y, z] = n ? project(k * 21, 2 * l) : project(l, k * 21);
        if (z > 0) { if (on) ctx.lineTo(x, y); else ctx.moveTo(x, y); }
        on = z > 0;
      }
    }
  }
  ctx.strokeStyle = '#4198ff40'; ctx.lineWidth = .62; ctx.stroke();
  ctx.beginPath();
  for (const [u, v, w] of land) {
    const z = u * sin + v * cos, depth = w * a + z * b;
    if (depth < .045) continue;
    const x = r * (u * cos - v * sin), y = r * (z * a - w * b);
    const size = .49 + depth * .72;
    ctx.moveTo(x + size, y); ctx.arc(x, y, size, 0, 2 * Math.PI);
  }
  const ocean = ctx.createLinearGradient(-100, -105, 50, 123);
  ocean.addColorStop(0, '#91d3ff'); ocean.addColorStop(.48, '#378fff'); ocean.addColorStop(1, '#1558ae');
  ctx.fillStyle = ocean; ctx.fill();
  const [cx, cy] = project(24, 79);
  const routes = [[49, 12], [1, 36], [36, 126], [-7, 107], [-24, 26], [29, 43]];
  routes.forEach(([lat, lng], i) => {
    const [x, y, z] = project(lat, lng);
    if (z < .05) return;
    const t0 = (t * .34 + i * .37) % 1;
    const tx = (x + cx) / 2 + (y - cy) * .24, ty = Math.min(y, cy) - Math.hypot(x - cx, y - cy) * .53;
    ctx.beginPath(); ctx.moveTo(x, y); ctx.quadraticCurveTo(tx, ty, cx, cy);
    ctx.strokeStyle = i % 2 ? '#66ffc89a' : '#b3e3ffad'; ctx.lineWidth = .93; ctx.stroke();
    const s = 1 - t0;
    const px = s * s * x + 2 * t0 * s * tx + t0 * t0 * cx;
    const py = s * s * y + 2 * t0 * s * ty + t0 * t0 * cy;
    ctx.shadowBlur = 7; ctx.shadowColor = '#87c5ff';
    dot(px, py, 1.65, '#ecffff'); dot(x, y, 2.4, '#a6ffeb');
    ctx.shadowBlur = 0;
    dot(x, y, 4 + t0 * 8, `rgba(49,223,198,${.4 * s})`);
  });
  dot(cx, cy, 11, '#38edc440'); dot(cx, cy, 6, '#29c7a6'); dot(cx, cy, 3.2, '#fff');
}

export const TrafficGlobe = memo(function TrafficGlobe({ running }: { running: boolean }) {
  const ref = useRef<HTMLCanvasElement>(null);
  const elapsed = useRef(0);
  useEffect(() => {
    const ctx = ref.current?.getContext('2d');
    if (!ctx) return;
    ctx.setTransform(2, 0, 0, 2, 320, 320);
    paint(ctx, elapsed.current);
    if (!running) return;
    let frame = 0, last = performance.now();
    const tick = (now: number) => {
      if (now - last >= 40) {
        elapsed.current += Math.min(100, now - last) / 1000;
        last = now;
        paint(ctx, elapsed.current);
      }
      frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [running]);
  return <canvas className="gd-globe" ref={ref} width="640" height="640" aria-hidden="true" />;
});
