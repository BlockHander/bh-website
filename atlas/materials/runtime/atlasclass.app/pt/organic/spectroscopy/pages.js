// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [sA, sB, sC] = M.SIGNALS;
const ir = n => M.IR.find(x => x.name.startsWith(n));

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Espectroscopia", sub: "como os químicos veem uma estrutura",
    body: `
      <p class="lede">Ninguém olhou para o acetato de etila e viu seus átomos. Sua estrutura é conhecida porque ele responde à luz, a ímãs e a feixes de elétrons de maneiras que só essa estrutura permite.</p>
      <p>A figura é seu espectro de RMN de próton: três sinais, um para cada tipo de hidrogênio, com alturas na razão 3 : 2 : 3 e formas que informam os vizinhos de cada conjunto.</p>
      <p>Este capítulo trata das quatro ferramentas-padrão: a <b>espectrometria de massa</b> (a massa da molécula e seus fragmentos), o <b>infravermelho</b> (que ligações ela tem) e a <b>RMN de ¹H</b> e <b>de ¹³C</b> (como seus hidrogênios e carbonos estão conectados).</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'spectrum', look: {}, scene: 'nmr',
    fig: "O espectro de RMN de ¹H do acetato de etila",
  },
  {
    kicker: '7.1', title: "Espectrometria de massa", sub: "a massa e os isótopos",
    body: `
      <p class="lede">Um espectrômetro de massa arranca um elétron de cada molécula, formando um cátion radical, o <b>íon molecular</b> M<sup>+</sup>. Os íons são separados pela razão massa/carga, <i>m/z</i>; com carga 1, é a própria massa.</p>
      <p>Muitos íons moleculares se fragmentam, e os pedaços também são registrados. O pico mais alto é o <b>pico base</b>, definido como 100. O 2,2-dimetilpropano não mostra M<sup>+</sup> nenhum: ele se quebra na hora no cátion terc-butila, <i>m/z</i> 57.</p>
      <p><b>Os isótopos deixam impressões digitais.</b> O cloro é ${M.ISO.Cl[0][1]}% ³⁵Cl e ${M.ISO.Cl[1][1]}% ³⁷Cl, então um composto com um Cl mostra M e M+2 na razão de cerca de 3 : 1 (CH<sub>3</sub>Cl: 50 e 52). O bromo é cerca de metade ⁷⁹Br e metade ⁸¹Br: M e M+2 quase 1 : 1 (CH<sub>3</sub>Br: 94 e 96). O carbono é 1.1% ¹³C, o que acrescenta um pequeno M+1.</p>
      <p>Os instrumentos de <b>alta resolução</b> medem massas com quatro casas decimais, o bastante para distinguir fórmulas que têm a mesma massa em número inteiro.</p>`,
    cam: { target: [ST.ms, -0.6, 0], az: 0, el: 6, dist: 30 }, lit: 'clpeaks', look: {}, scene: 'ms',
    fig: "Íons moleculares de CH₃Cl e CH₃Br",
  },
  {
    kicker: '7.2', title: "Espectroscopia no infravermelho", sub: "quais ligações existem",
    body: `
      <p class="lede">As ligações vibram, e cada uma se estira em uma frequência definida pela força da ligação e pelas massas que ela une, como uma mola entre dois pesos. A luz infravermelha nessa frequência é absorvida.</p>
      <p>Os espectros de IV são traçados em função do <b>número de onda</b>, 1/λ em cm<sup>−1</sup>, que é proporcional à frequência. Ligações mais fortes e átomos mais leves vibram mais rápido: número de onda maior.</p>
      <ul>
        <li><b>${ir('O–H').name}</b>: ${ir('O–H').lo}–${ir('O–H').hi} cm<sup>−1</sup>, larga por causa das ligações de hidrogênio.</li>
        <li><b>${ir('C–H').name}</b>: ${ir('C–H').lo}–${ir('C–H').hi}, em quase todo composto orgânico.</li>
        <li><b>C=O</b>: uma banda forte e fina de 1670 a 1780; uma cetona perto de ${ir('C=O').at}, um éster perto de 1735, um aldeído saturado perto de 1730.</li>
        <li><b>C≡C</b>: 2100–2260; <b>N–H</b>: 3300–3500, mais fina que a O–H.</li>
      </ul>
      <p>Assim, uma olhada responde: há uma C=O? uma O–H? Abaixo de 1500 cm<sup>−1</sup> fica uma <b>região de impressão digital</b> congestionada, única para cada composto, mas difícil de ler banda por banda.</p>`,
    cam: { target: [ST.ir, -0.4, 0], az: 0, el: 6, dist: 32 }, lit: 'band', look: {}, scene: 'ir',
    fig: "Ligações em estiramento e suas bandas",
  },
  {
    kicker: '7.3', title: "RMN de ¹H: deslocamento químico", sub: "onde aparece cada tipo de H",
    body: `
      <p class="lede">Em um campo magnético forte, cada núcleo de ¹H pode se alinhar a favor ou contra o campo, e ondas de rádio na frequência certa o invertem. Os elétrons em volta de cada H o blindam um pouco, então H em vizinhanças diferentes absorvem em frequências ligeiramente diferentes.</p>
      <p>O <b>deslocamento químico</b> δ, em ppm em relação à referência tetrametilsilano (δ 0), diz onde. Átomos eletronegativos e ligações π próximos retiram densidade eletrônica: o H fica <b>desblindado</b> e aparece mais à esquerda (δ maior).</p>
      <p>O acetato de etila tem três tipos de H:</p>
      <ul>
        <li>${sC.name}: δ ${sC.d}, ${sC.why} (CH<sub>3</sub> alquílico, 0.7–1.3).</li>
        <li>${sA.name}: δ ${sA.d}, ${sA.why} (2.0–2.4).</li>
        <li>${sB.name}: δ ${sB.d}, ${sB.why} (3.3–4.5).</li>
      </ul>
      <p>Os <b>H equivalentes</b> dão um só sinal. A <b>área</b> sob cada sinal é proporcional ao número de H que ele tem: aqui, 3 : 2 : 3. Mais adiante: H vinílico 4.5–6.5, aromático 6.5–8.0, aldeído 9.7–10.0, ácido carboxílico 11–12.</p>`,
    cam: { target: [ST.nmr, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'signal', look: {}, scene: 'nmr',
    fig: "Três tipos de H, três sinais",
  },
  {
    kicker: '7.4', title: "RMN de ¹H: desdobramento", sub: "contando os vizinhos",
    body: `
      <p class="lede">Cada H também sente os pequenos ímãs dos H do carbono vizinho, que podem apontar a favor ou contra o campo. Seu sinal se desdobra em linhas.</p>
      <p><b>A regra n + 1.</b> Um conjunto de H com <i>n</i> vizinhos equivalentes em carbonos adjacentes dá <i>n</i> + 1 linhas, com intensidades do triângulo de Pascal:</p>
      <table class="data"><tr><th>vizinhos <i>n</i></th><th>0</th><th>1</th><th>2</th><th>3</th></tr><tr><td>linhas</td><td>1</td><td>1 : 1</td><td>1 : 2 : 1</td><td>1 : 3 : 3 : 1</td></tr><tr><td>nome</td><td>singleto</td><td>dubleto</td><td>tripleto</td><td>quarteto</td></tr></table>
      <p>O O–CH<sub>2</sub> do acetato de etila tem três vizinhos (o CH<sub>3</sub>): um <b>quarteto</b>. Esse CH<sub>3</sub> tem dois vizinhos (o CH<sub>2</sub>): um <b>tripleto</b>. O CH<sub>3</sub> do acetila não tem H no carbono vizinho: um <b>singleto</b>. Um quarteto mais um tripleto com áreas 2 : 3 é a assinatura de um grupo etila.</p>
      <p>O espaçamento entre as linhas é a <b>constante de acoplamento</b> <i>J</i>, aqui ${M.J} Hz, e os dois conjuntos que se desdobram mutuamente têm o mesmo <i>J</i>. Ele é igual em qualquer intensidade de campo, então, em ppm, as linhas se aproximam em um ímã mais forte: ${M.J} Hz são ${(M.J / M.MHZ).toFixed(2)} ppm a ${M.MHZ} MHz.</p>
      <p>Os H ligados a O ou N geralmente trocam rápido e nem desdobram nem são desdobrados.</p>`,
    cam: { target: [ST.split, -0.6, 0], az: 0, el: 6, dist: 32 }, lit: 'quartet', look: {}, scene: 'split',
    fig: "Um quarteto e um tripleto",
  },
  {
    kicker: '7.5', title: "RMN de ¹³C", sub: "uma linha por tipo de carbono",
    body: `
      <p class="lede">Apenas 1.1% do carbono é ¹³C, que tem spin nuclear como o ¹H. Os espectros geralmente são obtidos de modo que cada tipo de carbono dê uma única linha, sem desdobramento.</p>
      <p>A faixa é maior, de 0 a 220 ppm. Os carbonos sp³ ficam de 0 a 90; os sp², de 110 a 220; os carbonos carbonílicos ficam bem à esquerda, de 160 a 220. Acetato de etila: ${M.C13.map(l => `${l.name} ${l.d}`).join(', ')}.</p>
      <p><b>Contar as linhas conta os tipos de carbono.</b> A simetria torna carbonos equivalentes: o benzeno dá uma linha, e a cadeia de seis carbonos do hexano apenas três.</p>
      <p>As alturas das linhas não são proporcionais ao número de carbonos, como as áreas de ¹H; carbonos sem H, como a C=O, costumam ser fracos.</p>`,
    cam: { target: [ST.c13, -1, 0], az: 0, el: 6, dist: 32 }, lit: 'cline', look: {}, scene: 'c13',
    fig: "O espectro de ¹³C do acetato de etila",
  },
];

const sig = s => M.SIGNALS[M.nmrAt(M.tOf(s, 'nmr')).i];
export const PLATES = {
  chloromethane: { text: "Clorometano. Seu Cl (vermelho) é ³⁵Cl ou ³⁷Cl.", facts: () => M.cluster('Cl').map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  bromomethane: { text: "Bromometano. Seu Br (vermelho) é ⁷⁹Br ou ⁸¹Br, quase na mesma proporção.", facts: () => M.cluster("Br").map(([m, h]) => [`m/z ${m}`, `${h.toFixed(0)}`]) },
  clpeaks: { text: "Íons moleculares do CH₃Cl: 50 com ³⁵Cl, 52 com ³⁷Cl, cerca de 3 : 1.", facts: () => [["M+2 / M", `${(M.ISO.Cl[1][1] / M.ISO.Cl[0][1]).toFixed(2)}`]] },
  brpeaks: { text: "Íons moleculares do CH₃Br: 94 e 96, quase iguais.", facts: () => [["M+2 / M", `${(M.ISO.Br[1][1] / M.ISO.Br[0][1]).toFixed(2)}`]] },
  ethanol: { text: "Etanol: sua O–H se estira e absorve perto de 3400 cm⁻¹.", facts: () => [['O–H', "3400–3650 cm⁻¹"]] },
  acetone: { text: "Acetona: seu estiramento C=O absorve forte em 1715 cm⁻¹; suas C–H perto de 2900.", facts: () => [['C=O', "1715 cm⁻¹"], ['C–H', "2850–2960 cm⁻¹"]] },
  chart: { text: "Onde absorvem as ligações comuns, com o número de onda diminuindo para a direita, como em um espectro.", facts: () => M.RANGES.slice(0, 5).map(([n, lo, hi]) => [n, `${lo}–${hi}`]) },
  band: { text: "A banda da ligação que está se estirando agora.", facts: s => { const b = M.IR[M.irAt(M.tOf(s, 'ir')).i]; return [['bond', b.name], ['range', `${b.lo}–${b.hi} cm⁻¹`]]; } },
  ester: { text: "Acetato de etila. Os H do sinal destacado estão em vermelho.", facts: s => [['set', sig(s).name], ['H’s', `${sig(s).n}`]] },
  spectrum: { text: "O espectro de ¹H completo: um tripleto em 1.26, um singleto em 2.04, um quarteto em 4.12.", facts: () => M.SIGNALS.map(x => [x.name, `δ ${x.d}, ${x.n}H`]) },
  signal: { text: "O sinal destacado e os H que o formam.", facts: s => [['δ', `${sig(s).d}`], ['shape', M.MULT[sig(s).nb]], ['area', `${sig(s).n}H`]] },
  ethyl: { text: "O grupo etila: os H destacados (vermelho) são desdobrados por seus vizinhos (azul).", facts: () => [['CH₂', "3 vizinhos: quarteto"], ['CH₃', "2 vizinhos: tripleto"]] },
  quartet: { text: "O sinal O–CH₂ ampliado: quatro linhas, 1 : 3 : 3 : 1, separadas por 7.2 Hz.", facts: () => [['neighbors', '3'], ['lines', '4']] },
  triplet: { text: "O sinal do CH₃ ampliado: três linhas, 1 : 2 : 1.", facts: () => [['neighbors', '2'], ['lines', '3']] },
  carbons: { text: "Os quatro carbonos diferentes do acetato de etila; o destacado em vermelho.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['carbon', l.name], ['δ', `${l.d}`]]; } },
  lines: { text: "O espectro de ¹³C: uma linha por tipo de carbono.", facts: () => M.C13.map(l => [l.name, `${l.d}`]) },
  cline: { text: "A linha do carbono destacado na molécula.", facts: s => { const l = M.C13[M.c13At(M.tOf(s, 'c13')).i]; return [['δ', `${l.d}`]]; } },
};
