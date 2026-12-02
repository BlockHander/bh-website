// Businesses, competition, and new ideas (AP Business with Personal Finance, Unit 1): every number the pages, plates,
// readouts and figure use, and each scene's clock. The running example, Kestrel Bottles (a leak-proof insulated water
// bottle for students), and every other business, market, survey and score here are hypothetical, made up to teach with;
// the pages say so. The course facts (the six canvas components, the Unit 1 deliverables, the department list) are the
// CED's (AP Business with Personal Finance Course and Exam Description, effective Fall 2026).
const TAU = 2 * Math.PI;
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const sweep = (c, a, b, p) => a + (b - a) * (1 - Math.cos(TAU * c / p)) / 2;
// every scene runs 24 s (so every loop closes on it); a run cut into n equal turns
export const RUN = 24;
export const runU = c => frac(c / RUN);
export const turn = (c, n) => { const v = runU(c) * n, k = Math.floor(v); return { k: k % n, u: v - k }; };
// with reduced motion every scene holds this moment: each turn part-way through, the data drawn in full
export const STILL = 9.6;
export const clk = s => (s.reduced ? STILL : s.c);
const sum = a => a.reduce((s, x) => s + x, 0);
export const usd = v => `${v < 0 ? '−' : ''}$${Math.abs(v).toLocaleString('en-US', { minimumFractionDigits: Number.isInteger(v) ? 0 : 2, maximumFractionDigits: 2 })}`;

export const CO = "Kestrel Bottles";   // the running example (hypothetical)

// ---------- the opener: the Business Canvas, its six components, and the seven Unit 1 deliverables ----------
export const CANVAS = ["Organização", "Operações", "Cliente", "Produto", "Mercado", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "problema validado do cliente", topic: '1.1, 1.4' },
  { on: 3, k: "ideia de produto", topic: '1.4' },
  { on: 0, k: "declaração de visão", topic: '1.5' },
  { on: 0, k: "declaração de missão", topic: '1.5' },
  { on: 1, k: "plano da cadeia de suprimentos", topic: '1.8' },
  { on: 4, k: "plano de vantagem competitiva", topic: '1.2' },
  { on: 4, k: "análise PESTEL", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "estudantes que levam uma garrafa na mochila", short: 'students', need: "garrafas vazam sobre os livros", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "garrafas são pesadas demais para carregar", n: 5, served: false },
  { k: "trabalhadores de escritório", short: "trabalhadores de escritório", need: "as bebidas esquentam até o meio-dia", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "um pai", consumer: "o filho do pai" };

// ---------- 1.1 value: what a bottle is worth to a customer, its price, and what it costs to make ----------
export const VAL = { worth: 30, price: 24, cost: 9 };
export const CAPTURE = VAL.price - VAL.cost;     // $15 a bottle kept by the business
export const KEEP = VAL.worth - VAL.price;       // $6 of worth the customer gets above the price
// the column builds over a run: cost, then the captured margin, then the customer's share; then empties
export const valG = c => { const u = runU(c); return { cost: smooth(0.04, 0.2, u), cap: smooth(0.24, 0.42, u), keep: smooth(0.46, 0.64, u), out: smooth(0.9, 0.99, u) }; };

// ---------- 1.2 a market: sellers ask high, buyers offer low, and a prevailing price emerges ----------
// a pint of strawberries at a farmers' market (hypothetical): each seller's opening ask and each buyer's opening offer
export const ASKS = [6.0, 5.5, 5.0, 4.75], OFFERS = [2.0, 2.5, 3.0, 3.5];
export const PRICE = 4.0;   // where they meet
export const PRICE_AXIS = [1, 7];
// over a run every ask and offer moves to the market price, trades happen, then they return to the opening quotes
export const mktG = c => { const u = runU(c); return smooth(0.06, 0.5, u) * (1 - smooth(0.82, 0.97, u)); };
export const quote = (open, c) => open + (PRICE - open) * mktG(c);

