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
export const CANVAS = ["Organización", "Operaciones", "Cliente", "Producto", "Mercado", 'Finance/Accounting'];
export const DELIV = [
  { on: 2, k: "problema del cliente validado", topic: '1.1, 1.4' },
  { on: 3, k: "idea de producto", topic: '1.4' },
  { on: 0, k: "declaración de visión", topic: '1.5' },
  { on: 0, k: "declaración de misión", topic: '1.5' },
  { on: 1, k: "plan de la cadena de suministro", topic: '1.8' },
  { on: 4, k: "plan de ventaja competitiva", topic: '1.2' },
  { on: 4, k: "análisis PESTEL", topic: '1.3' },
];
export const delivNow = c => turn(c, DELIV.length);
export const CANVAS_STILL = 20;   // with reduced motion (and on the cover) the canvas holds six cards placed, not STILL's three

// ---------- 1.1 whom to serve: three groups of potential customers, each with its own problem ----------
export const GROUPS = [
  { k: "estudiantes que llevan una botella en la mochila", short: 'students', need: "las botellas gotean sobre los libros", n: 6, served: true },
  { k: 'runners', short: 'runners', need: "las botellas pesan demasiado para llevarlas", n: 5, served: false },
  { k: "oficinistas", short: "oficinistas", need: "las bebidas se entibian antes del mediodía", n: 5, served: false },
];
// a parent buys the bottle (the customer); a child uses it (the consumer)
export const BUYER = { customer: "un padre", consumer: "el hijo del padre" };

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
  { k: "un producto básico", eg: "granjas de trigo", rivals: 9, how: "productos idénticos: se gana produciendo al costo más bajo", entry: "entra con facilidad" },
  { k: "rivales diferenciados", eg: "cafeterías", rivals: 6, how: "se gana mostrando que un producto es mejor: calidad, rasgos, servicio, precio, mercadotecnia", entry: "entra con un producto distinto" },
  { k: "barreras de entrada", eg: "medicamentos patentados", rivals: 3, how: "patentes, regulaciones, proveedores escasos, altos costos de arranque, escala", entry: "las barreras lo detienen" },
  { k: "un monopolio", eg: "la empresa de agua de un pueblo", rivals: 1, how: "un solo vendedor de un producto único, que protege sus barreras", entry: "no puede entrar" },
];
export const BARRIERS = ["propiedad intelectual (patentes)", "regulaciones que limitan a los rivales", "acceso limitado a proveedores", "altos costos de arranque", "precios bajos por la gran escala"];
export const mktNow = c => turn(c, MARKETS.length);
export const PATENT_YEARS = 20;   // a US utility patent runs 20 years from its filing date (35 U.S.C. 154)

// ---------- 1.3 PESTEL: six outside forces on Kestrel (hypothetical examples); +1 an opportunity, −1 a threat ----------
export const PESTEL = [
  { f: "Políticos", ex: "la ciudad prohíbe las botellas de plástico de un solo uso en las escuelas", s: 1 },
  { f: "Económicos", ex: "la inflación sube el precio del acero inoxidable", s: -1 },
  { f: "Sociales", ex: "los estudiantes llevan botellas todo el día como tendencia de estilo de vida", s: 1 },
  { f: "Tecnológicos", ex: "las tiendas en línea llegan a los estudiantes en cualquier lugar", s: 1 },
  { f: "Ambientales", ex: "los clientes quieren productos reutilizables y reciclables", s: 1 },
  { f: "Legales", ex: "las normas de seguridad para el contacto con alimentos exigen probar cada tapa nueva", s: -1 },
];
export const pestelNow = c => turn(c, PESTEL.length);

// ---------- 1.3 evaluating a market: a farm-to-table restaurant scores two towns, −2 (a risk) to +2 (attractive) ----------
export const TOWNS = ["Millbrook", "Eastport"];
export const SCORES = [
  { f: "Políticos", a: 1, b: 0, why: ["una subvención estatal por comprar a granjas locales", "ningún programa en un sentido ni en otro"] },
  { f: "Económicos", a: -1, b: 2, why: ["ingresos más bajos en los hogares", "ingresos altos, bajo desempleo"] },
  { f: "Sociales", a: 2, b: -1, why: ["comensales que valoran los alimentos cultivados localmente", "una cultura de comida rápida"] },
  { f: "Tecnológicos", a: 0, b: 1, why: ["internet y apps de entrega promedio", "internet rápido, todas las apps de entrega"] },
  { f: "Ambientales", a: 2, b: -1, why: ["granjas a menos de diez millas, una larga temporada de cultivo", "tierras de cultivo a dos horas"] },
  { f: "Legales", a: -1, b: 0, why: ["permisos de restaurante lentos", "permisos comunes"] },
];
export const TOTAL = [sum(SCORES.map(r => r.a)), sum(SCORES.map(r => r.b))];   // 3 and 1
export const scoreNow = c => turn(c, SCORES.length);

