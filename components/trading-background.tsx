"use client";

import { useEffect, useRef } from "react";
import { useReducedMotion } from "motion/react";

// "#rrggbb" | "#rgb" -> "r,g,b" for building rgba() gradient stops.
function hexToRgb(hex: string): string {
  const h = hex.replace("#", "").trim();
  const full =
    h.length === 3
      ? h
          .split("")
          .map((c) => c + c)
          .join("")
      : h;
  const n = parseInt(full || "0a0a0a", 16);
  return `${(n >> 16) & 255},${(n >> 8) & 255},${n & 255}`;
}

const fmtPrice = (n: number) =>
  n.toLocaleString("en-US", {
    minimumFractionDigits: 2,
    maximumFractionDigits: 2,
  });
const fmtAxis = (n: number) => Math.round(n).toLocaleString("en-US");

type Candle = { o: number; h: number; l: number; c: number; v: number };
type Line = {
  bandFrac: number;
  ampFrac: number;
  speed: number;
  alpha: number;
  label: string;
  points: number[];
  offset: number;
};

// Primary candlestick geometry.
const CANDLE_W = 6;
const PITCH = 12; // body width + gap
const CANDLE_SPEED = 14; // px/sec left scroll
const MA_PERIOD = 14;
const BASE_PRICE = 4185; // SPX-like starting level

// Secondary faint line panels (upper region) for the multi-panel floor feel.
const LINE_STEP = 40;
const LINE_DEFS: Omit<Line, "points" | "offset">[] = [
  { bandFrac: 0.16, ampFrac: 0.05, speed: 15, alpha: 0.1, label: "ES=F" },
  { bandFrac: 0.29, ampFrac: 0.055, speed: 11, alpha: 0.08, label: "VIX" },
];

const TARGET_MS = 1000 / 30; // cap redraw work ~30fps

