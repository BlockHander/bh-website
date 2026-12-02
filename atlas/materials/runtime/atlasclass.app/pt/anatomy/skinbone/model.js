// Skin, bones and joints: every number the pages quote and the figure draws. Anatomy is the textbook's (OpenStax
// Anatomy and Physiology 2e, ch. 5–9): the layers of the skin, 206 bones (80 axial, 126 appendicular), the joint
// classes, the rule of nines. Each scene reads one clock (seconds); with reduced motion each holds STILL.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const RUN = { longbone: 20, skin: 16, burns: 24, osteon: 12, remodel: 16, skeleton: 12, joints: 8 };
export const STILL = { longbone: 3, skin: 6, burns: 9, osteon: 4, remodel: 5, skeleton: 2, joints: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- a long bone, its parts lit one by one ----------
export const BONE = [
  { key: 'diaphysis', name: "Diáfise", does: "o corpo do osso: um tubo de osso compacto em volta da cavidade medular" },
  { key: 'epiphysis', name: "Epífises", does: "as duas extremidades: osso esponjoso por dentro de uma casca fina de osso compacto" },
  { key: 'plate', name: "Placas epifisárias", does: "cartilagem hialina onde o osso cresce em comprimento; uma linha quando o crescimento termina" },
  { key: 'cavity', name: "Cavidade medular", does: "o oco da diáfise, preenchido no adulto com medula amarela (gordurosa)" },
  { key: 'cartilage', name: "Cartilagem articular", does: "cartilagem hialina que reveste as extremidades onde elas encontram outros ossos" },
  { key: 'periosteum', name: "Periósteo", does: "a membrana resistente por fora, com os vasos e os nervos" },
];

export const SKIN_WEEKS = 4;                            // the stratum corneum is replaced in about 4 weeks (OpenStax 5.1)
// ---------- the skin's layers, top down ----------
export const STRATA = [
  { key: 'corneum', name: "Estrato córneo", is: "células mortas e achatadas, cheias de queratina, que descamam da superfície" },
  { key: 'lucidum', name: "Estrato lúcido", is: "uma camada transparente, só na pele espessa das palmas e das plantas" },
  { key: 'granulosum', name: "Estrato granuloso", is: "células se achatando e se enchendo de queratina; elas morrem aqui" },
  { key: 'spinosum', name: "Estrato espinhoso", is: "células unidas por desmossomos (“espinhosas”); células dendríticas para a imunidade" },
  { key: 'basale', name: "Estrato basal", is: "uma fileira de células-tronco em divisão, com melanócitos e células de Merkel" },
];
export const LAYERS = [
  { key: 'epidermis', name: "Epiderme", is: "epitélio estratificado pavimentoso queratinizado, sem vasos sanguíneos" },
  { key: 'dermis', name: "Derme", is: "tecido conjuntivo: fibras colágenas e elásticas, vasos, nervos, glândulas, folículos" },
  { key: 'hypodermis', name: "Hipoderme", is: "abaixo da pele propriamente dita: gordura e tecido conjuntivo frouxo, que a fixam" },
];

// ---------- burns: the rule of nines, % of body surface (adult) ----------
export const NINES = [
  { key: 'head', name: "Cabeça e pescoço", pc: 9 },
  { key: 'armR', name: "Braço direito", pc: 9 },
  { key: 'armL', name: "Braço esquerdo", pc: 9 },
  { key: 'front', name: "Frente do tronco", pc: 18 },
  { key: 'back', name: "Costas do tronco", pc: 18 },
  { key: 'legR', name: "Perna direita", pc: 18 },
  { key: 'legL', name: "Perna esquerda", pc: 18 },
  { key: 'perineum', name: "Períneo", pc: 1 },
];
export const NINES_TOTAL = NINES.reduce((a, r) => a + r.pc, 0);
export const DEGREES = [
  { name: "Primeiro grau (superficial)", reaches: "só a epiderme: vermelha, dolorida, sem bolhas (uma queimadura solar)" },
  { name: "Segundo grau (espessura parcial)", reaches: "a epiderme e parte da derme: bolhas, muita dor" },
  { name: "Terceiro grau (espessura total)", reaches: "atravessa a derme: branca ou carbonizada, pouca dor (terminações nervosas destruídas)" },
];
// the regions burned in the figure's case, added up as it goes (hypothetical)
export const CASE = ['armR', 'front', 'head'];
export const casePc = n => CASE.slice(0, n).reduce((a, k) => a + NINES.find(r => r.key === k).pc, 0);

// ---------- bone cells ----------
export const CELLS = [
  { key: 'osteoblast', name: "Osteoblastos", does: "constroem o osso: depositam matriz que depois se calcifica" },
  { key: 'osteocyte', name: "Osteócitos", does: "células ósseas maduras nas lacunas; mantêm a matriz e percebem a tensão" },
  { key: 'osteoclast', name: "Osteoclastos", does: "grandes, multinucleados; dissolvem o osso (reabsorção)" },
];
export const LAMELLAE = 5;

// ---------- remodeling: a pit dug by an osteoclast, then refilled by osteoblasts ----------
export const remU = u => ({ dig: smooth(0.05, 0.4, u), fill: smooth(0.5, 0.92, u) });
export const remStep = u => u < 0.05 ? "superfície óssea em repouso" : u < 0.45 ? "o osteoclasto reabsorve o osso: cálcio liberado no sangue" : u < 0.5 ? "o osteoclasto sai" : u < 0.95 ? "os osteoblastos depositam matriz nova" : "a cavidade é preenchida de novo";
export const CA_PC = 99;                                // % of the body's calcium stored in bones and teeth (NIH Office of Dietary Supplements)

// ---------- the skeleton ----------
export const BONES = { total: 206, axial: 80, appendicular: 126 };
export const AXIAL = [['skull', 22], ["ossículos da audição", 6], ['hyoid', 1], ["coluna vertebral", 26], ["caixa torácica (costelas e esterno)", 25]];
export const APPEND = [["cíngulos do membro superior", 4], ["membros superiores", 60], ["cíngulo do membro inferior", 2], ["membros inferiores", 60]];

// ---------- joints ----------
export const JOINTS = [
  { name: "Fibrosa", bound: "tecido conjuntivo denso, sem cavidade", moves: "quase imóvel (sinartrose)", ex: "suturas do crânio" },
  { name: "Cartilagínea", bound: "cartilagem, sem cavidade", moves: "pouco móvel (anfiartrose)", ex: "discos intervertebrais, sínfise púbica" },
  { name: "Sinovial", bound: "uma cavidade articular cheia de líquido dentro de uma cápsula", moves: "muito móvel (diartrose)", ex: "joelho, ombro, cotovelo" },
];
export const SYNOVIAL = [['hinge', "um eixo", "cotovelo, joelho"], ['pivot', "rotação em torno de um eixo", "atlas sobre o áxis (balançar a cabeça dizendo “não”)"], ['ball-and-socket', "todos os eixos", "ombro, quadril"],
  ['condyloid', "dois eixos", "punho (radiocarpal)"], ['saddle', "dois eixos", "base do polegar"], ['plane', 'gliding', "entre os carpos"]];
export const FLEX = 120;                                 // degrees of flexion the figure's knee swings through
export const flexAt = u => FLEX * Math.sin(Math.PI * u) ** 2;
