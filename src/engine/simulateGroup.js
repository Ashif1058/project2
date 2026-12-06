import { predictMatch } from "./predictMatch.js";

// Plays every team in the group once and returns sorted standings + match results.
export function simulateGroup(groupTeams) {
  const standings = {};
  groupTeams.forEach((t) => {
    standings[t] = { team: t, pts: 0, gf: 0, ga: 0, gd: 0, w: 0, d: 0, l: 0 };
  });

  const matches = [];
  for (let i = 0; i < groupTeams.length; i++) {
    for (let j = i + 1; j < groupTeams.length; j++) {
      const home = groupTeams[i];
      const away = groupTeams[j];
      const pred = predictMatch(home, away);

      // Add a little randomness around the xG
      const gA = Math.max(0, Math.round(parseFloat(pred.xgA) + (Math.random() * 0.8 - 0.4)));
      const gB = Math.max(0, Math.round(parseFloat(pred.xgB) + (Math.random() * 0.8 - 0.4)));

      standings[home].gf += gA;
      standings[home].ga += gB;
      standings[away].gf += gB;
      standings[away].ga += gA;

      if (gA > gB) {
        standings[home].pts += 3; standings[home].w += 1; standings[away].l += 1;
      } else if (gA < gB) {
        standings[away].pts += 3; standings[away].w += 1; standings[home].l += 1;
      } else {
        standings[home].pts += 1; standings[away].pts += 1;
        standings[home].d += 1; standings[away].d += 1;
      }
      matches.push({ a: home, b: away, gA, gB });
    }
  }

  Object.values(standings).forEach((t) => (t.gd = t.gf - t.ga));
  const sorted = Object.values(standings).sort(
    (a, b) => b.pts - a.pts || b.gd - a.gd || b.gf - a.gf
  );
  return { standings: sorted, matches };
}
