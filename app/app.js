"use strict";
/* Official 2026/27 Premier League club YouTube channels, by channel ID.
   IDs are embedded because YouTube feeds need a channel ID (handles do not
   work in feed URLs) and the third-party handle resolver v1 relied on was
   discontinued in October 2024. */
var CLUBS = [
  ["AFC Bournemouth", "UCeOCuVSSweaEj6oVtJZEKQw"], ["Arsenal", "UCpryVRk_VDudG8SHXgWcG0w"],
  ["Aston Villa", "UCICNP0mvtr0prFwGUQIABfQ"], ["Brentford", "UCAalMUm3LIf504ItA3rqfug"],
  ["Brighton", "UCf-cpC9WAdOsas19JHipukA"], ["Chelsea", "UCU2PacFf99vhb3hNiYDmxww"],
  ["Coventry City", "UCch_NWdo3JWKngAyO9XlycA"], ["Crystal Palace", "UCWB9N0012fG6bGyj486Qxmg"],
  ["Everton", "UCtK4QAczAN2mt2ow_jlGinQ"], ["Fulham", "UC2VLfz92cTT8jHIFOecC-LA"],
  ["Hull City", "UC8MRV5E-Bi5qWomGjOF0ZQg"], ["Ipswich Town", "UCjNwxJec96lMWgCXjEDhXgQ"],
  ["Leeds United", "UCyQcJHDN4uYfPa1DHzKVSnw"], ["Liverpool", "UC9LQwHZoucFT94I2h6JOcjw"],
  ["Man City", "UCkzCjdRMrW2vXLx8mvPVLdQ"], ["Man United", "UC6yW44UGJJBvYTlfC7CRg2Q"],
  ["Newcastle United", "UCywGl_BPp9QhD0uAcP2HsJw"], ["Nottingham Forest", "UCyAxjuAr8f_BFDGCO3Htbxw"],
  ["Sunderland", "UCrw-7k6yJc0EMJdf-0BAkoQ"], ["Tottenham Hotspur", "UCEg25rdRZXg32iwai6N6l0w"]
];
/* Women's section sources. Most clubs do not label women's cuts
   "Extended Highlights" (checked 29 Dec 2026): the league channel posts
   ~9-10 min cuts for every WSL fixture under headline titles, and club
   patterns vary, so each source carries its own title pattern.
   kind: "ext" = counts as extended, "all" = all-highlights mode only,
   "both" = extended pattern differs from all pattern (see matchWomen). */
var WOMEN = [
  ["Barclays WSL", "UCnQpt1UxLq00NFULxTDHMww", "league"],
  ["Arsenal Women", "UC1VCzYXgungoRmaBrMS0s-A", "arsenal"],
  ["Chelsea Women", "UCWC-KEdkp-mWP_Zb_9m0yLg", "chelsea"],
  ["Brighton Women", "UC2YbrhnGREhyB8DwXOEO99Q", "brighton"],
  ["London City Lionesses", "UC80t_1fcEspjUYX_2o8duMg", "londoncity"],
  ["Man United Women", "UCDbXo03RR4-euLEnaG8SC1A", "manutd"],
  ["Tottenham Hotspur Women", "UCMl-nJrOKm3oRJprlb27Ptw", "spurs"],
  ["Liverpool Women", "UC9LQwHZoucFT94I2h6JOcjw", "liverpool"],
  ["Crystal Palace Women", "UCWB9N0012fG6bGyj486Qxmg", "palace"],
  ["Sky Sports WSL", "UCJFWye1FV1dyHrq2g6XpBFA", "sky"]
];
/* Sky Sports Premier League: every game, ~3 min, same day. All-highlights
   mode only. Upload volume is high, so matched entries are cached. */
/* Official 2026/27 EFL Championship club channels. All 24 IDs verified
   against feed titles 29 Dec 2026. 14 post extended cuts (Blackburn,
   Bristol City, Cardiff, Lincoln, Middlesbrough, Norwich, QPR, Sheffield
   United, Southampton, Stoke, Swansea, Watford, West Ham, Wolves); the
   other 10 are short-only. League membership lives in these lists:
   promotion/relegation = move a club's entry between CLUBS and CHAMP. */
var CHAMP = [
  ["Birmingham City", "UCW1HMToSBse9JgQtsm2vMsQ"], ["Blackburn Rovers", "UCg4185wSpo9swSCSUEYUGTg"],
  ["Bolton Wanderers", "UC6oTkDRXLR6GO53l44i0LFw"], ["Bristol City", "UCq_5VYwAoOvaL4lyGkwoboQ"],
  ["Burnley", "UChvUXuSDeEFSQZS8GcPMtkg"], ["Cardiff City", "UCfBVy8PAMwyNbac6D0Mk8gQ"],
  ["Charlton Athletic", "UC99akEsugT_s4tv_r2oxuOQ"], ["Derby County", "UCsOKCDfSRPwRhnbCqBO8CQw"],
  ["Lincoln City", "UCCLmGW0zE-1Gdagxg52G7sA"], ["Middlesbrough", "UCdXWsJhkXzx5hFJGcxjy_5Q"],
  ["Millwall", "UCPyLfjCylafteypHYuYvGbQ"], ["Norwich City", "UCzdkZv6--BWsUQ9rKUtQ1TQ"],
  ["Portsmouth", "UC2pUjr6WECIEprPQxcD51OA"], ["Preston North End", "UCWSRYI78ApCEDssqg5UjXKw"],
  ["Queens Park Rangers", "UCiegSQxYwraPK5efklvTO5w"], ["Sheffield United", "UCVER_UoBt84YUrA6s402Q-g"],
  ["Southampton", "UCxvXjfiIHQ2O6saVx_ZFqnw"], ["Stoke City", "UCmFPjHUFr0hyE6eFGvCm7IA"],
  ["Swansea City", "UCSMZZFBE92Yn-_XYdDiiANA"], ["Watford", "UCptKljTrbdMTgmuekGKhRug"],
  ["West Bromwich Albion", "UCnDBNo0zLm11TTXPVXvEN1g"], ["West Ham United", "UCCNOsmurvpEit9paBOzWtUg"],
  ["Wolverhampton Wanderers", "UCQ7Lqg5Czh5djGK6iOG53KQ"], ["Wrexham", "UCS7BAYpqOSaYy-pZp6oO4PA"]
];
/* Sky Sports Football: Championship highlights for every game, short,
   "EFL Highlights" suffix. All-highlights mode only, cached like Sky PL. */

/* Official 2026/27 League One channels, verified 29 Dec 2026. Only 6 of
   24 post extended cuts; Bromley's channel posts no highlights at all. */
