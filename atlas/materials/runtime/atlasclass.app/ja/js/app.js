// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "運動学", newton: "ニュートンの運動の法則", circular: "円運動", energy: "仕事とエネルギー",
  momentum: "運動量", oscillations: "振動", rotation: "剛体の回転", fluids: "流体", electrostatics: "静電気",
  gauss: "ガウスの法則", potential: "電位", capacitors: "コンデンサー", circuits: "電気回路",
  magnetism: "磁場", induction: "電磁誘導",
  thermo: "熱力学", optics: "幾何光学", waves: "波、音、波動光学", modern: "現代物理",
  limits: "極限と連続性", derivatives: "導関数", composite: "合成関数・陰関数・逆関数",
  rates: "文脈の中の導関数", extrema: "関数の解析", integrals: "積分と累積",
  diffeq: "微分方程式", applications: "積分の応用", parametric: "媒介変数・極座標・ベクトル関数",
  series: "無限級数",
  polyrational: "多項式関数と有理関数", explog: "指数関数と対数関数",
  trigpolar: "三角関数と極座標の関数", vectors: "パラメータ、ベクトル、行列",
  rigidmotion: "図形の移動と合同", geoproof: "証明と作図", similarity: "相似、直角三角形、三角比",
  circlegeo: "円", coordgeo: "座標幾何", solidgeo: "測定、立体、モデル化",
  biochem: "生命の化学", cells: "細胞の構造と機能", energetics: "細胞のエネルギー代謝",
  signaling: "細胞間情報伝達と細胞周期", heredity: "遺伝", genes: "遺伝子の発現と調節",
  evolution: "自然選択", ecology: "生態学",
  atoms: "原子の構造と性質", bonding: "化合物の構造と性質", substances: "物質と混合物の性質",
  reactions: "化学反応", kinetics: "反応速度論", thermochem: "熱化学", equilibrium: "つり合いの位置",
  acids: "酸と塩基", electrochem: "熱力学と電気化学",
  onevar: "1変数データの探索", twovar: "2変数データの探索", collecting: "データの収集",
  probability: "確率と確率変数", sampling: "標本分布", proportions: "比率の推測",
  means: "平均の推測", chisquare: "カイ二乗検定", slopes: "傾きの推測",
  contact: "接触と征服", colonial: "植民地時代のアメリカ", revolution: "独立革命と合衆国憲法", republic: "建国初期の共和国",
  civilwar: "南北戦争と再建", gilded: "金ぴか時代", worldwars: "帝国、戦争、大恐慌", coldwar: "冷戦と公民権",
  present: "保守主義とグローバル時代",
  tapestry: "世界のタペストリー", networks: "交易のネットワーク", landempires: "陸の帝国", transoceanic: "海を越えたつながり",
  revolutions: "革命", imperialism: "工業化の結果", globalconflict: "世界規模の紛争",
  decolonization: "冷戦と脱植民地化", globalization: "グローバル化",
  scarcity: "経済の基本概念", indicators: "経済指標と景気循環", adas: "国民所得と物価の決定",
  money: "金融部門", stabilization: "安定化政策の長期的な帰結", trade: "開放経済：国際貿易と国際金融",
  choice: "経済の基本概念", markets: "需要と供給", production: "生産、費用、完全競争",
  imperfect: "不完全競争", factors: "要素市場", failure: "市場の失敗と政府の役割",
  foundations: "アメリカ民主主義の基盤", branches: "政府の各部門の相互作用", liberties: "市民的自由と公民権",
  ideologies: "アメリカの政治イデオロギーと信条", participation: "政治参加",
  objects: "オブジェクトとメソッドの利用", selection: "選択と反復", classes: "クラスの作成", collections: "データの集まり",
  creative: "創造的な開発", data: "データ", algorithms: "アルゴリズムとプログラミング", systems: "コンピュータシステムとネットワーク",
  impact: "コンピューティングの影響",
  cyberintro: "セキュリティ入門", spaces: "空間を守る", netsec: "ネットワークを守る", devicesec: "デバイスを守る",
  appsec: "アプリケーションとデータを守る",
  ecosystems: "生きている世界：生態系", biodiversity: "生きている世界：生物多様性", populations: "個体群",
  earthsystems: "地球のシステムと資源", landwater: "土地と水の利用", energyres: "エネルギー資源と消費",
  airpollution: "大気汚染", pollution: "水域と陸域の汚染", globalchange: "地球規模の変化",
  biopsych: "行動の生物学的基盤", cognition: "認知", development: "発達と学習",
  social: "社会心理学とパーソナリティ", health: "心と身体の健康",
  notation: "音楽の基礎 I", intervals: "音楽の基礎 II", chords: "三和音と七の和音",
  voiceleading: "和声機能、終止、フレーズ", progressions: "和音進行", embellishments: "装飾音と動機",
  tonicization: "副次機能", modes: "旋法と形式",
  elements3d: "3-Dデザインの要素", principles3d: "3-Dデザインの原則", materials3d: "材料と技法",
  inquiry3d: "探究と調査", sustained3d: "Sustained Investigation", selected3d: "Selected Works と作品の提示",
  msmatter: "原子と分子", msreactions: "化学反応", msforces: "力と運動", msfields: "離れてはたらく力",
  msenergy: "エネルギー", mswaves: "波と情報",
  forces35s: "力と磁石", life35s: "生物の一生と形質", weather35s: "天気と気候", energy35s: "エネルギー",
  waves35s: "波と情報", senses35s: "からだのつくりと感覚", surface35s: "変化する地球の表面",
  matter35s: "物質とその変化", foodweb35s: "食物網と物質の循環", spheres35s: "地球の圏と水",
  sky35s: "太陽・星・重力・影",
  mult35: "かけ算とわり算", place35: "位取りと四則計算", frac35: "分数",
  measure35: "測定とデータ", shapes35: "幾何",
  maps35h: "地図と5つのテーマ", regions35h: "アメリカ合衆国の地域", nations35h: "北アメリカの先住民族",
  colonies35h: "探検と13植民地", revolution35h: "アメリカ独立革命", government35h: "憲法と私たちの政府",
  economics35h: "経済学", growth35h: "成長する国家",
  words35e: "単語の学習", stories35e: "物語を読む", poetry35e: "詩・劇・比喩表現", info35e: "説明文を読む",
  opinion35e: "意見文を書く", writing35e: "説明文と物語文を書く", grammar35e: "文法と決まり", research35e: "調べ学習と発表",
  incomepf: "収入を得る", spendingpf: "支出", savingpf: "貯蓄", investingpf: "投資", creditpf: "信用の管理", riskpf: "リスクの管理",
  space: "ベクトルと空間", spacecurves: "空間曲線", partials: "偏微分", gradient: "勾配と最適化",
  multiple: "重積分", fields: "ベクトル場と線積分", flux: "フラックス、ストークスの定理、発散",
  mscells: "細胞", msbody: "人体の器官系", lifeenergy: "生物体内の物質とエネルギー", msecosystems: "生態系",
  msheredity: "遺伝と生殖", msevolution: "進化",
  crystals: "原子と結晶", imperfections: "欠陥と拡散", mechprops: "機械的性質",
  matfailure: "強化と破壊", phasediagrams: "状態図", ceramicspolymers: "セラミックス、ポリマー、複合材料",
  relativity: "時間と長さ", spacetime: "時空", relenergy: "相対論的エネルギー", lightquanta: "粒子としての光",
  atommodels: "原子", nuclei: "原子核", particles: "素粒子と宇宙",
  prehistory: "世界の先史", mediterranean: "古代地中海世界", earlyeurope: "初期のヨーロッパと植民地アメリカ",
  latereurope: "後期のヨーロッパとアメリカ", indigenous: "先住民のアメリカ大陸", africa: "アフリカ", westasia: "西アジアと中央アジア",
  asia: "南アジア・東アジア・東南アジア", pacific: "太平洋", globalcontemporary: "世界の現代美術",
  ecvariables: "回路の変数と素子", eckirchhoff: "キルヒホッフの法則", ecanalysis: "節点解析とメッシュ解析", ectheorems: "回路の定理", ecopamps: "演算増幅器", ecfirstorder: "一次回路", ecsecondorder: "二次回路", ecphasors: "正弦波とフェーザ", ecfilters: "周波数応答",
  origins: "アフリカ系ディアスポラの起源", enslavement: "自由、奴隷化、抵抗", practicefreedom: "自由の実践", movements: "運動と論争",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "家族と地域社会", culturees: "言語と文化", artes: "芸術と創造性", sciencees: "科学と技術", lifees: "現代の生活", globales: "グローバルな文脈",
  familiesfr: "家族と地域社会", culturefr: "言語と文化", artfr: "芸術と創造性", sciencefr: "科学と技術", lifefr: "現代の生活", globalfr: "グローバルな文脈",
  familiesit: "家族と地域社会", cultureit: "言語と文化", artit: "芸術と創造性", scienceit: "科学と技術", lifeit: "現代の生活", globalit: "グローバルな文脈",
  familiesde: "家族と地域社会", culturede: "言語と文化", artde: "芸術と創造性", sciencede: "科学と技術", lifede: "現代の生活", globalde: "グローバルな文脈",
  familiesja: "家族と地域社会", cultureja: "言語と文化", artja: "芸術と創造性", scienceja: "科学と技術", lifeja: "現代の生活", globalja: "グローバルな文脈",
  familieszh: "家族と地域社会", culturezh: "言語と文化", artzh: "芸術と創造性", sciencezh: "科学と技術", lifezh: "現代の生活", globalzh: "グローバルな文脈",
  aminoacids: "アミノ酸とタンパク質", binding: "タンパク質の働き: 酸素との結合", enzymekinetics: "酵素", glycolysis: "解糖系と糖新生",
  citriccycle: "クエン酸回路", oxphos: "酸化的リン酸化",
  humansmsw: "初期の人類と農耕革命", mesomsw: "メソポタミア", egyptmsw: "古代エジプトとクシュ", israelmsw: "古代イスラエルとユダヤ教", indiamsw: "古代インド", chinamsw: "古代中国",
  greecemsw: "古代ギリシャ", romemsw: "古代ローマ", empiresmsw: "イスラーム・アフリカ・アメリカ大陸", chinamedmsw: "中世の中国とモンゴル", medievalmsw: "中世のヨーロッパと日本", renaissmsw: "ルネサンス、宗教改革、大航海時代", enlightenmsw: "科学革命と啓蒙思想",
  coloniesmsu: "13 植民地", roadmsu: "革命への道", revolutionmsu: "アメリカ独立革命", constitutionmsu: "合衆国憲法", rightsmsu: "権利章典と市民権", republicmsu: "建国初期の共和国", westmsu: "西部への拡大と改革", sectionmsu: "地域対立と奴隷制", civilwarmsu: "南北戦争", reconmsu: "再建",
  msskies: "太陽・地球・月", mssolar: "重力と太陽系", msrocks: "岩石、化石、地質年代", msplates: "プレートテクトニクスと地球の表面",
  msweather: "水、天気、気候", mshumans: "地球と人間活動",
  plot68e: "筋・対立・登場人物", theme68e: "テーマと視点", poetry68e: "詩と比喩表現",
  info68e: "説明文を読む", evalarg68e: "論証を評価する", writearg68e: "論証を書く",
  writing68e: "説明文と物語文を書く", grammar68e: "文法と文", vocab68e: "語彙",
  asymptotics: "アルゴリズムの解析", linkedlists: "リスト、スタック、キュー", hashtables: "ハッシュ表", searchtrees: "木とヒープ",
  sortalgos: "ソート", graphalgos: "グラフアルゴリズム", algodesign: "アルゴリズムの設計",
  panumber: "有理数、累乗、平方根", paratio: "比、割合、百分率", paexpr: "式、方程式、不等式",
  paline: "1次の関係と関数", pashape: "幾何", padata: "統計と確率",
  countingprob: "標本空間と場合の数", conditionalprob: "条件付き確率", discreteprob: "離散型確率変数",
  continuousprob: "連続型確率変数", jointprob: "同時分布", limitsprob: "不等式と極限定理",
  stellar: "太陽と恒星", cosmos: "ビッグバン", gravorbits: "軌道と重力", deeptime: "地球の歴史",
  platemotion: "地球の内部とプレートテクトニクス", earthcycles: "水、岩石、フィードバック", climatesystem: "気候と炭素循環", earthhumans: "地球と人間活動",
  defirst: "1階方程式", denonlinear: "非線形システム", desystems: "線形システム", delaplace: "ラプラス変換", deforced: "強制振動", desecond: "2階線形方程式", demodels: "自励方程式とモデル",
  fluidprops: "流体の性質 ", fluidstatics: "圧力と流体静力学 ", fluidforces: "面にはたらく力と浮力 ",
  fluidflow: "流れ場とベルヌーイ ", fluidcv: "検査体積 ", fluidpipes: "次元解析と管内流れ ",
  particlemotion: "質点の運動学", particleforces: "力と加速度", workenergy: "仕事とエネルギー", impulse: "力積と運動量",
  rigidkinematics: "剛体の平面運動学", rigidforces: "剛体の平面運動力学",
  elements2d: "2-D デザインの要素", principles2d: "2-D デザインの原理", color2d: "色彩", composition2d: "構図と空間", typeimage2d: "文字とイメージ", inquiry2d: "探究の継続（Sustained Investigation）", presenting2d: "選抜作品（Selected Works）と発表",
  marksdraw: 'Mark-making', linedraw: "直線", surfacedraw: "面", spacedraw: "空間", lightdraw: "光と影",
  tdsystems: "系と性質", tdpure: "純物質", tdfirstlaw: "エネルギーと熱力学第1法則", tdcontrol: "検査体積 ", tdsecondlaw: "運動の第2法則", tdentropy: "エントロピー", tdcycles: "動力サイクルと冷凍サイクル",
  compositiondraw: "構図", inquirydraw: "Sustained Investigation", selecteddraw: "Selected Works",
  character: "性格", setting: "舞台設定", structure: "筋と構造", narration: "語り", figurative: "比喩表現", litargument: "文学的論証",
  latprose: "ラテン語の散文を読む", vesuvius: "プリニウス: ヴェスヴィオ山の噴火", plinyletters: "プリニウス: 幽霊、トラヤヌス、カルプルニア", aeneidtroy: "アエネーイス: 第1巻と第2巻", aeneidfate: "アエネーイス: 第4巻から第12巻", latproject: "ラテン語の詩とコースプロジェクト",
  renaissance: "ルネサンスと大航海", reformation: "宗教改革の時代", absolutism: "絶対主義と立憲主義",
  enlightenment: "科学・哲学・政治の発展", crisis: "18世紀後半の対立・危機・反動",
  industrialization: "工業化とその影響", perspectives: "19世紀の視点と政治の発展",
  conflicts: "20世紀の世界的紛争", contemporary: "冷戦と現代のヨーロッパ",
  rhetsit: "修辞的状況", claims: "主張と根拠", reasoning: "推論と構成", style: 'Style',
  synthesis: "総合エッセイ", rhetanalysis: "修辞分析エッセイ", argument: "論証エッセイ",
  spatial: "地理的に考える", migration: "人口と移住", culture: "文化のパターン", political: "政治のパターン",
  agriculture: "農業と農村の土地利用", urban: "都市と都市の土地利用", industry: "産業と開発",
  regimes: "政治体制、レジーム、政府", institutions: "政治制度", politicalculture: "政治文化と政治参加",
  electoral: "政党制・選挙制度と市民団体", econchange: "政治・経済の変化と発展",
  ventures: "企業、競争、そして新しいアイデア", marketing: "マーケティング", borrowing: "個人の貯蓄と借入",
  accounting: "企業の財務と会計", strategy: "経営と戦略", budgeting: "個人の目標、予算、投資",
  oskernel: "オペレーティングシステムの役割", osprocess: "プロセス", osschedule: "CPUスケジューリング", osmemory: "仮想メモリ", osthreads: "並行性", osfiles: "ファイルシステム",
  logic: "論理", proofs: "証明と帰納法", relations: "集合・関数・関係", combinatorics: "場合の数", numbertheory: "整数論", graphtheory: "グラフと木",
  g6ratios: "比と速さ", g6numbers: "数の体系", g6expressions: "式と方程式", g6geometry: "面積、表面積、体積", g6stats: "統計",
  aeroflow: "飛行中の空気", airfoils: "翼型と揚力", aerodrag: "抗力と境界層", finitewings: "有限翼",
  shockwaves: "音より速く", flightperf: "飛行機の性能",
  forcevectors: "力のベクトル", particleeq: "質点のつり合い", moments: "モーメントと等価な力系", rigideq: "剛体のつり合い",
  trusses: "トラス、フレーム、機械", shearmoment: "内力とはり", dryfriction: "摩擦力", centroids: "図心と慣性モーメント",
  lightrays: "光と光線", mirrors: "鏡と反射", lenses: "屈折とレンズ", instruments: "光学機器",
  interference: "干渉", diffraction: "回折", polarization: "偏光",
  bits: "ビットと数", gates: "組合せ論理回路", sequential: "順序回路", isa: "命令セット", datapath: "単一サイクルプロセッサ", pipelining: "パイプライン処理", caches: "メモリ階層",
  bodyplan: "からだの基本設計", skinbone: "皮膚、骨、関節", muscles: "筋肉と運動", nervous: "神経系と感覚",
  endocrine: "ホルモンと生殖", cardio: "血液、心臓、血管", breathing: "呼吸とガス交換", digestion: "消化と代謝",
  urinary: "腎臓と体液のバランス",
  orgstructure: "構造と結合", orgacids: "酸と塩基", alkanes: "アルカンとシクロアルカン", stereo: "立体化学",
  substitution: "置換反応と脱離反応", additions: "アルケンとアルキン", spectroscopy: "分光法", aromatic: "共役化合物と芳香族化合物",
  carbonyls: "アルデヒドとケトン", acyl: "カルボン酸とその誘導体", enolates: "エノールとエノラート",
  device: "自分の接続を管理する", soho: "共有する接続を管理する", lan: "多数の接続を管理する", global: "世界規模の接続を管理する",
  openchannel: "開水路", waterwaves: "水面波", shiphydro: "水中の物体", hydromachines: "ポンプ、水車、サージ",
  pyvalues: "値、名前、型", pyflow: "条件分岐とループ", pyfuncs: "関数", pylists: "リスト、タプル、文字列",
  pydicts: "辞書、集合、ファイル", pyclasses: "クラスと例外", pyalgos: "探索、整列、効率",
  countk2: "場合の数", addk2: "たし算とひき算", placek2: "位取り", lengthk2: "長さをはかる", timek2: "時間とお金",
  datak2: "データとグラフ", shapesk2: "かたちと等分",
  schoolk2h: "わたしと学校", familyk2h: "むかしといまの家族", mapsk2h: "地図と地球儀", communityk2h: "わたしの地域",
  goodsk2h: "必要・欲しいもの・商品とサービス", citizenk2h: "よい市民になる",
  pushk2s: "押す力と引く力", sunk2s: "日光・あたたかさ・天気", needsk2s: "生き物に必要なもの", lightk2s: "光と音",
  partsk2s: "植物と動物のからだの部分", skyk2s: "空のパターン", matterk2s: "材料とその性質",
  habitatk2s: "生息地・種子・花粉を運ぶ生き物", landk2s: "陸と水",
  hashing: "ハッシュ関数", keys: "鍵と署名", ledger: "トランザクションとブロック", mining: "プルーフ・オブ・ワーク", stake: "プルーフ・オブ・ステークとBFT", contracts: "スマートコントラクト",
  linsystems: "線形方程式", linmatrices: "行列と線形変換", lindet: "行列式", linspaces: "ベクトル空間",
  lineigen: "固有値と固有ベクトル", linortho: "直交性と最小二乗法",
  qorigins: "量子という考え方", wavefn: "波動関数", qwells: "束縛状態", qbarriers: "散乱とトンネル効果", qformalism: "量子力学の形式",
  qhydrogen: "水素原子", qspin: "スピンと量子もつれ",
  cytoscope: "細胞を観察する", cytomembrane: "膜と膜電位", cytosorting: "タンパク質の選別", cytotraffic: "小胞輸送", cytoskeleton: "細胞骨格", cytocycle: "細胞周期、細胞死、がん",
  mendelian: "メンデル遺伝", genemapping: "連鎖と遺伝子地図", dnareplication: "DNAとその複製", geneexpression: "遺伝子からタンパク質へ", generegulation: "遺伝子発現の調節", mutationrepair: "突然変異と修復", popgenetics: "集団遺伝学と量的遺伝学", genomics: "ゲノムとバイオテクノロジー",
  a1equations: "方程式と不等式", a1linear: "1次関数", a1systems: "連立方程式と連立不等式",
  a1exponents: "指数と指数関数", a1polynomials: "多項式と因数分解", a1quadratics: "2次関数と2次方程式",
  design68a: "デザインの要素と原則", color68a: "色彩理論", space68a: "空間を描く", critique68a: "文化と時代をこえた美術",
  reading68a: "楽譜を読む", scales68a: "音階・音程・和音", texture68a: "旋律・和声・テクスチュア", form68a: "音楽のスタイルと形式",
  a2complex: "2次方程式と複素数", a2polynomials: "多項式関数", a2rational: "分数関数と無理関数",
  a2logs: "指数関数と対数関数", a2trig: "三角関数", a2sequences: "数列と級数",
  linek5a: "線と形", colork5a: "色彩", formk5a: "かたち・空間・手ざわり", lookk5a: "模様・バランス・作品を見ること",
  beatk5a: "拍とリズム", pitchk5a: "音の高さと旋律", instrk5a: "楽器とその音", songk5a: "音楽の形式",
  soundsk2e: "文字と音", phonicsk2e: "フォニックス", fluencyk2e: "よく出る単語とすらすら読むこと", storiesk2e: "物語を読む",
  infok2e: "読んで学ぶ", writingk2e: "書き込み", grammark2e: "文法と言葉",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "数、数列と金融", ibfunctions: "関数", ibtrig: "三角形と3次元", ibcomplex: "複素数",
  ibmodels: "関数によるモデル化", ibvoronoi: "ボロノイ図",
  tokknower: "知識と知る人", tokthemes: "選択テーマ", tokmethods: "数学と自然科学", tokhumanities: "歴史と芸術",
  tokexhibition: "TOK展示", tokessay: "TOKエッセイ", eequestion: "課題を選ぶ", eeresearch: "リサーチと資料",
  eewriting: "書くことと振り返り", casstrands: "創造性・活動・奉仕", casproject: "CASプロジェクトと振り返り",

  // IB sciences
  greenhouse: "温室効果", chemmaterials: "モデルから物質へ", fuels: "燃料からのエネルギー", transitionmetals: "遷移元素",
  cellorigins: "細胞とウイルスの起源", plantbio: "植物の輸送と水ポテンシャル", immunity: "病気に対する防御", reproduction: "再生",
  esssystems: "システムと持続可能性", esslenses: "法・経済・倫理", databases: "データベース", mlbasics: "機械学習", nosql: "リレーショナルデータベースを超えて", mlmodels: "機械学習のモデル",
  sehsnutrition: "栄養とエネルギー系", sehstraining: "トレーニング", sehsfatigue: "疲労と回復", sehsmovement: "運動とてこ", sehsforces: "スポーツにおける力",
  sehsinjury: "けが", sehsmotor: "運動学習", sehspsych: "スポーツ心理学",
  dtusers: "人のためのデザイン", dtprototype: "設計プロセスと試作", dtmaterials: "素材", dtsustain: "持続可能なデザイン",
  dtstructures: "構造", dtmechanisms: "機構", dtelectronics: "電子システム", dtmanufacture: "製造と生産",

  // IB languages and English
  abidentes: "恒等式", abexperes: "体験", abingenes: "人間の創意工夫", absocietyes: "社会の組織", abplanetes: "地球の共有",
  ibbes: "IB スペイン語 B：テキスト、課題、口頭試験", ibblites: "言語 B HL の文学",
  abidentfr: "恒等式", abexperfr: "体験", abingenfr: "人間の創意工夫", absocietyfr: "社会の組織", abplanetfr: "地球の共有",
  ibbfr: "IB フランス語 B：テキスト、課題、口頭試験", ibblitfr: "言語 B HL の文学",
  abidentde: "恒等式", abexperde: "体験", abingende: "人間の創意工夫", absocietyde: "社会の組織", abplanetde: "地球の共有",
  ibbde: "IB ドイツ語 B：テキスト、課題、口頭試験", ibblitde: "言語 B HL の文学",
  abidentit: "恒等式", abexperit: "体験", abingenit: "人間の創意工夫", absocietyit: "社会の組織", abplanetit: "地球の共有",
  ibbit: "IB イタリア語 B：テキスト、課題、口頭試験", ibblitit: "言語 B HL の文学",
  abidentzh: "恒等式", abexperzh: "体験", abingenzh: "人間の創意工夫", absocietyzh: "社会の組織", abplanetzh: "地球の共有",
  ibbzh: "IB 中国語 B：テキスト、課題、口頭試験", ibblitzh: "言語 B HL の文学",
  abidentja: "恒等式", abexperja: "体験", abingenja: "人間の創意工夫", absocietyja: "社会の組織", abplanetja: "地球の共有",
  ibbja: "IB 日本語 B：テキスト、課題、口頭試験", ibblitja: "言語 B HL の文学",
  ibllreaders: "読み手、書き手、テキスト", ibllcontext: "時間と空間", ibllintertext: "間テクスト性：テキストをつなぐ", ibllassess: "評価",
  iblitreaders: "読み手、書き手、テキスト", iblittime: "時間と空間", iblitintertext: "間テクスト性：テキストをつなぐ", iblitassess: "評価",
  iblatunseen: "初見の翻訳", iblatcore: "中核テキストを読む", iblatcontext: "時間、空間、文化", iblatcomp: "作文と研究ドシエ",
  grkalpha: "アルファベットと読み方", grknouns: "名詞、冠詞、形容詞", grkverbs: "動詞", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "アッティカ散文を読む", grkhomer: "ホメロスと韻文",
  lpreaders: "読み手、書き手、テキスト", lptime: "時間と空間", lptransform: "間テクスト性と変容", lpassess: "評価",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "人類学と向き合う",
  anthfield: "人類学を実践する",
  anthbody: "分類、癒やし、身体",
  anthbelonging: "所属、コミュニケーション、移動",
  anthconflict: "対立、開発、交換",
  philethics: "倫理",
  epistemology: 'Epistemology',
  polphil: 'Political philosophy',
  socialphil: 'Social philosophy',
  philreligion: 'Philosophy of religion',
  philscience: 'Philosophy of science',
  aesthetics: 'Aesthetics',
  philtexts: 'Prescribed texts',
  philissues: 'Philosophy and contemporary issues',
  wrdharmic: 'Hinduism, Buddhism and Sikhism',
  wrabrahamic: 'Judaism, Christianity and Islam',
  wrothers: 'Taoism, Jainism and the Bahá’í Faith',
  wrthemes: 'In-depth study: the five themes',
  dsinquiry: "探究、概念、文脈",
  dsdata: "データとアルゴリズム",
  dsnetworks: "コンピューター、ネットワーク、インターネット",
  dsmedia: "メディア",
  dsai: "人工知能、ロボット、自律技術",
  dschallenges: "課題と介入",
  gppower: "権力とグローバル・ポリティクスを理解する",
  gprights: "権利と正義",
  gpdevelop: "開発と持続可能性",
  gppeace: "平和と紛争",
  gpchallenges: "グローバルな政治的課題",
  psymethods: 'Research methodology',
  behavioral: "行動経済学と政府の役割",
  poverty: "格差と貧困",
  tradepolicy: "貿易、保護、統合",
  devecon: "開発の経済学",
  psyextend: 'Culture, motivation and technology',
  hrm: "人的資源管理",
  bmfinance: "財務：資金調達、比率、投資",
  histmethod: "歴史的に考える：概念と資料",
  operations: "オペレーションズ・マネジメント",
  displacement: "紛争と避難",
  transitions: "政治・経済の移行",
  climatehistory: "気候とイノベーション",
  authoritarian: "権威主義的支配",
  climate: "地球規模の気候：脆弱性とレジリエンス",
  popmovements: "民衆運動、抗議、変化",
  asiaoceania: "アジアとオセアニア",
  africame: "アフリカと中東",
  resources: "地球規模の資源消費と安全保障",
  freshwater: "淡水",
  oceans: "海洋と沿岸域",
  extreme: "極限環境",
  hazards: "地球物理的ハザード",
  leisure: "レジャー、観光、スポーツ",
  foodhealth: "食と健康",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "グローバルなリスクとレジリエンス",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "探究としてのアートメイキング", ibvaforms: "アートメイキングの形式", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "関連研究",
  ibvaproject: "アーティスト・プロジェクト", ibvaresolved: "完成作品",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "映画を読む：映像", filmsound: "映画を読む：編集と音", filmcontext: "映画を文脈の中で捉える", filmroles: "映画制作の役割", filmcollab: "共同での映画制作",
  dancebody: "踊る身体", choreography: "構図", danceanalysis: "ダンスを分析する", worlddance: "世界のダンス研究", danceinvest: "ダンス探究",

};
// the subject each chapter is under, as its address names it: /calculus/limits/ (physics: the rest)
export const SUBJECTS = {
  calculus: ['limits', 'derivatives', 'composite', 'rates', 'extrema', 'integrals', 'diffeq', 'applications', 'parametric', 'series'],
  precalculus: ['polyrational', 'explog', 'trigpolar', 'vectors'],
  biology: ['biochem', 'cells', 'energetics', 'signaling', 'heredity', 'genes', 'evolution', 'ecology', 'cellorigins', 'plantbio', 'immunity', 'reproduction'],
  chemistry: ['atoms', 'bonding', 'substances', 'reactions', 'kinetics', 'thermochem', 'equilibrium', 'acids', 'electrochem', 'chemmaterials', 'fuels', 'transitionmetals'],
  statistics: ['onevar', 'twovar', 'collecting', 'probability', 'sampling', 'proportions', 'means', 'chisquare', 'slopes'],
  history: ['contact', 'colonial', 'revolution', 'republic', 'civilwar', 'gilded', 'worldwars', 'coldwar', 'present', 'tapestry', 'networks', 'landempires', 'transoceanic', 'revolutions', 'imperialism', 'globalconflict', 'decolonization', 'globalization',
    'renaissance', 'reformation', 'absolutism', 'enlightenment', 'crisis', 'industrialization', 'perspectives', 'conflicts', 'contemporary', 'histmethod', 'displacement', 'transitions', 'climatehistory', 'authoritarian', 'popmovements', 'asiaoceania', 'africame'],
  economics: ['scarcity', 'indicators', 'adas', 'money', 'stabilization', 'trade', 'choice', 'markets', 'production', 'imperfect', 'factors', 'failure', 'behavioral', 'poverty', 'tradepolicy', 'devecon'],
  government: ['foundations', 'branches', 'liberties', 'ideologies', 'participation', 'regimes', 'institutions', 'politicalculture', 'electoral', 'econchange'],
  'computer-science': ['creative', 'data', 'algorithms', 'systems', 'impact', 'objects', 'selection', 'classes', 'collections', 'databases', 'mlbasics', 'nosql', 'mlmodels'],
  cybersecurity: ['cyberintro', 'spaces', 'netsec', 'devicesec', 'appsec'],
  environmental: ['ecosystems', 'biodiversity', 'populations', 'earthsystems', 'landwater', 'energyres', 'airpollution', 'pollution', 'globalchange', 'esssystems', 'esslenses'],
  psychology: ['biopsych', 'cognition', 'development', 'social', 'health', 'psymethods', 'psyextend'],
  anatomy: ['bodyplan', 'skinbone', 'muscles', 'nervous', 'endocrine', 'cardio', 'breathing', 'digestion', 'urinary', 'sehsnutrition', 'sehstraining', 'sehsfatigue', 'sehsmovement', 'sehsforces', 'sehsinjury', 'sehsmotor', 'sehspsych'],
  literature: ['character', 'setting', 'structure', 'narration', 'figurative', 'litargument', 'iblitreaders', 'iblittime', 'iblitintertext', 'iblitassess'],
  latin: ['latprose', 'vesuvius', 'plinyletters', 'aeneidtroy', 'aeneidfate', 'latproject', 'iblatunseen', 'iblatcore', 'iblatcontext', 'iblatcomp'],
  language: ['rhetsit', 'claims', 'reasoning', 'style', 'synthesis', 'rhetanalysis', 'argument', 'ibllreaders', 'ibllcontext', 'ibllintertext', 'ibllassess'],
  geography: ['spatial', 'migration', 'culture', 'political', 'agriculture', 'urban', 'industry', 'climate', 'resources', 'freshwater', 'oceans', 'extreme', 'hazards', 'leisure', 'foodhealth', 'globalpower', 'globalrisks'],
  business: ['ventures', 'marketing', 'borrowing', 'accounting', 'strategy', 'budgeting', 'hrm', 'bmfinance', 'operations'],
  networking: ['device', 'soho', 'lan', 'global'],
  hydrodynamics: ['openchannel', 'waterwaves', 'shiphydro', 'hydromachines'],
  os: ['oskernel', 'osprocess', 'osschedule', 'osmemory', 'osthreads', 'osfiles'],
  discrete: ['logic', 'proofs', 'relations', 'combinatorics', 'numbertheory', 'graphtheory'],
  biochemistry: ['aminoacids', 'binding', 'enzymekinetics', 'glycolysis', 'citriccycle', 'oxphos'],
  aerodynamics: ['aeroflow', 'airfoils', 'aerodrag', 'finitewings', 'shockwaves', 'flightperf'],
  blockchain: ['hashing', 'keys', 'ledger', 'mining', 'stake', 'contracts'],
  cytology: ['cytoscope', 'cytomembrane', 'cytosorting', 'cytotraffic', 'cytoskeleton', 'cytocycle'],
  genetics: ['mendelian', 'genemapping', 'dnareplication', 'geneexpression', 'generegulation', 'mutationrepair', 'popgenetics', 'genomics'],
  optics: ['lightrays', 'mirrors', 'lenses', 'instruments', 'interference', 'diffraction', 'polarization'],
  'computer-architecture': ['bits', 'gates', 'sequential', 'isa', 'datapath', 'pipelining', 'caches'],
  'art-design': ['elements2d', 'principles2d', 'color2d', 'composition2d', 'typeimage2d', 'inquiry2d', 'presenting2d', 'elements3d', 'principles3d', 'materials3d', 'inquiry3d', 'sustained3d', 'selected3d', 'marksdraw', 'linedraw', 'surfacedraw', 'spacedraw', 'lightdraw', 'compositiondraw', 'inquirydraw', 'selecteddraw', 'ibvainquiry', 'ibvaforms', 'ibvaportfolio', 'ibvaconnect', 'ibvaproject', 'ibvaresolved'],
  multivariable: ['space', 'spacecurves', 'partials', 'gradient', 'multiple', 'fields', 'flux'],
  'life-science': ['mscells', 'msbody', 'lifeenergy', 'msecosystems', 'msheredity', 'msevolution'],
  'electric-circuits': ['ecvariables', 'eckirchhoff', 'ecanalysis', 'ectheorems', 'ecopamps', 'ecfirstorder', 'ecsecondorder', 'ecphasors', 'ecfilters'],
  materials: ['crystals', 'imperfections', 'mechprops', 'matfailure', 'phasediagrams', 'ceramicspolymers'],
  'african-american': ['origins', 'enslavement', 'practicefreedom', 'movements'],
  python: ['pyvalues', 'pyflow', 'pyfuncs', 'pylists', 'pydicts', 'pyclasses', 'pyalgos'],
  'ms-physical-science': ['msmatter', 'msreactions', 'msforces', 'msfields', 'msenergy', 'mswaves'],
  'math-3-5': ['mult35', 'place35', 'frac35', 'measure35', 'shapes35'],
  'science-3-5': ['forces35s', 'life35s', 'weather35s', 'energy35s', 'waves35s', 'senses35s', 'surface35s', 'matter35s', 'foodweb35s', 'spheres35s', 'sky35s'],
  'social-3-5': ['maps35h', 'regions35h', 'nations35h', 'colonies35h', 'revolution35h', 'government35h', 'economics35h', 'growth35h'],
  'ela-3-5': ['words35e', 'stories35e', 'poetry35e', 'info35e', 'opinion35e', 'writing35e', 'grammar35e', 'research35e'],
  'personal-finance': ['incomepf', 'spendingpf', 'savingpf', 'investingpf', 'creditpf', 'riskpf'],
  earthspace: ['stellar', 'cosmos', 'gravorbits', 'deeptime', 'platemotion', 'earthcycles', 'climatesystem', 'earthhumans'],
  thermodynamics: ['tdsystems', 'tdpure', 'tdfirstlaw', 'tdcontrol', 'tdsecondlaw', 'tdentropy', 'tdcycles'],
  'modern-physics': ['relativity', 'spacetime', 'relenergy', 'lightquanta', 'atommodels', 'nuclei', 'particles'],
  fluids: ['fluidprops', 'fluidstatics', 'fluidforces', 'fluidflow', 'fluidcv', 'fluidpipes'],
  'art-history': ['prehistory', 'mediterranean', 'earlyeurope', 'latereurope', 'indigenous', 'africa', 'westasia', 'asia', 'pacific', 'globalcontemporary'],
  spanish: ['familieses', 'culturees', 'artes', 'sciencees', 'lifees', 'globales', 'medievallit', 'renaclit', 'barrocolit', 'romantlit', 'modernlit', 'vanglit', 'boomlit', 'contemplit', 'abidentes', 'abexperes', 'abingenes', 'absocietyes', 'abplanetes', 'ibbes', 'ibblites'],
  french: ['familiesfr', 'culturefr', 'artfr', 'sciencefr', 'lifefr', 'globalfr', 'abidentfr', 'abexperfr', 'abingenfr', 'absocietyfr', 'abplanetfr', 'ibbfr', 'ibblitfr'],
  italian: ['familiesit', 'cultureit', 'artit', 'scienceit', 'lifeit', 'globalit', 'abidentit', 'abexperit', 'abingenit', 'absocietyit', 'abplanetit', 'ibbit', 'ibblitit'],
  german: ['familiesde', 'culturede', 'artde', 'sciencede', 'lifede', 'globalde', 'abidentde', 'abexperde', 'abingende', 'absocietyde', 'abplanetde', 'ibbde', 'ibblitde'],
  japanese: ['familiesja', 'cultureja', 'artja', 'scienceja', 'lifeja', 'globalja', 'abidentja', 'abexperja', 'abingenja', 'absocietyja', 'abplanetja', 'ibbja', 'ibblitja'],
  chinese: ['familieszh', 'culturezh', 'artzh', 'sciencezh', 'lifezh', 'globalzh', 'abidentzh', 'abexperzh', 'abingenzh', 'absocietyzh', 'abplanetzh', 'ibbzh', 'ibblitzh'],
  'ela-k2': ['soundsk2e', 'phonicsk2e', 'fluencyk2e', 'storiesk2e', 'infok2e', 'writingk2e', 'grammark2e'],
  'math-k2': ['countk2', 'addk2', 'placek2', 'lengthk2', 'timek2', 'datak2', 'shapesk2'],
  'social-k2': ['schoolk2h', 'familyk2h', 'mapsk2h', 'communityk2h', 'goodsk2h', 'citizenk2h'],
  'science-k2': ['pushk2s', 'sunk2s', 'needsk2s', 'lightk2s', 'partsk2s', 'skyk2s', 'matterk2s', 'habitatk2s', 'landk2s'],
  grade6: ['g6ratios', 'g6numbers', 'g6expressions', 'g6geometry', 'g6stats'],
  geometry: ['rigidmotion', 'geoproof', 'similarity', 'circlegeo', 'coordgeo', 'solidgeo'],
  'ms-us-history': ['coloniesmsu', 'roadmsu', 'revolutionmsu', 'constitutionmsu', 'rightsmsu', 'republicmsu', 'westmsu', 'sectionmsu', 'civilwarmsu', 'reconmsu'],
  'ms-earth-space': ['msskies', 'mssolar', 'msrocks', 'msplates', 'msweather', 'mshumans'],
  'ela-6-8': ['plot68e', 'theme68e', 'poetry68e', 'info68e', 'evalarg68e', 'writearg68e', 'writing68e', 'grammar68e', 'vocab68e'],
  dsa: ['asymptotics', 'linkedlists', 'hashtables', 'searchtrees', 'sortalgos', 'graphalgos', 'algodesign'],
  prealgebra: ['panumber', 'paratio', 'paexpr', 'paline', 'pashape', 'padata'],
  probability: ['countingprob', 'conditionalprob', 'discreteprob', 'continuousprob', 'jointprob', 'limitsprob'],
  statics: ['forcevectors', 'particleeq', 'moments', 'rigideq', 'trusses', 'shearmoment', 'dryfriction', 'centroids'],
  quantum: ['qorigins', 'wavefn', 'qwells', 'qbarriers', 'qformalism', 'qhydrogen', 'qspin'],
  'differential-equations': ['defirst', 'demodels', 'desecond', 'deforced', 'delaplace', 'desystems', 'denonlinear'],
  dynamics: ['particlemotion', 'particleforces', 'workenergy', 'impulse', 'rigidkinematics', 'rigidforces'],
  organic: ['orgstructure', 'orgacids', 'alkanes', 'stereo', 'substitution', 'additions', 'spectroscopy', 'aromatic', 'carbonyls', 'acyl', 'enolates'],
  algebra1: ['a1equations', 'a1linear', 'a1systems', 'a1exponents', 'a1polynomials', 'a1quadratics'],
  'arts-6-8': ['design68a', 'color68a', 'space68a', 'critique68a', 'reading68a', 'scales68a', 'texture68a', 'form68a'],
  algebra2: ['a2complex', 'a2polynomials', 'a2rational', 'a2logs', 'a2trig', 'a2sequences'],
  'arts-k5': ['linek5a', 'colork5a', 'formk5a', 'lookk5a', 'beatk5a', 'pitchk5a', 'instrk5a', 'songk5a'],
  'ms-world-history': ['humansmsw', 'mesomsw', 'egyptmsw', 'israelmsw', 'indiamsw', 'chinamsw', 'greecemsw', 'romemsw', 'empiresmsw', 'chinamedmsw', 'medievalmsw', 'renaissmsw', 'enlightenmsw'],
  music: ['notation', 'intervals', 'chords', 'voiceleading', 'progressions', 'embellishments', 'tonicization', 'modes', 'ibmsocio', 'ibmlisten', 'ibmdrama', 'ibmtech', 'ibmprocess', 'ibmmaker'],
  'linear-algebra': ['linsystems', 'linmatrices', 'lindet', 'linspaces', 'lineigen', 'linortho'],
  // the IB-only courses (Nov 28): registered empty ahead of their PRs, so each PR fills in only its own line
  'math-aa': ['ibnumber', 'ibfunctions', 'ibtrig', 'ibcomplex'],
  'math-ai': ['ibmodels', 'ibvoronoi'],
  'design-technology': ['dtusers', 'dtprototype', 'dtmaterials', 'dtsustain', 'dtstructures', 'dtmechanisms', 'dtelectronics', 'dtmanufacture'],
  'lit-performance': ['lpreaders', 'lptime', 'lptransform', 'lpassess'],
  'global-politics': ['gppower', 'gprights', 'gpdevelop', 'gppeace', 'gpchallenges'],
  'digital-society': ['dsinquiry', 'dsdata', 'dsnetworks', 'dsmedia', 'dsai', 'dschallenges'],
  'philosophy': ['beinghuman', 'philethics', 'epistemology', 'polphil', 'socialphil', 'philreligion', 'philscience', 'aesthetics', 'philtexts', 'philissues'],
  'anthropology': ['anthpractice', 'anthfield', 'anthbody', 'anthbelonging', 'anthconflict'],
  'world-religions': ['wrdharmic', 'wrabrahamic', 'wrothers', 'wrthemes'],
  'greek': ['grkalpha', 'grknouns', 'grkverbs', 'grksyntax', 'grkprose', 'grkhomer'],
  'theatre': ['theatremaking', 'stagingplays', 'worldtheatre', 'devising', 'theatretheory'],
  'film': ['filmimage', 'filmsound', 'filmcontext', 'filmroles', 'filmcollab'],
  'dance': ['dancebody', 'choreography', 'danceanalysis', 'worlddance', 'danceinvest'],
  'theory-of-knowledge': ['tokknower', 'tokthemes', 'tokmethods', 'tokhumanities', 'tokexhibition', 'tokessay'],
  'extended-essay': ['eequestion', 'eeresearch', 'eewriting'],
  'cas': ['casstrands', 'casproject'],
};
const subjectOf = ch => Object.keys(SUBJECTS).find(s => SUBJECTS[s].includes(ch));
export const chapterPath = ch => `/${subjectOf(ch) ?? 'physics'}/${ch}/`;
// a chapter's number within its subject
export const chapterNo = ch => subjectOf(ch) ? SUBJECTS[subjectOf(ch)].indexOf(ch) + 1 : Object.keys(CHAPTERS).indexOf(ch) + 1;

