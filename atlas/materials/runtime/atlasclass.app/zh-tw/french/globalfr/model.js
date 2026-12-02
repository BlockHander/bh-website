// Global contexts (CED Unit 6, effective Fall 2026): everything the pages quote and the figure draws. The CED's skills,
// learning objectives and Argumentative Essay scoring (pp. 91, 105–113) are its own; the reports, articles, charts and
// the worked essay are written for Atlas and hypothetical, and the pages say so. Real places on the map were checked:
// the Great Green Wall was launched by the African Union in 2007 across the Sahel, from Senegal to Djibouti (its 11 first
// countries: Burkina Faso, Chad, Djibouti, Eritrea, Ethiopia, Mali, Mauritania, Niger, Nigeria, Senegal, Sudan); Louisiana
// has lost about 2,000 square miles of coastal land since 1932 (USGS, 1932–2016); Haiti's earthquake of 12 January 2010
// (magnitude 7.0) struck near Port-au-Prince; the Congo Basin holds the world's second-largest tropical rainforest,
// after the Amazon; Hydro-Québec makes almost all its electricity from water (the La Grande rivers of the James Bay
// region among the largest sources); Noor Ouarzazate, in Morocco, is one of the largest concentrated solar plants in the
// world (Noor I from 2016). Trams came back to French cities from 1985 (Nantes); Casablanca's opened in 2012.
// source: https://pubs.usgs.gov/publication/sim3381 (2,006 sq mi, 1932–2016) · https://en.wikipedia.org/wiki/Ouarzazate_Solar_Power_Station
// (Noor I, Feb 2016) · https://fr.wikipedia.org/wiki/Tramway_de_Nantes (7 Jan 1985) · https://www.railway-technology.com/projects/casablanca-tramway/ (Dec 2012)
// Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { map: 24, report: 16, tram: 16, link: 16, context: 16, real: 16, hypo: 16, past: 18, conn: 20, sources: 15, claims: 16, essay: 18, rubric: 15, timing: 16 };
export const STILL = { map: 2, report: 12, tram: 12, link: 12, context: 12, real: 10, hypo: 11, past: 7, conn: 14, sources: 11, claims: 12, essay: 13, rubric: 12, timing: 13 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const turn = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };
export const LANG = 'fr-FR';

// ---------- the opener: six places where global questions meet French-speaking communities ([lon, lat]) ----------
// has: the countries lit with it (geo.js names); state: a US state's tiles instead
export const PLACES = [
  { fr: "la Grande Muraille verte", en: "綠色長城（Great Green Wall）", at: [-15.0, 15.4], has: ["塞內加爾", "茅利塔尼亞", "馬利", "布吉納法索", "尼日", 'Nigeria', "查德", "蘇丹", "厄利垂亞", "衣索比亞", "吉布地"], where: "薩赫爾，從塞內加爾到吉布地", what: "一條由恢復的土地和樹木組成的帶狀地帶，由非洲聯盟於 2007 年發起" },
  { fr: "la Louisiane côtière", en: "路易斯安那海岸", at: [-90.6, 29.4], state: 'LA', where: "美國路易斯安那州", what: "自 1932 年以來已流失約 2,000 平方英里土地的濕地" },
  { fr: 'Port-au-Prince', en: 'Port-au-Prince', at: [-72.3, 18.5], has: ["海地"], where: "海地", what: "首都，在 2010 年 1 月 12 日遭地震襲擊" },
  { fr: "la forêt du bassin du Congo", en: "剛果盆地森林", at: [22.0, -1.0], has: ["剛果民主共和國", "剛果", "加彭", "喀麥隆", "中非共和國"], where: "中非", what: "世界上第二大的熱帶雨林，僅次於亞馬遜" },
  { fr: "la baie James", en: "詹姆斯灣", at: [-77.0, 53.8], has: ["加拿大"], where: "加拿大魁北克", what: "為水力發電而攔截的河流，供應魁北克幾乎所有的電力" },
  { fr: "Noor Ouarzazate", en: "Noor Ouarzazate", at: [-6.9, 31.0], has: ["摩洛哥"], where: "摩洛哥", what: "世界上最大的聚光型太陽能電廠之一" },
];
export const mapAt = u => { const n = PLACES.length, k = Math.min(Math.floor(u * n), n - 1), v = u * n - k; return { k, on: smooth(0, 0.15, v) * (1 - smooth(0.9, 1, v)) }; };

