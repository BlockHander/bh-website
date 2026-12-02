// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CL = M.CONV, DL = M.DIV, S = M.SURF, P = M.PAIR, PX = M.PAIR_EX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imagem</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Refração e lentes", sub: "superfícies curvas, lentes delgadas e pares de lentes",
    body: `
      <p class="lede">Uma lente são duas superfícies curvas de vidro. Cada uma desvia a luz pela lei de Snell, e sua curvatura é escolhida para que todos os raios de um ponto do objeto se desviem para um ponto da imagem.</p>
      <p>Na figura, uma seta vermelha desliza ao longo do eixo de uma lente convergente. Três raios da sua ponta atravessam a lente e se encontram na imagem azul, real e invertida enquanto a seta está fora do foco, virtual e direita quando ela passa para dentro.</p>
      <p>Este capítulo constrói a lente a partir de uma superfície curva, encontra sua distância focal a partir da forma (a equação dos fabricantes de lentes), trabalha com a equação das lentes delgadas para lentes convergentes e divergentes, e depois junta duas lentes, o início de todo instrumento óptico.</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Uma lente forma uma imagem",
  },
  {
    kicker: '3.1', title: "Refração numa superfície curva", sub: "uma superfície já forma uma imagem",
    body: `
      <p class="lede">A luz de um ponto no ar atinge a ponta arredondada de uma barra de vidro. Cada raio encontra a superfície num ângulo próprio com a normal, que aponta para o centro de curvatura, e se desvia pela lei de Snell. Perto do eixo, todos se desviam para um ponto dentro do vidro.</p>
      <p>Para raios paraxiais, sen θ ≈ θ, e a geometria dá uma equação para uma única superfície esférica entre os índices <i>n</i><sub>1</sub> e <i>n</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{n_1}{s_o} + \frac{n_2}{s_i} = \frac{n_2 - n_1}{R}`)}</div>
      <p><i>R</i> é positivo aqui porque o centro de curvatura está no vidro, atrás da superfície. Com <i>R</i> = +${S.R} cm, <i>n</i><sub>2</sub> = ${S.n2.toFixed(2)} e uma fonte a ${S.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{${S.n2.toFixed(2)}}{s_i} = \frac{${(S.n2 - S.n1).toFixed(2)}}{${S.R}} - \frac{${S.n1.toFixed(2)}}{${S.ex}} \quad\Rightarrow\quad s_i = ${M.SURF_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>A luz de muito longe (<i>s</i><sub>o</sub> → ∞) focaliza em <i>n</i><sub>2</sub><i>R</i>/(<i>n</i><sub>2</sub> − <i>n</i><sub>1</sub>) = ${M.SURF_F2.toFixed(0)} cm lá dentro. A córnea do olho funciona assim: a maior parte da focalização do olho é feita por essa superfície curva.</p>
      <p>Uma superfície plana é o caso <i>R</i> → ∞, que dá <i>s</i><sub>i</sub> = −(<i>n</i><sub>2</sub>/<i>n</i><sub>1</sub>)<i>s</i><sub>o</sub>: <b>profundidade aparente</b>. Olhando para baixo na água, um peixe a ${M.FISH.depth} cm de profundidade parece estar a apenas ${M.FISH_SEEN.toFixed(0)} cm (${M.FISH.depth} × ${M.N_AIR.toFixed(2)}/${M.N_WATER}), e por isso as piscinas parecem mais rasas do que são.</p>
`,
    cam: { target: [ST.surface + 1.3, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'surfRays', look: {}, scene: 'surface',
    fig: "Uma superfície curva de vidro",
  },
  {
    kicker: '3.2', title: "A equação dos fabricantes de lentes", sub: "distância focal a partir da forma",
    body: `
      <p class="lede">Uma lente delgada são duas superfícies próximas. A primeira forma uma imagem dentro do vidro; essa imagem é o objeto para a segunda. Aplicando duas vezes a equação de uma superfície, desprezando a espessura, obtém-se a <b>equação dos fabricantes de lentes</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = (n - 1)\left(\frac{1}{R_1} - \frac{1}{R_2}\right)`)}</div>
      <p>Cada <i>R</i> é positivo quando seu centro de curvatura está além da lente (do lado para onde a luz sai). Uma lente biconvexa simétrica tem <i>R</i><sub>1</sub> = +<i>R</i>, <i>R</i><sub>2</sub> = −<i>R</i>. Com <i>n</i> = ${M.LM.n.toFixed(2)} e <i>R</i> = ${M.LM.ex} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = ${(M.LM.n - 1).toFixed(2)}\left(\frac{1}{${M.LM.ex}} + \frac{1}{${M.LM.ex}}\right) \quad\Rightarrow\quad f = ${M.LM_EX.toFixed(0)}\ \text{cm}`)}</div>
      <p>Achate um lado (<i>R</i><sub>2</sub> → ∞) e <i>f</i> dobra para ${M.PCX.toFixed(0)} cm. Na figura, <i>R</i> varia de ${M.LM.hi} cm até ${M.LM.lo} cm e volta; quanto mais curva a lente, mais perto seu foco.</p>
      <p>O fator <i>n</i> − 1 é na verdade <i>n</i><sub>lente</sub>/<i>n</i><sub>meio</sub> − 1. Ponha a mesma lente debaixo d’água e esse fator cai de ${(M.LM.n - 1).toFixed(2)} para ${(M.LM.n / M.N_WATER - 1).toFixed(3)}: sua distância focal cresce para ${M.LM_WATER.toFixed(0)} cm. É por isso que seus olhos, que dependem do degrau ar-tecido da córnea, veem um borrão debaixo d’água sem óculos de natação.</p>
      <p>Os oculistas usam a <b>vergência</b> em vez da distância focal: <i>P</i> = 1/<i>f</i> em dioptrias (di) quando <i>f</i> está em metros. A lente de ${M.LM_EX.toFixed(0)} cm tem +${M.power(M.LM_EX).toFixed(0)} di.</p>
`,
    cam: { target: [ST.lensmaker + 3, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'lmFocus', look: {}, scene: 'lensmaker',
    fig: "A distância focal de uma lente a partir da sua curvatura",
  },
  {
    kicker: '3.3', title: "Lentes convergentes", sub: "a equação das lentes delgadas",
    body: `
      <p class="lede">Uma lente delgada obedece à mesma equação de um espelho, com a imagem agora do outro lado quando é real:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f}, \qquad M = -\frac{s_i}{s_o}`)}</div>
      <p>Três raios principais localizam a imagem: paralelo ao eixo, saindo pelo foco distante; pelo foco próximo, saindo paralelo; pelo centro, em linha reta (as faces são paralelas ali, e a lente é delgada). Para <i>f</i> = +${CL.f} cm e um objeto a ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Além de 2<i>f</i>: real, invertida, reduzida, como numa câmera ou no olho. Entre <i>f</i> e 2<i>f</i>: real, invertida, ampliada, como num projetor. Dentro de <i>f</i>: virtual, direita, ampliada, uma lupa.</p>
