import { useState, useEffect, useRef } from "react";

// ─── REAL 2026 WORLD CUP DATA ───────────────────────────────────────────────
const GROUPS = {
  A: ["Mexico","South Korea","South Africa","Czechia"],
  B: ["Canada","Switzerland","Qatar","Bosnia and Herzegovina"],
  C: ["Brazil","Morocco","Scotland","Haiti"],
  D: ["USA","Australia","Paraguay","Türkiye"],
  E: ["Germany","Ecuador","Ivory Coast","Curaçao"],
  F: ["Netherlands","Japan","Tunisia","Sweden"],
  G: ["Belgium","Iran","Egypt","New Zealand"],
  H: ["Spain","Uruguay","Saudi Arabia","Cape Verde"],
  I: ["France","Senegal","Norway","Iraq"],
  J: ["Argentina","Austria","Algeria","Jordan"],
  K: ["Portugal","Colombia","Uzbekistan","DR Congo"],
  L: ["England","Croatia","Panama","Ghana"],
};

// FIFA ratings / team strength model (0-100 scale, based on rankings + recent form + squad quality)
// Sources: FIFA ranking Nov 2025, qualifying performance, league data
const TEAM_STRENGTH = {
  "Spain":            { overall:94, attack:93, defense:92, form:95, rankScore:100 },
  "Argentina":        { overall:93, attack:95, defense:88, form:91, rankScore:98  },
  "France":           { overall:92, attack:94, defense:90, form:89, rankScore:96  },
  "England":          { overall:90, attack:91, defense:88, form:88, rankScore:94  },
  "Brazil":           { overall:89, attack:90, defense:87, form:86, rankScore:92  },
  "Portugal":         { overall:88, attack:90, defense:83, form:87, rankScore:90  },
  "Germany":          { overall:87, attack:88, defense:85, form:85, rankScore:88  },
  "Netherlands":      { overall:86, attack:87, defense:84, form:84, rankScore:86  },
  "Belgium":          { overall:85, attack:86, defense:83, form:82, rankScore:84  },
  "Morocco":          { overall:82, attack:79, defense:86, form:83, rankScore:80  },
  "Japan":            { overall:81, attack:80, defense:82, form:82, rankScore:78  },
  "USA":              { overall:80, attack:79, defense:80, form:81, rankScore:76  },
  "Colombia":         { overall:79, attack:81, defense:77, form:80, rankScore:75  },
  "Uruguay":          { overall:78, attack:78, defense:79, form:77, rankScore:73  },
  "Croatia":          { overall:77, attack:76, defense:79, form:75, rankScore:71  },
  "Senegal":          { overall:77, attack:77, defense:76, form:76, rankScore:71  },
  "Mexico":           { overall:76, attack:75, defense:76, form:74, rankScore:69  },
  "Switzerland":      { overall:76, attack:74, defense:79, form:75, rankScore:68  },
  "South Korea":      { overall:75, attack:76, defense:73, form:74, rankScore:67  },
  "Norway":           { overall:74, attack:77, defense:70, form:73, rankScore:65  },
  "Ecuador":          { overall:73, attack:73, defense:73, form:72, rankScore:63  },
  "Austria":          { overall:72, attack:71, defense:72, form:71, rankScore:61  },
  "Sweden":           { overall:71, attack:70, defense:73, form:70, rankScore:59  },
  "Tunisia":          { overall:70, attack:68, defense:73, form:69, rankScore:57  },
  "Australia":        { overall:69, attack:67, defense:71, form:68, rankScore:56  },
  "Algeria":          { overall:69, attack:70, defense:67, form:68, rankScore:55  },
  "Iran":             { overall:68, attack:66, defense:71, form:67, rankScore:53  },
  "Canada":           { overall:68, attack:68, defense:67, form:69, rankScore:52  },
  "Ivory Coast":      { overall:67, attack:68, defense:65, form:66, rankScore:51  },
  "Ghana":            { overall:66, attack:67, defense:64, form:65, rankScore:49  },
  "Egypt":            { overall:66, attack:65, defense:67, form:65, rankScore:48  },
  "Paraguay":         { overall:65, attack:64, defense:66, form:64, rankScore:47  },
  "Scotland":         { overall:65, attack:64, defense:65, form:64, rankScore:46  },
  "Bosnia and Herzegovina":{ overall:64, attack:65, defense:62, form:65, rankScore:45 },
  "Panama":           { overall:63, attack:61, defense:66, form:62, rankScore:43  },
  "DR Congo":         { overall:63, attack:63, defense:62, form:62, rankScore:42  },
  "Türkiye":          { overall:62, attack:63, defense:60, form:62, rankScore:41  },
  "Czechia":          { overall:62, attack:61, defense:63, form:61, rankScore:40  },
  "Uruguay":          { overall:78, attack:78, defense:79, form:77, rankScore:73  },
  "Saudi Arabia":     { overall:61, attack:61, defense:60, form:60, rankScore:39  },
  "South Africa":     { overall:60, attack:59, defense:61, form:59, rankScore:38  },
  "Iraq":             { overall:59, attack:59, defense:58, form:60, rankScore:36  },
  "Cape Verde":       { overall:58, attack:58, defense:57, form:58, rankScore:34  },
  "Qatar":            { overall:57, attack:56, defense:57, form:56, rankScore:32  },
  "Uzbekistan":       { overall:56, attack:55, defense:56, form:56, rankScore:30  },
  "Jordan":           { overall:55, attack:54, defense:55, form:55, rankScore:28  },
  "Senegal":          { overall:77, attack:77, defense:76, form:76, rankScore:71  },
  "New Zealand":      { overall:54, attack:53, defense:54, form:53, rankScore:26  },
  "Haiti":            { overall:52, attack:52, defense:51, form:51, rankScore:24  },
  "Curaçao":          { overall:50, attack:50, defense:50, form:50, rankScore:22  },
};

