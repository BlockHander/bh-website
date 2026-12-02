// Management and strategy (AP Business with Personal Finance, Unit 4): every number the pages, plates, readouts and
// figure use, and each scene's clock. One business runs through the chapter: Juniper Coffee, a hypothetical regional
// coffee roaster with eight cafés and an office-delivery line, made up to teach with. Its pay, benefits, KPIs, decision
// and analyses are all hypothetical and computed here from named constants. Real facts (the federal minimum wage,
// Porter's 1979 article) are sourced beside them.
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const clamp = (v, a = 0, b = 1) => Math.min(Math.max(v, a), b);
export const smooth = (a, b, u) => { const t = clamp((u - a) / (b - a)); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);

export const usd = v => `$${Math.round(v).toLocaleString('en-US')}`;
export const usd2 = v => `$${v.toFixed(2)}`;
export const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
export const BIZ = "Juniper Coffee", CAFES = 8;

// ---------- cover and 4.1: the four functions of management, round the business's three kinds of resource ----------
export const FUNCS = [
  { k: 'planning', what: "definir metas e escolher como alcançá-las", eg: "uma meta de abrir uma nona cafeteria em dois anos" },
  { k: 'organizing', what: "organizar pessoas, dinheiro e equipamentos para executar o plano", eg: "designar um gerente, um orçamento e um turno de torrefação para a nova unidade" },
  { k: 'leading', what: "dirigir e motivar as pessoas rumo à meta", eg: "explicar o plano à equipe e orientar a nova equipe" },
  { k: 'evaluating', what: "medir os resultados em relação à meta e corrigir o rumo", eg: "comparar as vendas mensais da cafeteria com a meta" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "Diretor executivo",
  depts: [
    { k: "Operações", head: "gerente de operações", sup: ["supervisor da torrefação", "supervisor de turno da cafeteria"] },
    { k: "Marketing", head: "gerente de marketing", sup: ["líder de redes sociais", "representante de vendas"] },
    { k: "Finanças", head: "gerente financeiro", sup: ["supervisor de contas"] },
    { k: "Recursos humanos", head: "gerente de RH", sup: ['recruiter'] },
  ],
  mission: "ótimo café, torrado perto de casa",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "o público"];
export const LEAD_SKILLS = ["articular a visão e a missão", "formar equipes produtivas", "negociar conflitos", "motivar as pessoas"];
export const TALK_SKILLS = ["expressar ideias com clareza", "comunicar-se de forma persuasiva", "ouvir com empatia", "interpretar o feedback e responder a ele"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "torrar café", who: 'roasters', comp: "arte da torrefação e controle de qualidade", out: false },
  { k: "atender clientes", who: 'baristas', comp: "preparo de bebidas e atendimento ao cliente", out: false },
  { k: 'marketing', who: "equipe de marketing", comp: "promoção e redes sociais", out: false },
  { k: "vender para escritórios", who: "representante de vendas", comp: "negociação e gestão de contas", out: false },
  { k: "gerir as finanças", who: "equipe financeira", comp: "escrituração e orçamento", out: false },
  { k: 'payroll', who: "uma empresa externa de folha de pagamento", comp: "não é uma competência essencial: terceirizado", out: true },
  { k: "entregas por motorista", who: "uma empresa de entregas", comp: "não é uma competência essencial: terceirizado", out: true },
];
export const TRAINING = ["ensino superior", 'apprenticeships', "treinamento no trabalho", "treinamento online", "educação continuada"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["período integral", "meio período", 'temporary', 'contract'];
// $20 an hour for 40 hours; a salary of $46,800 a year ($900 a week); $10 a unit (piece rate); $320 base + $6 a unit
// (commission); with these, hourly, piece rate and commission all pay $800 at 80 units a week
export const PAY = { wage: 20, hours: 40, salary: 46800, weeks: 52, piece: 10, base: 320, comm: 6, qmax: 120 };
export const payHourly = () => PAY.wage * PAY.hours;                                   // 800
export const paySalary = () => PAY.salary / PAY.weeks;                                 // 900
export const payPiece = q => PAY.piece * q;
export const payComm = q => PAY.base + PAY.comm * q;
export const CROSS = payHourly() / PAY.piece;                                          // 80 units: piece rate = hourly
export const COMM_CROSS = (payHourly() - PAY.base) / PAY.comm;                         // 80 units: commission = hourly
// profit sharing: a pool of 5% of operating profit split over the staff (FIN below), shown on the page
export const SHARE = { pct: 0.05, staff: 60 };
// the federal minimum wage, $7.25 an hour since 24 July 2009 (Fair Labor Standards Act; U.S. Department of Labor)
export const MIN_WAGE = 7.25;
// the output the figure sweeps through, out and back once a run
export const payQ = c => sweep(c, 20, 110, RUN);

// ---------- 4.1 benefits and retention: one store manager's total compensation, and the cost of replacing one ----------
export const COMP = [
  { k: 'salary', v: 50000 },
  { k: "plano de saúde", v: 7000 },
  { k: "contrapartida da aposentadoria", v: 2000 },
  { k: "conta de poupança para saúde", v: 1000 },
  { k: "seguro por invalidez", v: 500 },
  { k: "reembolso de mensalidades", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "perda de produtividade", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "aumento salarial (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "horário ou local flexível", "reconhecimento e recompensas", "escala flexível", "uma cultura de trabalho positiva"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "nota de satisfação", v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} de 5` },
  { k: 'market', kpi: "participação de mercado", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "entregas no prazo", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "margem de lucro bruto", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "ano passado", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "este ano", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
].map(y => ({ ...y, gp: y.rev - y.cogs, op: y.rev - y.cogs - y.opex, gpm: (y.rev - y.cogs) / y.rev, opm: (y.rev - y.cogs - y.opex) / y.rev }));
export const ROASTER = 380000;                                                         // the roaster, paid in cash
export const finNow = c => turn(c, FIN.length);

// ---------- 4.2 customer, market and operations KPIs, this year ----------
export const CUST = { spend: 48000, newCust: 4000, order: 6, visits: 30, years: 3, start: 1000, kept: 720, sat: 4.4 };
export const CAC = CUST.spend / CUST.newCust;                                           // $12
export const CLV = CUST.order * CUST.visits * CUST.years;                               // $540
export const RETAIN = CUST.kept / CUST.start;                                           // 72%
export const MKT = { size: 20000000 };                                                  // local coffee-shop sales, a year
export const SHARE_MKT = FIN[1].rev / MKT.size;                                         // 12%
export const OPS = { cups: 400000, orders: 5000, right: 4850, deliveries: 2000, onTime: 1880, delivCost: 7000 };
export const UNIT_COST = FIN[1].cogs / OPS.cups;                                        // $2.10 a cup
export const ACCURACY = OPS.right / OPS.orders;                                         // 97%
export const ON_TIME = OPS.onTime / OPS.deliveries;                                     // 94%
export const DELIV_EACH = OPS.delivCost / OPS.deliveries;                               // $3.50 a delivery
// the figure's grid of 50 deliveries, as many late as the rate says
export const GRID = 50, LATE = Math.round(GRID * (1 - ON_TIME));                        // 3

// ---------- 4.2 benchmarks: this year against last year (internal) and the industry (external) ----------
// up: true if higher is better
export const BENCH = [
  { k: "margem de lucro bruto", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "entregas no prazo", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "retenção de clientes", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "custo de aquisição de clientes", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "aumentar as vendas de café em grãos para escritórios, que dão uma margem maior que as bebidas da cafeteria";
export const TACTICS = ["contratar um segundo representante de vendas", "oferecer aos escritórios uma assinatura mensal", "oferecer café para provar em dias abertos nos escritórios", "entregar duas vezes por semana em uma rota fixa"];
export const DATA = ["desempenho financeiro", 'customers', 'competitors', "tendências de mercado"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "Problema", what: "As filas da manhã nas cafeterias são tão longas que os clientes vão embora sem comprar." },
  { k: "Alternativas", what: "A: abrir uma nona cafeteria por perto. B: lançar pedidos antecipados por aplicativo, com entrega." },
  { k: "Critérios", what: "retorno sobre o investimento, marca e missão, risco operacional, efeito sobre a equipe" },
  { k: "Avaliação", what: "Dê uma nota a cada alternativa em cada critério, com as evidências." },
  { k: "Decisão", what: "Escolha uma e diga por quê; depois acompanhe-a com KPIs." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "uma nona cafeteria", cost: 400000, profit: 80000 },
  { k: 'B', name: "pedidos e entrega por aplicativo", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "retorno sobre o investimento, custo, lucro, vendas totais"],
  ['market', "competitividade: conquista clientes dos rivais?"],
  ['operational', "risco na cadeia de suprimentos, capacidade, entrega"],
  ['organizational', "o efeito sobre os funcionários"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["retorno sobre o investimento", "marca e missão", "baixo risco operacional", "efeito sobre a equipe"];
export const SCORE = { A: [3, 5, 2, 4], B: [4, 3, 4, 3] };
export const W0 = [0.4, 0.2, 0.2, 0.2], W1 = [0.2, 0.4, 0.2, 0.2];
export const wAt = t => W0.map((w, i) => w + (W1[i] - w) * t);
export const total = (k, w) => SCORE[k].reduce((s, v, i) => s + v * w[i], 0);
export const TOT0 = { A: total('A', W0), B: total('B', W0) };                           // 3.4, 3.6
export const TOT1 = { A: total('A', W1), B: total('B', W1) };                           // 3.8, 3.4
export const FLIP = (TOT0.B - TOT0.A) / ((TOT0.B - TOT0.A) - (TOT1.B - TOT1.A));        // 1/3 of the way across
export const weighT = c => smooth(0.08, 0.42, runU(c)) * (1 - smooth(0.58, 0.92, runU(c)));

// ---------- 4.4 Porter's five forces on Juniper's local coffee market, each rated 1 (weak) to 5 (strong) ----------
// Michael E. Porter, “How Competitive Forces Shape Strategy,” Harvard Business Review, March–April 1979
export const FORCES = [
  { k: "rivalidade entre concorrentes", short: 'rivalry', v: 5, why: "dezenas de cafeterias vendendo bebidas muito parecidas; pouco poder de precificação",
    strong: "muitos concorrentes diretos, produtos equivalentes, pouco poder de precificação", weak: "poucos concorrentes, produtos diferenciados, poder de precificação" },
  { k: "ameaça de novos entrantes", short: "novos entrantes", v: 4, why: "uma cafeteria precisa só de um contrato de aluguel e uma máquina de espresso: barreiras de entrada baixas",
    strong: "barreiras de entrada baixas: os novatos entram com facilidade e tomam participação de mercado", weak: "barreiras altas: grandes custos iniciais, licenças, marcas com clientes fiéis" },
  { k: "ameaça de substitutos", short: 'substitutes', v: 4, why: "café feito em casa, energéticos e café de posto de gasolina atendem à mesma necessidade",
    strong: "muitas alternativas, mais baratas, mais fáceis de obter ou melhores", weak: "poucas alternativas atendem à necessidade tão bem" },
  { k: "poder dos clientes", short: 'customers', v: 2, why: "milhares de pequenos compradores, nenhum com grande parte das vendas, embora trocar seja barato",
    strong: "poucos clientes, cada um com grande parte das vendas; alto custo de aquisição; baixos custos de troca", weak: "muitos clientes pequenos; baixo custo de aquisição; altos custos de troca" },
  { k: "poder dos fornecedores", short: 'suppliers', v: 3, why: "muitos importadores de café verde, mas lotes especiais e peças de torrador vêm de poucos",
    strong: "poucos provedores de recursos; trocar é caro", weak: "muitos provedores; trocar é barato" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "torrefação própria: grãos frescos, uma competência essencial" },
  { q: 1, k: "um só torrador: uma pane interrompe o fornecimento" },
  { q: 2, k: "escritórios reabrindo e comprando serviço de café" },
  { q: 3, k: "preços do café verde subindo após safras ruins" },
  { q: 0, k: "uma marca local fiel e conhecida" },
  { q: 1, k: "fundos limitados após a compra do segundo torrador" },
  { q: 2, k: "uma rede rival de cafeterias fechando duas lojas" },
  { q: 3, k: "uma rede nacional planejando entrar na cidade" },
];
export const QUAD = [
  { k: "Forças", side: 'internal', help: true, act: "aproveitar" },
  { k: "Fraquezas", side: 'internal', help: false, act: 'address' },
  { k: "Oportunidades", side: 'external', help: true, act: "capitalizar" },
  { k: "Ameaças", side: 'external', help: false, act: "responder às" },
];
export const ACTIONS = [
  "divulgar a frescura da torrefação para os escritórios",
  "contratar a manutenção de um torrador reserva",
  "oferecer assinaturas para escritórios perto das lojas fechadas",
  "travar os preços dos grãos com um contrato de fornecimento de um ano",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