// ---------- 1.B.3 an audio report, heard twice (written for Atlas, Senegalese voices; the village is hypothetical) ----------
export const REPORT = [
  ['A', "Dans le Ferlo, au nord du Sénégal, le village de Keur Samba vit au rythme de la saison des pluies, de plus en plus courte."],
  ['A', "Il y a cinq ans, les habitants ont rejoint le projet de la Grande Muraille verte et ont planté des acacias autour d’un jardin commun."],
  ['B', "Au début, beaucoup de jeunes plants sont morts. Mais on a appris à les arroser le soir et à les protéger des chèvres."],
  ['A', "Aujourd’hui, le jardin nourrit une quarantaine de familles, et les femmes du village vendent des légumes au marché."],
  ['B', "On ne fera pas tomber la pluie. Mais on peut décider de rester ici et de faire pousser quelque chose."],
];
export const REPORT_LANG = 'fr-SN';
// the two plays: the first for the gist, the second for details and attitude
export const PASSES = [
  { name: "第一次播放", listen: "大意：誰、在哪裡、什麼問題", notes: ["Keur Samba", "Ferlo", "pluies plus courtes"] },
  { name: "第二次播放", listen: "細節、數字、說話者的態度", notes: ["5 ans", 'acacias', "40 familles", "ton : lucide mais déterminé"] },
];
export const reportU = u => ({ a: smooth(0.04, 0.44, u), b: smooth(0.5, 0.9, u), back: smooth(0.94, 1, u) });

// ---------- 1.C.1 article and chart: a tram line (written for Atlas; the city and numbers are hypothetical) ----------
export const ARTICLE = {
  title: "Le tramway qui a rapproché les quartiers",
  lines: [
    "Pendant des années, les quartiers du nord de Port-Clair étaient à plus d’une heure du centre en bus.",
    "Il y a trois ans, la ville a ouvert une ligne de tramway de douze stations qui relie ces quartiers à la gare.",
    "Pour Aminata Diallo, aide-soignante à l’hôpital du centre, tout a changé : « Maintenant, j’arrive à l’heure, et je rentre à temps pour dîner avec mes enfants. »",
    "Les commerçants installés près des stations disent qu’ils vendent davantage, parce que des clients d’autres quartiers passent enfin devant leur vitrine.",
    "Mais tout le monde n’est pas content : les habitants des Hauts-de-Brune, que la ligne ne dessert pas, se plaignent que l’argent ait été dépensé pour une seule partie de la ville.",
  ],
};
export const STATIONS = 12;   // the article’s douze stations
// minutes to the center, before and after (hypothetical); `tram`: whether the quartier has a station
export const COMMUTE = [
  { q: "Les Tilleuls", before: 66, after: 30, tram: true },
  { q: "La Fontaine", before: 72, after: 28, tram: true },
  { q: "Bel-Air", before: 63, after: 33, tram: true },
  { q: "Les Hauts-de-Brune", before: 70, after: 67, tram: false },
];
export const tramU = u => ({ before: smooth(0.04, 0.24, u), after: smooth(0.36, 0.6, u), back: smooth(0.9, 1, u) });

