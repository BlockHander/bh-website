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
  { k: 'planning', what: "fijar metas y elegir cómo alcanzarlas", eg: "una meta de abrir un noveno café en dos años" },
  { k: 'organizing', what: "organizar personas, dinero y equipo para llevar a cabo el plan", eg: "asignar al nuevo local un gerente, un presupuesto y un turno de tostado" },
  { k: 'leading', what: "dirigir y motivar a las personas hacia la meta", eg: "explicar el plan al personal y capacitar al equipo nuevo" },
  { k: 'evaluating', what: "medir los resultados frente a la meta y corregir el rumbo", eg: "comparar las ventas mensuales del café con su meta" },
];
export const RESOURCES = ['human', 'financial', 'physical'];
export const funcNow = c => turn(c, FUNCS.length);

// ---------- 4.1 managers at every level: an organization chart (who reports to whom) ----------
export const ORG = {
  top: "Director ejecutivo",
  depts: [
    { k: "Operaciones", head: "gerente de operaciones", sup: ["supervisor de la tostadora", "supervisor de turno del café"] },
    { k: "Marketing", head: "gerente de mercadotecnia", sup: ["responsable de redes sociales", "representante de ventas"] },
    { k: "Finanzas", head: "gerente de finanzas", sup: ["supervisor de cuentas"] },
    { k: "Recursos humanos", head: "gerente de RR. HH.", sup: ['recruiter'] },
  ],
  mission: "un gran café, tostado cerca de casa",
};
export const deptNow = c => turn(c, ORG.depts.length);

// ---------- 4.1 leadership and communication: the stakeholders a manager talks with ----------
export const STAKE = ['supervisors', 'colleagues', 'employees', 'lenders', 'investors', 'customers', "el público"];
export const LEAD_SKILLS = ["articular la visión y la misión", "formar equipos productivos", "negociar conflictos", "motivar a las personas"];
export const TALK_SKILLS = ["expresar las ideas con claridad", "comunicar de forma persuasiva", "escuchar con empatía", "interpretar la retroalimentación y responder a ella"];
export const stakeNow = c => turn(c, STAKE.length);

// ---------- 4.1 core competencies: the work, who does it, and what is outsourced ----------
export const TASKS = [
  { k: "tostar café", who: 'roasters', comp: "arte del tostado y control de calidad", out: false },
  { k: "atender a los clientes", who: 'baristas', comp: "preparación de bebidas y servicio al cliente", out: false },
  { k: 'marketing', who: "equipo de mercadotecnia", comp: "promoción y redes sociales", out: false },
  { k: "vender a oficinas", who: "representante de ventas", comp: "negociación y gestión de cuentas", out: false },
  { k: "administrar las finanzas", who: "equipo de finanzas", comp: "contabilidad y elaboración de presupuestos", out: false },
  { k: 'payroll', who: "una empresa externa de nómina", comp: "no es una competencia central: se subcontrata", out: true },
  { k: "reparto en vehículo", who: "una empresa de mensajería", comp: "no es una competencia central: se subcontrata", out: true },
];
export const TRAINING = ["educación postsecundaria", 'apprenticeships', "capacitación en el puesto", "capacitación en línea", "educación continua"];
export const taskNow = c => turn(c, TASKS.length);

// ---------- 4.1 work arrangements and pay: weekly pay against output, a hypothetical week ----------
export const ARRANGE = ["tiempo completo", "medio tiempo", 'temporary', 'contract'];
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
  { k: "seguro de salud", v: 7000 },
  { k: "aportación equivalente a la jubilación", v: 2000 },
  { k: "cuenta de ahorro para la salud", v: 1000 },
  { k: "seguro de discapacidad", v: 500 },
  { k: "reembolso de matrícula", v: 2500 },
];
export const COMP_TOTAL = COMP.reduce((a, b) => a + b.v, 0);                           // 63,000
export const BENEFITS = COMP_TOTAL - COMP[0].v;                                        // 13,000
export const PTO_DAYS = 15;
// replacing a manager who leaves: recruiting, training, and output lost while the new one learns
export const REPLACE = [{ k: 'recruiting', v: 4000 }, { k: 'training', v: 6000 }, { k: "productividad perdida", v: 8000 }];
export const REPLACE_TOTAL = REPLACE.reduce((a, b) => a + b.v, 0);                     // 18,000
// keeping one: a 5% raise and a $1,000 bonus
export const KEEP = [{ k: "aumento salarial (5%)", v: 0.05 * COMP[0].v }, { k: 'bonus', v: 1000 }];
export const KEEP_TOTAL = KEEP.reduce((a, b) => a + b.v, 0);                           // 3,500
export const INTANGIBLE = ['autonomy', "horario o lugar flexible", "reconocimiento y recompensas", "horarios flexibles", "una cultura laboral positiva"];