var LEAGUE1 = [
  ["AFC Wimbledon","UCYVQL8cG2bwoH9wx35if0Gw"],["Barnsley","UCli5AB-aSOhTxiF0XZL58gQ"],
  ["Blackpool","UCsmmd7s-vJZDzfXtCnLFYPA"],["Bradford City","UCApKWe9YYSzSsZ0m5mLhl7g"],
  ["Bromley","UCMTaa8yaeo6aD7UvCCs1tAw"],["Burton Albion","UCeNszHpOSL1pTKih-ea33JQ"],
  ["Cambridge United","UC_d0U8QyXIQ6M86zEzgsikw"],["Doncaster Rovers","UCllNtBaf35q89ML6S759O2Q"],
  ["Huddersfield Town","UCPzdw2bYGCq6XfjEl61_iyw"],["Leicester City","UCBkRQtxofyXr09mWtgoUUqw"],
  ["Leyton Orient","UCkwWn4ICfzVLD5ts_RW3TRw"],["Luton Town","UCQoDXQ4Z2Ie3fTPrpjfT97w"],
  ["Mansfield Town","UCzxQ90H1Ctzf8cSaaIQUYsA"],["Milton Keynes Dons","UCCuo5VY346080kg6D3Fz3-Q"],
  ["Notts County","UCL0tl-6YAAdE6U4QKK_eb3A"],["Oxford United","UCuLAsHtoOl-GF33JKmo8kzA"],
  ["Peterborough United","UC_1sTBQpgEfOQAaUBBwg13w"],["Plymouth Argyle","UCfbUujPfGq9_20QyyInwXWA"],
  ["Reading","UC2q3yt0x2irVXrLfeGPv-IA"],["Sheffield Wednesday","UCXRpYvFmY12TMKet-E0w_Cw"],
  ["Stevenage","UCr5J-ZOCdRJPhVeY4piBfUA"],["Stockport County","UC0O8TEWDtPpMxc9LLZYWFxw"],
  ["Wigan Athletic","UCwgHNCFB8INrM2o4xBhKsAg"],["Wycombe Wanderers","UCR_EcVkERzNZuRiEpmmsRng"]
];
/* Official 2026/27 League Two channels, verified 29 Dec 2026. 10 of 24
   post extended cuts; Port Vale's channel is dormant since Aug 2025. */
var LEAGUE2 = [
  ["Accrington Stanley","UCdiU0-drBxTVIhqSppSlqKA"],["Barnet","UCFJecvbDoJHQ-LSRYfI_52g"],
  ["Bristol Rovers","UC7dLKUWi0j2nvokTme6U4TQ"],["Cheltenham Town","UCmNWhdCL6toGwxEHjY89eHQ"],
  ["Chesterfield","UC6hnRkCdElagLJlOqlgukPA"],["Colchester United","UCxNNr7jmuxIOeopgjDN6eUQ"],
  ["Crawley Town","UCrwlqnvsA3klqlHZwcDzQDg"],["Crewe Alexandra","UCVJZAAd_SeqpV5QAaj2m7tQ"],
  ["Exeter City","UCcGc3MFnRh4EI1Mv3CFX3Xg"],["Fleetwood Town","UCiH5V60s7eNIdnRBkmzIbfg"],
  ["Gillingham","UCVzjJLBJPlt3UJBjvTGCeaw"],["Grimsby Town","UCKrQFqGTgk68Cwaa8y350Sw"],
  ["Newport County","UC-jf5fAz5wu5T8W-I6Hl0bA"],["Northampton Town","UC3Gsny6v5RKGCN3VFbH5mGw"],
  ["Oldham Athletic","UCOvOgSUASukdu4DsGyA9WYg"],["Port Vale","UCmy6WUZcvvJFRDQ6cPvSu3A"],
  ["Rochdale","UCAd1ZFdx7Rs4Mi3Suvyt2Sw"],["Rotherham United","UCvmEX-lahGelrkvL1DyaATw"],
  ["Salford City","UCwBzE2sevTVgJMM35dlBwRQ"],["Shrewsbury Town","UCuw4eS-62hDecs_cMO9vKGg"],
  ["Swindon Town","UC0AktHYTM_3ck3ND-ecdTcg"],["Tranmere Rovers","UCNMoCVGAOprD7EIJlffOUPg"],
  ["Walsall","UC18ZxZ80qKecD0bpimpyGcA"],["York City","UCpkc1g75A0UXDIBpqunFIpA"]
];
var LEAGUE1_CLUBS = [
  ["AFC Wimbledon",["wimbledon"]],["Barnsley",["barnsley"]],["Blackpool",["blackpool"]],
  ["Bradford City",["bradford"]],["Bromley",["bromley"]],["Burton Albion",["burton"]],
  ["Cambridge United",["cambridge"]],["Doncaster Rovers",["doncaster"]],
  ["Huddersfield Town",["huddersfield"]],["Leicester City",["leicester"]],
  ["Leyton Orient",["leyton orient","orient"]],["Luton Town",["luton"]],
  ["Mansfield Town",["mansfield"]],["Milton Keynes Dons",["mk dons","milton keynes"]],
  ["Notts County",["notts county"]],["Oxford United",["oxford"]],
  ["Peterborough United",["peterborough","posh"]],["Plymouth Argyle",["plymouth","argyle"]],
  ["Reading",["reading"]],["Sheffield Wednesday",["sheffield wednesday","sheff wed"]],
  ["Stevenage",["stevenage"]],["Stockport County",["stockport"]],
  ["Wigan Athletic",["wigan","latics"]],["Wycombe Wanderers",["wycombe"]]
];
var LEAGUE2_CLUBS = [
  ["Accrington Stanley",["accrington"]],["Barnet",["barnet"]],
  ["Bristol Rovers",["bristol rovers"]],["Cheltenham Town",["cheltenham"]],
  ["Chesterfield",["chesterfield","spireites"]],["Colchester United",["colchester"]],
  ["Crawley Town",["crawley"]],["Crewe Alexandra",["crewe"]],
  ["Exeter City",["exeter"]],["Fleetwood Town",["fleetwood"]],
  ["Gillingham",["gillingham"]],["Grimsby Town",["grimsby"]],
  ["Newport County",["newport"]],["Northampton Town",["northampton"]],
  ["Oldham Athletic",["oldham"]],["Port Vale",["port vale"]],
  ["Rochdale",["rochdale"]],["Rotherham United",["rotherham"]],
  ["Salford City",["salford"]],["Shrewsbury Town",["shrewsbury"]],
  ["Swindon Town",["swindon"]],["Tranmere Rovers",["tranmere"]],
  ["Walsall",["walsall"]],["York City",["york city"]]
];
var SKY_EFL = ["Sky Sports Football", "UCZ7wY7MRDSygp63HIEfdQZA", "skyefl"];
var SKY_PL = ["Sky Sports", "UCNAf1k0yIjyGu3k9BwAg3lg", "skypl"];

var COLS = 4, MAX_ITEMS = 60, MAX_AGE_DAYS = 35;
var allItems = [], shown = [], focusIdx = 0, extendedOnly = true, jobs = {};
var section = "men", leagues = ["men","champ","league1","league2","women"];
var clubFilter = null, pickerOpen = false, pickerIdx = 0;
var homeTeam = null, pickingHome = false;
var hideTitleSpoilers = true, hideThumbSpoilers = true;
try {
  hideTitleSpoilers = window.localStorage.getItem("hideTitleSpoilers") !== "0";
  hideThumbSpoilers = window.localStorage.getItem("hideThumbSpoilers") !== "0";
} catch (e) {}
try { homeTeam = window.localStorage.getItem("homeTeam") || null; } catch (e) {}
function homeClub() {
  if (!homeTeam) return null;
  var list = clubList();
  for (var i = 0; i < list.length; i++) if (list[i][0] === homeTeam) return list[i];
  return null;
}
/* Club filter matches the club anywhere in a title, across every feed,
   so an opponent's or Sky's cut of your club's match is included.
   Aliases cover how titles actually name clubs (checked against real
   title patterns, 29 Dec 2026). */
