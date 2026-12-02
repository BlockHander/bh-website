// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Forças e ímãs", sub: "empurrões, puxões, equilíbrio e ímãs",
    body: `
      <p class="lede">Uma <b>força</b> é um empurrão ou um puxão. As forças fazem as coisas começar a se mover, parar, ir mais rápido, ir mais devagar e mudar de direção.</p>
      <p>Na figura, dois times puxam uma corda. Enquanto os puxões são iguais, a corda fica parada. Quando uma quinta criança entra em um dos lados, a corda se move para esse lado.</p>`,
    cam: { target: [ST.tug, 1.4, 0], az: -14, el: 12, dist: 34 }, lit: 'rope1', look: {}, scene: 'tug',
    fig: "Um cabo de guerra",
  },
  {
    kicker: "1.1 · 3º ano", title: "Empurrões e puxões", sub: "toda força tem intensidade e direção",
    body: `
      <p class="lede">Toda força tem uma <b>intensidade</b> e uma <b>direção</b>. Nós a desenhamos como uma seta: a seta aponta para onde a força vai, e uma seta mais comprida quer dizer uma força mais forte.</p>
      <p>A bola rola em linha reta. Nada a desvia até que venha um empurrão de lado. O empurrão muda a <b>direção</b> dela, e ela sai rolando a cerca de ${M.TURN}°.</p>
      <p>Um empurrão na mesma direção em que a bola se move a faria ir mais rápido. Um empurrão contra o movimento a faria ir mais devagar ou parar.</p>`,
    cam: { target: [ST.push, 0.6, -1], az: -18, el: 42, dist: 30 }, lit: 'push2', look: {}, scene: 'push',
    fig: "Um empurrão desvia uma bola que rola",
  },
  {
    kicker: "1.2 · 3º ano", title: "Forças equilibradas e desequilibradas", sub: "puxões iguais se anulam; puxões diferentes movem as coisas",
    body: `
      <p class="lede">Quando as forças sobre um objeto são iguais e opostas, elas estão <b>equilibradas</b>. O objeto não começa a se mover.</p>
      <p>Aqui, todas as crianças puxam com a mesma força. ${M.LEFT} puxam para a esquerda e ${M.RIGHT} puxam para a direita: equilibradas, e a bandeira fica sobre a linha do meio.</p>
      <p>Então uma quinta criança entra no time da direita. Agora ${M.RIGHT2} puxam para a direita e só ${M.LEFT} puxam para a esquerda. As forças estão <b>desequilibradas</b>, então a corda se move para a direita.</p>
      <p>Um livro sobre uma mesa também tem forças equilibradas: a gravidade o puxa para baixo, e a mesa o empurra para cima com a mesma força.</p>`,
    cam: { target: [ST.tug, 1.6, 0], az: 0, el: 8, dist: 32 }, lit: 'forces1', look: {}, scene: 'tug',
    fig: "Quatro contra quatro, depois quatro contra cinco",
  },
  {
    kicker: '1.3 · Grade 3', title: "Movimento em um padrão", sub: "quando um movimento se repete, dá para prever",
    body: `
      <p class="lede">Alguns movimentos se repetem em um <b>padrão</b>. Se você consegue ver o padrão, consegue prever o que vem depois.</p>
      <p>Um balanço de corrente com cerca de ${M.LEN} metro de comprimento vai e volta mais ou menos uma vez a cada ${M.PERIOD} segundos. Ele desacelera em cada ponta, para por um instante e volta.</p>
      <p>Então dá para prever: ${M.PREDICT_N} oscilações levam cerca de ${M.PREDICT_T} segundos. Outros padrões que dá para prever: uma bola descendo uma rampa, uma gangorra subindo e descendo, um pião girando.</p>`,
    cam: { target: [ST.swing, 2.4, 0], az: 10, el: 6, dist: 26 }, lit: 'bob3', look: {}, scene: 'swing',
    fig: "Um balanço mantendo o ritmo",
  },
  {
    kicker: '1.4 · Grade 3', title: "Ímãs e eletricidade estática", sub: "forças que agem sem tocar",
    body: `
      <p class="lede">Um <b>ímã</b> puxa o ferro e o aço sem tocar neles. Ele não puxa madeira, plástico, papel, vidro nem alumínio.</p>
      <p>Todo ímã tem um <b>polo norte</b> e um <b>polo sul</b>. Polos opostos se <b>atraem</b> (puxam um ao outro). Polos iguais se <b>repelem</b> (empurram um ao outro). Na figura, o ímã livre desliza para perto, é virado ao contrário e é empurrado para longe.</p>
      <p>A força é maior quando os ímãs estão mais perto. Uma turma testou um ímã através de pilhas de papel (resultados inventados):</p>
      ${rows(['gap', "clipes segurados"], M.CLIPS.map(([cm, n]) => [`${cm} cm`, String(n)]))}
      <p>A <b>eletricidade estática</b> também age sem tocar. Esfregue um balão no cabelo, e o balão puxa o seu cabelo para perto dele.</p>`,
    cam: { target: [ST.magnets + 1.6, 1, 0], az: -8, el: 18, dist: 28 }, lit: 'magB4', look: {}, scene: 'magnets',
    fig: "Dois ímãs em barra",
  },
  {
    kicker: "1.5 · 3º ano", title: "Resolvendo um problema com ímãs", sub: "critérios, restrições e testes",
    body: `
      <p class="lede">Engenheiros resolvem problemas. Primeiro eles listam os <b>critérios</b> (o que o projeto precisa fazer) e as <b>restrições</b> (os limites, como custo ou materiais).</p>
      <p>Problema: a porta de um armário fica se abrindo. Uma turma planeja um fecho magnético (números inventados).</p>
      <ul class="rules">
        <li>Critérios: forte o bastante para manter a porta fechada (segura pelo menos ${M.NEED.min} clipes), mas fácil para uma criança abrir (segura no máximo ${M.NEED.max}).</li>
        <li>Restrição: custa no máximo US$ ${M.NEED.cost}.</li>
      </ul>
      ${rows(['design', 'magnet', "clipes segurados", 'cost'], M.DESIGNS.map(([n, m, k, c]) => [n, m, String(k), `$${c}`]))}
      <p>Eles testam cada modelo do mesmo jeito. Só o modelo ${M.BEST} atende a todos os critérios e à restrição.</p>`,
    cam: { target: [ST.latch + 0.6, 1.5, 0.8], az: 28, el: 18, dist: 24 }, lit: 'magnet5', look: {}, scene: 'latch',
    fig: "Um fecho magnético",
  },
];

