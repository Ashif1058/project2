import ProbBar from "./ProbBar.jsx";
import { withFlag } from "../data/flags.js";

export default function MatchCard({ match }) {
  if (!match.pred) return null;
  const { pred, winner } = match;
  return (
    <div style={{ background: "#1a1a2e", border: "1px solid #2a2a40", borderRadius: "10px", padding: "12px", marginBottom: "8px" }}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "6px" }}>
        <span style={{ fontSize: "13px", color: "#e0e0e0" }}>{withFlag(pred.teamA)}</span>
        <span style={{ fontSize: "11px", color: "#ffd200", fontWeight: 700, padding: "2px 8px", background: "#2a2a1a", borderRadius: "4px" }}>
          {pred.predictedScore}
        </span>
        <span style={{ fontSize: "13px", color: "#e0e0e0" }}>{withFlag(pred.teamB)}</span>
      </div>
      <ProbBar a={pred.winProbA} d={pred.drawProb} b={pred.winProbB} teamA={pred.teamA} teamB={pred.teamB} />
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "10px", color: "#666", marginTop: "4px" }}>
        <span>xG: {pred.xgA}</span>
        <span style={{ color: "#00c6ff" }}>🏆 {winner}</span>
        <span>xG: {pred.xgB}</span>
      </div>
    </div>
  );
}
