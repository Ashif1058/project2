import { useState } from "react";
import { GROUPS } from "../data/groups.js";
import { getStrength } from "../data/teamStrength.js";
import { KEY_PLAYERS } from "../data/keyPlayers.js";
import { flag } from "../data/flags.js";

const badge = (bg, color) => ({ fontSize: "9px", background: bg, color, borderRadius: "3px", padding: "1px 4px", fontWeight: 900 });
const cell = { textAlign: "center", padding: "8px 4px" };

export default function GroupsTab({ results }) {
  const [selectedGroup, setSelectedGroup] = useState("A");
  const standings = results.allGroupStandings[selectedGroup];
  const matches = results.groupResults[selectedGroup].matches;
  const leadTeam = GROUPS[selectedGroup][0];

  return (
    <>
      <div style={{ display: "flex", gap: "6px", flexWrap: "wrap", marginBottom: "16px" }}>
        {Object.keys(GROUPS).map((g) => (
          <button key={g} onClick={() => setSelectedGroup(g)} style={{
            padding: "6px 14px", borderRadius: "20px", border: "1px solid",
            borderColor: selectedGroup === g ? "#ffd200" : "#333",
            background: selectedGroup === g ? "#ffd200" : "transparent",
            color: selectedGroup === g ? "#000" : "#aaa",
            cursor: "pointer", fontSize: "13px", fontWeight: 700, fontFamily: "inherit",
          }}>Group {g}</button>
        ))}
      </div>

      <h3 style={{ color: "#ffd200", margin: "0 0 12px", fontSize: "16px" }}>Group {selectedGroup} Standings</h3>
      <div style={{ overflowX: "auto", marginBottom: "16px" }}>
        <table style={{ width: "100%", borderCollapse: "collapse", fontSize: "13px" }}>
          <thead>
            <tr style={{ color: "#666", borderBottom: "1px solid #2a2a40" }}>
              <th style={{ textAlign: "left", padding: "6px 8px" }}>Team</th>
              {["P", "W", "D", "L", "GF", "GA", "GD"].map((h) => <th key={h} style={{ padding: "6px 4px" }}>{h}</th>)}
              <th style={{ padding: "6px 4px", color: "#ffd200" }}>PTS</th>
              <th style={{ padding: "6px 8px" }}>Str</th>
            </tr>
          </thead>
          <tbody>
            {standings.map((t, idx) => (
              <tr key={t.team} style={{
                borderBottom: "1px solid #1a1a2e",
                background: idx < 2 ? "rgba(0,198,255,0.05)" : idx === 2 ? "rgba(247,151,30,0.04)" : "transparent",
              }}>
                <td style={{ padding: "8px", display: "flex", alignItems: "center", gap: "6px" }}>
                  {idx < 2 && <span style={badge("#00c6ff", "#000")}>ADV</span>}
                  {idx === 2 && <span style={badge("#f7971e", "#000")}>3RD</span>}
                  {idx === 3 && <span style={badge("#333", "#666")}>OUT</span>}
                  {flag(t.team)} {t.team}
                </td>
                <td style={cell}>3</td>
                <td style={cell}>{t.w}</td>
                <td style={cell}>{t.d}</td>
                <td style={cell}>{t.l}</td>
                <td style={cell}>{t.gf}</td>
                <td style={cell}>{t.ga}</td>
                <td style={{ ...cell, color: t.gd > 0 ? "#00c6ff" : t.gd < 0 ? "#ff6b6b" : "#aaa" }}>{t.gd > 0 ? `+${t.gd}` : t.gd}</td>
                <td style={{ ...cell, fontWeight: 900, color: "#ffd200" }}>{t.pts}</td>
                <td style={{ ...cell, color: "#aaa", fontSize: "11px" }}>{getStrength(t.team).overall}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <h3 style={{ color: "#aaa", margin: "0 0 10px", fontSize: "14px" }}>Match Results</h3>
      {matches.map((m, i) => (
        <div key={i} style={{ display: "flex", justifyContent: "space-between", alignItems: "center", padding: "8px 10px", background: "#111122", borderRadius: "8px", marginBottom: "6px", fontSize: "13px" }}>
          <span style={{ flex: 1 }}>{flag(m.a)} {m.a}</span>
          <span style={{ padding: "4px 12px", background: "#1a1a2e", borderRadius: "6px", fontWeight: 900, color: "#ffd200", minWidth: "50px", textAlign: "center" }}>{m.gA} – {m.gB}</span>
          <span style={{ flex: 1, textAlign: "right" }}>{m.b} {flag(m.b)}</span>
        </div>
      ))}

      {KEY_PLAYERS[leadTeam] && (
        <div style={{ marginTop: "12px", background: "#111122", borderRadius: "10px", padding: "12px" }}>
          <div style={{ fontSize: "11px", color: "#666", marginBottom: "6px" }}>KEY PLAYERS · {leadTeam}</div>
          {KEY_PLAYERS[leadTeam].map((p) => (
            <div key={p} style={{ fontSize: "12px", color: "#bbb", padding: "3px 0", borderBottom: "1px solid #1a1a2e" }}>⭐ {p}</div>
          ))}
        </div>
      )}
    </>
  );
}
