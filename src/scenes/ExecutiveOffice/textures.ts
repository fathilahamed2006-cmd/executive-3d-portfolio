import { useEffect, useMemo } from 'react';
import { CanvasTexture, SRGBColorSpace } from 'three';

export type Draw = (ctx: CanvasRenderingContext2D, w: number, h: number) => void;

const FONT = 'Manrope, system-ui, sans-serif';
const GOLD = '#C6A56B';

export function makeTexture(w: number, h: number, draw: Draw): CanvasTexture {
  const c = document.createElement('canvas');
  c.width = w;
  c.height = h;
  const ctx = c.getContext('2d');
  if (ctx) draw(ctx, w, h);
  const t = new CanvasTexture(c);
  t.colorSpace = SRGBColorSpace;
  t.anisotropy = 4;
  return t;
}

export function useCanvasTexture(w: number, h: number, draw: Draw): CanvasTexture {
  const tex = useMemo(() => makeTexture(w, h, draw), []); // eslint-disable-line react-hooks/exhaustive-deps
  useEffect(() => () => tex.dispose(), [tex]);
  return tex;
}

const bg = (ctx: CanvasRenderingContext2D, w: number, h: number, c = '#0d0e11') => {
  ctx.fillStyle = c;
  ctx.fillRect(0, 0, w, h);
};

export const drawCode: Draw = (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  const widths = [0.5, 0.7, 0.35, 0.6, 0.45, 0.65, 0.3, 0.55, 0.4, 0.7, 0.5, 0.25];
  widths.forEach((f, i) => {
    ctx.fillStyle = i % 4 === 0 ? GOLD : 'rgba(245,243,238,.35)';
    ctx.fillRect(w * (0.08 + (i % 3 === 1 ? 0.06 : 0)), h * (0.1 + i * 0.07), w * f * 0.8, h * 0.025);
  });
};

export const drawProjects: Draw = (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  ctx.fillStyle = '#F5F3EE';
  ctx.font = `700 ${h * 0.09}px ${FONT}`;
  ctx.fillText('Projects', w * 0.06, h * 0.16);
  for (let i = 0; i < 3; i++) {
    const x = w * (0.06 + i * 0.31);
    ctx.fillStyle = '#17181c';
    ctx.fillRect(x, h * 0.28, w * 0.28, h * 0.6);
    ctx.strokeStyle = GOLD;
    ctx.lineWidth = 2;
    ctx.strokeRect(x, h * 0.28, w * 0.28, h * 0.6);
    ctx.fillStyle = GOLD;
    ctx.fillRect(x + w * 0.03, h * 0.34, w * 0.22, h * 0.2);
    ctx.fillStyle = 'rgba(245,243,238,.4)';
    ctx.fillRect(x + w * 0.03, h * 0.6, w * 0.17, h * 0.03);
    ctx.fillRect(x + w * 0.03, h * 0.67, w * 0.12, h * 0.03);
  }
};

export const drawAbout: Draw = (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.38, h * 0.16, 0, Math.PI * 2);
  ctx.fill();
  ctx.fillStyle = '#08090B';
  ctx.font = `800 ${h * 0.14}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('FA', w * 0.5, h * 0.43);
  ctx.fillStyle = '#F5F3EE';
  ctx.font = `700 ${h * 0.085}px ${FONT}`;
  ctx.fillText('About me', w * 0.5, h * 0.78);
};

export const drawPhone: Draw = (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  ctx.fillStyle = GOLD;
  ctx.beginPath();
  ctx.arc(w * 0.5, h * 0.35, w * 0.2, 0, Math.PI * 2);
  ctx.fill();
  ctx.strokeStyle = '#08090B';
  ctx.lineWidth = w * 0.035;
  ctx.strokeRect(w * 0.4, h * 0.29, w * 0.2, h * 0.12);
  ctx.fillStyle = '#F5F3EE';
  ctx.font = `700 ${w * 0.17}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.fillText('Contact', w * 0.5, h * 0.78);
};

export const drawLinkedIn: Draw = (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  ctx.fillStyle = GOLD;
  ctx.font = `800 ${h * 0.5}px ${FONT}`;
  ctx.fillText('in', w * 0.07, h * 0.62);
  ctx.fillStyle = '#F5F3EE';
  ctx.font = `700 ${h * 0.13}px ${FONT}`;
  ctx.fillText('Fathil Ahamed', w * 0.36, h * 0.42);
  ctx.fillStyle = '#999';
  ctx.font = `500 ${h * 0.09}px ${FONT}`;
  ctx.fillText('Professional profiles', w * 0.36, h * 0.6);
};

export const drawClock = (date: Date): Draw => (ctx, w, h) => {
  bg(ctx, w, h, '#08090B');
  const t = date.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit', hour12: false });
  ctx.fillStyle = GOLD;
  ctx.font = `700 ${h * 0.7}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(t, w / 2, h / 2);
};

export const drawSky: Draw = (ctx, w, h) => {
  const g = ctx.createLinearGradient(0, 0, 0, h);
  g.addColorStop(0, '#0b1020');
  g.addColorStop(0.6, '#2a2f4a');
  g.addColorStop(1, '#6b5a5a');
  ctx.fillStyle = g;
  ctx.fillRect(0, 0, w, h);
  let x = 0, i = 0;
  while (x < w) {
    const bw = 40 + ((i * 37) % 70);
    const bh = h * (0.18 + (((i * 53) % 100) / 100) * 0.38);
    ctx.fillStyle = '#0a0b10';
    ctx.fillRect(x, h - bh, bw, bh);
    ctx.fillStyle = 'rgba(255,214,150,.55)';
    for (let wy = h - bh + 12; wy < h - 10; wy += 22) {
      for (let wx = x + 8; wx < x + bw - 8; wx += 16) if (((wx * 7 + wy * 3) | 0) % 5 < 2) ctx.fillRect(wx, wy, 6, 9);
    }
    x += bw + 6;
    i++;
  }
};

export const drawArt = (seed: number): Draw => (ctx, w, h) => {
  bg(ctx, w, h, '#101114');
  ctx.strokeStyle = GOLD;
  ctx.lineWidth = 3;
  for (let i = 0; i < 6; i++) {
    const a = (i + seed) * 1.7;
    ctx.globalAlpha = 0.25 + (i % 3) * 0.25;
    ctx.beginPath();
    ctx.arc(w * (0.3 + 0.4 * Math.abs(Math.sin(a))), h * (0.25 + 0.5 * Math.abs(Math.cos(a * 0.8))), w * (0.08 + 0.05 * i), 0, Math.PI * 2);
    ctx.stroke();
  }
  ctx.globalAlpha = 1;
};

export const drawLabel = (text: string, accent = GOLD): Draw => (ctx, w, h) => {
  bg(ctx, w, h, '#0c0d10');
  ctx.strokeStyle = accent;
  ctx.lineWidth = 6;
  ctx.strokeRect(6, 6, w - 12, h - 12);
  ctx.fillStyle = '#F5F3EE';
  ctx.font = `700 ${h * 0.34}px ${FONT}`;
  ctx.textAlign = 'center';
  ctx.textBaseline = 'middle';
  ctx.fillText(text, w / 2, h / 2);
};