var MEN_CLUBS = [
  ["AFC Bournemouth", ["bournemouth"]], ["Arsenal", ["arsenal"]],
  ["Aston Villa", ["aston villa", "villa"]], ["Brentford", ["brentford"]],
  ["Brighton", ["brighton"]], ["Chelsea", ["chelsea"]],
  ["Coventry City", ["coventry"]], ["Crystal Palace", ["crystal palace", "palace"]],
  ["Everton", ["everton"]], ["Fulham", ["fulham"]],
  ["Hull City", ["hull"]], ["Ipswich Town", ["ipswich"]],
  ["Leeds United", ["leeds"]], ["Liverpool", ["liverpool"]],
  ["Man City", ["man city", "manchester city"]],
  ["Man United", ["man united", "manchester united", "man utd"]],
  ["Newcastle United", ["newcastle"]], ["Nottingham Forest", ["nottingham forest", "forest"]],
  ["Sunderland", ["sunderland"]], ["Tottenham Hotspur", ["tottenham", "spurs"]]
];
var WOMEN_CLUBS = [
  ["Arsenal", ["arsenal"]], ["Aston Villa", ["aston villa", "villa"]],
  ["Birmingham City", ["birmingham"]], ["Brighton", ["brighton"]],
  ["Charlton Athletic", ["charlton"]], ["Chelsea", ["chelsea"]],
  ["Crystal Palace", ["crystal palace", "palace"]], ["Everton", ["everton"]],
  ["Liverpool", ["liverpool"]], ["London City Lionesses", ["london city"]],
  ["Man City", ["man city", "manchester city"]],
  ["Man United", ["man united", "manchester united", "man utd"]],
  ["Tottenham Hotspur", ["tottenham", "spurs"]], ["West Ham United", ["west ham"]]
];
var CHAMP_CLUBS = [
  ["Birmingham City", ["birmingham"]], ["Blackburn Rovers", ["blackburn"]],
  ["Bolton Wanderers", ["bolton"]], ["Bristol City", ["bristol city"]],
  ["Burnley", ["burnley"]], ["Cardiff City", ["cardiff"]],
  ["Charlton Athletic", ["charlton"]], ["Derby County", ["derby"]],
  ["Lincoln City", ["lincoln"]], ["Middlesbrough", ["middlesbrough", "boro"]],
  ["Millwall", ["millwall"]], ["Norwich City", ["norwich"]],
  ["Portsmouth", ["portsmouth", "pompey"]], ["Preston North End", ["preston", "pne"]],
  ["Queens Park Rangers", ["queens park rangers", "qpr"]],
  ["Sheffield United", ["sheffield united", "sheffield utd", "sheff utd"]],
  ["Southampton", ["southampton"]], ["Stoke City", ["stoke"]],
  ["Swansea City", ["swansea"]], ["Watford", ["watford"]],
  ["West Bromwich Albion", ["west bromwich", "west brom"]],
  ["West Ham United", ["west ham"]],
  ["Wolverhampton Wanderers", ["wolverhampton", "wolves"]], ["Wrexham", ["wrexham"]]
];
function clubList() {
  return section === "women" ? WOMEN_CLUBS : section === "champ" ? CHAMP_CLUBS
    : section === "league1" ? LEAGUE1_CLUBS : section === "league2" ? LEAGUE2_CLUBS : MEN_CLUBS;
}
function sectionName() {
  return section === "women" ? "Women's Super League" : section === "champ" ? "Championship"
    : section === "league1" ? "League One" : section === "league2" ? "League Two" : "Premier League";
}
var CRESTS = {
  "AFC Bournemouth": "t91",
  "Arsenal": "t3",
  "Aston Villa": "t7",
  "Brentford": "t94",
  "Brighton": "t36",
  "Chelsea": "t8",
  "Coventry City": "t9",
  "Crystal Palace": "t31",
  "Everton": "t11",
  "Fulham": "t54",
  "Hull City": "t88",
  "Ipswich Town": "t40",
  "Leeds United": "t2",
  "Liverpool": "t14",
  "Man City": "t43",
  "Man United": "t1",
  "Newcastle United": "t4",
  "Nottingham Forest": "t17",
  "Sunderland": "t56",
  "Tottenham Hotspur": "t6",
  "Birmingham City": "t41",
  "Blackburn Rovers": "t5",
  "Bolton Wanderers": "t30",
  "Bristol City": "t113",
  "Burnley": "t90",
  "Cardiff City": "t97",
  "Charlton Athletic": "t33",
  "Derby County": "t24",
  "Lincoln City": "t83",
  "Middlesbrough": "t25",
  "Millwall": "t103",
  "Norwich City": "t45",
  "Portsmouth": "t47",
  "Preston North End": "t107",
  "Queens Park Rangers": "t52",
  "Sheffield United": "t49",
  "Southampton": "t20",
  "Stoke City": "t110",
  "Swansea City": "t80",
  "Watford": "t57",
  "West Bromwich Albion": "t35",
  "West Ham United": "t21",
  "Wolverhampton Wanderers": "t39",
  "Wrexham": "t109",
  "AFC Wimbledon": "t2623",
  "Barnsley": "t37",
  "Blackpool": "t92",
  "Bradford City": "t55",
  "Bromley": "Bromley",
  "Burton Albion": "t587",
  "Cambridge United": "t101",
  "Doncaster Rovers": "t290",
  "Huddersfield Town": "t38",
  "Leicester City": "t13",
  "Leyton Orient": "t85",
  "Luton Town": "t102",
  "Mansfield Town": "t77",
  "Milton Keynes Dons": "t22",
  "Notts County": "t104",
  "Oxford United": "t106",
  "Peterborough United": "t73",
  "Plymouth Argyle": "t76",
  "Reading": "t108",
  "Sheffield Wednesday": "t19",
  "Stevenage": "t288",
  "Stockport County": "StockportCounty",
  "Wigan Athletic": "t111",
  "Wycombe Wanderers": "t112",
  "Accrington Stanley": "t888",
  "Barnet": "t34",
  "Bristol Rovers": "t96",
  "Cheltenham Town": "t87",
  "Chesterfield": "t98",
  "Colchester United": "t99",
  "Crawley Town": "t1525",
  "Crewe Alexandra": "t51",
  "Exeter City": "t71",
  "Fleetwood Town": "t2048",
  "Gillingham": "t100",
  "Grimsby Town": "t53",
  "Newport County": "t437",
  "Northampton Town": "t75",
  "Oldham Athletic": "t105",
  "Port Vale": "t50",
  "Rochdale": "t82",
  "Rotherham United": "t72",
  "Salford City": "SalfordCity",
  "Shrewsbury Town": "t74",
  "Swindon Town": "t46",
  "Tranmere Rovers": "t44",
  "Walsall": "t42",
  "York City": "t78",
  "London City Lionesses": "LondonCityLionesses"
};
var LIVE_URLS = {
  "Bromley": "https://resources.premierleague.com/premierleague/badges/t2050.png",
  "StockportCounty": "https://resources.premierleague.com/premierleague/badges/t48.png",
  "SalfordCity": "https://resources.premierleague.com/premierleague/badges/t3448.png",
  "LondonCityLionesses": "https://upload.wikimedia.org/wikipedia/en/6/6b/London_City_Lionesses.svg"
};
var BADGES = {
  "AFC Bournemouth": ["BOU", "#b50e12", "#18181c"],
  "Arsenal": ["ARS", "#ef0107", "#ffffff"],
  "Aston Villa": ["AVL", "#670e36", "#95bfe5"],
  "Brentford": ["BRE", "#e30613", "#ffffff"],
  "Brighton": ["BHA", "#0057b8", "#ffffff"],
  "Chelsea": ["CHE", "#034694", "#ffffff"],
  "Coventry City": ["COV", "#69b5e5", "#152c55"],
  "Crystal Palace": ["CRY", "#1b458f", "#db1028"],
  "Everton": ["EVE", "#003399", "#ffffff"],
  "Fulham": ["FUL", "#22252b", "#ffffff"],
  "Hull City": ["HUL", "#f5a12d", "#151515"],
  "Ipswich Town": ["IPS", "#0044a9", "#ffffff"],
  "Leeds United": ["LEE", "#ffcd00", "#1d428a"],
  "Liverpool": ["LIV", "#c8102e", "#ffffff"],
  "Man City": ["MCI", "#6cabdd", "#1c2c5b"],
  "Man United": ["MUN", "#da291c", "#161616"],
  "Newcastle United": ["NEW", "#18191d", "#ffffff"],
  "Nottingham Forest": ["NFO", "#dd0000", "#ffffff"],
  "Sunderland": ["SUN", "#eb172b", "#ffffff"],
  "Tottenham Hotspur": ["TOT", "#132257", "#ffffff"],
  "Birmingham City": ["BIR", "#0046a8", "#ffffff"],
  "Blackburn Rovers": ["BLB", "#0060ad", "#ffffff"],
  "Bolton Wanderers": ["BOL", "#263c7e", "#ffffff"],
  "Bristol City": ["BRC", "#e21c23", "#ffffff"],
  "Burnley": ["BUR", "#6c1d45", "#99d6ea"],
  "Cardiff City": ["CAR", "#0070b5", "#ffffff"],
  "Charlton Athletic": ["CHA", "#d4021d", "#18181b"],
  "Derby County": ["DER", "#24252a", "#ffffff"],
  "Lincoln City": ["LIN", "#e4022b", "#ffffff"],
  "Middlesbrough": ["MID", "#e11b22", "#ffffff"],
  "Millwall": ["MIL", "#001d5a", "#ffffff"],
  "Norwich City": ["NOR", "#fff200", "#00a650"],
  "Portsmouth": ["POR", "#001489", "#ffffff"],
  "Preston North End": ["PNE", "#122a5e", "#ffffff"],
  "Queens Park Rangers": ["QPR", "#1d5ba4", "#ffffff"],
  "Sheffield United": ["SHU", "#ee2737", "#ffffff"],
  "Southampton": ["SOU", "#d71920", "#ffffff"],
  "Stoke City": ["STO", "#e03a3e", "#ffffff"],
  "Swansea City": ["SWA", "#20232a", "#ffffff"],
  "Watford": ["WAT", "#fbbe11", "#171717"],
  "West Bromwich Albion": ["WBA", "#122f67", "#ffffff"],
  "West Ham United": ["WHU", "#7a263a", "#1bb1e7"],
  "Wolverhampton Wanderers": ["WOL", "#fdb913", "#111111"],
  "Wrexham": ["WRE", "#d22630", "#ffffff"],
  "AFC Wimbledon": ["WIM", "#0047ab", "#ffd100"],
  "Barnsley": ["BAR", "#d71920", "#ffffff"],
  "Blackpool": ["BPL", "#f56800", "#ffffff"],
  "Bradford City": ["BRA", "#7a263a", "#ffb81c"],
  "Bromley": ["BRO", "#1d1d22", "#ffffff"],
  "Burton Albion": ["BURT", "#ffc720", "#191919"],
  "Cambridge United": ["CAM", "#f5ad14", "#111111"],
  "Doncaster Rovers": ["DON", "#cd1526", "#ffffff"],
  "Huddersfield Town": ["HUD", "#0e63b4", "#ffffff"],
  "Leicester City": ["LEI", "#003090", "#ffb81c"],
  "Leyton Orient": ["LEY", "#d51a28", "#ffffff"],
  "Luton Town": ["LUT", "#f25b16", "#002d62"],
  "Mansfield Town": ["MAN", "#f9b51b", "#174380"],
  "Milton Keynes Dons": ["MKD", "#b69343", "#161616"],
  "Notts County": ["NOT", "#1d1d20", "#ffffff"],
  "Oxford United": ["OXF", "#ffce00", "#001a49"],
  "Peterborough United": ["PET", "#0053b3", "#ffffff"],
  "Plymouth Argyle": ["PLY", "#00583d", "#ffffff"],
  "Reading": ["REA", "#004494", "#ffffff"],
  "Sheffield Wednesday": ["SHW", "#0054a6", "#ffffff"],
  "Stevenage": ["STE", "#d41127", "#ffffff"],
  "Stockport County": ["STP", "#00418c", "#ffffff"],
  "Wigan Athletic": ["WIG", "#0054a4", "#ffffff"],
  "Wycombe Wanderers": ["WYC", "#183b6b", "#8ecdf4"],
  "Accrington Stanley": ["ACC", "#d21b29", "#ffffff"],
  "Barnet": ["BNT", "#f6a921", "#191919"],
  "Bristol Rovers": ["BRR", "#0056a4", "#ffffff"],
  "Cheltenham Town": ["CHT", "#d71920", "#ffffff"],
  "Chesterfield": ["CHF", "#003e90", "#ffffff"],
  "Colchester United": ["COL", "#0055a5", "#ffffff"],
  "Crawley Town": ["CRA", "#d9182d", "#151515"],
  "Crewe Alexandra": ["CRE", "#d51425", "#ffffff"],
  "Exeter City": ["EXE", "#d81224", "#ffffff"],
  "Fleetwood Town": ["FLE", "#e21b2d", "#ffffff"],
  "Gillingham": ["GIL", "#16448a", "#ffffff"],
  "Grimsby Town": ["GRI", "#191a20", "#ffffff"],
  "Newport County": ["NPT", "#f7aa0c", "#171719"],
  "Northampton Town": ["NTH", "#7c263d", "#ffffff"],
  "Oldham Athletic": ["OLD", "#003b8f", "#ffffff"],
  "Port Vale": ["PVA", "#222327", "#ffffff"],
  "Rochdale": ["ROC", "#18459a", "#161616"],
  "Rotherham United": ["ROT", "#e71932", "#ffffff"],
  "Salford City": ["SAL", "#ff610c", "#151515"],
  "Shrewsbury Town": ["SHR", "#003b83", "#f7af13"],
  "Swindon Town": ["SWI", "#dd1829", "#ffffff"],
  "Tranmere Rovers": ["TRA", "#143275", "#ffffff"],
  "Walsall": ["WAL", "#da092b", "#ffffff"],
  "York City": ["YOR", "#e11b36", "#183574"],
  "London City Lionesses": ["LCL", "#00a8c5", "#1a3456"]
};
function sourcesFor(sec) {
  /* Only the league being viewed is ever loaded. */
  if (sec === "champ") return CHAMP.map(function (c) { return [c, "champ"]; }).concat([[SKY_EFL, "champ"]]);
  if (sec === "league1") return LEAGUE1.map(function (c) { return [c, "league1"]; }).concat([[SKY_EFL, "league1"]]);
  if (sec === "league2") return LEAGUE2.map(function (c) { return [c, "league2"]; }).concat([[SKY_EFL, "league2"]]);
  if (sec === "women") return WOMEN.map(function (c) { return [c, "women"]; });
  return CLUBS.map(function (c) { return [c, "men"]; }).concat([[SKY_PL, "men"]]);
}
function matchWomen(kind, title, extended) {
  var t = title.toLowerCase();
  if (/full match|every goal|round.?up|press conference|reaction|interview|training/.test(t)) return false;
  switch (kind) {
    case "league": return t.indexOf("barclays wsl") !== -1;
    case "arsenal": return extended ? /extended highlights/.test(t) : /highlights/.test(t) && /wsl/.test(t);
    case "chelsea": return /highlights/.test(t) && /wsl/.test(t);
    case "brighton": return /highlights/.test(t) && /wsl|barclays/.test(t);
    case "londoncity": return /(extended|match) highlights/.test(t);
    case "manutd": return /highlights/.test(t);
    case "spurs": return !extended && /women's super league highlights/.test(t);
    case "liverpool": return /highlights/.test(t) && /women/.test(t);
    case "palace": return /women's highlights|wsl highlights/.test(t);
    case "sky": return !extended && /wsl highlights/.test(t);
  }
  return false;
}
function matchSkyPL(title) {
  return /\| (premier league|pl) highlights\s*$/i.test(title);
}
function matchSkyEFL(title, sec) {
  /* Sky's EFL suffix covers all three EFL divisions and cups, so require
     a club from the league being viewed and no cup marker. */
  if (!/\| (efl|championship) highlights\s*$/i.test(title)) return false;
  if (/efl cup|carabao|fa cup/i.test(title)) return false;
  var list = sec === "league1" ? LEAGUE1_CLUBS : sec === "league2" ? LEAGUE2_CLUBS : CHAMP_CLUBS;
  return list.some(function (c) { return matchesClub(title, c); });
}

