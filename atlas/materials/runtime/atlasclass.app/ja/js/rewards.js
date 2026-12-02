// XP, levels, streaks, stars and seals, worked out from the student's own attempts (the drawer, the nav, /practice/,
// the profile). Nothing is stored: the same attempts always give the same numbers, and retries can't farm XP, because
// only the first scored go at a question decides 10 (right first time) or 5 (right later).
// ponytail: worked out in the browser over every attempt; a my_progress() RPC (scoped in the rewards plan) moves it to
// the server once seals need earned dates or the attempts outgrow a page load.
import { sb, SUBJECTS } from './app.js';

export const RANKS = ["旅人", "斥候", "測量士", "航海士", "地図製作者", "Atlas"];
export const need = n => 50 * n * (n - 1);                                   // XP to reach level n: each level 100 more than the last
export const levelOf = xp => Math.floor((1 + Math.sqrt(1 + xp / 12.5)) / 2);
export const rankOf = n => RANKS[Math.min(5, Math.floor(n / 5))];
export const GOAL = 5;                                                        // questions a day: the daily goal, and a streak day
// portraits (site/portraits/, styled in rewards.css): which one is the student's is kept on the server (my_portrait)
export const PORTRAITS = [['philosopher', "哲学者"], ['sailor', "船乗り"], ['astronomer', "天文学者"], ['mapmaker', "地図職人"]];
export const pfp = (k, cls = '') => `<span class="pfp${cls ? ` ${cls}` : ''}" data-k="${k}" aria-hidden="true"></span>`;
export const NAMES = { physics: "物理", calculus: "微分積分", 'math-3-5': "算数 3–5年", 'science-3-5': 'Science 3–5', 'social-3-5': 'Social Studies 3–5', 'ela-3-5': 'Reading and Writing 3–5', precalculus: "プレカルキュラス", biology: "生物", chemistry: "化学", statistics: "統計",
  history: "歴史", economics: "経済学", government: "政治", 'computer-science': "コンピュータサイエンス", cybersecurity: "サイバーセキュリティ", environmental: "環境科学", psychology: "心理学", anatomy: "人体", music: "音楽理論", literature: "英文学", language: "英語（Language）", geography: "人文地理", business: "ビジネス", business: "ビジネス", networking: "ネットワーク", os: "オペレーティングシステム", blockchain: "ブロックチェーン", optics: "光学", 'art-design': "アートとデザイン", fluids: "流体力学", 'art-history': "美術史", multivariable: "多変数微積分", 'electric-circuits': "電気回路", 'african-american': "アフリカ系アメリカ人研究", spanish: "スペイン語", chinese: "漢人", japanese: "日本語", german: "ドイツ領", italian: "イタリア語", french: "フランス", latin: "ラテン語", hydrodynamics: "流体力学", python: "プログラミング入門", 'math-k2': "算数K–2", 'ela-k2': "読み書き K–2", 'social-k2': 'Social Studies K–2', 'science-k2': 'Science K–2', 'ela-6-8': 'English 6–8', discrete: "離散数学", 'ms-physical-science': "物理科学", biochemistry: "生化学", grade6: "6年生の数学", geometry: "幾何", 'ms-earth-space': "地球と宇宙", 'ms-us-history': 'US History and Civics', aerodynamics: "空気力学", 'personal-finance': "パーソナルファイナンス", dsa: "データ構造とアルゴリズム", prealgebra: 'Pre-algebra', 'linear-algebra': "線形代数", probability: "確率", earthspace: "地球と宇宙", statics: "静力学", 'life-science': "生命科学", quantum: "量子力学", genetics: "遺伝学", cytology: "細胞学", materials: "材料科学", 'computer-architecture': "コンピュータアーキテクチャ", thermodynamics: "熱力学", 'modern-physics': "現代物理学", 'differential-equations': "微分方程式", dynamics: "強弱", organic: "有機化学", algebra1: "Algebra 1", algebra2: "Algebra 2", 'arts-k5': 'Art and Music K–5', 'arts-6-8': 'Art and Music 6–8' , 'ms-world-history': "世界史",
  // the IB-only courses (Nov 28), registered ahead of their PRs
  'math-aa': "数学：解析とアプローチ", 'math-ai': "数学：応用と解釈", 'design-technology': "デザイン・テクノロジー", 'lit-performance': "文学とパフォーマンス", 'global-politics': "グローバル政治", 'digital-society': "デジタル社会", 'philosophy': "哲学", 'anthropology': "社会・文化人類学", 'world-religions': "世界の宗教", 'greek': "古典ギリシア語", 'theatre': "演劇", 'film': "フィルム", 'dance': "ダンス", 'theory-of-knowledge': "知の理論", 'extended-essay': "課題論文", 'cas': "創造性・活動・奉仕" };