// ---------- 4.2 the KPI dashboard: one KPI for each kind of goal, against its target ----------
export const DASH = [
  { k: 'customer', kpi: "calificación de satisfacción", v: 4.4, target: 4.5, max: 5, fmt: v => `${v.toFixed(1)} de 5` },
  { k: 'market', kpi: "participación de mercado", v: 0.12, target: 0.10, max: 0.2, fmt: v => pc(v) },
  { k: 'operations', kpi: "entregas a tiempo", v: 0.94, target: 0.95, max: 1, fmt: v => pc(v) },
  { k: 'finance', kpi: "margen de utilidad bruta", v: 0.65, target: 0.64, max: 1, fmt: v => pc(v) },
];
export const dashNow = c => turn(c, DASH.length);
export const met = d => d.v >= d.target;

// ---------- 4.2 financial KPIs: last year and this year ----------
// cash flow is the year's net change in cash: this year it is negative because Juniper paid for a second roaster
export const FIN = [
  { yr: "el año pasado", rev: 2000000, cogs: 760000, opex: 1060000, cash: 150000 },
  { yr: "este año", rev: 2400000, cogs: 840000, opex: 1320000, cash: -60000 },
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
  { k: "margen de utilidad bruta", v: FIN[1].gpm, last: FIN[0].gpm, ind: 0.68, up: true, fmt: v => pc(v) },
  { k: "entregas a tiempo", v: ON_TIME, last: 0.96, ind: 0.92, up: true, fmt: v => pc(v) },
  { k: "retención de clientes", v: RETAIN, last: 0.70, ind: 0.75, up: true, fmt: v => pc(v) },
  { k: "costo de adquisición de clientes", v: CAC, last: 10, ind: 15, up: false, fmt: v => usd(v), max: 20 },
];
export const beats = (b, ref) => (b.up ? b.v > ref : b.v < ref);
export const benchNow = c => turn(c, BENCH.length);

// ---------- 4.3 strategy: a goal, the strategy to reach it, its tactics, and the data that steer it ----------
export const GOAL = { from: FIN[1].opm, to: 0.12, years: 2 };
export const STRAT = "aumentar las ventas de café en grano a oficinas, que dejan un margen mayor que las bebidas del café";
export const TACTICS = ["contratar a un segundo representante de ventas", "ofrecer a las oficinas una suscripción mensual", "dar a probar café en las jornadas de puertas abiertas de las oficinas", "entregar dos veces por semana en una ruta fija"];
export const DATA = ["desempeño financiero", 'customers', 'competitors', "tendencias del mercado"];
export const tacNow = c => turn(c, TACTICS.length);

// ---------- 4.3 PACED: Juniper's decision ----------
export const PACED = [
  { k: "Problema", what: "Las filas de la mañana en los cafés son tan largas que los clientes se van sin comprar." },
  { k: "Alternativas", what: "A: abrir un noveno café cerca. B: lanzar pedidos anticipados por app con entrega a domicilio." },
  { k: "Criterios", what: "retorno sobre la inversión, marca y misión, riesgo operativo, efecto en el personal" },
  { k: "Evaluación", what: "Califica cada alternativa en cada criterio, con la evidencia." },
  { k: "Decisión", what: "Elige una y explica por qué; luego dale seguimiento con KPI." },
];
export const pacedAt = c => 5 * smooth(0.02, 0.86, runU(c)) * (1 - smooth(0.92, 0.995, runU(c)));

