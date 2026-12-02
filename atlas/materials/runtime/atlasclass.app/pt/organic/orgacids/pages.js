// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ácidos e bases", sub: "para onde vai um próton, e por quê",
    body: `
      <p class="lede">A maioria das reações orgânicas começa com um próton se movendo ou um par de elétrons buscando um átomo. A química ácido-base é o caso mais simples dos dois e o lugar para aprender a prever em que sentido uma reação vai.</p>
      <p>A figura mostra o ácido acético cedendo seu próton ao hidróxido. Duas setas curvas dizem tudo: o par isolado da base pega o H, e os elétrons da ligação O–H ficam no oxigênio do ácido como uma carga negativa.</p>
      <p>Este capítulo trata dos ácidos e bases de Brønsted com setas curvas, da escala de p<i>K</i><sub>a</sub> e de como ler um equilíbrio a partir dela, dos quatro fatores que tornam um ácido forte (o átomo, a ressonância, a indução e o orbital) e dos ácidos e bases de Lewis.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "Um próton passado do ácido para a base",
  },
  {
    kicker: '2.1', title: "Ácidos de Brønsted e setas curvas", sub: "doadores, aceptores e o par que se move",
    body: `
      <p class="lede">Um ácido de Brønsted cede um próton, H<sup>+</sup>; uma base de Brønsted recebe um, com um par isolado.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>O ácido vira sua <b>base conjugada</b> (acetato) e a base vira seu <b>ácido conjugado</b> (água). Toda transferência de próton é desenhada com duas setas curvas:</p>
      <ol>
        <li>de um par isolado da base para o H que está sendo retirado;</li>
        <li>da ligação H–A para A, que fica com os dois elétrons.</li>
      </ol>
      <p>A cauda de uma seta está sempre em elétrons, um par isolado ou uma ligação, nunca em um átomo ou em um próton. A ponta indica para onde vai o par. Confira as cargas depois: o oxigênio que ficou com o par agora tem três pares isolados e uma ligação, carga formal −1.</p>
      <p>As moléculas orgânicas são ácidos e bases em muitos pontos. Um oxigênio carbonílico, a ligação π de um alceno, até uma C–H ao lado de uma carbonila podem receber ou ceder um próton nas condições certas. As setas funcionam do mesmo jeito sempre.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "Ácido acético e hidróxido",
  },
  {
    kicker: '2.2', title: "pKa e o sentido do equilíbrio", sub: "ladeira abaixo, para o ácido mais fraco",
    body: `
      <p class="lede">Quanto mais forte um ácido, mais ele cede seu próton e menor é seu p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>Uma unidade de p<i>K</i><sub>a</sub> é um fator de dez. O ácido acético (${P.acetic}) é cerca de 10<sup>${Math.round(P.ethanol - P.acetic)}</sup> vezes mais forte que o etanol (${P.ethanol}); a escada da figura vai do HCl (${m(P.HCl)}) ao metano (cerca de ${P.CH4}).</p>
      <p>Toda reação ácido-base tem um ácido de cada lado. O equilíbrio favorece o lado com o <b>ácido mais fraco</b> (maior p<i>K</i><sub>a</sub>), e</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>Para o ácido acético com hidróxido: ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}, essencialmente completa. O íon amideto (NH<sub>2</sub><sup>−</sup>, do NH<sub>3</sub>, ${P.NH3}) pode retirar o próton do etino (${P.ethyne}); o hidróxido não pode, porque a água (${P.water}) é um ácido mais forte que o etino.</p>
      <p>A mesma regra diz que a base mais forte fica do lado do ácido mais forte: a base conjugada de um ácido fraco é uma base forte.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "A escada de pKa",
  },
  {
    kicker: '2.3', title: "O átomo que guarda a carga", sub: "eletronegatividade ao longo do período, tamanho ao longo do grupo",
    body: `
      <p class="lede">Para julgar um ácido, olhe sua base conjugada: quanto mais estável o A<sup>−</sup>, mais forte o HA. A primeira coisa a observar é o átomo que carrega a carga negativa.</p>
      <p><b>Ao longo de um período</b>, a eletronegatividade decide. Um átomo mais eletronegativo sustenta melhor uma carga negativa:</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>EN do átomo</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>Descendo por um grupo</b>, o tamanho decide e vence a eletronegatividade. Um íon maior espalha sua carga por mais volume:</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>raio de A<sup>−</sup> (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>O flúor é o átomo mais eletronegativo, e ainda assim o HF (${P.HF}) é o mais fraco dos haletos de hidrogênio: o F<sup>−</sup> é pequeno e sua carga é concentrada. O mesmo vale para O e S: os tióis (RSH, p<i>K</i><sub>a</sub> perto de 10) são ácidos mais fortes que os álcoois.</p>
      <p>Mnemônico dos quatro fatores, em ordem de importância: <b>A</b>tomo, <b>R</b>essonância, <b>I</b>ndução, <b>O</b>rbital (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "pKa ao longo do período 2 e descendo o grupo 17",
  },
  {
    kicker: '2.4', title: "Ressonância", sub: "uma carga dividida é uma carga aliviada",
    body: `
      <p class="lede">O etanol, o fenol e o ácido acético perdem um próton de uma O–H. Seus valores de p<i>K</i><sub>a</sub> são ${P.ethanol}, ${P.phenol} e ${P.acetic}: uma diferença de mais de ${Math.floor(P.ethanol - P.acetic)} potências de dez, só por causa da ressonância.</p>
      <ul>
        <li><b>Etóxido</b>, CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: nenhum sistema π ao lado do oxigênio. A carga fica em um só átomo.</li>
        <li><b>Fenóxido</b>, C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: o par isolado do oxigênio se desloca para o anel. A ressonância coloca a carga no oxigênio e nos dois carbonos orto e no carbono para.</li>
        <li><b>Acetato</b>: a carga é dividida igualmente por dois oxigênios (1.3). O oxigênio sustenta uma carga negativa melhor que o carbono, então essa divisão vale mais que a do fenóxido.</li>
      </ul>
      <p>Quanto mais átomos dividem a carga, e quanto mais eletronegativos eles são, mais estável é a base e mais forte é o ácido. O ácido acético é cerca de ${ratio('phenol', 'acetic')} vezes mais forte que o fenol, e o fenol cerca de ${ratio('ethanol', 'phenol')} vezes mais forte que o etanol.</p>
      <p>A ressonância é o motivo de os ácidos carboxílicos serem os ácidos da química orgânica e de uma C–H ao lado de uma carbonila (p<i>K</i><sub>a</sub> de cerca de ${P.acetone} na acetona) ser ácida: sua base conjugada coloca a carga no oxigênio (capítulo 11).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "Etóxido, fenóxido e acetato",
  },
  {
    kicker: '2.5', title: "Indução e o orbital", sub: "puxão através das ligações; caráter s",
    body: `
      <p class="lede">Um átomo eletronegativo próximo puxa densidade eletrônica para si através das ligações σ. Esse puxão, a <b>indução</b>, espalha um pouco mais a carga negativa da base conjugada.</p>
      <table class="data"><tr><th>ácido</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>Cada cloro torna o ácido mais forte: o ácido tricloroacético é cerca de ${ratio('acetic', 'cl3acetic')} vezes mais forte que o ácido acético. A indução diminui rápido com a distância; um cloro a três ou quatro carbonos de distância quase não importa.</p>
      <p><b>O orbital.</b> Quando a carga está no carbono, o que importa é o orbital que guarda o par isolado. Um orbital sp tem 50% de caráter s, mais perto do núcleo que o sp² (33%) ou o sp³ (25%):</p>
      <table class="data"><tr><th>ácido</th><th>orbital do ânion</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (${o.s}% s)</td><td>cerca de ${P[o.k]}</td></tr>`).join('')}</table>
      <p>É por isso que o H de um alcino terminal pode ser retirado pelo íon amideto, NH<sub>2</sub><sup>−</sup>, e o de um alceno não (capítulo 6).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "Cloros puxando elétrons do ácido acético",
  },
  {
    kicker: '2.6', title: "Ácidos e bases de Lewis", sub: "pares de elétrons, sem nenhum próton",
    body: `
      <p class="lede">Uma <b>base de Lewis</b> doa um par de elétrons; um <b>ácido de Lewis</b> aceita um. Toda base de Brønsted é uma base de Lewis, e o H<sup>+</sup> é um ácido de Lewis entre muitos.</p>
      <p>O trifluoreto de boro, BF<sub>3</sub>, tem apenas seis elétrons de valência no boro e um orbital p vazio. O par isolado da amônia o preenche, formando uma ligação B–N: o boro passa de trigonal plano a tetraédrico, com cargas formais B −1 e N +1.</p>
      <p>Ácidos de Lewis que aparecem o tempo todo:</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub> e FeBr<sub>3</sub>, que ativam halogênios e cloretos de acila para a substituição aromática (capítulo 8);</li>
        <li>íons metálicos como o Mg<sup>2+</sup> nos reagentes de Grignard e o Li<sup>+</sup>, que se coordenam aos oxigênios carbonílicos;</li>
        <li>os <b>carbocátions</b>, carbono com três ligações e um orbital p vazio (capítulos 5 e 6).</li>
      </ul>
      <p>Na linguagem dos mecanismos, a base de Lewis é o <b>nucleófilo</b> (“que ama o núcleo”, rico em elétrons) e o ácido de Lewis é o <b>eletrófilo</b> (pobre em elétrons). Quase toda reação polar neste livro é um nucleófilo atacando um eletrófilo, desenhada com uma seta curva do par do nucleófilo para o eletrófilo.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "BF₃ aceitando o par isolado da amônia",
  },
];

export const PLATES = {
  acid: { text: "Ácido acético, CH₃COOH. O hidrogênio da O–H é o ácido: a base conjugada, o acetato, divide sua carga entre dois oxigênios.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "Hidróxido, HO⁻: um par isolado em um oxigênio com carga negativa, buscando o próton.", facts: () => [["seu ácido conjugado", `água, pKa ${P.water}`]] },
  charge: { text: "A carga negativa, no hidróxido antes da transferência e no oxigênio do acetato depois.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "O do acetato" : "O do hidróxido"]] },
  arrows: { text: "Seta 1: do par isolado do hidróxido para o H. Seta 2: da ligação O–H para o oxigênio do ácido, que fica com o par.", facts: () => [['arrows', '2'], ["ligações formadas", "O–H na água"], ["ligações rompidas", "O–H no ácido"]] },
  ladder: { text: "Ácidos por pKa. Menor é mais forte. As bases conjugadas seguem o sentido oposto: a base de um ácido no alto da escada é forte.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "O ácido de cada lado da equação. A seta aponta do ácido mais forte para o mais fraco: o sentido do equilíbrio.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["ácido da esquerda", `${N[p.left]}, ${m(P[p.left])}`], ["ácido da direita", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "pKa dos hidretos simples ao longo do período 2 (C, N, O, F) e descendo o grupo 17 (F, Cl, Br, I).", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "O ácido destacado e sua base conjugada desenhada em escala. Descendo o grupo 17, o ânion cresce, sua carga se espalha e o ácido se fortalece.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["base conjugada", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "Etóxido: a carga em um só oxigênio, sem ter para onde ir.", facts: () => [["pKa do etanol", `${P.ethanol}`]] },
  phenoxide: { text: "Fenóxido: a carga espalhada do oxigênio para os carbonos orto e para do anel.", facts: () => [["pKa do fenol", `${P.phenol}`]] },
  acetate: { text: "Acetato: a carga dividida igualmente por dois oxigênios.", facts: () => [["pKa do ácido acético", `${P.acetic}`]] },
  q0: { text: "A carga do etóxido, toda no oxigênio.", facts: () => [["átomos que a dividem", '1']] },
  q1: { text: "A carga do fenóxido: oxigênio e três carbonos do anel (orto, orto, para) nas estruturas de ressonância.", facts: () => [["átomos que a dividem", '4']] },
  q2: { text: "A carga do acetato: metade em cada oxigênio.", facts: () => [["átomos que a dividem", "2, ambos O"]] },
  chloro: { text: "Ácido acético com 0 a 3 cloros no carbono ao lado do grupo carboxila.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "Cada ligação C–Cl é polarizada em direção ao cloro. O puxão passa pelas ligações σ e retira densidade do carboxilato, estabilizando sua carga.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "pKa com 0, 1, 2 e 3 cloros.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "Trifluoreto de boro e amônia, antes e depois da formação da ligação B–N. O boro passa de plano a tetraédrico.", facts: () => [["B antes", "6 elétrons de valência, sp²"], ["B depois", "sp³, carga formal −1"], ["N depois", "quatro ligações, carga formal +1"]] },
  lp: { text: "O par isolado do nitrogênio, os elétrons da base de Lewis. A seta curva o leva ao orbital p vazio do boro.", facts: () => [['donor', "N (base de Lewis, nucleófilo)"], ['acceptor', "B (ácido de Lewis, eletrófilo)"]] },
};
