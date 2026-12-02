// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. The stories come from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const story = (paras, src) => `<blockquote style="font: 16px/1.5 var(--serif); color: var(--strong); border-left: 1px solid var(--mid); padding-left: 14px; margin: 8px 0">${paras.map(p => `<p style="margin: 0 0 .5em">${p}</p>`).join('')}</blockquote><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const FABLE = story(M.FABLE, "“The Ant and the Grasshopper”, uma fábula de Esopo, recontada para o Atlas");

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Lendo histórias", sub: "personagens, enredo, tema e ponto de vista",
    body: `
      <p class="lede">Uma história tem personagens, um problema e acontecimentos que vão crescendo até um ponto de virada. Por baixo de tudo há uma mensagem sobre a vida: o tema.</p>
      ${FABLE}
      <p>A figura é o <b>enredo</b> desta história, desenhado como uma montanha. Cada bloco é uma parte, e quanto mais alto o bloco, mais tensa a história fica ali.</p>`,
    cam: cam('mountain', 11, { az: -8, el: 8, dy: 0.4 }), lit: 'mtClimax', look: {}, scene: 'mountain',
    fig: "Uma montanha da história",
  },
  {
    kicker: "2.1 · 3º–5º anos", title: "Personagens", sub: "o que eles fazem e dizem mostra quem são",
    body: `
      <p class="lede">Os <b>traços</b> de um personagem são como ele é por dentro: como brave, selfish, curious. Os escritores raramente contam. Eles mostram.</p>
      <p>Observe três tipos de evidência: o que o personagem <b>faz</b>, o que ele <b>diz</b> e o que ele <b>pensa ou sente</b>.</p>
      ${rows(['evidence', "da história"], M.TRAIT.evidence)}
      <p>Os três apontam para o mesmo lado: Ant é <b>${M.TRAIT.trait}</b>. Grasshopper ${M.OTHER.evidence[0]} e pergunta: ${M.OTHER.evidence[1]} Ele é <b>${M.OTHER.trait}</b>.</p>
      <p>Depois pergunte <b>por que</b> o personagem age assim (o seu motivo) e como as suas ações fazem a história avançar. A escolha de Grasshopper de cantar o verão inteiro é o que o deixa com fome no inverno.</p>`,
    cam: cam('traits', 10.5, { az: 6, el: 6, dx: -0.8 }), lit: 'chAnt', look: {}, scene: 'traits',
    fig: "A evidência constrói um personagem",
  },
  {
    kicker: "2.2 · 3º–5º anos", title: "Enredo", sub: "como os acontecimentos se constroem",
    body: `
      <p class="lede">O <b>enredo</b> é a cadeia de acontecimentos de uma história. Cada acontecimento leva ao próximo.</p>
      ${rows(['part', "na fábula"], M.PLOT.map(([a, b]) => [a, b]))}
      <p>O <b>clímax</b> é o ponto de virada, o momento de maior tensão. Aqui é o inverno, quando Grasshopper não tem nada para comer. Depois dele, a história vai se acalmando até a <b>resolução</b>, em que o problema se resolve.</p>
      <p>Histórias mais longas se dividem em <b>capítulos</b>. Cada capítulo se apoia nos anteriores, assim como cada bloco se apoia no último.</p>`,
    cam: cam('mountain', 11, { az: 8, el: 6, dy: 0.4 }), lit: 'mtEvents', look: {}, scene: 'mountain',
    fig: "O enredo, parte por parte",
  },
  {
    kicker: "2.3 · 3º–5º anos", title: "Tema e resumo", sub: "a lição por baixo dos acontecimentos",
    body: `
      <p class="lede">O <b>tema</b> é a mensagem sobre a vida que uma história ensina. O <b>assunto</b> (topic) é só aquilo de que ela trata.</p>
      <p>O assunto aqui é ${M.TOPIC}. O tema é uma frase inteira: <b>${M.THEME}</b></p>
      <p>Para achar o tema, olhe os detalhes importantes e pergunte a que lição eles levam. Na figura, três detalhes sustentam o tema como pilares:</p>
      <ul class="rules">${M.DETAILS.map(d => `<li>${d}</li>`).join('')}</ul>
      <p>Um <b>resumo</b> conta os acontecimentos mais importantes em poucas frases, em ordem, com as suas próprias palavras e sem a sua opinião:</p>
      <p><i>${M.SUMMARY}</i></p>`,
    cam: cam('theme', 11, { az: -6, el: 6, dy: 0.4 }), lit: 'thTheme', look: {}, scene: 'theme',
    fig: "Um tema sustentado por detalhes",
  },
  {
    kicker: "2.4 · 3º ao 5º ano", title: "Ponto de vista", sub: "quem está contando a história",
    body: `
      <p class="lede">O <b>narrador</b> é a voz que conta a história. O <b>ponto de vista</b> do narrador molda o que você fica sabendo.</p>
      <ul class="rules">
        <li><b>Primeira pessoa</b>: o narrador é um personagem da história e diz <i>I</i> e <i>me</i>. Você só sabe o que esse personagem sabe e sente.</li>
        <li><b>Terceira pessoa</b>: o narrador está fora da história e diz <i>he</i>, <i>she</i> e <i>they</i>. O narrador pode mostrar muitos personagens.</li>
      </ul>
      ${story([M.THIRD], "terceira pessoa")}
      ${story([M.FIRST], "o mesmo momento em primeira pessoa, contado por Grasshopper (escrito para o Atlas)")}
      <p>Quando Grasshopper conta, a escolha dele parece sensata. Por isso o leitor precisa perguntar: de quem é este ponto de vista? O seu ponto de vista pode ser diferente do de um narrador ou do de um personagem.</p>`,
    cam: cam('pov', 9.5, { az: 10, el: 10, dy: 0.2 }), lit: 'pvNarrator', look: {}, scene: 'pov',
    fig: "Um narrador fora e depois dentro",
  },
  {
    kicker: "2.5 · 3º ao 5º ano", title: "Inferências e evidências", sub: "ler nas entrelinhas",
    body: `
      <p class="lede">Uma <b>inferência</b> é um palpite inteligente. Você o faz a partir de pistas do texto mais o que você já sabe.</p>
      ${story([M.INFER.text], "escrita para o Atlas")}
      <p>O texto nunca diz que o cachorro está perdido. Mas as pistas (${M.INFER.clues.join(', ')}) mais o que você sabe (${M.INFER.know}) levam a isto: <b>${M.INFER.then}</b></p>
      <p>Quando você responde a uma pergunta sobre uma história, sustente a resposta. <b>Cite</b> as palavras exatas entre aspas, ou aponte o detalhe, e explique como ele apoia a sua resposta.</p>`,
    cam: cam('infer', 13, { az: -6, el: 4, dx: 0.6 }), lit: 'inInference', look: {}, scene: 'infer',
    fig: "Pistas mais o que você sabe",
  },
  {
    kicker: "2.6 · 3º–5º anos", title: "Comparar histórias", sub: "parecidas e diferentes",
    body: `
      <p class="lede">Duas histórias muito diferentes podem ter o mesmo tema. Compará-las mostra o que cada uma faz do seu jeito.</p>
      ${story(M.SNOW, "“The Snow Day Plan”, escrita para o Atlas")}
      <p>A figura separa as duas histórias num diagrama de Venn. A parte comum guarda o que as duas compartilham.</p>
      ${rows(['', "a fábula", "The Snow Day Plan"], [['characters', "Ant and Grasshopper", "Ava and Max"], ['setting', "a field, summer to winter", "a house, one stormy night"], ["tipo de história", "fable (animais que falam)", "realistic fiction"], ['theme', M.THEME, M.THEME]])}
      <p>Compare histórias pelos personagens, cenários, enredos e temas. Fábulas, mitos e contos populares de muitas culturas costumam ensinar as mesmas lições.</p>`,
    cam: cam('compare', 10, { az: 6, el: 4 }), lit: 'cmShared', look: {}, scene: 'compare',
    fig: "Duas histórias, um tema",
  },
];

