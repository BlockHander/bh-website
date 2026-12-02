// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.6, dz = 0, az = 0, el = 34 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Eu e a minha escola", sub: "grupos, regras e revezamento",
    body: `
      <p class="lede">Você é uma pessoa. Você também faz parte de uma turma.</p>
      <p>Esta turma tem ${M.KIDS0} crianças e uma professora. A criança vermelha sou <b>eu</b>.</p>
      <p>Quando quero falar, levanto a mão.</p>`,
    cam: cam('open', 22, { dz: 0.4 }), lit: 'me0', look: {}, scene: 'open',
    fig: "Minha sala de aula",
  },
  {
    kicker: '1.1', title: "Eu faço parte de grupos", sub: "de mim até a minha comunidade",
    body: `
      <p class="lede">Um <b>grupo</b> é um conjunto de pessoas que estão juntas.</p>
      <p>Eu estou em muitos grupos. Cada um é maior que o anterior.</p>
      <ul class="rules">${M.GROUPS1.map(g => `<li>${g}</li>`).join('')}</ul>
      <p>Todos de um grupo ajudam, não só o líder.</p>`,
    cam: cam('groups', 27, { dz: -0.6, el: 46 }), lit: 'me1', look: {}, scene: 'groups',
    fig: "Eu e os grupos ao meu redor",
  },
  {
    kicker: '1.2', title: "Por que temos regras", sub: "as regras nos mantêm seguros e justos",
    body: `
      <p class="lede">Uma <b>regra</b> diz o que devemos fazer.</p>
      <p>As regras nos mantêm <b>seguros</b>. As regras ajudam a ser <b>justos</b>.</p>
      <p>Aqui a regra é: andar em fila, um de cada vez. Assim ninguém é empurrado na porta.</p>`,
    cam: cam('door', 25, { az: -20 }), lit: 'line2', look: {}, scene: 'door',
    fig: "Um de cada vez",
  },
  {
    kicker: '1.3', title: "Regras em muitos lugares", sub: "na escola, em casa, na rua",
    body: `
      <p class="lede">Há regras em muitos lugares, não só na escola.</p>
      <ul class="rules">
        <li><b>Em casa:</b> guarde seus brinquedos.</li>
        <li><b>No parque:</b> espere a sua vez no escorregador.</li>
        <li><b>Na rua:</b> os carros param na placa de pare. As pessoas atravessam na faixa de pedestres.</li>
      </ul>
      <p>As regras de uma cidade ou de um país inteiro se chamam <b>leis</b>.</p>`,
    cam: cam('street', 23, { el: 38 }), lit: 'stop3', look: {}, scene: 'street',
    fig: "Pare, depois atravesse",
  },
  {
    kicker: '1.4', title: "Quem está no comando", sub: "os líderes nos ajudam a seguir as regras",
    body: `
      <p class="lede">Algumas pessoas estão <b>no comando</b>. Elas têm um trabalho a fazer.</p>
      <ul class="rules">${M.LEADERS4.map(([who, where, job]) => `<li>O <b>${who}</b> está no comando de ${where}. O ${who} ${job}.</li>`).join('')}</ul>
      <p>Nós as ouvimos. Elas ajudam a nos manter seguros.</p>`,
    cam: cam('charge', 26, { el: 30 }), lit: 'guard4', look: {}, scene: 'charge',
    fig: "Quem está no comando, e onde",
  },
  {
    kicker: '1.5', title: "Esperar a vez de falar", sub: "ouvir, depois falar",
    body: `
      <p class="lede">Em um grupo, nós esperamos a nossa <b>vez</b> de falar.</p>
      <p>Uma criança segura o bastão da fala e fala. Todas as outras ouvem. Depois o bastão passa para a próxima criança.</p>
      <p>Os amigos podem pensar coisas diferentes. Tudo bem. Nós ouvimos e somos gentis.</p>`,
    cam: cam('circle', 19, { el: 44 }), lit: 'stick5', look: {}, scene: 'circle',
    fig: "Ao redor da roda",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  room0: { text: "A sala de aula é um lugar para aprender juntos.", facts: () => [['children', `${M.KIDS0}`], ['teachers', '1']] },
  kids0: { text: "Todos da turma.", facts: () => [['children', `${M.KIDS0}`], ['rows', `${M.ROWS0}`]] },
  me0: { text: "Uma criança: eu. Eu levanto a mão para falar.", facts: s => [['hand', M.hand0(s.c) > 0.5 ? 'up' : 'down']] },
  teacher0: { text: "A professora ajuda a turma a aprender.", facts: () => [["no comando de", "a turma"]] },
  me1: { text: "O menor grupo sou só eu.", facts: () => [['people', '1']] },
  family1: { text: "Minha família: as pessoas com quem eu moro.", facts: () => [['group', 'family']] },
  class1: { text: "Minha turma: meus colegas e minha professora.", facts: () => [['group', 'class']] },
  school1: { text: "Minha escola: todas as turmas juntas.", facts: () => [['group', 'school']] },
  town1: { text: "Minha comunidade: as pessoas que moram e trabalham perto de mim.", facts: () => [['group', 'community']] },
  door2: { text: "Só uma criança passa de cada vez.", facts: s => [['through', `${M.through2(s.c)} of ${M.LINE2}`]] },
  line2: { text: "A regra: andar em fila, um de cada vez.", facts: s => [["em fila", `${M.LINE2}`], ['through', `${M.through2(s.c)}`]] },
  road3: { text: "A faixa de pedestres mostra onde atravessar.", facts: () => [["atravessar na", "faixa de pedestres"]] },
  stop3: { text: "Uma placa de pare é uma regra para os motoristas.", facts: () => [['drivers', 'stop']] },
  car3: { text: "O carro para e espera.", facts: s => [['car', M.stopped3(s.c) ? 'stopped' : 'moving']] },
  walkers3: { text: "Olhe para os dois lados. Atravesse quando os carros pararem.", facts: () => [['children', `${M.CROSSERS3}`]] },
  teacher4: { text: M.LEADERS4[0][2] + '.', facts: () => [["no comando de", M.LEADERS4[0][1]]] },
  principal4: { text: M.LEADERS4[1][2] + '.', facts: () => [["no comando de", M.LEADERS4[1][1]]] },
  guard4: { text: M.LEADERS4[2][2] + '.', facts: s => [['sign', M.paddle4(s.c) > 0.5 ? "cima: pare" : 'down']] },
  circle5: { text: "Um fala. Os outros ouvem.", facts: () => [['children', `${M.CIRCLE5}`]] },
  stick5: { text: "O bastão da fala passa pela roda.", facts: s => [['turn', `${M.speaker5(s.c) + 1} of ${M.CIRCLE5}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/schoolk2h.mjs
