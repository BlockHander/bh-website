// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every hue and count comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 6 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const names = is => is.map(i => M.HUES[i]).join(', ');
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Teoria das cores", sub: "o círculo, o valor, os esquemas e a temperatura",
    body: `
      <p class="lede">Um <b>círculo cromático</b> põe os matizes em círculo, na ordem do arco-íris, para você ver como se relacionam.</p>
      <p>Este é o círculo do pintor, com ${M.N} matizes. Suas três <b>cores primárias</b> são ${names(M.PRIMARY)}: você não consegue misturá-las a partir de outras tintas, mas consegue misturar quase todos os outros matizes a partir delas.</p>
      <p>A teoria das cores é um conjunto de ferramentas para escolher cores de propósito: quais se misturam, quais brigam, quais passam calma e quais saltam para a frente.</p>`,
    cam: cam('open', 42, { dy: 2.6, el: 8 }), lit: 'primaries', look: {}, scene: 'open',
    fig: "O círculo cromático de doze matizes",
  },
  {
    kicker: '2.1', title: "Primárias, secundárias e terciárias", sub: "o que se mistura com o quê",
    body: `
      <p class="lede">Misture duas primárias e você obtém uma <b>cor secundária</b>, na metade do caminho entre elas no círculo.</p>
      ${tbl(['mix', 'makes'], M.MIXES.map(([a, b, c]) => [`${M.HUES[a]} + ${M.HUES[b]}`, M.HUES[c]]))}
      <p>Misture uma primária com a secundária ao lado e você obtém uma <b>cor terciária</b>. Seu nome põe a primária primeiro: ${names(M.TERTIARY)}.</p>
      <p>Isso dá ${M.PRIMARY.length} primárias, ${M.SECONDARY.length} secundárias e ${M.TERTIARY.length} terciárias: ${M.N} matizes no total.</p>
      <p>A tinta se mistura de modo diferente da luz. As telas misturam luz de vermelho, verde e azul; as impressoras usam tinta ciano, magenta e amarela. O círculo vermelho, amarelo e azul do pintor é o usado para misturar tinta na sala de arte.</p>`,
    cam: cam('mix', 40, { dy: 0.8 }), lit: 'mixed', look: {}, scene: 'mix',
    fig: "Duas primárias formam uma secundária",
  },
  {
    kicker: '2.2', title: "Valor: tons claros, escuros e acinzentados", sub: "mais claro, mais escuro, mais apagado",
    body: `
      <p class="lede">Toda cor também tem um <b>valor</b>: o quanto ela é clara ou escura.</p>
      <ul class="rules"><li><b>Tom claro (tint):</b> um matiz mais branco. O rosa é um tom claro do vermelho.</li><li><b>Tom escuro (shade):</b> um matiz mais preto. O bordô é um tom escuro do vermelho.</li><li><b>Tom acinzentado (tone):</b> um matiz mais cinza. É mais apagado e mais discreto.</li></ul>
      <p>A figura acrescenta ${M.LEVELS.map(x => `${x * 100}%`).join(', ')} de branco, preto ou cinza ao vermelho.</p>
      <p>Os matizes puros também têm valores diferentes. No círculo, ${M.HUES[M.LIGHTEST]} é o mais claro e ${M.HUES[M.DARKEST]} o mais escuro. Tire uma foto em preto e branco de uma pintura e você vê só os valores dela.</p>`,
    cam: cam('value', 44, { dy: 2.4 }), lit: 'tints', look: {}, scene: 'value',
    fig: "Tons claros, escuros e acinzentados do vermelho",
  },
  {
    kicker: '2.3', title: "Esquemas de cores", sub: "planos de quais cores combinam",
    body: `
      <p class="lede">Um <b>esquema de cores</b> é um plano para escolher cores do círculo. A figura parte de ${M.HUES[M.BASE]} a cada vez.</p>
      ${tbl(['scheme', "o que ele escolhe", `from ${M.HUES[M.BASE]}`], M.SCHEMES.map(([n, d, f]) => [n, d, names(f(M.BASE))]))}
      <p>Cores <b>complementares</b> ficam opostas no círculo. Lado a lado, fazem uma à outra parecer mais brilhante, e por isso times esportivos e placas as usam. Misturadas, anulam-se num marrom ou cinza apagado.</p>
      <p>Cores <b>análogas</b> passam calma e naturalidade, como um pôr do sol ou uma floresta. Um esquema <b>monocromático</b> é o mais unificado de todos.</p>`,
    cam: cam('schemes', 42, { dy: 2.2, el: 8 }), lit: 'picked', look: {}, scene: 'schemes',
    fig: "Cinco esquemas a partir do vermelho",
  },
  {
    kicker: '2.4', title: "Quente e frio", sub: "temperatura da cor, clima e profundidade",
    body: `
      <p class="lede">Metade do círculo parece <b>quente</b>, como o fogo e o sol: ${names(M.WARM)}. A outra metade parece <b>fria</b>, como a água e a sombra: ${names(M.COOL)}.</p>
      <p>As cores quentes parecem vir <b>para a frente</b>; as frias parecem afundar <b>para trás</b>. Os paisagistas usam isso: colinas distantes são pintadas mais azuladas, e um celeiro vermelho e quente salta de um campo verde.</p>
      <p>A temperatura também define o clima. Cores quentes parecem enérgicas ou raivosas; cores frias parecem calmas ou tristes. ${M.HUES[5][0].toUpperCase() + M.HUES[5].slice(1)} e ${M.HUES[11]} ficam no meio e podem pender para um lado ou para o outro.</p>`,
    cam: cam('temp', 42, { dy: 2.4, az: 28, el: 10 }), lit: 'warm', look: {}, scene: 'temp',
    fig: "Quentes à frente, frias atrás",
  },
];