// ---------- 1.4 the risk of a new product: Kestrel's launch costs, against two possible first years ----------
export const LAUNCH = [
  { k: 'physical', what: "moldes y herramental", v: 6000 },
  { k: 'human', what: "trabajo de diseño y contratación", v: 3000 },
  { k: 'financial', what: "intereses y comisiones de un préstamo de arranque", v: 600 },
];
export const FIXED = sum(LAUNCH.map(r => r.v));                    // $9,600
export const MARGIN = VAL.price - VAL.cost;                        // $15 a bottle toward the launch costs
export const COVER = FIXED / MARGIN;                               // 640 bottles to cover them
export const CASES = [{ k: "un buen primer año", units: 900 }, { k: "un primer año lento", units: 400 }];
export const result = units => units * MARGIN - FIXED;            // +$3,900 or −$3,600
export const caseNow = c => turn(c, CASES.length);
export const INCENTIVES = ["utilidades futuras", "la satisfacción de resolver un problema", "la oportunidad de perseguir una pasión"];

// ---------- 1.4 design thinking: validate the problem, build an MVP, test it (hypothetical surveys) ----------
export const STAGES = ["observar, entrevistar, encuestar", "definir el problema", "lluvia de ideas, bocetos, prototipo", "mostrar un MVP", "reunir comentarios"];
export const INTERVIEW = { n: 40, yes: 26, bar: 0.5 };           // 26 of 40 had a bottle leak in a bag last month
export const MVP = { n: 30, yes: 18, bar: 0.4, what: "un boceto y un modelo impreso en 3D de la tapa" };   // 18 of 30 would buy at $24
export const share = r => r.yes / r.n;
export const stageAt = c => STAGES.length * runU(c);              // a token travels the loop once a run

// ---------- 1.5 vision: core values, core competencies, and which opportunity to pursue ----------
export const VALUES = ['creativity', 'excellence', 'transparency', 'empathy', 'reliability'];
export const COMPETENCIES = ['innovation', "servicio al cliente", 'communication', "conducta ética", 'efficiency'];
export const OWN = [0, 4];   // Kestrel's own: innovation (its lid design) and efficiency
// the opportunities Kestrel weighs: which competency each draws on (−1: none Kestrel has)
export const OPPS = [
  { k: "una tapa a prueba de fugas que encaja en botellas de otras marcas", uses: 0 },
  { k: "abrir un café", uses: -1 },
  { k: "pedidos al mayoreo de botellas de equipo para escuelas", uses: 4 },
];
export const oppNow = c => turn(c, OPPS.length);
export const VISION = "Un mundo donde todo estudiante pueda llevar agua a cualquier parte sin pensarlo dos veces.";
export const MISSION = "Kestrel diseña botellas aislantes y a prueba de fugas para estudiantes, las vende en línea y en tiendas de los campus, y construye cada una para que dure años.";

// ---------- 1.5 goals: a business, a social enterprise and a nonprofit, one year each (hypothetical) ----------
export const ORGS = [
  { k: 'business', who: CO, rev: 480000, cost: 400000, to: "sus dueños" },
  { k: "empresa social", who: "un café que capacita y contrata a jóvenes que salen del sistema de cuidado tutelar", rev: 300000, cost: 270000, to: "sus dueños, con su meta social cumplida mediante la contratación" },
  { k: 'nonprofit', who: "un banco de alimentos", rev: 250000, cost: 235000, to: "reinvertido en el banco de alimentos, por ley" },
];
export const NP_SOURCES = [['grants', 100000], ['donations', 90000], ["cuotas de programas", 60000]];   // the food bank's $250,000
export const PROFIT = ORGS.map(o => o.rev - o.cost);              // 80,000; 30,000; 15,000
export const LIFT = 20000;                                         // revenue up, or costs down, by this much
export const orgNow = c => turn(c, ORGS.length);

// ---------- 1.6 an ethical dilemma: 2,000 lids, 1 in 50 of them faulty; recall, or sell and say nothing ----------
export const LIDS = { n: 2000, bad: 1 / 50, each: 7 };
export const BAD = LIDS.n * LIDS.bad;                              // 40 bottles would leak
export const RECALL = LIDS.n * LIDS.each;                          // $14,000 to replace every lid
export const STAKE = [
  { k: 'owners', in: true }, { k: 'managers', in: true }, { k: 'employees', in: true },
  { k: 'customers', in: false }, { k: "agencias gubernamentales", in: false }, { k: "miembros de la comunidad", in: false },
];
// each response's benefit (+) or harm (−) to each group, in the order above (a judgment, −3 to +3)
export const OPTIONS = [
  { k: "retirar y reemplazar las tapas, y explicar por qué", v: [-2, -1, 0, 3, 1, 1] },
  { k: "vender el lote y atender las quejas conforme lleguen", v: [1, 0, -1, -3, -2, -1] },
];
export const NET = OPTIONS.map(o => sum(o.v));                     // +2 and −6
export const optNow = c => turn(c, OPTIONS.length);

