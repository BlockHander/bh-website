// Chapter 6 of Statics, page by page: internal forces (internal loadings at a section, shear and bending-moment
// equations and diagrams, the relations between load, shear and moment, the cantilever, and cables). Numbers from model.js.
import * as M from './model.js';
import { STATIONS } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const PB = M.PB, UB = M.UB, CB = M.CB, CL = M.CBL;
const cam = (k, y, o = {}) => ({ target: [STATIONS[k] + (o.dx ?? 0), y, o.dz ?? 0], az: o.az ?? -6, el: o.el ?? 6, dist: o.dist ?? 18 });
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Esforços internos", sub: "o que mantém uma viga unida por dentro",
    body: `
      <p class="lede">As reações de apoio mantêm uma viga no lugar. Para dimensioná-la, precisamos saber o que cada parte da viga faz com a seguinte: os <b>esforços internos</b>.</p>
      <p>Corte a viga em qualquer seção. Cada trecho é um corpo em equilíbrio, então a face do corte deve suportar o que o equilibra: uma <b>força normal</b> <i>N</i> ao longo da viga, uma <b>força cortante</b> <i>V</i> transversal a ela e um <b>momento fletor</b> <i>M</i>. Na outra face elas são iguais e opostas (terceira lei de Newton).</p>
      <p>Esta é a viga do capítulo 4: ${PB.P} kN em ${PB.a} m, então <i>A</i><sub>y</sub> = ${f(PB.Ay, 0)} kN e <i>B</i><sub>y</sub> = ${f(PB.By, 0)} kN. Corte-a em <i>x</i>, à esquerda da carga, e o trecho da esquerda dá</p>
      <div class="eq">${tex(String.raw`\Sigma F_y = 0:\ 8 - V = 0, \qquad \Sigma M_\text{cut} = 0:\ M - 8x = 0`)}</div>
      <p>Não há cargas horizontais, então <i>N</i> = 0. A <b>convenção de sinais</b> usual: na face direita do trecho da esquerda, <i>V</i> positivo aponta para baixo e <i>M</i> positivo gira no sentido anti-horário. Um momento positivo faz a viga ficar côncava para cima, comprimindo o topo e tracionando a parte de baixo.</p>`,
    cam: cam('cut', 1.6, { dist: 19 }), lit: 'cut', scene: 'cut', look: {},
    fig: "Uma viga cortada em uma seção que se desloca",
  },
  {
    kicker: '6.1', title: "Diagramas de esforço cortante e de momento fletor", sub: "V(x) e M(x), desenhados",
    body: `
      <p class="lede">Repita o corte em cada <i>x</i> e desenhe as respostas. O <b>diagrama de esforço cortante</b> e o <b>diagrama de momento fletor</b> mostram de relance onde a viga trabalha mais.</p>
      ${tbl(['region', "<i>V</i> (kN)", "<i>M</i> (kN·m)"], [["0 < <i>x</i> < 2 m", f(PB.Ay, 0), `${f(PB.Ay, 0)}<i>x</i>`], ["2 < <i>x</i> < 6 m", f(PB.Ay - PB.P, 0), `${f(PB.Ay, 0)}<i>x</i> − ${PB.P}(<i>x</i> − ${PB.a}) = 24 − 4<i>x</i>`]])}
      <p>Uma carga concentrada faz o esforço cortante <b>saltar</b> pelo valor da carga: de +${f(PB.Ay, 0)} para ${f(PB.Ay - PB.P, 0)} kN. O momento sobe em linha reta até o seu pico, ${f(PB.Mmax, 0)} kN·m, bem sob a carga, e volta a zero no apoio móvel.</p>
      <p>O pico fica onde o esforço cortante muda de sinal. Isso não é sorte; a próxima página mostra por quê.</p>`,
    cam: cam('diagram', 2.4, { dist: 23 }), lit: 'diagram', scene: 'diagram', look: {},
    fig: "A viga sobre os seus diagramas V e M",
  },
  {
    kicker: '6.2', title: "Carga, esforço cortante e momento", sub: "cada diagrama é a inclinação do seguinte",
    body: `
      <p class="lede">Equilibre uma fatia fina d<i>x</i> de viga sob uma carga distribuída <i>w</i> (positiva para baixo) e duas relações surgem:</p>
      <div class="eq">${tex(String.raw`\frac{dV}{dx} = -w(x), \qquad \frac{dM}{dx} = V(x)`)}</div>
      <p>A inclinação do diagrama de esforço cortante é menos a carga; a inclinação do diagrama de momento é o esforço cortante. Integrando: a variação de <i>M</i> entre dois pontos é a área sob o diagrama <i>V</i> entre eles.</p>
      <p>Uma carga de ${UB.w} kN/m na viga de ${UB.L} m: cada apoio recebe ${f(UB.R, 0)} kN, e</p>
      <div class="eq">${tex(String.raw`V = 12 - 4x, \qquad M = 12x - 2x^2`)}</div>
      <p>O esforço cortante cai em linha reta e cruza zero no meio do vão, então ali a inclinação do momento é zero: o pico, <i>wL</i>²/8 = ${f(UB.Mmax, 0)} kN·m. Confira pela área: o triângulo de <i>V</i> de 0 a 3 m é ½(12)(3) = 18. Cargas uniformes fazem diagramas de momento parabólicos.</p>`,
    cam: cam('udl', 2.4, { dist: 23 }), lit: 'udl', scene: 'udl', look: {},
    fig: "Uma viga com carga uniforme e os seus diagramas",
  },
  {
    kicker: '6.3', title: "Vigas em balanço", sub: "momento negativo e uma extremidade engastada",
    body: `
      <p class="lede">Uma viga em <b>balanço</b> é presa só em uma extremidade, por um engaste (4.1). Trampolins, sacadas e asas de avião são vigas em balanço.</p>
      <p>Corte este balanço de ${CB.L} m em <i>x</i> e fique com o trecho da <i>direita</i>: assim as reações da parede nunca entram. Só a carga de ${CB.P} kN na ponta atua sobre ele:</p>
      <div class="eq">${tex(String.raw`V = 5\ \text{kN}, \qquad M = -5(3 - x)\ \text{kN}\cdot\text{m}`)}</div>
      <p>O momento é negativo em toda a viga: a viga fica <b>côncava para baixo</b>, tracionando o topo. Ele é máximo na parede, ${f(-CB.MA, 0)} kN·m, que é exatamente o momento que a parede deve fornecer, e zero na ponta livre.</p>
      <p>É por isso que os balanços são mais altos na raiz, e por isso uma asa é mais grossa onde encontra a fuselagem.</p>`,
    cam: cam('cantilever', 2.4, { dist: 22 }), lit: 'cantilever', scene: 'cantilever', look: {},
    fig: "Uma viga em balanço e os seus diagramas",
  },
  {
    kicker: '6.4', title: "Cabos", sub: "só tração, então a forma sustenta a carga",
    body: `
      <p class="lede">Um cabo não suporta esforço cortante nem momento. Ele assume a forma que deixa a tração pura equilibrar a carga. Sob uma carga distribuída uniformemente ao longo do vão, essa forma é uma <b>parábola</b>.</p>
      <p>Corte o cabo no seu ponto mais baixo: a tração ali é horizontal, <i>T</i><sub>0</sub>. Momentos em relação a uma torre para metade do vão dão</p>
      <div class="eq">${tex(String.raw`T_0 = \frac{wL^2}{8h}`)}</div>
      <p>A parte horizontal da tração é a mesma ao longo de todo o cabo; a parte vertical cresce em direção às torres, onde cada uma sustenta metade do tabuleiro.</p>
      ${tbl(['', 'value'], [["vão <i>L</i>, flecha <i>h</i>", `${CL.L} m, ${CL.h} m`], ["carga do tabuleiro <i>w</i>", `${CL.w} kN/m`], ["<i>T</i><sub>0</sub> = 20(60²)/(8·6)", `${f(CL.T0, 0)} kN`], ["vertical em cada torre, <i>wL</i>/2", `${f(CL.V, 0)} kN`], ["<i>T</i><sub>max</sub> = √(1500² + 600²)", `${f(CL.Tmax)} kN`]])}
      <p>Reduza a flecha à metade e a tração horizontal dobra: um cabo esticado quase reto precisa de uma tração enorme, como o anel do capítulo 2 mostrou.</p>`,
    cam: cam('cable', 2.4, { dist: 19 }), lit: 'cable', scene: 'cable', look: {},
    fig: "Um cabo de suspensão sustentando um tabuleiro",
  },
];