function isExtended(title) {
  var t = title.toLowerCase();
  if (/women|wsl|u21|u18|pl2|classic|academy|two-minute|2-minute|2 minute|fa cup|carabao|efl cup|champions league|europa league|conference league/.test(t)) return false;
  return t.indexOf("extended") !== -1 && t.indexOf("highlight") !== -1;
}
function isHighlight(title) {
  var t = title.toLowerCase();
  if (/women|wsl|u21|u18|pl2|classic|academy|press conference|reaction|interview|training/.test(t)) return false;
  return t.indexOf("highlight") !== -1;
}
function textOf(el, tag) {
  var n = el.getElementsByTagName(tag);
  return n.length && n[0].textContent ? n[0].textContent.replace(/^\s+|\s+$/g, "") : "";
}
function parseFeed(xmlText, clubName, sec, kind) {
  var doc = new DOMParser().parseFromString(xmlText, "text/xml");
  var entries = doc.getElementsByTagName("entry"), out = [], i, e, id, title, pub, thumb;
  for (i = 0; i < entries.length; i++) {
    e = entries[i];
    id = textOf(e, "yt:videoId") || textOf(e, "videoId");
    title = textOf(e, "title");
    pub = textOf(e, "published");
    thumb = "";
    var thumbs = e.getElementsByTagName("media:thumbnail");
    if (thumbs.length) thumb = thumbs[0].getAttribute("url") || "";
    if (/^[a-zA-Z0-9_-]{11}$/.test(id) && title && isFinite(Date.parse(pub))) out.push({ id: id, title: title, club: clubName,
      section: sec || "men", kind: kind || "",
      published: pub ? Date.parse(pub) : 0,
      thumb: thumb || ("https://i.ytimg.com/vi/" + id + "/hqdefault.jpg") });
  }
  return out;
}
function xhr(url, method, body, timeoutMs, cb) {
  var x = new XMLHttpRequest(), done = false;
  function finish(ok, text, status) { if (!done) { done = true; cb(ok, text, status); } }
  try { x.open(method || "GET", url, true); } catch (err) { finish(false,"",0); return; }
  if (method === "POST") { try { x.setRequestHeader("Content-Type", "text/plain"); } catch (e) {} }
  x.timeout = timeoutMs || 12000;
  x.onreadystatechange = function () {
    if (x.readyState === 4) finish(x.status >= 200 && x.status < 300, x.responseText || "", x.status);
  };
  x.ontimeout = function () { finish(false, "", 0); };
  x.onerror = function () { finish(false, "", 0); };
  try { x.send(body || null); } catch (err) { finish(false, "", 0); }
}
function feedUrlForChannel(id) {
  return "https://www.youtube.com/feeds/videos.xml?channel_id=" + encodeURIComponent(id);
}
/* The UULF playlist is the channel's long-form uploads (no Shorts), so the
   feed's 15 slots are not eaten by Shorts at prolific clubs. It is
   undocumented, so fall back to the plain channel feed if it yields nothing. */
