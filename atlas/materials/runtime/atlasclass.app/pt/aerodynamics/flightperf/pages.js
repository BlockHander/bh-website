// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Desempenho de aviões", sub: "as quatro forças",
    body: `
      <p class="lede">Tudo o que vimos até aqui se junta em quatro forças sobre o avião inteiro: <b>sustentação</b>, <b>peso</b>, <b>tração</b> e <b>arrasto</b>. Em voo estacionário e nivelado, elas se equilibram aos pares:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>Este capítulo acompanha um avião hipotético de quatro lugares: ${f(A.W / 1000, 0)} kN, com a asa de ${A.b} m por ${f(A.S / A.b, 1)} m do Capítulo 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). Em cruzeiro a ${A.Vcr} m/s ao nível do mar, ele precisa de apenas ${f(A.Dcr, 0)} N de tração para sustentar ${f(A.W / 1000, 0)} kN: uma razão sustentação/arrasto de ${f(A.W / A.Dcr, 1)}.</p>
      <p>O desempenho pergunta o que decorre desses equilíbrios: com que lentidão ele pode voar, até onde plana, com que curvatura vira.</p>
      <p class="hintline">Tração e arrasto estão desenhados 5 vezes maiores que a sustentação e o peso.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "Cruzeiro nivelado a 50 m/s",
  },
  {
    kicker: '6.1', title: "A polar de arrasto", sub: "a melhor razão sustentação/arrasto",
    body: `
      <p class="lede">O coeficiente de arrasto do avião inteiro é uma parte que não depende da sustentação (atrito superficial e arrasto de pressão, Capítulo 3) mais o arrasto induzido do Capítulo 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>Para o avião inteiro, a eficiência <i>e</i> é menor que a da asa sozinha, porque a fuselagem e a cauda estragam a distribuição de sustentação. Aqui, <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} e <i>e</i> = ${A.e}, valores típicos de um avião de treinamento de trem de pouso fixo, então <i>K</i> = ${f(A.K, 4)}.</p>
      <p>Uma reta da origem a um ponto da polar tem inclinação <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. A mais inclinada apenas toca a curva, no ponto em que as duas partes do arrasto são iguais:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>Para este avião, isso é <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} e (<i>L</i>/<i>D</i>)<sub>max</sub> = ${f(A.LDmax, 1)}. Aviões de passageiros chegam a 17 a 20, e os melhores planadores a 50 ou mais.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "A polar de arrasto e sua tangente",
  },
  {
    kicker: '6.2', title: "Arrasto em função da velocidade", sub: "a velocidade de arrasto mínimo",
    body: `
      <p class="lede">Em voo nivelado, a sustentação deve igualar o peso em qualquer velocidade. Voe mais devagar e a asa precisa de um <i>C<sub>L</sub></i> maior, então o arrasto induzido sobe; voe mais rápido e o arrasto parasita sobe com a pressão dinâmica:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>A primeira parte cresce como <i>V</i>², a segunda cai como 1/<i>V</i>². Sua soma é mínima onde elas são iguais, na melhor <i>L</i>/<i>D</i>:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>Para este avião ao nível do mar, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s e o arrasto ali é de ${f(A.Dmin, 0)} N, o peso dividido por ${f(A.LDmax, 1)}. Abaixo dessa velocidade, voar mais devagar exige <i>mais</i> tração: é a <b>região de comando reverso</b>, que os pilotos encontram em uma aproximação final lenta.</p>
      <p class="hintline">O avião entra em estol a ${f(A.Vs, 1)} m/s, a borda esquerda da curva (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Arrasto parasita, induzido e total",
  },
  {
    kicker: '6.3', title: "Planeio", sub: "até onde, com o motor desligado",
    body: `
      <p class="lede">Com o motor desligado, o avião troca altura por velocidade. A componente da gravidade ao longo da trajetória equilibra o arrasto, e o resto do peso é sustentado pela sustentação:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>O ângulo de planeio depende só de <i>L</i>/<i>D</i>, não do peso. O planeio mais plano ocorre em (<i>L</i>/<i>D</i>)<sub>max</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, então, de ${f(G.h / 1000, 0)} km de altura, este avião pode planar ${f(G.dist / 1000, 1)} km, voando a cerca de ${f(A.Vmd, 0)} m/s e descendo ${f(A.sink, 1)} m/s.</p>
      <p>Um avião mais pesado plana no mesmo ângulo, só que mais rápido. Em 2001, um Airbus A330 que ficou sem combustível sobre o Atlântico (Air Transat 236) planou cerca de 120 km até pousar nos Açores.</p>
      <p class="hintline">Desenhado no ângulo real. O arrasto está desenhado 5 vezes maior.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Um planeio na melhor razão sustentação/arrasto",
  },
  {
    kicker: '6.4', title: "Velocidade de estol e curvas", sub: "por que uma curva fechada entra em estol mais cedo",
    body: `
      <p class="lede">O mais devagar que o avião pode voar é onde a asa atinge <i>C<sub>L,</sub></i><sub>max</sub> (Capítulo 2). Com <i>C<sub>L,</sub></i><sub>max</sub> = ${A.CLmax} na configuração limpa:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>o que dá ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} nós) ao nível do mar. Os flapes aumentam o <i>C<sub>L,</sub></i><sub>max</sub> para pousar mais devagar.</p>
      <p>Para virar, o avião se inclina de φ. A sustentação se inclina para dentro; sua parte vertical ainda precisa sustentar o peso, então a sustentação cresce até <i>n</i> vezes o peso, o <b>fator de carga</b>, e a velocidade de estol cresce com ele:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>inclinação φ</th><th><i>n</i></th><th>velocidade de estol</th><th>raio a ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>A 60°, a asa carrega o dobro do peso e entra em estol com ${f((Math.SQRT2 - 1) * 100, 0)}% mais velocidade, e por isso uma curva fechada em baixa velocidade é perigosa.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "Uma curva inclinada",
  },
];

export const PLATES = {
  forces: { text: `A sustentação e o peso são cerca de ${f(A.W / A.Dcr, 0)} vezes maiores que a tração e o arrasto. Essa razão, L/D, é o eixo em torno do qual gira o resto do capítulo.`,
    facts: () => [["peso = sustentação", `${f(A.W, 0)} N`], ["tração = arrasto a 50 m/s", `${f(A.Dcr, 0)} N`], ["C_L em cruzeiro", f(M.CLat(A.Vcr), 3)], ["L/D em cruzeiro", f(A.W / A.Dcr, 1)]] },
  polar: { text: `Cada ponto da curva é o avião em um coeficiente de sustentação, portanto em uma velocidade. A reta vermelha vai da origem até ele; sua inclinação é L/D. A reta azul é a mais inclinada que ainda toca a curva.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["melhor L/D", `${f(A.LDmax, 2)} em C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `O arrasto parasita sobe como V²; o arrasto induzido cai como 1/V². O total, em vermelho, tem seu mínimo onde elas se cruzam.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `Sem tração, o peso inclinado ao longo da trajetória é o que puxa o avião para a frente contra o arrasto.`,
    facts: () => [["melhor L/D", f(A.LDmax, 2)], ["ângulo de planeio γ", `${f(A.gamma / M.DEG, 2)}°`], ["velocidade de melhor planeio", `${f(A.Vmd, 1)} m/s`], ["razão de descida", `${f(A.sink, 2)} m/s`], [`de ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `A sustentação vermelha se inclina com as asas. Sua parte vertical equilibra o peso, em preto; sua parte para dentro, em azul, é a força que faz o avião virar.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["inclinação φ", `${f(phi / M.DEG, 1)}°`], ["fator de carga n", f(n, 3)], ["velocidade de estol", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["raio a 50 m/s", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
