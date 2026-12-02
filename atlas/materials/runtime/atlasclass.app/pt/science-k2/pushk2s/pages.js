// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const H = M.HEIGHTS5;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Empurrões e puxões", sub: "o que faz as coisas se moverem",
    body: `
      <p class="lede">Um carrinho está parado. Ele não vai se mexer sozinho.</p>
      <p>Dê um <b>empurrão</b> nele. Ele se afasta de você.</p>
      <p>Dê um <b>puxão</b> nele. Ele vem na sua direção.</p>
      <p>Empurrões e puxões fazem as coisas se moverem. Também podem parar as coisas e fazê-las virar.</p>`,
    cam: cam('open', 29, { dy: 1.4, dx: -0.8 }), lit: 'force0', look: {}, scene: 'open',
    fig: "Um empurrão e um puxão",
  },
  {
    kicker: "1.1 · Educação Infantil", title: "Start e stop", sub: "um empurrão pode fazer os dois",
    body: `
      <p class="lede">A bola está parada. Nada a move.</p>
      <p>Um empurrão a faz rolar. Ela rola para onde o empurrão vai.</p>
      <p>Depois, um empurrão para o outro lado a faz parar.</p>
      <p>Uma coisa parada continua parada até um empurrão ou um puxão movê-la.</p>`,
    cam: cam('startstop', 25, { dy: 1.2, dx: 0.3 }), lit: 'push1', look: {}, scene: 'startstop',
    fig: "Pôr uma bola em movimento e pará-la",
  },
  {
    kicker: "1.2 · Educação Infantil", title: "Fraco e forte", sub: "qual é a força do empurrão?",
    body: `
      <p class="lede">Duas bolas recebem dois empurrões.</p>
      <p>A bola de cima recebe um empurrão fraco. Ela rola ${M.SOFT2} passos.</p>
      <p>A bola de baixo recebe um empurrão forte. Ela rola ${M.HARD2} passos.</p>
      <p>Um empurrão mais forte faz uma coisa ir mais <b>rápido</b> e mais <b>longe</b>.</p>`,
    cam: cam('strength', 32, { dy: 1.2, dx: -0.2 }), lit: 'hard2', look: {}, scene: 'strength',
    fig: "Um empurrão fraco e um empurrão forte",
  },
  {
    kicker: "1.3 · Educação Infantil", title: "Dar meia-volta", sub: "um empurrão pode mudar o caminho",
    body: `
      <p class="lede">A bola rola em direção a uma parede.</p>
      <p>Ela bate na parede. A parede empurra de volta. Agora a bola rola para o outro lado.</p>
      <p>Um empurrão pode mudar a <b>direção</b> em que uma coisa se move.</p>`,
    cam: cam('direction', 23, { dy: 1.2, dx: -0.2 }), lit: 'wall3', look: {}, scene: 'direction',
    fig: "Uma bola que volta ao bater na parede",
  },
  {
    kicker: "1.4 · Educação Infantil", title: "Pá!", sub: "quando duas coisas se tocam",
    body: `
      <p class="lede">Uma bola rolando bate num bloco parado.</p>
      <p>A bola empurra o bloco. O bloco anda ${M.SLIDE4} passos.</p>
      <p>O bloco também empurra a bola. A bola para.</p>
      <p>Quando as coisas batem, elas se empurram.</p>`,
    cam: cam('bump', 24, { dy: 1.2, dx: -0.2 }), lit: 'block4', look: {}, scene: 'bump',
    fig: "Uma bola bate num bloco",
  },
  {
    kicker: "1.5 · Educação Infantil ao 2º ano", title: "Teste sua ideia", sub: "qual rampa chega à meta?",
    body: `
      <p class="lede">A bola precisa rolar além da meta. A meta fica a ${M.GOAL5} passos.</p>
      <p>Uma turma testa uma rampa ${H.length} vezes: ${H.join(', ')} blocos de altura. Eles contam os passos a cada vez.</p>
      <table class="data"><tr><th>blocos de altura</th>${H.map(h => `<td>${h}</td>`).join('')}</tr><tr><th>passos rolados</th>${H.map(h => `<td>${M.dist5(h)}</td>`).join('')}</tr></table>
      <p>Uma rampa mais alta faz a bola ir mais rápido e mais longe. Só a rampa de ${H.find(M.reaches5)} blocos passa da meta.</p>
      <p>Experimente. Conte. Depois escolha a ideia que <b>funciona</b>.</p>`,
    cam: cam('ramp', 33, { dy: 1.6, dx: -1.6 }), lit: 'goal5', look: {}, scene: 'ramp',
    fig: "Uma rampa testada em três alturas",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  you0: { text: "Você faz o empurrão e o puxão.", facts: s => [['now', M.phase0(s.c)]] },
  cart0: { text: "O carrinho só se move quando é empurrado ou puxado.", facts: s => [["passos desde o início", `${Math.round(M.cart0(s.c))}`]] },
  force0: { text: "Um empurrão o afasta. Um puxão o traz para perto de você.", facts: s => [['now', M.phase0(s.c)]] },
  ball1: { text: "Parada até ser empurrada. Rolando até ser empurrada de novo.", facts: s => [['ball', M.moving1(s.c) ? 'rolling' : 'still']] },
  push1: { text: "Este empurrão põe a bola para rolar.", facts: () => [['push', "o caminho em que ela rola"]] },
  stop1: { text: "Este empurrão vai contra o rolar. Ele para a bola.", facts: () => [['push', "no outro sentido"], ['rolled', `${M.STOP1} steps`]] },
  soft2: { text: "Um empurrão fraco: devagar e não vai longe.", facts: () => [['steps', `${M.SOFT2}`]] },
  hard2: { text: "Um empurrão forte: rápido e vai longe.", facts: () => [['steps', `${M.HARD2}`]] },
  ball3: { text: "A mesma bola, indo e voltando.", facts: s => [['going', M.goingOut3(s.c) ? "em direção à parede" : 'back']] },
  wall3: { text: "A parede empurra de volta e faz a bola dar meia-volta.", facts: () => [["passos até a parede", `${M.WALL3}`]] },
  ball4: { text: "A bola rolando empurra o bloco e para.", facts: () => [['rolled', `${M.GAP4} steps`]] },
  block4: { text: "A batida empurra o bloco parado. Ele se move.", facts: () => [['slid', `${M.SLIDE4} steps`]] },
  ramp5: { text: "Rampa mais alta, bola mais rápida.", facts: s => [["blocos de altura", `${H[M.trial5(s.c)]}`], ["passos rolados", `${M.dist5(H[M.trial5(s.c)])}`]] },
  ball5: { text: "Solte do alto a cada vez. Sem empurrão.", facts: s => [["passos rolados", `${M.dist5(H[M.trial5(s.c)])}`]] },
  goal5: { text: `A bola precisa rolar além de ${M.GOAL5} passos.`, facts: () => H.map(h => [`${h} block${h > 1 ? ((globalThis.document?.documentElement.lang ?? 'en').startsWith('en') ? 's' : '') : ''}`, M.reaches5(h) ? "além dela" : 'short']) },
};
