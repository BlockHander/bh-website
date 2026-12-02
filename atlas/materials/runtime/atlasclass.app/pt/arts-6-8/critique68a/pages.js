// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every fact and date comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const W = M.WORK;
const wave = { text: "A onda: um modelo de papel da composição da gravura, simplificado.", facts: () => [['color', "Azul-da-prússia"], ['shape', "uma crista se curvando com espuma que parece garras"]] };
const boats = { text: `${M.BOATS} barcos compridos e estreitos, remados com força pelas ondas.`, facts: () => [['boats', `${M.BOATS}`]] };
const fuji = { text: "Monte Fuji: o tema de toda a série e a menor coisa da imagem.", facts: () => [["tamanho na imagem", 'small'], ['place', "centro, sob a curva"]] };

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Arte entre culturas e épocas", sub: "como olhar, falar sobre e julgar qualquer obra de arte",
    body: `
      <p class="lede">Pessoas de todas as culturas e de todas as épocas fizeram arte. Olhar de perto para ela e pôr em palavras o que você vê é uma habilidade que dá para aprender.</p>
      <p>Os críticos de arte costumam trabalhar em quatro passos, sempre nesta ordem:</p>
      ${tbl(['step', "a pergunta", "o que você faz"], M.STEPS.map(([k, q, d], i) => [`${i + 1}. ${k}`, q, d]))}
      <p>A ordem importa. Se você julga primeiro (“não gostei”), para de olhar. Descrever e analisar primeiro dá evidências, e assim seu julgamento é mais do que um sentimento.</p>
      <p>Este capítulo percorre os quatro passos numa gravura famosa do Japão e depois a põe ao lado de arte de outros lugares e épocas.</p>`,
    cam: cam('steps', 46, { dy: 4, el: 8 }), lit: 'step_describe', look: {}, scene: 'steps',
    fig: "Os quatro passos",
  },
  {
    kicker: '4.1', title: "Descrever", sub: "o que está ali, e nada além disso",
    body: `
      <p class="lede">A obra: <b>${W.title}</b>, muitas vezes chamada de <b>${W.nick}</b>, de ${W.artist}, ${W.date}.</p>
      <p>Para <b>descrever</b>, liste só o que qualquer pessoa poderia ver. Ainda sem opiniões.</p>
      ${tbl(["você vê", 'details'], M.SEE)}
      <p>Repare no tamanho: cerca de ${W.cm[0]} por ${W.cm[1]} cm, maior do que uma folha de caderno. Foi feita para ser impressa muitas vezes e vendida barato, não para ficar pendurada sozinha num museu.</p>
      <p>A figura é um modelo de papel simplificado da composição da gravura, não a gravura em si.</p>`,
    cam: cam('wave', 40, { dy: 3, el: 6 }), lit: 'wave1', look: {}, scene: 'wave',
    fig: "A Grande Onda, como modelo de papel",
  },
  {
    kicker: '4.2', title: "Analisar", sub: "como os elementos e princípios são usados",
    body: `
      <p class="lede">Para <b>analisar</b>, explique como a obra está organizada, usando as palavras do Capítulo 1.</p>
      <ul class="rules"><li><b>Movimento:</b> o olho sobe pela onda, contorna a curva que parece uma garra e desce até o Fuji.</li><li><b>Escala e contraste:</b> a onda enorme contra os barcos minúsculos e a montanha minúscula.</li><li><b>Ênfase:</b> o Fuji é pequeno, mas fica perto do centro, emoldurado no vazio sob a curva.</li><li><b>Repetição:</b> a onda pequena na frente tem um pico com o formato do Fuji, um eco que liga os dois.</li><li><b>Cor:</b> uma paleta limitada de azuis, que unifica a imagem.</li></ul>
      <p>Cada ponto nomeia um elemento ou princípio e diz onde ele está. É isso que faz disso uma análise, e não apenas gostar ou não gostar.</p>`,
    cam: cam('path', 40, { dy: 3, el: 6 }), lit: 'eyepath', look: {}, scene: 'path',
    fig: "O caminho que o olho segue",
  },
  {
    kicker: '4.3', title: "Interpretar", sub: "o significado e o contexto que o explica",
    body: `
      <p class="lede">Para <b>interpretar</b>, diga o que a obra significa ou como ela faz você se sentir, e apoie isso com evidências dos dois primeiros passos.</p>
      <p>Uma interpretação: o mar é enorme e perigoso, as pessoas nos barcos são pequenas e lutam, e o Fuji fica calmo e imóvel além de tudo. O poder da natureza, contra algo que dura.</p>
      <p>O <b>contexto</b>, fatos sobre quando, onde e por que a obra foi feita, pode fortalecer uma interpretação. Mas só alguns fatos são <b>relevantes</b>:</p>
      ${tbl(['fact', "ajuda a explicar?"], M.CONTEXT.map(([t, r]) => [t, r ? 'yes' : 'no']))}
      <p>Hokusai tinha cerca de ${M.AGE[0]} anos quando a fez, e vivia em ${W.place}.</p>`,
    cam: cam('context', 48, { dy: 3, el: 10 }), lit: 'cards', look: {}, scene: 'context',
    fig: "Separando o contexto relevante",
  },
  {
    kicker: '4.4', title: "Julgar", sub: "um julgamento apoiado em critérios",
    body: `
      <p class="lede">Para <b>julgar</b>, decida se a obra é bem-sucedida e diga por quê. Bons julgamentos usam <b>critérios</b>: os padrões com que você mede.</p>
      ${tbl(['criterion', "a pergunta"], [['composition', "As partes trabalham juntas para conduzir o olho?"], ['craftsmanship', "Foi feita com habilidade e cuidado?"], ['expression', "Faz você sentir ou pensar alguma coisa?"], ['originality', "É uma ideia nova ou um jeito novo de mostrar uma ideia?"]])}
      <p>As barras mostram, como exemplo, as notas de um observador, de ${M.MAXR}; outro observador poderia dar pesos diferentes. O que torna um julgamento forte não é a nota, mas o fato de cada nota apontar de volta para uma evidência.</p>
      <p>Você pode julgar seu próprio trabalho do mesmo jeito, e é assim que os artistas revisam.</p>`,
    cam: cam('judge', 36, { dy: 2.6 }), lit: 'ratings', look: {}, scene: 'judge',
    fig: "Quatro critérios, avaliados",
  },
  {
    kicker: '4.5', title: "Entre culturas e épocas", sub: "o que a arte nos conta sobre as pessoas que a fizeram",
    body: `
      <p class="lede">A arte mostra como as pessoas viviam e o que valorizavam. Os mesmos quatro passos servem para a arte de qualquer lugar e época.</p>
      ${tbl(['work', 'where', 'when'], M.TIMELINE.map(([, n, p, d]) => [n, p, d]))}
      <p>A linha do tempo as põe em ordem, da mais antiga para a mais nova. Não está em escala: só a distância de Lascaux até a pirâmide é de mais de 12,000 anos.</p>
      <p>Cada obra responde a necessidades diferentes: um túmulo para um governante, um templo para uma deusa, uma gravura que qualquer pessoa podia comprar. Perguntar “quem fez isto, e para quem?” faz parte de interpretá-la. A arte também viaja: gravuras japonesas como ${W.nick} foram colecionadas por pintores europeus no fim dos anos 1800, e Vincent van Gogh copiou algumas delas.</p>`,
    cam: cam('time', 70, { dy: 2.6, el: 8 }), lit: 'works', look: {}, scene: 'time',
    fig: "Uma linha do tempo de obras",
  },
];