// ---------- 4.3 criteria: ROI = additional profit ÷ cost of the investment ----------
export const ALT = [
  { k: 'A', name: "un noveno café", cost: 400000, profit: 80000 },
  { k: 'B', name: "pedidos y entregas por app", cost: 150000, profit: 36000 },
].map(a => ({ ...a, roi: a.profit / a.cost }));                                         // 20%, 24%
export const CRIT_KINDS = [
  ['financial', "retorno sobre la inversión, costo, utilidad, ventas totales"],
  ['market', "competitividad: ¿le quita clientes a los rivales?"],
  ['operational', "riesgo en la cadena de suministro, capacidad, entregas"],
  ['organizational', "el efecto en los empleados"],
];

// ---------- 4.3 weighing: a weighted decision matrix, the weights shifting from one manager's view to another's ----------
// scores 1–5 (5 best; for risk, 5 = least risky)
export const CRIT = ["retorno sobre la inversión", "marca y misión", "bajo riesgo operativo", "efecto en el personal"];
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
  { k: "rivalidad competitiva", short: 'rivalry', v: 5, why: "decenas de cafés que venden bebidas casi iguales; poco poder sobre los precios",
    strong: "muchos competidores directos, productos equivalentes, poco poder sobre los precios", weak: "pocos competidores, productos diferenciados, poder sobre los precios" },
  { k: "amenaza de nuevos entrantes", short: "nuevos entrantes", v: 4, why: "un café solo necesita un contrato de arrendamiento y una máquina de espresso: barreras de entrada bajas",
    strong: "barreras de entrada bajas: los recién llegados entran con facilidad y se quedan con participación de mercado", weak: "barreras altas: grandes costos de arranque, licencias, marcas con clientes leales" },
  { k: "amenaza de sustitutos", short: 'substitutes', v: 4, why: "el café casero, las bebidas energéticas y el café de las gasolineras satisfacen la misma necesidad",
    strong: "muchas alternativas, más baratas, más fáciles de conseguir o mejores", weak: "pocas alternativas satisfacen la necesidad igual de bien" },
  { k: "poder de los clientes", short: 'customers', v: 2, why: "miles de compradores pequeños, ninguno con una gran parte de las ventas, aunque cambiar es barato",
    strong: "pocos clientes, cada uno con una gran parte de las ventas; costo de adquisición alto; costos de cambio bajos", weak: "muchos clientes pequeños; costo de adquisición bajo; costos de cambio altos" },
  { k: "poder de los proveedores", short: 'suppliers', v: 3, why: "muchos importadores de café verde, pero los lotes de especialidad y las piezas de las tostadoras vienen de pocos",
    strong: "pocos proveedores de recursos; cambiar es costoso", weak: "muchos proveedores; cambiar es barato" },
];
export const FORCE_SUM = FORCES.reduce((a, f) => a + f.v, 0);                           // 18 of 25
export const forceNow = c => turn(c, FORCES.length);

// ---------- 4.4 SWOT for Juniper ----------
// quadrant: 0 strengths, 1 weaknesses, 2 opportunities, 3 threats
export const SWOT = [
  { q: 0, k: "su propia tostadora: granos frescos, una competencia central" },
  { q: 1, k: "una sola tostadora: una avería detiene el suministro" },
  { q: 2, k: "oficinas que reabren y compran servicio de café" },
  { q: 3, k: "precios del café verde en alza tras malas cosechas" },
  { q: 0, k: "una marca local leal y conocida" },
  { q: 1, k: "fondos limitados tras comprar la segunda tostadora" },
  { q: 2, k: "una cadena rival de cafés que cierra dos locales" },
  { q: 3, k: "una cadena nacional que planea entrar al pueblo" },
];
export const QUAD = [
  { k: "Fortalezas", side: 'internal', help: true, act: "aprovechar" },
  { k: "Debilidades", side: 'internal', help: false, act: 'address' },
  { k: "Oportunidades", side: 'external', help: true, act: "capitalizar" },
  { k: "Amenazas", side: 'external', help: false, act: "responder a" },
];
export const ACTIONS = [
  "promover entre las oficinas la frescura de la tostadora",
  "contratar el servicio de una tostadora de respaldo",
  "ofrecer suscripciones a oficinas cerca de los locales cerrados",
  "fijar el precio de los granos con un contrato de suministro de un año",
];
export const PESTEL = ['political', 'economic', 'social', 'technological', 'environmental', 'legal'];
export const swotNow = c => turn(c, SWOT.length);