// a friend's invite (/ja/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
const ref = new URLSearchParams(location.search).get('ref');
if (ref) try { localStorage.setItem('ref', ref); } catch {}

// the sign-in, as a cookie the server reads to send Premium chapters (middleware.js); kept current as it renews or ends
const keepCookie = s => { document.cookie = s ? `sb_at=${s.access_token}; Path=/; Max-Age=${Math.max(0, s.expires_at - Math.floor(Date.now() / 1000))}; SameSite=Lax; Secure`
  : 'sb_at=; Path=/; Max-Age=0; SameSite=Lax; Secure'; };
sb.auth.onAuthStateChange((e, s) => { keepCookie(s); if (e === 'SIGNED_OUT') { window.posthog?.reset?.(); import('./notes-store.js').then(m => m.forget()); } });   // js/track.js; an account's notes leave the browser   // js/track.js
export const session = async () => { const s = (await sb.auth.getSession()).data.session; keepCookie(s); return s; };
export const FREE_EXAMS = 1;   // AP practice exams a free account can start (public.free_exam_limit())
export { FREE_CHAPTERS } from './free.js';   // practice in these is free; the rest is Premium (public.chapter_free())

// { premium, plan, status, period_end }, or null when signed out
// (including a sign-in left over from a deleted account, which is dropped here)
export async function status() {
  const s = await session();
  if (!s) return null;
  window.posthog?.identify?.(s.user.id);   // this browser's analytics (js/track.js) belong to this account from now on
  // a new account, once: its first status() within 10 minutes of being made
  try { if (Date.now() - new Date(s.user.created_at) < 6e5 && localStorage.signed_up !== s.user.id) {
    window.posthog?.capture?.('signed_up', { provider: s.user.app_metadata?.provider }); localStorage.signed_up = s.user.id; } } catch {}
  let code = null;
  try { code = localStorage.getItem('ref'); } catch {}
  // claim_referral says no to your own code, a second code, or anyone who has bought before
  if (code) { const { error } = await sb.rpc('claim_referral', { p_code: code }); if (!error) window.atlasTrack?.('referral_claimed', {});
    try { localStorage.removeItem('ref'); } catch {} }
  // a new account: where its browser first came from (the nav's first-touch note, tools/build.mjs), sent once
  let ft = null;
  try { ft = !localStorage.ft_sent && JSON.parse(localStorage.ft || 'null'); } catch {}
  if (ft) { const { error } = await sb.rpc('record_signup_source', { p_src: ft.src || null, p_referrer: ft.ref || (ft.app ? `app:${ft.app}` : null), p_landing: ft.path || null });
    if (!error) try { localStorage.ft_sent = '1'; } catch {} }
  const { data, error } = await sb.rpc('my_status');
  if (error) throw error;
  if (data === null) await sb.auth.signOut({ scope: 'local' });
  try { localStorage.premium = data?.premium ? '1' : ''; } catch {}   // pages draw their first paint from it (skeletons)
  return data;
}

