"use client";

import { useState } from "react";
import { ArrowRight, Play, ShieldAlert, ShieldCheck } from "lucide-react";
import { CAPABILITIES } from "@/data/portfolio";
import { playClickSound } from "@/utils/sound";

function ConcurrencySandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const [lockEnabled, setLockEnabled] = useState(true);
  const [runLog, setRunLog] = useState<string[]>([
    "Ready. Toggle pg_advisory_xact_lock and fire 2 sync requests.",
  ]);

  const simulateSyncs = () => {
    playClickSound(soundEnabled, lockEnabled ? 640 : 320);
    if (lockEnabled) {
      setRunLog([
        "[Req A] SELECT pg_advisory_xact_lock(42) -> ACQUIRED",
        "[Req B] Waiting on lock(42) ... serialized cleanly",
        "[Req A] MERGE 500 Neo4j commits -> 0 duplicates (200 OK)",
        "[Req B] Acquired -> SHA match -> 0 redundant writes",
      ]);
    } else {
      setRunLog([
        "[Req A] App check: synced=false -> starting ingest",
        "[Req B] App check: synced=false -> RACE CONDITION!",
        "[WARN]  Overlapping Neo4j MERGE collided on Project(42)",
      ]);
    }
  };

  return (
    <div className="my-4 rounded-2xl border border-[#14140f]/20 bg-[#14140f] p-4 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ef]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            playClickSound(soundEnabled, 480);
            setLockEnabled((v) => !v);
          }}
          className={`inline-flex items-center gap-1.5 rounded-full px-3 py-1 text-[11px] font-semibold ${
            lockEnabled
              ? "bg-[#cdeb6a] text-[#14140f]"
              : "bg-[#f0533c] text-white"
          }`}
        >
          {lockEnabled ? (
            <ShieldCheck className="h-3.5 w-3.5" aria-hidden="true" />
          ) : (
            <ShieldAlert className="h-3.5 w-3.5" aria-hidden="true" />
          )}
          Lock: {lockEnabled ? "ON" : "OFF"}
        </button>

        <button
          type="button"
          onClick={(e) => {
            e.stopPropagation();
            simulateSyncs();
          }}
          className="inline-flex items-center gap-1.5 rounded-full bg-[#ffd84d] px-3 py-1 text-[11px] font-bold text-[#14140f] hover:bg-[#ffe066]"
        >
          <Play className="h-3 w-3" aria-hidden="true" />
          Fire 2 Syncs
        </button>
      </div>

      <div className="mt-3 space-y-1 text-[11px] leading-relaxed">
        {runLog.map((line) => (
          <div
            key={line}
            className={
              line.includes("RACE") || line.includes("WARN")
                ? "text-[#ff7a45]"
                : "text-[#e6e5de]"
            }
          >
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

function PolyglotRouterSandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const [store, setStore] = useState<"pg" | "postgis" | "neo4j">("pg");

  const snippets = {
    pg: [
      "-- PostgreSQL 16 (AgentGraph-SE)",
      "SELECT pg_advisory_xact_lock(:project_id);",
      "INSERT INTO commits ... ON CONFLICT (sha) DO NOTHING;",
    ],
    postgis: [
      "-- PostGIS + pgvector (CivicPulse AI)",
      "ORDER BY (0.40 * (1 - (emb <=> $1)))",
      "       + (0.25 * EXP(-ST_Distance(geom, $2) / 500));",
    ],
    neo4j: [
      "-- Neo4j 500-Batch Upsert (AgentGraph-SE)",
      "UNWIND $rows AS r MERGE (c:Commit {sha: r.sha})",
      "MERGE (d:Developer {email: r.email})-[:AUTHORED]->(c);",
    ],
  };

  return (
    <div className="my-4 rounded-2xl border border-[#14140f]/20 bg-[#14140f] p-4 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ef]">
      <div className="flex flex-wrap gap-1.5 border-b border-white/15 pb-3">
        {(
          [
            { id: "pg", label: "PostgreSQL" },
            { id: "postgis", label: "PostGIS + Vector" },
            { id: "neo4j", label: "Neo4j 500-Batch" },
          ] as const
        ).map((tab) => (
          <button
            key={tab.id}
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              playClickSound(soundEnabled, 520);
              setStore(tab.id);
            }}
            className={`rounded-full px-3 py-1 text-[11px] font-semibold ${
              store === tab.id
                ? "bg-[#8db8ff] text-[#14140f]"
                : "bg-white/10 text-white/80 hover:bg-white/20"
            }`}
          >
            {tab.label}
          </button>
        ))}
      </div>
      <div className="mt-3 space-y-1 text-[11px] text-[#e6e5de]">
        {snippets[store].map((line) => (
          <div key={line} className="truncate">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

function NetSageValidatorSandbox({ soundEnabled }: { soundEnabled: boolean }) {
  const [preset, setPreset] = useState<"gw" | "dup" | "clean">("gw");

  const presets = {
    gw: {
      label: "Bad Gateway",
      status: "FAIL · L3 GATEWAY",
      lines: [
        "ip=10.10.20.14/24 | gw=10.10.30.1",
        "[RULE_GW_SUBNET] Out-of-subnet gateway detected!",
        "Blocked LLM push -> Escalated to HITL Review",
      ],
    },
    dup: {
      label: "Duplicate IP",
      status: "FAIL · L2/L3 CONFLICT",
      lines: [
        "Gi0/1=192.168.1.10 | Gi0/2=192.168.1.10",
        "[RULE_DUP_IP] Overlapping interface IP detected!",
        "Deterministic JSON diagnostic emitted (Confirmed)",
      ],
    },
    clean: {
      label: "Valid Trunk",
      status: "PASS · 33/33 RULES",
      lines: [
        "VLAN 20 active · DHCP pool OK · LPM route OK",
        "[RULE_ALL] Zero deterministic conflicts",
        "Passed to engineer sign-off queue",
      ],
    },
  };

  const active = presets[preset];

  return (
    <div className="my-4 rounded-2xl border border-[#14140f]/20 bg-[#14140f] p-4 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ef]">
      <div className="flex flex-wrap items-center justify-between gap-2 border-b border-white/15 pb-3">
        <div className="flex flex-wrap gap-1.5">
          {(["gw", "dup", "clean"] as const).map((k) => (
            <button
              key={k}
              type="button"
              onClick={(e) => {
                e.stopPropagation();
                playClickSound(soundEnabled, k === "clean" ? 640 : 400);
                setPreset(k);
              }}
              className={`rounded-full px-2.5 py-1 text-[10px] font-semibold ${
                preset === k
                  ? "bg-[#cdeb6a] text-[#14140f]"
                  : "bg-white/10 text-white/80"
              }`}
            >
              {presets[k].label}
            </button>
          ))}
        </div>
        <span
          className={`text-[10px] font-bold ${
            preset === "clean" ? "text-[#cdeb6a]" : "text-[#ff7a45]"
          }`}
        >
          {active.status}
        </span>
      </div>
      <div className="mt-3 space-y-1 text-[11px]">
        {active.lines.map((line) => (
          <div key={line} className="truncate">
            {line}
          </div>
        ))}
      </div>
    </div>
  );
}

function AttendIQCheckInSandbox() {
  const [distanceM, setDistanceM] = useState(65);
  const [faceDist, setFaceDist] = useState(0.32);

  const gpsPass = distanceM <= 100;
  const facePass = faceDist <= 0.45;
  const ok = gpsPass && facePass;

  return (
    <div
      onClick={(e) => e.stopPropagation()}
      className="my-4 rounded-2xl border border-[#14140f]/20 bg-[#14140f] p-4 font-[family-name:var(--font-mono)] text-xs text-[#f4f3ef]"
    >
      <div className="grid gap-3 border-b border-white/15 pb-3 sm:grid-cols-2">
        <label className="block text-[10px]">
          <span>GPS Radius: {distanceM}m (max 100m)</span>
          <input
            type="range"
            min={10}
            max={180}
            value={distanceM}
            onChange={(e) => setDistanceM(Number(e.target.value))}
            className="mt-1 w-full accent-[#ffd84d]"
          />
        </label>
        <label className="block text-[10px]">
          <span>Face Delta: {faceDist.toFixed(2)} (max 0.45)</span>
          <input
            type="range"
            min={20}
            max={65}
            value={Math.round(faceDist * 100)}
            onChange={(e) => setFaceDist(Number(e.target.value) / 100)}
            className="mt-1 w-full accent-[#8db8ff]"
          />
        </label>
      </div>
      <div className="mt-2.5 flex items-center justify-between text-[11px]">
        <span>
          POST /student/checkin -&gt;{" "}
          <strong className={ok ? "text-[#cdeb6a]" : "text-[#f0533c]"}>
            {ok
              ? "200 CHECKED_IN"
              : !gpsPass
                ? "403 OUTSIDE_RADIUS"
                : "403 FACE_MISMATCH"}
          </strong>
        </span>
      </div>
    </div>
  );
}

export function ServicesAccordion({
  soundEnabled,
  onAskAbout,
}: {
  soundEnabled: boolean;
  onAskAbout: (topic: string) => void;
}) {
  const [openIndex, setOpenIndex] = useState(0);

  return (
    <div className="flex flex-col gap-3.5 lg:h-[500px] lg:flex-row">
      {CAPABILITIES.map((cap, idx) => {
        const isOpen = idx === openIndex;
        return (
          <div
            key={cap.num}
            data-open={isOpen}
            style={{
              backgroundColor: cap.tone,
              color: "#14140f",
              flex: isOpen ? "3.5 1 0%" : "1 1 0%",
            }}
            onClick={() => {
              if (!isOpen) playClickSound(soundEnabled, 460 + idx * 55);
              setOpenIndex(idx);
            }}
            className="svc-slab relative flex min-w-0 cursor-pointer flex-col justify-between overflow-hidden rounded-[26px] border-2 border-[#14140f] p-5 shadow-[3px_4px_0_#14140f] lg:p-6"
          >
            <div className="flex items-start justify-between gap-2">
              <span className="text-4xl font-bold tracking-tighter sm:text-5xl">
                {cap.num}
              </span>
              <span
                className={`rounded-full border border-[#14140f]/20 bg-white/65 px-3 py-1 font-[family-name:var(--font-mono)] text-[10px] font-semibold uppercase tracking-wider transition-opacity duration-300 ${
                  isOpen ? "opacity-100" : "opacity-0"
                }`}
              >
                Interactive Sandbox
              </span>
            </div>

            {isOpen ? (
              idx === 0 ? (
                <ConcurrencySandbox soundEnabled={soundEnabled} />
              ) : idx === 1 ? (
                <PolyglotRouterSandbox soundEnabled={soundEnabled} />
              ) : idx === 2 ? (
                <NetSageValidatorSandbox soundEnabled={soundEnabled} />
              ) : (
                <AttendIQCheckInSandbox />
              )
            ) : null}

            <div className="mt-auto flex items-end justify-between gap-4">
              <div className="min-w-0">
                <h3 className="svc-vertical-title text-2xl font-bold leading-tight tracking-tight sm:text-[28px]">
                  {cap.title}
                </h3>
                {isOpen ? (
                  <p className="mt-2 max-w-md text-sm leading-relaxed text-[#14140f]/85 sm:text-base">
                    {cap.description}
                  </p>
                ) : null}
                {isOpen ? (
                  <button
                    type="button"
                    onClick={(e) => {
                      e.stopPropagation();
                      playClickSound(soundEnabled, 600);
                      onAskAbout(cap.title);
                    }}
                    className="mt-3.5 inline-flex items-center gap-2 rounded-full bg-[#14140f] px-4 py-2 text-xs font-semibold text-[#f4f3ef] transition-transform hover:translate-x-0.5"
                  >
                    Open full system spec
                    <ArrowRight className="h-3.5 w-3.5" aria-hidden="true" />
                  </button>
                ) : null}
              </div>

              {!isOpen ? (
                <button
                  type="button"
                  aria-label={`Expand ${cap.title}`}
                  onClick={(e) => {
                    e.stopPropagation();
                    playClickSound(soundEnabled, 460 + idx * 55);
                    setOpenIndex(idx);
                  }}
                  className="hidden h-8 w-8 shrink-0 items-center justify-center rounded-full border border-[#14140f]/25 bg-white/55 text-xs font-bold lg:inline-flex"
                >
                  +
                </button>
              ) : null}
            </div>
          </div>
        );
      })}
    </div>
  );
}
