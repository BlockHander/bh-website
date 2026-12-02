// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "運動學", newton: "牛頓運動定律", circular: "圓周運動", energy: "功與能量",
  momentum: "動量", oscillations: "振動", rotation: "轉動", fluids: "流體", electrostatics: "靜電學",
  gauss: "高斯定律", potential: "電位", capacitors: "電容器", circuits: "電路",
  magnetism: "磁場", induction: "電磁感應",
  thermo: "熱力學", optics: "幾何光學", waves: "波、聲與物理光學", modern: "近代物理",
  limits: "極限與連續", derivatives: "導數", composite: "合成函數、隱函數與反函數",
  rates: "導數的應用情境", extrema: "函數分析", integrals: "積分與累積",
  diffeq: "微分方程", applications: "積分的應用", parametric: "參數式、極座標與向量函數",
  series: "無窮級數",
  polyrational: "多項式函數與有理函數", explog: "指數函數與對數函數",
  trigpolar: "三角函數與極坐標函數", vectors: "參數、向量與矩陣",
  rigidmotion: "變換與全等", geoproof: "證明與作圖", similarity: "相似、直角三角形與三角函數",
  circlegeo: "圓", coordgeo: "座標幾何", solidgeo: "測量、立體與建模",
  biochem: "生命的化學", cells: "細胞結構與功能", energetics: "細胞能量學",
  signaling: "細胞通訊與細胞週期", heredity: "遺傳", genes: "基因表現與調控",
  evolution: "天擇", ecology: "生態學",
  atoms: "原子結構與性質", bonding: "化合物的結構與性質", substances: "物質與混合物的性質",
  reactions: "化學反應", kinetics: "反應動力學", thermochem: "熱化學", equilibrium: "平衡",
  acids: "酸與鹼", electrochem: "熱力學與電化學",
  onevar: "探索單變量資料", twovar: "探索雙變量資料", collecting: "蒐集資料",
  probability: "機率與隨機變數", sampling: "抽樣分布", proportions: "比例的推論",
  means: "平均數的推論", chisquare: "卡方檢定", slopes: "斜率的推論",
  contact: "接觸與征服", colonial: "殖民地時期的美洲", revolution: "革命與憲法", republic: "早期共和國",
  civilwar: "南北戰爭與重建", gilded: "鍍金時代", worldwars: "帝國、戰爭與大蕭條", coldwar: "冷戰與民權",
  present: "保守主義與全球時代",
  tapestry: "全球織錦", networks: "交流網絡", landempires: "陸上帝國", transoceanic: "跨洋交流",
  revolutions: "革命", imperialism: "工業化的影響", globalconflict: "全球衝突",
  decolonization: "冷戰與去殖民化", globalization: "全球化",
  scarcity: "基本經濟概念", indicators: "經濟指標與景氣循環", adas: "國民所得與物價決定",
  money: "金融部門", stabilization: "穩定政策的長期影響", trade: "開放經濟:國際貿易與金融",
  choice: "基本經濟概念", markets: "供給與需求", production: "生產、成本與完全競爭",
  imperfect: "不完全競爭", factors: "要素市場", failure: "市場失靈與政府的角色",
  foundations: "美國民主的基礎", branches: "政府各部門之間的互動", liberties: "公民自由與公民權利",
  ideologies: "美國的政治意識形態與信念", participation: "政治參與",
  objects: "使用物件與方法", selection: "選擇與迭代", classes: "建立類別", collections: "資料集合",
  creative: "創意開發", data: "資料", algorithms: "演算法與程式設計", systems: "電腦系統與網路",
  impact: "運算的影響",
  cyberintro: "資訊安全入門", spaces: "保護空間", netsec: "保護網路", devicesec: "保護裝置",
  appsec: "保護應用程式與資料",
  ecosystems: "生物世界:生態系", biodiversity: "生物世界:生物多樣性", populations: "族群",
  earthsystems: "地球系統與資源", landwater: "土地與水資源利用", energyres: "能源資源與消耗",
  airpollution: "大氣污染", pollution: "水域與陸地污染", globalchange: "全球變遷",
  biopsych: "行為的生物基礎", cognition: "認知", development: "發展與學習",
  social: "社會心理學與人格", health: "心理與身體健康",
  notation: "音樂基礎 I", intervals: "音樂基礎 II", chords: "三和弦與七和弦",
  voiceleading: "和弦功能、終止式與樂句", progressions: "和弦進行", embellishments: "裝飾音與動機",
  tonicization: "副功能", modes: "調式與曲式",
  elements3d: "3-D 設計的元素", principles3d: "3-D 設計的原則", materials3d: "材料與製作過程",
  inquiry3d: "探究與研究", sustained3d: "The Sustained Investigation", selected3d: "Selected Works 與作品呈現",
  msmatter: "原子與分子", msreactions: "化學反應", msforces: "力與運動", msfields: "超距作用力",
  msenergy: "能量", mswaves: "波與資訊",
  forces35s: "力與磁鐵", life35s: "生命週期與性狀", weather35s: "天氣與氣候", energy35s: "能量",
  waves35s: "波與資訊", senses35s: "身體結構與感官", surface35s: "地球不斷變化的表面",
  matter35s: "物質及其變化", foodweb35s: "食物網與物質循環", spheres35s: "地球圈層與水",
  sky35s: "太陽、恆星、引力與影子",
  mult35: "乘法與除法", place35: "位值與四則運算", frac35: "分數",
  measure35: "測量與資料", shapes35: "幾何",
  maps35h: "地圖與五大主題", regions35h: "美國的各個地區", nations35h: "北美原住民族",
  colonies35h: "探險與十三個殖民地", revolution35h: "美國革命", government35h: "憲法與我們的政府",
  economics35h: "經濟學", growth35h: "不斷成長的國家",
  words35e: "字詞學習", stories35e: "閱讀故事", poetry35e: "詩、戲劇與修辭語言", info35e: "閱讀說明性文章",
  opinion35e: "論點寫作", writing35e: "說明文與敘事寫作", grammar35e: "文法與寫作慣例", research35e: "研究與報告",
  incomepf: "賺取收入", spendingpf: "支出", savingpf: "儲蓄", investingpf: "投資", creditpf: "管理信用", riskpf: "管理風險",
  space: "向量與空間", spacecurves: "空間曲線", partials: "偏導數", gradient: "梯度與最佳化",
  multiple: "多重積分", fields: "向量場與線積分", flux: "通量、斯托克斯定理與散度",
  mscells: "細胞", msbody: "人體系統", lifeenergy: "生物體內的物質與能量", msecosystems: "生態系",
  msheredity: "遺傳與生殖", msevolution: "演化",
  crystals: "原子與晶體", imperfections: "缺陷與擴散", mechprops: "力學性質",
  matfailure: "強化與失效", phasediagrams: "相圖", ceramicspolymers: "陶瓷、高分子與複合材料",
  relativity: "時間與長度", spacetime: "時空", relenergy: "相對論能量", lightquanta: "光的粒子性",
  atommodels: "原子", nuclei: "原子核", particles: "粒子與宇宙",
  prehistory: "全球史前時期", mediterranean: "古代地中海", earlyeurope: "早期歐洲與美洲殖民地",
  latereurope: "後期歐洲與美洲", indigenous: "美洲原住民", africa: "非洲", westasia: "西亞與中亞",
  asia: "南亞、東亞與東南亞", pacific: "太平洋", globalcontemporary: "全球當代",
  ecvariables: "電路變數與元件", eckirchhoff: "克希荷夫定律", ecanalysis: "節點分析與網目分析", ectheorems: "電路定理", ecopamps: "運算放大器", ecfirstorder: "一階電路", ecsecondorder: "二階電路", ecphasors: "正弦波與相量", ecfilters: "頻率響應",
  origins: "非洲離散族群的起源", enslavement: "自由、奴役與抵抗", practicefreedom: "自由的實踐", movements: "運動與辯論",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "家庭與社區", culturees: "語言與文化", artes: "藝術與創意", sciencees: "科學與科技", lifees: "當代生活", globales: "全球脈絡",
  familiesfr: "家庭與社區", culturefr: "語言與文化", artfr: "藝術與創意", sciencefr: "科學與科技", lifefr: "當代生活", globalfr: "全球脈絡",
  familiesit: "家庭與社區", cultureit: "語言與文化", artit: "藝術與創意", scienceit: "科學與科技", lifeit: "當代生活", globalit: "全球脈絡",
  familiesde: "家庭與社區", culturede: "語言與文化", artde: "藝術與創意", sciencede: "科學與科技", lifede: "當代生活", globalde: "全球脈絡",
  familiesja: "家庭與社區", cultureja: "語言與文化", artja: "藝術與創意", scienceja: "科學與科技", lifeja: "當代生活", globalja: "全球脈絡",
  familieszh: "家庭與社區", culturezh: "語言與文化", artzh: "藝術與創意", sciencezh: "科學與科技", lifezh: "當代生活", globalzh: "全球脈絡",
  aminoacids: "胺基酸與蛋白質", binding: "蛋白質的功能：結合氧氣", enzymekinetics: "酵素", glycolysis: "糖解作用與糖異生",
  citriccycle: "檸檬酸循環", oxphos: "氧化磷酸化",
  humansmsw: "早期人類與農業革命", mesomsw: "美索不達米亞", egyptmsw: "古埃及與庫什", israelmsw: "古以色列與猶太教", indiamsw: "古印度", chinamsw: "古代中國",
  greecemsw: "古希臘", romemsw: "古羅馬", empiresmsw: "伊斯蘭教、非洲與美洲", chinamedmsw: "中世紀的中國與蒙古人", medievalmsw: "中世紀的歐洲與日本", renaissmsw: "文藝復興、宗教改革與探險", enlightenmsw: "科學革命與啟蒙運動",
  coloniesmsu: "十三個殖民地", roadmsu: "通往革命之路", revolutionmsu: "美國革命", constitutionmsu: "憲法", rightsmsu: "權利法案與公民身份", republicmsu: "早期共和國", westmsu: "西進擴張與改革", sectionmsu: "地區對立與奴隸制", civilwarmsu: "南北戰爭", reconmsu: "重建",
  msskies: "太陽、地球與月球", mssolar: "引力與太陽系", msrocks: "岩石、化石與地質年代", msplates: "板塊構造與地球表面",
  msweather: "水、天氣與氣候", mshumans: "地球與人類活動",
  plot68e: "情節、衝突與角色", theme68e: "主題與敘事觀點", poetry68e: "詩與修辭語言",
  info68e: "閱讀說明性文章", evalarg68e: "評估論證", writearg68e: "寫作論證",
  writing68e: "說明文與敘事寫作", grammar68e: "文法與句子", vocab68e: "詞彙",
  asymptotics: "演算法分析", linkedlists: "串列、堆疊與佇列", hashtables: "雜湊表", searchtrees: "樹與堆積",
  sortalgos: "排序", graphalgos: "圖演算法", algodesign: "演算法設計",
  panumber: "有理數、冪與根", paratio: "比、比率與百分數", paexpr: "表達式、方程式與不等式",
  paline: "線性關係與函數", pashape: "幾何", padata: "統計與機率",
  countingprob: "樣本空間與計數", conditionalprob: "條件機率", discreteprob: "離散型隨機變數",
  continuousprob: "連續型隨機變數", jointprob: "聯合分布", limitsprob: "不等式與極限定理",
  stellar: "太陽與恆星", cosmos: "大霹靂", gravorbits: "軌道與重力", deeptime: "地球的歷史",
  platemotion: "地球內部與板塊構造", earthcycles: "水、岩石與回饋", climatesystem: "氣候與碳循環", earthhumans: "地球與人類活動",
  defirst: "一階方程式", denonlinear: "非線性系統", desystems: "線性系統", delaplace: "拉普拉斯轉換", deforced: "受迫振盪", desecond: "二階線性方程式", demodels: "自治方程式與模型",
  fluidprops: "流體性質", fluidstatics: "壓力與流體靜力學", fluidforces: "作用於表面的力與浮力",
  fluidflow: "流場與白努利方程式", fluidcv: "控制體積", fluidpipes: "因次分析與管流",
  particlemotion: "質點運動學", particleforces: "力與加速度", workenergy: "功與能量", impulse: "衝量與動量",
  rigidkinematics: "剛體平面運動學", rigidforces: "剛體平面動力學",
  elements2d: "2-D 設計的元素", principles2d: "2-D 設計的原則", color2d: "色彩", composition2d: "構圖與空間", typeimage2d: "文字與圖像", inquiry2d: "Sustained Investigation（持續探究）", presenting2d: "Selected Works（精選作品）與呈現",
  marksdraw: 'Mark-making', linedraw: "直線", surfacedraw: "表面", spacedraw: "空間", lightdraw: "光與影",
  tdsystems: "系統與性質", tdpure: "純物質", tdfirstlaw: "能量與熱力學第一定律", tdcontrol: "控制體積", tdsecondlaw: "第二定律", tdentropy: "熵", tdcycles: "動力循環與制冷循環",
  compositiondraw: "構圖", inquirydraw: "Sustained investigation", selecteddraw: "Selected works",
  character: "性格", setting: "場景設定", structure: "情節與結構", narration: "敘事", figurative: "比喻性語言", litargument: "文學論證",
  latprose: "閱讀拉丁語散文", vesuvius: "普林尼：維蘇威火山噴發", plinyletters: "普林尼：鬼魂、圖拉真與卡爾普尼婭", aeneidtroy: "《埃涅阿斯紀》：第 1 卷和第 2 卷", aeneidfate: "《埃涅阿斯紀》：第 4 卷至第 12 卷", latproject: "拉丁語詩歌與課程項目",
  renaissance: "文藝復興與地理大發現", reformation: "宗教改革時代", absolutism: "絕對主義與立憲主義",
  enlightenment: "科學、哲學與政治的發展", crisis: "18 世紀末的衝突、危機與反應",
  industrialization: "工業化及其影響", perspectives: "19 世紀的觀點與政治發展",
  conflicts: "20 世紀的全球衝突", contemporary: "冷戰與當代歐洲",
  rhetsit: "修辭情境", claims: "論點與證據", reasoning: "推理與組織", style: 'Style',
  synthesis: "綜合論述文", rhetanalysis: "修辭分析論述文", argument: "論證論述文",
  spatial: "以地理的方式思考", migration: "人口與遷移", culture: "文化模式", political: "政治模式",
  agriculture: "農業與鄉村土地利用", urban: "城市與都市土地利用", industry: "工業與發展",
  regimes: "政治體系、政體與政府", institutions: "政治制度", politicalculture: "政治文化與參與",
  electoral: "政黨與選舉制度及公民組織", econchange: "政治與經濟的變遷與發展",
  ventures: "企業、競爭與新點子", marketing: "行銷", borrowing: "個人儲蓄與借貸",
  accounting: "企業財務與會計", strategy: "管理與策略", budgeting: "個人目標、預算與投資",
  oskernel: "作業系統在做什麼", osprocess: "過程", osschedule: "CPU 排程", osmemory: "虛擬記憶體", osthreads: "並行", osfiles: "檔案系統",
  logic: "邏輯", proofs: "證明與數學歸納法", relations: "集合、函數與關係", combinatorics: "計數", numbertheory: "數論", graphtheory: "圖與樹",
  g6ratios: "比與比率", g6numbers: "數系", g6expressions: "運算式與方程式", g6geometry: "面積、表面積與體積", g6stats: "統計",
  aeroflow: "飛行中的空氣", airfoils: "翼剖面與升力", aerodrag: "阻力與邊界層", finitewings: "有限翼展機翼",
  shockwaves: "比音速更快", flightperf: "飛機性能",
  forcevectors: "力的向量", particleeq: "質點的平衡", moments: "力矩與等效力系", rigideq: "剛體的平衡",
  trusses: "桁架、框架與機械", shearmoment: "內力與梁", dryfriction: "摩擦力", centroids: "形心與轉動慣量",
  lightrays: "光與光線", mirrors: "鏡面與反射", lenses: "折射與透鏡", instruments: "光學儀器",
  interference: "干擾", diffraction: "繞射", polarization: "偏振",
  bits: "位元與數字", gates: "組合邏輯", sequential: "循序邏輯", isa: "指令集", datapath: "單週期處理器", pipelining: "管線化", caches: "記憶體階層",
  bodyplan: "身體的架構", skinbone: "皮膚、骨骼與關節", muscles: "肌肉與運動", nervous: "神經系統與感覺",
  endocrine: "激素與生殖", cardio: "血液、心臟與血管", breathing: "呼吸與氣體交換", digestion: "消化與代謝",
  urinary: "腎臟與體液平衡",
  orgstructure: "結構與鍵結", orgacids: "酸與鹼", alkanes: "烷類與環烷類", stereo: "立體化學",
  substitution: "取代與消去", additions: "烯類與炔類", spectroscopy: "光譜學", aromatic: "共軛化合物與芳香化合物",
  carbonyls: "醛與酮", acyl: "羧酸及其衍生物", enolates: "烯醇與烯醇鹽",
  device: "管理我的連線", soho: "管理我們共用的連線", lan: "管理大量的連線", global: "管理全球的連線",
  openchannel: "明渠", waterwaves: "水波", shiphydro: "水中的物體", hydromachines: "水泵、水輪機與湧壓",
  pyvalues: "值、名稱與類型", pyflow: "判斷與循環", pyfuncs: "函數", pylists: "列表、元組與字串",
  pydicts: "字典、集合與檔案", pyclasses: "類與異常", pyalgos: "查找、排序與效率",
  countk2: "計數", addk2: "加法與減法", placek2: "位值", lengthk2: "測量長度", timek2: "時間與金錢",
  datak2: "資料與圖表", shapesk2: "形狀與等分",
  schoolk2h: "我與我的學校", familyk2h: "過去與現在的家庭", mapsk2h: "地圖與地球儀", communityk2h: "我的社區",
  goodsk2h: "需要、想要、商品與服務", citizenk2h: "做一個好公民",
  pushk2s: "推與拉", sunk2s: "陽光、溫暖與天氣", needsk2s: "生物需要什麼", lightk2s: "光與聲音",
  partsk2s: "植物與動物的各個部分", skyk2s: "天空中的規律", matterk2s: "材料及其性質",
  habitatk2s: "棲息地、種子與傳粉者", landk2s: "陸地與水域",
  hashing: "雜湊函數", keys: "金鑰與簽章", ledger: "交易與區塊", mining: "工作量證明", stake: "權益證明與 BFT", contracts: "智慧合約",
  linsystems: "線性方程式", linmatrices: "矩陣與變換", lindet: "行列式", linspaces: "向量空間",
  lineigen: "特徵值與特徵向量", linortho: "正交性與最小平方法",
  qorigins: "量子觀念", wavefn: "波函數", qwells: "束縛態", qbarriers: "散射與穿隧", qformalism: "形式體系",
  qhydrogen: "氫原子", qspin: "自旋與糾纏",
  cytoscope: "觀察細胞", cytomembrane: "細胞膜與膜電位", cytosorting: "蛋白質分選", cytotraffic: "囊泡運輸", cytoskeleton: "細胞骨架", cytocycle: "細胞週期、細胞死亡與癌症",
  mendelian: "孟德爾遺傳", genemapping: "連鎖與定位", dnareplication: "DNA 與其複製", geneexpression: "從基因到蛋白質", generegulation: "基因調控", mutationrepair: "突變與修復", popgenetics: "群體遺傳學與數量遺傳學", genomics: "基因體與生物技術",
  a1equations: "方程式與不等式", a1linear: "線性函數", a1systems: "方程組與不等式組",
  a1exponents: "指數與指數函數", a1polynomials: "多項式與因式分解", a1quadratics: "二次函數與二次方程式",
  design68a: "設計的元素與原則", color68a: "色彩理論", space68a: "描繪空間", critique68a: "跨文化與跨時代的藝術",
  reading68a: "讀譜", scales68a: "音階、音程與和弦", texture68a: "旋律、和聲與織度", form68a: "音樂風格與曲式",
  a2complex: "二次方程式與複數", a2polynomials: "多項式函數", a2rational: "有理函數與根式函數",
  a2logs: "指數函數與對數函數", a2trig: "三角函數", a2sequences: "數列與級數",
  linek5a: "線條與形狀", colork5a: "色彩", formk5a: "形體、空間與質感", lookk5a: "圖案、平衡與欣賞藝術",
  beatk5a: "節拍與節奏", pitchk5a: "音高與旋律", instrk5a: "樂器與它們的聲音", songk5a: "音樂曲式",
  soundsk2e: "字母與發音", phonicsk2e: "拼讀", fluencyk2e: "常見字與流暢度", storiesk2e: "閱讀故事",
  infok2e: "邊讀邊學", writingk2e: "寫入", grammark2e: "文法與字詞",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "數與數列、財務", ibfunctions: "函數", ibtrig: "三角形與三維空間", ibcomplex: "複數",
  ibmodels: "以函數建模", ibvoronoi: "沃羅諾伊圖",
  tokknower: "知識與認知者", tokthemes: "選修主題", tokmethods: "數學與自然科學", tokhumanities: "歷史與藝術",
  tokexhibition: "TOK 展覽", tokessay: "TOK 論文", eequestion: "選擇一個問題", eeresearch: "研究與資料來源",
  eewriting: "寫作與反思", casstrands: "創意、活動、服務", casproject: "CAS 專題與反思",

  // IB sciences
  greenhouse: "溫室效應", chemmaterials: "從模型到材料", fuels: "燃料的能量", transitionmetals: "過渡元素",
  cellorigins: "細胞與病毒的起源", plantbio: "植物運輸與水勢", immunity: "抵禦疾病", reproduction: "再現",
  esssystems: "系統與可持續性", esslenses: "法律、經濟與倫理", databases: "資料庫", mlbasics: "機器學習", nosql: "非關聯式資料庫", mlmodels: "機器學習模型",
  sehsnutrition: "營養與能量系統", sehstraining: "訓練", sehsfatigue: "疲勞與恢復", sehsmovement: "運動與槓桿", sehsforces: "運動中的力",
  sehsinjury: "損傷", sehsmotor: "運動學習", sehspsych: "運動心理學",
  dtusers: "以人為本的設計", dtprototype: "設計流程與原型製作", dtmaterials: "媒材", dtsustain: "可持續設計",
  dtstructures: "結構", dtmechanisms: "機構", dtelectronics: "電子系統", dtmanufacture: "製造與生產",

  // IB languages and English
  abidentes: "恆等式", abexperes: "經歷", abingenes: "人類的創造力", absocietyes: "社會組織", abplanetes: "共享地球",
  ibbes: "IB 西班牙語 B：文本、任務與口試", ibblites: "語言 B HL 的文學部分",
  abidentfr: "恆等式", abexperfr: "經歷", abingenfr: "人類的創造力", absocietyfr: "社會組織", abplanetfr: "共享地球",
  ibbfr: "IB 法語 B：文本、任務與口試", ibblitfr: "語言 B HL 的文學部分",
  abidentde: "恆等式", abexperde: "經歷", abingende: "人類的創造力", absocietyde: "社會組織", abplanetde: "共享地球",
  ibbde: "IB 德語 B：文本、任務與口試", ibblitde: "語言 B HL 的文學部分",
  abidentit: "恆等式", abexperit: "經歷", abingenit: "人類的創造力", absocietyit: "社會組織", abplanetit: "共享地球",
  ibbit: "IB 義大利語 B：文本、任務與口試", ibblitit: "語言 B HL 的文學部分",
  abidentzh: "恆等式", abexperzh: "經歷", abingenzh: "人類的創造力", absocietyzh: "社會組織", abplanetzh: "共享地球",
  ibbzh: "IB 中文 B：文本、任務與口試", ibblitzh: "語言 B HL 的文學部分",
  abidentja: "恆等式", abexperja: "經歷", abingenja: "人類的創造力", absocietyja: "社會組織", abplanetja: "共享地球",
  ibbja: "IB 日語 B：文本、任務與口試", ibblitja: "語言 B HL 的文學部分",
  ibllreaders: "讀者、作者與文本", ibllcontext: "時間與空間", ibllintertext: "互文性：把文本聯繫起來", ibllassess: "評估",
  iblitreaders: "讀者、作者與文本", iblittime: "時間與空間", iblitintertext: "互文性：把文本聯繫起來", iblitassess: "評估",
  iblatunseen: "未見過的翻譯", iblatcore: "閱讀核心文本", iblatcontext: "時間、空間與文化", iblatcomp: "寫作與研究檔案",
  grkalpha: "字母表與朗讀", grknouns: "名詞、冠詞和形容詞", grkverbs: "動詞", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "閱讀阿提卡散文", grkhomer: "荷馬與詩歌",
  lpreaders: "讀者、作者與文本", lptime: "時間與空間", lptransform: "互文性與轉化", lpassess: "評估",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "走近人類學",
  anthfield: "做人類學",
  anthbody: "分類、療愈與身體",
  anthbelonging: "歸屬、交流與遷移",
  anthconflict: "衝突、發展與交換",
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
  dsinquiry: "探究、概念與情境",
  dsdata: "資料與演算法",
  dsnetworks: "電腦、網路與網際網路",
  dsmedia: "媒體",
  dsai: "人工智慧、機器人與自主技術",
  dschallenges: "挑戰與干預",
  gppower: "理解權力與全球政治",
  gprights: "權利與正義",
  gpdevelop: "發展與永續性",
  gppeace: "和平與衝突",
  gpchallenges: "全球政治挑戰",
  psymethods: 'Research methodology',
  behavioral: "行為經濟學與政府的作用",
  poverty: "不平等與貧困",
  tradepolicy: "貿易、保護與一體化",
  devecon: "發展經濟學",
  psyextend: 'Culture, motivation and technology',
  hrm: "人力資源管理",
  bmfinance: "財務：融資、比率與投資",
  histmethod: "歷史性思考：概念與史料",
  operations: "營運管理",
  displacement: "衝突與流離失所",
  transitions: "政治與經濟轉型",
  climatehistory: "氣候與創新",
  authoritarian: "威權統治",
  climate: "全球氣候：脆弱性與恢復力",
  popmovements: "民眾運動、抗議與變革",
  asiaoceania: "亞洲與大洋洲",
  africame: "非洲與中東",
  resources: "全球資源消費與安全",
  freshwater: "淡水",
  oceans: "海洋與海岸邊緣",
  extreme: "極端環境",
  hazards: "地球物理災害",
  leisure: "休閒、旅遊與體育",
  foodhealth: "食物與健康",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "全球風險與韌性",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "把創作當作探究", ibvaforms: "創作形式", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "連結研究",
  ibvaproject: "藝術家專題", ibvaresolved: "完成作品",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "解讀電影：影像", filmsound: "解讀電影：剪接與聲音", filmcontext: "電影的脈絡", filmroles: "電影製作分工", filmcollab: "協作拍攝電影",
  dancebody: "舞動的身體", choreography: "構圖", danceanalysis: "分析舞蹈", worlddance: "世界舞蹈研究", danceinvest: "舞蹈探究",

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

// a friend's invite (/zh-tw/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/zh-tw/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/zh-tw/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/zh-tw/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
