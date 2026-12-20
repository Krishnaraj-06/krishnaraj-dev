import { ImageResponse } from "next/og";

export const size = {
  width: 1200,
  height: 630,
};

export const contentType = "image/png";

export default function OpenGraphImage() {
  return new ImageResponse(
    (
      <div
        style={{
          width: "100%",
          height: "100%",
          display: "flex",
          flexDirection: "column",
          justifyContent: "space-between",
          backgroundColor: "#f4f3ef",
          padding: "64px",
          color: "#14140f",
          fontFamily: "sans-serif",
        }}
      >
        <div style={{ display: "flex", alignItems: "center", justifyContent: "space-between" }}>
          <div
            style={{
              display: "flex",
              alignItems: "center",
              gap: "16px",
            }}
          >
            <div
              style={{
                width: "56px",
                height: "56px",
                borderRadius: "16px",
                backgroundColor: "#ffd84d",
                border: "3px solid #14140f",
                display: "flex",
                alignItems: "center",
                justifyContent: "center",
                fontSize: "28px",
                fontWeight: 800,
              }}
            >
              K
            </div>
            <span style={{ fontSize: "28px", fontWeight: 700 }}>Krishnaraj Singh</span>
          </div>

          <div
            style={{
              padding: "10px 22px",
              borderRadius: "999px",
              backgroundColor: "#14140f",
              color: "#f4f3ef",
              fontSize: "18px",
              fontWeight: 600,
            }}
          >
            B.E. CE &apos;27 · Mumbai
          </div>
        </div>

        <div style={{ display: "flex", flexDirection: "column", gap: "18px" }}>
          <div style={{ fontSize: "68px", fontWeight: 800, lineHeight: 1.05, letterSpacing: "-0.04em" }}>
            Resilient Backends &amp; Verified AI Systems.
          </div>
          <div style={{ fontSize: "26px", color: "#4a4a43" }}>
            Software Development Engineer · Former AI Intern at Cisco · 6 CI-Tested Systems
          </div>
        </div>

        <div style={{ display: "flex", gap: "16px" }}>
          {[
            { label: "CISCO AI INTERN", bg: "#8db8ff" },
            { label: "LEETCODE 72D STREAK", bg: "#cdeb6a" },
            { label: "AWS CERTIFIED x2", bg: "#ffd84d" },
            { label: "6/6 CI GREEN", bg: "#f5a9cb" },
          ].map((badge) => (
            <div
              key={badge.label}
              style={{
                padding: "12px 22px",
                borderRadius: "16px",
                backgroundColor: badge.bg,
                border: "3px solid #14140f",
                fontSize: "18px",
                fontWeight: 700,
              }}
            >
              {badge.label}
            </div>
          ))}
        </div>
      </div>
    ),
    {
      ...size,
    }
  );
}
