// Injury: every number the pages quote and the figure draws. Injury types, healing phases and the stages of
// rehabilitation are the textbook account; return-to-sport after concussion follows the graded strategy of the
// Concussion in Sport Group (Amsterdam consensus, 2022); the acute:chronic workload ratio and its zones follow
// Gabbett (Br J Sports Med 2016). The tissue-load traces, stress–strain curves and the training diary are illustrative
// or hypothetical, and the text says so. Each scene reads one clock (seconds).
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { risk: 24, overuse: 16, soft: 12, bone: 21, knee: 8, concussion: 6, warm: 12, acwr: 20, healing: 16, rehab: 15 };
export const STILL = { risk: 1, overuse: 13, soft: 9, bone: 7.5, knee: 4.5, concussion: 2.2, warm: 9, acwr: 15.4, healing: 6, rehab: 10 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- risk factors ----------
export const RISKS = [
  { key: 'previous', kind: 'intrinsic', name: "Lesão anterior", why: "o melhor preditor isolado: tecido cicatricial, fraqueza, movimento alterado" },
  { key: 'age', kind: 'intrinsic', name: "Idade e crescimento", why: "placas de crescimento nos jovens; reparo mais lento e tecido menos elástico com a idade" },
  { key: 'imbalance', kind: 'intrinsic', name: "Desequilíbrio muscular", why: "por exemplo, isquiotibiais fracos contra quadríceps fortes" },
  { key: 'flex', kind: 'intrinsic', name: "Flexibilidade", why: "muito pouca (músculos tensos) ou demais (articulações frouxas)" },
  { key: 'fitness', kind: 'intrinsic', name: "Condicionamento e fadiga", why: "músculos cansados protegem menos as articulações e a técnica piora" },
  { key: 'align', kind: 'intrinsic', name: "Alinhamento", why: "por exemplo, pé chato, joelho valgo, diferença no comprimento das pernas" },
  { key: 'load', kind: 'extrinsic', name: "Erros de treinamento", why: "demais, cedo demais: aumentos súbitos de carga" },
  { key: 'surface', kind: 'extrinsic', name: "Superfície", why: "piso duro, irregular ou escorregadio" },
  { key: 'equip', kind: 'extrinsic', name: "Equipamento", why: "tênis gastos, equipamento de proteção mal ajustado" },
  { key: 'weather', kind: 'extrinsic', name: "Ambiente", why: "calor, frio, chuva, pouca luz" },
  { key: 'contact', kind: 'extrinsic', name: "Outros jogadores", why: "colisões, jogo faltoso, adversários de nível desigual" },
  { key: 'coach', kind: 'extrinsic', name: "Treinador e regras", why: "técnica ruim ensinada, regras não aplicadas" },
];

// ---------- HL: acute against overuse: tissue load against capacity (illustrative units) ----------
export const CAP0 = 1;                                         // the tissue's capacity, fresh
export const SPIKE = 1.45;                                     // one load far above capacity: an acute injury
export const REP = { load: 0.72, damage: 0.045, repair: 0.02, perDay: 1 };   // daily sessions; each costs more than a day repairs
export const capAfter = n => CAP0 - n * (REP.damage - REP.repair);
export const N_FAIL = Math.ceil((CAP0 - REP.load) / (REP.damage - REP.repair));   // sessions until capacity falls to the load
export const DAYS = N_FAIL + 2;
export const OVERUSE = [
  { name: "Tendinopatia", ex: "tendão de Aquiles ou patelar em corredores e saltadores" },
  { name: "Fratura por estresse", ex: "tíbia ou metatarsos após um aumento súbito da quilometragem" },
  { name: "Síndrome do estresse tibial medial", ex: "\"canelite\"" },
  { name: "Epicondilalgia lateral", ex: "\"cotovelo de tenista\"" },
];

// ---------- soft tissue ----------
export const SOFT = [
  { key: 'sprain', name: "Entorse", tissue: "ligamento (osso com osso)", ex: "um tornozelo em inversão esticando o ligamento talofibular anterior" },
  { key: 'strain', name: "Distensão", tissue: "músculo ou tendão", ex: "um posterior da coxa puxado durante um sprint" },
  { key: 'contusion', name: "Contusão", tissue: "músculo, por um golpe direto", ex: "uma \"pancada na coxa\": um joelho na coxa" },
];
export const GRADES = [
  { g: 'I', torn: 0.08, is: "estiramento, rupturas microscópicas; dor leve, articulação estável" },
  { g: 'II', torn: 0.5, is: "ruptura parcial; inchaço, hematoma, alguma perda de função" },
  { g: 'III', torn: 1, is: "ruptura completa; muitas vezes menos dor que no grau II, mas sem estabilidade nem função" },
];
export const FIBERS = 14;

// ---------- bone: fracture types ----------
export const FRACTURES = [
  { key: 'transverse', name: "Transversal", is: "reta através do osso; um golpe direto" },
  { key: 'oblique', name: "Oblíqua", is: "em ângulo através da diáfise" },
  { key: 'spiral', name: "Espiral", is: "envolve o corpo do osso; uma força de torção (pé fixo no chão, fixação de esqui)" },
  { key: 'comminuted', name: "Cominutiva", is: "três ou mais fragmentos; um impacto de alta energia" },
  { key: 'greenstick', name: "Em galho verde", is: "dobra e racha de um lado; osso jovem e flexível" },
  { key: 'avulsion', name: "Avulsão", is: "um tendão ou ligamento arranca um fragmento de osso" },
  { key: 'stress', name: "Estresse", is: "uma fissura fina por carga repetida; uma lesão por sobrecarga" },
];
export const OPEN_CLOSED = { closed: "a pele está intacta", open: "o osso rompe a pele: risco de infecção" };

// ---------- the knee: the ACL resisting the tibia sliding forward (illustrative) ----------
export const KNEE = { normal: 4, torn: 12, limit: 8 };       // mm of anterior tibial translation shown: intact, and once torn
export const transAt = u => { const p = Math.sin(Math.PI * smooth(0.05, 0.45, u)) ** 2; const torn = u > 0.3 && u < 0.86; return { mm: torn ? KNEE.torn * Math.sin(Math.PI * smooth(0.25, 0.85, u)) : KNEE.normal * p, torn }; };
export const SIDE_DIFF = 3;                                   // mm side-to-side difference taken to suggest a torn ACL
export const ACL_RISK = ["aterrissar com o joelho quase esticado", "o joelho cedendo para dentro (valgo)", "mudar de direção ou girar com o pé apoiado", "desaceleração repentina"];

// ---------- concussion ----------
export const RTS = [
  { step: 1, name: "Atividade limitada pelos sintomas", is: "atividades diárias que não pioram os sintomas" },
  { step: 2, name: "Exercício aeróbio", is: "leve, depois moderado: caminhada, bicicleta ergométrica" },
  { step: 3, name: "Exercício individual específico do esporte", is: "exercícios de corrida ou patinação longe da equipe, sem impacto na cabeça" },
  { step: 4, name: "Treinos sem contato", is: "exercícios mais intensos, passes; pode incluir treino de resistência" },
  { step: 5, name: "Treino com contato total", is: "após liberação médica" },
  { step: 6, name: "Volta ao esporte", is: "jogo normal" },
];
export const STEP_H = 24;                                     // hours, at least, at each step
export const MIN_DAYS = (RTS.length - 1) * STEP_H / 24;       // the fewest days before return to sport if every step passes
export const SIGNS = ["dor de cabeça ou \"pressão na cabeça\"", "tontura, problemas de equilíbrio", "confusão, sensação de \"estar numa névoa\"", 'nausea', "visão turva, sensibilidade à luz", "perda de consciência (em uma minoria dos casos)"];

// ---------- warm-up: muscle–tendon stretched to failure, cold and warm (illustrative curves) ----------
export const CURVES = { cold: { k: 1.0, fail: 0.62 }, warm: { k: 0.8, fail: 0.86 } };   // stiffness and strain at failure
export const stressOf = (c, x) => x > CURVES[c].fail ? NaN : CURVES[c].k * (1 - Math.exp(-3.2 * x)) * 1.4;
const area = c => { let a = 0; const n = 2000, b = CURVES[c].fail; for (let i = 0; i < n; i++) { const x = (i + 0.5) * b / n; a += stressOf(c, x) * b / n; } return a; };
export const E_COLD = area('cold'), E_WARM = area('warm'), E_GAIN = E_WARM / E_COLD - 1;
export const WARMUP = [
  { name: "Elevação da frequência cardíaca", is: "5–10 min de trabalho aeróbico leve: a frequência cardíaca, o fluxo sanguíneo e a temperatura muscular sobem" },
  { name: "Mobilidade", is: "alongamentos dinâmicos pelas amplitudes que o esporte usa" },
  { name: "Específico do esporte", is: "exercícios e arrancadas curtas em intensidade crescente" },
];

// ---------- load management: the acute:chronic workload ratio (hypothetical diary) ----------
export const SESSION = { rpe: 7, min: 90 }, SESSION_AU = SESSION.rpe * SESSION.min;   // session-RPE load, arbitrary units
export const WEEKS = [1700, 1800, 1900, 1850, 2000, 2050, 1950, 3800, 2200, 2100];       // weekly load (AU)
export const chronicAt = i => { const w = WEEKS.slice(Math.max(0, i - 3), i + 1); return w.reduce((a, b) => a + b, 0) / w.length; };
export const acwrAt = i => WEEKS[i] / chronicAt(i);
export const ZONE = { lo: 0.8, hi: 1.3, danger: 1.5 };
export const SPIKE_WEEK = WEEKS.indexOf(Math.max(...WEEKS));
export const SPIKE_ACWR = acwrAt(SPIKE_WEEK), SPIKE_CHRONIC = chronicAt(SPIKE_WEEK);
export const weekAt = u => Math.min(Math.floor(WEEKS.length * smooth(0.02, 0.9, u) * 0.9999), WEEKS.length - 1);
export const zoneOf = r => r > ZONE.danger ? "zona de perigo: risco de lesão muito maior" : r > ZONE.hi ? "acima do ponto ideal" : r >= ZONE.lo ? "ponto ideal" : "despreparado: carga insuficiente";

// ---------- interventions: first aid and the phases of healing (days, on a log axis) ----------
export const PRICE = [['P', "Proteção"], ['R', "Resto"], ['I', "Gelo"], ['C', "Compressão"], ['E', "Elevação"]];
export const POLICE = [['P', "Proteção"], ['OL', "Carga ideal"], ['I', "Gelo"], ['C', "Compressão"], ['E', "Elevação"]];
export const ICE = { min: [10, 20], every: 2 };                   // minutes of ice, every 2 hours or so, through a cloth
export const PHASES = [
  { key: 'inflam', name: "Inflamação", from: 0, peak: 1.5, to: 6, is: "o sangramento para, inchaço, dor; os glóbulos brancos removem os resíduos" },
  { key: 'prolif', name: "Reparo (proliferação)", from: 2, peak: 12, to: 42, is: "novos vasos sanguíneos; fibroblastos depositam colágeno como cicatriz" },
  { key: 'remodel', name: "Remodelação", from: 21, peak: 120, to: 365, is: "colágeno realinhado ao longo das linhas de tensão conforme a carga volta" },
];
export const LOG0 = Math.log10(0.25), LOG1 = Math.log10(365);
export const dayAt = u => 10 ** (LOG0 + (LOG1 - LOG0) * smooth(0.03, 0.92, u));
export const activity = (p, d) => d <= p.from || d >= p.to ? 0 : Math.sin(Math.PI / 2 * Math.min((Math.log(d) - Math.log(p.from || 0.25)) / (Math.log(p.peak) - Math.log(p.from || 0.25)), 1)) ** 2 * (d < p.peak ? 1 : Math.cos(Math.PI / 2 * (Math.log(d) - Math.log(p.peak)) / (Math.log(p.to) - Math.log(p.peak))) ** 2);

// ---------- rehabilitation and return to play ----------
export const STAGES = [
  { name: "Proteger", is: "controlar a dor e o inchaço; proteger o tecido em cicatrização" },
  { name: "Mobilidade", is: "recuperar a amplitude de movimento" },
  { name: "Força", is: "reconstruir força, resistência e propriocepção (pranchas de equilíbrio)" },
  { name: "Função", is: "corrida, mudanças de direção, saltos: exercícios específicos do esporte" },
  { name: "Volta ao jogo", is: "treino completo, depois competição, quando os critérios forem cumpridos" },
];
export const HOP = { injured: 1.52, healthy: 1.68 }, LSI = 100 * HOP.injured / HOP.healthy, LSI_MIN = 90;   // single-leg hop, m
export const stageAt = u => Math.min(Math.floor(STAGES.length * smooth(0.03, 0.88, u) * 0.9999), STAGES.length - 1);