export function TradingBackground() {
  const containerRef = useRef<HTMLDivElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const reduce = useReducedMotion();

  useEffect(() => {
    const container = containerRef.current;
    const canvas = canvasRef.current;
    if (!container || !canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    // Palette from theme tokens (no hardcoded hex).
    const styles = getComputedStyle(canvas);
    const amber = styles.getPropertyValue("--color-amber").trim() || "#ffb000";
    const amberDim =
      styles.getPropertyValue("--color-amber-dim").trim() || "#b37b00";
    const line = styles.getPropertyValue("--color-line").trim() || "#262626";
    const bgRgb = hexToRgb(
      styles.getPropertyValue("--color-bg").trim() || "#0a0a0a",
    );
    const amberRgb = hexToRgb(amber);
    const amberDimRgb = hexToRgb(amberDim);
    const lineRgb = hexToRgb(line);
    const MONO = 'ui-monospace, "JetBrains Mono", monospace';

    const DPR = Math.min(window.devicePixelRatio || 1, 2);

    let width = 0;
    let height = 0;

    // Layout bands (set in resize).
    let priceTop = 0;
    let priceBottom = 0;
    let volTop = 0;
    let volBottom = 0;
    let newestX = 0;

    const rand = () => Math.random();
    const clamp = (v: number, lo: number, hi: number) =>
      Math.max(lo, Math.min(hi, v));

    // Left third stays calm (~0.3x base) ramping to full base across the right,
    // so the loud detail lives away from the name in the upper-left.
    function intensityGrad(rgb: string, base: number) {
      const g = ctx!.createLinearGradient(0, 0, width, 0);
      g.addColorStop(0, `rgba(${rgb},${base * 0.3})`);
      g.addColorStop(0.35, `rgba(${rgb},${base * 0.55})`);
      g.addColorStop(1, `rgba(${rgb},${base})`);
      return g;
    }

    // ---- Primary candlestick series -------------------------------------
    const candles: Candle[] = [];
    let scrollX = 0;
    let lastPrice = BASE_PRICE;
    let rangeMin = NaN;
    let rangeMax = NaN;

    function genCandle(prevClose: number): Candle {
      const drift = (rand() - 0.5) * 7 + (BASE_PRICE - prevClose) * 0.012;
      const o = prevClose;
      const c = o + drift;
      const wick = 2 + rand() * 5;
      return {
        o,
        c,
        h: Math.max(o, c) + rand() * wick,
        l: Math.min(o, c) - rand() * wick,
        v: 0.35 + rand() * 0.65,
      };
    }

    function ensureCandles() {
      const need = Math.ceil(width / PITCH) + 3;
      if (candles.length === 0) {
        let price = BASE_PRICE;
        for (let i = 0; i < need; i++) {
          const cd = genCandle(price);
          price = cd.c;
          candles.push(cd);
        }
      } else {
        while (candles.length < need) {
          // Prepend older history on the left (heavily dimmed anyway).
          const ref = candles[0].o;
          const c = ref;
          const o = ref + (rand() - 0.5) * 7;
          const wick = 2 + rand() * 5;
          candles.unshift({
            o,
            c,
            h: Math.max(o, c) + rand() * wick,
            l: Math.min(o, c) - rand() * wick,
            v: 0.35 + rand() * 0.65,
          });
        }
        if (candles.length > need) candles.splice(0, candles.length - need);
      }
    }

    function updateRange(instant: boolean) {
      let mn = Infinity;
      let mx = -Infinity;
      for (const cd of candles) {
        if (cd.l < mn) mn = cd.l;
        if (cd.h > mx) mx = cd.h;
      }
      const pad = (mx - mn) * 0.08 || 1;
      mn -= pad;
      mx += pad;
      if (instant || !Number.isFinite(rangeMin)) {
        rangeMin = mn;
        rangeMax = mx;
      } else {
        rangeMin += (mn - rangeMin) * 0.08;
        rangeMax += (mx - rangeMax) * 0.08;
      }
    }

    const priceToY = (p: number) => {
      const t = clamp((p - rangeMin) / (rangeMax - rangeMin || 1), -0.05, 1.05);
      return priceBottom - t * (priceBottom - priceTop);
    };

    const candleX = (i: number) =>
      newestX - (candles.length - 1 - i) * PITCH - scrollX;

    // ---- Secondary faint lines ------------------------------------------
    const lines: Line[] = LINE_DEFS.map((d) => ({
      ...d,
      points: [],
      offset: 0,
    }));

    const nextVal = (prev: number) =>
      clamp(prev + (rand() - 0.5) * 0.6, -1, 1);

    function fillLine(l: Line) {
      const need = Math.ceil((width + LINE_STEP * 2) / LINE_STEP) + 1;
      if (l.points.length === 0) {
        let v = (rand() - 0.5) * 1.2;
        for (let i = 0; i < need; i++) l.points.push((v = nextVal(v)));
      } else {
        while (l.points.length < need)
          l.points.push(nextVal(l.points[l.points.length - 1]));
        while (l.points.length > need) l.points.shift();
      }
    }

    // ---- Resize ----------------------------------------------------------
    function resize() {
      width = container!.clientWidth;
      height = container!.clientHeight;
      canvas!.width = Math.max(1, Math.round(width * DPR));
      canvas!.height = Math.max(1, Math.round(height * DPR));
      canvas!.style.width = `${width}px`;
      canvas!.style.height = `${height}px`;
      ctx!.setTransform(DPR, 0, 0, DPR, 0, 0);

      priceTop = height * 0.4;
      priceBottom = height * 0.78;
      volTop = height * 0.82;
      volBottom = height * 0.95;
      newestX = width - CANDLE_W - 58; // leave room for the price tag/axis

      ensureCandles();
      updateRange(true);
      lines.forEach(fillLine);
    }

    // ---- Draw layers -----------------------------------------------------
    function drawBackdrop() {
      const grid = intensityGrad(lineRgb, 0.08);
      const ticks = intensityGrad(amberRgb, 0.3);
      const LEVELS = 5;
      ctx!.save();
      ctx!.lineWidth = 1;
      ctx!.strokeStyle = grid;
      // vertical time divisions
      for (let k = 1; k < 6; k++) {
        const x = Math.round((width * k) / 6) + 0.5;
        ctx!.beginPath();
        ctx!.moveTo(x, priceTop);
        ctx!.lineTo(x, priceBottom);
        ctx!.stroke();
      }
      // horizontal price levels + right-edge price labels
      ctx!.font = `400 10px ${MONO}`;
      ctx!.textAlign = "right";
      ctx!.textBaseline = "middle";
      for (let k = 1; k < LEVELS; k++) {
        const p = rangeMin + (k / LEVELS) * (rangeMax - rangeMin);
        const y = Math.round(priceToY(p)) + 0.5;
        ctx!.strokeStyle = grid;
        ctx!.beginPath();
        ctx!.moveTo(0, y);
        ctx!.lineTo(width, y);
        ctx!.stroke();
        ctx!.fillStyle = ticks;
        ctx!.fillText(fmtAxis(p), width - 6, y);
      }
      ctx!.restore();
    }

    function drawLines() {
      ctx!.save();
      ctx!.lineWidth = 1;
      ctx!.lineJoin = "round";
      for (const l of lines) {
        const baseY = height * l.bandFrac;
        const amp = height * l.ampFrac;
        ctx!.strokeStyle = intensityGrad(amberDimRgb, l.alpha);
        ctx!.beginPath();
        for (let i = 0; i < l.points.length; i++) {
          const x = i * LINE_STEP - l.offset;
          const y = baseY + l.points[i] * amp;
          if (i === 0) ctx!.moveTo(x, y);
          else ctx!.lineTo(x, y);
        }
        ctx!.stroke();
        ctx!.fillStyle = intensityGrad(amberDimRgb, 0.26);
        ctx!.font = `500 10px ${MONO}`;
        ctx!.textAlign = "left";
        ctx!.textBaseline = "alphabetic";
        ctx!.fillText(l.label, width * 0.62, baseY - amp - 6);
      }
      ctx!.restore();
    }

    function drawVolume() {
      const vol = intensityGrad(amberDimRgb, 0.15);
      const span = volBottom - volTop;
      ctx!.save();
      ctx!.fillStyle = vol;
      for (let i = 0; i < candles.length; i++) {
        const x = candleX(i);
        if (x < -PITCH || x > width + PITCH) continue;
        const bh = candles[i].v * span;
        ctx!.fillRect(
          Math.round(x - CANDLE_W / 2),
          Math.round(volBottom - bh),
          CANDLE_W,
          Math.max(1, Math.round(bh)),
        );
      }
      ctx!.restore();
    }

    function drawCandles() {
      const up = intensityGrad(amberRgb, 0.38); // bright = up
      const down = intensityGrad(amberDimRgb, 0.34); // dim = down
      ctx!.save();
      ctx!.lineWidth = 1;
      for (let i = 0; i < candles.length; i++) {
        const x = candleX(i);
        if (x < -PITCH || x > width + PITCH) continue;
        const cd = candles[i];
        const paint = cd.c >= cd.o ? up : down;
        const cx = Math.round(x) + 0.5;
        // wick (high-low)
        ctx!.strokeStyle = paint;
        ctx!.beginPath();
        ctx!.moveTo(cx, priceToY(cd.h));
        ctx!.lineTo(cx, priceToY(cd.l));
        ctx!.stroke();
        // body (open-close)
        const yo = priceToY(cd.o);
        const yc = priceToY(cd.c);
        const top = Math.min(yo, yc);
        const bh = Math.max(1, Math.abs(yc - yo));
        ctx!.fillStyle = paint;
        ctx!.fillRect(Math.round(x - CANDLE_W / 2), Math.round(top), CANDLE_W, Math.round(bh));
      }
      ctx!.restore();
    }

    function drawMA() {
      ctx!.save();
      ctx!.strokeStyle = intensityGrad(amberRgb, 0.3);
      ctx!.lineWidth = 1.5;
      ctx!.lineJoin = "round";
      ctx!.beginPath();
      let started = false;
      let sum = 0;
      for (let i = 0; i < candles.length; i++) {
        sum += candles[i].c;
        if (i >= MA_PERIOD) sum -= candles[i - MA_PERIOD].c;
        if (i < MA_PERIOD - 1) continue;
        const ma = sum / MA_PERIOD;
        const x = candleX(i);
        if (x < -PITCH || x > width + PITCH) {
          started = false;
          continue;
        }
        const y = priceToY(ma);
        if (!started) {
          ctx!.moveTo(x, y);
          started = true;
        } else ctx!.lineTo(x, y);
      }
      ctx!.stroke();
      ctx!.restore();
    }

    function drawLastPrice() {
      const y = priceToY(lastPrice);
      const tagW = 54;
      const tagH = 16;
      ctx!.save();
      // dashed last-price line
      ctx!.setLineDash([4, 4]);
      ctx!.strokeStyle = intensityGrad(amberRgb, 0.25);
      ctx!.lineWidth = 1;
      ctx!.beginPath();
      const ly = Math.round(y) + 0.5;
      ctx!.moveTo(0, ly);
      ctx!.lineTo(width - tagW, ly);
      ctx!.stroke();
      ctx!.setLineDash([]);
      // filled price tag on the right edge
      const tx = width - tagW;
      const ty = clamp(
        Math.round(y - tagH / 2),
        Math.round(priceTop),
        Math.round(priceBottom - tagH),
      );
      ctx!.fillStyle = intensityGrad(amberRgb, 0.9);
      ctx!.fillRect(tx, ty, tagW, tagH);
      ctx!.fillStyle = `rgba(${bgRgb},0.95)`;
      ctx!.font = `500 11px ${MONO}`;
      ctx!.textAlign = "center";
      ctx!.textBaseline = "middle";
      ctx!.fillText(fmtPrice(lastPrice), tx + tagW / 2, ty + tagH / 2 + 0.5);
      ctx!.restore();
    }

    function drawTicker() {
      ctx!.save();
      ctx!.fillStyle = intensityGrad(amberRgb, 0.32);
      ctx!.font = `500 11px ${MONO}`;
      ctx!.textAlign = "left";
      ctx!.textBaseline = "alphabetic";
      ctx!.fillText("SPX  ·  1D", width * 0.46, priceTop - 10);
      ctx!.restore();
    }

    // Subtle edge fade so it settles into the page without washing out the
    // candles on the right: soft left protection + a whisper of bottom settle.
    function drawFade() {
      const left = ctx!.createLinearGradient(0, 0, width * 0.4, 0);
      left.addColorStop(0, `rgba(${bgRgb},0.6)`);
      left.addColorStop(1, `rgba(${bgRgb},0)`);
      ctx!.fillStyle = left;
      ctx!.fillRect(0, 0, width, height);

      const bottom = ctx!.createLinearGradient(0, height * 0.92, 0, height);
      bottom.addColorStop(0, `rgba(${bgRgb},0)`);
      bottom.addColorStop(1, `rgba(${bgRgb},0.18)`);
      ctx!.fillStyle = bottom;
      ctx!.fillRect(0, height * 0.92, width, height * 0.08);
    }

    function render() {
      ctx!.clearRect(0, 0, width, height);
      drawBackdrop();
      drawLines();
      drawVolume();
      drawCandles();
      drawMA();
      drawLastPrice();
      drawTicker();
      drawFade();
    }

    function update(dt: number) {
      // scroll the candle series
      scrollX += CANDLE_SPEED * dt;

      // the newest candle is "forming": its close ticks, high/low extend
      const f = candles[candles.length - 1];
      f.c += (rand() - 0.5) * 1.1 + (BASE_PRICE - f.c) * 0.004;
      f.h = Math.max(f.h, f.c);
      f.l = Math.min(f.l, f.c);
      lastPrice = f.c;

      while (scrollX >= PITCH) {
        scrollX -= PITCH;
        // lock the forming candle, spawn a fresh doji at the right edge
        const prevClose = candles[candles.length - 1].c;
        candles.push({
          o: prevClose,
          c: prevClose,
          h: prevClose + 0.5,
          l: prevClose - 0.5,
          v: 0.3 + rand() * 0.7,
        });
        candles.shift();
      }

      updateRange(false);

      // secondary lines scroll independently
      for (const l of lines) {
        l.offset += l.speed * dt;
        while (l.offset >= LINE_STEP) {
          l.offset -= LINE_STEP;
          l.points.shift();
          l.points.push(nextVal(l.points[l.points.length - 1]));
        }
      }
    }

    let raf = 0;
    let last = 0;
    let running = false;

    function frame(t: number) {
      raf = requestAnimationFrame(frame);
      if (!last) last = t;
      const elapsed = t - last;
      if (elapsed < TARGET_MS) return;
      const dt = Math.min(elapsed, 100) / 1000;
      last = t;
      update(dt);
      render();
    }

    function start() {
      if (running || reduce) return;
      running = true;
      last = 0;
      raf = requestAnimationFrame(frame);
    }

    function stop() {
      running = false;
      cancelAnimationFrame(raf);
    }

    let visible = document.visibilityState === "visible";
    let onscreen = true;
    function evaluate() {
      if (visible && onscreen && !reduce) start();
      else stop();
    }

    resize();
    render(); // paint an immediate first frame (also the static frame when reduced)

    const onVisibility = () => {
      visible = document.visibilityState === "visible";
      evaluate();
    };
    document.addEventListener("visibilitychange", onVisibility);

    const io = new IntersectionObserver(
      (entries) => {
        onscreen = entries[0]?.isIntersecting ?? true;
        evaluate();
      },
      { threshold: 0 },
    );
    io.observe(container);

    const ro = new ResizeObserver(() => {
      resize();
      if (reduce || !running) render();
    });
    ro.observe(container);

    if (!reduce) evaluate();

    return () => {
      stop();
      document.removeEventListener("visibilitychange", onVisibility);
      io.disconnect();
      ro.disconnect();
    };
  }, [reduce]);

  return (
    <div
      ref={containerRef}
      aria-hidden="true"
      className="pointer-events-none absolute inset-0 overflow-hidden"
    >
      <canvas ref={canvasRef} className="block h-full w-full" />
    </div>
  );
}
