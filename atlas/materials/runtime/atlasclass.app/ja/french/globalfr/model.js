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
  { fr: "la Grande Muraille verte", en: "緑の大壁", at: [-15.0, 15.4], has: ["セネガル", "モーリタニア", "マリ", "ブルキナファソ", "ニジェール", 'Nigeria', "チャド", "スーダン", "エリトリア", "エチオピア", "ジブチ"], where: "サヘル、セネガルからジブチまで", what: "2007年にアフリカ連合が始めた、回復させた土地と木々の帯" },
  { fr: "la Louisiane côtière", en: "ルイジアナの海岸", at: [-90.6, 29.4], state: 'LA', where: "アメリカ合衆国ルイジアナ州", what: "1932年以来、約2,000平方マイルの土地を失った湿地" },
  { fr: 'Port-au-Prince', en: 'Port-au-Prince', at: [-72.3, 18.5], has: ["ハイチ"], where: "ハイチ", what: "2010年1月12日の地震に襲われた首都" },
  { fr: "la forêt du bassin du Congo", en: "コンゴ盆地の森林", at: [22.0, -1.0], has: ["コンゴ民主共和国", "コンゴ共和国", "ガボン", "カメルーン", "中央アフリカ"], where: "中央アフリカ", what: "アマゾンに次ぐ、世界で2番目に大きな熱帯雨林" },
  { fr: "la baie James", en: "ジェームズ湾", at: [-77.0, 53.8], has: ["カナダ"], where: "カナダ、ケベック州", what: "ケベックのほぼすべての電力を生む水力発電のために、せき止められた川" },
  { fr: "Noor Ouarzazate", en: "Noor Ouarzazate", at: [-6.9, 31.0], has: ["モロッコ"], where: "モロッコ", what: "世界最大級の集光型太陽熱発電所の1つ" },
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
  { name: "1回目", listen: "大意: 誰が、どこで、何が問題か", notes: ["Keur Samba", "Ferlo", "pluies plus courtes"] },
  { name: "2回目", listen: "細部、数字、話し手の態度", notes: ["5 ans", 'acacias', "40 familles", "ton : lucide mais déterminé"] },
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
  { claim: "plus d’une heure en bus", row: "前: 63〜72分" },
  { claim: "Aminata arrive à l’heure", row: "後: 約半分の時間" },
  { claim: "les Hauts-de-Brune se plaignent", row: "Les Hauts-de-Brune: 70 → 67" },
];
export const linkU = u => LINKS.map((_, i) => smooth(0.06 + 0.24 * i, 0.24 + 0.24 * i, u) * (1 - smooth(0.9, 0.98, u)));

// ---------- 1.B.5 a word from its context ----------
export const CONTEXT = { words: ["Après des mois de", 'sécheresse', ", le gouvernement a dû", "rationner l’eau", "dans la capitale."], target: 1, clues: [0, 3], en: 'drought' };
export const contextU = u => ({ c0: smooth(0.1, 0.25, u), c1: smooth(0.3, 0.45, u), guess: smooth(0.55, 0.7, u), back: smooth(0.9, 1, u) });

