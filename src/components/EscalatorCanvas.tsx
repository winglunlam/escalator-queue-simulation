import { useEffect, useRef } from 'react';
import { Translations } from '../i18n';
import { getTotalSteps } from '../simulation/engine';
import { EscalatorState, Passenger } from '../types';

interface EscalatorCanvasProps {
  t: Translations;
  simRef: React.MutableRefObject<EscalatorState>;
  simTimeRef: React.MutableRefObject<number>;
  stepOffsetRef: React.MutableRefObject<number>;
  riseM: number;
}

export function EscalatorCanvas({
  t,
  simRef,
  simTimeRef,
  stepOffsetRef,
  riseM,
}: EscalatorCanvasProps) {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const riseRef = useRef(riseM);
  const tRef = useRef(t);
  riseRef.current = riseM;
  tRef.current = t;

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!ctx) return;

    const resize = () => {
      const parent = canvas.parentElement;
      if (!parent) return;
      const rect = parent.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = Math.max(100, Math.floor(rect.width));
      const h = Math.max(100, Math.floor(rect.height));
      if (canvas.width !== Math.floor(w * dpr) || canvas.height !== Math.floor(h * dpr)) {
        canvas.width = Math.floor(w * dpr);
        canvas.height = Math.floor(h * dpr);
      }
    };

    resize();
    const ro = new ResizeObserver(resize);
    if (canvas.parentElement) ro.observe(canvas.parentElement);

    const drawPassengerDot = (
      x: number,
      y: number,
      r: number,
      p: Passenger,
      isWalkStand: boolean
    ) => {
      ctx.fillStyle = 'rgba(0, 0, 0, 0.45)';
      ctx.beginPath();
      ctx.arc(x + 1, y + 2, r, 0, Math.PI * 2);
      ctx.fill();

      const fillColor = p.switchedToWalkLane
        ? '#fb7185'
        : p.bulky
          ? '#818cf8'
          : p.wantsToWalk
            ? '#f59e0b'
            : isWalkStand
              ? '#38bdf8'
              : '#10b981';

      ctx.fillStyle = fillColor;
      ctx.beginPath();
      ctx.arc(x, y, r, 0, Math.PI * 2);
      ctx.fill();

      if (p.switchedToWalkLane) {
        ctx.strokeStyle = 'rgba(255, 228, 230, 0.85)';
        ctx.lineWidth = 1.5;
        ctx.beginPath();
        ctx.arc(x, y, r + 1.5, 0, Math.PI * 2);
        ctx.stroke();
      }

      ctx.fillStyle = 'rgba(255, 255, 255, 0.35)';
      ctx.beginPath();
      ctx.arc(x - r * 0.28, y - r * 0.28, r * 0.26, 0, Math.PI * 2);
      ctx.fill();

      if (p.bulky) {
        ctx.fillStyle = '#c7d2fe';
        ctx.strokeStyle = '#312e81';
        ctx.lineWidth = 1;
        ctx.beginPath();
        ctx.roundRect(x + r * 0.65, y - r * 0.35, r * 0.85, r * 1.05, 2);
        ctx.fill();
        ctx.stroke();
      }
    };

    let rafId = 0;

    const draw = () => {
      const sim = simRef.current;
      const simTime = simTimeRef.current;
      const stepOffset = stepOffsetRef.current;
      const currentRise = riseRef.current;
      const tr = tRef.current;
      const totalSteps = getTotalSteps(currentRise);

      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      const w = canvas.width / dpr;
      const h = canvas.height / dpr;

      ctx.save();
      ctx.scale(dpr, dpr);

      ctx.fillStyle = '#060a13';
      ctx.fillRect(0, 0, w, h);

      ctx.strokeStyle = 'rgba(148, 163, 184, 0.05)';
      ctx.lineWidth = 1;
      for (let y = 0; y < h; y += 24) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const isWalkStand = sim.mode === 'walkStand';
      const escWidth = Math.min(180, Math.max(132, w * 0.48));
      const escX = (w - escWidth) / 2;
      const topExitH = 52;
      const bottomQueueH = 88;
      const escTopY = topExitH;
      const escBottomY = h - bottomQueueH;
      const escH = Math.max(120, escBottomY - escTopY);
      const laneW = escWidth / 2;

      ctx.fillStyle = 'rgba(30, 41, 59, 0.55)';
      ctx.fillRect(escX - 28, 0, escWidth + 56, escTopY);
      ctx.fillStyle = 'rgba(30, 41, 59, 0.45)';
      ctx.fillRect(escX - 28, escBottomY, escWidth + 56, bottomQueueH);

      ctx.fillStyle = '#0f172a';
      ctx.fillRect(escX - 10, escTopY, escWidth + 20, escH);

      const railGrad = ctx.createLinearGradient(0, escTopY, 0, escBottomY);
      railGrad.addColorStop(0, isWalkStand ? '#f59e0b' : '#10b981');
      railGrad.addColorStop(1, '#334155');
      ctx.fillStyle = railGrad;
      ctx.fillRect(escX - 8, escTopY, 4, escH);
      ctx.fillRect(escX + escWidth + 4, escTopY, 4, escH);

      ctx.fillStyle = '#111827';
      ctx.fillRect(escX, escTopY, escWidth, escH);
      ctx.fillStyle = isWalkStand ? 'rgba(245, 158, 11, 0.08)' : 'rgba(16, 185, 129, 0.07)';
      ctx.fillRect(escX, escTopY, laneW, escH);
      ctx.fillStyle = isWalkStand ? 'rgba(56, 189, 248, 0.05)' : 'rgba(16, 185, 129, 0.07)';
      ctx.fillRect(escX + laneW, escTopY, laneW, escH);

      const visualStepCount = Math.min(34, Math.max(18, Math.round(totalSteps / 3.8)));
      const stepPx = escH / visualStepCount;
      const visualOffset = (stepOffset / (totalSteps / visualStepCount)) % 1;

      ctx.save();
      ctx.beginPath();
      ctx.rect(escX, escTopY, escWidth, escH);
      ctx.clip();

      for (let i = -1; i <= visualStepCount + 1; i++) {
        const sy = escBottomY - (i + visualOffset) * stepPx;
        ctx.fillStyle = i % 2 === 0 ? 'rgba(30, 41, 59, 0.65)' : 'rgba(15, 23, 42, 0.65)';
        ctx.fillRect(escX, sy, escWidth, stepPx - 1);
        ctx.fillStyle = 'rgba(148, 163, 184, 0.14)';
        ctx.fillRect(escX, sy, escWidth, 1);
      }

      const drawChevrons = (centerX: number, color: string, speedMult: number) => {
        const spacing = 54;
        const shift = (simTime * 34 * speedMult) % spacing;
        ctx.strokeStyle = color;
        ctx.lineWidth = 2;
        ctx.lineCap = 'round';
        ctx.lineJoin = 'round';
        for (let y = escBottomY - shift + spacing; y > escTopY - spacing; y -= spacing) {
          ctx.beginPath();
          ctx.moveTo(centerX - 10, y + 6);
          ctx.lineTo(centerX, y - 3);
          ctx.lineTo(centerX + 10, y + 6);
          ctx.stroke();
        }
      };

      drawChevrons(
        escX + laneW * 0.5,
        isWalkStand ? 'rgba(245, 158, 11, 0.30)' : 'rgba(16, 185, 129, 0.25)',
        isWalkStand ? 1.6 : 1.0
      );
      drawChevrons(
        escX + laneW * 1.5,
        isWalkStand ? 'rgba(56, 189, 248, 0.20)' : 'rgba(16, 185, 129, 0.25)',
        1.0
      );
      ctx.restore();

      ctx.save();
      ctx.setLineDash([6, 6]);
      ctx.strokeStyle = 'rgba(248, 250, 252, 0.25)';
      ctx.lineWidth = 1.5;
      ctx.beginPath();
      ctx.moveTo(escX + laneW, escTopY);
      ctx.lineTo(escX + laneW, escBottomY);
      ctx.stroke();
      ctx.restore();

      ctx.fillStyle = '#eab308';
      ctx.fillRect(escX, escTopY - 3, escWidth, 4);
      ctx.fillRect(escX, escBottomY - 1, escWidth, 4);

      ctx.font = '700 10px Inter, "Noto Sans TC", sans-serif';
      ctx.textAlign = 'center';
      ctx.textBaseline = 'middle';
      const drawPill = (cx: number, text: string, bg: string, fg: string) => {
        ctx.fillStyle = bg;
        ctx.beginPath();
        ctx.roundRect(cx - 28, 12, 56, 18, 999);
        ctx.fill();
        ctx.fillStyle = fg;
        ctx.fillText(text, cx, 21);
      };

      if (isWalkStand) {
        drawPill(escX + laneW * 0.5, tr.canvasWalk, 'rgba(245, 158, 11, 0.22)', '#fcd34d');
        drawPill(escX + laneW * 1.5, tr.canvasStand, 'rgba(56, 189, 248, 0.18)', '#7dd3fc');
      } else {
        drawPill(escX + laneW * 0.5, tr.canvasStand, 'rgba(16, 185, 129, 0.22)', '#6ee7b7');
        drawPill(escX + laneW * 1.5, tr.canvasStand, 'rgba(16, 185, 129, 0.22)', '#6ee7b7');
      }

      const paxRadius = Math.max(6.2, Math.min(8.5, laneW * 0.12));
      for (let lane = 0; lane < 2; lane++) {
        const cx = escX + laneW * (lane + 0.5);
        const riders = sim.onEscalator[lane];
        for (let i = 0; i < riders.length; i++) {
          const p = riders[i];
          const progress = Math.max(0, Math.min(1, p.stepPos / totalSteps));
          const py = escBottomY - progress * escH;
          const stride = p.walking ? Math.sin(simTime * 12 + p.id) * 1.5 : 0;

          if (p.walking) {
            const trail = ctx.createLinearGradient(cx, py, cx, py + 22);
            trail.addColorStop(0, 'rgba(245, 158, 11, 0.45)');
            trail.addColorStop(1, 'rgba(245, 158, 11, 0)');
            ctx.strokeStyle = trail;
            ctx.lineWidth = paxRadius * 1.05;
            ctx.lineCap = 'round';
            ctx.beginPath();
            ctx.moveTo(cx, py + 2);
            ctx.lineTo(cx, Math.min(escBottomY, py + 20));
            ctx.stroke();
          }

          drawPassengerDot(cx + stride, py, paxRadius, p, isWalkStand);
        }
      }

      for (let i = 0; i < sim.exiting.length; i++) {
        const ex = sim.exiting[i];
        const px = w / 2 + ex.xOffset * laneW + ex.driftX * ex.yProgress * 36;
        const py = escTopY - ex.yProgress * 34;
        ctx.globalAlpha = Math.max(0, 1 - ex.yProgress) * 0.85;
        ctx.fillStyle = ex.switchedToWalkLane
          ? '#fb7185'
          : ex.bulky
            ? '#818cf8'
            : ex.wantsToWalk
              ? '#f59e0b'
              : isWalkStand
                ? '#38bdf8'
                : '#10b981';
        ctx.beginPath();
        ctx.arc(px, py, paxRadius * 0.88, 0, Math.PI * 2);
        ctx.fill();
        ctx.globalAlpha = 1;
      }

      const maxVisible = 8;
      for (let lane = 0; lane < 2; lane++) {
        const q = sim.queues[lane];
        const cx = escX + laneW * (lane + 0.5);
        const count = Math.min(q.length, maxVisible);
        for (let i = 0; i < count; i++) {
          const p = q[i];
          const qy = escBottomY + 14 + i * 9;
          if (qy > h - 8) break;
          const sway = Math.sin(simTime * 3 + p.id) * 1.2;
          drawPassengerDot(cx + sway, qy, paxRadius * 0.8, p, isWalkStand);
        }

        if (q.length > maxVisible) {
          const extra = q.length - maxVisible;
          const bx = lane === 0 ? escX - 24 : escX + escWidth + 24;
          const by = escBottomY + 42;
          ctx.fillStyle = extra > 12 ? 'rgba(239, 68, 68, 0.25)' : 'rgba(148, 163, 184, 0.2)';
          ctx.strokeStyle = extra > 12 ? 'rgba(248, 113, 113, 0.6)' : 'rgba(148, 163, 184, 0.4)';
          ctx.lineWidth = 1;
          ctx.beginPath();
          ctx.roundRect(bx - 18, by - 10, 36, 20, 6);
          ctx.fill();
          ctx.stroke();

          ctx.font = '700 10px Inter, sans-serif';
          ctx.fillStyle = extra > 12 ? '#fca5a5' : '#e2e8f0';
          ctx.textAlign = 'center';
          ctx.textBaseline = 'middle';
          ctx.fillText(`+${extra}`, bx, by);
        }
      }

      ctx.font = '600 10px Inter, "Noto Sans TC", sans-serif';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.6)';
      ctx.textAlign = 'center';
      ctx.fillText(tr.canvasEntry, w / 2, h - 8);

      ctx.save();
      ctx.translate(14, escTopY + escH / 2);
      ctx.rotate(-Math.PI / 2);
      ctx.font = '600 10px Inter, sans-serif';
      ctx.fillStyle = 'rgba(148, 163, 184, 0.45)';
      ctx.fillText(tr.canvasWatermark(currentRise, totalSteps), 0, 0);
      ctx.restore();

      ctx.restore();
      rafId = requestAnimationFrame(draw);
    };

    rafId = requestAnimationFrame(draw);
    return () => {
      cancelAnimationFrame(rafId);
      ro.disconnect();
    };
  }, [simRef, simTimeRef, stepOffsetRef]);

  return <canvas ref={canvasRef} className="w-full h-full block" />;
}
