// Calls our own backend (server/index.js), which holds the API key from .env.
export async function getInsight(results) {
  const champion = results.champion;
  const finalMatch = results.final[0]?.match || champion;
  const sfTeams = results.qf.map((m) => m.winner).join(", ");

  const prompt = `You are a football analytics expert. Based on this 2026 FIFA World Cup ML simulation:

Champion: ${champion}
Final: ${finalMatch}
Semifinalists: ${sfTeams}

Key group stage notes:
- Group A: Mexico, South Korea, South Africa, Czechia
- Group H: Spain, Uruguay, Saudi Arabia, Cape Verde
- Group J: Argentina, Austria, Algeria, Jordan

Give a 3-paragraph expert tactical and statistical analysis of why these results make sense given current squad quality, league performances, and recent international form. Reference specific player quality (Mbappe, Bellingham, Vinicius, Messi etc) and why the champion was favored. Be specific and insightful. Keep each paragraph under 4 sentences.`;

  const response = await fetch("/api/insight", {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ prompt }),
  });
  const data = await response.json();
  if (!response.ok) throw new Error(data.error || "Request failed");
  return data.text;
}
