import { useState } from "react";
import ProbBar from "../components/ProbBar.jsx";
import { ALL_TEAMS } from "../data/groups.js";
import { getStrength } from "../data/teamStrength.js";
import { flag } from "../data/flags.js";
import { predictMatch } from "../engine/predictMatch.js";

const selectStyle = {
  width: "100%", padding: "8px 10px", background: "#1a1a2e", border: "1px solid #2a2a40",
  borderRadius: "8px", color: "#e0e0e0", fontSize: "13px", fontFamily: "inherit",
};
const tile = { background: "#1a1a2e", borderRadius: "8px", padding: "10px", textAlign: "center" };

function TeamPicker({ label, value, onChange }) {
  return (
    <div>
      <div style={{ fontSize: "11px", color: "#666", marginBottom: "4px" }}>{label}</div>
      <select value={value} onChange={(e) => onChange(e.target.value)} style={selectStyle}>
        {ALL_TEAMS.map((t) => <option key={t} value={t}>{flag(t)} {t}</option>)}
      </select>
    </div>
  );
}

function TeamStats({ team, prob }) {
  const s = getStrength(team);
  return (
    <div style={{ background: "#1a1a2e", borderRadius: "10px", padding: "12px" }}>
      <div style={{ fontSize: "20px", marginBottom: "4px" }}>{flag(team)}</div>
      <div style={{ fontWeight: 900, fontSize: "14px", marginBottom: "8px" }}>{team}</div>
      {[["Overall", s.overall], ["Attack", s.attack], ["Defense", s.defense], ["Form", s.form]].map(([label, val]) => (
        <div key={label} style={{ marginBottom: "6px" }}>
          <div style={{ display: "flex", justifyContent: "space-between", fontSize: "11px", color: "#666", marginBottom: "2px" }}>
            <span>{label}</span><span>{val}</span>
          </div>
          <div style={{ height: "4px", background: "#111", borderRadius: "2px" }}>
            <div style={{ height: "4px", width: `${val}%`, background: "#ffd200", borderRadius: "2px" }} />
          </div>
        </div>
      ))}
      <div style={{ marginTop: "10px", textAlign: "center", fontSize: "20px", fontWeight: 900, color: prob > 40 ? "#00c6ff" : "#666" }}>
        {prob}% Win
      </div>
    </div>
  );
}

export default function PredictTab() {
  const [matchA, setMatchA] = useState("Spain");
  const [matchB, setMatchB] = useState("Argentina");
  const [pred, setPred] = useState(null);
  const same = matchA === matchB;

  return (
    <div>
      <div style={{ background: "#111122", border: "1px solid #2a2a40", borderRadius: "12px", padding: "16px", marginBottom: "16px" }}>
        <h3 style={{ color: "#ffd200", margin: "0 0 14px", fontSize: "16px" }}>🔮 Predict Any Match-Up</h3>
        <div style={{ display: "grid", gridTemplateColumns: "1fr auto 1fr", gap: "10px", alignItems: "center", marginBottom: "14px" }}>
          <TeamPicker label="TEAM A" value={matchA} onChange={(v) => { setMatchA(v); setPred(null); }} />
          <div style={{ color: "#ffd200", fontWeight: 900, fontSize: "18px", textAlign: "center", paddingTop: "18px" }}>VS</div>
          <TeamPicker label="TEAM B" value={matchB} onChange={(v) => { setMatchB(v); setPred(null); }} />
        </div>
        <button onClick={() => setPred(predictMatch(matchA, matchB))} disabled={same} style={{
          width: "100%", padding: "12px", background: same ? "#1a1a2e" : "linear-gradient(135deg,#ffd200,#f7971e)",
          border: "none", borderRadius: "10px", color: same ? "#444" : "#000",
          cursor: same ? "not-allowed" : "pointer", fontWeight: 900, fontSize: "14px", fontFamily: "inherit",
        }}>
          ⚡ PREDICT MATCH
        </button>
      </div>

      {pred && (
        <div style={{ background: "#111122", border: "1px solid #2a2a40", borderRadius: "12px", padding: "20px" }}>
          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "12px", marginBottom: "16px" }}>
            <TeamStats team={pred.teamA} prob={pred.winProbA} />
            <TeamStats team={pred.teamB} prob={pred.winProbB} />
          </div>

          <ProbBar a={pred.winProbA} d={pred.drawProb} b={pred.winProbB} teamA={pred.teamA} teamB={pred.teamB} />

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr 1fr", gap: "8px", marginTop: "12px" }}>
            {[
              { label: "Predicted Score", value: pred.predictedScore, color: "#ffd200" },
              { label: "Favored Team", value: pred.favoredTeam, color: "#00c6ff" },
              { label: "Confidence", value: `${Math.min(pred.confidence, 95)}%`, color: "#7b2ff7" },
            ].map(({ label, value, color }) => (
              <div key={label} style={tile}>
                <div style={{ fontSize: "10px", color: "#666", marginBottom: "4px" }}>{label}</div>
                <div style={{ fontWeight: 900, color, fontSize: "15px" }}>{value}</div>
              </div>
            ))}
          </div>

          <div style={{ display: "grid", gridTemplateColumns: "1fr 1fr", gap: "8px", marginTop: "8px" }}>
            <div style={tile}>
              <div style={{ fontSize: "10px", color: "#666", marginBottom: "4px" }}>{pred.teamA} xG</div>
              <div style={{ fontWeight: 900, color: "#00c6ff", fontSize: "18px" }}>{pred.xgA}</div>
            </div>
            <div style={tile}>
              <div style={{ fontSize: "10px", color: "#666", marginBottom: "4px" }}>{pred.teamB} xG</div>
              <div style={{ fontWeight: 900, color: "#f7971e", fontSize: "18px" }}>{pred.xgB}</div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
