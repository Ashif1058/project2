export const TABS = [
  { id: "intro", label: "⚙️ Model" },
  { id: "groups", label: "🏟️ Groups" },
  { id: "knockout", label: "⚔️ Knockout" },
  { id: "final", label: "🏆 Final" },
  { id: "predict", label: "🔮 Predict" },
];

export default function Tabs({ active, onChange }) {
  return (
    <div style={{ display: "flex", overflowX: "auto", background: "#111122", borderBottom: "1px solid #2a2a40", padding: "0 12px" }}>
      {TABS.map((t) => (
        <button key={t.id} onClick={() => onChange(t.id)} style={{
          background: "none", border: "none", color: active === t.id ? "#ffd200" : "#666",
          borderBottom: active === t.id ? "2px solid #ffd200" : "2px solid transparent",
          padding: "12px 14px", cursor: "pointer", fontSize: "13px", fontWeight: 700,
          whiteSpace: "nowrap", fontFamily: "inherit", transition: "color 0.2s",
        }}>{t.label}</button>
      ))}
    </div>
  );
}
