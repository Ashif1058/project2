export default function Header() {
  return (
    <div style={{
      background: "linear-gradient(135deg, #0d0d1a 0%, #1a1a3a 50%, #0d1a2a 100%)",
      borderBottom: "2px solid #ffd200",
      padding: "24px 20px 16px",
      position: "relative",
      overflow: "hidden",
    }}>
      <div style={{
        position: "absolute", inset: 0,
        backgroundImage: "radial-gradient(ellipse at 20% 50%, rgba(0,114,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(255,210,0,0.10) 0%, transparent 60%)",
      }} />
      <div style={{ position: "relative" }}>
        <div style={{ fontSize: "11px", letterSpacing: "4px", color: "#ffd200", textTransform: "uppercase", marginBottom: "4px" }}>
          AI-POWERED · MULTI-LEAGUE DATA · 2026 EDITION
        </div>
        <h1 style={{ margin: 0, fontSize: "clamp(22px,5vw,36px)", fontWeight: 900, letterSpacing: "1px", lineHeight: 1.1 }}>
          ⚽ WORLD CUP 2026<br />
          <span style={{ color: "#ffd200" }}>ML PREDICTOR</span>
        </h1>
        <p style={{ margin: "8px 0 0", fontSize: "12px", color: "#888", maxWidth: "500px" }}>
          Simulates all 104 matches using FIFA rankings, club form (La Liga, UCL, PL, Bundesliga) & squad data for all 48 qualified nations
        </p>
      </div>
    </div>
  );
}