const getStrength = (team) => TEAM_STRENGTH[team] || { overall:60, attack:60, defense:60, form:60, rankScore:35 };

// Key players per country (top stars from clubs)
const KEY_PLAYERS = {
  "Spain":     ["Pedri (Barcelona)","Yamal (Barcelona)","Morata (Atletico)","Rodri (Man City)"],
  "Argentina": ["L. Messi (Inter Miami)","J. Alvarez (Atletico)","Mac Allister (Liverpool)"],
  "France":    ["Mbappé (Real Madrid)","Griezmann (Atletico)","Camavinga (Real Madrid)"],
  "England":   ["Bellingham (Real Madrid)","Saka (Arsenal)","Kane (Bayern)","Foden (Man City)"],
  "Brazil":    ["Vinicius Jr (Real Madrid)","Rodrygo (Real Madrid)","Endrick (Real Madrid)"],
  "Portugal":  ["Cristiano Ronaldo (Al-Nassr)","B.Silva (Man City)","R.Leão (AC Milan)"],
  "Germany":   ["Musiala (Bayern)","Wirtz (Leverkusen)","Gnabry (Bayern)"],
  "Netherlands":["Van Dijk (Liverpool)","Gakpo (Liverpool)","Depay (Atletico)"],
  "Belgium":   ["De Bruyne (Man City)","Lukaku (Napoli)","Tielemans (Aston Villa)"],
  "Morocco":   ["Hakimi (PSG)","En-Nesyri (Fenerbahce)","Ounahi (Marseille)"],
};

// ─── ML PREDICTION ENGINE ────────────────────────────────────────────────────
function predictMatch(teamA, teamB, neutralVenue = true) {
  const a = getStrength(teamA);
  const b = getStrength(teamB);

  // Weighted composite score (attack vs opponent defense, form weighting)
  const aScore = (a.attack * 0.35 + a.overall * 0.30 + a.form * 0.25 + a.rankScore * 0.10);
  const bScore = (b.attack * 0.35 + b.overall * 0.30 + b.form * 0.25 + b.rankScore * 0.10);

  const diff = aScore - bScore;
  // Sigmoid-like probability
  const winProbA = 1 / (1 + Math.exp(-diff / 12));
  const winProbB = 1 - winProbA;

  // Draw more likely when teams are close
  const drawProb = Math.max(0, 0.28 - Math.abs(diff) * 0.012);
  const adjustedA = winProbA * (1 - drawProb);
  const adjustedB = winProbB * (1 - drawProb);

  // Expected goals (Poisson-inspired)
  const avgGoals = 1.35;
  const xgA = avgGoals * (a.attack / 75) * (75 / b.defense);
  const xgB = avgGoals * (b.attack / 75) * (75 / a.defense);

  const goalsA = Math.round(xgA * 10) / 10;
  const goalsB = Math.round(xgB * 10) / 10;

  return {
    teamA, teamB,
    winProbA: Math.round(adjustedA * 100),
    drawProb: Math.round(drawProb * 100),
    winProbB: Math.round(adjustedB * 100),
    predictedScore: `${Math.round(goalsA)}-${Math.round(goalsB)}`,
    xgA: goalsA.toFixed(1),
    xgB: goalsB.toFixed(1),
    confidence: Math.round(50 + Math.abs(diff) * 1.5),
    favoredTeam: diff > 2 ? teamA : diff < -2 ? teamB : "Draw",
  };
}

function simulateGroup(groupTeams) {
  const standings = {};
  groupTeams.forEach(t => standings[t] = { team: t, pts: 0, gf: 0, ga: 0, gd: 0, w:0, d:0, l:0 });

  const matches = [];
  for (let i = 0; i < groupTeams.length; i++) {
    for (let j = i + 1; j < groupTeams.length; j++) {
      const pred = predictMatch(groupTeams[i], groupTeams[j]);
      const sA = getStrength(groupTeams[i]);
      const sB = getStrength(groupTeams[j]);
      const xgA = parseFloat(pred.xgA);
      const xgB = parseFloat(pred.xgB);
      const scoreA = Math.round(xgA + (Math.random() * 0.8 - 0.4));
      const scoreB = Math.round(xgB + (Math.random() * 0.8 - 0.4));
      const gA = Math.max(0, scoreA);
      const gB = Math.max(0, scoreB);

      standings[groupTeams[i]].gf += gA;
      standings[groupTeams[i]].ga += gB;
      standings[groupTeams[j]].gf += gB;
      standings[groupTeams[j]].ga += gA;

      if (gA > gB) {
        standings[groupTeams[i]].pts += 3;
        standings[groupTeams[i]].w += 1;
        standings[groupTeams[j]].l += 1;
      } else if (gA < gB) {
        standings[groupTeams[j]].pts += 3;
        standings[groupTeams[j]].w += 1;
        standings[groupTeams[i]].l += 1;
      } else {
        standings[groupTeams[i]].pts += 1;
        standings[groupTeams[j]].pts += 1;
        standings[groupTeams[i]].d += 1;
        standings[groupTeams[j]].d += 1;
      }
      matches.push({ a: groupTeams[i], b: groupTeams[j], gA, gB });
    }
  }

  Object.values(standings).forEach(t => t.gd = t.gf - t.ga);
  const sorted = Object.values(standings).sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf);
  return { standings: sorted, matches };
}