// ---------- 1.7 the four forms of business organization ----------
export const FORMS = [
  { k: "empresa unipersonal", short: "empresa unipersonal", owners: 1, shield: false, control: "el dueño", funding: 1 },
  { k: 'partnership', short: 'partnership', owners: 2, shield: false, control: "los socios", funding: 1.5 },
  { k: "sociedad de responsabilidad limitada (LLC)", short: 'LLC', owners: 3, shield: true, control: "los dueños (miembros)", funding: 2 },
  { k: 'corporation', short: 'corporation', owners: 12, shield: true, control: "los accionistas, mediante un consejo electo", funding: 5 },
];
export const formNow = c => turn(c, FORMS.length);

// ---------- 1.7 roles and departments: a founder's many hats, then an organization chart ----------
export const HATS = ['CEO', 'marketer', "desarrollador de productos", "gerente financiero", "gerente de operaciones"];
export const DEPTS = [
  { k: "ventas y mercadotecnia", does: "investigación de mercado, estrategia de ventas, marcas, relaciones con los clientes" },
  { k: "investigación y desarrollo", does: "bienes, servicios y procesos nuevos y mejores" },
  { k: 'operations', does: "fabricar los bienes o prestar los servicios" },
  { k: 'accounting', does: "seguimiento de gastos e ingresos; estados financieros" },
  { k: 'finance', does: "obtener y administrar fondos; estrategias a partir de datos financieros" },
  { k: "recursos humanos", does: "reclutar, capacitar y evaluar a los empleados" },
];
export const OUTSOURCE = "el envío y el almacenamiento, a una empresa de logística";
export const deptNow = c => turn(c, DEPTS.length);
// the chart grows over a run: the founder alone, the executive and the board, then the departments one by one
export const orgG = c => { const u = runU(c); return { hats: 1 - smooth(0.16, 0.22, u), top: smooth(0.2, 0.3, u), depts: DEPTS.map((_, i) => smooth(0.3 + 0.07 * i, 0.36 + 0.07 * i, u)), out: smooth(0.78, 0.84, u), end: smooth(0.92, 0.99, u) }; };

// ---------- 1.8 production: an artisan bench and a mass-production line (hypothetical figures) ----------
export const MAKE = [
  { k: 'artisan', how: "pulida y grabada a mano", per: 15, cost: 26, workers: 1 },
  { k: "producción en masa", how: "una línea automatizada", per: 1200, cost: 9, workers: 8 },
];
export const DAYS = 20;   // working days in a month

// ---------- 1.8 the supply chain for a good, and choosing a supplier ----------
export const CHAIN = ["materias primas", 'components', 'factory', 'warehouse', "centro de distribución", "tienda minorista", 'customer'];
export const LEG_DAYS = [9, 4, 6, 2, 3, 1];   // days on each leg (hypothetical); a disruption adds DELAY on one leg
export const DELAY = { leg: 0, days: 14, what: "un tifón cierra el puerto del proveedor de acero" };
export const TRANSIT = sum(LEG_DAYS);           // 25 days, door to door
export const SUPPLIERS = [
  { k: "Proveedor A (en el extranjero)", cost: 3.1, defect: 0.5, lead: 21, risk: "tormentas y retrasos en el puerto" },
  { k: "Proveedor B (dentro del estado)", cost: 3.8, defect: 0.2, lead: 5, risk: "una sola planta, poca capacidad de reserva" },
];
// scaling (1.8.C.1): a higher-capacity line, where revenue rises by more than cost
export const SCALE = { before: { units: 20000, rev: 480000, cost: 400000 }, after: { units: 45000, rev: 1080000, cost: 850000 } };
// a parcel travels the chain twice a run: first without trouble, then held on the disrupted leg; s is its place, 0–6
export function parcelAt(c) {
  const { k, u } = turn(c, 2), n = CHAIN.length - 1, d = DELAY.leg;
  const s = k === 0 ? n * smooth(0.05, 0.8, u) : (d + 0.5) * smooth(0.05, 0.12, u) + (n - d - 0.5) * smooth(0.5, 0.82, u);
  return { k, u, s, held: k === 1 && u > 0.12 && u < 0.5, fade: smooth(0, 0.04, u) * (1 - smooth(0.9, 1, u)) };
}
