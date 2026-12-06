// Shown on tabs that need a simulation before they have anything to display.
export default function EmptyState({ icon, message, onGo }) {
  return (
    <div style={{ textAlign: "center", padding: "40px", color: "#666" }}>
      <div style={{ fontSize: "40px", marginBottom: "12px" }}>{icon}</div>
      <div>{message}</div>
      <button onClick={onGo} style={{ marginTop: "12px", padding: "8px 20px", background: "#ffd200", border: "none", borderRadius: "8px", cursor: "pointer", fontWeight: 700, color: "#000" }}>
        Go to Model
      </button>
    </div>
  );
}