const subjectOf = ch => Object.keys(SUBJECTS).find(s => SUBJECTS[s].includes(ch)) ?? 'physics';
const dayOf = t => new Date(t).toLocaleDateString('en-CA');                   // the student's own day, YYYY-MM-DD
const addDays = (d, n) => { const x = new Date(`${d}T12:00`); x.setDate(x.getDate() + n); return x.toLocaleDateString('en-CA'); };
const setOf = id => id.slice(0, id.lastIndexOf('-'));

// the sets, this student's attempts, oldest first (PostgREST hands out 1000 rows a request), and their finished practice exams
export async function load() {
  const [{ data: sets }, { data: exams }, atts] = await Promise.all([sb.from('problem_sets').select('id, chapter, chapter_no, n_problems, position'),
    sb.from('exam_attempts').select('exam_id, finished_at, result').not('finished_at', 'is', null).order('finished_at'), (async () => {
    const all = [];
    for (let from = 0; ; from += 1000) {
      const { data, error } = await sb.from('attempts').select('problem_id, correct, created_at').order('created_at').range(from, from + 999);
      if (error) throw error;
      all.push(...data); if (data.length < 1000) return all;
    }
  })()]);
  return { sets: liveSets(sets ?? []), atts, exams: exams ?? [] };
}
// what the site has launched (tools/build.mjs fills them in): the bank can hold a held subject's or chapter's sets, and a
// held course's exam, before their launch; they must not show anywhere or count toward a badge
const LIVE_CHAPTERS = new Set(["kinematics","newton","circular","energy","momentum","oscillations","rotation","fluids","electrostatics","gauss","potential","capacitors","circuits","magnetism","induction","thermo","optics","waves","modern","greenhouse","limits","derivatives","composite","rates","extrema","integrals","diffeq","applications","parametric","series","polyrational","explog","trigpolar","vectors","biochem","cells","energetics","signaling","heredity","genes","evolution","ecology","cellorigins","plantbio","immunity","reproduction","atoms","bonding","substances","reactions","kinetics","thermochem","equilibrium","acids","electrochem","chemmaterials","fuels","transitionmetals","onevar","twovar","collecting","probability","sampling","proportions","means","chisquare","slopes","contact","colonial","revolution","republic","civilwar","gilded","worldwars","coldwar","present","tapestry","networks","landempires","transoceanic","revolutions","imperialism","globalconflict","decolonization","globalization","renaissance","reformation","absolutism","enlightenment","crisis","industrialization","perspectives","conflicts","contemporary","scarcity","indicators","adas","money","stabilization","trade","choice","markets","production","imperfect","factors","failure","foundations","branches","liberties","ideologies","participation","creative","data","algorithms","systems","impact","objects","selection","classes","collections","databases","mlbasics","nosql","mlmodels","ecosystems","biodiversity","populations","earthsystems","landwater","energyres","airpollution","pollution","globalchange","esssystems","esslenses","cyberintro","spaces","netsec","devicesec","appsec","biopsych","cognition","development","social","health","notation","intervals","chords","voiceleading","progressions","embellishments","tonicization","modes","character","setting","structure","narration","figurative","litargument","iblitreaders","iblittime","iblitintertext","iblitassess","rhetsit","claims","reasoning","style","synthesis","rhetanalysis","argument","ibllreaders","ibllcontext","ibllintertext","ibllassess","spatial","migration","culture","political","agriculture","urban","industry","elements2d","principles2d","color2d","composition2d","typeimage2d","inquiry2d","presenting2d","elements3d","principles3d","materials3d","inquiry3d","sustained3d","selected3d","device","soho","lan","global","defirst","demodels","desecond","deforced","delaplace","desystems","denonlinear","prehistory","mediterranean","earlyeurope","latereurope","indigenous","africa","westasia","asia","pacific","globalcontemporary","origins","enslavement","practicefreedom","movements","familieses","culturees","artes","sciencees","lifees","globales","medievallit","renaclit","barrocolit","romantlit","modernlit","vanglit","boomlit","contemplit","abidentes","abexperes","abingenes","absocietyes","abplanetes","ibbes","ibblites","latprose","vesuvius","plinyletters","aeneidtroy","aeneidfate","latproject","iblatunseen","iblatcore","iblatcontext","iblatcomp","grkalpha","grknouns","grkverbs","grksyntax","grkprose","grkhomer","lpreaders","lptime","lptransform","lpassess","ventures","marketing","borrowing","accounting","strategy","budgeting","familiesfr","culturefr","artfr","sciencefr","lifefr","globalfr","abidentfr","abexperfr","abingenfr","absocietyfr","abplanetfr","ibbfr","ibblitfr","familiesit","cultureit","artit","scienceit","lifeit","globalit","abidentit","abexperit","abingenit","absocietyit","abplanetit","ibbit","ibblitit","familiesde","culturede","artde","sciencede","lifede","globalde","abidentde","abexperde","abingende","absocietyde","abplanetde","ibbde","ibblitde","familiesja","cultureja","artja","scienceja","lifeja","globalja","abidentja","abexperja","abingenja","absocietyja","abplanetja","ibbja","ibblitja","familieszh","culturezh","artzh","sciencezh","lifezh","globalzh","abidentzh","abexperzh","abingenzh","absocietyzh","abplanetzh","ibbzh","ibblitzh","openchannel","waterwaves","shiphydro","hydromachines","pyvalues","pyflow","pyfuncs","pylists","pydicts","pyclasses","pyalgos","oskernel","osprocess","osschedule","osmemory","osthreads","osfiles","schoolk2h","familyk2h","mapsk2h","communityk2h","goodsk2h","citizenk2h","pushk2s","sunk2s","needsk2s","lightk2s","partsk2s","skyk2s","matterk2s","habitatk2s","landk2s","logic","proofs","relations","combinatorics","numbertheory","graphtheory","aminoacids","binding","enzymekinetics","glycolysis","citriccycle","oxphos","coloniesmsu","roadmsu","revolutionmsu","constitutionmsu","rightsmsu","republicmsu","westmsu","sectionmsu","civilwarmsu","reconmsu","plot68e","theme68e","poetry68e","info68e","evalarg68e","writearg68e","writing68e","grammar68e","vocab68e","aeroflow","airfoils","aerodrag","finitewings","shockwaves","flightperf","forces35s","life35s","weather35s","energy35s","waves35s","senses35s","surface35s","matter35s","foodweb35s","spheres35s","sky35s","asymptotics","linkedlists","hashtables","searchtrees","sortalgos","graphalgos","algodesign","hashing","keys","ledger","mining","stake","contracts","linsystems","linmatrices","lindet","linspaces","lineigen","linortho","countingprob","conditionalprob","discreteprob","continuousprob","jointprob","limitsprob","space","spacecurves","partials","gradient","multiple","fields","flux","stellar","cosmos","gravorbits","deeptime","platemotion","earthcycles","climatesystem","earthhumans","forcevectors","particleeq","moments","rigideq","trusses","shearmoment","dryfriction","centroids","qorigins","wavefn","qwells","qbarriers","qformalism","qhydrogen","qspin","mendelian","genemapping","dnareplication","geneexpression","generegulation","mutationrepair","popgenetics","genomics","cytoscope","cytomembrane","cytosorting","cytotraffic","cytoskeleton","cytocycle","lightrays","mirrors","lenses","instruments","interference","diffraction","polarization","ecvariables","eckirchhoff","ecanalysis","ectheorems","ecopamps","ecfirstorder","ecsecondorder","ecphasors","ecfilters","crystals","imperfections","mechprops","matfailure","phasediagrams","ceramicspolymers","bits","gates","sequential","isa","datapath","pipelining","caches","tdsystems","tdpure","tdfirstlaw","tdcontrol","tdsecondlaw","tdentropy","tdcycles","relativity","spacetime","relenergy","lightquanta","atommodels","nuclei","particles","fluidprops","fluidstatics","fluidforces","fluidflow","fluidcv","fluidpipes","particlemotion","particleforces","workenergy","impulse","rigidkinematics","rigidforces","bodyplan","skinbone","muscles","nervous","endocrine","cardio","breathing","digestion","urinary","sehsnutrition","sehstraining","sehsfatigue","sehsmovement","sehsforces","sehsinjury","sehsmotor","sehspsych","dtusers","dtprototype","dtmaterials","dtsustain","dtstructures","dtmechanisms","dtelectronics","dtmanufacture","orgstructure","orgacids","alkanes","stereo","substitution","additions","spectroscopy","aromatic","carbonyls","acyl","enolates","design68a","color68a","space68a","critique68a","reading68a","scales68a","texture68a","form68a","words35e","stories35e","poetry35e","info35e","opinion35e","writing35e","grammar35e","research35e","linek5a","colork5a","formk5a","lookk5a","beatk5a","pitchk5a","instrk5a","songk5a","soundsk2e","phonicsk2e","fluencyk2e","storiesk2e","infok2e","writingk2e","grammark2e","maps35h","regions35h","nations35h","colonies35h","revolution35h","government35h","economics35h","growth35h","humansmsw","mesomsw","egyptmsw","israelmsw","indiamsw","chinamsw","greecemsw","romemsw","empiresmsw","chinamedmsw","medievalmsw","renaissmsw","enlightenmsw","ibnumber","ibfunctions","ibtrig","ibcomplex","ibmodels","ibvoronoi","tokknower","tokthemes","tokmethods","tokhumanities","tokexhibition","tokessay","eequestion","eeresearch","eewriting","casstrands","casproject"]), HELD_EXAMS = new Set(["drawing","comparative","math-aa-sl","math-aa-hl","math-ai-sl","math-ai-hl","ib-economics-sl","ib-economics-hl","ib-psychology-sl","ib-psychology-hl","ib-history-sl","ib-history-hl","ib-geography-sl","ib-geography-hl","ib-business-sl","ib-business-hl","global-politics-sl","global-politics-hl","digital-society-sl","digital-society-hl","philosophy-sl","philosophy-hl","anthropology-sl","anthropology-hl","world-religions-sl","ib-visual-arts-sl","ib-visual-arts-hl","ib-music-sl","ib-music-hl"]);
export const liveSets = sets => sets.filter(s => !LIVE_CHAPTERS || LIVE_CHAPTERS.has(s.chapter));
export const liveExams = exams => exams.filter(e => !HELD_EXAMS || !HELD_EXAMS.has(e.id));