`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 56 }, lit: 'clRay1', look: {}, scene: 'conv',
    fig: "Uma lente convergente",
  },
  {
    kicker: '3.4', title: "Lentes divergentes", sub: "mais fina no meio, sempre virtual",
    body: `
      <p class="lede">Uma lente <b>divergente</b> é mais fina no meio. Pela equação dos fabricantes de lentes, sua distância focal é negativa: raios paralelos se abrem como se viessem do foco do lado de entrada. Aqui <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Os raios principais: paralelo na entrada, saindo como se viesse do <i>F</i> próximo; apontado para o <i>F</i> distante, saindo paralelo; pelo centro, em linha reta. Os raios que saem nunca se encontram; prolongados para trás (tracejados), eles se encontram do lado do objeto. Para um objeto a ${g(DL.ex)} cm:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Para qualquer objeto real, a imagem é <b>virtual, direita e reduzida</b>, entre a lente e <i>F</i>. Os óculos para miopia são divergentes: esta lente tem ${f(M.power(DL.f), 0)} di (Capítulo 4).</p>
`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 54 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Uma lente divergente",
  },
  {
    kicker: '3.5', title: "Sistemas de duas lentes", sub: "a imagem de uma lente é o objeto da seguinte",
    body: `
      <p class="lede">Com duas lentes, encontre a imagem da primeira e trate-a como objeto da segunda. As ampliações se multiplicam.</p>
      <p>Na figura, a lente 1 (<i>f</i><sub>1</sub> = +${P.f1} cm) tem um objeto a ${P.so1} cm à sua frente, então sua imagem está a ${f(PX.si1, 0)} cm, invertida, <i>M</i><sub>1</sub> = ${f(PX.m1, 0)}. A lente 2 (<i>f</i><sub>2</sub> = +${P.f2} cm) está ${P.ex} cm atrás da lente 1, então essa imagem está ${f(PX.so2, 0)} cm à sua frente:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_{i2}} = \frac{1}{${P.f2}} - \frac{1}{${f(PX.so2, 0)}} \;\Rightarrow\; s_{i2} = ${f(PX.si2, 0)}\ \text{cm}, \qquad M = M_1 M_2 = (${t(PX.m1, 0)})(${t(PX.m2, 0)}) = ${t(PX.m, 0)}`)}</div>
      <p>A imagem final é real, direita e com o dobro da altura do objeto, a ${f(PX.x2, 0)} cm da lente 1. Quando a lente 2 se move entre ${P.lo} e ${P.hi} cm, a primeira imagem fica no lugar e a final desliza e muda de tamanho.</p>
      <p>Lentes delgadas em contato simplesmente somam suas potências, <i>P</i> = <i>P</i><sub>1</sub> + <i>P</i><sub>2</sub>: uma lente de +${M.power(M.TOUCH.f1).toFixed(0)} di junto a uma de ${f(M.power(M.TOUCH.f2), 0)} di age como uma de +${M.power(M.TOUCH_F).toFixed(0)} di, <i>f</i> = ${M.TOUCH_F.toFixed(1)} cm. Separadas por <i>d</i>, a distância focal do par é</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{f_1} + \frac{1}{f_2} - \frac{d}{f_1 f_2}`)}</div>
