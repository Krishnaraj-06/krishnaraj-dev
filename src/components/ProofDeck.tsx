"use client";

import { useState } from "react";
import { ArrowRight } from "lucide-react";
import { PROOF_CARDS } from "@/data/portfolio";

export function ProofDeck() {
  const [order, setOrder] = useState<number[]>(() =>
    PROOF_CARDS.map((_, i) => i)
  );
  const [dragX, setDragX] = useState(0);
  const [dragging, setDragging] = useState(false);
  const [startX, setStartX] = useState<number | null>(null);

  const rotateNext = () => {
    setOrder((prev) => [...prev.slice(1), prev[0]]);
  };

  const onPointerDown = (e: React.PointerEvent<HTMLDivElement>) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    setDragging(true);
    setStartX(e.clientX);
  };

  const onPointerMove = (e: React.PointerEvent<HTMLDivElement>) => {
    if (!dragging || startX === null) return;
    setDragX(e.clientX - startX);
  };

  const onPointerUp = () => {
    if (!dragging) return;
    if (Math.abs(dragX) > 68) {
      rotateNext();
    }
    setDragging(false);
    setStartX(null);
    setDragX(0);
  };

  const frontIdx = order[0];
  const displayNumber = String(frontIdx + 1).padStart(2, "0");
  const totalCount = String(PROOF_CARDS.length).padStart(2, "0");

  return (
    <div className="grid items-center gap-10 lg:grid-cols-12">
      {/* Left Intro & Chunk Controls */}
      <div className="lg:col-span-5">
        <div className="font-[family-name:var(--font-mono)] text-xs font-semibold uppercase tracking-widest text-[var(--text-muted)]">
          VERIFIED PROOF
        </div>
        <h2 className="mt-2 text-3xl font-bold tracking-tight text-[var(--text-primary)] sm:text-5xl">
          Code that holds up in interviews
        </h2>
        <p className="mt-4 max-w-md text-base leading-relaxed text-[var(--text-secondary)]">
          Verified engineering artifacts from my GitHub commits, Cisco work,
          and automated CI suites.
        </p>

        <div className="mt-7 flex items-center gap-4">
          <button
            type="button"
            onClick={rotateNext}
            className="chunk chunk-yellow inline-flex h-12 items-center gap-2 px-5 text-xs"
          >
            Next one
            <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
          </button>

          <div className="font-[family-name:var(--font-pixel)] text-2xl text-[var(--text-primary)]">
            {displayNumber}{" "}
            <span className="text-[var(--text-muted)]">/ {totalCount}</span>
          </div>
        </div>
      </div>

      {/* Right Draggable Card Stack */}
      <div className="relative flex flex-col items-center lg:col-span-7">
        <div className="mb-3 self-end font-[family-name:var(--font-hand)] text-xl font-semibold text-[var(--text-secondary)]">
          drag me &lt;-&gt;
        </div>

        <div className="relative h-[300px] w-full max-w-[520px] sm:h-[280px]">
          {order
            .slice(0, 4)
            .reverse()
            .map((cardIdx, stackPos, arr) => {
              const depth = arr.length - 1 - stackPos;
              const isFront = depth === 0;
              const card = PROOF_CARDS[cardIdx];

              const restRotate = depth === 0 ? 0 : depth % 2 === 1 ? -3.5 : 3.5;
              const restY = depth * 9;
              const restScale = 1 - depth * 0.035;

              const transform = isFront
                ? `translate3d(${dragX}px, ${Math.abs(dragX) * 0.06}px, 0) rotate(${
                    dragX * 0.05
                  }deg)`
                : `translate3d(${depth * 6}px, ${restY}px, 0) rotate(${restRotate}deg) scale(${restScale})`;

              return (
                <div
                  key={card.id}
                  onPointerDown={isFront ? onPointerDown : undefined}
                  onPointerMove={isFront ? onPointerMove : undefined}
                  onPointerUp={isFront ? onPointerUp : undefined}
                  onPointerCancel={isFront ? onPointerUp : undefined}
                  style={{
                    backgroundColor: card.tone,
                    color: "#14140f",
                    transform,
                    zIndex: 10 - depth,
                    touchAction: isFront ? "none" : "auto",
                  }}
                  className={`absolute inset-0 flex flex-col justify-between rounded-[26px] border-2 border-[#14140f] p-6 shadow-[4px_6px_0_#14140f] select-none sm:p-8 ${
                    isFront ? "cursor-grab active:cursor-grabbing" : "pointer-events-none"
                  } ${
                    !dragging
                      ? "transition-transform duration-300 ease-[cubic-bezier(0.22,1,0.36,1)]"
                      : ""
                  }`}
                >
                  <div>
                    <div className="flex items-center justify-between gap-2">
                      <span className="rounded-xl border-2 border-[#14140f] bg-white px-3 py-1 font-[family-name:var(--font-pixel)] text-lg font-bold tracking-tight text-[#14140f] shadow-[2px_3px_0_#14140f]">
                        {card.visualMetric}
                      </span>
                      <span className="rounded-full border border-[#14140f]/25 bg-white/60 px-2.5 py-0.5 font-[family-name:var(--font-mono)] text-[10px] font-bold">
                        VERIFIED
                      </span>
                    </div>

                    <div className="mt-3.5 flex flex-wrap gap-1.5">
                      {card.flowPills.map((pill) => (
                        <span
                          key={pill}
                          className="rounded-lg border border-[#14140f]/20 bg-white/55 px-2.5 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold"
                        >
                          {pill}
                        </span>
                      ))}
                    </div>
                  </div>

                  <p className="text-sm font-medium leading-relaxed sm:text-base">
                    {card.quote}
                  </p>

                  <div className="flex items-center justify-between border-t border-[#14140f]/15 pt-3">
                    <div>
                      <div className="text-sm font-bold">{card.author}</div>
                      <div className="font-[family-name:var(--font-mono)] text-[11px] opacity-80">
                        {card.role}
                      </div>
                    </div>
                  </div>
                </div>
              );
            })}
        </div>
      </div>
    </div>
  );
}
