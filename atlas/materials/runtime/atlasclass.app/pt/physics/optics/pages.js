// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, UNIT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);           // true minus sign
const t = (x, n = 1) => (x < -5e-4 ? '-' : '') + Math.abs(x).toFixed(n);           // the same, for inside tex
const g = x => +x.toFixed(2) + '';                                                  // 22.5, 10, 6.67
const CV = M.CONCAVE, CX = M.CONVEX, CL = M.CONV, DL = M.DIV, S = M.SNELL;
const si = (O, so) => M.imageAt(O.f, so), mg = (O, so) => Math.abs(si(O, so) / so);
// where a board's middle sits, for the camera
const mid = (X, [x0, x1]) => X + (x0 + x1) / 2 * UNIT;
// the cases as the object slides: s_o, s_i, |M| and what kind of image
const cases = O => `<table class="data">
        <tr><th><i>s</i><sub>o</sub> (cm)</th><th><i>s</i><sub>i</sub> (cm)</th><th>|<i>M</i>|</th><th>imagem</th></tr>
        ${O.stops.map(so => `<tr><td>${g(so)}</td><td>${f(si(O, so))}</td><td>${mg(O, so).toFixed(2)}</td><td>${M.kindOf(O.f, so)}</td></tr>`).join('')}
      </table>`;
// the worked mirror / lens equation for object distance so
const worked = (O, so) => String.raw`\begin{aligned}\frac{1}{s_i} &= \frac{1}{f} - \frac{1}{s_o} = \frac{1}{${t(O.f, 0)}} - \frac{1}{${g(so)}} \\ s_i &= ${t(si(O, so))}\ \text{cm} \\ |M| &= \left|\frac{s_i}{s_o}\right| = \frac{${f(Math.abs(si(O, so)))}}{${g(so)}} = ${mg(O, so).toFixed(2)}\end{aligned}`;

