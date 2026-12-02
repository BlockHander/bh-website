// Chapter 8 of Statics, page by page: centroids and area moments of inertia (center of gravity, centroids by
// integration, composite areas, the second moment of area, the parallel-axis theorem, the radius of gyration).
// Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e6 = (x, n = 2) => `${f(x / 1e6, n)} × 10<sup>6</sup>`;
const LP = M.LP, TS = M.TS, PK = M.PLK, IB = M.IB, SQ = M.SQ;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -8, el: o.el ?? 6, dist: o.dist ?? 11 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const [WEB, FL] = TS.parts;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Centroides", sub: "onde um corpo se equilibra",
    body: `
      <p class="lede">Cada pedaço de um corpo tem peso, mas, para o equilíbrio, podemos substituir tudo por uma única força: o peso total, aplicado no <b>centro de gravidade</b> <i>G</i>.</p>
      <p>Para uma placa plana de espessura e material uniformes, <i>G</i> é o <b>centroide</b> da sua área, a posição média da área:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\Sigma \tilde{x} A}{\Sigma A}, \qquad \bar{y} = \frac{\Sigma \tilde{y} A}{\Sigma A}`)}</div>
      <p>Pendure uma placa por um pino e ela gira até que <i>G</i> fique bem abaixo do pino, pois em qualquer outra posição o seu peso teria um momento em relação a ele. Trace a linha vertical, pendure a placa por um segundo furo, e as duas linhas se cruzam em <i>G</i>.</p>
      <p>Esta placa em L tem lados de ${LP.a} m e ${LP.t} m de largura. Divida-a na parte vertical (${f(LP.parts[0].A, 2)} m²) e na base (${f(LP.parts[1].A, 2)} m²):</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{0.1(0.16) + 0.5(0.12)}{0.28} = 0.271\ \text{m}`)}</div>
      <p>e <i>ȳ</i> = ${f(LP.y, 3)} m, por simetria. Esse ponto está no vão do canto, fora do metal: um centroide não precisa estar dentro do corpo.</p>`,
    cam: cam('cg', 2.3, { dist: 14 }), lit: 'cg', scene: 'cg', look: {},
    fig: "Uma placa em L pendurada por dois furos",
  },
  {
    kicker: '8.1', title: "Centroides por integração", sub: "some tiras finas",
    body: `
      <p class="lede">Para uma borda curva ou inclinada, corte a área em tiras finas e deixe as somas virarem integrais:</p>
      <div class="eq">${tex(String.raw`\bar{y} = \frac{\int \tilde{y}\, dA}{\int dA}`)}</div>
      <p>Em um triângulo de base <i>b</i> e altura <i>h</i>, uma tira na altura <i>y</i> tem largura <i>b</i>(<i>h</i> − <i>y</i>)/<i>h</i>, logo d<i>A</i> = (<i>b</i>/<i>h</i>)(<i>h</i> − <i>y</i>) d<i>y</i>:</p>
      <div class="eq">${tex(String.raw`\int_0^h y\,\frac{b}{h}(h - y)\,dy = \frac{bh^2}{6}, \qquad \int dA = \frac{bh}{2}, \qquad \bar{y} = \frac{h}{3}`)}</div>
      <p>A um terço da base, qualquer que seja a forma do triângulo: as tiras largas perto da base puxam a média para baixo.</p>
      <p>A mesma integral para um semicírculo de raio <i>r</i> dá <i>ȳ</i> = 4<i>r</i>/3π = ${f(M.SEMI, 3)}<i>r</i> acima do seu diâmetro. Engenheiros raramente integram duas vezes: tabelas listam os centroides das formas padrão, e as áreas compostas são montadas a partir delas.</p>`,
    cam: cam('integrate', 1.9, { dist: 13 }), lit: 'integrate', scene: 'integrate', look: {},
    fig: "Um triângulo percorrido por uma tira fina",
  },
  {
    kicker: '8.2', title: "Áreas compostas", sub: "formas que você já conhece",
    body: `
      <p class="lede">A maioria das seções é feita de retângulos, triângulos e círculos. Encontre a área e o centroide de cada um e, depois, calcule a média ponderada. Um furo conta como <b>área negativa</b>.</p>
      <p>Esta seção T é uma mesa de ${TS.fw} × ${TS.ft} mm sobre uma alma de ${TS.ww} × ${TS.wh} mm. Meça <i>ỹ</i> a partir da base:</p>
      ${tbl(['part', "<i>A</i> (mm²)", "<i>ỹ</i> (mm)", "<i>ỹA</i> (mm³)"], [['web', WEB.A, WEB.y, WEB.y * WEB.A], ['flange', FL.A, FL.y, FL.y * FL.A], ['total', TS.A, '', TS.parts.reduce((s, p) => s + p.y * p.A, 0)]])}
      <div class="eq">${tex(String.raw`\bar{y} = \frac{320\,000}{4000} = 80\ \text{mm}`)}</div>
      <p>A simetria coloca <i>x̄</i> na linha de centro da alma. As duas partes têm áreas iguais, então o centroide fica no meio do caminho entre os centroides delas.</p>`,
    cam: cam('composite', 1.7, { dist: 14 }), lit: 'composite', scene: 'composite', look: {},
    fig: "Uma seção T desmontada",
  },
  {
    kicker: '8.3', title: "Momento de inércia de uma área", sub: "o quanto a área está afastada de um eixo",
    body: `
      <p class="lede">Uma viga resiste à flexão esticando e comprimindo o seu material, e o material longe do eixo de flexão faz muito mais. A medida disso é o <b>momento de inércia de área</b>, ou segundo momento de área:</p>
      <div class="eq">${tex(String.raw`I_x = \int y^2\, dA`)}</div>
      <p>Cada tira conta pelo quadrado da sua distância <i>y</i> ao eixo. Para um retângulo de largura <i>b</i> e altura <i>h</i>, em relação ao eixo que passa pelo seu centroide:</p>
      <div class="eq">${tex(String.raw`\bar{I} = \frac{b h^3}{12}`)}</div>
      <p>Deite uma tábua de ${PK.b} × ${PK.h} mm e <i>Ī</i> = ${e6(PK.flat)} mm⁴. Coloque-a de lado e <i>Ī</i> = ${e6(PK.edge)} mm⁴: ${f(PK.edge / PK.flat, 0)} vezes mais, o quadrado de 200/50. É por isso que as vigas do piso ficam de lado.</p>`,
    cam: cam('inertia', 2.0, { dist: 13 }), lit: 'inertia', scene: 'inertia', look: {},
    fig: "Uma tábua girada de deitada para de lado",
  },
  {
    kicker: '8.4', title: "O teorema dos eixos paralelos", sub: "transferindo um momento de inércia",
    body: `
      <p class="lede">As tabelas dão o <i>Ī</i> de cada forma em relação ao seu próprio eixo pelo centroide. Para levá-lo a um eixo paralelo a uma distância <i>d</i>:</p>
      <div class="eq">${tex(String.raw`I = \bar{I} + A d^2`)}</div>
      <p>O termo <i>Ad</i>² nunca é negativo, então <i>I</i> é mínimo em relação ao eixo que passa pelo centroide.</p>
      <p>A seção T de 8.2, em relação ao seu próprio eixo pelo centroide, 80 mm acima: cada parte fica a ${f(Math.abs(WEB.d), 0)} mm dele.</p>
      ${tbl(['part', "<i>Ī</i> (mm⁴)", "<i>Ad</i>² (mm⁴)", "<i>I</i> (mm⁴)"], TS.parts.map(p => [p.name, e6(p.I, 3), e6(p.Ad2, 3), e6(p.Ix, 3)]).concat([['T-section', '', '', e6(TS.I, 3)]]))}
      <p>O <i>Ī</i> da própria mesa é minúsculo, mas ela fica longe do eixo: o termo <i>Ad</i>² faz quase todo o trabalho.</p>`,
    cam: cam('parallel', 1.8, { dist: 13 }), lit: 'parallel', scene: 'parallel', look: {},
    fig: "A seção T, parte por parte",
  },
  {
    kicker: '8.5', title: "Raio de giração", sub: "e por que as vigas têm forma de I",
    body: `
      <p class="lede">O <b>raio de giração</b> resume uma seção em um único número: a distância na qual toda a sua área, reunida em uma tira fina, teria o mesmo <i>I</i>.</p>
      <div class="eq">${tex(String.raw`k = \sqrt{\frac{I}{A}}`)}</div>
      <p>Tome ${IB.A} mm² de aço. Como uma barra quadrada maciça (${f(SQ.s)} mm de lado), <i>I</i> = ${e6(SQ.I)} mm⁴ e <i>k</i> = ${f(SQ.k)} mm. Remodelado como uma viga I de ${IB.hw + 2 * IB.tf} mm de altura, com mesas de ${IB.bf} × ${IB.tf} mm e uma alma de ${IB.tw} mm:</p>
      <div class="eq">${tex(String.raw`I = \frac{20(160)^3}{12} + 2\Big[\frac{100(20)^3}{12} + 2000(90)^2\Big] = 39.36 \times 10^6\ \text{mm}^4`)}</div>
      <p>O mesmo aço fica ${f(IB.ratio)} vezes mais difícil de dobrar, com <i>k</i> = ${f(IB.k)} mm. As mesas ficam onde a tensão de flexão é maior; a alma só as mantém afastadas.</p>
      <p>Na resistência dos materiais, <i>k</i> também define a esbeltez de uma coluna e, portanto, a facilidade com que ela flamba.</p>`,
    cam: cam('ibeam', 2.0, { dist: 12 }), lit: 'ibeam', scene: 'ibeam', look: {},
    fig: "Uma barra quadrada remodelada como viga I",
  },
];

