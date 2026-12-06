import { getStrength } from "../data/teamStrength.js";

// Predicts win/draw/loss probabilities and expected goals for a single match.
export function predictMatch(teamA, teamB) {
  const a = getStrength(teamA);
  const b = getStrength(teamB);

  // Weighted composite score
  const composite = (s) => s.attack * 0.35 + s.overall * 0.3 + s.form * 0.25 + s.rankScore * 0.1;
  const diff = composite(a) - composite(b);

  // Sigmoid-like probability
  const winProbA = 1 / (1 + Math.exp(-diff / 12));
  const winProbB = 1 - winProbA;

  // Draw more likely when teams are close
  const drawProb = Math.max(0, 0.28 - Math.abs(diff) * 0.012);
  const adjustedA = winProbA * (1 - drawProb);
  const adjustedB = winProbB * (1 - drawProb);

  // Expected goals (Poisson-inspired)
  const avgGoals = 1.35;
  const xgA = Math.round(avgGoals * (a.attack / 75) * (75 / b.defense) * 10) / 10;
  const xgB = Math.round(avgGoals * (b.attack / 75) * (75 / a.defense) * 10) / 10;

  return {
    teamA,
    teamB,
    winProbA: Math.round(adjustedA * 100),
    drawProb: Math.round(drawProb * 100),
    winProbB: Math.round(adjustedB * 100),
    predictedScore: `${Math.round(xgA)}-${Math.round(xgB)}`,
    xgA: xgA.toFixed(1),
    xgB: xgB.toFixed(1),
    confidence: Math.round(50 + Math.abs(diff) * 1.5),
    favoredTeam: diff > 2 ? teamA : diff < -2 ? teamB : "Draw",
  };
}
