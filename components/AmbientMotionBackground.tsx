"use client";

/**
 * Full-viewport subtle motion layer: soft gradient orbs that drift slowly
 * to fill left/right margins and add depth without distracting.
 */
export default function AmbientMotionBackground() {
  return (
    <div
      className="fixed inset-0 -z-20 overflow-hidden pointer-events-none"
      aria-hidden
    >
      {/* Left margin – coral glow */}
      <div
        className="absolute w-[min(80vw,800px)] h-[120%] -left-[30%] top-1/2 -translate-y-1/2 rounded-full opacity-[0.15] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.70 0.18 25 / 0.5) 0%, transparent 70%)",
          animation: "ambient-drift-1 22s ease-in-out infinite",
        }}
      />
      {/* Right margin – warm accent */}
      <div
        className="absolute w-[min(70vw,700px)] h-[110%] -right-[25%] top-1/2 -translate-y-1/2 rounded-full opacity-[0.12] blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.75 0.16 45 / 0.45) 0%, transparent 70%)",
          animation: "ambient-drift-2 26s ease-in-out infinite",
        }}
      />
      {/* Far left – very subtle */}
      <div
        className="absolute w-[min(50vw,500px)] h-[80%] left-[-20%] top-[20%] rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.65 0.12 25 / 0.35) 0%, transparent 65%)",
          animation: "ambient-drift-3 30s ease-in-out infinite",
        }}
      />
      {/* Far right – very subtle */}
      <div
        className="absolute w-[min(55vw,550px)] h-[90%] right-[-22%] bottom-0 rounded-full blur-3xl"
        style={{
          background:
            "radial-gradient(ellipse at center, oklch(0.70 0.14 45 / 0.3) 0%, transparent 65%)",
          animation: "ambient-drift-2 28s ease-in-out infinite 2s",
        }}
      />
      {/* Center wash – very faint pulse */}
      <div
        className="absolute inset-0"
        style={{
          background:
            "radial-gradient(ellipse 80% 60% at 50% 50%, oklch(0.70 0.12 25 / 0.08) 0%, transparent 55%)",
          animation: "ambient-pulse 12s ease-in-out infinite",
        }}
      />
    </div>
  );
}