// ---------- 2.A.1 si-clauses ----------
// real: si + present → future (or a command, or the present); the condition may happen
export const REAL = { words: ['S’il', 'pleut', 'demain,', "nous annulerons", "la sortie."], cond: 1, result: 3, en: "明日雨が降ったら、遠足は中止します。" };
// hypothetical: the same sentence flipped: si + imparfait → conditionnel présent
export const HYPO = [
  { words: ["Si", "nous avons", "plus de bus,", "les gens", 'laisseront', "leur voiture."], mood: "現実: 起こるかもしれない", en: "バスが増えれば、人々は車を手放すだろう。" },
  { words: ["Si", "nous avions", "plus de bus,", "les gens", 'laisseraient', "leur voiture."], mood: "仮定: 今はそうではない", en: "バスが増えるなら、人々は車を手放すだろうに。" },
];
export const HCOND = 1, HRES = 4;
export const hypoU = u => ({ cond: smooth(0.2, 0.32, u), res: smooth(0.34, 0.46, u), back: smooth(0.86, 0.98, u) });
// the three patterns: what follows si, and what the result takes (never the future or the conditional after si)
export const SI = [
  { kind: 'real', si: 'présent', res: "futur、présent または impératif", fr: "Si tu vois des déchets sur la plage, ramasse-les." },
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
export const PAST = { fr: "Si la ville avait construit le tramway plus tôt, les Hauts-de-Brune auraient été desservis.", en: "市がもっと早く路面電車を建設していたら、オート=ド=ブリュンヌも路線に含まれていただろうに。" };

// ---------- 2.D.2 connectors: one sentence frame, five relations ----------
export const CONN = [
  { a: "Le tramway coûte cher ;", c: 'cependant,', b: "la ville en a besoin.", rel: "対比: しかし" },
  { a: "Le tramway est rapide ;", c: "par conséquent,", b: "beaucoup de gens le prennent.", rel: "結果: その結果、だから(donc)" },
  { a: "Le tramway ne pollue pas ;", c: "de plus,", b: "il est silencieux.", rel: "追加: さらに" },
  { a: "Le bus va partout ;", c: "en revanche,", b: "le tramway, non.", rel: "2つのものの対比: 一方" },
  { a: "On construira le tramway", c: "bien qu’", b: "il soit plus cher.", rel: "譲歩: 〜だけれども(+ subjonctif、いつも)" },
];

// ---------- the worked essay (written for Atlas; its sources and numbers are hypothetical) ----------
export const INSTR = "Vous rédigerez un essai argumentatif pour un cours universitaire sur le sujet suivant :";
export const PROMPT = "Les villes devraient-elles fermer leur centre historique aux voitures ?";
export const SOURCES = [
  { key: 'S1', fr: "Source 1 : audio", name: "中心部を閉鎖した都市についてのラジオ報道", kind: 'audio' },
  { key: 'S2', fr: "Source 2 : article", name: "閉鎖に反対する意見コラム", kind: 'article' },
  { key: 'S3', fr: "Source 3 : tableau", name: "都市の前と後の表", kind: 'chart' },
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
  { name: "導入", fr: `Peu de mesures divisent autant les habitants d’une ville que la fermeture du centre aux voitures. À mon avis, ${THESIS[0].toLowerCase()}${THESIS.slice(1)}` },
  { name: "主張1: 健康", fr: "D’abord, l’air s’améliore. Selon le tableau (Source 3), le dioxyde d’azote dans le centre est passé de 46 à 30 microgrammes par mètre cube, et les médecins cités dans le reportage (Source 1) se réjouissent d’un air plus propre. Autrement dit, la mesure protège la santé de ceux qui vivent et travaillent dans le centre." },
  { name: "主張2: 商業", fr: "Ensuite, le commerce ne meurt pas. La boulangère de la Source 1 craignait de faire faillite ; pourtant, il y a aujourd’hui plus de monde dans sa boutique. Les chiffres le confirment : les piétons sont passés de 1 300 à 2 200 par heure, et les commerces ouverts, de 198 à 207." },
  { name: "譲歩と反駁", fr: "Certes, comme l’affirme l’auteur de la Source 2, celui qui travaille la nuit en banlieue dépend de sa voiture, et le tableau montre que le trajet en transports en commun depuis la banlieue est passé de 33 à 40 minutes. Cependant, ce problème ne justifie pas de garder les voitures : il exige des bus de nuit et de meilleures correspondances avant la fermeture." },
  { name: "Conclusion（結論）", fr: "En conclusion, fermer le centre améliore la santé et la vie de la ville. Si les villes développaient d’abord leurs transports en commun, personne ne devrait choisir entre un centre propre et arriver à l’heure au travail." },
];
export const essayU = u => PARAS.map((_, k) => smooth(0.06 + 0.15 * k, 0.18 + 0.15 * k, u) * (1 - smooth(0.88, 0.98, u)));

// ---------- the rubric (CED pp. 109–113): rows and their maximum points ----------
export const RUBRIC = [
  { row: 'A', name: "位置", pts: 1, need: "課題に直接答える立場(条件つきでも認められる)" },
  { row: 'B', name: "資料の使い方", pts: 2, need: "3つすべての資料を理解して(2つなら1点)" },
  { row: 'C', name: "論証", pts: 2, need: "与えられた情報を繰り返すのではなく、根拠で説明された主張" },
  { row: 'D', name: "組織", pts: 2, need: "論理的な段落と、流れを高めるつなぎの表現" },
  { row: 'E', name: "言語運用", pts: 3, need: "多様な語彙と構文、理解を妨げる誤りがない" },
];
export const TOTAL = RUBRIC.reduce((a, r) => a + r.pts, 0);
export const rubricAt = u => { const n = RUBRIC.length, k = Math.min(Math.floor(u * n), n - 1); return { k, u: u * n - k }; };

// ---------- the 55 minutes: the CED's 6-minute countdown before the audio, then Atlas's suggested split ----------
export const MINUTES = 55, COUNTDOWN = 6;
export const PLAN = [
  { name: "課題文と文章資料を読む(カウントダウン)", min: COUNTDOWN, pal: 'blue' },
  { name: "2回聞いてメモを取る", min: 5, pal: 'blue' },
  { name: "計画: 立場、3つの主張、それぞれの資料", min: 8, pal: 'red' },
  { name: "書く", min: 30, pal: 'paper' },
  { name: "見直し: アクセント、一致、接続表現", min: 6, pal: 'red' },
];
export const timingAt = u => u * MINUTES;