// ---------- 1.2 competitiveness: four markets from most to least competitive, and a would-be entrant ----------
export const MARKETS = [
  { k: "uma commodity", eg: "fazendas de trigo", rivals: 9, how: "produtos idênticos: vence quem produz pelo menor custo", entry: "entra com facilidade" },
  { k: "rivais diferenciados", eg: "cafeterias", rivals: 6, how: "vence quem mostra que seu produto é melhor: qualidade, características, serviço, preço, marketing", entry: "entra com um produto diferente" },
  { k: "barreiras de entrada", eg: "medicamentos patenteados", rivals: 3, how: "patentes, regulamentações, fornecedores escassos, altos custos iniciais, escala", entry: "é barrada pelas barreiras" },
  { k: "um monopólio", eg: "a companhia de água de uma cidade", rivals: 1, how: "um só vendedor de um produto único, protegendo suas barreiras", entry: "não consegue entrar" },
];
export const BARRIERS = ["propriedade intelectual (patentes)", "regulamentações que limitam os rivais", "acesso limitado a fornecedores", "altos custos iniciais", "preços baixos graças à grande escala"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "Político", ex: "a cidade proíbe garrafas plásticas descartáveis nas escolas", s: 1 },
  { f: "Econômico", ex: "a inflação eleva o preço do aço inoxidável", s: -1 },
  { f: "Social", ex: "os estudantes levam garrafas o dia todo como tendência de estilo de vida", s: 1 },
  { f: "Tecnológico", ex: "as lojas online alcançam estudantes em qualquer lugar", s: 1 },
  { f: "Ambiental", ex: "os clientes querem produtos reutilizáveis e recicláveis", s: 1 },
  { f: "Legal", ex: "as regras de segurança para contato com alimentos exigem testes de cada tampa nova", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "Político", a: 1, b: 0, why: ["um subsídio estadual para comprar de fazendas locais", "nenhum programa em nenhum sentido"] },
  { f: "Econômico", a: -1, b: 2, why: ["renda familiar menor", "rendas altas, baixo desemprego"] },
  { f: "Social", a: 2, b: -1, why: ["clientes que valorizam alimentos cultivados localmente", "uma cultura de fast-food"] },
  { f: "Tecnológico", a: 0, b: 1, why: ["internet e aplicativos de entrega medianos", "internet rápida, todos os aplicativos de entrega"] },
  { f: "Ambiental", a: 2, b: -1, why: ["fazendas a menos de dez milhas, uma longa estação de cultivo", "terras agrícolas a duas horas de distância"] },
  { f: "Legal", a: -1, b: 0, why: ["licenças de restaurante lentas", "licenças comuns"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "moldes e ferramental", v: 6000 },
  { k: 'human', what: "trabalho de design e contratação", v: 3000 },
  { k: 'financial', what: "juros e taxas de um empréstimo inicial", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "um bom primeiro ano", units: 900 }, { k: "um primeiro ano fraco", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["lucros futuros", "a satisfação de resolver um problema", "a chance de seguir uma paixão"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["observar, entrevistar, pesquisar", "definir o problema", "fazer brainstorming, esboçar, prototipar", "mostrar um MVP", "reunir feedback"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "um esboço e um modelo da tampa impresso em 3D" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "atendimento ao cliente", 'communication', "comportamento ético", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "uma tampa à prova de vazamentos que serve em garrafas de outras marcas", uses: 0 },
  { k: "abrir um café", uses: -1 },
  { k: "pedidos em grande quantidade de garrafas de times para escolas", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "Um mundo em que todo estudante possa levar água a qualquer lugar sem pensar duas vezes.";
export const MISSION = "A Kestrel projeta garrafas térmicas à prova de vazamentos para estudantes, vende-as online e em lojas de campus e constrói cada uma para durar anos.";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "seus proprietários" },
  { k: "empresa social", who: "um café que treina e contrata jovens que saem do acolhimento institucional", rev: 300000, cost: 270000, to: "seus proprietários, com sua meta social cumprida por meio das contratações" },
  { k: 'nonprofit', who: "um banco de alimentos", rev: 250000, cost: 235000, to: "reinvestido no banco de alimentos, por lei" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["taxas de programas", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "órgãos governamentais", in: false }, { k: "membros da comunidade", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "recolher e trocar as tampas e explicar por quê", v: [-2, -1, 0, 3, 1, 1] },
  { k: "vender o lote e lidar com as reclamações conforme surgirem", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "empresa individual", short: "empresa individual", owners: 1, shield: false, control: "o proprietário", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "os sócios", funding: 1.5 },
  { k: "sociedade de responsabilidade limitada (LLC)", short: 'LLC', owners: 3, shield: true, control: "os proprietários (membros)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "os acionistas, por meio de um conselho eleito", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "desenvolvedor de produto", "gestor financeiro", "gerente de operações"];
export const DEPTS = [
  { k: "vendas e marketing", does: "pesquisa de mercado, estratégia de vendas, marcas, relacionamento com clientes" },
  { k: "pesquisa e desenvolvimento", does: "bens, serviços e processos novos e melhores" },
  { k: 'operations', does: "fazer os bens ou prestar os serviços" },
  { k: 'accounting', does: "acompanhar gastos e ganhos; demonstrações financeiras" },
  { k: 'finance', does: "obter e gerir fundos; estratégias a partir de dados financeiros" },
  { k: "recursos humanos", does: "recrutar, treinar e avaliar funcionários" },
];
export const OUTSOURCE = "o envio e o armazenamento, a uma empresa de fulfillment (logística)";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "polidas e gravadas à mão", per: 15, cost: 26, workers: 1 },
  { k: "produção em massa", how: "uma linha automatizada", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["matérias-primas", 'components', 'factory', 'warehouse', "centro de distribuição", "loja de varejo", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "um tufão fecha o porto do fornecedor de aço" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "Fornecedor A (no exterior)", cost: 3.1, defect: 0.5, lead: 21, risk: "tempestades e atrasos no porto" },
  { k: "Fornecedor B (no mesmo estado)", cost: 3.8, defect: 0.2, lead: 5, risk: "uma fábrica, pouca capacidade de reserva" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
