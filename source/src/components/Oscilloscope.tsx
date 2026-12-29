import { useEffect, useRef, useState } from "react";
import { Pause, Play } from "lucide-react";

type KernelMode = "preempt_rt" | "preempt_dynamic";

export default function Oscilloscope() {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [running, setRunning] = useState(true);
  const [mode, setMode] = useState<KernelMode>("preempt_rt");

  const runningRef = useRef(running);
  const modeRef = useRef(mode);

  useEffect(() => {
    runningRef.current = running;
  }, [running]);

  useEffect(() => {
    modeRef.current = mode;
  }, [mode]);

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    let raf = 0;
    let t = 0;
    const prefersReduced =
      typeof window !== "undefined" &&
      window.matchMedia("(prefers-reduced-motion: reduce)").matches;

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = window.devicePixelRatio || 1;
      canvas.width = Math.max(1, Math.floor(rect.width * dpr));
      canvas.height = Math.max(1, Math.floor(rect.height * dpr));
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    resize();
    window.addEventListener("resize", resize);

    const drawFrame = () => {
      const rect = canvas.getBoundingClientRect();
      const w = rect.width;
      const h = rect.height;
      if (w === 0 || h === 0) return;

      ctx.clearRect(0, 0, w, h);

      // Oscilloscope graticule
      ctx.strokeStyle = "rgba(27, 42, 48, 0.85)";
      ctx.lineWidth = 1;
      const step = 28;
      for (let x = 0; x < w; x += step) {
        ctx.beginPath();
        ctx.moveTo(x, 0);
        ctx.lineTo(x, h);
        ctx.stroke();
      }
      for (let y = 0; y < h; y += step) {
        ctx.beginPath();
        ctx.moveTo(0, y);
        ctx.lineTo(w, y);
        ctx.stroke();
      }

      const isRt = modeRef.current === "preempt_rt";
      const jitterScale = isRt ? 0.55 : 2.6;

      // CH1: GPIO Clock signal
      ctx.strokeStyle = "#00FF66";
      ctx.lineWidth = 1.6;
      ctx.shadowColor = "rgba(0, 255, 102, 0.55)";
      ctx.shadowBlur = 7;
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const phase = (x / 36 + t) % 2;
        const jitter =
          (Math.sin(x * 0.31 + t * 4) * 1.4 + Math.sin(x * 0.11 - t * 2.2) * 1.0) *
          jitterScale;
        const y = h * 0.34 + (phase < 1 ? -1 : 1) * (h * 0.1) + jitter;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();

      // CH2: Scheduling latency / sensor envelope
      ctx.strokeStyle = "#FFB020";
      ctx.lineWidth = 1.4;
      ctx.shadowColor = "rgba(255, 176, 32, 0.45)";
      ctx.beginPath();
      for (let x = 0; x <= w; x += 2) {
        const ripple = isRt ? 0.035 : 0.095;
        const y =
          h * 0.72 +
          Math.sin(x * 0.045 + t * 2.4) * h * 0.11 +
          Math.sin(x * 0.13 - t * 1.8) * h * ripple;
        if (x === 0) ctx.moveTo(x, y);
        else ctx.lineTo(x, y);
      }
      ctx.stroke();
      ctx.shadowBlur = 0;
    };

    const tick = () => {
      if (runningRef.current && !prefersReduced) {
        t += 0.016;
      }
      drawFrame();
      raf = requestAnimationFrame(tick);
    };

    drawFrame();
    raf = requestAnimationFrame(tick);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("resize", resize);
    };
  }, []);

  return (
    <div className="border border-line bg-panel clip-frame">
      <div className="flex flex-wrap items-center justify-between gap-2 px-4 py-3 border-b border-line">
        <div className="flex items-center gap-4 font-mono text-[11px] tracking-wider">
          <span className="text-signal">CH1: GPIO Clock</span>
          <span className="text-amber">CH2: RT Jitter</span>
        </div>

        <div className="flex items-center gap-2">
          <div className="inline-flex border border-line bg-void p-0.5">
            <button
              type="button"
              onClick={() => setMode("preempt_rt")}
              className={`px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                mode === "preempt_rt"
                  ? "bg-signal text-void font-semibold"
                  : "text-mist hover:text-slate-100"
              }`}
            >
              PREEMPT_RT
            </button>
            <button
              type="button"
              onClick={() => setMode("preempt_dynamic")}
              className={`px-2.5 py-1 font-mono text-[10px] tracking-wider transition-colors whitespace-nowrap shrink-0 ${
                mode === "preempt_dynamic"
                  ? "bg-amber text-void font-semibold"
                  : "text-mist hover:text-slate-100"
              }`}
            >
              DYNAMIC
            </button>
          </div>

          <button
            type="button"
            onClick={() => setRunning((prev) => !prev)}
            aria-label={running ? "Pause oscilloscope trace" : "Resume oscilloscope trace"}
            className="inline-flex items-center gap-1.5 px-2.5 py-1.5 border border-line bg-void font-mono text-[10px] text-mist hover:text-signal hover:border-signal/60 transition-colors whitespace-nowrap shrink-0"
          >
            {running ? <Pause className="h-3 w-3" /> : <Play className="h-3 w-3" />}
            <span>{running ? "Hold" : "Run"}</span>
          </button>
        </div>
      </div>

      <canvas ref={canvasRef} className="block w-full h-48 sm:h-52" />

      <div className="flex items-center justify-between px-4 py-2.5 border-t border-line font-mono text-[11px] text-fog tabular-nums">
        <span>Illustrative trace · cyclictest on Pi 5</span>
        <span>
          {mode === "preempt_rt" ? "Worst case 11 µs" : "Worst case 20 µs"}
        </span>
      </div>
    </div>
  );
}
