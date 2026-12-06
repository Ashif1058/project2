import { useState } from "react";
import Header from "./components/Header.jsx";
import Tabs from "./components/Tabs.jsx";
import EmptyState from "./components/EmptyState.jsx";
import ModelTab from "./tabs/ModelTab.jsx";
import GroupsTab from "./tabs/GroupsTab.jsx";
import KnockoutTab from "./tabs/KnockoutTab.jsx";
import FinalTab from "./tabs/FinalTab.jsx";
import PredictTab from "./tabs/PredictTab.jsx";
import { simulateTournament } from "./engine/simulateTournament.js";

const EMPTY = {
  groups: { icon: "⚙️", message: "Run the simulation first from the Model tab" },
  knockout: { icon: "⚔️", message: "Simulation not run yet" },
  final: { icon: "🏆", message: "Run the simulation first" },
};

export default function App() {
  const [tab, setTab] = useState("intro");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [simCount, setSimCount] = useState(0);

  const runSimulation = () => {
    setLoading(true);
    setTimeout(() => {
      setResults(simulateTournament());
      setSimCount((c) => c + 1);
      setLoading(false);
      setTab("groups");
    }, 900);
  };

  const renderTab = () => {
    if (tab === "intro") return <ModelTab loading={loading} simCount={simCount} onRun={runSimulation} />;
    if (tab === "predict") return <PredictTab />;
    if (!results) return <EmptyState {...EMPTY[tab]} onGo={() => setTab("intro")} />;
    if (tab === "groups") return <GroupsTab results={results} />;
    if (tab === "knockout") return <KnockoutTab results={results} />;
    if (tab === "final") return <FinalTab key={simCount} results={results} onRerun={runSimulation} />;
    return null;
  };

  return (
    <div style={{
      fontFamily: "'Rajdhani', 'Oswald', 'Segoe UI', sans-serif",
      background: "#0d0d1a",
      color: "#e0e0e0",
      minHeight: "100vh",
      maxWidth: "900px",
      margin: "0 auto",
      padding: "0 0 40px",
    }}>
      <Header />
      <Tabs active={tab} onChange={setTab} />
      <div style={{ padding: "16px" }}>{renderTab()}</div>
    </div>
  );
}