export const PLATES = {
  mtEvents: { text: "Cada bloco é uma parte do enredo; a altura dele mostra o quanto a história está tensa ali.", facts: () => M.PLOT.map(([a, b]) => [a, b]) },
  mtClimax: { text: "O ponto de virada: o bloco mais alto.", facts: () => [['climax', M.PLOT[M.CLIMAX][1]]] },
  mtReader: { text: "O leitor percorre os acontecimentos em ordem.", facts: s => [["agora em", M.PLOT[Math.round(M.walk2(s.c))][0]]] },
  chText: { text: "As falas da história que mostram o traço de Ant.", facts: () => M.TRAIT.evidence },
  chAnt: { text: `${M.TRAIT.who}: ${M.TRAIT.trait}.`, facts: () => [['trait', M.TRAIT.trait], ["mostrado por", "ações e palavras"]] },
  chOther: { text: `${M.OTHER.who}: ${M.OTHER.trait}.`, facts: () => [['trait', M.OTHER.trait], ["mostrado por", M.OTHER.evidence[0]]] },
  chEvidence: { text: "Cada evidência leva uma parte do traço até o personagem.", facts: () => [['kinds', "faz, diz, pensa ou sente"]] },
  thDetails: { text: "Os detalhes importantes da história.", facts: () => M.DETAILS.map((d, i) => [`detail ${i + 1}`, d]) },
  thTheme: { text: "A lição a que os detalhes levam.", facts: () => [['theme', M.THEME], ['topic', M.TOPIC]] },
  pvStory: { text: "O mundo da história e seus personagens.", facts: () => [['characters', "Ant, Grasshopper"]] },
  pvNarrator: { text: "A voz que conta a história.", facts: s => [["ponto de vista", M.pov4(s.c) > 0.5 ? "primeira pessoa (I)" : "terceira pessoa (he, she)"]] },
  inClues: { text: "O que o texto diz a você.", facts: () => M.INFER.clues.map((c, i) => [`clue ${i + 1}`, c]) },
  inKnow: { text: "O que você já sabe da vida.", facts: () => [["eu sei", M.INFER.know]] },
  inInference: { text: "Pistas mais o que você sabe.", facts: () => [['inference', M.INFER.then]] },
  cmFable: { text: "A fábula.", facts: () => M.VENN.a.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmSnow: { text: "A história realista.", facts: () => M.VENN.b.map((t, i) => [['characters', 'setting', 'kind'][i], t]) },
  cmShared: { text: "O que as duas histórias compartilham.", facts: () => M.VENN.both.map((t, i) => [`shared ${i + 1}`, t]) },
};
