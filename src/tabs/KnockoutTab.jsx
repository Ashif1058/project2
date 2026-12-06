import ProbBar from "../components/ProbBar.jsx";
import { flag } from "../data/flags.js";

const card = { background: "#111122", border: "1px solid #2a2a40", borderRadius: "10px", padding: "10px", fontSize: "12px" };

export default function KnockoutTab({ results }) {
  const rounds = [
    { label: "Round of 32", data: results.r32, color: "#00c6ff" },
    { label: "Round of 16", data: results.r16, color: "#0072ff" },
    { label: "Quarter-Finals", data: results.qf, color: "#7b2ff7" },
    { label: "Semi-Finals", data: results.sf, color: "#f7971e" },
  ];

  return (
    <>
      {rounds.map((round) => (
        <div key={round.label} style={{ marginBottom: "20px" }}>
          <h3 style={{ color: round.color, margin: "0 0 10px", fontSize: "15px", borderLeft: `3px solid ${round.color}`, paddingLeft: "10px" }}>{round.label}</h3>
          <div style={{ display: "grid", gridTemplateColumns: round.data.length > 4 ? "1fr 1fr" : "1fr", gap: "8px" }}>
            {round.data.map((m, i) =>
              m.pred ? (
                <div key={i} style={card}>
                  <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", marginBottom: "4px" }}>
                    <span style={{ fontSize: "11px" }}>{flag(m.pred.teamA)} {m.pred.teamA}</span>
                    <span style={{ color: "#ffd200", fontWeight: 900 }}>{m.pred.predictedScore}</span>
                    <span style={{ fontSize: "11px" }}>{m.pred.teamB} {flag(m.pred.teamB)}</span>
                  </div>
                  <ProbBar a={m.pred.winProbA} d={m.pred.drawProb} b={m.pred.winProbB} teamA={m.pred.teamA} teamB={m.pred.teamB} />
                  <div style={{ textAlign: "center", color: "#00c6ff", fontSize: "11px", marginTop: "4px" }}>🏆 {m.winner}</div>
                </div>
              ) : (
                <div key={i} style={{ ...card, color: "#ffd200", fontWeight: 700, textAlign: "center" }}>🏆 {m.winner}</div>
              )
            )}
          </div>
        </div>
      ))}
    </>
  );
}