export const READY = 0.75;   // a chapter's mastery at which its AP unit counts as exam-ready

// everything the pages show, from the sets, the attempts and the finished practice exams
export function compute(sets, atts, exams = []) {
  const byProblem = new Map();   // id → { first: true/false (first scored go), ok: ever right, t: when first scored }
  const days = new Map();        // day → Set of problems touched
  const hours = new Set();
  for (const a of atts) {
    const d = dayOf(a.created_at);
    (days.get(d) ?? days.set(d, new Set()).get(d)).add(a.problem_id);
    hours.add(new Date(a.created_at).getHours());
    let p = byProblem.get(a.problem_id);
    if (!p) byProblem.set(a.problem_id, p = { first: null, ok: false, t: null });
    if (a.correct == null) continue;   // a solution revealed but not yet self-marked
    if (p.first === null) { p.first = a.correct; p.t = a.created_at; }
    if (a.correct) p.ok = true;
  }
  const xp = { answers: 0, sets: 0, perfect: 0, charted: 0, goals: 0, exams: 0 };
  let firstTry = 0, scored = 0, retries = 0;
  for (const p of byProblem.values()) {
    if (p.first !== null) scored++;
    if (p.first) { xp.answers += 10; firstTry++; } else if (p.ok) { xp.answers += 5; retries++; }
  }
  // sets: answered, first-try count, stars (1 finished, 2 at 80% first try, 3 perfect)
  const per = {};
  for (const id of byProblem.keys()) { const s = per[setOf(id)] ??= { done: 0, first: 0, retry: 0 }; s.done++; const p = byProblem.get(id); if (p.first) s.first++; else if (p.ok) s.retry++; }
  const stars = {}, finishedSubjects = new Set();
  for (const s of sets) {
    const r = per[s.id]; if (!r || r.done < s.n_problems) { stars[s.id] = 0; continue; }
    stars[s.id] = r.first === s.n_problems ? 3 : r.first >= .8 * s.n_problems ? 2 : 1;
    xp.sets += 25; if (stars[s.id] === 3) xp.perfect += 25;
    finishedSubjects.add(subjectOf(s.chapter));
  }
  // chapters: charted when every set has 2 stars or more; per chapter 0 untouched, 1 started, 2 every set finished, 3 charted
  const chapters = {};
  for (const s of sets) (chapters[s.chapter] ??= []).push(s);
  const chapterState = {};
  for (const [ch, ss] of Object.entries(chapters)) {
    chapterState[ch] = ss.every(s => stars[s.id] >= 2) ? 3 : ss.every(s => stars[s.id] >= 1) ? 2 : ss.some(s => per[s.id]) ? 1 : 0;
    if (chapterState[ch] === 3) xp.charted += 100;
  }
  // mastery: per chapter, how much of its practice is answered right (1 a question right first time, ½ right later, out of
  // every question it has), averaged with its AP unit's share of points on the latest practice exam that tested it (one
  // finished with at least half its questions answered, so an abandoned exam doesn't count)
  const sat = exams.filter(e => e.result && e.result.answered >= e.result.n / 2), examIds = new Set(sat.map(e => e.exam_id));
  const examUnit = {};   // chapter → { earned, max } on the latest exam
  for (const e of sat) for (const [ch, u] of Object.entries(e.result?.units ?? {})) if (u.max) examUnit[ch] = u;
  const mastery = {};
  for (const [ch, ss] of Object.entries(chapters)) {
    const total = ss.reduce((a, s) => a + s.n_problems, 0);
    const got = ss.reduce((a, s) => a + (per[s.id] ? per[s.id].first + per[s.id].retry / 2 : 0), 0);
    const practice = total ? got / total : 0, ex = examUnit[ch];
    const m = ex ? (practice + ex.earned / ex.max) / 2 : practice;
    mastery[ch] = { m, practice, exam: ex ? ex.earned / ex.max : null, ready: m >= READY };
  }
  // a practice exam finished with at least half its questions answered (every exam is new, so each one counts)
  xp.exams = 100 * sat.length;

  // days: the goal met, the streak (today counts once it's met; until then the run through yesterday still stands)
  const goalDays = new Set([...days].filter(([, ps]) => ps.size >= GOAL).map(([d]) => d));
  xp.goals = 20 * goalDays.size;
  const today = dayOf(Date.now()), todayCount = days.get(today)?.size ?? 0;
  let streak = 0;
  for (let d = goalDays.has(today) ? today : addDays(today, -1); goalDays.has(d); d = addDays(d, -1)) streak++;
  let best = 0, run = 0, prev = null;
  for (const d of [...goalDays].sort()) { run = prev && addDays(prev, 1) === d ? run + 1 : 1; best = Math.max(best, run); prev = d; }
  // runs of first-try answers, in the order they were answered
  let roll = 0, cur = 0;
  for (const p of [...byProblem.values()].filter(p => p.first !== null).sort((a, b) => a.t < b.t ? -1 : 1)) { cur = p.first ? cur + 1 : 0; roll = Math.max(roll, cur); }
  const weekend = [...days.keys()].some(d => new Date(`${d}T12:00`).getDay() === 6 && days.has(addDays(d, 1)));
  const answered = byProblem.size, total = Object.values(xp).reduce((a, b) => a + b, 0), level = levelOf(total);

  // seals: [key, group, name, rule, glyph or number, tier 1–3, progress 0–1, hidden?]
  const subjChapters = s => Object.keys(chapters).filter(c => subjectOf(c) === s), live = Object.keys(NAMES).filter(s => subjChapters(s).length);
  const frac = (a, b) => Math.min(1, b ? a / b : 0);
  const S = [
    ['first', "主な出来事", "最初の光", "初めての正解", 'spark', 1, frac(firstTry + retries, 1)],
    ['ten', "主な出来事", "十問", "10問に解答", '10', 1, frac(answered, 10)],
    ['century', "主な出来事", "百問", "100問に解答", '100', 2, frac(answered, 100)],
    ['five-hundred', "主な出来事", "五百問", "500問に解答", '500', 2, frac(answered, 500)],
    ['thousand', "主な出来事", "千問", "1,000問に解答", '1k', 3, frac(answered, 1000)],
    ['streak-3', "習慣", "三日坊主を卒業", `3日連続（1日${GOAL}問）`, 'flame', 1, frac(best, 3)],
    ['streak-7', "習慣", "一週間", "7日連続", 'flame', 2, frac(best, 7)],
    ['streak-30', "習慣", "一か月", "30日連続", 'flame', 3, frac(best, 30)],
    ['weekend', "習慣", "週末", "土曜日と翌日の日曜日に演習する", 'cal', 1, +weekend],
    ['early', "習慣", "早起き", "午前7時前に演習する", 'sun', 1, +[5, 6].some(h => hours.has(h)), true],
    ['night', "習慣", "夜型", "午後11時以降に演習する", 'moon', 1, +[23, 0, 1, 2, 3].some(h => hours.has(h)), true],
    ['clean', "正確さ", "ノーミス", "パーフェクトなセット：全問1回目で正解", 'check', 1, +Object.values(stars).includes(3)],
    ['roll-10', "正確さ", "絶好調", "1回目で10問連続正解", 'roll', 2, frac(roll, 10)],
    ['roll-25', "正確さ", "名手", "1回目で25問連続正解", 'target', 3, frac(roll, 25)],
    ['second-wind', "正確さ", "セカンドウィンド", "再挑戦で10回正解", 'wind', 1, frac(retries, 10)],
    ['charted', "習熟", "踏破", "章を踏破する：全セットで星2つ以上", 'compass', 2, Math.max(0, ...Object.values(chapters).map(ss => frac(ss.filter(s => stars[s.id] >= 2).length, ss.length)))],
    ['polymath', "習熟", "博学者", "3科目でセットを完了する", 'globe', 2, frac(finishedSubjects.size, 3)],
    ['exam-day', "習熟", "試験当日", "模擬試験を最後まで受ける", 'cal', 1, frac(examIds.size, 1)],
    ['five', "習熟", "5", "模擬試験で予想スコア 5 を獲得", '5', 3, +exams.some(e => e.result?.predicted === (e.result?.top ?? 5) && !e.result?.pending)],
    ['ready', "習熟", "試験準備完了", "科目のすべての単元が試験準備完了", 'target', 3, Math.max(0, ...live.map(s => frac(subjChapters(s).filter(c => mastery[c]?.ready).length, subjChapters(s).length)))],
    ...live.map(s => [`atlas-${s}`, "習熟", `${NAMES[s]} atlas`, `${NAMES[s]}の全章を踏破`, 'hex', 3,
      frac(subjChapters(s).filter(c => chapterState[c] === 3).length, subjChapters(s).length)]),
  ].map(([key, group, name, rule, glyph, tier, p, hidden]) => ({ key, group, name, rule, glyph, tier, p, hidden: !!hidden, earned: p >= 1 }));

  return { xp: total, parts: xp, level, rank: rankOf(level), into: total - need(level), span: need(level + 1) - need(level),
    answered, scored, firstTry, retries, streak, best, today: todayCount, goalMet: todayCount >= GOAL,
    stars, per, chapterState, mastery, days, seals: S };
}

