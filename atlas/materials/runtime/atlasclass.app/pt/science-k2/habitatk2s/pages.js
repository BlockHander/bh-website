// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const [ok, dry, dark] = M.TEST1;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Habitats, sementes e polinizadores", sub: "plantas e animais ajudam uns aos outros",
    body: `
      <p class="lede">Uma abelha visita uma flor para beber o néctar doce.</p>
      <p>Um pó fino chamado <b>pólen</b> gruda na abelha. A abelha o leva para a flor seguinte.</p>
      <p>A abelha ganha comida. As flores ganham pólen, para poderem fazer sementes. Plantas e animais ajudam uns aos outros.</p>`,
    cam: cam('open', 24, { dy: 2.0 }), lit: 'bee0', look: {}, scene: 'open',
    fig: "Uma abelha visita três flores",
  },
  {
    kicker: "8.1 · 2º ano", title: "O que as plantas precisam para crescer", sub: "um teste justo",
    body: `
      <p class="lede">As plantas precisam de água e de luz? Uma turma testa ${M.TEST1.length} plantas por ${M.DAYS1} dias.</p>
      <p>As três começam com ${M.START_CM} cm de altura. Só uma coisa é diferente para cada uma.</p>
      <table class="data"><tr><th>planta</th>${M.TEST1.map(p => `<td>${p.name.toLowerCase()}</td>`).join('')}</tr><tr><th>dia ${M.DAYS1} (cm)</th>${M.TEST1.map(p => `<td>${p.cm}</td>`).join('')}</tr></table>
      <p>A planta com água e luz cresceu até ${ok.cm} cm. A planta ${dry.name.toLowerCase()} murchou. A planta ${dark.name.toLowerCase()} cresceu fina e fraca.</p>
      <p>As plantas precisam de <b>água</b> e de <b>luz</b> para crescer bem.</p>`,
    cam: cam('test', 25, { dy: 2.0 }), lit: 'plants1', look: {}, scene: 'test',
    fig: "Três plantas, duas semanas",
  },
  {
    kicker: "8.2 · 2º ano", title: "Como as sementes viajam", sub: "vento, pelo e água",
    body: `
      <p class="lede">Uma planta não pode andar. Mas as sementes dela podem viajar.</p>
      <ul class="rules">${M.WAYS2.map(w => `<li>Algumas sementes, como <b>${w.seed}</b>, ${w.how}.</li>`).join('')}</ul>
      <p>Os animais também ajudam. Alguns comem frutas e largam as sementes bem longe.</p>`,
    cam: cam('seeds', 27, { dy: 1.6 }), lit: 'wind2', look: {}, scene: 'seeds',
    fig: "As sementes viajam de três jeitos",
  },
  {
    kicker: "8.3 · 2º ano", title: "O pólen faz sementes", sub: "o trabalho dos polinizadores",
    body: `
      <p class="lede">Muitas flores precisam do pólen de outra flor para fazer sementes.</p>
      <p>Uma abelha pega pólen na primeira flor. Ela leva o pólen para a segunda flor. Então a segunda flor pode fazer sementes.</p>
      <p>Os animais que levam pólen se chamam <b>polinizadores</b>. Abelhas, borboletas, mariposas e alguns pássaros e morcegos são polinizadores.</p>`,
    cam: cam('pollen', 22, { dy: 2.2 }), lit: 'bee3', look: {}, scene: 'pollen',
    fig: "Pólen de uma flor para outra",
  },
  {
    kicker: "8.4 · 2º ano", title: "Habitats", sub: "muitos tipos de vida em um só lugar",
    body: `
      <p class="lede">Um <b>habitat</b> é o lugar onde uma planta ou um animal vive.</p>
      <p>Uma turma conta os tipos de seres vivos que vê. No lago: ${M.POND4.join(', ')}. São ${M.POND4.length} tipos.</p>
      <p>No campo: ${M.FIELD4.join(', ')}. São ${M.FIELD4.length} tipos.</p>
      <p>Cada habitat tem muitos tipos de seres vivos. Cada um encontra ali o que precisa.</p>`,
    cam: cam('habitat', 24, { dy: 1.6, dx: 0.4 }), lit: 'pond4', look: {}, scene: 'habitat',
    fig: "Um lago e um campo",
  },
  {
    kicker: "8.5 · Educação Infantil ao 2º ano", title: "Faça uma abelha modelo", sub: "teste como ela funciona",
    body: `
      <p class="lede">Você pode fazer um <b>modelo</b> de um polinizador.</p>
      <p>Ponha ${M.DOTS5} pontinhos de pó em uma flor de papel. Encoste nela um palito peludo. Depois encoste em uma segunda flor.</p>
      <p>Em uma tentativa, o palito pegou ${M.STUCK5} pontinhos. Ele deixou ${M.LEFT5} na segunda flor. Funciona como uma abelha!</p>
      <p>Tente também com um palito liso. Qual deles move mais pó?</p>`,
    cam: cam('model', 22, { dy: 2.0 }), lit: 'stick5', look: {}, scene: 'model',
    fig: "Um palito peludo como abelha modelo",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  flowers0: { text: "As flores fazem néctar doce. As abelhas vêm beber.", facts: () => [['flowers', `${M.FLOWERS}`]] },
  bee0: { text: "Ela leva pólen de flor em flor.", facts: s => [["agora em", `flower ${M.visit(s.c).from + 1}`]] },
  plants1: { text: "Só uma coisa é diferente em cada planta.", facts: s => M.TEST1.map((p, i) => [p.name.toLowerCase(), `${Math.round(M.height1(s.c, i))} cm`]) },
  box1: { text: "Ele impede a luz de chegar a uma planta.", facts: () => [['plant', dark.name.toLowerCase()]] },
  water1: { text: "Duas plantas recebem água.", facts: () => [['watered', `${M.TEST1.filter(p => p.water).length} of ${M.TEST1.length}`]] },
  wind2: { text: "Sementes leves e fofas voam para longe.", facts: () => [["transportado por", "o vento"]] },
  fur2: { text: "Os ganchinhos prendem no pelo. A semente vai de carona.", facts: () => [["transportado por", "um animal"]] },
  water2: { text: "Um coco flutua longe pelo mar.", facts: () => [["transportado por", "a água"]] },
  flower3: { text: "A segunda flor precisa do pólen da primeira.", facts: () => [] },
  seeds3: { text: "As sementes se formam depois que o pólen chega.", facts: () => [['seeds', '6']] },
  bee3: { text: "Um polinizador.", facts: s => [["levando pólen", M.U(s.c) < 0.5 ? 'yes' : "restou um pouco"]] },
  pond4: { text: "Um habitat de água.", facts: () => [['kinds', `${M.POND4.length}`], ["seres vivos", M.POND4.join(', ')]] },
  field4: { text: "Um habitat de terra.", facts: () => [['kinds', `${M.FIELD4.length}`], ["seres vivos", M.FIELD4.join(', ')]] },
  flowers5: { text: "Flores de papel. O pó faz o papel do pólen.", facts: () => [["pontinhos no começo", `${M.DOTS5}`]] },
  stick5: { text: "Peludo, como uma abelha. O pó gruda nele.", facts: () => [["pegou", `${M.STUCK5}`], ["deixou na flor 2", `${M.LEFT5}`]] },
};