export const PLATES = {
  cg: { text: "Pendurada por qualquer um dos furos, a placa gira até que o centroide G fique sob o pino.",
    facts: () => [['area', `${f(LP.A, 2)} m²`], ["<i>x̄</i>", `${f(LP.x, 3)} m`], ["<i>ȳ</i>", `${f(LP.y, 3)} m`]] },
  integrate: { text: "Uma tira dA na altura y; somadas da base ao vértice, a altura média delas é h/3.",
    facts: s => { const p = M.triAt(M.T(s, 'integrate')); return [["<i>y</i>", `${f(Math.min(p.y, M.TRI.h), 2)} m`], ["largura da tira", `${f(M.triWidth(Math.min(p.y, M.TRI.h)), 2)} m`], ["<i>ȳ</i>", `${f(M.TRI.y, 2)} m`]]; } },
  composite: { text: "O T como uma alma e uma mesa, cada uma com o seu centroide; juntas, 80 mm acima.",
    facts: () => [['web', `${WEB.A} mm² a ${WEB.y} mm`], ['flange', `${FL.A} mm² a ${FL.y} mm`], ["<i>ȳ</i>", `${TS.y} mm`]] },
  inertia: { text: "O eixo fica parado; girar a tábua afasta a sua área dele.",
    facts: s => { const phi = M.plankAt(M.T(s, 'inertia')); return [['turned', `${f(phi * 180 / Math.PI, 0)}°`], ["<i>I</i>", `${e6(M.plankI(phi))} mm⁴`], ['flat', `${e6(PK.flat)} mm⁴`], ["de lado", `${e6(PK.edge)} mm⁴`]]; } },
  parallel: { text: "O eixo pelo centroide de cada parte e a sua distância d ao do T.",
    facts: () => [['web', `${e6(WEB.Ix, 3)} mm⁴`], ['flange', `${e6(FL.Ix, 3)} mm⁴`], ["<i>I</i>", `${e6(TS.I, 3)} mm⁴`]] },
  ibeam: { text: "A mesma área de aço, com as mesas afastadas do eixo.",
    facts: s => { const m = M.morph(M.ibAt(M.T(s, 'ibeam'))); return [['area', `${IB.A} mm²`], ["<i>I</i>", `${e6(m.I)} mm⁴`], ["<i>k</i>", `${f(Math.sqrt(m.I / IB.A))} mm`]]; } },
};
