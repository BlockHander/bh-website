// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const ev = M.EVENTS;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Enredo, conflito e personagem", sub: "como uma história é construída e o que a move",
    body: `
      <p class="lede">Uma história é uma cadeia de acontecimentos. Algo pressiona um personagem, a pressão aumenta e alguma coisa tem de ceder.</p>
      <p>Este capítulo acompanha um conto curto, “The Kite”. Nadia, de doze anos, constrói um papagaio com os planos do avô, que já morreu, e o solta na festa da cidade. A figura coloca cada acontecimento da história dela em papel quadriculado, tão alto quanto a tensão que ele carrega.</p>`,
    cam: { target: [ST.arc, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "O arco do enredo de “The Kite”",
  },
  {
    kicker: "1.1 · 6º ano", title: "O arco do enredo", sub: "exposição, ação crescente, clímax, ação decrescente, desfecho",
    body: `
      <p class="lede">A maioria das histórias passa por cinco etapas. Juntas, elas formam o <b>arco do enredo</b>.</p>
      <p>A <b>exposição</b> apresenta os personagens e o cenário: ${ev[0].what}. Na <b>ação crescente</b>, as complicações aumentam a tensão: ${ev[1].what}, depois ${ev[2].what}, depois ${ev[3].what}.</p>
      <p>O <b>clímax</b> é o ponto de virada, o momento de maior tensão, em que o conflito principal se decide: ${ev[M.CLIMAX].what}. Na <b>ação decrescente</b>, a história trata do que o clímax causou: ${ev[5].what}. O <b>desfecho</b> amarra as pontas: ${ev[6].what}.</p>
      <p>As alturas na figura são uma leitura, não uma medida. Os leitores podem discordar sobre o quanto um momento é tenso, mas o clímax é onde o resultado se decide.</p>`,
    cam: { target: [ST.arc, 0, 0], az: -12, el: 8, dist: 44 }, lit: 'climax', look: {}, scene: 'arc',
    fig: "Cinco etapas, sete acontecimentos",
  },
  {
    kicker: "1.2 · 6º ano", title: "Conflito", sub: "a luta que move o enredo",
    body: `
      <p class="lede">Um <b>conflito</b> é uma luta entre forças opostas. Sem conflito, nada acontece.</p>
      <p>Um conflito <b>externo</b> coloca o personagem contra algo de fora: outra pessoa (<b>personagem contra personagem</b>), uma força da natureza (<b>personagem contra a natureza</b>) ou uma lei, um costume ou um grupo (<b>personagem contra a sociedade</b>). Um conflito <b>interno</b> é uma luta dentro da mente do próprio personagem (<b>personagem contra si mesmo</b>).</p>
      <p>Nadia enfrenta os quatro. ${M.CONFLICTS.map(c => `Em ${c.kind}, ${c.what}.`).join(' ')} A maioria das histórias tem um conflito principal, aquele que o clímax resolve. Em “The Kite”, é Nadia contra o vento e contra a própria dúvida.</p>`,
    cam: { target: [ST.conflict, 0.5, -1], az: 18, el: 14, dist: 40 }, lit: 'nadia', look: {}, scene: 'conflict',
    fig: "Quatro tipos de conflito",
  },
  {
    kicker: "1.3 · 7º ano", title: "Como os elementos da história interagem", sub: "cenário, personagem e enredo se moldam uns aos outros",
    body: `
      <p class="lede">As partes de uma história não são separadas. O cenário pode causar acontecimentos, os acontecimentos podem mudar os personagens, e as escolhas dos personagens conduzem o enredo.</p>
      <p>Em “The Kite”, o cenário é ${M.ELEMENTS.setting}. ${M.LINKS.map(l => `${l.how[0].toUpperCase()}${l.how.slice(1)}.`).join(' ')}</p>
      <p>Para explicar uma interação, nomeie os dois elementos e a mudança: não apenas “a história se passa numa colina”, mas “o vento da colina <i>causa</i> o mergulho que põe Nadia à prova”. Palavras como <i>causa</i>, <i>força</i>, <i>leva a</i> e <i>muda</i> mostram a ligação.</p>`,
    cam: { target: [ST.interact, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'links', look: {}, scene: 'interact',
    fig: "Cenário, personagem, enredo",
  },
  {
    kicker: "1.4 · 6º ano", title: "Como os personagens mudam", sub: "personagens dinâmicos e estáticos, e seus motivos",
    body: `
      <p class="lede">Um personagem <b>dinâmico</b> muda de forma importante durante a história. Um personagem <b>estático</b> continua o mesmo.</p>
      <p>No começo, Nadia duvida de si mesma e do papagaio antiquado. No fim, ela confia no próprio julgamento. A mudança acontece no clímax, quando ela age seguindo o conselho do avô. Ela é dinâmica.</p>
      <p>A Mrs. Ortiz, a juíza severa do festival, é tão severa no fim quanto no começo. Ela é estática. Um personagem estático não é mais fraco: o padrão fixo dela é o que dá valor à vitória de Nadia.</p>
      <p>Para acompanhar uma mudança, compare o que o personagem diz, faz e pensa no começo com as mesmas coisas no fim, e procure o acontecimento que causou a diferença. Pergunte também o que o personagem quer. O <b>motivo</b> de Nadia é honrar o avô, e por isso ela arrisca seguir o conselho dele.</p>`,
    cam: { target: [ST.change - 1, -0.8, 0], az: -6, el: 10, dist: 44 }, lit: 'nadia2', look: {}, scene: 'change',
    fig: "Confiança e rigor, do começo ao fim",
  },
  {
    kicker: "1.5 · 8º ano", title: "Diálogo e incidentes", sub: "falas que movem a história, revelam um personagem ou forçam uma escolha",
    body: `
      <p class="lede">Um bom diálogo trabalha. Uma fala pode <b>impulsionar a ação</b>, <b>revelar um personagem</b> ou <b>provocar uma decisão</b>.</p>
      ${M.PARAS.map(ix => q(ix.map(i => M.DIALOGUE[i]).join(' '))).join('')}
      <p>${M.ROLES.map(r => `Uma fala ${r.role}: ${r.why}.`).join(' ')}</p>
      <p>Quando você explicar o que uma fala faz, cite-a e depois diga o que muda por causa dela: o que está em jogo, o que sabemos sobre um personagem ou o que o personagem faz em seguida.</p>`,
    cam: { target: [ST.dialogue, 0, 0], az: 0, el: 5, dist: 46 }, lit: 'roles', look: {}, scene: 'dialogue',
    fig: "Três funções de uma fala de diálogo",
  },
];

export const PLATES = {
  board: { text: "Papel quadriculado para a história: onde cai cada acontecimento e quão tenso ele é (uma leitura).", facts: () => [['stages', M.PARTS.join(', ')]] },
  events: { text: "Os acontecimentos de “The Kite”, cada um tão alto quanto sua tensão.", facts: () => [['events', `${ev.length}`]] },
  climax: { text: "O clímax: o ponto de virada, em que o conflito principal se decide.", facts: () => [['event', ev[M.CLIMAX].what]] },
  reader: { text: "Até onde o leitor chegou na história.", facts: s => { const k = M.eventAt(M.readAt(M.U(s, 'arc'))); return [['stage', k < 0 ? "a abertura" : ev[k].part]]; } },
  nadia: { text: "Nadia, a protagonista: todos os conflitos pressionam por cima dela.", facts: s => [['now', M.CONFLICTS[M.conflictAt(M.U(s, 'conflict'))].kind]] },
  cc: { text: "Theo, o rival dela: um conflito com outra pessoa.", facts: () => [['type', 'external']] },
  cs: { text: "A dúvida dela: um conflito dentro da própria mente.", facts: () => [['type', 'internal']] },
  cn: { text: "O vento: um conflito com a natureza.", facts: () => [['type', 'external']] },
  cy: { text: "A regra do festival e a multidão por trás dela: um conflito com a sociedade.", facts: () => [['type', 'external']] },
  elements: { text: "Cenário e enredo, dois dos elementos da história.", facts: () => [['setting', M.ELEMENTS.setting], ['plot', M.ELEMENTS.plot]] },
  who: { text: "O personagem, moldado pelo cenário e pelo enredo, e moldando o enredo por sua vez.", facts: () => [['character', M.ELEMENTS.character]] },
  links: { text: "Um elemento mudando outro.", facts: s => { const L = M.LINKS[M.linkAt(M.U(s, 'interact'))]; return [['link', `${L.from} → ${L.to}`]]; } },
  timeline: { text: "A história do começo ao fim, uma parada para cada acontecimento.", facts: () => [['events', `${ev.length}`]] },
  nadia2: { text: "A confiança de Nadia (uma leitura): baixa até o clímax, alta depois dele.", facts: s => [['now', M.level(M.NADIA, M.changeAt(M.U(s, 'change'))).toFixed(1)], ["começo → fim", `${M.NADIA[0]} → ${M.NADIA.at(-1)}`]] },
  ortiz: { text: "O rigor da Mrs. Ortiz: o mesmo em todas as paradas.", facts: () => [["começo → fim", `${M.ORTIZ[0]} → ${M.ORTIZ.at(-1)}`]] },
  passage: { text: "O mergulho em “The Kite”, contado quase todo em diálogo.", facts: () => [['lines', `${M.DIALOGUE.length}`]] },
  roles: { text: "Três funções que uma fala de diálogo pode ter.", facts: s => { const r = M.ROLES[M.roleAt(M.U(s, 'dialogue'))]; return [["esta fala", r.role]]; } },
};