// what one more answer changed: XP by kind, a level crossed, seals newly earned
export function diff(a, b) {
  const LABEL = { answers: 'XP', sets: "XP · セット完了", perfect: "XP · パーフェクトなセット", charted: "XP · 章を踏破", goals: "XP · 毎日の目標", exams: "XP · 模擬試験" };
  const gains = Object.keys(a.parts).filter(k => b.parts[k] > a.parts[k]).map(k => ({ xp: b.parts[k] - a.parts[k], label: LABEL[k] }));
  const had = new Set(a.seals.filter(s => s.earned).map(s => s.key));
  return { gains, levelUp: b.level > a.level ? b.level : 0, seals: b.seals.filter(s => s.earned && !had.has(s.key)) };
}

// ---------- drawing ----------
const G = {
  spark: "M12 3v5M12 16v5M3 12h5M16 12h5M7 7l2 2M15 15l2 2M17 7l-2 2M9 15l-2 2",
  flame: "M12 3c1 4 5 5.5 5 10a5 5 0 0 1-10 0c0-2.6 1.6-3.8 2-6 1 1.2 2 2 3 2.2C12.6 7 11.4 5 12 3z",
  check: "M5 12.5l4.5 4.5L19 7",
  roll: "M3 17l6-6 4 4 8-8M15 7h6v6",
  target: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 7.5a4.5 4.5 0 1 0 0 9a4.5 4.5 0 1 0 0-9M12 11.5v1",
  wind: "M4 12a8 8 0 1 0 2.5-5.8M4 4v4.5h4.5",
  compass: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M12 6.5l2.6 5.5L12 17.5 9.4 12z",
  hex: "M12 3l8 4.5v9L12 21l-8-4.5v-9zM12 3v18M4 7.5l16 9M20 7.5l-16 9",
  globe: "M12 3a9 9 0 1 0 0 18a9 9 0 1 0 0-18M3 12h18M12 3c3.5 3.5 3.5 14.5 0 18M12 3c-3.5 3.5-3.5 14.5 0 18",
  sun: "M12 8a4 4 0 1 0 0 8a4 4 0 1 0 0-8M12 2v2M12 20v2M2 12h2M20 12h2M5 5l1.4 1.4M17.6 17.6L19 19M19 5l-1.4 1.4M6.4 17.6L5 19",
  moon: "M19 14.5A8 8 0 1 1 9.5 5a6.2 6.2 0 0 0 9.5 9.5z",
  cal: "M4 6h16v14H4zM4 10h16M8 3v4M16 3v4M14 15h3",
  q: "M9 9a3 3 0 1 1 4 2.8c-.7.3-1 .9-1 1.7V15M12 18v.5",
};
// a seal: its ring says the tier (single, double, scalloped); its middle a glyph or a number
export function seal({ glyph, tier = 1, earned = true }, cls = '') {
  let s = '';
  if (tier === 3) {
    let d = ''; for (let k = 0; k < 48; k++) { const a = k / 48 * 2 * Math.PI, r = k % 2 ? 44 : 40.5; d += `${k ? 'L' : 'M'}${(50 + r * Math.cos(a)).toFixed(1)} ${(50 + r * Math.sin(a)).toFixed(1)}`; }
    s = `<path class="o" d="${d}Z"/><circle class="i" cx="50" cy="50" r="34"/>`;
  } else s = `<circle class="o" cx="50" cy="50" r="44"/>${tier === 2 ? '<circle class="i" cx="50" cy="50" r="38"/>' : ''}<circle class="i" cx="50" cy="50" r="${tier === 2 ? 33 : 36}" stroke-dasharray="1 3"/>`;
  s += G[glyph] ? `<path class="g" transform="translate(32 32) scale(1.5)" d="${G[glyph]}"/>`
    : `<text class="t" x="50" y="51" font-size="${glyph.length > 3 ? 18 : glyph.length > 2 ? 26 : 36}">${glyph}</text>`;
  return `<svg class="seal${earned ? '' : ' locked'} ${cls}" viewBox="0 0 100 100" aria-hidden="true">${s}</svg>`;
}
export const STAR = on => `<svg viewBox="0 0 24 24" class="${on ? 'on' : 'off'}" aria-hidden="true"><path d="M12 3l2.7 5.6 6.1.9-4.4 4.3 1 6.1L12 17l-5.4 2.9 1-6.1L3.2 9.5l6.1-.9z"/></svg>`;
export const stars = n => `<span class="rw-stars" role="img" aria-label="${n} of 3 stars">${STAR(n > 0) + STAR(n > 1) + STAR(n > 2)}</span>`;
export const FLAME = `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${G.flame}"/></svg>`;