export const PAGES = [
  {
    kicker: "Capítulo 17", title: "Óptica geométrica", sub: "espelhos, refração e lentes",
    body: `
      <p class="lede">A luz de cada ponto de um objeto se espalha em linhas retas. Um espelho ou uma lente curva essas linhas de modo que a luz de cada ponto volte a se juntar, ou pareça se juntar: esse ponto de encontro é uma imagem.</p>
      <p>Na figura, uma seta vermelha desliza ao longo do eixo de uma lente convergente. Três raios saindo da sua ponta atravessam a lente e se encontram do outro lado, onde a imagem azul aparece de cabeça para baixo. Aproxime o objeto para dentro do ponto focal e os raios deixam de se encontrar; prolongados para trás, parecem vir de uma imagem direita do mesmo lado do objeto.</p>
      <p>Este capítulo trata a luz como raios: como ela se reflete, como se curva ao passar de um material para outro e como espelhos e lentes usam as duas coisas para formar imagens, encontradas com diagramas de raios e com uma equação.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: 4, el: 7, dist: 48 }, lit: 'clImage', look: {}, scene: 'conv',
    fig: "Uma lente forma uma imagem",
  },
  {
    kicker: '17.1', title: "Reflexão", sub: "o ângulo de entrada é igual ao de saída",
    body: `
      <p class="lede">A luz se propaga a partir de uma fonte como uma onda. Um <b>raio</b> é uma linha traçada na direção em que a onda se propaga, perpendicular às suas frentes de onda. Um feixe de laser é quase um único raio.</p>
      <p>Os raios descrevem bem a luz sempre que as aberturas e os objetos que ela encontra são muito maiores que seu comprimento de onda. Falham onde a luz contorna bordas ou se sobrepõe a si mesma (difração e interferência); nesses casos é preciso o modelo ondulatório.</p>
      <p>Quando a luz se reflete em uma superfície, os ângulos são medidos a partir da <b>normal</b>, a reta perpendicular à superfície no ponto onde o raio incide. A <b>lei da reflexão</b>:</p>
      <div class="eq">${tex(String.raw`\theta_i = \theta_r`)}</div>
      <p>O raio incidente, a normal e o raio refletido estão todos em um mesmo plano. Um raio que incide a ${f(M.REFL_EX, 0)}° da normal sai a ${f(M.REFL_EX, 0)}° dela, do outro lado, de modo que o raio faz um desvio de ${f(180 - 2 * M.REFL_EX, 0)}° entre entrar e sair.</p>
      <p>Uma superfície lisa, como um espelho ou a água parada, tem a mesma normal em todo lugar, então um feixe paralelo continua paralelo ao sair: <b>reflexão especular</b>, que forma imagens. Uma superfície rugosa, como o papel, tem uma normal diferente sob cada raio. Cada raio ainda obedece a θ<sub>i</sub> = θ<sub>r</sub>, mas eles saem em todas as direções: <b>reflexão difusa</b>, que permite ver a superfície de qualquer lugar, mas não forma imagem.</p>`,
    cam: { target: [ST.refl + 0.6, 1.8, 0], az: 0, el: 8, dist: 50 }, lit: 'reflNormal', look: {}, scene: 'refl',
    fig: "Reflexão especular e difusa",
  },
  {
    kicker: '17.2', title: "Imagens em um espelho plano", sub: "tão atrás quanto está à frente",
    body: `
      <p class="lede">Os raios saem da ponta do objeto em todas as direções. Cada um que atinge um espelho plano se reflete com θ<sub>i</sub> = θ<sub>r</sub>, e os raios refletidos se afastam uns dos outros.</p>
      <p>Um olho que os capta os prolonga para trás em linhas retas, e todos parecem vir de um único ponto atrás do espelho. Esse ponto é a ponta da <b>imagem</b>. Nenhuma luz chega realmente a ele, por isso é uma imagem <b>virtual</b>: não poderia ser captada em uma tela colocada ali.</p>
      <p>A geometria dos ângulos iguais põe a imagem exatamente tão atrás do espelho quanto o objeto está à frente, e a torna do mesmo tamanho e direita:</p>
      <div class="eq">${tex(String.raw`s_i = -s_o, \qquad |M| = \left|\frac{h_i}{h_o}\right| = 1`)}</div>
      <p>O sinal de menos é a convenção de sinais para uma imagem atrás do espelho: uma imagem <b>virtual</b> tem distância da imagem negativa. Um objeto a ${f(M.PLANE.ex, 0)} cm de um espelho plano tem sua imagem em <i>s</i><sub>i</sub> = ${f(-M.PLANE.ex, 0)} cm, ${f(M.PLANE.ex, 0)} cm atrás do vidro. Um espelho plano é um espelho esférico de raio infinito, então sua distância focal também é infinita e 1/<i>f</i> = 0.</p>`,
    cam: { target: [mid(ST.plane, M.PLANE.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'plImage', look: {}, scene: 'plane',
    fig: "Um espelho plano",
  },
  {
    kicker: '17.3', title: "Espelhos côncavos", sub: "um espelho convergente, e para onde vai sua imagem",
    body: `
      <p class="lede">Um espelho <b>côncavo</b> é curvo como o interior de uma colher, parte de uma esfera de raio <i>R</i> com centro <i>C</i> na frente do espelho. Os raios que chegam paralelos ao eixo se refletem passando por um único ponto, o <b>foco</b> <i>F</i>, na metade do caminho até <i>C</i>:</p>
      <div class="eq">${tex(String.raw`f \approx \frac{R}{2} = \frac{${g(M.R_MIRROR)}\ \text{cm}}{2} = ${g(CV.f)}\ \text{cm}`)}</div>
      <p>Três <b>raios principais</b> saindo da ponta do objeto localizam a imagem: um paralelo ao eixo se reflete passando por <i>F</i>; um passando por <i>F</i> se reflete paralelo; um dirigido ao centro do espelho se reflete com o mesmo ângulo do outro lado do eixo. Onde eles se cruzam está a imagem. Dois bastam; o terceiro confere.</p>
      <p>A <b>equação do espelho</b> dá a mesma resposta por meio de contas:</p>
      <div class="eq">${tex(String.raw`\begin{gathered}\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f} \\ |M| = \left|\frac{h_i}{h_o}\right| = \left|\frac{s_i}{s_o}\right|\end{gathered}`)}</div>
      <p>Um espelho côncavo tem <i>f</i> > 0. Um <i>s</i><sub>i</sub> positivo é uma imagem <b>real</b> na frente do espelho, onde a luz realmente se encontra, e é invertida; um <i>s</i><sub>i</sub> negativo é uma imagem virtual atrás dele, direita. <b>Exemplo:</b> um objeto a ${g(CV.ex)} cm:</p>
      <div class="eq">${tex(worked(CV, CV.ex))}</div>
      ${cases(CV)}
      <p>Bem longe, a imagem é pequena e fica perto de <i>F</i>. Em <i>C</i> ela tem o mesmo tamanho. Entre <i>C</i> e <i>F</i> ela é ampliada e fica longe; em <i>F</i> os raios saem paralelos e não há imagem. Dentro de <i>F</i> a imagem é virtual, direita e ampliada: um espelho de barbear.</p>`,
    cam: { target: [mid(ST.concave, CV.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'cvImage', look: {}, scene: 'concave',
    fig: "Um espelho côncavo",
  },
  {
    kicker: '17.4', title: "Espelhos convexos", sub: "um espelho divergente: sempre pequena e direita",
    body: `
      <p class="lede">Um espelho <b>convexo</b> é abaulado em direção ao objeto, como o dorso de uma colher. Seu centro e seu foco ficam atrás dele, então sua distância focal é negativa: aqui <i>f</i> = ${f(CX.f, 0)} cm.</p>
      <p>Raios paralelos se refletem afastando-se uns dos outros, como se viessem de <i>F</i>, atrás do espelho. Os raios principais funcionam do mesmo modo com essa mudança: um raio paralelo ao eixo sai como se viesse de <i>F</i>; um raio dirigido a <i>F</i> sai paralelo; um raio dirigido ao centro sai com o mesmo ângulo. Os raios refletidos nunca se encontram. Prolongados para trás (tracejado), encontram-se atrás do espelho.</p>
      <p><b>Exemplo:</b> um objeto a ${g(CX.ex)} cm na frente do espelho:</p>
      <div class="eq">${tex(worked(CX, CX.ex))}</div>
      ${cases(CX)}
      <p>Onde quer que o objeto esteja, a imagem é <b>virtual, direita e reduzida</b>, entre o espelho e <i>F</i>. Por isso os espelhos convexos são usados em carros e em lojas: mostram um campo de visão amplo em uma imagem pequena.</p>
      <p>Um espelho plano fica entre os dois tipos: quando <i>R</i> cresce sem limite, <i>f</i> também cresce, e a equação do espelho dá <i>s</i><sub>i</sub> = −<i>s</i><sub>o</sub>.</p>`,
    cam: { target: [mid(ST.convex, CX.x), 0, 0], az: -4, el: 7, dist: 46 }, lit: 'cxImage', look: {}, scene: 'convex',
    fig: "Um espelho convexo",
  },
  {
    kicker: '17.5', title: "Refração", sub: "n = c/v e a lei de Snell",
    body: `
      <p class="lede">A luz é mais lenta em um material do que no vácuo. O <b>índice de refração</b> compara as duas velocidades:</p>
      <div class="eq">${tex(String.raw`n = \frac{c}{v}`)}</div>
      <p>com <i>c</i> = ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. O ar tem <i>n</i> ≈ ${M.N_AIR.toFixed(2)}, a água ${M.N_WATER.toFixed(2)}, o vidro cerca de ${M.N_GLASS.toFixed(2)}. Neste vidro a luz viaja a ${(M.C_LIGHT / 1e8).toFixed(2)} × 10<sup>8</sup> / ${M.N_GLASS.toFixed(2)} = ${(M.V_GLASS / 1e8).toFixed(2)} × 10<sup>8</sup> m/s. Na figura, as contas de luz chegam em ritmo constante, mas se apertam no vidro, onde são mais lentas.</p>
      <p>Um raio que passa para um novo material com certo ângulo muda de direção: <b>refração</b>. Os ângulos, medidos a partir da normal, obedecem à <b>lei de Snell</b>:</p>
      <div class="eq">${tex(String.raw`n_1 \sin\theta_1 = n_2 \sin\theta_2`)}</div>
      <p>Ao entrar em um material de <i>n</i> maior (mais lento), o raio se curva <b>em direção à</b> normal; ao entrar em um de <i>n</i> menor, <b>afasta-se</b> dela. Um raio ao longo da normal passa direto. Parte da luz também se reflete em toda fronteira.</p>
      <p><b>Exemplo:</b> luz no ar incide no vidro a ${f(S.ex, 0)}°:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sin\theta_2 &= \frac{n_1\sin\theta_1}{n_2} = \frac{(${S.n1.toFixed(2)})\sin ${f(S.ex, 0)}^\circ}{${S.n2.toFixed(2)}} = ${(M.sind(S.ex) / S.n2).toFixed(3)} \\ \theta_2 &= ${M.SNELL_EX2.toFixed(1)}^\circ\end{aligned}`)}</div>`,
    cam: { target: [ST.snell, -0.2, 0], az: 4, el: 8, dist: 38 }, lit: 'snOut', look: {}, scene: 'snell',
    fig: "Do ar para o vidro",
  },
  {
    kicker: '17.6', title: "Reflexão interna total", sub: "além do ângulo crítico, nenhuma luz sai",
    body: `
      <p class="lede">Agora envie a luz no sentido contrário, do vidro (<i>n</i><sub>1</sub> = ${M.N_GLASS.toFixed(2)}) para o ar (<i>n</i><sub>2</sub> = ${M.N_AIR.toFixed(2)}). Ela se afasta da normal, então o raio refratado está sempre mais longe da normal do que o raio dentro do vidro.</p>
      <p>Conforme θ<sub>1</sub> cresce, θ<sub>2</sub> chega a 90°: o raio refratado rasa a superfície. Esse θ<sub>1</sub> é o <b>ângulo crítico</b>. Fazendo θ<sub>2</sub> = 90° na lei de Snell:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_1 \sin\theta_c &= n_2 \sin 90^\circ \\ \sin\theta_c &= \frac{n_2}{n_1} = \frac{${M.N_AIR.toFixed(2)}}{${M.N_GLASS.toFixed(2)}} \\ \theta_c &= ${M.CRIT.toFixed(1)}^\circ\end{aligned}`)}</div>
      <p>Além do ângulo crítico, a lei de Snell não tem solução (sen θ<sub>2</sub> excederia 1). Nenhuma luz sai: toda ela se reflete de volta para o vidro. Essa é a <b>reflexão interna total</b>. Na figura, o raio refletido é fraco abaixo de ${M.CRIT.toFixed(1)}° e leva toda a luz além disso.</p>
      <p>Isso só pode acontecer quando a luz se dirige a um material de índice <b>menor</b>: do ar para o vidro, sen θ<sub>2</sub> é sempre menor que 1. Da água para o ar, θ<sub>c</sub> = ${M.CRIT_WATER.toFixed(1)}°. As fibras ópticas prendem a luz por reflexão interna total, fazendo-a quicar ao longo do vidro por quilômetros.</p>`,
    cam: { target: [ST.tir, 0, 0], az: -4, el: 8, dist: 36 }, lit: 'tirBack', look: {}, scene: 'tir',
    fig: "Do vidro para o ar, além do ângulo crítico",
  },
  {
    kicker: '17.7', title: "Lentes convergentes", sub: "lentes delgadas: imagens reais e lupas",
    body: `
      <p class="lede">Uma lente refrata a luz duas vezes, ao entrar e ao sair. Uma lente <b>convergente</b> é mais grossa no meio: raios que chegam paralelos ao eixo são desviados e se encontram no foco <i>F</i> do outro lado. Uma lente tem um foco de cada lado, à mesma distância <i>f</i> do seu centro. Para uma lente <b>delgada</b>, os dois desvios são desenhados na linha central da lente.</p>
      <p>Os três raios principais: paralelo ao eixo, sai passando pelo <i>F</i> do outro lado; passando pelo <i>F</i> do lado de cá, sai paralelo; passando pelo centro, segue reto. A <b>equação das lentes delgadas</b> é de novo a equação do espelho:</p>
      <div class="eq">${tex(String.raw`\frac{1}{s_i} + \frac{1}{s_o} = \frac{1}{f}, \qquad |M| = \left|\frac{s_i}{s_o}\right|`)}</div>
      <p>Uma lente convergente tem <i>f</i> > 0. Um <i>s</i><sub>i</sub> positivo é uma imagem real e invertida do outro lado; um negativo é virtual e direita, do lado do objeto. <b>Exemplo:</b> <i>f</i> = ${g(CL.f)} cm, objeto a ${g(CL.ex)} cm:</p>
      <div class="eq">${tex(worked(CL, CL.ex))}</div>
      ${cases(CL)}
      <p>Projetores e câmeras usam a imagem real. Com o objeto dentro de <i>F</i> (${g(CL.ex2)} cm), <i>s</i><sub>i</sub> = ${f(si(CL, CL.ex2))} cm: a lente é uma lupa, mostrando uma imagem direita ${mg(CL, CL.ex2).toFixed(0)} vezes mais alta.</p>`,
    cam: { target: [mid(ST.conv, CL.x), 0, 0], az: -4, el: 7, dist: 51 }, lit: 'clRay2', look: {}, scene: 'conv',
    fig: "Uma lente convergente",
  },
  {
    kicker: '17.8', title: "Lentes divergentes", sub: "mais finas no meio: sempre virtual",
    body: `
      <p class="lede">Uma lente <b>divergente</b> é mais fina no meio. Raios que chegam paralelos ao eixo se espalham como se viessem do foco do lado de cá, então sua distância focal é negativa: aqui <i>f</i> = ${f(DL.f, 0)} cm.</p>
      <p>Os raios principais: paralelo ao eixo, sai como se viesse do <i>F</i> do lado de cá; dirigido ao <i>F</i> do lado oposto, sai paralelo; passando pelo centro, segue reto. Os raios que saem nunca se encontram, mas prolongados para trás (tracejado) encontram-se do lado do objeto.</p>
      <p><b>Exemplo:</b> um objeto a ${g(DL.ex)} cm da lente:</p>
      <div class="eq">${tex(worked(DL, DL.ex))}</div>
      ${cases(DL)}
      <p>Como um espelho convexo, uma lente divergente sozinha sempre forma uma imagem <b>virtual, direita e reduzida</b>, entre a lente e <i>F</i>. As lentes para miopia são divergentes.</p>
      <p>A mesma equação e as mesmas regras de sinais servem para os quatro casos: um espelho côncavo e uma lente convergente têm <i>f</i> > 0; um espelho convexo e uma lente divergente têm <i>f</i> < 0; e uma imagem virtual sempre tem <i>s</i><sub>i</sub> < 0.</p>`,
    cam: { target: [mid(ST.div, DL.x), 0, 0], az: 4, el: 7, dist: 44 }, lit: 'dlImage', look: {}, scene: 'div',
    fig: "Uma lente divergente",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`;