// ---------- 1.C.2 connecting the two: each article claim tied to the chart row that bears it out ----------
export const LINKS = [
  { claim: "plus d’une heure en bus", row: "之前：63–72 分鐘" },
  { claim: "Aminata arrive à l’heure", row: "之後：大約一半的時間" },
  { claim: "les Hauts-de-Brune se plaignent", row: "Les Hauts-de-Brune: 70 → 67" },
];
export const linkU = u => LINKS.map((_, i) => smooth(0.06 + 0.24 * i, 0.24 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from its context ----------
export const CONTEXT = { words: ["Après des mois de", 'sécheresse', ", le gouvernement a dû", "rationner l’eau", "dans la capitale."], target: 1, clues: [0, 3], en: 'drought' };
export const contextU = u => ({ c0: smooth(0.1, 0.25, u), c1: smooth(0.3, 0.45, u), guess: smooth(0.55, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.1 si-clauses ----------
// real: si + present → future (or a command, or the present); the condition may happen
export const REAL = { words: ['S’il', 'pleut', 'demain,', "nous annulerons", "la sortie."], cond: 1, result: 3, en: "如果明天下雨，我們就取消這次出遊。" };
// hypothetical: the same sentence flipped: si + imparfait → conditionnel présent
export const HYPO = [
  { words: ["Si", "nous avons", "plus de bus,", "les gens", 'laisseront', "leur voiture."], mood: "真實：可能發生", en: "如果我們增加公車班次，人們就會放棄開車。" },
  { words: ["Si", "nous avions", "plus de bus,", "les gens", 'laisseraient', "leur voiture."], mood: "假設：現在並非如此", en: "要是我們有更多公車，人們就會放棄開車了。" },
];
export const HCOND = 1, HRES = 4;
export const hypoU = u => ({ cond: smooth(0.2, 0.32, u), res: smooth(0.34, 0.46, u), back: smooth(0.86, 0.98, u) });
// the three patterns: what follows si, and what the result takes (never the future or the conditional after si)
export const SI = [
  { kind: 'real', si: 'présent', res: "futur、présent 或 impératif", fr: "Si tu vois des déchets sur la plage, ramasse-les." },
  { kind: 'hypothetical (now)', si: 'imparfait', res: "conditionnel présent", fr: "Si j’étais maire, je planterais des arbres partout." },
  { kind: 'unreal (past)', si: 'plus-que-parfait', res: "conditionnel passé", fr: "Si on avait construit le métro, il y aurait eu moins de bouchons." },
];

// ---------- 2.A.1 si + plus-que-parfait → conditionnel passé: avoir or être in the conditional + the past participle ----------
export const PERSONS = ["je (j’)", 'tu', "il, elle, on", 'nous', 'vous', "ils, elles"];
export const AVOIR = ['aurais', 'aurais', 'aurait', 'aurions', 'auriez', 'auraient'];
export const ETRE = ['serais', 'serais', 'serait', 'serions', 'seriez', 'seraient'];
// faire takes avoir; partir takes être, so its participle agrees with the subject (shown masculine, plural from nous on)
export const VERBS = [
  { inf: 'faire', aux: AVOIR, pp: () => 'fait' },
  { inf: 'partir', aux: ETRE, pp: r => r < 3 ? 'parti' : 'partis' },
];
export const condPast = (v, r) => `${v.aux[r]} ${v.pp(r)}`;
export const PAST = { fr: "Si la ville avait construit le tramway plus tôt, les Hauts-de-Brune auraient été desservis.", en: "如果這座城市早點興建電車，Hauts-de-Brune 就會有電車服務了。" };

// ---------- 2.D.2 connectors: one sentence frame, five relations ----------
export const CONN = [
  { a: "Le tramway coûte cher ;", c: 'cependant,', b: "la ville en a besoin.", rel: "對比：然而" },
  { a: "Le tramway est rapide ;", c: "par conséquent,", b: "beaucoup de gens le prennent.", rel: "結果：因此、所以（donc）" },
  { a: "Le tramway ne pollue pas ;", c: "de plus,", b: "il est silencieux.", rel: "補充：此外" },
  { a: "Le bus va partout ;", c: "en revanche,", b: "le tramway, non.", rel: "兩件事之間的對比：另一方面" },
  { a: "On construira le tramway", c: "bien qu’", b: "il soit plus cher.", rel: "讓步：雖然（+ subjonctif，一律如此）" },
];

// ---------- the worked essay (written for Atlas; its sources and numbers are hypothetical) ----------
export const INSTR = "Vous rédigerez un essai argumentatif pour un cours universitaire sur le sujet suivant :";
export const PROMPT = "Les villes devraient-elles fermer leur centre historique aux voitures ?";
export const SOURCES = [
  { key: 'S1', fr: "Source 1 : audio", name: "一則關於一座封閉市中心的城市的廣播報導", kind: 'audio' },
  { key: 'S2', fr: "Source 2 : article", name: "一篇反對封閉的意見專欄", kind: 'article' },
  { key: 'S3', fr: "Source 3 : tableau", name: "一張這座城市前後對照的表", kind: 'chart' },
];
export const ESSAY_AUDIO = [
  ['A', "Il y a deux ans, la ville de Valmont a fermé son centre historique aux voitures particulières."],
  ['B', "J’ai une boulangerie sur la place. Au début, j’ai cru que j’allais faire faillite ; aujourd’hui, il y a plus de monde, parce que les gens se promènent tranquillement."],
  ['A', "Les médecins de la ville se réjouissent d’un air plus propre. Mais certaines personnes âgées se plaignent : le bus les dépose loin de chez elles."],
];
export const ESSAY_ARTICLE = "Fermer le centre, c’est joli sur une carte postale. Mais celui qui habite en banlieue et travaille la nuit n’a ni métro ni bus à quatre heures du matin. Pour cette infirmière, pour ce boulanger, la voiture n’est pas un caprice : c’est le seul moyen d’arriver au travail. Avant d’interdire, les villes devraient offrir une vraie solution de rechange.";
export const CHART = [
  ["Dioxyde d’azote dans le centre (µg/m³, moyenne annuelle)", 46, 30],
  ["Piétons par heure dans la Grand-Rue", 1300, 2200],
  ["Commerces ouverts dans le centre", 198, 207],
  ["Trajet moyen depuis la banlieue en transports en commun (min)", 33, 40],
];
// claims and the sources that support each
export const CLAIMS = [
  { fr: "L’air s’améliore, et la santé aussi.", srcs: ['S1', 'S3'] },
  { fr: "Le commerce ne meurt pas : il gagne des clients.", srcs: ['S1', 'S3'] },
  { fr: "Mais sans transports en commun, la banlieue est perdante.", srcs: ['S2', 'S3'] },
];
export const THESIS = "Les villes devraient fermer leur centre aux voitures, à condition d’améliorer d’abord les transports en commun pour ceux qui habitent loin.";
export const PARAS = [
  { name: "引言", fr: `Peu de mesures divisent autant les habitants d’une ville que la fermeture du centre aux voitures. À mon avis, ${THESIS[0].toLowerCase()}${THESIS.slice(1)}` },
  { name: "主張 1：健康", fr: "D’abord, l’air s’améliore. Selon le tableau (Source 3), le dioxyde d’azote dans le centre est passé de 46 à 30 microgrammes par mètre cube, et les médecins cités dans le reportage (Source 1) se réjouissent d’un air plus propre. Autrement dit, la mesure protège la santé de ceux qui vivent et travaillent dans le centre." },
  { name: "主張 2：商業", fr: "Ensuite, le commerce ne meurt pas. La boulangère de la Source 1 craignait de faire faillite ; pourtant, il y a aujourd’hui plus de monde dans sa boutique. Les chiffres le confirment : les piétons sont passés de 1 300 à 2 200 par heure, et les commerces ouverts, de 198 à 207." },
  { name: "讓步與反駁", fr: "Certes, comme l’affirme l’auteur de la Source 2, celui qui travaille la nuit en banlieue dépend de sa voiture, et le tableau montre que le trajet en transports en commun depuis la banlieue est passé de 33 à 40 minutes. Cependant, ce problème ne justifie pas de garder les voitures : il exige des bus de nuit et de meilleures correspondances avant la fermeture." },
  { name: "結論", fr: "En conclusion, fermer le centre améliore la santé et la vie de la ville. Si les villes développaient d’abord leurs transports en commun, personne ne devrait choisir entre un centre propre et arriver à l’heure au travail." },
];
export const essayU = u => PARAS.map((_, k) => smooth(0.06 + 0.15 * k, 0.18 + 0.15 * k, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- the rubric (CED pp. 109–113): rows and their maximum points ----------
export const RUBRIC = [
  { row: 'A', name: "位置", pts: 1, need: "直接回應題目的立場（有保留的立場也算）" },
  { row: 'B', name: "來源運用", pts: 2, need: "三個來源都用到且理解正確（兩個來源得 1 分）" },
  { row: 'C', name: "論證", pts: 2, need: "用證據說明主張，而不是重複所提供的資訊" },
  { row: 'D', name: "組織", pts: 2, need: "有邏輯的段落和使行文流暢的銜接手法" },
  { row: 'E', name: "語言掌控", pts: 3, need: "多樣的詞彙和結構，沒有妨礙理解的錯誤" },
];
export const TOTAL = RUBRIC.reduce((a, r) => a + r.pts, 0);
export const rubricAt = u => { const n = RUBRIC.length, k = Math.min(Math.floor(u * n), n - 1); return { k, u: u * n - k }; };

// ---------- the 55 minutes: the CED's 6-minute countdown before the audio, then Atlas's suggested split ----------
export const MINUTES = 55, COUNTDOWN = 6;
export const PLAN = [
  { name: "讀題目和書面來源（倒數計時）", min: COUNTDOWN, pal: 'blue' },
  { name: "聽兩次，並做筆記", min: 5, pal: 'blue' },
  { name: "規劃：立場、三個主張、各自的來源", min: 8, pal: 'red' },
  { name: "寫下", min: 30, pal: 'paper' },
  { name: "修改：重音符號、一致、連接詞", min: 6, pal: 'red' },
];
export const timingAt = u => u * MINUTES;
