import { useState } from "react";
import MatchCard from "../components/MatchCard.jsx";
import { getStrength } from "../data/teamStrength.js";
import { flag } from "../data/flags.js";
import { getInsight } from "../api/getInsight.js";

export default function FinalTab({ results, onRerun }) {
  const [aiInsight, setAiInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);
  const champion = results.champion;

  const loadInsight = async () => {
    setInsightLoading(true);
    setAiInsight("");
    try {
      setAiInsight(await getInsight(results));
    } catch (e) {
      setAiInsight(`Could not load AI insight: ${e.message}`);
    }
    setInsightLoading(false);
  };

  return (
    <>
      <div style={{ textAlign: "center", padding: "20px", marginBottom: "16px" }}>
        <div style={{ fontSize: "60px", marginBottom: "8px" }}>🏆</div>
        <div style={{ fontSize: "12px", letterSpacing: "4px", color: "#666", marginBottom: "8px" }}>PREDICTED CHAMPION</div>
        <div style={{ fontSize: "clamp(24px,6vw,40px)", fontWeight: 900, color: "#ffd200" }}>
          {flag(champion)} {champion}
        </div>
        <div style={{ fontSize: "12px", color: "#888", marginTop: "8px" }}>
          Overall Strength: {getStrength(champion).overall}/100
        </div>
      </div>

      {results.final[0]?.pred && (
        <div style={{ background: "linear-gradient(135deg,#1a1a2e,#0d0d1a)", border: "2px solid #ffd200", borderRadius: "16px", padding: "20px", marginBottom: "16px" }}>
          <h3 style={{ color: "#ffd200", margin: "0 0 12px", textAlign: "center" }}>THE FINAL</h3>
          <MatchCard match={results.final[0]} />
        </div>
      )}

      {results.sf.map((m, i) => m.pred && (
        <div key={i} style={{ marginBottom: "8px" }}>
          <div style={{ fontSize: "11px", color: "#666", marginBottom: "4px" }}>SEMI-FINAL {i + 1}</div>
          <MatchCard match={m} />
        </div>
      ))}

      <button onClick={loadInsight} disabled={insightLoading} style={{
        width: "100%", padding: "14px", marginTop: "8px",
        background: insightLoading ? "#1a1a2e" : "linear-gradient(135deg,#7b2ff7,#0072ff)",
        border: "none", borderRadius: "12px", color: "#fff", cursor: insightLoading ? "not-allowed" : "pointer",
        fontSize: "14px", fontWeight: 700, fontFamily: "inherit",
      }}>
        {insightLoading ? "🤖 Analysing results..." : "🤖 Get AI Expert Analysis"}
      </button>

      {aiInsight && (
        <div style={{ background: "#111122", border: "1px solid #7b2ff7", borderRadius: "12px", padding: "16px", marginTop: "12px" }}>
          <div style={{ fontSize: "11px", color: "#7b2ff7", letterSpacing: "3px", marginBottom: "10px" }}>AI TACTICAL ANALYSIS</div>
          {aiInsight.split("\n\n").map((para, i) => (
            <p key={i} style={{ fontSize: "13px", color: "#bbb", lineHeight: "1.6", margin: "0 0 10px" }}>{para}</p>
          ))}
        </div>
      )}

      <button onClick={onRerun} style={{
        width: "100%", marginTop: "12px", padding: "12px",
        background: "transparent", border: "1px solid #333",
        borderRadius: "12px", color: "#666", cursor: "pointer",
        fontSize: "13px", fontFamily: "inherit",
      }}>
        🔄 Run New Simulation
      </button>
    </>
  );
}
