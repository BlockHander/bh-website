// Motor learning: every number the pages quote and the figure draws. The theory is the textbook's (skill and ability,
// classification continua, the information processing model, Hick's law, the multi-store model of memory, Fitts and
// Posner's stages, practice, transfer, feedback, learning curves, Nideffer's attentional styles). Hick's constants,
// scatter sizes, practice plans and curves are hypothetical or illustrative, and the text says so.
export const frac = x => x - Math.floor(x);
export const smooth = (a, b, u) => { const t = Math.min(Math.max((u - a) / (b - a), 0), 1); return t * t * (3 - 2 * t); };
export const f = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n);
export const RUN = { ability: 16, classify: 24, ipm: 8, hick: 16, memory: 12, stages: 18, practice: 16, transfer: 12, feedback: 8, curves: 20, selective: 8, nideffer: 16 };
export const STILL = { ability: 1, classify: 2.6, ipm: 3, hick: 13, memory: 5, stages: 9, practice: 9, transfer: 9, feedback: 6, curves: 3, selective: 4, nideffer: 2 };
export const clk = (s, key) => s.reduced ? STILL[key] : s.c;
export const U = (s, key) => frac(clk(s, key) / RUN[key]);
export const cycle = (s, key, n) => { const c = clk(s, key) % RUN[key], d = RUN[key] / n, k = Math.min(Math.floor(c / d), n - 1); return { k, u: (c - k * d) / d }; };

// ---------- skill and ability ----------
export const ABILITIES = ["Coordenação", "Balança", "Tempo de reação", "Potência", "Velocidade", "Flexibilidade", "Destreza manual", "Força"];
export const SKILLS = [
  { name: "Saque no tênis", uses: [0, 1, 3, 5] },
  { name: "Parada de mão", uses: [1, 5, 7] },
  { name: "Largada de sprint", uses: [2, 3, 4] },
  { name: "Tiro com arco", uses: [1, 6, 7] },
];

// ---------- classification continua: 0 is the left end, 1 the right ----------
export const CONTINUA = [
  { key: 'env', name: "Ambiente", ends: ['open', 'closed'], is: "quanto o ambiente muda enquanto a habilidade é executada" },
  { key: 'org', name: "Continuidade", ends: ['discrete', 'continuous'], mid: 'serial', is: "início e fim claros, uma cadeia, ou sem início e fim claros" },
  { key: 'mus', name: "Músculos", ends: ['gross', 'fine'], is: "grandes grupos musculares, ou movimentos pequenos e precisos" },
  { key: 'pace', name: "Ritmo", ends: ["ritmo imposto externamente", 'self-paced'], is: "quem controla o ritmo: o ambiente ou o executante" },
];
export const CSKILLS = [
  { name: "Golpe de troca de bolas no tênis", at: [0.15, 0.15, 0.3, 0.15] },
  { name: "Putt no golfe", at: [0.9, 0.05, 0.8, 0.95] },
  { name: "Salto triplo", at: [0.85, 0.5, 0.12, 0.85] },
  { name: "Nado crawl", at: [0.75, 0.95, 0.1, 0.7] },
  { name: "Driblar um defensor", at: [0.05, 0.75, 0.3, 0.2] },
  { name: "Arremesso de dardo", at: [0.95, 0.05, 0.9, 0.95] },
];

// ---------- the information processing model (Welford's, simplified) ----------
export const IPM = [
  { key: 'input', name: "Entrada", is: "os sentidos captam o estímulo: visão, audição, tato, propriocepção" },
  { key: 'perception', name: "Percepção", is: "a atenção seletiva filtra o que importa; ele é reconhecido comparando com a memória" },
  { key: 'decision', name: "Tomada de decisão", is: "uma resposta é escolhida e seu programa motor é recuperado" },
  { key: 'output', name: "Saída", is: "o programa é enviado aos músculos: o movimento" },
  { key: 'feedback', name: "Feedback", is: "a informação sobre o movimento volta à entrada" },
];

// ---------- reaction time and Hick's law: RT = a + b log2 N (hypothetical constants) ----------
export const HICK = { a: 0.18, b: 0.15 };                         // s, and s per bit
export const rt = N => HICK.a + HICK.b * Math.log2(N);
export const NS = [1, 2, 4, 8];
export const MOVE = 0.12;                                        // movement time in the example (s)
export const RULER = { d: 0.20, g: 9.81 }, RULER_T = Math.sqrt(2 * RULER.d / RULER.g);   // a ruler-drop test
export const NMAX = 8;
export const hickN = u => 1 + (NMAX - 1) * smooth(0.05, 0.85, u);   // the number of choices sweeps 1 → 8

// ---------- memory: the multi-store model ----------
export const STORES = [
  { key: 'sensory', name: "Registro sensorial", holds: "tudo o que os sentidos captam", lasts: "menos de um segundo" },
  { key: 'stm', name: "Memória de curto prazo", holds: "cerca de 7 ± 2 itens", lasts: "cerca de 20–30 segundos, se não for repassado" },
  { key: 'ltm', name: "Memória de longo prazo", holds: "praticamente ilimitada", lasts: "uma vida inteira: programas motores bem aprendidos" },
];
export const STM_ITEMS = 7;

// ---------- Fitts and Posner's stages: a dart thrower's scatter shrinks (illustrative) ----------
export const STAGES = [
  { key: 'cognitive', name: "Cognitiva", sd: 6.0, is: "descobrir o que fazer: muitos erros, movimentos irregulares, precisa de demonstrações e muito feedback" },
  { key: 'associative', name: "Associativa", sd: 3.0, is: "praticando: menos erros, e menores; começa a usar o feedback intrínseco" },
  { key: 'autonomous', name: "Autônoma", sd: 1.2, is: "automático: consistente, fluente, atenção livre para a tática" },
];
export const DARTS = 12;
export const perfAt = n => 1 - Math.exp(-n / 25);                 // proportion of maximum performance after n sessions
export const SESSIONS = 100;
export const stageOf = n => n < 20 ? 0 : n < 60 ? 1 : 2;