const imgFacts = (scene, O) => s => { const so = M.soOf(scene, s.c), i = si(O, so); return Number.isFinite(i) && Math.abs(i) < 1e4 ? [['s_o', cm(so)], ['s_i', cm(i)], ['|M|', mg(O, so).toFixed(2)], ['image', M.kindOf(O.f, so)]] : [['s_o', cm(so)], ['image', M.kindOf(O.f, so)]]; };
const objFacts = (scene, O) => s => [['s_o', cm(M.soOf(scene, s.c))], ['h_o', cm(O.h)]];
function imagePlates(p, scene, O, optic, rays) {
  return {
    [`${p}Optic`]: { text: optic, facts: () => [['f', cm(O.f)], ...(scene === 'concave' || scene === 'convex' ? [['R', cm(M.R_MIRROR)]] : [])] },
    [`${p}Object`]: { text: `O objeto: uma seta vermelha de ${O.h} cm de altura sobre o eixo. Ela desliza para perto e para longe, parando em ${O.stops.map(g).join(', ')} cm.`, facts: objFacts(scene, O) },
    [`${p}Image`]: { text: "A imagem da ponta da seta é onde os raios da ponta se encontram (real, linha cheia) ou de onde parecem vir quando prolongados para trás (virtual, linha clara).", facts: imgFacts(scene, O) },
    [`${p}Ray1`]: { text: rays[0], facts: imgFacts(scene, O) },
    [`${p}Ray2`]: { text: rays[1], facts: imgFacts(scene, O) },
    [`${p}Ray3`]: { text: rays[2], facts: imgFacts(scene, O) },
  };
}
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  smooth: { text: "Uma superfície lisa e polida: sua normal aponta para o mesmo lado em todo lugar, então um feixe paralelo se reflete como feixe paralelo. Isso é reflexão especular, e forma imagens.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  rough: { text: "Uma superfície rugosa, desenhada como facetas inclinadas. Cada raio obedece a θ_i = θ_r na normal da sua própria faceta, então um feixe paralelo se espalha. Isso é reflexão difusa.", facts: () => [] },
  specRays: { text: "Quatro raios paralelos no espelho. Todos atingem a superfície com o mesmo ângulo e saem com o mesmo ângulo, ainda paralelos.", facts: s => [["θ_i = θ_r", deg(M.reflTheta(s.c))]] },
  diffRays: { text: "Os mesmos quatro raios paralelos na superfície rugosa. A lei da reflexão vale para cada raio; só as normais diferem.", facts: () => [] },
  reflNormal: { text: "A normal: perpendicular à superfície no ponto onde o raio incide. O ângulo de incidência (vermelho) e o ângulo de reflexão (azul) são ambos medidos a partir dela, não da superfície.", facts: s => [['θ_i', deg(M.reflTheta(s.c))], ['θ_r', deg(M.reflTheta(s.c))]] },
  plMirror: { text: "Um espelho plano. Sua distância focal é infinita (1/f = 0), então a equação do espelho dá s_i = −s_o.", facts: () => [['f', '∞']] },
  plObject: { text: `O objeto: uma seta vermelha de ${M.PLANE.h} cm de altura, deslizando entre ${M.PLANE.lo} e ${M.PLANE.hi} cm do espelho.`, facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  plImage: { text: "A imagem: virtual (nenhuma luz chega a ela), direita, do mesmo tamanho, tão atrás do espelho quanto o objeto está à frente.", facts: s => [['s_i', cm(-M.planeSo(s.c))], ['|M|', '1.00']] },
  plRays: { text: "Três raios saindo da ponta da seta. Cada um se reflete com θ_r = θ_i, e eles se afastam uns dos outros. Prolongados para trás (tracejado), os três se encontram na ponta da imagem.", facts: s => [['s_o', cm(M.planeSo(s.c))]] },
  ...imagePlates('cv', 'concave', CV, `Um espelho côncavo, parte de uma esfera de raio ${g(M.R_MIRROR)} cm. Raios paralelos ao eixo se refletem passando por F, a ${g(CV.f)} cm na frente.`,
    ["Chega paralelo ao eixo e se reflete passando por F (ou, com o objeto dentro de F, afasta-se como se viesse de um ponto atrás).", "Passa por F (ou, com o objeto dentro de F, vem da direção de F) e se reflete paralelo ao eixo.", "Incide no vértice, o centro do espelho, onde a normal é o eixo, então se reflete com o mesmo ângulo do outro lado."]),
  ...imagePlates('cx', 'convex', CX, `Um espelho convexo, de raio ${g(M.R_MIRROR)} cm, com o foco a ${g(-CX.f)} cm atrás dele: f = ${f(CX.f, 0)} cm.`,
    ["Chega paralelo ao eixo e se reflete como se viesse de F, atrás do espelho.", "Dirige-se a F, atrás do espelho, e se reflete paralelo ao eixo.", "Incide no vértice e se reflete com o mesmo ângulo do outro lado do eixo."]),
  ...imagePlates('cl', 'conv', CL, `Uma lente convergente delgada, f = +${g(CL.f)} cm: um foco a ${g(CL.f)} cm de cada lado.`,
    ["Chega paralelo ao eixo e sai pelo foco do lado oposto (ou como se viesse dele, para um objeto dentro de F).", "Passa pelo foco do lado de cá (ou vem da sua direção) e sai paralelo ao eixo.", "Passa pelo centro da lente, onde suas faces são paralelas, e segue reto."]),
  ...imagePlates('dl', 'div', DL, `Uma lente divergente delgada, f = ${f(DL.f, 0)} cm.`,
    ["Chega paralelo ao eixo e sai como se viesse do foco do lado de cá.", "Dirige-se ao foco do lado oposto e sai paralelo ao eixo.", "Passa pelo centro da lente e segue reto."]),
  glass: { text: `Vidro, n = ${M.N_GLASS.toFixed(2)}: a luz se move nele a c/n = ${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s. As contas de luz continuam chegando no mesmo ritmo, então se apertam mais onde são mais lentas.`, facts: () => [['n', M.N_GLASS.toFixed(2)], ['v', `${(M.V_GLASS / 1e8).toFixed(2)} × 10⁸ m/s`]] },
  snNormal: { text: "A normal no ponto onde o raio atravessa. Os dois ângulos são medidos a partir dela.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ['θ₂', deg(M.snellOut(S.n1, S.n2, a))]]; } },
  snIn: { text: "O raio no ar, incidindo no vidro com ângulo θ₁ em relação à normal.", facts: s => { const a = M.snellTheta(s.c); return [['θ₁', deg(a)], ["n₁ sen θ₁", (S.n1 * M.sind(a)).toFixed(3)]]; } },
  snOut: { text: "O raio refratado, no vidro. Ele se curva em direção à normal, porque o vidro tem o índice maior, e n₂ sen θ₂ é igual a n₁ sen θ₁.", facts: s => { const a = M.snellTheta(s.c), b = M.snellOut(S.n1, S.n2, a); return [['θ₂', deg(b)], ["n₂ sen θ₂", (S.n2 * M.sind(b)).toFixed(3)]]; } },
  snBack: { text: "Parte da luz se reflete na superfície, com o mesmo ângulo com que chegou.", facts: s => [['θ_r', deg(M.snellTheta(s.c))]] },
  block: { text: "Um meio cilindro de vidro. A luz dirigida ao centro da face plana entra pelo lado curvo ao longo de um raio, ou seja, ao longo da normal ali, então não se curva ao entrar.", facts: () => [['n', M.N_GLASS.toFixed(2)]] },
  tirNormal: { text: "A normal à face plana, no ponto onde o raio chega a ela.", facts: s => [['θ₁', deg(M.tirTheta(s.c))]] },
  critical: { text: "O ângulo crítico: o ângulo de incidência em que o raio refratado sairia a 90°, rasante à superfície.", facts: () => [["sen θc = n₂/n₁", (M.N_AIR / M.N_GLASS).toFixed(3)], ['θc', deg(M.CRIT)]] },
  tirIn: { text: "O raio dentro do vidro, indo para a face plana.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['θc', deg(M.CRIT)]] },
  tirOut: { text: "O raio que escapa para o ar, afastado da normal. Ele enfraquece quando θ₁ se aproxima do ângulo crítico e desaparece além dele.", facts: s => { const b = M.snellOut(M.N_GLASS, M.N_AIR, M.tirTheta(s.c)); return [['θ₂', Number.isFinite(b) ? deg(b) : 'none']]; } },
  tirBack: { text: "O raio refletido. Abaixo do ângulo crítico ele leva só parte da luz; além dele, toda a luz: reflexão interna total.", facts: s => [['θ₁', deg(M.tirTheta(s.c))], ['now', M.tirTheta(s.c) >= M.CRIT ? "totalmente refletido" : "parcialmente refletido"]] },
};
