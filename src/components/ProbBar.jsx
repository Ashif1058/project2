export default function ProbBar({ a, d, b, teamA, teamB }) {
  return (
    <div style={{ margin: "8px 0" }}>
      <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#aaa", marginBottom: "3px" }}>
        <span>{teamA}</span><span>Draw</span><span>{teamB}</span>
      </div>
      <div style={{ display: "flex", borderRadius: "6px", overflow: "hidden", height: "18px", fontSize: "11px", fontWeight: 700 }}>
        <div style={{ width: `${a}%`, background: "linear-gradient(90deg,#00c6ff,#0072ff)", display: "flex", alignItems: "center", justifyContent: "center", color: "#fff" }}>{a}%</div>
        <div style={{ width: `${d}%`, background: "#3a3a4a", display: "flex", alignItems: "center", justifyContent: "center", color: "#aaa" }}>{d}%</div>
        <div style={{ width: `${b}%`, background: "linear-gradient(90deg,#f7971e,#ffd200)", display: "flex", alignItems: "center", justifyContent: "center", color: "#111" }}>{b}%</div>
      </div>
    </div>
  );
}