// ---------- practice: massed against distributed (minutes) ----------
export const MASSED = { blocks: 1, work: 48, rest: 0 }, DIST = { blocks: 4, work: 12, rest: 4 };
export const total = p => p.blocks * p.work + (p.blocks - 1) * p.rest;
export const WORK_REST = DIST.work / DIST.rest;
export const PRACTICE = [
  { name: "Massiva", is: "prática longa com pouco ou nenhum descanso", when: "habilidades discretas e simples; executantes em forma, motivados e experientes" },
  { name: "Distribuída", is: "prática interrompida por descanso ou outra atividade", when: "habilidades contínuas, complexas ou cansativas; iniciantes" },
  { name: "Fixa (exercício)", is: "o mesmo movimento repetido em um ambiente estável", when: "habilidades fechadas: um lance livre, uma tacada de golfe" },
  { name: "Variável", is: "a habilidade praticada em condições variáveis", when: "habilidades abertas: passar em situação de jogo; constrói esquemas" },
  { name: "Total", is: "a habilidade praticada de uma só vez", when: "habilidades contínuas e rápidas que não podem ser divididas: uma estrela (roda)" },
  { name: "Parcial (e todo–parte–todo)", is: "subrotinas praticadas separadamente e depois reunidas", when: "habilidades seriadas complexas com partes separáveis: um saque de tênis, um salto triplo" },
];

// ---------- transfer: a learning curve for skill B, with positive or negative transfer from skill A (illustrative) ----------
export const TRANSFER = [
  { key: 'pos', name: "Positivo", shift: 0.22, is: "aprender uma habilidade ajuda outra: o jogo de pés do badminton para o squash" },
  { key: 'zero', name: "Zero", shift: 0, is: "sem efeito: natação e tiro com arco" },
  { key: 'neg', name: "Negativo", shift: -0.15, is: "aprender uma habilidade atrapalha outra: o movimento de punho do squash em uma devolução de direita no tênis" },
];
export const tcurve = (shift, n) => Math.min(Math.max(0.06 + shift * Math.exp(-n / 18) + 0.9 * (1 - Math.exp(-n / 15)) - 0.06 * Math.exp(-n / 15), 0), 1);

// ---------- feedback: a putt, with knowledge of results and of performance ----------
export const PUTT = { dist: 3.0, short: 0.18, face: 2 };          // m to the hole; m short; degrees open at impact (hypothetical)
export const PUTT_ROLL = PUTT.dist - PUTT.short;
export const FEEDBACK = [
  { name: "Intrínseco", is: "dos próprios sentidos do executante, por exemplo, a sensação do taco (cinestesia)" },
  { name: "Extrínseco (aumentado)", is: "de fora: um treinador, um vídeo, um placar" },
  { name: "Conhecimento do resultado", is: "sobre o resultado: \"18 cm curto\"" },
  { name: "Conhecimento do desempenho", is: "sobre o movimento: \"a face estava aberta no impacto\"" },
  { name: "Simultâneo / terminal", is: "durante o movimento / depois dele" },
  { name: "Positivo / negativo", is: "o que foi bem feito / o que corrigir" },
];

// ---------- learning curves (performance 0–1 against practice 0–1) ----------
export const CURVES = [
  { key: 'linear', name: "Linear", fn: t => t, is: "melhora constante: rara na prática" },
  { key: 'neg', name: "Desaceleração negativa", fn: t => (1 - Math.exp(-4 * t)) / (1 - Math.exp(-4)), is: "ganhos rápidos no início que se estabilizam: habilidades simples, aprendizes rápidos" },
  { key: 'pos', name: "Aceleração positiva", fn: t => (Math.exp(3 * t) - 1) / (Math.exp(3) - 1), is: "lenta no início, depois rápida: habilidades complexas" },
  { key: 's', name: "Em forma de S", fn: t => 1 / (1 + Math.exp(-10 * (t - 0.5))) * 1.0136 - 0.0068, is: "lenta, rápida e depois estabilizando" },
  { key: 'plateau', name: "Platô", fn: t => t < 0.35 ? 0.55 * (1 - Math.exp(-6 * t)) / (1 - Math.exp(-2.1)) * (0.35 / 0.35) : t < 0.6 ? 0.55 : 0.55 + 0.45 * smooth(0.6, 1, t), is: "um trecho plano sem melhora, depois o progresso recomeça" },
];

// ---------- C.2.2 attention: selective attention, and Nideffer's two dimensions ----------
export const CUES = [
  { name: "a bola", on: true }, { name: "a raquete de quem saca", on: true }, { name: "o lançamento da bola de quem saca", on: true },
  { name: "barulho da torcida", on: false }, { name: "um flash de câmera", on: false }, { name: "o placar", on: false }, { name: "uma ave sobrevoando", on: false }, { name: "o árbitro", on: false },
];
export const NIDEFFER = [
  { key: 'be', name: "Externo amplo", width: 'broad', dir: 'external', ex: "um armador lendo a quadra inteira na transição" },
  { key: 'bi', name: "Interno amplo", width: 'broad', dir: 'internal', ex: "um treinador ou capitão planejando a tática no intervalo" },
  { key: 'ni', name: "Interno estreito", width: 'narrow', dir: 'internal', ex: "um saltador em altura ensaiando a corrida de aproximação e acalmando os nervos" },
  { key: 'ne', name: "Externo estreito", width: 'narrow', dir: 'external', ex: "um rebatedor acompanhando a bola até o taco" },
];
