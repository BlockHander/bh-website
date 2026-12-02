// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every count and year comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0.9, dz = 0, az = 0, el = 26 } = {}) => ({ target: [ST[k] + dx, dy, dz], az, el, dist });
const [A, B] = M.CHOICES2;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Ser um bom cidadão", sub: "votação, líderes e símbolos",
    body: `
      <p class="lede">Um <b>cidadão</b> é um membro de uma comunidade ou de um país.</p>
      <p>Os bons cidadãos seguem as regras, ajudam os outros e cuidam da sua comunidade.</p>
      <p>Em muitas escolas, a bandeira sobe todas as manhãs.</p>`,
    cam: cam('open', 27, { dy: 1.8, dx: 0.8 }), lit: 'flag0', look: {}, scene: 'open',
    fig: "A bandeira sobe",
  },
  {
    kicker: '6.1', title: "Um bom cidadão", sub: "honesto, justo, gentil e prestativo",
    body: `
      <p class="lede">Os bons cidadãos se importam com as outras pessoas.</p>
      <ul class="rules">
        <li><b>Honesto:</b> diga a verdade.</li>
        <li><b>Justo:</b> espere a sua vez e divida.</li>
        <li><b>Gentil:</b> ajude quem precisa.</li>
        <li><b>Responsável:</b> faça as suas tarefas e cuide das coisas.</li>
      </ul>
      <p>Um colega derrubou ${M.BOOKS1} livros. Um ajudante os pega e devolve.</p>`,
    cam: cam('help', 17, { dy: 0.5, el: 30 }), lit: 'helper1', look: {}, scene: 'help',
    fig: "Dando uma mão",
  },
  {
    kicker: '6.2', title: "Votar", sub: "uma pessoa, um voto",
    body: `
      <p class="lede">Quando um grupo precisa escolher, as pessoas podem <b>votar</b>.</p>
      <p>Cada pessoa tem <b>um</b> voto. Todos os votos valem o mesmo.</p>
      <p>Esta turma vota num bichinho da turma: ${A} ou ${B}. ${M.VOTERS2} crianças votam. ${A} recebe ${M.VOTES2[0]} votos. ${B} recebe ${M.VOTES2[1]}.</p>
      <p>A escolha com mais votos ganha: ${M.CHOICES2[M.WINNER2]}.</p>`,
    cam: cam('vote', 22, { dy: 1.6 }), lit: 'hamster2', look: {}, scene: 'vote',
    fig: `${A} ou ${B}?`,
  },
  {
    kicker: '6.3', title: "Líderes e governo", sub: "cidade, estado e país",
    body: `
      <p class="lede">Um <b>governo</b> é o grupo de pessoas que faz as leis e comanda uma cidade, um estado ou um país.</p>
      <ul class="rules">${M.LEVELS3.map(([lvl, who, where]) => `<li><b>${who}</b> lidera: ${lvl}${lvl === 'country' ? '. The president works in the White House, in Washington, D.C.' : ''}${lvl === 'state' ? `. Our country has ${M.STATES3} states` : ''}.</li>`).join('')}</ul>
      <p>O governo também oferece serviços: ruas, escolas, parques e bombeiros.</p>
      <p>Os cidadãos adultos votam para escolher esses líderes.</p>`,
    cam: cam('leaders', 31, { dy: 0.6, el: 30 }), lit: 'pin3', look: {}, scene: 'leaders',
    fig: "Quem lidera onde",
  },
  {
    kicker: '6.4', title: "Símbolos do nosso país", sub: "a bandeira e mais",
    body: `
      <p class="lede">Um <b>símbolo</b> é uma coisa que representa outra coisa.</p>
      <p>A bandeira dos Estados Unidos tem ${M.STRIPES4} listras: ${M.RED4} vermelhas e ${M.WHITE4} brancas. Elas representam as ${M.STRIPES4} colônias que viraram os primeiros estados.</p>
      <p>Ela tem ${M.STARS4} estrelas brancas sobre o azul: uma para cada um dos ${M.STARS4} estados.</p>
      <p>Outros símbolos: a águia-careca, a Estátua da Liberdade e o Sino da Liberdade.</p>`,
    cam: cam('flag', 25, { dy: 2.7, el: 8 }), lit: 'flag4', look: {}, scene: 'flag',
    fig: `${M.STRIPES4} listras, ${M.STARS4} estrelas`,
  },
  {
    kicker: '6.5', title: "Dia da Independência", sub: "o aniversário do nosso país",
    body: `
      <p class="lede">Os Estados Unidos têm um aniversário: <b>4 de julho</b>.</p>
      <p>Em 4 de julho de ${M.Y0}, líderes das ${M.STRIPES4} colônias disseram que estavam livres da Grã-Bretanha. Eles escreveram isso na <b>Declaração de Independência</b>.</p>
      <p>De ${M.Y0} a ${M.Y1} são ${M.YEARS5} anos. Em ${M.Y1}, o país faz ${M.YEARS5} anos.</p>`,
    cam: cam('july', 29, { dx: -1, dy: 0.8, el: 8 }), lit: 'now5', look: {}, scene: 'july',
    fig: `${M.Y0} a ${M.Y1}`,
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  school0: { text: "Nossa escola.", facts: () => [['flag', "fica hasteada todo dia"]] },
  pole0: { text: "A bandeira sobe pelo mastro.", facts: s => [['flag', M.raise0(s.c) > 0.95 ? "no ponto mais alto" : "subindo"]] },
  flag0: { text: "A bandeira dos Estados Unidos.", facts: () => [['stripes', `${M.STRIPES4}`], ['stars', `${M.STARS4}`]] },
  friend1: { text: "Um colega que precisa de ajuda.", facts: () => [['dropped', `${M.BOOKS1} books`]] },
  books1: { text: "Os livros que caíram.", facts: s => [['books', M.give1(s.c) > 0.99 || M.drop1(s.c) < 0.01 ? "na mão" : "no chão"]] },
  helper1: { text: "Um bom cidadão ajuda.", facts: () => [['is', "gentil e prestativo"]] },
  votes2: { text: "Um voto para cada um.", facts: s => [["votos dados", `${M.cast2(s.c)} of ${M.VOTERS2}`]] },
  fish2: { text: `Votos em ${A}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[0]}`]] },
  hamster2: { text: `Votos em ${B}.`, facts: s => [['votes', `${M.tally2(M.cast2(s.c))[1]}`]] },
  town3: { text: "O prefeito lidera uma cidade.", facts: () => [["trabalha em", M.LEVELS3[0][2]]] },
  state3: { text: "O governador lidera um estado.", facts: () => [["trabalha em", M.LEVELS3[1][2]], ['states', `${M.STATES3}`]] },
  country3: { text: "O presidente lidera o país.", facts: () => [["trabalha em", "a Casa Branca"]] },
  pin3: { text: "O líder citado agora.", facts: s => [[M.LEVELS3[M.level3(s.c)][0], M.LEVELS3[M.level3(s.c)][1]]] },
  flag4: { text: "Listras para as 13 colônias; estrelas para os 50 estados.", facts: s => [['stripes', `${M.stripes4(s.c)} of ${M.STRIPES4}`], ['stars', `${M.stars4(s.c)} of ${M.STARS4}`]] },
  line5: { text: `De ${M.Y0} a ${M.Y1}.`, facts: () => [['years', `${M.YEARS5}`]] },
  declaration5: { text: "A Declaração de Independência.", facts: () => [['adopted', `4 de julho de ${M.Y0}`]] },
  now5: { text: "Os anos desde 1776.", facts: s => [['year', `${M.year5(s.c)}`], ["anos desde", `${M.year5(s.c) - M.Y0}`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/citizenk2h.mjs
