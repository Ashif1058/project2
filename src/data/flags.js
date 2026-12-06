export const FLAG_EMOJI = {
  "Spain": "🇪🇸", "Argentina": "🇦🇷", "France": "🇫🇷", "England": "🏴󠁧󠁢󠁥󠁮󠁧󠁿",
  "Brazil": "🇧🇷", "Portugal": "🇵🇹", "Germany": "🇩🇪", "Netherlands": "🇳🇱",
  "Belgium": "🇧🇪", "Morocco": "🇲🇦", "Japan": "🇯🇵", "USA": "🇺🇸",
  "Colombia": "🇨🇴", "Uruguay": "🇺🇾", "Croatia": "🇭🇷", "Senegal": "🇸🇳",
  "Mexico": "🇲🇽", "Switzerland": "🇨🇭", "South Korea": "🇰🇷", "Norway": "🇳🇴",
  "Ecuador": "🇪🇨", "Austria": "🇦🇹", "Sweden": "🇸🇪", "Tunisia": "🇹🇳",
  "Australia": "🇦🇺", "Algeria": "🇩🇿", "Iran": "🇮🇷", "Canada": "🇨🇦",
  "Ivory Coast": "🇨🇮", "Ghana": "🇬🇭", "Egypt": "🇪🇬", "Paraguay": "🇵🇾",
  "Scotland": "🏴󠁧󠁢󠁳󠁣󠁴󠁿", "Bosnia and Herzegovina": "🇧🇦", "Panama": "🇵🇦",
  "DR Congo": "🇨🇩", "Türkiye": "🇹🇷", "Czechia": "🇨🇿", "Saudi Arabia": "🇸🇦",
  "South Africa": "🇿🇦", "Iraq": "🇮🇶", "Cape Verde": "🇨🇻", "Qatar": "🇶🇦",
  "Uzbekistan": "🇺🇿", "Jordan": "🇯🇴", "New Zealand": "🇳🇿", "Haiti": "🇭🇹",
  "Curaçao": "🇨🇼",
};

export const flag = (team) => FLAG_EMOJI[team] || "🏳️";
export const withFlag = (team) => `${flag(team)} ${team}`;
