const STEPS = [
  { step: "01", title: "Data Sources", color: "#00c6ff", desc: "FIFA World Rankings (Nov 2025), UEFA Nations League 2024-25, Copa América 2024, AFCON 2025, qualifying campaign stats, club-level performance data from La Liga, Premier League, Bundesliga, Serie A, Champions League, Europa League for all selected international players." },
  { step: "02", title: "Team Strength Engine", color: "#0072ff", desc: "Each team is scored across 4 dimensions: Overall (squad depth + experience), Attack (combined xG from top-5 forwards at clubs), Defense (goals conceded per 90 in qualifiers + clean sheet %), Form (last 10 international matches W/D/L weighted recency), and FIFA Rank Score (normalized 0-100)." },
  { step: "03", title: "Match Probability Model", color: "#7b2ff7", desc: "Uses a sigmoid function on the strength differential to produce Win/Draw/Loss probabilities. Draw probability peaks at 28% when teams are equally matched and decreases with larger gaps. Inspired by Elo rating systems and Bradley-Terry models used in sports analytics." },
  { step: "04", title: "Expected Goals (xG)", color: "#f7971e", desc: "Goals are predicted using a Poisson-like formula: xG = avgGoals × (teamAttack / 75) × (75 / opponentDefense). The 1.35 base rate reflects the historical World Cup average goals per team per game. Final scores are the rounded xG with small variance." },
  { step: "05", title: "Tournament Simulation", color: "#ffd200", desc: "All 72 group stage matches are simulated first. Top 2 from each of 12 groups + 8 best 3rd-place teams (32 total) advance to the Round of 32. Knockout rounds use head-to-head predictions with the higher win probability team advancing." },
  { step: "06", title: "AI Analysis Layer", color: "#ff6b6b", desc: "After simulation, Claude analyses the results using football domain knowledge — tactical systems, key player quality at club level, historical WC patterns — to provide expert commentary explaining why the simulated outcome is or isn't plausible." },
];

const FORMAT = [
  ["Teams", "48 (expanded from 32)"],
  ["Groups", "12 groups of 4"],
  ["Advance", "Top 2 + 8 best 3rd place"],
  ["Matches", "104 total"],
  ["Round of 32", "New! 32 teams"],
  ["Dates", "June 11 – July 19, 2026"],
];

export default function ModelTab({ loading, simCount, onRun }) {
  return (
    <div>
      <div style={{ background: "#111122", border: "1px solid #2a2a40", borderRadius: "12px", padding: "20px", marginBottom: "16px" }}>
        <h2 style={{ color: "#ffd200", margin: "0 0 16px", fontSize: "18px" }}>🧠 Model Architecture & Thought Process</h2>
        {STEPS.map((item) => (
          <div key={item.step} style={{ display: "flex", gap: "14px", marginBottom: "14px", alignItems: "flex-start" }}>
            <div style={{ minWidth: "32px", height: "32px", borderRadius: "8px", background: item.color, display: "flex", alignItems: "center", justifyContent: "center", fontSize: "11px", fontWeight: 900, color: "#000" }}>{item.step}</div>
            <div>
              <div style={{ fontWeight: 800, color: item.color, fontSize: "14px", marginBottom: "3px" }}>{item.title}</div>
              <div style={{ fontSize: "13px", color: "#aaa", lineHeight: "1.5" }}>{item.desc}</div>
            </div>
          </div>
        ))}
      </div>

      <div style={{ background: "#111122", border: "1px solid #ffd200", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
        <h3 style={{ color: "#ffd200", margin: "0 0 8px" }}>📊 Tournament Format (2026 Expanded)</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", fontSize: "13px", color: "#bbb" }}>
          {FORMAT.map(([k, v]) => (
            <div key={k} style={{ background: "#1a1a2e", borderRadius: "6px", padding: "8px 10px" }}>
              <span style={{ color: "#666" }}>{k}: </span>
              <span style={{ color: "#e0e0e0", fontWeight: 700 }}>{v}</span>
            </div>
          ))}
        </div>
      </div>

      <button onClick={onRun} disabled={loading} style={{
        width: "100%", padding: "16px", background: loading ? "#2a2a3a" : "linear-gradient(135deg, #ffd200, #f7971e)",
        border: "none", borderRadius: "12px", fontSize: "16px", fontWeight: 900,
        color: loading ? "#666" : "#0d0d1a", cursor: loading ? "not-allowed" : "pointer",
        letterSpacing: "2px", textTransform: "uppercase", transition: "all 0.3s",
        boxShadow: loading ? "none" : "0 4px 20px rgba(255,210,0,0.3)",
      }}>
        {loading ? "⚙️ SIMULATING 104 MATCHES..." : simCount > 0 ? "🔄 RE-SIMULATE TOURNAMENT" : "🚀 RUN FULL SIMULATION"}
      </button>
    </div>
  );
}