export const PLATES = {
  primaries: { text: "As três primárias da tinta. Ficam igualmente espaçadas em volta do círculo.", facts: () => [['hues', names(M.PRIMARY)], ['spacing', `a cada ${M.N / 3} matizes`]] },
  secondaries: { text: "Cada secundária fica na metade do caminho entre duas primárias e é misturada a partir delas.", facts: () => M.MIXES.map(([a, b, c]) => [M.HUES[c], `${M.HUES[a]} + ${M.HUES[b]}`]) },
  tertiaries: { text: "As seis terciárias: uma primária e a secundária vizinha, com o nome da primária primeiro.", facts: () => [['count', `${M.TERTIARY.length}`], ['example', M.HUES[1]]] },
  paints: { text: "Duas tintas primárias, prestes a ser misturadas.", facts: s => { const [a, b] = M.MIXES[M.mixAt(s).k]; return [['paints', `${M.HUES[a]} and ${M.HUES[b]}`]]; } },
  mixed: { text: "A mistura delas: a secundária entre elas no círculo.", facts: s => { const [, , c] = M.MIXES[M.mixAt(s).k]; return [['makes', M.HUES[c]], ['kind', 'secondary']]; } },
  pure: { text: "Vermelho, direto do tubo.", facts: () => [['added', 'nothing']] },
  tints: { text: "Tons claros: vermelho com branco acrescentado. Valor mais claro.", facts: () => M.LEVELS.map(o => [`${o * 100}% de branco`, 'tint']) },
  shades: { text: "Tons escuros: vermelho com preto acrescentado. Valor mais escuro.", facts: () => M.LEVELS.map(o => [`${o * 100}% de preto`, 'shade']) },
  tones: { text: "Tons acinzentados: vermelho com cinza acrescentado. Mais apagado, com o valor mudando menos.", facts: () => M.LEVELS.map(o => [`${o * 100}% de cinza`, 'tone']) },
  wheel2: { text: "O círculo de doze matizes, usado para escolher um esquema.", facts: () => [['hues', `${M.N}`], ["partir de", M.HUES[M.BASE]]] },
  picked: { text: "Os matizes que o esquema escolhe.", facts: s => { const [n, , f] = M.SCHEMES[M.schemeAt(s).k]; return [['scheme', n], ['hues', names(f(M.BASE))]]; } },
  warm: { text: "A metade quente do círculo: parece vir na sua direção.", facts: () => [['hues', names(M.WARM)]] },
  cool: { text: "A metade fria: parece afundar e se afastar.", facts: () => [['hues', names(M.COOL)]] },
  between: { text: "Os dois matizes na fronteira entre o quente e o frio.", facts: () => [['hues', `${M.HUES[5]}, ${M.HUES[11]}`]] },
};