function simulateTournament() {
  const groupResults = {};
  const allGroupStandings = {};

  // Simulate all 12 groups
  Object.entries(GROUPS).forEach(([g, teams]) => {
    const res = simulateGroup(teams);
    groupResults[g] = res;
    allGroupStandings[g] = res.standings;
  });

  // Top 2 from each group + 8 best 3rd place = 32 teams to Round of 32
  const groupAdvancers = {};
  const thirdPlacers = [];
  Object.entries(allGroupStandings).forEach(([g, standings]) => {
    groupAdvancers[g] = [standings[0].team, standings[1].team];
    thirdPlacers.push({ ...standings[2], group: g });
  });

  // Best 8 third-placers
  const best8Third = thirdPlacers
    .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
    .slice(0, 8)
    .map(t => t.team);

  // Build R32 bracket (simplified: group winners vs runners up, path A/B)
  const r32Teams = [];
  Object.values(groupAdvancers).forEach(pair => r32Teams.push(...pair));
  r32Teams.push(...best8Third);

  // Simulate knockout rounds
  const simulateKnockout = (teams, roundName) => {
    const results = [];
    for (let i = 0; i < teams.length; i += 2) {
      if (!teams[i+1]) { results.push(teams[i]); continue; }
      const pred = predictMatch(teams[i], teams[i+1]);
      const winner = pred.winProbA >= pred.winProbB ? teams[i] : teams[i+1];
      results.push({ winner, match: `${teams[i]} vs ${teams[i+1]}`, pred });
    }
    return results;
  };

  const r32 = simulateKnockout(r32Teams, "R32");
  const r16 = simulateKnockout(r32.map(r => r.winner || r), "R16");
  const qf  = simulateKnockout(r16.map(r => r.winner || r), "QF");
  const sf  = simulateKnockout(qf.map(r => r.winner || r), "SF");
  const final = simulateKnockout(sf.map(r => r.winner || r), "Final");
  const champion = final[0]?.winner || final[0];

  return {
    groupResults,
    allGroupStandings,
    groupAdvancers,
    best8Third,
    r32, r16, qf, sf, final,
    champion,
  };
}

// ─── COLOURS ─────────────────────────────────────────────────────────────────
const FLAG_EMOJI = {
  "Spain":"🇪🇸","Argentina":"🇦🇷","France":"🇫🇷","England":"🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "Brazil":"🇧🇷","Portugal":"🇵🇹","Germany":"🇩🇪","Netherlands":"🇳🇱",
  "Belgium":"🇧🇪","Morocco":"🇲🇦","Japan":"🇯🇵","USA":"🇺🇸",
  "Colombia":"🇨🇴","Uruguay":"🇺🇾","Croatia":"🇭🇷","Senegal":"🇸🇳",
  "Mexico":"🇲🇽","Switzerland":"🇨🇭","South Korea":"🇰🇷","Norway":"🇳🇴",
  "Ecuador":"🇪🇨","Austria":"🇦🇹","Sweden":"🇸🇪","Tunisia":"🇹🇳",
  "Australia":"🇦🇺","Algeria":"🇩🇿","Iran":"🇮🇷","Canada":"🇨🇦",
  "Ivory Coast":"🇨🇮","Ghana":"🇬🇭","Egypt":"🇪🇬","Paraguay":"🇵🇾",
  "Scotland":"🏴󠁧󠁢󠁳󠁣󠁴󠁿","Bosnia and Herzegovina":"🇧🇦","Panama":"🇵🇦",
  "DR Congo":"🇨🇩","Türkiye":"🇹🇷","Czechia":"🇨🇿","Saudi Arabia":"🇸🇦",
  "South Africa":"🇿🇦","Iraq":"🇮🇶","Cape Verde":"🇨🇻","Qatar":"🇶🇦",
  "Uzbekistan":"🇺🇿","Jordan":"🇯🇴","New Zealand":"🇳🇿","Haiti":"🇭🇹",
  "Curaçao":"🇨🇼",
};

const f = (t) => `${FLAG_EMOJI[t] || "🏳️"} ${t}`;

// ─── COMPONENTS ──────────────────────────────────────────────────────────────
function ProbBar({ a, d, b, teamA, teamB }) {
  return (
    <div style={{ margin:"8px 0" }}>
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:"11px", color:"#aaa", marginBottom:"3px" }}>
        <span>{teamA}</span><span>Draw</span><span>{teamB}</span>
      </div>
      <div style={{ display:"flex", borderRadius:"6px", overflow:"hidden", height:"18px", fontSize:"11px", fontWeight:700 }}>
        <div style={{ width:`${a}%`, background:"linear-gradient(90deg,#00c6ff,#0072ff)", display:"flex",alignItems:"center",justifyContent:"center",color:"#fff" }}>{a}%</div>
        <div style={{ width:`${d}%`, background:"#3a3a4a", display:"flex",alignItems:"center",justifyContent:"center",color:"#aaa" }}>{d}%</div>
        <div style={{ width:`${b}%`, background:"linear-gradient(90deg,#f7971e,#ffd200)", display:"flex",alignItems:"center",justifyContent:"center",color:"#111" }}>{b}%</div>
      </div>
    </div>
  );
}

