import { GROUPS } from "../data/groups.js";
import { predictMatch } from "./predictMatch.js";
import { simulateGroup } from "./simulateGroup.js";

// Pairs teams off and advances whoever has the higher win probability.
function simulateKnockout(teams) {
  const results = [];
  for (let i = 0; i < teams.length; i += 2) {
    if (!teams[i + 1]) {
      results.push({ winner: teams[i] });
      continue;
    }
    const pred = predictMatch(teams[i], teams[i + 1]);
    const winner = pred.winProbA >= pred.winProbB ? teams[i] : teams[i + 1];
    results.push({ winner, match: `${teams[i]} vs ${teams[i + 1]}`, pred });
  }
  return results;
}

const winners = (round) => round.map((r) => r.winner);

export function simulateTournament() {
  const groupResults = {};
  const allGroupStandings = {};

  // 1. Simulate all 12 groups
  Object.entries(GROUPS).forEach(([g, teams]) => {
    const res = simulateGroup(teams);
    groupResults[g] = res;
    allGroupStandings[g] = res.standings;
  });

  // 2. Top 2 from each group + 8 best 3rd place = 32 teams
  const groupAdvancers = {};
  const thirdPlacers = [];
  Object.entries(allGroupStandings).forEach(([g, standings]) => {
    groupAdvancers[g] = [standings[0].team, standings[1].team];
    thirdPlacers.push({ ...standings[2], group: g });
  });

  const best8Third = thirdPlacers
    .sort((a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf)
    .slice(0, 8)
    .map((t) => t.team);

  const r32Teams = [...Object.values(groupAdvancers).flat(), ...best8Third];

  // 3. Knockout rounds
  const r32 = simulateKnockout(r32Teams);
  const r16 = simulateKnockout(winners(r32));
  const qf = simulateKnockout(winners(r16));
  const sf = simulateKnockout(winners(qf));
  const final = simulateKnockout(winners(sf));
  const champion = final[0]?.winner;

  return { groupResults, allGroupStandings, groupAdvancers, best8Third, r32, r16, qf, sf, final, champion };
}