// ---------- the moments: seal toasts, and the level-up card over everything ----------
const still = () => matchMedia("(prefers-reduced-motion: reduce)").matches;
let toasts = null, waiting = [];
export function toastSeal(s) {
  if (document.querySelector('.rw-up')) { waiting.push(s); return; }   // after the level-up card
  toasts ??= document.body.appendChild(Object.assign(document.createElement('div'), { className: 'rw-toasts', role: 'status' }));
  const t = Object.assign(document.createElement('a'), { className: 'rw-toast', href: '/ja/account/#seals' });
  t.innerHTML = `${seal(s)}<span><span class="rw-k">シール獲得</span><b>${s.name}</b><span class="rw-r">${s.rule}</span></span>`;
  toasts.append(t);
  setTimeout(() => { t.classList.add('out'); setTimeout(() => t.remove(), still() ? 0 : 400); }, 5200);
}
export function levelUp(n) {
  const rank = n % 5 === 0 && n <= 25 ? rankOf(n) : null, next = Math.min(25, (Math.floor(n / 5) + 1) * 5), root = document.documentElement;
  const d = Object.assign(document.createElement('dialog'), { className: 'rw-up' });
  d.innerHTML = `<div class="rw-up-in"><span class="rw-k">レベルアップ</span>
    <div class="rw-sw"><span class="rw-rays"></span><span class="rw-shock"><i></i><i></i><i></i></span>${seal({ glyph: String(n), tier: rank ? 3 : 2 })}<canvas class="rw-sparks" width="420" height="420"></canvas></div>
    <h2>レベル ${n}${rank ? ` · ${rank}` : ''}</h2>
    <p>${rank ? `ランクアップ。` : ''}${n < 25 ? `レベル${next}で${rankOf(next)}。` : "最高ランクです。科目を追加するたびに、上限が上がります。"}</p>
    <form method="dialog"><button class="rw-btn" autofocus>続ける</button></form></div>`;
  document.body.append(d);
  // Keep going and a click outside fade it out; Esc closes at once
  const out = () => { if (d.classList.contains('out')) return; d.classList.add('out'); setTimeout(() => d.close(), still() ? 0 : 300); };
  d.querySelector('form').addEventListener('submit', e => { e.preventDefault(); out(); });
  d.addEventListener('click', e => { if (e.target === d) out(); });
  d.addEventListener('close', () => {
    root.classList.replace('rw-lvl', 'rw-back'); setTimeout(() => root.classList.remove('rw-back'), 700);
    d.remove(); const w = waiting; waiting = []; w.forEach(toastSeal);
  });
  root.classList.add('rw-lvl'); d.showModal();
  if (!still()) setTimeout(() => d.isConnected && sparks(d.querySelector('.rw-sparks')), 980);
}
// brass sparks off the seal as it lands
function sparks(cv) {
  const g = cv.getContext('2d'), col = getComputedStyle(cv).getPropertyValue('--brass').trim() || '#a8761a', W = cv.width;
  const P = Array.from({ length: 56 }, () => { const a = Math.random() * Math.PI * 2, s = 2.5 + Math.random() * 6.5;
    return { x: W / 2 + Math.cos(a) * 60, y: W / 2 + Math.sin(a) * 60, vx: Math.cos(a) * s, vy: Math.sin(a) * s - 1.2, r: 1 + Math.random() * 2.2, life: 40 + Math.random() * 45, t: 0 }; });
  const step = () => {
    g.clearRect(0, 0, W, W); let alive = 0;
    for (const p of P) {
      if (p.t > p.life) continue; alive++; p.t++; p.x += p.vx; p.y += p.vy; p.vx *= .965; p.vy = p.vy * .965 + .16;
      g.globalAlpha = 1 - p.t / p.life; g.fillStyle = g.strokeStyle = col; g.beginPath(); g.arc(p.x, p.y, p.r, 0, 7); g.fill();
      g.globalAlpha *= .35; g.lineWidth = p.r; g.beginPath(); g.moveTo(p.x, p.y); g.lineTo(p.x - p.vx * 2.2, p.y - p.vy * 2.2); g.stroke();
    }
    if (alive) requestAnimationFrame(step); else g.clearRect(0, 0, W, W);
  };
  step();
}
// after an answer: the card for a level crossed, a toast per seal
// (a level-up waits a moment while the nav's ring fills and flares, when the ring is in view: js/chip.js)
export function celebrate({ levelUp: n, seals }) {
  if (!n) { seals.forEach(toastSeal); return; }
  waiting.push(...seals);   // after the level-up card
  const ring = document.querySelector('#nav-auth.lvl .ring');
  ring?.offsetParent ? setTimeout(() => levelUp(n), still() ? 0 : 1100) : levelUp(n);
}
