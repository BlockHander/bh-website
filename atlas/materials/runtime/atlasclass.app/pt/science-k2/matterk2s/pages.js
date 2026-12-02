// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const yesOf = key => M.MATS.filter(m => m[key]).map(m => m.name.toLowerCase());

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Materiais", sub: "do que as coisas são feitas",
    body: `
      <p class="lede">Tudo é feito de alguma coisa. Aquilo de que algo é feito é o seu <b>material</b>.</p>
      <p>Aqui estão ${M.MATS.length} materiais: ${M.MATS.map(m => m.name.toLowerCase()).join(', ')}.</p>
      <p>Cada um tem as suas próprias <b>propriedades</b>. É duro ou mole? Dobra? Dá para ver através dele?</p>`,
    cam: cam('open', 22, { dy: 1.2 }), lit: 'mats0', look: {}, scene: 'open',
    fig: "Cinco materiais",
  },
  {
    kicker: "7.1 · 2º ano", title: "Separar por propriedade", sub: "um teste de cada vez",
    body: `
      <p class="lede">Os cientistas separam as coisas pelas propriedades delas.</p>
      <ul class="rules">${M.TESTS.map(t => `<li>${t.q} Sim: ${yesOf(t.key).join(', ')}.</li>`).join('')}</ul>
      <p>Cada teste separa os mesmos blocos de um jeito novo.</p>`,
    cam: cam('sort', 25, { dy: 1.2 }), lit: 'blocks1', look: {}, scene: 'sort',
    fig: "Separando cinco blocos",
  },
  {
    kicker: "7.2 · 2º ano", title: "Sólidos e líquidos", sub: "mantêm a forma, ou tomam a forma",
    body: `
      <p class="lede">Um bloco é um <b>sólido</b>. Ele mantém a própria forma, onde quer que você o ponha.</p>
      <p>A água é um <b>líquido</b>. Ela toma a forma do que a guarda.</p>
      <p>Despeje ${M.WATER_ML} mL de água de um copo alto numa tigela larga. Agora ela parece baixa e larga. Mas é a mesma água, e a mesma quantidade.</p>`,
    cam: cam('liquid', 23, { dy: 1.6 }), lit: 'water2', look: {}, scene: 'liquid',
    fig: "A mesma água, duas formas",
  },
  {
    kicker: "7.3 · 2º ano", title: "O melhor material para o trabalho", sub: "teste",
    body: `
      <p class="lede">Qual material faz a melhor bola que quica? Uma turma testa três bolas.</p>
      <p>Eles soltam cada uma de ${M.DROP_CM} cm. Eles veem a que altura ela quica de volta.</p>
      <table class="data"><tr><th>bola</th>${M.BALLS3.map(b => `<td>${b.name.toLowerCase()}</td>`).join('')}</tr><tr><th>quicou (cm)</th>${M.BALLS3.map(b => `<td>${b.cm}</td>`).join('')}</tr></table>
      <p>A borracha quica mais alto. É o melhor material para uma bola que quica.</p>`,
    cam: cam('bounce', 23, { dy: 1.6, dx: -0.6 }), lit: 'ball30', look: {}, scene: 'bounce',
    fig: "Três bolas soltas",
  },
  {
    kicker: "7.4 · 2º ano", title: "Peças pequenas, coisas novas", sub: "desmonte, monte de novo",
    body: `
      <p class="lede">Aqui estão ${M.BLOCKS4} blocos numa torre.</p>
      <p>Desmonte a torre. Use os mesmos ${M.BLOCKS4} blocos para montar uma ponte.</p>
      <p>Muitas coisas grandes são feitas de peças pequenas. As mesmas peças podem ser montadas como algo novo.</p>`,
    cam: cam('build', 21, { dy: 2.2 }), lit: 'blocks4', look: {}, scene: 'build',
    fig: "Uma torre vira uma ponte",
  },
  {
    kicker: "7.5 · 2º ano", title: "Aquecer e esfriar", sub: "algumas mudanças voltam, outras não",
    body: `
      <p class="lede">O calor pode mudar um material. O frio também.</p>
      <p>Esquente um cubo de gelo, e ele derrete e vira água. Esfrie a água, e ela congela e vira gelo de novo. Essa mudança pode <b>voltar</b>.</p>
      <p>Cozinhe um ovo, e ele fica branco e firme. Esfrie-o, e ele continua cozido. Essa mudança não pode voltar.</p>`,
    cam: cam('heat', 24, { dy: 1.6 }), lit: 'ice5', look: {}, scene: 'heat',
    fig: "Gelo e um ovo, aquecidos e esfriados",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  mats0: { text: "Cada material tem as suas próprias propriedades.", facts: s => { const m = M.MATS[M.shown0(s.c)]; return [['material', m.name], ['hard?', m.hard ? 'yes' : 'no'], ['bends?', m.bends ? 'yes' : 'no'], ['see-through?', m.clear ? 'yes' : 'no']]; } },
  trays1: { text: "Sim à esquerda. Não à direita.", facts: s => [['test', M.TESTS[M.test1(s.c)].q]] },
  blocks1: { text: "Os mesmos blocos, separados de um jeito novo a cada vez.", facts: s => { const t = M.TESTS[M.test1(s.c)]; return [['test', t.q], ['yes', yesOf(t.key).join(', ')]]; } },
  cups2: { text: "Os sólidos mantêm a própria forma.", facts: () => [['glass', 'tall'], ['bowl', 'wide']] },
  water2: { text: "Um líquido toma a forma do que o guarda.", facts: s => [['amount', `${M.WATER_ML} mL`], ['in', M.pour2(s.c) > 0.5 ? "a tigela" : "o copo"]] },
  stick3: { text: "Todas as bolas são soltas da mesma altura.", facts: () => [["solta de", `${M.DROP_CM} cm`]] },
  ...Object.fromEntries(M.BALLS3.map((b, i) => [`ball3${i}`, { text: `Uma bola de ${b.name.toLowerCase()}.`, facts: () => [["solta de", `${M.DROP_CM} cm`], ["quicou de volta", `${b.cm} cm`]] }])),
  blocks4: { text: "As mesmas peças, uma nova forma.", facts: s => [['blocks', `${M.BLOCKS4}`], ['now', M.build4(s.c) > 0.5 ? "uma ponte" : "uma torre"]] },
  ice5: { text: "Derrete quando está quente. Congela quando está frio. Pode voltar.", facts: s => [['temperature', `${Math.round(M.temp5(s.c))} °C`], ["gelo derretido", `${Math.round(100 * M.melted5(s.c))}%`]] },
  egg5: { text: "Cozido para sempre. Não pode voltar.", facts: s => [['egg', M.cooked5(s.c) > 0.9 ? 'cooked' : "cru ou cozinhando"]] },
};