export const PLATES = {
  cut: { text: "Os dois trechos e o esforço cortante e o momento nas suas faces de corte: iguais e opostos.",
    facts: s => { const x = M.cutX(M.T(s, 'cut'), M.RUN.cut, PB.L), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  diagram: { text: "O esforço cortante salta na carga concentrada; o momento tem o pico ali.",
    facts: s => { const x = M.cutX(M.T(s, 'diagram'), M.RUN.diagram, PB.L, 0.02), v = M.pointVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["maior <i>M</i>", `${f(PB.Mmax, 0)} kN·m`]]; } },
  udl: { text: "Uma reta de esforço cortante e um momento parabólico, com o pico onde o esforço cortante é zero.",
    facts: s => { const x = M.cutX(M.T(s, 'udl'), M.RUN.udl, UB.L, 0.02), v = M.udlVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`], ["maior <i>M</i>", `${f(UB.Mmax, 0)} kN·m`]]; } },
  cantilever: { text: "Esforço cortante constante; um momento que cresce da ponta até a parede.",
    facts: s => { const x = M.cutX(M.T(s, 'cantilever'), M.RUN.cantilever, CB.L, 0.02), v = M.cantVM(x); return [["<i>x</i>", `${f(x, 2)} m`], ["<i>V</i>", `${f(v.V)} kN`], ["<i>M</i>", `${f(v.M)} kN·m`]]; } },
  cable: { text: "O cabo principal, os pendurais e o tabuleiro. A tração horizontal é a mesma em todo o cabo.",
    facts: () => [["<i>T</i><sub>0</sub>", `${f(CL.T0, 0)} kN`], ["<i>T</i><sub>max</sub>", `${f(CL.Tmax)} kN`], ["ângulo na torre", `${f(CL.ang)}°`]] },
};
