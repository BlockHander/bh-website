// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ondas na água", sub: "a energia se move, a água fica",
    body: `
      <p class="lede">Uma ondulação atravessa um oceano, mas a água dentro dela não. Cada partícula descreve um pequeno laço e volta ao ponto de partida; só a <b>forma</b> e a <b>energia</b> seguem adiante.</p>
      <p>A figura é uma ondulação de ${W.H} m com período de ${W.T} s: cristas a ${f(W.L, 0)} m umas das outras, movendo-se a ${f(W.c, 1)} m/s. Cada ponto é uma partícula de água, girando uma vez por onda. A vermelha está na superfície.</p>
      <p>Este capítulo usa a <b>teoria linear de ondas (de Airy)</b>: ondas pequenas, de modo que a inclinação da superfície é pequena, em uma água que fora isso está parada. Ela explica por que as ondas longas ultrapassam as curtas, por que um tsunami atravessa um oceano à velocidade de um jato e por que as ondas se empinam e quebram em uma praia.</p>
      <p class="hintline">Movimento desenhado ${M.DRAW}× maior do que é.</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "Partículas girando sob uma ondulação",
  },
  {
    kicker: '2.1', title: "Descrevendo uma onda", sub: "altura, comprimento, período, velocidade",
    body: `
      <p class="lede">A superfície de uma onda pequena é um cosseno progressivo:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p>A <b>altura</b> <i>H</i> vai da crista ao vale (${W.H} m), o <b>comprimento de onda</b> λ de crista a crista (${f(W.L, 1)} m), o <b>período</b> <i>T</i> é o tempo entre duas cristas passando por um ponto (${W.T} s). Uma crista avança um comprimento de onda por período, então sua velocidade, a <b>velocidade de fase</b> ou celeridade, é</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p>A <b>declividade</b> <i>H</i>/λ = ${f(W.steep, 3)} é o que “pequena” significa aqui: a teoria linear vale enquanto ela é de poucos por cento.</p>
      <p class="hintline">Alturas desenhadas cerca de 9× maiores que os comprimentos.</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "Altura, comprimento de onda e uma crista em movimento",
  },
  {
    kicker: '2.2', title: "A relação de dispersão", sub: "ondas longas viajam mais rápido",
    body: `
      <p class="lede">A gravidade puxa uma crista elevada de volta para baixo; a inércia da água a leva além do nível. Resolver a equação de Laplace para o escoamento abaixo, com esse equilíbrio na superfície, liga a frequência ao número de onda e à profundidade <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>Assim, a velocidade <i>c</i> = ω/<i>k</i> depende do comprimento de onda: as ondas na água são <b>dispersivas</b>. Dois limites:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>Água profunda (<i>h</i> &gt; λ/2) não sente o fundo: ondas mais longas são mais rápidas. Água rasa (<i>h</i> &lt; λ/20) reduz toda onda à mesma √(<i>gh</i>). No gráfico, <i>h</i> = ${M.DISP_H} m: ondas curtas seguem a curva de águas profundas, as longas se achatam em ${f(M.cShallow(M.DISP_H))} m/s. A ondulação de ${W.T} s que chega aqui diminuiu para ${f(M.DISP.swell)} m/s e encurtou para ${f(M.DISP.swellL, 1)} m; seu período não muda.</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "Velocidade da onda em função do comprimento de onda, a 10 m de profundidade",
  },
  {
    kicker: '2.3', title: "Águas profundas", sub: "círculos que se apagam com a profundidade",
    body: `
      <p class="lede">Sob uma onda em águas profundas, cada partícula se move em um círculo. Na superfície, seu raio é <i>H</i>/2 = ${f(W.a, 1)} m e sua velocidade ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, bem menos que os ${f(W.c, 1)} m/s da crista. Abaixo, os círculos diminuem exponencialmente:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>Meio comprimento de onda abaixo (${f(W.L / 2, 0)} m), a órbita é <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% da da superfície: um submarino ali mal sente uma tempestade. É também por isso que “profunda” significa <i>h</i> &gt; λ/2: o fundo está fora de alcance.</p>
      <p>Em águas profundas, <i>c</i> = <i>gT</i>/2π e λ = <i>gT</i>²/2π, então uma ondulação de ${W.T} s tem ${f(W.L, 0)} m de comprimento. Meça o período das ondas em uma praia e você sabe de onde vêm e com que velocidade.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "profundidade abaixo da superfície (m)", ylabel: "tamanho da órbita, % do da superfície", label: "Tamanho da órbita em função da profundidade: uma queda exponencial até 4 por cento em meio comprimento de onda", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "Órbitas diminuindo com a profundidade",
  },
  {
    kicker: '2.4', title: "Águas rasas e tsunamis", sub: "toda onda a √(gh)",
    body: `
      <p class="lede">Quando a onda é muito mais longa do que a água é funda, as órbitas se achatam em <b>elipses</b>. A água vai e vem quase tanto no fundo quanto no topo, e a velocidade deixa de depender do comprimento de onda. Nesta plataforma de ${SH.h} m, uma onda de ${SH.T} s tem ${f(SH.L, 0)} m de comprimento (<i>h</i>/λ = ${f(SH.ratio, 3)}) e se move a ${f(SH.c, 2)} m/s; √(<i>gh</i>) dá ${f(SH.cs, 2)} m/s.</p>
      <p>Um <b>tsunami</b>, provocado por um terremoto que ergue o fundo do mar, pode ter cem quilômetros de comprimento, então até o oceano profundo é raso para ele:</p>
      <table class="data"><tr><th></th><th>profundidade</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>Ao chegar em águas rasas, ele diminui da velocidade de um avião comercial para a de uma corrida. A parte de trás alcança a da frente, a onda encurta e sua energia se acumula em altura.</p>
      <p class="hintline">Movimento lateral desenhado ${M.XDRAW}× maior do que é.</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "Órbitas achatadas em uma plataforma rasa",
  },
  {
    kicker: '2.5', title: "Velocidade de grupo", sub: "a energia viaja na sua própria velocidade",
    body: `
      <p class="lede">Some duas ondas de comprimentos ligeiramente diferentes e elas batem: as cristas se agrupam sob um <b>envelope</b>. Cada crista viaja à velocidade de fase, mas o envelope, e com ele a energia, viaja à <b>velocidade de grupo</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>Em águas profundas, <i>c</i><sub>g</sub> = <i>c</i>/2; em águas rasas, <i>c</i><sub>g</sub> = <i>c</i>. Aqui, duas ondas de águas profundas com ${f(GR.L1, 1)} m e ${f(GR.L2, 1)} m de comprimento: as cristas se movem a ${f(GR.c, 2)} m/s, o envelope a ${f(GR.cg, 2)} m/s.</p>
      <p>Siga a crista vermelha: ela nasce atrás de um grupo, cresce ao passar pelo meio e morre na frente. Uma ondulação de uma tempestade distante chega em grupos assim (“séries”), e sua energia atravessou o oceano a <i>c</i><sub>g</sub>, não a <i>c</i>.</p>
      <p class="hintline">Mostrado ${GR.speed}× mais rápido que o real; alturas fora de escala.</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "Cristas correndo por um envelope mais lento",
  },
  {
    kicker: '2.6', title: "Empinamento e quebra", sub: "mais lenta, mais curta, mais alta, e quebra",
    body: `
      <p class="lede">Ao chegar à costa, uma onda mantém o período mas desacelera, então encurta: esta onda de ${SO.T} s tem ${f(SO.L0, 0)} m de comprimento em ${SO.h0} m de água e ${f(SO.Lb, 0)} m onde quebra. Seu fluxo de energia, energia por área vezes <i>c</i><sub>g</sub>, não tem para onde ir, então, à medida que <i>c</i><sub>g</sub> cai, a altura sobe:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>Uma onda quebra quando já não consegue sustentar sua crista. Em águas rasas, isso acontece quando <i>H</i> ≈ ${SO.gamma}<i>h</i> (limite de McCowan); em águas profundas, quando a declividade passa de cerca de 1/7. Esta onda de ${SO.H0} m cresce até ${f(SO.Hb)} m e quebra em ${f(SO.hb)} m de água, a ${f(SO.len - SO.xb, 0)} m da linha de costa.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "profundidade h (m)", ylabel: "altura da onda H (m)", label: "Altura da onda em função da profundidade durante o empinamento, e a linha de quebra H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "Uma onda se empinando e quebrando em uma praia",
  },
];

export const PLATES = {
  swell: { text: `Cada partícula percorre seu laço uma vez por período da onda. Sua velocidade é bem menor que a da crista: a forma avança, a água não.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["velocidade da órbita aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `As órbitas diminuem por um fator e a cada λ/2π de profundidade (${f(1 / W.k, 1)} m aqui).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["a 8 m", `${f(100 * M.decay(-8), 1)}%`], ["a 28 m", `${f(100 * M.decay(-28), 1)}%`], ["a λ/2", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `A superfície de uma onda pequena: um cosseno movendo-se para a direita.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `Uma crista avança um comprimento de onda em um período.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `Cada comprimento de onda tem sua própria velocidade. Em 10 m de água, as ondas curtas não sentem o fundo e seguem a curva de águas profundas; as longas ficam limitadas a √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `A reta de águas profundas sobe sem fim como √λ; a de águas rasas é plana. A curva verdadeira sai da primeira e se junta à segunda.`,
    facts: () => [["profunda, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["rasa, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `Uma onda longa em uma plataforma: a velocidade é definida só pela profundidade.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Perto do fundo, o movimento vertical desaparece (a água não atravessa o leito), mas a varredura lateral é quase tão grande quanto no topo.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m acima do fundo: de um lado a outro`, `${f(A, 2)} m`], [`${f(z, 1)} m acima do fundo: para cima e para baixo`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Duas ondas de comprimentos quase iguais, somadas: onde as cristas se alinham, a soma é alta; meio batimento depois, elas se cancelam.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["um grupo", `${f(GR.packet, 0)} m de comprimento`], ["cristas c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `O envelope é o batimento lento entre as duas ondas. Ele se move a Δω/Δk, a velocidade de grupo.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `A onda desacelera e encurta conforme a água fica mais rasa, e sua altura cresce para carregar o mesmo fluxo de energia.`,
    facts: () => [["ao largo: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["na quebra: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Depois desta linha, a crista ultrapassa a água sob ela e se derrama ou mergulha; a onda quebrada corre para a praia como um macaréu, com a altura mantida perto de 0.78h.`,
    facts: () => [["H / h na quebra", f(SO.Hb / SO.hb, 3)], ["distância da costa", `${f(SO.len - SO.xb, 1)} m`]] },
};