function feedUrlLongForm(id) {
  return "https://www.youtube.com/feeds/videos.xml?playlist_id=UULF" +
    encodeURIComponent(id.slice(2));
}
function loadClub(club, sec, done) {
  var name = club[0], id = club[1], kind = club[2] || "";
  xhr(feedUrlLongForm(id), "GET", null, 12000, function (ok, text) {
    var items = ok ? parseFeed(text, name, sec, kind) : [];
    if (items.length) return done(items);
    xhr(feedUrlForChannel(id), "GET", null, 12000, function (ok2, text2) {
      done(ok2 ? parseFeed(text2, name, sec, kind) : []);
    });
  });
}
/* Sky uploads so much that highlights leave the 15-entry feed window
   within a day or two; cache matched entries for 14 days. */
function skyCache(items, key) {
  var now = Date.now(), cached = [], keep = [], seen = {};
  try { cached = JSON.parse(window.localStorage.getItem(key || "skyplCache") || "[]"); } catch (e) {}
  items.concat(Array.isArray(cached) ? cached : []).forEach(function (it) {
    if (it && typeof it.title === "string" && /^[a-zA-Z0-9_-]{11}$/.test(it.id) && !seen[it.id] && now - it.published < 14 * 86400000) { seen[it.id] = 1; keep.push(it); }
  });
  try { window.localStorage.setItem(key || "skyplCache", JSON.stringify(keep)); } catch (e) {}
  return keep;
}
function visibleItems() {
  var cutoff = Date.now() - MAX_AGE_DAYS * 86400000, seen = {}, out = [];
  var sorted = allItems.slice().sort(function (a, b) { return b.published - a.published; });
  sorted.forEach(function (it) {
    if (seen[it.id] || !isFinite(it.published) || it.published < cutoff || it.section !== section) return;
    if (section === "women") {
      if (!matchWomen(it.kind, it.title, extendedOnly)) return;
    } else if (it.kind === "skypl") {
      if (extendedOnly || !matchSkyPL(it.title)) return;
    } else if (it.kind === "skyefl") {
      if (extendedOnly || !matchSkyEFL(it.title, section)) return;
    } else if (extendedOnly ? !isExtended(it.title) : !isHighlight(it.title)) return;
    if (clubFilter && !involves(it, clubFilter)) return;
    seen[it.id] = 1; out.push(it);
  });
  var hc = homeClub();
  if (hc && !clubFilter) {
    var mine = out.filter(function (it) { return involves(it, hc); });
    var rest = out.filter(function (it) { return !involves(it, hc); });
    out = mine.concat(rest);
  }
  return groupFixtures(out).slice(0, MAX_ITEMS);
}
function ago(ts) {
  var s = Math.max(0, (Date.now() - ts) / 1000);
  if (s < 3600) return Math.max(1, Math.round(s / 60)) + " min ago";
  if (s < 86400) return Math.round(s / 3600) + " hr ago";
  var d = Math.round(s / 86400);
  return d + (d === 1 ? " day ago" : " days ago");
}
function esc(s) {
  return s.replace(/&/g, "&amp;").replace(/</g, "&lt;").replace(/>/g, "&gt;").replace(/"/g, "&quot;");
}

var zone="grid", tab=0, tool=0, page=0, pinned=null, busy=false, notice="", timer;
var labels=["Premier League","Championship","League One","League Two","Women's Super League"];
function el(id){return document.getElementById(id);}
function position(title,c){
  var t=" "+title.toLowerCase().replace(/[^a-z0-9]+/g," ")+" ", pos=Infinity;
  c[1].forEach(function(a){
    var i=t.indexOf(" "+a+" ");
    if(i>=0) pos=Math.min(pos,i);
  });
  return pos;
}
function matchesClub(title,c){return position(title,c)!==Infinity;}
function publisher(it){return it.club.replace(/ Women$/,"");}
function involves(it,c){return publisher(it)===c[0] || matchesClub(it.title,c);}
function teams(it,all){
  var names=clubList().map(function(c){return [position(it.title,c),c[0]];})
    .filter(function(p){return isFinite(p[0]);}).sort(function(a,b){return a[0]-b[0];})
    .map(function(p){return p[1];});
  var source=publisher(it);
  if(names.length<2 && names.indexOf(source)<0 && clubList().some(function(c){return c[0]===source;})) names.unshift(source);
  return all?names:names.slice(0,2);
}
function refresh(){
  var sec=section, sources=sourcesFor(sec);
  var job=jobs[sec]={total:sources.length,count:0,failed:0};
  render();
  sources.forEach(function(src){
    var name=src[0][0],kind=src[0][2];
    loadClub(src[0],sec,function(items){
      if(jobs[sec]!==job)return;
      job.count++;
      var success=items.length>0;
      if(!success)job.failed++;
      if(kind==="skypl")items=skyCache(items.filter(function(it){return matchSkyPL(it.title);}),"skyplCache");
      if(kind==="skyefl")items=skyCache(items.filter(function(it){return matchSkyEFL(it.title,sec);}),"skyeflCache"+sec);
      if(success || items.length){
        allItems=allItems.filter(function(it){return it.section!==sec || it.club!==name;}).concat(items);
      }
      if(sec===section)schedule();
    });
  });
}
var pending;
function schedule(){
  if(!pending)pending=setTimeout(function(){pending=null;render();},120);
}
function selectLeague(i){
  section=leagues[tab=i];clubFilter=null;reset();
  var j=jobs[section];
  if(!j || j.failed===j.total)refresh();else render();
}
function reset(){focusIdx=0;pinned=null;page=0;}
function status(){
  var j=jobs[section];
  var progress=j.count<j.total?"Loading "+j.count+" / "+j.total:
    j.failed?j.failed+" of "+j.total+" feeds unavailable":"";
  el("status").textContent=notice || [progress,shown.length?(focusIdx+1)+" / "+shown.length:""].filter(Boolean).join("     ·     ");
}
function message(s){
  clearTimeout(timer);notice=s;status();
  timer=setTimeout(function(){notice="";status();},4500);
}
function play(item){
  if(busy || !/^[\w-]{11}$/.test(item.id))return;
  busy=true;
  var args="v="+item.id, finished=false;
  message("Opening TizenTube…");
  function finish(s){
    if(finished)return;
    finished=true;busy=false;message(s);
  }
  // The standalone app and TizenBrew accept the same DIAL launch data.
  function send(port,route,next){
    xhr("http://127.0.0.1:"+port+"/dial/apps/YouTube","POST",args,2000,function(ok){
      if(ok)return finish("Sent to TizenTube · "+route);
      next();
    });
  }
  // If neither service is running, ask Tizen to start the installed app.
  function start(id,route,next){
    var settled=false;
    var timeout=setTimeout(function(){
      if(settled)return;
      settled=true;offerChoice();
    },5500);
    function complete(ok){
      if(settled)return;
      settled=true;clearTimeout(timeout);
      if(ok)finish("Sent to TizenTube · "+route);
      else next();
    }
    try{
      var data=new tizen.ApplicationControlData("module",[JSON.stringify({
        moduleName:"@foxreis/tizentube",moduleType:"npm",args:args
      })]);
      var control=new tizen.ApplicationControl("http://tizen.org/appcontrol/operation/view",null,null,null,[data]);
      tizen.application.launchAppControl(control,id,function(){complete(true);},function(){complete(false);});
    }catch(e){complete(false);}
  }
  function offerChoice(){
    finish("");
    playbackChoice(item);
  }
  send(8085,"TizenBrew",function(){
    send(8095,"Standalone",function(){
      start("xvvl3S1TT1.TizenTubeStandalone","Standalone",function(){
        start("xvvl3S1bvH.TizenBrewStandalone","TizenBrew",offerChoice);
      });
    });
  });
}
function playbackChoice(item){
  if(document.getElementById("playbackChoice"))return;
  var box=document.createElement("aside"),idx=0;
  box.id="playbackChoice";box.className="overlay";box.style.display="flex";
  box.setAttribute("role","dialog");box.setAttribute("aria-label","TizenTube unavailable");
  box.innerHTML='<div class="dialog"><div class="kicker">PLAYBACK</div><h1>TizenTube didn’t respond</h1>'+
    '<p>Open TizenTube once, either on its own or through TizenBrew, then try again.</p>'+
    '<div class="video focus"><strong>Retry TizenTube</strong></div>'+
    '<div class="video"><strong>Use YouTube once</strong><span>May show ads</span></div>'+
    '<div class="hint"><b>Back</b> Cancel</div></div>';
  document.querySelector("main").appendChild(box);
  var buttons=box.querySelectorAll(".video");
  function close(){
    document.removeEventListener("keydown",key,true);
    box.remove();
  }
  function choose(i){
    close();
    if(!i)return play(item);
    busy=true;message("Opening YouTube…");
    xhr("http://127.0.0.1:8080/ws/apps/YouTube","POST","v="+item.id,4000,function(ok){
      busy=false;
      if(ok)return message("Sent to YouTube");
      location.href="https://www.youtube.com/tv#/watch?v="+item.id;
    });
  }
  function key(e){
    var k=e.keyCode;
    if([13,37,38,39,40,8,27,461,10009,403,404,405,406].indexOf(k)<0)return;
    e.stopImmediatePropagation();e.preventDefault();
    if(k===8 || k===27 || k===461 || k===10009)return close();
    if(k===13 && !e.repeat)return choose(idx);
    if(k>=37 && k<=40){
      buttons[idx].classList.remove("focus");idx=k<=38?0:1;
      buttons[idx].classList.add("focus");
    }
  }
  document.addEventListener("keydown",key,true);
  box.onclick=function(e){
    e.stopPropagation();
    var target=e.target.closest(".video");
    if(target)choose(target===buttons[1]?1:0);
    else if(e.target===box || e.target.closest(".hint"))close();
  };
}
var paths={
  shield:"M12 2L3 6v6q1 6 9 10 8-4 9-10V6Z",
  star:"M12 2l3 6.5 7 1-5 5 1.2 7-6.2-3.4-6.2 3.4 1.2-7-5-5 7-1Z",
  text:"M3 5h18M3 12h18M3 19h11",
  picture:"M2 4h20v16H2ZM3 18l6-7 5 5 3-3 5 5M16 8h1",
  refresh:"M21 4v6h-6M21 10A9 9 0 1 0 20 16",
  play:"M7 4v16l13-8Z"
};
function icon(k){
  return '<svg width="28" height="28" viewBox="0 0 24 24" stroke="currentColor" stroke-width="2" stroke-linejoin="round" fill="'+(k==="play"?"currentColor":"none")+'"><path d="'+paths[k]+'"/></svg>';
}
// Paint local artwork immediately. Check each visible club at most once per launch.
// A failed or invalid remote image never replaces the local one.
var liveChecks=Object.create(null), liveQueue=[], activeChecks=0;
function checkArtwork(id){
  if(liveChecks[id])return;
  liveChecks[id]={};
  liveQueue.push(id);
  if(liveQueue.length===1)setTimeout(pumpArtwork,0);
}
function pumpArtwork(){
  while(activeChecks<4 && liveQueue.length)loadArtwork(liveQueue.shift());
}
function loadArtwork(id){
  activeChecks++;
  var state=liveChecks[id], probe=state.probe=new Image();
  var url=LIVE_URLS[id] || "https://resources.premierleague.com/premierleague/badges/"+id+".png";
  var timeout=setTimeout(function(){finish(false);},10000);
  function finish(ok){
    if(!state.probe)return;
    clearTimeout(timeout);
    probe.onload=probe.onerror=null;
    delete state.probe;
    activeChecks--;
    if(ok){
      state.url=url;
      var imgs=document.querySelectorAll('img[data-crest="'+id+'"]');
      for(var i=0;i<imgs.length;i++)imgs[i].src=url;
    }
    pumpArtwork();
  }
  probe.onload=function(){finish(probe.naturalWidth>=48 && probe.naturalHeight>=48);};
  probe.onerror=function(){finish(false);};
  probe.src=url;
}
function localCrest(id){return "badges/"+id+".png";}
function crest(n){
  var code=BADGES[n]?BADGES[n][0]:n.split(" ").map(function(w){return w[0];}).join("").slice(0,3);
  var id=CRESTS[n],image="";
  if(id){
    checkArtwork(id);
    image='<img data-crest="'+id+'" src="'+(liveChecks[id].url || localCrest(id))+'">';
  }
  var backing=n==="Liverpool"?" liver":n==="Blackpool"?" tangerine":"";
  return '<div class="crest'+backing+'"><span>'+esc(code.toUpperCase())+'</span>'+image+'</div>';
}
document.addEventListener("error",function(e){
  var img=e.target;
  if(img.tagName!=="IMG")return;
  var id=img.getAttribute("data-crest");
  if(id && img.getAttribute("src")!==localCrest(id)){
    delete liveChecks[id].url;
    img.src=localCrest(id);
    return;
  }
  if(id && img.previousSibling)img.previousSibling.style.display="";
  img.remove();
},true);
document.addEventListener("load",function(e){
  var img=e.target;
  if(img.tagName==="IMG" && img.parentNode && img.parentNode.classList.contains("crest")) img.previousSibling.style.display="none";
},true);
function teamStyle(n){
  var colours=BADGES[n] || ["","#453981","#bfb2ff"];
  return "background-color:"+colours[1]+";--trim:"+colours[2];
}
// Feeds give upload timestamps, not fixture IDs. Keep uncertain matches separate.
function groupFixtures(items){
  var groups=[], buckets=Object.create(null);
  items.forEach(function(it){
    var names=teams(it,true), key=null, match;
    if(names.length===2){
      var competition=it.title.toLowerCase().match(/fa cup|carabao cup|efl cup|champions league|europa league|conference league|friendly|league cup/);
      key=JSON.stringify([it.section,names.slice().sort(),competition?competition[0]:"league"]);
    }
    var score=it.title.match(/\b(\d{1,2})\s*[-–—:]\s*(\d{1,2})\b/);
    var result=score && +score[1]<16 && +score[2]<16 ? score.slice(1).sort().join("-") : null;
    if(key){
      var list=buckets[key] || (buckets[key]=[]);
      match=list.find(function(g){
        return g.published-it.published<=96*3600000 && (!result || !g.result || result===g.result);
      });
    }
    if(!match){
      match=Object.assign({},it,{videos:[],channels:[],result:result});
      groups.push(match);
      if(key)buckets[key].push(match);
    }
    if(!match.result)match.result=result;
    match.videos.push(it);
    if(match.channels.indexOf(it.club)<0)match.channels.push(it.club);
  });
  return groups;
}
function includesVideo(group,id){return group.videos.some(function(v){return v.id===id;});}
function chooseNeeded(group){
  var job=jobs[section];
  return group && (group.videos.length>1 || job.count<job.total);
}
var videoIdx=0, videoId=null;
function edition(v){
  if(v.section==="women")return matchWomen(v.kind,v.title,true)?"Extended":"Highlights";
  return isExtended(v.title)?"Extended":"Highlights";
}
function showChannels(group){
  var names=teams(group);
  var heading=names.length===2?names.join(" v "):group.club+" highlights";
  videoIdx=Math.max(0,group.videos.findIndex(function(v){return v.id===videoId;}));
  videoId=group.videos[videoIdx].id;
  var start=Math.floor(videoIdx/5)*5, end=Math.min(group.videos.length,start+5);
  var rows=group.videos.slice(start,end).map(function(v,i){
    var source=publisher(v);
    var mark=clubList().some(function(c){return c[0]===source;})?crest(source):'<div class="crest">'+icon("play")+'</div>';
    var same=group.videos.filter(function(other){return other.club===v.club && edition(other)===edition(v);});
    var suffix=same.length>1?" · "+(same.indexOf(v)+1):"";
    return button("video",start+i,mark+'<strong>'+esc(v.club)+'</strong><span>'+edition(v)+suffix+'</span><small>'+ago(v.published)+'</small>'+icon("play"));
  }).join("");
  replace("picker",'<div class="dialog"><div class="kicker">CHOOSE A CHANNEL</div><h1>'+esc(heading)+'</h1>'+rows+
    '<div class="hint"><b>OK</b> Play &nbsp; &nbsp; <b>Back</b> Cancel'+
    (group.videos.length>5?" &nbsp; · &nbsp; "+(start+1)+"–"+end+" of "+group.videos.length:"")+
    (jobs[section].count<jobs[section].total?" &nbsp; · &nbsp; Checking more channels…":"")+'</div></div>');
}

function card(it,i){
  var pair=teams(it),a=pair[0]||it.club,b=pair[1];
  var title=hideTitleSpoilers?(b?a+" v "+b:a+" highlights"):it.title;
  var art='<div class="side left" style="'+teamStyle(a)+'"></div>'+
    '<div class="side right" style="'+teamStyle(b)+'"></div>'+
    crest(a)+(b?'<div class="versus">VS</div>'+crest(b):"");
  if(!hideThumbSpoilers)art+='<img class="thumb" src="'+esc(it.thumb)+'">';
  var fav=homeClub();
  return '<div class="card" data-zone="grid" data-i="'+i+'"><div class="art">'+art+'<div class="play">'+icon("play")+'</div></div>'+
    '<div class="info"><div class="title">'+esc(title)+'</div><div class="meta"><span>'+
    (fav && involves(it,fav)?'<b>★ </b>':"")+(it.channels.length>1?'<b>'+it.channels.length+' channels</b>':esc(it.club))+'</span>'+ago(it.published)+'</div></div></div>';
}
function button(z,i,label,active){
  return '<div class="'+z+(active?" active":"")+'" data-zone="'+z+'" data-i="'+i+'">'+label+'</div>';
}
function replace(id,html){
  var node=el(id);
  if(node.lastMarkup!==html){node.innerHTML=html;node.lastMarkup=html;}
}
function drawFocus(){
  el("guide").innerHTML="<b>OK</b><span>"+(zone==="grid"?(chooseNeeded(shown[focusIdx])?"Channels":"Play"):"Select")+"</span><b>Back</b><span>Exit</span>"+
    ["Club","League","Length","Refresh"].map(function(n,i){return '<i style="background:'+["#ff565e","#58da83","#ffd64a","#509dff"][i]+'"></i><span>'+n+'</span>';}).join("");

  var old=document.querySelector("[data-zone].focus");
  if(old)old.classList.remove("focus");
  var idx={video:videoIdx,choice:pickerIdx,grid:focusIdx,tool:tool,tab:tab}[zone];
  var next=document.querySelector('[data-zone="'+zone+'"][data-i="'+idx+'"]');
  if(next)next.classList.add("focus");
  status();
}
function render(){
  shown=visibleItems();
  if(pinned){
    var i=shown.findIndex(function(it){return includesVideo(it,pinned);});
    if(i>=0)focusIdx=i;else {pinned=null;if(zone==="video")zone="grid";}
  }
  focusIdx=Math.min(focusIdx,Math.max(0,shown.length-1));
  if(shown.length && !interacted)zone="grid";
  if(!shown.length && zone==="grid")zone="tool";
  page=Math.floor(focusIdx/8)*8;
  replace("leagues",labels.map(function(n,i){return button("tab",i,n,section===leagues[i]);}).join(""));
  var tools=["Extended","All highlights",clubFilter?clubFilter[0]:"All clubs",homeTeam||"Home team",hideTitleSpoilers?"Safe titles":"Full titles",hideThumbSpoilers?"Crests":"Thumbnails","Refresh"];
  replace("tools",tools.map(function(n,i){
    var k=[null,null,"shield","star","text","picture","refresh"][i];
    return button("tool",i,(k?icon(k):"")+"<span>"+esc(n)+"</span>",[extendedOnly,!extendedOnly,clubFilter,homeTeam,false,false,false][i]);
  }).join(""));
  replace("grid",shown.slice(page,page+8).map(function(it,i){return card(it,i+page);}).join(""));
  var j=jobs[section], loading=j.count<j.total;
  el("empty").innerHTML=shown.length?"":loading?"<strong>Finding highlights…</strong>"+sectionName():
    j.failed===j.total?"<strong>Channels unavailable</strong>Check your connection and select Refresh.":
    "<strong>No matching highlights in the last "+MAX_AGE_DAYS+" days</strong>"+(extendedOnly?"Select All highlights to include shorter videos.":clubFilter?"Select All clubs to widen your search.":"Try another league or refresh later.");
  el("picker").className=zone==="video"?"overlay":"";
  el("picker").style.display=zone==="video"?"flex":pickerOpen?"block":"none";
  if(zone==="video")showChannels(shown[focusIdx]);
  else if(pickerOpen){
    var names=[pickingHome?"No home team":"All clubs"].concat(clubList().map(function(c){return c[0];}));
    var current=pickingHome?homeTeam:clubFilter && clubFilter[0];
    replace("picker","<h1>"+(pickingHome?"Choose your home team":"Filter by club")+"</h1><p>"+sectionName()+
      (pickingHome?" · Your team’s matches appear first.":"")+" &nbsp; · &nbsp; OK to select &nbsp; · &nbsp; Back to cancel</p><div class='options'>"+
      names.map(function(n,i){return button("choice",i,(i?crest(n):"")+esc(n),i?n===current:!current);}).join("")+"</div>");
  }
  drawFocus();
}
var interacted=false, previous;
function save(k,v){try{if(v===null)localStorage.removeItem(k);else localStorage.setItem(k,v);}catch(e){}}
function pick(home){
  pickingHome=home;pickerOpen=true;previous=zone;zone="choice";
  pickerIdx=clubList().indexOf(home?homeClub():clubFilter)+1;
  render();
}
function activate(){
  var group=shown[focusIdx];
  if(zone==="video"){
    var selected=group.videos[videoIdx];
    zone="grid";pinned=selected.id;render();play(selected);return;
  }
  if(zone==="grid"){
    if(!group)return;
    pinned=group.id;
    if(!chooseNeeded(group))return play(group.videos[0]);
    videoId=pinned;zone="video";render();return;
  }
  if(zone==="tab"){selectLeague(tab);return;}
  if(zone==="choice"){
    var club=clubList()[pickerIdx-1]||null;
    if(pickingHome){homeTeam=club && club[0];save("homeTeam",homeTeam);}
    else clubFilter=club;
    pickerOpen=pickingHome=false;zone="grid";reset();
  }else if(tool<2){extendedOnly=tool===0;reset();}
  else if(tool<4)return pick(tool===3);
  else if(tool===4){hideTitleSpoilers=!hideTitleSpoilers;save("hideTitleSpoilers",hideTitleSpoilers?"1":"0");}
  else if(tool===5){hideThumbSpoilers=!hideThumbSpoilers;save("hideThumbSpoilers",hideThumbSpoilers?"1":"0");}
  else return refresh();
  render();
}
function step(i,cols,count,x,y){
  if(x)return Math.max(0,Math.min(count-1,i+x));
  if(y<0)return i<cols?i:i-cols;
  if((Math.floor(i/cols)+1)*cols>=count)return i;
  return Math.min(count-1,i+cols);
}
function move(x,y){
  var before=zone;
  if(zone==="video"){
    var videos=shown[focusIdx].videos;
    videoIdx=Math.min(videos.length-1,Math.max(0,videoIdx+x+y));
    videoId=videos[videoIdx].id;showChannels(shown[focusIdx]);drawFocus();return;
  }
  if(pickerOpen)pickerIdx=step(pickerIdx,5,clubList().length+1,x,y);
  else if(zone==="tab"){
    if(y>0)zone="tool";
    else tab=Math.max(0,Math.min(4,tab+x));
  }else if(zone==="tool"){
    if(y<0){zone="tab";tab=leagues.indexOf(section);}
    else if(y>0 && shown.length){zone="grid";pinned=shown[focusIdx].id;}
    else tool=Math.max(0,Math.min(6,tool+x));
  }else if(y<0 && focusIdx<4)zone="tool";
  else if(shown.length){
    focusIdx=step(focusIdx,4,shown.length,x,y);
    pinned=shown[focusIdx].id;
  }
  if(zone!==before || focusIdx<page || focusIdx>=page+8)render();else drawFocus();
}
document.addEventListener("keydown",function(e){
  var k=e.keyCode, back=k===10009 || k===461 || k===27 || k===8;
  if(!back && [13,37,38,39,40,403,404,405,406].indexOf(k)<0)return;
  e.preventDefault();interacted=true;
  if(k>=37 && k<=40)return move((k===39)-(k===37),(k===40)-(k===38));
  if(e.repeat)return;
  if(k===13)return activate();
  if(zone==="video"){if(back){zone="grid";render();}return;}
  if(pickerOpen){
    if(back || k===403){pickerOpen=pickingHome=false;zone=previous;render();}
    return;
  }
  if(back){try{tizen.application.getCurrentApplication().exit();}catch(err){}return;}
  if(k===403)pick(false);
  if(k===404)selectLeague((leagues.indexOf(section)+1)%5);
  if(k===405){extendedOnly=!extendedOnly;reset();render();}
  if(k===406)refresh();
});
document.addEventListener("click",function(e){
  var item=e.target.closest("[data-zone]");
  if(!item){
    if(zone==="video" && (e.target===el("picker") || e.target.closest(".hint"))){zone="grid";render();}
    return;
  }
  interacted=true;zone=item.dataset.zone;
  var idx=Number(item.dataset.i);
  if(zone==="video")videoIdx=idx;
  if(zone==="choice")pickerIdx=idx;
  if(zone==="tool")tool=idx;
  if(zone==="tab")tab=idx;
  if(zone==="grid"){focusIdx=idx;pinned=shown[idx].id;render();}
  activate();
});
function scale(){
  document.querySelector("main").style.transform="scale("+Math.min(innerWidth/1920,innerHeight/1080)+")";
}
window.addEventListener("resize",scale);scale();
["ColorF0Red","ColorF1Green","ColorF2Yellow","ColorF3Blue"].forEach(function(key){
  try{tizen.tvinputdevice.registerKey(key);}catch(e){}
});
refresh();
