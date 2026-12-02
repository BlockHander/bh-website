// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const CV = M.CONCAVE, CX = M.CONVEX;
const si = (O, so) => M.imageAt(O.f, so);
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th><i>M</i></th><th>imagem</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so), 2)}</td><td>${f(M.magOf(O.f, so), 2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so), 2)}\ \text{cm} \\ M &= -\frac{s_i}{s_o} = ${t(M.magOf(O.f, so), 2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Espelhos e reflexão", sub: "espelhos planos, esféricos e de canto",
    body: `
      <p class="lede">Um espelho devolve cada raio pela lei da reflexão, θ<sub>i</sub> = θ<sub>r</sub>. Curve o espelho, e os raios de um ponto do objeto podem se encontrar de novo num ponto: uma imagem.</p>
      <p>Na figura, uma seta vermelha desliza ao longo do eixo de um espelho côncavo. Três raios da sua ponta se refletem e se cruzam na ponta da imagem azul, que cresce, encolhe, fica direita e passa para trás do espelho quando o objeto cruza o foco.</p>
      <p>Este capítulo começa pelo espelho plano, depois encontra onde os espelhos curvos focalizam e onde essa regra falha, deduz a equação do espelho para todos os casos e termina com espelhos que devolvem a luz exatamente de onde ela veio.</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Um espelho côncavo forma uma imagem",
  },
  {
    kicker: '2.1', title: "Espelhos planos", sub: "qual deve ser a altura de um espelho",
    body: `
      <p class="lede">Os raios de cada ponto de um objeto se refletem num espelho plano e se afastam uns dos outros. Prolongados para trás, eles se encontram num ponto atrás do espelho, tão atrás quanto o objeto está na frente: uma <b>imagem virtual</b>, direita e do mesmo tamanho.</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad M = 1`)}</div>
      <p>A imagem é invertida de frente para trás, não da esquerda para a direita: uma mão apontando para o espelho tem uma imagem apontando de volta para fora dele. É por isso que a escrita parece ao contrário num espelho.</p>
      <p><b>Qual deve ser a altura de um espelho para você se ver por inteiro?</b> Na figura, uma pessoa de ${M.PERSON.h} cm de altura, com os olhos a ${M.PERSON.eye} cm, está diante de um espelho de parede. O raio do topo da cabeça chega ao olho refletindo a meio caminho entre as duas alturas, em ${M.TOP_HIT} cm; o raio dos pés reflete a meio caminho entre o chão e o olho, em ${M.FOOT_HIT} cm. O espelho precisa apenas da faixa entre eles:</p>
      <div class="eq">${tex(String.raw`${M.TOP_HIT} - ${M.FOOT_HIT} = ${M.MIRROR_NEED}\ \text{cm} = \tfrac{1}{2}\,(${M.PERSON.h}\ \text{cm})`)}</div>
      <p>Metade da sua altura, e a distância não importa: quando a pessoa se afasta de ${M.PL.lo} para ${M.PL.hi} cm, os dois pontos de reflexão ficam no lugar.</p>
      <p>Mais dois fatos decorrem de θ<sub>i</sub> = θ<sub>r</sub>. Girar um espelho por um ângulo φ gira o raio refletido por 2φ, e é assim que os escâneres a laser e os galvanômetros antigos ampliam uma pequena rotação. E dois espelhos formando um ângulo α produzem 360°/α − 1 imagens quando isso é um número inteiro: ${M.imagesOf(90)} a 90°, ${M.imagesOf(60)} a 60°.</p>
`,
    cam: { target: [ST.plane, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'need', look: {}, scene: 'plane',
    fig: "Um espelho com metade da sua altura",
  },
  {
    kicker: '2.2', title: "Espelhos esféricos e a aproximação paraxial", sub: "onde os raios paralelos se encontram, quase",
    body: `
      <p class="lede">Um espelho esférico côncavo de raio <i>R</i> tem seu centro de curvatura <i>C</i> a uma distância <i>R</i> à sua frente. Toda normal ao espelho passa por <i>C</i>, então a lei da reflexão pode ser aplicada em qualquer ponto dele.</p>
      <p>Um raio paralelo ao eixo, à altura <i>h</i>, atinge o espelho onde sua normal faz um ângulo θ com o eixo, sen θ = <i>h</i>/<i>R</i>. Ele se reflete em θ do outro lado da normal e cruza o eixo a uma distância <i>R</i>/(2 cos θ) de <i>C</i>, então, medida a partir do espelho,</p>
      <div class="eq">${tex(String.raw`x = R - \frac{R}{2\cos\theta}`)}</div>
      <p>Para raios próximos do eixo (os raios <b>paraxiais</b>), cos θ ≈ 1 e todos se cruzam no <b>foco</b> <i>F</i>:</p>
      <div class="eq">${tex(String.raw`f = \frac{R}{2} = \frac{${M.R}\ \text{cm}}{2} = ${M.F}\ \text{cm}`)}</div>
      <p>Mais longe do eixo, eles se cruzam antes de <i>F</i>. Um raio em <i>h</i> = ${M.CA.ex} cm neste espelho de ${M.R} cm cruza em ${M.crossAt(M.CA.ex).toFixed(2)} cm, ${M.LSA(M.CA.ex).toFixed(2)} cm mais perto do espelho. Esse borrão é a <b>aberração esférica</b>; o envelope brilhante traçado pelos raios que se cruzam é uma <b>cáustica</b>, a curva de luz no fundo de uma xícara de café. Na figura, a abertura aumenta de ${M.CA.lo} para ${M.CA.hi} cm e os raios da borda (vermelhos) se afastam de <i>F</i>.</p>
      <p>Um espelho <b>parabólico</b>, de profundidade <i>h</i>²/(4<i>f</i>) à altura <i>h</i>, envia todo raio paralelo ao seu eixo por um único ponto. Perto do eixo, uma parábola e uma esfera de raio 2<i>f</i> coincidem, e por isso as regras paraxiais abaixo valem para ambas. Os espelhos de grandes telescópios são parabólicos (ou de formas mais complexas); os faróis de carro usam a mesma forma ao contrário, com a lâmpada em <i>F</i>.</p>
`,
    cam: { target: [ST.caustic - 4.4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'edge', look: {}, scene: 'caustic',
    fig: "Aberração esférica",
  },
  {
    kicker: '2.3', title: "Espelhos côncavos e a equação do espelho", sub: "uma equação para todos os casos",
    body: `
      <p class="lede">Três <b>raios principais</b> da ponta de um objeto localizam sua imagem: um paralelo ao eixo se reflete por <i>F</i>; um por <i>F</i> se reflete paralelo; um até o vértice se reflete simetricamente em relação ao eixo.</p>
      <p>Triângulos semelhantes nesse diagrama dão, para raios paraxiais, a <b>equação do espelho</b> e o <b>aumento</b>:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_o} + \frac{1}{s_i} = \frac{1}{f} = \frac{2}{R}, \qquad M = \frac{h_i}{h_o} = -\frac{s_i}{s_o}`)}</div>
      <p>Sinais: <i>s</i><sub>i</sub> > 0 é uma imagem real na frente do espelho, <i>s</i><sub>i</sub> < 0 uma virtual atrás dele; <i>M</i> < 0 significa invertida. Com <i>f</i> = +${M.F} cm e o objeto a ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Além de <i>C</i>, a imagem é real, invertida e reduzida; em <i>C</i>, tem o mesmo tamanho; entre <i>C</i> e <i>F</i>, é ampliada; em <i>F</i>, os raios saem paralelos e não há imagem; dentro de <i>F</i>, a imagem é virtual, direita e ampliada. Esse último caso é um espelho de barbear ou de maquiagem.</p>
`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvRay1', look: {}, scene: 'concave',
    fig: "Um espelho côncavo",
  },
  {
    kicker: '2.4', title: "Espelhos convexos", sub: "um campo de visão maior, uma imagem menor",
    body: `
      <p class="lede">Um espelho <b>convexo</b> abaulado em direção ao objeto. Raios paralelos se refletem como se viessem de um foco atrás dele, então sua distância focal é negativa: aqui <i>f</i> = −<i>R</i>/2 = ${f(CX.f, 0)} cm.</p>
      <p>Vale a mesma equação do espelho. Para um objeto a ${g(CX.ex)} cm:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Para qualquer objeto real, 1/<i>s</i><sub>i</sub> = 1/<i>f</i> − 1/<i>s</i><sub>o</sub> é negativo, então um espelho convexo sempre forma uma imagem <b>virtual, direita e reduzida</b> entre o espelho e <i>F</i>. Em troca, mostra um campo de visão amplo: espelhos de segurança de lojas e retrovisores do lado do passageiro dos carros.</p>
      <p>Um retrovisor típico do passageiro tem <i>R</i> ≈ ${g(M.CAR.R / 100)} m, então <i>f</i> = ${f(M.CAR_F / 100, 1)} m. Um carro a ${g(M.CAR.so / 100)} m atrás aparece em <i>s</i><sub>i</sub> = ${f(M.CAR_SI / 100, 2)} m com <i>M</i> = ${M.CAR_M.toFixed(4)}: uma imagem de 1/${(1 / M.CAR_M).toFixed(0)} do tamanho do carro, menor do que um espelho plano mostraria. O cérebro julga a distância pelo tamanho, então coloca o carro mais longe do que está; daí o aviso gravado no vidro, objetos no espelho estão mais próximos do que parecem.</p>
`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Um espelho convexo",
  },
  {
    kicker: '2.5', title: "Espelhos de canto e retrorrefletores", sub: "devolvendo a luz em linha reta",
    body: `
      <p class="lede">Cada reflexão inverte a componente do raio ao longo da normal do espelho. Duas reflexões seguidas, em espelhos que formam um ângulo α, giram o raio por um ângulo fixo, qualquer que seja a direção de onde veio:</p>
      <div class="eq">${tex(String.raw`\delta = 360^\circ - 2\alpha`)}</div>
      <p>Na figura, o ângulo entre os espelhos varia de ${M.CO.lo}° a ${M.CO.hi}°, e o raio azul de saída varia o dobro. Em α = 90°, o desvio é ${M.deviationOf(90)}°: o raio sai exatamente antiparalelo ao caminho de chegada, qualquer que seja seu ângulo, desde que atinja os dois espelhos.</p>
      <p>Três espelhos que se encontram em ângulos retos, um <b>canto cúbico</b>, fazem o mesmo em três dimensões: cada reflexão inverte uma componente da direção, então (<i>x</i>, <i>y</i>, <i>z</i>) vira (−<i>x</i>, −<i>y</i>, −<i>z</i>). Os refletores de bicicleta e as placas de trânsito usam arranjos de pequenos cantos cúbicos, e os arranjos de cantos cúbicos deixados na Lua pelas missões Apollo 11, 14 e 15 ainda devolvem pulsos de laser disparados da Terra. Cronometrar a ida e volta mede a distância Terra–Lua com precisão de milímetros, e mostra a Lua se afastando cerca de 3.8 cm por ano.</p>
`,
    cam: { target: [ST.corner + 2.2, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'cornerRay', look: {}, scene: 'corner',
    fig: "Dois espelhos em ângulo",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${x.toFixed(1)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
const imgFacts = (scene, O) => s => fx(s, scene, c => { const so = M.soOf(scene, c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [["<i>s</i><sub>o</sub>", cm(so)], ["<i>s</i><sub>i</sub>", cm(i)], ['M', M.magOf(O.f, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [["<i>s</i><sub>o</sub>", cm(so)], ['image', M.kindOf(O.f, so)]]; });
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ['R', cm(M.R)]] },
    [`${p}Object`]: { text: `O objeto: uma seta vermelha de ${O.h} cm de altura sobre o eixo. Ela desliza para dentro e para fora, parando em ${O.stops.map(g).join(', ')} cm.`, facts: s => fx(s, scene, c => [["<i>s</i><sub>o</sub>", cm(M.soOf(scene, c))], ["<i>h</i><sub>o</sub>", cm(O.h)]]) },
    [`${p}Image`]: { text: "A imagem da ponta da seta é onde os raios da ponta se encontram (real, linha cheia) ou de onde parecem vir quando prolongados para trás (virtual, linha clara).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
export const PLATES = {
  wall: { text: "A parede onde o espelho está pendurado. Só a parte entre os dois pontos de reflexão precisa ser espelho.", facts: () => [] },
  need: { text: `O espelho de que você precisa: de ${M.FOOT_HIT} cm (a meio caminho até os olhos) a ${M.TOP_HIT} cm (a meio caminho entre os olhos e o topo da cabeça). Ele tem metade da sua altura e não depende de quão longe você está.`, facts: () => [["borda inferior", `${M.FOOT_HIT} cm`], ["borda superior", `${M.TOP_HIT} cm`], ['length', `${M.MIRROR_NEED} cm`]] },
  person: { text: `Uma pessoa de ${M.PERSON.h} cm de altura, com os olhos a ${M.PERSON.eye} cm, aproximando-se e afastando-se do espelho.`, facts: s => fx(s, 'plane', c => [['distance', cm(M.planeD(c))]]) },
  mirrorImage: { text: "A imagem: virtual, direita, do mesmo tamanho, tão atrás do espelho quanto a pessoa está na frente.", facts: s => fx(s, 'plane', c => [["<i>s</i><sub>i</sub>", cm(-M.planeD(c))], ['M', '1']]) },
  sightRays: { text: "Os raios do topo da cabeça e dos pés que chegam ao olho. Cada um se reflete onde a reta do olho a esse ponto da imagem cruza o espelho.", facts: () => [["o raio do topo reflete em", `${M.TOP_HIT} cm`], ["o raio dos pés reflete em", `${M.FOOT_HIT} cm`]] },
  sphere: { text: `Um espelho esférico côncavo, de raio ${M.R} cm. Suas normais passam todas pelo centro de curvatura C.`, facts: () => [['R', cm(M.R)], ["f = R/2", cm(M.F)]] },
  focus: { text: "O foco paraxial F, a meio caminho do espelho a C, e o próprio C. Raios próximos do eixo cruzam o eixo em F.", facts: () => [['F', `${M.F} cm do espelho`], ['C', `${M.R} cm`]] },
  parallel: { text: "Raios chegando paralelos ao eixo, em alturas distribuídas pela abertura do espelho. Cada um obedece a θ_i = θ_r em relação à sua própria normal.", facts: s => fx(s, 'caustic', c => [['half-opening', cm(M.capOf(c))]]) },
  edge: { text: "Os raios da borda, os mais afastados do eixo. Eles o cruzam antes de F: aberração esférica.", facts: s => fx(s, 'caustic', c => { const h = M.capOf(c); return [['height', cm(h)], ["cruza em", `${M.crossAt(h).toFixed(2)} cm`], ["antes de F por", `${M.LSA(h).toFixed(2)} cm`]]; }) },
  ...imagePlates('cv', 'concave', CV, `Um espelho côncavo, de raio ${M.R} cm. Raios paraxiais paralelos ao eixo se refletem por F, ${M.F} cm à frente.`,
    ["Chega paralelo ao eixo e se reflete passando por F (ou, com o objeto dentro de F, afasta-se como se viesse de um ponto atrás).", "Passa por F (ou, com o objeto dentro de F, vem da direção de F) e se reflete paralelo ao eixo.", "Atinge o vértice, onde a normal é o eixo, e se reflete no mesmo ângulo do outro lado."]),
  ...imagePlates('cx', 'convex', CX, `Um espelho convexo, de raio ${M.R} cm, com o foco a ${M.F} cm atrás dele: f = ${f(CX.f, 0)} cm.`,
    ["Chega paralelo ao eixo e se reflete como se viesse de F, atrás do espelho.", "Dirige-se a F, atrás do espelho, e se reflete paralelo ao eixo.", "Incide no vértice e se reflete com o mesmo ângulo do outro lado do eixo."]),
  mirrorA: { text: "Espelho A, ao longo da base do quadro. O raio o atinge primeiro.", facts: () => [] },
  mirrorB: { text: "Espelho B, articulado a A no vértice. O ângulo entre eles varia para a frente e para trás.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))]]) },
  cornerRay: { text: "O raio: entrada (vermelho), reflexão em A, reflexão em B e saída (azul). Duas reflexões o giram por 360° − 2α, qualquer que seja sua direção inicial.", facts: s => fx(s, 'corner', c => { const a = M.cornerAngle(c); return [['α', deg(a)], ['reflections', `${M.cornerPath(a).hits}`], ["girado por", deg(M.turned(a))]]; }) },
  cornerAngle: { text: "O ângulo α entre os espelhos. Em 90°, o raio volta em linha reta.", facts: s => fx(s, 'corner', c => [['α', deg(M.cornerAngle(c))], ["360° − 2α", deg(M.deviationOf(M.cornerAngle(c)))]]) },
};
