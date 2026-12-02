// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const [CY, AC] = M.ENOL;
// by position in M.PKA (0 2,4-pentanedione, 1 ethyl acetoacetate, 2 diethyl malonate, 3 acetaldehyde, 4 acetone,
// 5 ethyl acetate), not by name: the names are translated on the localized pages
const pk = i => M.PKA[i].pKa;
const B = M.BASES;

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Enóis e enolatos", sub: "o carbono ao lado da C=O",
    body: `
      <p class="lede">Até agora o carbono carbonílico foi o alvo. Este capítulo trata de seu vizinho, o <b>carbono α</b>: um H ali é fracamente ácido, e removê-lo transforma o carbono α em um nucleófilo.</p>
      <p>A figura mostra o resultado mais famoso, a reação aldólica: um acetaldeído, na forma de seu enolato, se adiciona a outro. Duas moléculas pequenas viram uma maior, com uma nova ligação C–C.</p>
      <p>O capítulo trata dos enóis, da acidez dos hidrogênios α, da alquilação, da reação aldólica e da condensação de Claisen com os compostos 1,3-dicarbonílicos que ela produz.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Dois aldeídos viram um",
  },
  {
    kicker: '11.1', title: "Tautomeria ceto–enólica", sub: "um H se move, uma C=O vira C=C",
    body: `
      <p class="lede">Um composto carbonílico com um hidrogênio α está em equilíbrio com seu <b>enol</b>: o H foi para o oxigênio e a C=O virou uma C=C com um OH.</p>
      <p>As duas formas são <b>tautômeros</b>, isômeros constitucionais que se interconvertem rapidamente. Não são formas de ressonância: um átomo de fato se move. Ácido ou base catalisa a mudança.</p>
      <p>Para cetonas simples, a forma ceto vence de longe: a ciclo-hexanona tem apenas cerca de ${CY.pct}% de enol. Um composto 1,3-dicarbonílico é diferente: a pentano-2,4-diona tem ${AC.pct}% de enol, porque a C=C é conjugada com a outra C=O e o hidrogênio do OH faz ligação de hidrogênio com ela.</p>
      <p>Mesmo um traço de enol importa, porque a C=C do enol é rica em elétrons: ela reage com eletrófilos no carbono α. A α-halogenação catalisada por ácido (Br<sub>2</sub> em ácido acético) ocorre assim.</p>`,
    cam: { target: [ST.taut, 0.2, 0], az: 0, el: 6, dist: 26 }, lit: 'shift', look: {}, scene: 'taut',
    fig: "A acetona e seu enol",
  },
  {
    kicker: '11.2', title: "Acidez dos hidrogênios α", sub: "o íon enolato",
    body: `
      <p class="lede">Remover um hidrogênio α dá um <b>enolato</b>. Sua carga negativa é dividida entre o carbono α e o oxigênio por ressonância, e é por isso que essa C–H é ácida.</p>
      <p>Os hidrogênios α do acetaldeído têm pKa de cerca de ${pk(3)}, os da acetona ${pk(4)}, os de um éster cerca de ${pk(5)}. Um H entre dois grupos C=O é muito mais ácido: pentano-2,4-diona ${pk(0)}, acetoacetato de etila ${pk(1)}, malonato de dietila ${pk(2)}. Ali a carga se espalha por dois oxigênios.</p>
      <p>Qual base usar? O hidróxido (água, pKa ${B.water}) ou o etóxido (etanol, ${B.ethanol}) forma só um pouco do enolato de uma cetona simples. A diisopropilamida de lítio, <b>LDA</b>, cujo ácido tem pKa ${B.diisopropylamine}, o remove por completo:</p>
      <div class="eq">${tex(String.raw`K = 10^{\,\text{p}K_a(\text{base's acid}) - \text{p}K_a(\text{C–H})}`)}</div>`,
    cam: { target: [ST.acid, -1.4, 0], az: 0, el: 6, dist: 44 }, lit: 'thisone', look: {}, scene: 'acid',
    fig: "Quão ácido é o H α?",
  },
  {
    kicker: '11.3', title: "Alquilação de um enolato", sub: "uma nova ligação C–C por SN2",
    body: `
      <p class="lede">Um enolato tem duas pontas nucleofílicas, C e O. Com um haleto de alquila, ele quase sempre se liga pelo carbono, em uma reação SN2.</p>
      <p>A receita usual: LDA em THF para formar o enolato por completo, depois um haleto de metila ou de alquila primário. Haletos secundários e terciários falham, como em qualquer SN2: o enolato é uma base forte e promove eliminação.</p>
      <p>Com uma cetona assimétrica, o LDA remove mais rápido o H do lado menos substituído e menos impedido.</p>
      <p>Em meio básico, os halogênios se adicionam ao carbono α várias vezes, porque cada halogênio torna o próximo H mais ácido. Uma metilcetona com excesso de halogênio e NaOH vai até o fim: a <b>reação do halofórmio</b> dá um carboxilato e CHX<sub>3</sub>.</p>`,
    cam: { target: [ST.acid - 5.6, 0.6, 0], az: 0, el: 6, dist: 18 }, lit: 'ends', look: {}, scene: 'acid',
    fig: "As duas pontas do enolato",
  },
  {
    kicker: '11.4', title: "A reação aldólica", sub: "um enolato se adiciona a uma carbonila",
    body: `
      <p class="lede">Com um pouco de base, parte de um aldeído vira seu enolato, e o enolato se adiciona à C=O de uma molécula que ainda é aldeído. O produto tem um OH no carbono β: um β-hidroxialdeído, ou <b>aldol</b>.</p>
      <p>O acetaldeído dá 3-hidroxibutanal. A nova ligação une o carbono α de uma molécula ao carbono carbonílico da outra.</p>
      <p>A adição é reversível. Para a maioria dos aldeídos o aldol é favorecido; para a maioria das cetonas, favorecida é a cetona de partida, pois a C=O de uma cetona é mais congestionada.</p>
      <p>O aquecimento, com ácido ou base, retira água e dá um composto carbonílico α,β-insaturado, aqui o but-2-enal. Sua C=C é conjugada com a C=O, então a desidratação puxa para a frente até um aldol desfavorável. Aldol mais desidratação é uma <b>condensação aldólica</b>.</p>`,
    cam: { target: [ST.aldol, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'aldol', look: {}, scene: 'aldol',
    fig: "Aldol, depois a água sai",
  },
  {
    kicker: '11.5', title: "Condensação de Claisen", sub: "e os 1,3-dicarbonílicos",
    body: `
      <p class="lede">A versão do aldol com ésteres: um enolato de éster se adiciona à C=O de um segundo éster, e o intermediário tetraédrico expulsa o alcóxido. Dois acetatos de etila com etóxido de sódio dão <b>acetoacetato de etila</b>, um β-cetoéster.</p>
      <p>O CH<sub>2</sub> do produto fica entre dois grupos C=O (pKa ${pk(1)}), então o etóxido (etanol, ${B.ethanol}) remove esse H quase por completo. Essa última etapa puxa todo o equilíbrio para a frente; o tratamento ácido devolve o produto neutro.</p>
      <p>Esse CH<sub>2</sub> ácido torna os 1,3-dicarbonílicos úteis. Na <b>síntese acetoacética</b>, o etóxido forma o enolato, um haleto de alquila se adiciona ao C e, depois, a hidrólise e o aquecimento perdem CO<sub>2</sub>: o resultado é uma metilcetona. A <b>síntese malônica</b> faz o mesmo a partir do malonato de dietila e dá um ácido carboxílico.</p>`,
    cam: { target: [ST.claisen, 0, 0], az: 0, el: 6, dist: 24 }, lit: 'spread', look: {}, scene: 'claisen',
    fig: "Acetoacetato de etila",
  },
];

export const PLATES = {
  acetone: { text: "A acetona se transformando em seu enol e voltando.", facts: s => [['now', M.TA.states[M.taAt(M.tOf(s, 'taut')) < 0.5 ? 0 : 1]]] },
  shift: { text: "O H (vermelho) vai do carbono α (azul) para o oxigênio.", facts: () => M.ENOL.map(e => [e.name, `${e.pct}% de enol`]) },
  enolate: { text: "O enolato da acetona, CH₂=C(O⁻)CH₃.", facts: () => [["pKa do α-H da acetona", `${pk(4)}`]] },
  ends: { text: "Sua carga, dividida entre o carbono α (vermelho) e o oxigênio (azul).", facts: () => [["alquila em", 'carbon']] },
  pkas: { text: "pKa do hidrogênio α mais ácido em seis compostos.", facts: () => M.PKA.map(p => [p.name, `${p.pKa}`]) },
  thisone: { text: "O composto indicado acima.", facts: s => { const { i, j, u } = M.pkAt(M.tOf(s, 'acid')), p = M.PKA[u < 0.5 ? i : j]; return [['compound', p.name], ['pKa', `${p.pKa}`]]; } },
  bases: { text: "O pKa do ácido conjugado de cada base. Uma base só remove um H por completo de um composto abaixo de sua linha.", facts: () => [['ethanol', `${B.ethanol}`], ['diisopropylamine', `${B.diisopropylamine}`]] },
  donor: { text: "O acetaldeído como nucleófilo: seu carbono α (vermelho).", facts: () => [["pKa do α-H", `${pk(3)}`]] },
  acceptor: { text: "O acetaldeído como eletrófilo: seu carbono carbonílico (azul).", facts: () => [] },
  aldol: { text: "3-Hidroxibutanal: a nova ligação C–C une o vermelho ao azul.", facts: () => [['type', "β-hidroxialdeído"]] },
  enal: { text: "But-2-enal, depois que o aldol perde água.", facts: () => [['type', "aldeído α,β-insaturado"]] },
  ketoester: { text: "Acetoacetato de etila, formado por uma condensação de Claisen. Seus dois H ácidos estão em vermelho.", facts: () => [['pKa', `${pk(1)}`]] },
  spread: { text: "A carga do enolato, dividida entre o carbono α (vermelho) e os dois oxigênios (azul).", facts: () => [] },
};