export const PLATES = {
  floor1: { text: "O chão, com uma linha marcando o meio.", facts: () => [] },
  rope1: { text: "A corda. A bandeira vermelha mostra para que lado ela se move.", facts: s => [['moved', `${M.shift(s.c).toFixed(1)} m para a direita`]] },
  left1: { text: `${M.LEFT} crianças puxando para a esquerda, todas com a mesma força.`, facts: () => [['pullers', String(M.LEFT)]] },
  right1: { text: "O time da direita. A criança de vermelho entra na metade da brincadeira.", facts: s => [['pullers', String(M.pullsAt(s.c)[1])]] },
  forces1: { text: "Os dois puxões como setas. Setas iguais estão equilibradas. Uma seta vermelha aparece quando um lado é mais forte.", facts: s => { const [l, r] = M.pullsAt(s.c); return [['left', String(l)], ['right', String(r)], ['forces', l === r ? 'balanced' : 'unbalanced']]; } },
  floor2: { text: "Um chão plano. Nada nele desvia a bola.", facts: () => [] },
  ball2: { text: "A bola continua rolando em linha reta até que uma força mude seu movimento.", facts: () => [["desviada pelo empurrão", `${M.TURN}°`]] },
  path2: { text: "O caminho dela: uma linha reta, uma curva onde veio o empurrão e depois outra linha reta.", facts: () => [] },
  push2: { text: "O empurrão, de lado. A direção dele define para que lado a bola vira.", facts: () => [] },
  motion2: { text: "A seta azul mostra para onde a bola está se movendo.", facts: () => [] },
  frame3: { text: "A estrutura do balanço mantém o alto da corrente parado.", facts: () => [] },
  bob3: { text: `Um balanço com corrente de ${M.LEN} m. Ele mantém o mesmo ritmo todas as vezes.`, facts: s => [["uma oscilação", `cerca de ${M.PERIOD} s`], ["oscilações até agora", String(M.swingsDone(s.c))]] },
  ends3: { text: "As duas pontas do balanço. Ele para por um instante em cada uma.", facts: () => [["afastado da vertical", `${M.AMP}°`]] },
  table4: { text: "Uma mesa lisa, para o ímã poder deslizar.", facts: () => [] },
  magA4: { text: "Um ímã em barra segurado parado. O polo norte (vermelho) fica virado para a direita.", facts: () => [] },
  magB4: { text: "Um ímã livre para deslizar. Sul de frente para o norte: ele é puxado para perto. Virado ao contrário, norte de frente para o norte: é empurrado para longe.", facts: s => [["polos de frente um para o outro", M.attracts(s.c) ? "S e N" : "N e N"], ['force', M.attracts(s.c) ? 'attract' : 'repel']] },
  force4: { text: "A força magnética sobre o ímã livre. Ela é maior quando os ímãs estão mais perto.", facts: () => M.CLIPS.map(([cm, n]) => [`distância de ${cm} cm`, `${n} clips`]) },
  cabinet5: { text: "Um armário cuja porta não ficava fechada.", facts: () => [] },
  magnet5: { text: `O ímã do fecho, modelo ${M.BEST}: forte o bastante para segurar a porta e fácil de abrir.`, facts: () => { const d = M.DESIGNS.find(x => x[0] === M.BEST); return [["clipes segurados", String(d[2])], ['cost', `$${d[3]}`]]; } },
  door5: { text: "A porta. Uma placa de aço na borda dela é puxada pelo ímã.", facts: s => [['door', M.doorOpen(s.c) < 0.02 ? 'shut' : 'open']] },
};