`,
    cam: { target: [ST.pair + 5, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'image2', look: {}, scene: 'pair',
    fig: "Duas lentes em sequência",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['P', `${f(M.power(O.f), 0)} D`]] },
    [`${p}Object`]: { text: `O objeto: uma seta vermelha de ${O.h} cm de altura sobre o eixo. Ela desliza para dentro e para fora, parando em ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "A imagem da ponta da seta é onde os raios da ponta se encontram (real, linha cheia) ou de onde parecem vir quando prolongados para trás (virtual, linha clara).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  rod: { text: `Uma barra de vidro, índice ${S.n2.toFixed(2)}, com uma ponta arredondada de raio ${S.R} cm cujo centro está dentro do vidro.`, facts: () => [['n₂', S.n2.toFixed(2)], ['R', cm(S.R)], ['F′', cm(M.SURF_F2)]] },
  surfObject: { text: "Uma fonte pontual sobre o eixo, no ar. Seus raios se abrem em direção ao vidro.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>o</sub>", cm(M.surfSo(c))]]) },
  surfImage: { text: "A imagem: o ponto no vidro onde os raios refratados se encontram.", facts: s => fx(s, 'surface', c => [["<i>s</i><sub>i</sub>", cm(M.surfImage(M.surfSo(c)))]]) },
  surfRays: { text: "Raios da fonte. Cada um se desvia pela lei de Snell em sua própria normal, que aponta para o centro de curvatura; perto do eixo, todos se encontram na imagem.", facts: s => fx(s, 'surface', c => { const so = M.surfSo(c); return [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(M.surfImage(so))]]; }) },
  lmLens: { text: `Uma lente biconvexa simétrica, índice ${M.LM.n.toFixed(2)}. Suas faces se curvam mais e ela engrossa à medida que R diminui.`, facts: s => fx(s, 'lensmaker', c => [["R₁ = −R₂", cm(M.lmR(c))]]) },
  lmFocus: { text: "O foco: onde os raios paralelos ao eixo se cruzam depois da lente.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c), fl = M.lensmaker(M.LM.n, R, -R); return [['f', cm(fl)], ['P', `${M.power(fl).toFixed(1)} D`]]; }) },
  lmRays: { text: "Raios paralelos ao eixo, cada um desviado na lente em direção ao foco.", facts: s => fx(s, 'lensmaker', c => { const R = M.lmR(c); return [['f', cm(M.lensmaker(M.LM.n, R, -R))]]; }) },
  ...imagePlates('cl', 'conv', CL, `Uma lente convergente delgada, f = +${g(CL.f)} cm: um foco a ${g(CL.f)} cm de cada lado.`,
    ["Chega paralelo ao eixo e sai pelo foco distante (ou como se viesse do próximo, para um objeto dentro de F).", "Passa pelo foco do lado de cá (ou vem da sua direção) e sai paralelo ao eixo.", "Passa pelo centro da lente, onde suas faces são paralelas, e segue em linha reta."]),
  ...imagePlates('dl', 'div', DL, `Uma lente divergente delgada, f = ${f(DL.f, 0)} cm.`,
    ["Chega paralelo ao eixo e sai como se viesse do foco do lado de cá.", "Dirige-se ao foco do lado oposto e sai paralelo ao eixo.", "Passa pelo centro da lente e segue em linha reta."]),
  lens1: { text: `Lente 1, convergente, f₁ = +${P.f1} cm.`, facts: () => [['f₁', cm(P.f1)], ["<i>s</i><sub>o1</sub>", cm(P.so1)], ["<i>s</i><sub>i1</sub>", cm(PX.si1)]] },
  lens2: { text: `Lente 2, convergente, f₂ = +${P.f2} cm. Ela desliza entre ${P.lo} e ${P.hi} cm da lente 1.`, facts: s => fx(s, 'pair', c => { const d = M.pairD(c), r = M.pairImage(d); return [['d', cm(d)], ["<i>s</i><sub>o2</sub>", cm(r.so2)], ["<i>s</i><sub>i2</sub>", cm(r.si2)]]; }) },
  pairObject: { text: `O objeto, com ${P.h} cm de altura, a ${P.so1} cm à frente da lente 1.`, facts: () => [['h', cm(P.h)]] },
  image1: { text: "A imagem formada pela lente 1: real, invertida, do mesmo tamanho. A lente 2 a vê como seu objeto.", facts: () => [['at', cm(PX.si1)], ['M₁', f(PX.m1, 2)]] },
  image2: { text: "A imagem final, formada pela lente 2 a partir da primeira imagem. Invertida duas vezes, é direita.", facts: s => fx(s, 'pair', c => { const r = M.pairImage(M.pairD(c)); return [["da lente 1", cm(r.x2)], ['M', f(r.m, 2)]]; }) },
  pairRays: { text: "Três raios da ponta do objeto, traçados pelas duas lentes. Eles se cruzam na primeira imagem e de novo na final.", facts: () => [] },
};