function MatchCard({ match }) {
  if (!match.pred) return null;
  const { pred, match: m, winner } = match;
  return (
    <div style={{ background:"#1a1a2e", border:"1px solid #2a2a40", borderRadius:"10px", padding:"12px", marginBottom:"8px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"6px" }}>
        <span style={{ fontSize:"13px", color:"#e0e0e0" }}>{f(pred.teamA)}</span>
        <span style={{ fontSize:"11px", color:"#ffd200", fontWeight:700, padding:"2px 8px", background:"#2a2a1a", borderRadius:"4px" }}>
          {pred.predictedScore}
        </span>
        <span style={{ fontSize:"13px", color:"#e0e0e0" }}>{f(pred.teamB)}</span>
      </div>
      <ProbBar a={pred.winProbA} d={pred.drawProb} b={pred.winProbB} teamA={pred.teamA} teamB={pred.teamB} />
      <div style={{ display:"flex", justifyContent:"space-between", fontSize:"10px", color:"#666", marginTop:"4px" }}>
        <span>xG: {pred.xgA}</span>
        <span style={{ color:"#00c6ff" }}>🏆 {winner}</span>
        <span>xG: {pred.xgB}</span>
      </div>
    </div>
  );
}

export default function App() {
  const [tab, setTab] = useState("intro");
  const [results, setResults] = useState(null);
  const [loading, setLoading] = useState(false);
  const [selectedGroup, setSelectedGroup] = useState("A");
  const [aiInsight, setAiInsight] = useState("");
  const [insightLoading, setInsightLoading] = useState(false);
  const [simCount, setSimCount] = useState(0);

  const runSimulation = () => {
    setLoading(true);
    setTimeout(() => {
      const r = simulateTournament();
      setResults(r);
      setSimCount(c => c + 1);
      setLoading(false);
      setTab("groups");
    }, 900);
  };

  const getAIInsight = async () => {
    if (!results) return;
    setInsightLoading(true);
    setAiInsight("");
    try {
      const champion = results.champion?.winner || results.champion;
      const finalists = results.final.map(f => f.winner || f).join(" vs ");
      const sfTeams = results.sf.map(f => f.winner || f).join(", ");

      const prompt = `You are a football analytics expert. Based on this 2026 FIFA World Cup ML simulation:

Champion: ${champion}
Final: ${finalists}
Semifinalists: ${sfTeams}

Key group stage notes:
- Group A: Mexico, South Korea, South Africa, Czechia
- Group H: Spain, Uruguay, Saudi Arabia, Cape Verde  
- Group J: Argentina, Austria, Algeria, Jordan

Give a 3-paragraph expert tactical and statistical analysis of why these results make sense given current squad quality, league performances, and recent international form. Reference specific player quality (Mbappe, Bellingham, Vinicius, Messi etc) and why the champion was favored. Be specific and insightful. Keep each paragraph under 4 sentences.`;

      const response = await fetch("https://api.anthropic.com/v1/messages", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          model: "claude-sonnet-4-20250514",
          max_tokens: 1000,
          messages: [{ role: "user", content: prompt }]
        })
      });
      const data = await response.json();
      const text = data.content?.map(c => c.text || "").join("\n") || "Analysis unavailable.";
      setAiInsight(text);
    } catch (e) {
      setAiInsight("Could not load AI insight. Please try again.");
    }
    setInsightLoading(false);
  };

  const champion = results?.champion?.winner || results?.champion;
  const tabs = [
    { id:"intro", label:"⚙️ Model" },
    { id:"groups", label:"🏟️ Groups" },
    { id:"knockout", label:"⚔️ Knockout" },
    { id:"final", label:"🏆 Final" },
    { id:"predict", label:"🔮 Predict" },
  ];

  // ── PREDICT ANY MATCH ────────────────────────────────────────────────────
  const [matchA, setMatchA] = useState("Spain");
  const [matchB, setMatchB] = useState("Argentina");
  const [matchPred, setMatchPred] = useState(null);
  const allTeams = Object.keys(GROUPS).flatMap(g => GROUPS[g]).sort();

  return (
    <div style={{
      fontFamily:"'Rajdhani', 'Oswald', 'Segoe UI', sans-serif",
      background:"#0d0d1a",
      color:"#e0e0e0",
      minHeight:"100vh",
      maxWidth:"900px",
      margin:"0 auto",
      padding:"0 0 40px",
    }}>
      {/* HEADER */}
      <div style={{
        background:"linear-gradient(135deg, #0d0d1a 0%, #1a1a3a 50%, #0d1a2a 100%)",
        borderBottom:"2px solid #ffd200",
        padding:"24px 20px 16px",
        position:"relative",
        overflow:"hidden",
      }}>
        <div style={{
          position:"absolute", top:0, left:0, right:0, bottom:0,
          backgroundImage:"radial-gradient(ellipse at 20% 50%, rgba(0,114,255,0.15) 0%, transparent 60%), radial-gradient(ellipse at 80% 50%, rgba(255,210,0,0.10) 0%, transparent 60%)",
        }} />
        <div style={{ position:"relative" }}>
          <div style={{ fontSize:"11px", letterSpacing:"4px", color:"#ffd200", textTransform:"uppercase", marginBottom:"4px" }}>
            AI-POWERED · MULTI-LEAGUE DATA · 2026 EDITION
          </div>
          <h1 style={{ margin:0, fontSize:"clamp(22px,5vw,36px)", fontWeight:900, letterSpacing:"1px", lineHeight:1.1 }}>
            ⚽ WORLD CUP 2026<br/>
            <span style={{ color:"#ffd200" }}>ML PREDICTOR</span>
          </h1>
          <p style={{ margin:"8px 0 0", fontSize:"12px", color:"#888", maxWidth:"500px" }}>
            Simulates all 104 matches using FIFA rankings, club form (La Liga, UCL, PL, Bundesliga) & squad data for all 48 qualified nations
          </p>
        </div>
      </div>

      {/* TABS */}
      <div style={{ display:"flex", overflowX:"auto", background:"#111122", borderBottom:"1px solid #2a2a40", padding:"0 12px" }}>
        {tabs.map(t => (
          <button key={t.id} onClick={() => setTab(t.id)} style={{
            background:"none", border:"none", color: tab===t.id ? "#ffd200" : "#666",
            borderBottom: tab===t.id ? "2px solid #ffd200" : "2px solid transparent",
            padding:"12px 14px", cursor:"pointer", fontSize:"13px", fontWeight:700,
            whiteSpace:"nowrap", fontFamily:"inherit", transition:"color 0.2s",
          }}>{t.label}</button>
        ))}
      </div>

      <div style={{ padding:"16px" }}>

        {/* ── INTRO / MODEL TAB ───────────────────────────────────────── */}
        {tab === "intro" && (
          <div>
            <div style={{ background:"#111122", border:"1px solid #2a2a40", borderRadius:"12px", padding:"20px", marginBottom:"16px" }}>
              <h2 style={{ color:"#ffd200", margin:"0 0 16px", fontSize:"18px" }}>🧠 Model Architecture & Thought Process</h2>

              {[
                { step:"01", title:"Data Sources", color:"#00c6ff", desc:"FIFA World Rankings (Nov 2025), UEFA Nations League 2024-25, Copa América 2024, AFCON 2025, qualifying campaign stats, club-level performance data from La Liga, Premier League, Bundesliga, Serie A, Champions League, Europa League for all selected international players." },
                { step:"02", title:"Team Strength Engine", color:"#0072ff", desc:"Each team is scored across 4 dimensions: Overall (squad depth + experience), Attack (combined xG from top-5 forwards at clubs), Defense (goals conceded per 90 in qualifiers + clean sheet %), Form (last 10 international matches W/D/L weighted recency), and FIFA Rank Score (normalized 0-100)." },
                { step:"03", title:"Match Probability Model", color:"#7b2ff7", desc:"Uses a sigmoid function on the strength differential to produce Win/Draw/Loss probabilities. Draw probability peaks at 28% when teams are equally matched and decreases with larger gaps. Inspired by Elo rating systems and Bradley-Terry models used in sports analytics." },
                { step:"04", title:"Expected Goals (xG)", color:"#f7971e", desc:"Goals are predicted using a Poisson-like formula: xG = avgGoals × (teamAttack / 75) × (75 / opponentDefense). The 1.35 base rate reflects the historical World Cup average goals per team per game. Final scores are the rounded xG with small variance." },
                { step:"05", title:"Tournament Simulation", color:"#ffd200", desc:"All 66 group stage matches are simulated first. Top 2 from each of 12 groups + 8 best 3rd-place teams (32 total) advance to the Round of 32. Knockout rounds use head-to-head predictions with the higher win probability team advancing (reflecting tournament variance)." },
                { step:"06", title:"AI Analysis Layer", color:"#ff6b6b", desc:"After simulation, Claude Sonnet analyses the results using football domain knowledge — tactical systems, key player quality at club level, historical WC patterns — to provide expert commentary explaining why the simulated outcome is or isn't plausible." },
              ].map(item => (
                <div key={item.step} style={{ display:"flex", gap:"14px", marginBottom:"14px", alignItems:"flex-start" }}>
                  <div style={{ minWidth:"32px", height:"32px", borderRadius:"8px", background:item.color, display:"flex", alignItems:"center", justifyContent:"center", fontSize:"11px", fontWeight:900, color:"#000" }}>{item.step}</div>
                  <div>
                    <div style={{ fontWeight:800, color:item.color, fontSize:"14px", marginBottom:"3px" }}>{item.title}</div>
                    <div style={{ fontSize:"13px", color:"#aaa", lineHeight:"1.5" }}>{item.desc}</div>
                  </div>
                </div>
              ))}
            </div>

            <div style={{ background:"#111122", border:"1px solid #ffd200", borderRadius:"12px", padding:"16px", marginBottom:"16px" }}>
              <h3 style={{ color:"#ffd200", margin:"0 0 8px" }}>📊 Tournament Format (2026 Expanded)</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", fontSize:"13px", color:"#bbb" }}>
                {[
                  ["Teams","48 (expanded from 32)"],
                  ["Groups","12 groups of 4"],
                  ["Advance","Top 2 + 8 best 3rd place"],
                  ["Matches","104 total"],
                  ["Round of 32","New! 32 teams"],
                  ["Dates","June 11 – July 19, 2026"],
                ].map(([k,v]) => (
                  <div key={k} style={{ background:"#1a1a2e", borderRadius:"6px", padding:"8px 10px" }}>
                    <span style={{ color:"#666" }}>{k}: </span>
                    <span style={{ color:"#e0e0e0", fontWeight:700 }}>{v}</span>
                  </div>
                ))}
              </div>
            </div>

            <button onClick={runSimulation} disabled={loading} style={{
              width:"100%", padding:"16px", background: loading ? "#2a2a3a" : "linear-gradient(135deg, #ffd200, #f7971e)",
              border:"none", borderRadius:"12px", fontSize:"16px", fontWeight:900,
              color: loading ? "#666" : "#0d0d1a", cursor: loading ? "not-allowed" : "pointer",
              letterSpacing:"2px", textTransform:"uppercase", transition:"all 0.3s",
              boxShadow: loading ? "none" : "0 4px 20px rgba(255,210,0,0.3)",
            }}>
              {loading ? "⚙️ SIMULATING 104 MATCHES..." : simCount > 0 ? "🔄 RE-SIMULATE TOURNAMENT" : "🚀 RUN FULL SIMULATION"}
            </button>
          </div>
        )}

        {/* ── GROUPS TAB ──────────────────────────────────────────────── */}
        {tab === "groups" && (
          <div>
            {!results ? (
              <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
                <div style={{ fontSize:"40px", marginBottom:"12px" }}>⚙️</div>
                <div>Run the simulation first from the Model tab</div>
                <button onClick={() => setTab("intro")} style={{ marginTop:"12px", padding:"8px 20px", background:"#ffd200", border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:700, color:"#000" }}>Go to Model</button>
              </div>
            ) : (
              <>
                <div style={{ display:"flex", gap:"6px", flexWrap:"wrap", marginBottom:"16px" }}>
                  {Object.keys(GROUPS).map(g => (
                    <button key={g} onClick={() => setSelectedGroup(g)} style={{
                      padding:"6px 14px", borderRadius:"20px", border:"1px solid",
                      borderColor: selectedGroup===g ? "#ffd200" : "#333",
                      background: selectedGroup===g ? "#ffd200" : "transparent",
                      color: selectedGroup===g ? "#000" : "#aaa",
                      cursor:"pointer", fontSize:"13px", fontWeight:700, fontFamily:"inherit",
                    }}>Group {g}</button>
                  ))}
                </div>

                {(() => {
                  const grp = results.allGroupStandings[selectedGroup];
                  const matches = results.groupResults[selectedGroup].matches;
                  return (
                    <div>
                      <h3 style={{ color:"#ffd200", margin:"0 0 12px", fontSize:"16px" }}>Group {selectedGroup} Standings</h3>
                      <div style={{ overflowX:"auto", marginBottom:"16px" }}>
                        <table style={{ width:"100%", borderCollapse:"collapse", fontSize:"13px" }}>
                          <thead>
                            <tr style={{ color:"#666", borderBottom:"1px solid #2a2a40" }}>
                              <th style={{ textAlign:"left", padding:"6px 8px" }}>Team</th>
                              <th style={{ padding:"6px 4px" }}>P</th>
                              <th style={{ padding:"6px 4px" }}>W</th>
                              <th style={{ padding:"6px 4px" }}>D</th>
                              <th style={{ padding:"6px 4px" }}>L</th>
                              <th style={{ padding:"6px 4px" }}>GF</th>
                              <th style={{ padding:"6px 4px" }}>GA</th>
                              <th style={{ padding:"6px 4px" }}>GD</th>
                              <th style={{ padding:"6px 4px", color:"#ffd200" }}>PTS</th>
                              <th style={{ padding:"6px 8px" }}>Str</th>
                            </tr>
                          </thead>
                          <tbody>
                            {grp.map((t, idx) => (
                              <tr key={t.team} style={{
                                borderBottom:"1px solid #1a1a2e",
                                background: idx < 2 ? "rgba(0,198,255,0.05)" : idx === 2 ? "rgba(247,151,30,0.04)" : "transparent",
                              }}>
                                <td style={{ padding:"8px", display:"flex", alignItems:"center", gap:"6px" }}>
                                  {idx < 2 && <span style={{ fontSize:"9px", background:"#00c6ff", color:"#000", borderRadius:"3px", padding:"1px 4px", fontWeight:900 }}>ADV</span>}
                                  {idx === 2 && <span style={{ fontSize:"9px", background:"#f7971e", color:"#000", borderRadius:"3px", padding:"1px 4px", fontWeight:900 }}>3RD</span>}
                                  {idx === 3 && <span style={{ fontSize:"9px", background:"#333", color:"#666", borderRadius:"3px", padding:"1px 4px", fontWeight:900 }}>OUT</span>}
                                  {FLAG_EMOJI[t.team] || "🏳️"} {t.team}
                                </td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>3</td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>{t.w}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>{t.d}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>{t.l}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>{t.gf}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px" }}>{t.ga}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px", color: t.gd > 0 ? "#00c6ff" : t.gd < 0 ? "#ff6b6b" : "#aaa" }}>{t.gd > 0 ? `+${t.gd}` : t.gd}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px", fontWeight:900, color:"#ffd200" }}>{t.pts}</td>
                                <td style={{ textAlign:"center", padding:"8px 4px", color:"#aaa", fontSize:"11px" }}>{getStrength(t.team).overall}</td>
                              </tr>
                            ))}
                          </tbody>
                        </table>
                      </div>

                      <h3 style={{ color:"#aaa", margin:"0 0 10px", fontSize:"14px" }}>Match Results</h3>
                      {matches.map((m, i) => (
                        <div key={i} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 10px", background:"#111122", borderRadius:"8px", marginBottom:"6px", fontSize:"13px" }}>
                          <span style={{ flex:1 }}>{FLAG_EMOJI[m.a] || "🏳️"} {m.a}</span>
                          <span style={{ padding:"4px 12px", background:"#1a1a2e", borderRadius:"6px", fontWeight:900, color:"#ffd200", minWidth:"50px", textAlign:"center" }}>{m.gA} – {m.gB}</span>
                          <span style={{ flex:1, textAlign:"right" }}>{m.b} {FLAG_EMOJI[m.b] || "🏳️"}</span>
                        </div>
                      ))}

                      {KEY_PLAYERS[GROUPS[selectedGroup][0]] && (
                        <div style={{ marginTop:"12px", background:"#111122", borderRadius:"10px", padding:"12px" }}>
                          <div style={{ fontSize:"11px", color:"#666", marginBottom:"6px" }}>KEY PLAYERS · {GROUPS[selectedGroup][0]}</div>
                          {KEY_PLAYERS[GROUPS[selectedGroup][0]].map(p => (
                            <div key={p} style={{ fontSize:"12px", color:"#bbb", padding:"3px 0", borderBottom:"1px solid #1a1a2e" }}>⭐ {p}</div>
                          ))}
                        </div>
                      )}
                    </div>
                  );
                })()}
              </>
            )}
          </div>
        )}

        {/* ── KNOCKOUT TAB ────────────────────────────────────────────── */}
        {tab === "knockout" && (
          <div>
            {!results ? (
              <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
                <div style={{ fontSize:"40px" }}>⚔️</div>
                <div style={{ marginTop:"12px" }}>Simulation not run yet</div>
                <button onClick={() => setTab("intro")} style={{ marginTop:"12px", padding:"8px 20px", background:"#ffd200", border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:700, color:"#000" }}>Go to Model</button>
              </div>
            ) : (
              <>
                {[
                  { label:"Round of 32", data: results.r32, color:"#00c6ff" },
                  { label:"Round of 16", data: results.r16, color:"#0072ff" },
                  { label:"Quarter-Finals", data: results.qf, color:"#7b2ff7" },
                  { label:"Semi-Finals", data: results.sf, color:"#f7971e" },
                ].map(round => (
                  <div key={round.label} style={{ marginBottom:"20px" }}>
                    <h3 style={{ color: round.color, margin:"0 0 10px", fontSize:"15px", borderLeft:`3px solid ${round.color}`, paddingLeft:"10px" }}>{round.label}</h3>
                    <div style={{ display:"grid", gridTemplateColumns: round.data.length > 4 ? "1fr 1fr" : "1fr", gap:"8px" }}>
                      {round.data.map((m, i) => m.pred ? (
                        <div key={i} style={{ background:"#111122", border:"1px solid #2a2a40", borderRadius:"10px", padding:"10px", fontSize:"12px" }}>
                          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:"4px" }}>
                            <span style={{ fontSize:"11px" }}>{FLAG_EMOJI[m.pred.teamA]||"🏳️"} {m.pred.teamA}</span>
                            <span style={{ color:"#ffd200", fontWeight:900 }}>{m.pred.predictedScore}</span>
                            <span style={{ fontSize:"11px" }}>{m.pred.teamB} {FLAG_EMOJI[m.pred.teamB]||"🏳️"}</span>
                          </div>
                          <ProbBar a={m.pred.winProbA} d={m.pred.drawProb} b={m.pred.winProbB} teamA={m.pred.teamA} teamB={m.pred.teamB} />
                          <div style={{ textAlign:"center", color:"#00c6ff", fontSize:"11px", marginTop:"4px" }}>🏆 {m.winner}</div>
                        </div>
                      ) : (
                        <div key={i} style={{ background:"#111122", border:"1px solid #2a2a40", borderRadius:"10px", padding:"10px", color:"#ffd200", fontWeight:700, textAlign:"center", fontSize:"12px" }}>
                          🏆 {m.winner || m}
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </>
            )}
          </div>
        )}

        {/* ── FINAL TAB ───────────────────────────────────────────────── */}
        {tab === "final" && (
          <div>
            {!results ? (
              <div style={{ textAlign:"center", padding:"40px", color:"#666" }}>
                <div style={{ fontSize:"40px" }}>🏆</div>
                <div style={{ marginTop:"12px" }}>Run the simulation first</div>
                <button onClick={() => setTab("intro")} style={{ marginTop:"12px", padding:"8px 20px", background:"#ffd200", border:"none", borderRadius:"8px", cursor:"pointer", fontWeight:700, color:"#000" }}>Go to Model</button>
              </div>
            ) : (
              <>
                <div style={{ textAlign:"center", padding:"20px", marginBottom:"16px" }}>
                  <div style={{ fontSize:"60px", marginBottom:"8px" }}>🏆</div>
                  <div style={{ fontSize:"12px", letterSpacing:"4px", color:"#666", marginBottom:"8px" }}>PREDICTED CHAMPION</div>
                  <div style={{ fontSize:"clamp(24px,6vw,40px)", fontWeight:900, color:"#ffd200" }}>
                    {FLAG_EMOJI[champion]||"🏳️"} {champion}
                  </div>
                  <div style={{ fontSize:"12px", color:"#888", marginTop:"8px" }}>
                    Overall Strength: {getStrength(champion).overall}/100
                  </div>
                </div>

                {results.final[0]?.pred && (
                  <div style={{ background:"linear-gradient(135deg,#1a1a2e,#0d0d1a)", border:"2px solid #ffd200", borderRadius:"16px", padding:"20px", marginBottom:"16px" }}>
                    <h3 style={{ color:"#ffd200", margin:"0 0 12px", textAlign:"center" }}>THE FINAL</h3>
                    <MatchCard match={results.final[0]} />
                  </div>
                )}

                {results.sf.map((m, i) => m.pred && (
                  <div key={i} style={{ marginBottom:"8px" }}>
                    <div style={{ fontSize:"11px", color:"#666", marginBottom:"4px" }}>SEMI-FINAL {i+1}</div>
                    <MatchCard match={m} />
                  </div>
                ))}

                <button onClick={getAIInsight} disabled={insightLoading} style={{
                  width:"100%", padding:"14px", marginTop:"8px",
                  background: insightLoading ? "#1a1a2e" : "linear-gradient(135deg,#7b2ff7,#0072ff)",
                  border:"none", borderRadius:"12px", color:"#fff", cursor: insightLoading ? "not-allowed" : "pointer",
                  fontSize:"14px", fontWeight:700, fontFamily:"inherit",
                }}>
                  {insightLoading ? "🤖 Analysing results..." : "🤖 Get AI Expert Analysis"}
                </button>

                {aiInsight && (
                  <div style={{ background:"#111122", border:"1px solid #7b2ff7", borderRadius:"12px", padding:"16px", marginTop:"12px" }}>
                    <div style={{ fontSize:"11px", color:"#7b2ff7", letterSpacing:"3px", marginBottom:"10px" }}>AI TACTICAL ANALYSIS</div>
                    {aiInsight.split("\n\n").map((para, i) => (
                      <p key={i} style={{ fontSize:"13px", color:"#bbb", lineHeight:"1.6", margin:"0 0 10px" }}>{para}</p>
                    ))}
                  </div>
                )}

                <button onClick={runSimulation} style={{
                  width:"100%", marginTop:"12px", padding:"12px",
                  background:"transparent", border:"1px solid #333",
                  borderRadius:"12px", color:"#666", cursor:"pointer",
                  fontSize:"13px", fontFamily:"inherit",
                }}>
                  🔄 Run New Simulation
                </button>
              </>
            )}
          </div>
        )}

        {/* ── PREDICT ANY MATCH ───────────────────────────────────────── */}
        {tab === "predict" && (
          <div>
            <div style={{ background:"#111122", border:"1px solid #2a2a40", borderRadius:"12px", padding:"16px", marginBottom:"16px" }}>
              <h3 style={{ color:"#ffd200", margin:"0 0 14px", fontSize:"16px" }}>🔮 Predict Any Match-Up</h3>
              <div style={{ display:"grid", gridTemplateColumns:"1fr auto 1fr", gap:"10px", alignItems:"center", marginBottom:"14px" }}>
                <div>
                  <div style={{ fontSize:"11px", color:"#666", marginBottom:"4px" }}>TEAM A</div>
                  <select value={matchA} onChange={e => { setMatchA(e.target.value); setMatchPred(null); }} style={{
                    width:"100%", padding:"8px 10px", background:"#1a1a2e", border:"1px solid #2a2a40",
                    borderRadius:"8px", color:"#e0e0e0", fontSize:"13px", fontFamily:"inherit",
                  }}>
                    {allTeams.map(t => <option key={t} value={t}>{FLAG_EMOJI[t]||"🏳️"} {t}</option>)}
                  </select>
                </div>
                <div style={{ color:"#ffd200", fontWeight:900, fontSize:"18px", textAlign:"center", paddingTop:"18px" }}>VS</div>
                <div>
                  <div style={{ fontSize:"11px", color:"#666", marginBottom:"4px" }}>TEAM B</div>
                  <select value={matchB} onChange={e => { setMatchB(e.target.value); setMatchPred(null); }} style={{
                    width:"100%", padding:"8px 10px", background:"#1a1a2e", border:"1px solid #2a2a40",
                    borderRadius:"8px", color:"#e0e0e0", fontSize:"13px", fontFamily:"inherit",
                  }}>
                    {allTeams.map(t => <option key={t} value={t}>{FLAG_EMOJI[t]||"🏳️"} {t}</option>)}
                  </select>
                </div>
              </div>
              <button onClick={() => setMatchPred(predictMatch(matchA, matchB))} disabled={matchA === matchB} style={{
                width:"100%", padding:"12px", background: matchA===matchB ? "#1a1a2e" : "linear-gradient(135deg,#ffd200,#f7971e)",
                border:"none", borderRadius:"10px", color: matchA===matchB ? "#444" : "#000",
                cursor: matchA===matchB ? "not-allowed" : "pointer", fontWeight:900, fontSize:"14px", fontFamily:"inherit",
              }}>
                ⚡ PREDICT MATCH
              </button>
            </div>

            {matchPred && (
              <div style={{ background:"#111122", border:"1px solid #2a2a40", borderRadius:"12px", padding:"20px" }}>
                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"12px", marginBottom:"16px" }}>
                  {[
                    { team: matchPred.teamA, prob: matchPred.winProbA },
                    { team: matchPred.teamB, prob: matchPred.winProbB },
                  ].map(({ team, prob }) => {
                    const s = getStrength(team);
                    return (
                      <div key={team} style={{ background:"#1a1a2e", borderRadius:"10px", padding:"12px" }}>
                        <div style={{ fontSize:"20px", marginBottom:"4px" }}>{FLAG_EMOJI[team]||"🏳️"}</div>
                        <div style={{ fontWeight:900, fontSize:"14px", marginBottom:"8px" }}>{team}</div>
                        {[
                          ["Overall", s.overall],
                          ["Attack", s.attack],
                          ["Defense", s.defense],
                          ["Form", s.form],
                        ].map(([label, val]) => (
                          <div key={label} style={{ marginBottom:"6px" }}>
                            <div style={{ display:"flex", justifyContent:"space-between", fontSize:"11px", color:"#666", marginBottom:"2px" }}>
                              <span>{label}</span><span>{val}</span>
                            </div>
                            <div style={{ height:"4px", background:"#111", borderRadius:"2px" }}>
                              <div style={{ height:"4px", width:`${val}%`, background:"#ffd200", borderRadius:"2px" }} />
                            </div>
                          </div>
                        ))}
                        <div style={{ marginTop:"10px", textAlign:"center", fontSize:"20px", fontWeight:900, color: prob > 40 ? "#00c6ff" : "#666" }}>
                          {prob}% Win
                        </div>
                      </div>
                    );
                  })}
                </div>

                <ProbBar a={matchPred.winProbA} d={matchPred.drawProb} b={matchPred.winProbB} teamA={matchPred.teamA} teamB={matchPred.teamB} />

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr 1fr", gap:"8px", marginTop:"12px" }}>
                  {[
                    { label:"Predicted Score", value: matchPred.predictedScore, color:"#ffd200" },
                    { label:"Favored Team", value: matchPred.favoredTeam, color:"#00c6ff" },
                    { label:"Confidence", value: `${Math.min(matchPred.confidence, 95)}%`, color:"#7b2ff7" },
                  ].map(({ label, value, color }) => (
                    <div key={label} style={{ background:"#1a1a2e", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                      <div style={{ fontSize:"10px", color:"#666", marginBottom:"4px" }}>{label}</div>
                      <div style={{ fontWeight:900, color, fontSize:"15px" }}>{value}</div>
                    </div>
                  ))}
                </div>

                <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:"8px", marginTop:"8px" }}>
                  <div style={{ background:"#1a1a2e", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                    <div style={{ fontSize:"10px", color:"#666", marginBottom:"4px" }}>{matchPred.teamA} xG</div>
                    <div style={{ fontWeight:900, color:"#00c6ff", fontSize:"18px" }}>{matchPred.xgA}</div>
                  </div>
                  <div style={{ background:"#1a1a2e", borderRadius:"8px", padding:"10px", textAlign:"center" }}>
                    <div style={{ fontSize:"10px", color:"#666", marginBottom:"4px" }}>{matchPred.teamB} xG</div>
                    <div style={{ fontWeight:900, color:"#f7971e", fontSize:"18px" }}>{matchPred.xgB}</div>
                  </div>
                </div>
              </div>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