// call an edge function; its { error } becomes the thrown message
export async function fn(name, body = {}) {
  const { data, error } = await sb.functions.invoke(name, { body });
  if (!error) return data;
  const detail = await error.context?.json?.().catch(() => null);
  throw Object.assign(new Error(detail?.error || error.message), { status: error.context?.status, detail });
}

// a same-site path to come back to after signing in (never another origin)
export const safeNext = (s, dflt = '/ja/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
// where a sign-in lands: a new account's first sign-in goes straight into a free set of the subject (or chapter) it came
// from, the subjects page if none (?start=1: there each subject's card goes straight to its first free set, since a new account
// left on the plain subjects page answered 5 times in 23, one sent into a set 13 in 15: PostHog, Nov 9–15); a returning one, or one already headed to a set, back to a locked chapter's Premium card (?paywall=1), to checkout, to the teachers' pages or to joining a class or to their account, to next
export function landing(user, next) {
  const first = user && Math.abs(new Date(user.last_sign_in_at) - new Date(user.email_confirmed_at ?? user.created_at)) < 60_000;
  if (!first || /[?&](?:set|paywall)=|^\/(?:[a-z-]+\/)?(?:pricing|teachers|join|account)\//.test(next)) return next;
  const seg = next.split(/[?#]/)[0].split('/').filter(Boolean);
  const base = ['id', 'ms', 'vi', 'zh', 'zh-tw', 'ja', 'ko', 'hi', 'es', 'pt'].includes(seg[0]) ? `/${seg.shift()}` : '';
  const here = chapterPath(seg[1] ?? '') === `/${seg[0]}/${seg[1]}/` && CHAPTERS[seg[1]] ? seg[1] : null;
  const ch = here && FREE_CHAPTERS.has(here) ? here : SUBJECTS[seg[0]]?.[0] ?? ((here || seg[0] === 'physics') && 'kinematics');   // a locked chapter: its subject's first (physics: the rest, so /physics/ too)
  if (!ch) return `${base}/subjects/?start=1`;   // no subject yet: the subjects page, each card opening its first free set
  return `${base}${chapterPath(ch)}?set=${ch}-1#0`;
}
// after a sign-in at /login/: the welcome page (site/welcome/) first, for an account that hasn't said who it is
// (student, parent, teacher) — but never between someone and a checkout, a class they're joining, or a paywall
export function onboard(dest) {
  try { if (localStorage.role) return dest; } catch {}
  if (/[?&](?:paywall|paid)=|^\/(?:[a-z-]+\/)?(?:pricing|join|welcome)\//.test(dest)) return dest;
  return `/ja/welcome/?next=${encodeURIComponent(dest)}`;
}
// Google sign-in, back at /login/ then on to next. On atlasclass.app we send people to Google ourselves (returning to
// /login/ with an ID token), so Google's screen names atlasclass.app; Supabase only checks the token. The raw nonce stays
// in this tab, Google gets its SHA-256. A locked chapter's card (tools/locked.mjs) and the login page both start it here.
// ponytail: previews keep Supabase's redirect (it names the Supabase address); they'd need their /login/ added
// as a redirect URI in Google Cloud to use ours.
const GOOGLE_CLIENT_ID = '187658114568-2schp6fbojhjk10q0nd52ot305bskqof.apps.googleusercontent.com';
const sha256 = async t => [...new Uint8Array(await crypto.subtle.digest('SHA-256', new TextEncoder().encode(t)))]
  .map(b => b.toString(16).padStart(2, '0')).join('');
export async function googleSignIn(next) {
  if (location.hostname.endsWith('atlasclass.app')) {
    const nonce = crypto.randomUUID(), state = crypto.randomUUID();
    sessionStorage.setItem('google', JSON.stringify({ nonce, state, next }));
    location.assign('https://accounts.google.com/o/oauth2/v2/auth?' + new URLSearchParams({ client_id: GOOGLE_CLIENT_ID,
      redirect_uri: `${location.origin}/login/`, response_type: 'id_token',
      scope: "openid email profile", nonce: await sha256(nonce), state, prompt: 'select_account' }));
    return null;
  }
  const { error } = await sb.auth.signInWithOAuth({ provider: 'google',
    options: { redirectTo: `${location.origin}/login/?next=${encodeURIComponent(next)}` } });
  return error;
}
// an app's own browser (Instagram, TikTok, Facebook, Snapchat, LinkedIn…): Google often refuses to sign in there, and an
// emailed link opens in another browser, so only the email's code signs this tab in
export const IN_APP = /Instagram|FBAN|FBAV|FB_IAB|musical_ly|BytedanceWebview|TikTok|Snapchat|LinkedInApp|Pinterest|Line\/|; wv\)/.test(navigator.userAgent);
export const loginUrl = next => `/ja/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
