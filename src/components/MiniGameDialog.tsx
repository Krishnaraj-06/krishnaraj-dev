"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw, Trophy, X } from "lucide-react";

interface MiniGameDialogProps {
  open: boolean;
  onClose: () => void;
}

export function MiniGameDialog({ open, onClose }: MiniGameDialogProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const canvasRef = useRef<HTMLCanvasElement>(null);
  const [score, setScore] = useState(0);
  const [highScore, setHighScore] = useState(0);
  const [gameOver, setGameOver] = useState(false);
  const [runId, setRunId] = useState(0);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    if (open) {
      if (!d.open) d.showModal();
    } else if (d.open) {
      d.close();
    }
  }, [open]);

  useEffect(() => {
    const d = dialogRef.current;
    if (!d) return;
    const handleClose = () => {
      d.returnValue = "";
      onClose();
    };
    d.addEventListener("close", handleClose);
    return () => d.removeEventListener("close", handleClose);
  }, [onClose]);

  useEffect(() => {
    if (!open) return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext("2d");
    if (!ctx) return;

    const W = 520;
    const H = 300;
    let paddleX = W / 2 - 42;
    const paddleW = 84;
    const paddleH = 12;
    let localScore = 0;
    let alive = true;
    let frame = 0;

    type Drop = { x: number; y: number; speed: number; isBug: boolean };
    const drops: Drop[] = [];

    const keys = { left: false, right: false };
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") keys.left = true;
      if (e.key === "ArrowRight" || e.key === "d") keys.right = true;
    };
    const onKeyUp = (e: KeyboardEvent) => {
      if (e.key === "ArrowLeft" || e.key === "a") keys.left = false;
      if (e.key === "ArrowRight" || e.key === "d") keys.right = false;
    };
    const onPointerMove = (e: PointerEvent) => {
      const rect = canvas.getBoundingClientRect();
      const relX = ((e.clientX - rect.left) / rect.width) * W;
      paddleX = Math.max(8, Math.min(W - paddleW - 8, relX - paddleW / 2));
    };

    window.addEventListener("keydown", onKeyDown);
    window.addEventListener("keyup", onKeyUp);
    canvas.addEventListener("pointermove", onPointerMove);

    let tickCount = 0;
    const loop = () => {
      tickCount++;
      if (keys.left) paddleX = Math.max(8, paddleX - 6);
      if (keys.right) paddleX = Math.min(W - paddleW - 8, paddleX + 6);

      if (tickCount % 30 === 0) {
        drops.push({
          x: 24 + Math.random() * (W - 48),
          y: -14,
          speed: 2.3 + Math.min(localScore / 100, 2.6),
          isBug: Math.random() < 0.3,
        });
      }

      ctx.fillStyle = "#14140f";
      ctx.fillRect(0, 0, W, H);

      // Subtle retro grid
      ctx.strokeStyle = "rgba(244,243,239,0.06)";
      ctx.lineWidth = 1;
      for (let gx = 0; gx < W; gx += 32) {
        ctx.beginPath();
        ctx.moveTo(gx, 0);
        ctx.lineTo(gx, H);
        ctx.stroke();
      }

      // Draw & update drops
      for (let i = drops.length - 1; i >= 0; i--) {
        const d = drops[i];
        d.y += d.speed;

        ctx.fillStyle = d.isBug ? "#f0533c" : "#cdeb6a";
        ctx.beginPath();
        ctx.roundRect(d.x - 10, d.y - 10, 20, 20, 6);
        ctx.fill();

        ctx.fillStyle = "#14140f";
        ctx.font = "bold 11px monospace";
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
        ctx.fillText(d.isBug ? "!" : "OK", d.x, d.y);

        // Collision with paddle
        if (
          d.y + 10 >= H - 28 &&
          d.y - 10 <= H - 16 &&
          d.x >= paddleX - 8 &&
          d.x <= paddleX + paddleW + 8
        ) {
          if (d.isBug) {
            alive = false;
            setGameOver(true);
            setHighScore((prev) => Math.max(prev, localScore));
          } else {
            localScore += 10;
            setScore(localScore);
          }
          drops.splice(i, 1);
          continue;
        }

        if (d.y > H + 20) {
          drops.splice(i, 1);
        }
      }

      // Paddle
      ctx.fillStyle = "#ffd84d";
      ctx.beginPath();
      ctx.roundRect(paddleX, H - 28, paddleW, paddleH, 6);
      ctx.fill();

      if (alive) {
        frame = requestAnimationFrame(loop);
      }
    };

    frame = requestAnimationFrame(loop);

    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("keydown", onKeyDown);
      window.removeEventListener("keyup", onKeyUp);
      canvas.removeEventListener("pointermove", onPointerMove);
    };
  }, [open, runId]);

  const restart = () => {
    setScore(0);
    setGameOver(false);
    setRunId((n) => n + 1);
  };

  return (
    <dialog
      ref={dialogRef}
      {...({ closedby: "any" } as Record<string, string>)}
      aria-labelledby="minigame-title"
      className="game-dialog"
    >
      <div className="p-6">
        <div className="flex items-center justify-between border-b border-[var(--border-subtle)] pb-4">
          <div>
            <h1
              id="minigame-title"
              className="font-[family-name:var(--font-pixel)] text-2xl font-bold text-[var(--text-primary)]"
            >
              CI PIPELINE CATCHER
            </h1>
            <p className="text-xs text-[var(--text-muted)]">
              Catch green CI passes (+10) · Dodge red race-condition bugs (!)
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            autoFocus
            aria-label="Close mini-game"
            className="inline-flex h-9 w-9 items-center justify-center rounded-full border border-[var(--border-subtle)] text-[var(--text-secondary)] hover:bg-[var(--bg-elevated)]"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="mt-4 flex items-center justify-between font-[family-name:var(--font-mono)] text-xs">
          <span>
            SCORE: <strong className="text-base">{score}</strong>
          </span>
          <span className="inline-flex items-center gap-1.5 text-[var(--text-secondary)]">
            <Trophy className="h-3.5 w-3.5 text-[#d97706]" aria-hidden="true" />
            BEST: <strong>{Math.max(highScore, score)}</strong>
          </span>
        </div>

        <div className="relative mt-3 overflow-hidden rounded-2xl border-2 border-[#14140f]">
          <canvas
            ref={canvasRef}
            width={520}
            height={300}
            className="block h-auto w-full cursor-crosshair touch-none"
          />

          {gameOver ? (
            <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#14140f]/85 text-center text-[#f4f3ef]">
              <div className="font-[family-name:var(--font-pixel)] text-3xl text-[#f0533c]">
                BUILD FAILED!
              </div>
              <p className="mt-1 font-[family-name:var(--font-mono)] text-xs text-[#a6a79f]">
                A race condition slipped into production. Score: {score}
              </p>
              <button
                type="button"
                onClick={restart}
                className="chunk chunk-yellow mt-5 inline-flex h-11 items-center gap-2 px-5 text-xs"
              >
                <RotateCcw className="h-3.5 w-3.5" aria-hidden="true" />
                Retry Build
              </button>
            </div>
          ) : null}
        </div>
      </div>
    </dialog>
  );
}
