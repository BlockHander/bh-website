// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The essay plan, the story and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Escrita informativa e narrativa", sub: "explicar com clareza e contar bem uma história",
    body: `
      <p class="lede">A escrita informativa explica um tema para que o leitor o entenda. A escrita narrativa conta uma história para que o leitor a viva.</p>
      <p>As duas dependem da ordem. Um texto informativo separa seus fatos em seções; uma história põe seus acontecimentos em sequência e decide quais momentos merecem mais palavras. A figura começa separando fatos sobre ${M.TOPIC.toLowerCase()} nas seções de um texto.</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: 0, el: 8, dist: 57 }, lit: 'topic', look: {}, scene: 'organize',
    fig: "Fatos em seções",
  },
  {
    kicker: "7.1 · 6º ano", title: "Organizar um texto informativo", sub: "uma introdução, seções, uma conclusão",
    body: `
      <p class="lede">Um texto informativo apresenta seu tema, agrupa as informações relacionadas em seções e termina com uma conclusão.</p>
      <p>O tema, ${M.TOPIC.toLowerCase()}, se divide em três seções: ${M.SECTIONS.join(', ')}. ${M.SECTIONS.map((sct, i) => `Em ${sct}: ${M.FACTS.filter(f => f.sec === i).map(f => f.text).join('; ')}.`).join(' ')}</p>
      <p>Cada seção vira um parágrafo, com uma frase tópica que diz ao leitor o que ele cobre. Títulos de seção podem ajudar em um relatório mais longo. A conclusão junta as seções: por que esses fatos importam?</p>`,
    cam: { target: [ST.organize, 0.4, 0], az: -8, el: 10, dist: 52 }, lit: 'facts', look: {}, scene: 'organize',
    fig: "Três seções",
  },
  {
    kicker: "7.2 · 7º ano", title: "Desenvolver o tema", sub: "fatos, definições, detalhes, exemplos, citações",
    body: `
      <p class="lede">Um tema é desenvolvido com apoio <b>relevante</b> de tipos diferentes.</p>
      <table class="data"><tr><th>tipo</th><th>sobre tartarugas-marinhas</th></tr>${M.SUPPORT.map(s => `<tr><td>${s.kind}</td><td>${s.ex}</td></tr>`).join('')}</table>
      <p>Use <b>linguagem precisa</b>: <i>hatchling</i>, e não “baby turtle thing”. Defina a palavra que o leitor pode não conhecer. E mantenha um estilo formal: um texto informativo explica; não conversa.</p>`,
    cam: { target: [ST.support, -0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'adding', look: {}, scene: 'support',
    fig: "Cinco tipos de apoio",
  },
  {
    kicker: "7.3 · 6º ano", title: "Contar uma história em ordem", sub: "narrador, personagens, sequência",
    body: `
      <p class="lede">Uma narrativa começa montando a situação e o narrador, depois passa pelos acontecimentos numa ordem clara.</p>
      <p>A história: ${M.STORY.map((t, i) => `(${i + 1}) ${t}`).join('; ')}.</p>
      <p>O narrador é ${M.NARRATOR}. Cada acontecimento leva ao seguinte: a etiqueta manda Maya para a Alder Lane; o número que não existe a manda a um vizinho; o vizinho a manda para a Birch Street. Uma história com causas claras dá a sensação de que vai a algum lugar.</p>`,
    cam: { target: [ST.sequence - 1, 0.6, 0], az: 0, el: 6, dist: 52 }, lit: 'narrator', look: {}, scene: 'sequence',
    fig: "Cinco acontecimentos, em ordem",
  },
  {
    kicker: "7.4 · 7º ano", title: "Ritmo, diálogo e descrição", sub: "desacelerar onde importa",
    body: `
      <p class="lede">O <b>ritmo</b> é a velocidade com que a história anda. Bons escritores resumem o comum e desaceleram nos momentos que importam.</p>
      <p>A busca pode ser contada em poucas frases. O momento da porta merece uma página: ${M.SLOW.join(', ')}. A <b>descrição</b> concreta (imagens, sons, sentimentos) e o <b>diálogo</b> desaceleram o tempo, e assim o leitor sente o momento como Maya sente.</p>
      ${q("“Scout?” the girl whispered. The dog’s whole body was shaking, and then he was in her arms, rain and all.")}
      <p>Pergunte a cada cena: é um momento para passar depressa ou para viver devagar?</p>`,
    cam: { target: [ST.pacing, 0.4, 0], az: 0, el: 8, dist: 47 }, lit: 'moment', look: {}, scene: 'pacing',
    fig: "O momento-chave, esticado",
  },
  {
    kicker: "7.5 · 8º ano", title: "Mudanças de tempo e o final", sub: "transições que movem o leitor",
    body: `
      <p class="lede">Quando uma história salta no tempo ou no lugar, uma <b>transição</b> avisa o leitor. Um salto para trás é um <b>flashback</b>.</p>
      ${M.SHIFTS.map(s => q(s.words)).join('')}
      <p>“Four years earlier” joga o leitor no passado; “Now” o traz de volta. O flashback explica por que o cachorro perdido importa tanto para Maya: ela mesma já perdeu um bicho de estimação.</p>
      <p>A <b>conclusão</b> de uma narrativa reflete sobre o que aconteceu. Não só “and then I went home”, mas o que Maya entendeu: “I never found Pepper. But I knew exactly what that girl felt, and I was glad I had knocked.”</p>`,
    cam: { target: [ST.shift, 0.2, 0], az: 0, el: 6, dist: 49 }, lit: 'bridges', look: {}, scene: 'shift',
    fig: "Para o passado e de volta",
  },
];

export const PLATES = {
  topic: { text: "O tema do texto.", facts: () => [['topic', M.TOPIC]] },
  sections: { text: "As seções: uma para cada parte do tema.", facts: () => M.SECTIONS.map((s, i) => [`section ${i + 1}`, s]) },
  facts: { text: "Fatos, cada um colocado em sua seção.", facts: () => [['facts', `${M.FACTS.length}`]] },
  subject: { text: "O tema, no centro do seu apoio.", facts: () => [['topic', M.TOPIC]] },
  kinds: { text: "Cinco tipos de apoio.", facts: () => M.SUPPORT.map(s => [s.kind, s.ex]) },
  adding: { text: "O apoio que está sendo acrescentado agora.", facts: s => { const k = M.SUPPORT[M.supportAt(M.U(s, 'support'))]; return [['kind', k.kind], ['example', k.ex]]; } },
  line: { text: "Os acontecimentos da história, em ordem.", facts: () => [['events', `${M.STORY.length}`]] },
  events: { text: "Cada acontecimento, levando ao seguinte.", facts: () => M.STORY.map((t, i) => [`${i + 1}`, t]) },
  narrator: { text: "Maya, a narradora.", facts: () => [["ponto de vista", M.NARRATOR]] },
  summarized: { text: "Acontecimentos contados depressa, em resumo.", facts: () => [] },
  moment: { text: "O momento-chave, desacelerado.", facts: () => M.SLOW.map((t, i) => [`detail ${i + 1}`, t]) },
  now: { text: "O presente da história.", facts: () => M.SHIFTS.filter(s => s.when === 'now').map(s => [s.at, s.words]) },
  past: { text: "O passado: um flashback.", facts: () => M.SHIFTS.filter(s => s.when === 'past').map(s => [s.at, s.words]) },
  bridges: { text: "Transições que levam o leitor entre os tempos.", facts: () => [['back', "“Four years earlier”"], ['forward', '“Now”']] },
  reader: { text: "Onde a história está, momento a momento.", facts: s => [["agora em", M.SHIFTS[Math.min(2, Math.floor(M.shiftU(M.U(s, 'shift'))))].at]] },
};