export const PLATES = {
  ...Object.fromEntries(M.STEPS.map(([k, q, d], i) => [`step_${k}`, { text: `Passo ${i + 1}, ${k}: ${q}`, facts: () => [['you', d]] }])),
  wave1: wave, wave2: wave, boats1: boats, boats2: boats, fuji1: fuji, fuji2: fuji,
  eyepath: { text: "O caminho que o olho segue, definido pela curva da onda.", facts: () => [['from', "o pé esquerdo da onda"], ['to', "Monte Fuji"]] },
  frame: { text: "O vazio sob a curva funciona como uma moldura em volta do Fuji.", facts: () => [['frames', "Monte Fuji"]] },
  trays: { text: "Duas bandejas: o contexto que ajuda a explicar o significado e o que não ajuda.", facts: () => [['relevant', `${M.CONTEXT.filter(x => x[1]).length}`], ["não é relevante", `${M.CONTEXT.filter(x => !x[1]).length}`]] },
  cards: { text: "Fatos sobre a obra, separados um de cada vez.", facts: s => { const [t, r] = M.CONTEXT[M.contextAt(s).k]; return [['fact', t], ['relevant', r ? 'yes' : 'no']]; } },
  criteria: { text: `Quatro critérios, cada um numa escala de ${M.MAXR}.`, facts: () => M.CRITERIA.map(([n]) => [n, `de ${M.MAXR}`]) },
  ratings: { text: "As notas de um observador, como exemplo de um julgamento com critérios.", facts: () => M.CRITERIA.map(([n, v]) => [n, `${v}`]) },
  timeline: { text: "Uma linha do tempo de cerca de 17,000 anos atrás até 1889, em ordem mas fora de escala.", facts: () => [['works', `${M.TIMELINE.length}`]] },
  works: { text: "Seis obras de seis culturas.", facts: s => { const [, n, p, d] = M.TIMELINE[M.timeAt(s).k]; return [['work', n], ['where', p], ['when', d]]; } },
};
