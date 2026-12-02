// Shared by the Premium pages: the Supabase client, the caller's status, function calls, and the top bar.
import { createClient } from 'https://cdn.jsdelivr.net/npm/@supabase/supabase-js@2.49.4/+esm';
import { SUPABASE_URL, SUPABASE_ANON_KEY } from './config.js';
import { FREE_CHAPTERS } from './free.js';

// Object.groupBy is Chrome 117 / Safari 17.4: the practice and exam pages group with it, so older browsers get this copy
Object.groupBy ??= (items, key) => { const out = Object.create(null); let i = 0; for (const x of items) (out[key(x, i++)] ??= []).push(x); return out; };
export const sb = createClient(SUPABASE_URL, SUPABASE_ANON_KEY);

export const CHAPTERS = { kinematics: "运动学", newton: "牛顿定律", circular: "圆周运动", energy: "功和能",
  momentum: "动量", oscillations: "振动", rotation: "转动", fluids: "流体", electrostatics: "静电学",
  gauss: "高斯定律", potential: "电势", capacitors: "电容器", circuits: "电路",
  magnetism: "磁场", induction: "电磁感应",
  thermo: "热力学", optics: "几何光学", waves: "波、声与物理光学", modern: "近代物理",
  limits: "极限与连续", derivatives: "导数", composite: "复合函数、隐函数与反函数",
  rates: "导数的应用情境", extrema: "函数分析", integrals: "积分与累积",
  diffeq: "微分方程", applications: "积分的应用", parametric: "参数方程、极坐标与向量函数",
  series: "无穷级数",
  polyrational: "多项式函数与有理函数", explog: "指数函数与对数函数",
  trigpolar: "三角函数与极坐标函数", vectors: "参数、向量与矩阵",
  rigidmotion: "变换与全等", geoproof: "证明与作图", similarity: "相似、直角三角形与三角函数",
  circlegeo: "圆", coordgeo: "坐标几何", solidgeo: "度量、立体图形与建模",
  biochem: "生命的化学", cells: "细胞的结构与功能", energetics: "细胞能量学",
  signaling: "细胞通讯与细胞周期", heredity: "遗传", genes: "基因表达与调控",
  evolution: "自然选择", ecology: "生态学",
  atoms: "原子结构与性质", bonding: "化合物的结构与性质", substances: "物质与混合物的性质",
  reactions: "化学反应", kinetics: "化学动力学", thermochem: "热化学", equilibrium: "平衡位置",
  acids: "酸和碱", electrochem: "热力学与电化学",
  onevar: "探索单变量数据", twovar: "探索双变量数据", collecting: "收集数据",
  probability: "概率与随机变量", sampling: "抽样分布", proportions: "比例的推断",
  means: "均值的推断", chisquare: "卡方检验", slopes: "斜率的推断",
  contact: "接触与征服", colonial: "殖民地时期的美洲", revolution: "革命与宪法", republic: "早期共和国",
  civilwar: "内战与重建", gilded: "镀金时代", worldwars: "帝国、战争与大萧条", coldwar: "冷战与民权运动",
  present: "保守主义与全球时代",
  tapestry: "全球格局", networks: "交换网络", landempires: "陆上帝国", transoceanic: "跨海洋的联系",
  revolutions: "革命", imperialism: "工业化的后果", globalconflict: "全球冲突",
  decolonization: "冷战与非殖民化", globalization: "全球化",
  scarcity: "基本经济概念", indicators: "经济指标与经济周期", adas: "国民收入与价格决定",
  money: "金融部门", stabilization: "稳定政策的长期后果", trade: "开放经济:国际贸易与金融",
  choice: "基本经济概念", markets: "供给与需求", production: "生产、成本与完全竞争",
  imperfect: "不完全竞争", factors: "要素市场", failure: "市场失灵与政府的作用",
  foundations: "美国民主的基础", branches: "政府各部门之间的互动", liberties: "公民自由与公民权利",
  ideologies: "美国的政治意识形态与信念", participation: "政治参与",
  objects: "使用对象和方法", selection: "选择与迭代", classes: "类的创建", collections: "数据集合",
  creative: "创造性开发", data: "数据", algorithms: "算法与编程", systems: "计算机系统与网络",
  impact: "计算的影响",
  cyberintro: "安全入门", spaces: "保护场所安全", netsec: "保护网络安全", devicesec: "保护设备安全",
  appsec: "保护应用程序与数据安全",
  ecosystems: "生物界：生态系统", biodiversity: "生物界：生物多样性", populations: "种群",
  earthsystems: "地球系统与资源", landwater: "土地与水的利用", energyres: "能源资源与消费",
  airpollution: "大气污染", pollution: "水体与陆地污染", globalchange: "全球变化",
  biopsych: "行为的生物学基础", cognition: "认知", development: "发展与学习",
  social: "社会心理学与人格", health: "心理健康与身体健康",
  notation: "音乐基础 I", intervals: "音乐基础 II", chords: "三和弦与七和弦",
  voiceleading: "和弦功能、终止式与乐句", progressions: "和弦进行", embellishments: "装饰音与动机",
  tonicization: "副功能", modes: "调式与曲式",
  elements3d: "3D设计要素", principles3d: "3D设计原则", materials3d: "材料与工艺",
  inquiry3d: "探究与研究", sustained3d: "Sustained Investigation（持续探究）", selected3d: "Selected Works 与作品展示",
  msmatter: "原子与分子", msreactions: "化学反应", msforces: "力与运动", msfields: "超距作用力",
  msenergy: "能量", mswaves: "波与信息",
  forces35s: "力与磁铁", life35s: "生命周期与性状", weather35s: "天气与气候", energy35s: "能量",
  waves35s: "波与信息", senses35s: "身体结构与感官", surface35s: "地球不断变化的表面",
  matter35s: "物质及其变化", foodweb35s: "食物网与物质循环", spheres35s: "地球圈层与水",
  sky35s: "太阳、恒星、引力与影子",
  mult35: "乘法与除法", place35: "位值与四则运算", frac35: "分数",
  measure35: "测量与数据", shapes35: "几何",
  maps35h: "地图与五大主题", regions35h: "美国的各个地区", nations35h: "北美原住民族",
  colonies35h: "探险与十三个殖民地", revolution35h: "美国独立战争", government35h: "宪法与我们的政府",
  economics35h: "经济学", growth35h: "不断成长的国家",
  words35e: "词汇学习", stories35e: "阅读故事", poetry35e: "诗歌、戏剧和比喻语言", info35e: "阅读说明性文章",
  opinion35e: "观点写作", writing35e: "说明文和记叙文写作", grammar35e: "语法和书写规范", research35e: "研究和展示",
  incomepf: "赚取收入", spendingpf: "支出", savingpf: "储蓄", investingpf: "投资", creditpf: "管理信用", riskpf: "管理风险",
  space: "向量与空间", spacecurves: "空间曲线", partials: "偏导数", gradient: "梯度与最优化",
  multiple: "多重积分", fields: "向量场与线积分", flux: "通量、斯托克斯定理与散度",
  mscells: "细胞", msbody: "身体系统", lifeenergy: "生物体中的物质与能量", msecosystems: "生态系统",
  msheredity: "遗传与生殖", msevolution: "进化",
  crystals: "原子与晶体", imperfections: "缺陷与扩散", mechprops: "力学性能",
  matfailure: "强化与失效", phasediagrams: "相图", ceramicspolymers: "陶瓷、聚合物与复合材料",
  relativity: "时间与长度", spacetime: "时空", relenergy: "相对论能量", lightquanta: "光的粒子性",
  atommodels: "原子", nuclei: "原子核", particles: "粒子与宇宙",
  prehistory: "全球史前", mediterranean: "古代地中海", earlyeurope: "早期欧洲与美洲殖民地",
  latereurope: "后期欧洲与美洲", indigenous: "美洲原住民", africa: "非洲", westasia: "西亚和中亚",
  asia: "南亚、东亚和东南亚", pacific: "太平洋", globalcontemporary: "全球当代",
  ecvariables: "电路变量与元件", eckirchhoff: "基尔霍夫定律", ecanalysis: "节点分析与网孔分析", ectheorems: "电路定理", ecopamps: "运算放大器", ecfirstorder: "一阶电路", ecsecondorder: "二阶电路", ecphasors: "正弦量与相量", ecfilters: "频率响应",
  origins: "非洲人大流散的起源", enslavement: "自由、奴役与反抗", practicefreedom: "自由的实践", movements: "运动与争论",
  medievallit: "La época medieval", renaclit: "El siglo XVI", barrocolit: "El siglo XVII", romantlit: "La literatura romántica, realista y naturalista",
  modernlit: "La Generación del 98 y el Modernismo", vanglit: "Teatro y poesía del siglo XX", boomlit: "El Boom latinoamericano", contemplit: "Escritores contemporáneos de Estados Unidos y España",
  familieses: "家庭与社区", culturees: "语言与文化", artes: "艺术与创意", sciencees: "科学与技术", lifees: "当代生活", globales: "全球背景",
  familiesfr: "家庭与社区", culturefr: "语言与文化", artfr: "艺术与创意", sciencefr: "科学与技术", lifefr: "当代生活", globalfr: "全球背景",
  familiesit: "家庭与社区", cultureit: "语言与文化", artit: "艺术与创意", scienceit: "科学与技术", lifeit: "当代生活", globalit: "全球背景",
  familiesde: "家庭与社区", culturede: "语言与文化", artde: "艺术与创意", sciencede: "科学与技术", lifede: "当代生活", globalde: "全球背景",
  familiesja: "家庭与社区", cultureja: "语言与文化", artja: "艺术与创意", scienceja: "科学与技术", lifeja: "当代生活", globalja: "全球背景",
  familieszh: "家庭与社区", culturezh: "语言与文化", artzh: "艺术与创意", sciencezh: "科学与技术", lifezh: "当代生活", globalzh: "全球背景",
  aminoacids: "氨基酸与蛋白质", binding: "蛋白质的功能：结合氧气", enzymekinetics: "酶", glycolysis: "糖酵解与糖异生",
  citriccycle: "柠檬酸循环", oxphos: "氧化磷酸化",
  humansmsw: "早期人类与农业革命", mesomsw: "美索不达米亚", egyptmsw: "古埃及与库什", israelmsw: "古以色列与犹太教", indiamsw: "古印度", chinamsw: "古代中国",
  greecemsw: "古希腊", romemsw: "古罗马", empiresmsw: "伊斯兰教、非洲与美洲", chinamedmsw: "中世纪的中国与蒙古人", medievalmsw: "中世纪的欧洲与日本", renaissmsw: "文艺复兴、宗教改革与探险", enlightenmsw: "科学革命与启蒙运动",
  coloniesmsu: "十三个殖民地", roadmsu: "通往革命之路", revolutionmsu: "美国独立战争", constitutionmsu: "宪法", rightsmsu: "权利法案与公民身份", republicmsu: "早期共和国", westmsu: "西进扩张与改革", sectionmsu: "地区对立与奴隶制", civilwarmsu: "南北战争", reconmsu: "重建",
  msskies: "太阳、地球与月球", mssolar: "引力与太阳系", msrocks: "岩石、化石与地质年代", msplates: "板块构造与地球表面",
  msweather: "水、天气与气候", mshumans: "地球与人类活动",
  plot68e: "情节、冲突和人物", theme68e: "主题和叙述视角", poetry68e: "诗歌和比喻语言",
  info68e: "阅读说明性文章", evalarg68e: "评价论证", writearg68e: "写论证文",
  writing68e: "说明文和记叙文写作", grammar68e: "语法和句子", vocab68e: "词汇",
  asymptotics: "算法分析", linkedlists: "线性表、栈和队列", hashtables: "哈希表", searchtrees: "树与堆",
  sortalgos: "排序", graphalgos: "图算法", algodesign: "算法设计",
  panumber: "有理数、幂与根", paratio: "比、比率与百分数", paexpr: "表达式、方程与不等式",
  paline: "线性关系与函数", pashape: "几何", padata: "统计与概率",
  countingprob: "样本空间与计数", conditionalprob: "条件概率", discreteprob: "离散型随机变量",
  continuousprob: "连续型随机变量", jointprob: "联合分布", limitsprob: "不等式与极限定理",
  stellar: "太阳与恒星", cosmos: "宇宙大爆炸", gravorbits: "轨道与引力", deeptime: "地球的历史",
  platemotion: "地球内部与板块构造", earthcycles: "水、岩石与反馈", climatesystem: "气候与碳循环", earthhumans: "地球与人类活动",
  defirst: "一阶方程", denonlinear: "非线性方程组", desystems: "线性方程组", delaplace: "拉普拉斯变换", deforced: "受迫振动", desecond: "二阶线性方程", demodels: "自治方程与模型",
  fluidprops: "流体的性质", fluidstatics: "压强与流体静力学", fluidforces: "曲面受力与浮力",
  fluidflow: "流场与伯努利方程", fluidcv: "控制体", fluidpipes: "量纲分析与管流",
  particlemotion: "质点运动学", particleforces: "力与加速度", workenergy: "功与能", impulse: "冲量与动量",
  rigidkinematics: "刚体平面运动学", rigidforces: "刚体平面动力学",
  elements2d: "2-D 设计的要素", principles2d: "2-D 设计的原则", color2d: "色彩", composition2d: "构图与空间", typeimage2d: "文字与图像", inquiry2d: "持续探究", presenting2d: "精选作品与展示",
  marksdraw: 'Mark-making', linedraw: "直线", surfacedraw: "表面", spacedraw: "空间", lightdraw: "光与影",
  tdsystems: "系统与性质", tdpure: "纯物质", tdfirstlaw: "能量与热力学第一定律", tdcontrol: "控制体", tdsecondlaw: "第二定律", tdentropy: "熵", tdcycles: "动力循环与制冷循环",
  compositiondraw: "构图", inquirydraw: "Sustained investigation", selecteddraw: "Selected works",
  character: "品格", setting: "环境", structure: "情节与结构", narration: "叙述", figurative: "比喻性语言", litargument: "文学论证",
  latprose: "阅读拉丁语散文", vesuvius: "普林尼：维苏威火山喷发", plinyletters: "普林尼：鬼魂、图拉真与卡尔普尔尼娅", aeneidtroy: "《埃涅阿斯纪》：第 1 卷和第 2 卷", aeneidfate: "《埃涅阿斯纪》：第 4 卷至第 12 卷", latproject: "拉丁语诗歌与课程项目",
  renaissance: "文艺复兴与地理大发现", reformation: "宗教改革时代", absolutism: "专制主义与立宪主义",
  enlightenment: "科学、哲学与政治的发展", crisis: "18 世纪末的冲突、危机与反应",
  industrialization: "工业化及其影响", perspectives: "19 世纪的观点与政治发展",
  conflicts: "20世纪的全球冲突", contemporary: "冷战与当代欧洲",
  rhetsit: "修辞情境", claims: "论点与证据", reasoning: "推理与组织", style: 'Style',
  synthesis: "综合论述文", rhetanalysis: "修辞分析论述文", argument: "论证论述文",
  spatial: "以地理学的方式思考", migration: "人口与迁移", culture: "文化模式", political: "政治模式",
  agriculture: "农业与农村土地利用", urban: "城市与城市土地利用", industry: "工业与发展",
  regimes: "政治体系、政体与政府", institutions: "政治制度", politicalculture: "政治文化与参与",
  electoral: "政党与选举制度及公民组织", econchange: "政治与经济变化及发展",
  ventures: "企业、竞争与新点子", marketing: "市场营销", borrowing: "个人储蓄与借款",
  accounting: "企业财务与会计", strategy: "管理与战略", budgeting: "个人目标、预算与投资",
  oskernel: "操作系统做什么", osprocess: "过程", osschedule: "CPU 调度", osmemory: "虚拟存储器", osthreads: "并发", osfiles: "文件系统",
  logic: "逻辑", proofs: "证明与归纳法", relations: "集合、函数与关系", combinatorics: "计数", numbertheory: "数论", graphtheory: "图与树",
  g6ratios: "比和比率", g6numbers: "数系", g6expressions: "表达式与方程", g6geometry: "面积、表面积和体积", g6stats: "统计",
  aeroflow: "飞行中的空气", airfoils: "翼型与升力", aerodrag: "阻力与边界层", finitewings: "有限翼展机翼",
  shockwaves: "比声音更快", flightperf: "飞机性能",
  forcevectors: "力的向量", particleeq: "质点的平衡", moments: "力矩与等效力系", rigideq: "刚体的平衡",
  trusses: "桁架、框架与机械", shearmoment: "内力与梁", dryfriction: "摩擦力", centroids: "形心与转动惯量",
  lightrays: "光与光线", mirrors: "镜与反射", lenses: "折射与透镜", instruments: "光学仪器",
  interference: "干扰", diffraction: "衍射", polarization: "偏振",
  bits: "位与数", gates: "组合逻辑", sequential: "时序逻辑", isa: "指令集", datapath: "单周期处理器", pipelining: "流水线", caches: "存储层次",
  bodyplan: "人体的结构蓝图", skinbone: "皮肤、骨与关节", muscles: "肌肉与运动", nervous: "神经系统与感觉",
  endocrine: "激素与生殖", cardio: "血液、心脏与血管", breathing: "呼吸与气体交换", digestion: "消化与代谢",
  urinary: "肾与体液平衡",
  orgstructure: "结构与成键", orgacids: "酸和碱", alkanes: "烷烃与环烷烃", stereo: "立体化学",
  substitution: "取代与消除", additions: "烯烃与炔烃", spectroscopy: "波谱学", aromatic: "共轭化合物与芳香化合物",
  carbonyls: "醛和酮", acyl: "羧酸及其衍生物", enolates: "烯醇与烯醇负离子",
  device: "管理我的连接", soho: "管理我们共享的连接", lan: "管理众多连接", global: "管理全球连接",
  openchannel: "明渠", waterwaves: "水波", shiphydro: "水中的物體", hydromachines: "水泵、水輪機與湧壓",
  pyvalues: "值、名称与类型", pyflow: "判断与循环", pyfuncs: "函数", pylists: "列表、元组与字符串",
  pydicts: "字典、集合与文件", pyclasses: "类与异常", pyalgos: "查找、排序与效率",
  countk2: "计数", addk2: "加法和减法", placek2: "位值", lengthk2: "测量长度", timek2: "时间和钱币",
  datak2: "数据和图表", shapesk2: "图形和平均分",
  schoolk2h: "我和我的学校", familyk2h: "过去和现在的家庭", mapsk2h: "地图和地球仪", communityk2h: "我的社区",
  goodsk2h: "需要、想要、商品与服务", citizenk2h: "做一个好公民",
  pushk2s: "推和拉", sunk2s: "阳光、温暖与天气", needsk2s: "生物需要什么", lightk2s: "光与声音",
  partsk2s: "植物和动物的各个部分", skyk2s: "天空中的规律", matterk2s: "材料及其性质",
  habitatk2s: "栖息地、种子与传粉者", landk2s: "陆地与水域",
  hashing: "哈希函数", keys: "密钥与签名", ledger: "交易与区块", mining: "工作量证明", stake: "权益证明与 BFT", contracts: "智能合约",
  linsystems: "线性方程", linmatrices: "矩阵与变换", lindet: "行列式", linspaces: "向量空间",
  lineigen: "特征值与特征向量", linortho: "正交性与最小二乘",
  qorigins: "量子观念", wavefn: "波函数", qwells: "束缚态", qbarriers: "散射与隧穿", qformalism: "形式体系",
  qhydrogen: "氢原子", qspin: "自旋与纠缠",
  cytoscope: "观察细胞", cytomembrane: "生物膜与膜电位", cytosorting: "蛋白质分选", cytotraffic: "囊泡运输", cytoskeleton: "细胞骨架", cytocycle: "细胞周期、细胞死亡与癌症",
  mendelian: "孟德尔遗传", genemapping: "连锁与作图", dnareplication: "DNA 及其复制", geneexpression: "从基因到蛋白质", generegulation: "基因调控", mutationrepair: "突变与修复", popgenetics: "群体遗传学与数量遗传学", genomics: "基因组与生物技术",
  a1equations: "方程与不等式", a1linear: "一次函数", a1systems: "方程组与不等式组",
  a1exponents: "指数与指数函数", a1polynomials: "多项式与因式分解", a1quadratics: "二次函数与二次方程",
  design68a: "设计的要素与原则", color68a: "色彩理论", space68a: "画出空间", critique68a: "跨文化、跨时代的艺术",
  reading68a: "识谱", scales68a: "音阶、音程和和弦", texture68a: "旋律、和声和织体", form68a: "音乐风格与曲式",
  a2complex: "二次方程与复数", a2polynomials: "多项式函数", a2rational: "有理函数与根式函数",
  a2logs: "指数函数与对数函数", a2trig: "三角函数", a2sequences: "数列与级数",
  linek5a: "线条和形状", colork5a: "色彩", formk5a: "形体、空间和质感", lookk5a: "图案、平衡和欣赏艺术",
  beatk5a: "节拍和节奏", pitchk5a: "音高和旋律", instrk5a: "乐器和它们的声音", songk5a: "音乐曲式",
  soundsk2e: "字母和读音", phonicsk2e: "拼读", fluencyk2e: "常见词和流利阅读", storiesk2e: "阅读故事",
  infok2e: "通过阅读来学习", writingk2e: "写入", grammark2e: "语法和单词",
  // the IB courses' chapters (Nov 28): each IB PR adds its own after its own marker, so the PRs don't touch the same lines
  // IB math and core (math-aa, math-ai, theory-of-knowledge, extended-essay, cas)
  ibnumber: "数、数列与金融", ibfunctions: "函数", ibtrig: "三角形与三维空间", ibcomplex: "复数",
  ibmodels: "函数建模", ibvoronoi: "沃罗诺伊图",
  tokknower: "知识与认知者", tokthemes: "选修主题", tokmethods: "数学与科学", tokhumanities: "历史与艺术",
  tokexhibition: "TOK 展览", tokessay: "TOK 论文", eequestion: "选择一个问题", eeresearch: "研究与资料来源",
  eewriting: "写作与反思", casstrands: "创造、活动、服务", casproject: "CAS 项目与反思",

  // IB sciences
  greenhouse: "温室效应", chemmaterials: "从模型到材料", fuels: "燃料的能量", transitionmetals: "过渡元素",
  cellorigins: "细胞与病毒的起源", plantbio: "植物运输与水势", immunity: "抵御疾病", reproduction: "再现",
  esssystems: "系统与可持续性", esslenses: "法律、经济与伦理", databases: "数据库", mlbasics: "机器学习", nosql: "非关系型数据库", mlmodels: "机器学习模型",
  sehsnutrition: "营养与能量系统", sehstraining: "训练", sehsfatigue: "疲劳与恢复", sehsmovement: "运动与杠杆", sehsforces: "运动中的力",
  sehsinjury: "损伤", sehsmotor: "运动学习", sehspsych: "运动心理学",
  dtusers: "以人为本的设计", dtprototype: "设计流程与原型制作", dtmaterials: "材料", dtsustain: "可持续设计",
  dtstructures: "结构", dtmechanisms: "机构", dtelectronics: "电子系统", dtmanufacture: "制造与生产",

  // IB languages and English
  abidentes: "恒等式", abexperes: "经历", abingenes: "人类的创造力", absocietyes: "社会组织", abplanetes: "共享地球",
  ibbes: "IB 西班牙语 B：文本、任务与口试", ibblites: "语言 B HL 的文学部分",
  abidentfr: "恒等式", abexperfr: "经历", abingenfr: "人类的创造力", absocietyfr: "社会组织", abplanetfr: "共享地球",
  ibbfr: "IB 法语 B：文本、任务与口试", ibblitfr: "语言 B HL 的文学部分",
  abidentde: "恒等式", abexperde: "经历", abingende: "人类的创造力", absocietyde: "社会组织", abplanetde: "共享地球",
  ibbde: "IB 德语 B：文本、任务与口试", ibblitde: "语言 B HL 的文学部分",
  abidentit: "恒等式", abexperit: "经历", abingenit: "人类的创造力", absocietyit: "社会组织", abplanetit: "共享地球",
  ibbit: "IB 意大利语 B：文本、任务与口试", ibblitit: "语言 B HL 的文学部分",
  abidentzh: "恒等式", abexperzh: "经历", abingenzh: "人类的创造力", absocietyzh: "社会组织", abplanetzh: "共享地球",
  ibbzh: "IB 中文 B：文本、任务与口试", ibblitzh: "语言 B HL 的文学部分",
  abidentja: "恒等式", abexperja: "经历", abingenja: "人类的创造力", absocietyja: "社会组织", abplanetja: "共享地球",
  ibbja: "IB 日语 B：文本、任务与口试", ibblitja: "语言 B HL 的文学部分",
  ibllreaders: "读者、作者与文本", ibllcontext: "时间与空间", ibllintertext: "互文性：把文本联系起来", ibllassess: "评估",
  iblitreaders: "读者、作者与文本", iblittime: "时间与空间", iblitintertext: "互文性：把文本联系起来", iblitassess: "评估",
  iblatunseen: "未见过的翻译", iblatcore: "阅读核心文本", iblatcontext: "时间、空间与文化", iblatcomp: "写作与研究档案",
  grkalpha: "字母表与朗读", grknouns: "名词、冠词和形容词", grkverbs: "动词", grksyntax: 'Sentences: particles, infinitives and clauses', grkprose: "阅读阿提卡散文", grkhomer: "荷马与诗歌",
  lpreaders: "读者、作者与文本", lptime: "时间与空间", lptransform: "互文性与转化", lpassess: "评估",

  // IB social studies
  beinghuman: 'Being human',
  anthpractice: "走近人类学",
  anthfield: "做人类学",
  anthbody: "分类、疗愈与身体",
  anthbelonging: "归属、交流与迁移",
  anthconflict: "冲突、发展与交换",
  philethics: "伦理",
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
  dsinquiry: "探究、概念与情境",
  dsdata: "数据与算法",
  dsnetworks: "计算机、网络与互联网",
  dsmedia: "媒体",
  dsai: "人工智能、机器人与自主技术",
  dschallenges: "挑战与干预",
  gppower: "理解权力与全球政治",
  gprights: "权利与正义",
  gpdevelop: "发展与可持续性",
  gppeace: "和平与冲突",
  gpchallenges: "全球政治挑战",
  psymethods: 'Research methodology',
  behavioral: "行为经济学与政府的作用",
  poverty: "不平等与贫困",
  tradepolicy: "贸易、保护与一体化",
  devecon: "发展经济学",
  psyextend: 'Culture, motivation and technology',
  hrm: "人力资源管理",
  bmfinance: "财务：融资、比率与投资",
  histmethod: "历史性思考：概念与史料",
  operations: "运营管理",
  displacement: "冲突与流离失所",
  transitions: "政治与经济转型",
  climatehistory: "气候与创新",
  authoritarian: "威权统治",
  climate: "全球气候：脆弱性与恢复力",
  popmovements: "民众运动、抗议与变革",
  asiaoceania: "亚洲与大洋洲",
  africame: "非洲与中东",
  resources: "全球资源消费与安全",
  freshwater: "淡水",
  oceans: "海洋与海岸边缘",
  extreme: "极端环境",
  hazards: "地球物理灾害",
  leisure: "休闲、旅游与体育",
  foodhealth: "食物与健康",
  globalpower: 'Global interactions: power, development and diversity',
  globalrisks: "全球风险与恢复力",

  // IB arts
  ibmsocio: 'Music for sociocultural and political expression', ibmlisten: 'Music for listening and performance', ibmdrama: 'Music for dramatic impact, movement and entertainment',
  ibmtech: 'Music technology in the digital age', ibmprocess: 'Exploring, experimenting and presenting', ibmmaker: 'The contemporary music-maker',
  ibvainquiry: "作为探究的艺术创作", ibvaforms: "艺术创作形式", ibvaportfolio: 'The art-making inquiries portfolio', ibvaconnect: "关联研究",
  ibvaproject: "艺术家项目", ibvaresolved: "完成的艺术作品",
  theatremaking: 'The language of the stage', stagingplays: 'Staging play texts', worldtheatre: 'World theatre traditions', devising: 'Creating original theatre', theatretheory: 'Performing theatre theory',
  filmimage: "解读电影:画面", filmsound: "解读电影:剪辑与声音", filmcontext: "电影的语境化", filmroles: "电影制作岗位", filmcollab: "协作制作电影",
  dancebody: "舞蹈的身体", choreography: "构图", danceanalysis: "分析舞蹈", worlddance: "世界舞蹈研究", danceinvest: "舞蹈探究",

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

// a friend's invite (/zh/pricing/?ref=CODE) waits here until a sign-in, which claims it once (status() below)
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
export const safeNext = (s, dflt = '/zh/practice/') => (s && s.startsWith('/') && !s.startsWith('//') ? s : dflt);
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
  return `/zh/welcome/?next=${encodeURIComponent(dest)}`;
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
export const loginUrl = next => `/zh/login/?next=${encodeURIComponent(next ?? location.pathname + location.search)}`;

export const esc = s => String(s).replace(/[&<>"']/g, c => `&#${c.charCodeAt(0)};`);
