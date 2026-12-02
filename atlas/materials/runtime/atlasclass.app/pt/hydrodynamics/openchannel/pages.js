// Chapter 1, page by page: open-channel flow (rivers, canals, spillways). Text and charts on the left page; on the
// right, the camera, the lit thing and the scene. It builds on Fluids (Bernoulli, the momentum equation) and does not
// repeat them. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const [SL, FA] = M.STREAMS, G = M.GATE, J = M.JUMP, C = M.CH, Wr = M.WEIR;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Canais abertos", sub: "água com superfície livre",
    body: `
      <p class="lede">Em um tubo, a água preenche toda a seção e a pressão a impulsiona. Em um rio, um canal ou um vertedouro, o topo está aberto para o ar: a <b>gravidade</b> impulsiona o escoamento, e a profundidade pode mudar livremente.</p>
      <p>Essa liberdade é o que torna os canais interessantes. A mesma vazão pode correr rápida e rasa ou lenta e profunda, e passar de uma para a outra pode ser violento. Na figura, a água chega com ${f(J.y1, 1)} m de profundidade a ${f(J.V1, 0)} m/s e de repente se ergue em um rolo turbulento de ${f(J.y2)} m de profundidade: um <b>ressalto hidráulico</b>.</p>
      <p>Este capítulo usa duas ferramentas de Fluidos, a energia ao longo do escoamento (Bernoulli) e o balanço de quantidade de movimento em um volume de controle, mais um número novo: o <b>número de Froude</b>, que compara a velocidade do escoamento com a velocidade de uma onda na superfície.</p>
      <p class="hintline">Mostrado a um quarto da velocidade real, com profundidades três vezes maiores do que são. Clique na água para ver seus números.</p>`,
    cam: cam('jump', 24, { az: -14, el: 10 }), lit: 'jump', look: {}, scene: 'jump',
    fig: "Rápido e raso, depois lento e profundo",
  },
  {
    kicker: '1.1', title: "O número de Froude", sub: "uma ondulação consegue subir a corrente?",
    body: `
      <p class="lede">Jogue uma pedrinha em água parada com profundidade <i>y</i> e a ondulação se espalha à velocidade de onda em águas rasas ${tex.inline(String.raw`c = \sqrt{gy}`)}. Em um riacho, ela também é levada pela velocidade do escoamento <i>V</i>. A razão entre as duas é o <b>número de Froude</b>:</p>
      <div class="eq">${tex(String.raw`\mathrm{Fr} = \frac{V}{\sqrt{g y}}`)}</div>
      <table class="data">
        <tr><th></th><th><i>V</i></th><th><i>y</i></th><th><i>c</i></th><th>Fr</th></tr>
        ${M.STREAMS.map(s => `<tr><td>${s.name}</td><td>${f(s.V, 1)} m/s</td><td>${f(s.y, 1)} m</td><td>${f(s.c)} m/s</td><td>${f(s.Fr)}</td></tr>`).join('')}
      </table>
      <p>No riacho lento (Fr &lt; 1, <b>subcrítico</b>), a borda de cada anel que vai contra a corrente ainda avança a ${f(-SL.up)} m/s: o que acontece a jusante pode ser sentido a montante. No rápido (Fr &gt; 1, <b>supercrítico</b>), todo anel é arrastado; os anéis preenchem uma cunha de semiângulo ${tex.inline(String.raw`\sin^{-1}(1/\mathrm{Fr})`)} = ${f(FA.wedge * 180 / Math.PI, 1)}°, como o cone de um estrondo sônico.</p>
      <p>Assim, um escoamento subcrítico é controlado de jusante (uma barragem, uma comporta), e um supercrítico, de montante.</p>`,
    cam: cam('froude', 22, { el: 28 }), lit: 'fast', look: {}, scene: 'froude',
    fig: "Ondulações em um riacho lento e em um rápido",
  },
  {
    kicker: '1.2', title: "Energia específica", sub: "uma vazão, duas profundidades",
    body: `
      <p class="lede">Medida a partir do fundo do canal, a energia por unidade de peso do escoamento é a profundidade mais a altura cinética. Com vazão <i>q</i> por metro de largura, <i>V</i> = <i>q</i>/<i>y</i>:</p>
      <div class="eq">${tex(String.raw`E = y + \frac{V^2}{2g} = y + \frac{q^2}{2 g y^2}`)}</div>
      <p>Para <i>q</i> = ${f(M.Q1, 1)} m²/s, a curva tem um valor mínimo. Impor <i>dE</i>/<i>dy</i> = 0 dá a <b>profundidade crítica</b>, onde Fr = 1:</p>
      <div class="eq">${tex(String.raw`y_c = \left(\frac{q^2}{g}\right)^{1/3} = ${f(M.YC, 3)}\text{ m}, \qquad E_\text{min} = \tfrac32 y_c = ${f(M.EMIN, 3)}\text{ m}`)}</div>
      <p>Qualquer <i>E</i> maior pode ser transportada em duas <b>profundidades alternadas</b>, uma subcrítica e uma supercrítica. Uma comporta troca uma pela outra com quase nenhuma perda: ${f(G.y1, 3)} m a ${f(G.V1)} m/s a montante (Fr ${f(G.Fr1)}), ${f(G.y2, 3)} m a ${f(G.V2)} m/s a jusante da comporta (Fr ${f(G.Fr2)}), ambas com <i>E</i> = ${f(G.E, 1)} m.</p>
      <p>O jato que sai da comporta se contrai para cerca de ${G.Cc} da abertura, então a comporta fica ${f(G.a, 2)} m acima do fundo.</p>`,
    cam: cam('curve', 31, { dx: 4.0, az: -6 }), lit: 'alternate', look: {}, scene: 'energy',
    fig: "A curva de energia específica e uma comporta",
  },
  {
    kicker: '1.3', title: "O ressalto hidráulico", sub: "a quantidade de movimento decide, a energia se perde",
    body: `
      <p class="lede">Quando um escoamento rápido e raso encontra água mais lenta a jusante, ele não consegue se acomodar suavemente. Ele salta. A energia não se conserva através do rolo, mas o balanço de quantidade de movimento de Fluidos continua valendo: por metro de largura, as forças hidrostáticas nas duas extremidades mudam o fluxo de quantidade de movimento. Isso dá a <b>profundidade conjugada</b>:</p>
      <div class="eq">${tex(String.raw`\frac{y_2}{y_1} = \tfrac12\left(\sqrt{1 + 8\,\mathrm{Fr}_1^2} - 1\right)`)}</div>
      <p>Aqui <i>y</i><sub>1</sub> = ${f(J.y1, 1)} m a ${f(J.V1, 0)} m/s, então Fr<sub>1</sub> = ${f(J.Fr1)} e <i>y</i><sub>2</sub> = ${f(J.y2, 3)} m, escoando a ${f(J.V2)} m/s (Fr<sub>2</sub> = ${f(J.Fr2)}).</p>
      <p>A linha de energia cai de ${f(J.E1, 3)} m para ${f(J.E2, 3)} m. A perda de carga é</p>
      <div class="eq">${tex(String.raw`h_L = \frac{(y_2 - y_1)^3}{4\,y_1 y_2} = ${f(J.loss, 3)}\text{ m}`)}</div>
      <p>${f(J.frac * 100, 0)}% da energia que chega, cerca de ${f(J.power / 1000, 1)} kW por metro de largura, transformados em turbulência e calor. É por isso que os vertedouros terminam em bacias de dissipação: um ressalto é o lugar mais seguro para jogar energia fora.</p>`,
    cam: cam('jump', 22, { az: -6, el: 5 }), lit: 'eline', look: {}, scene: 'jump',
    fig: "A linha de energia cai ao longo do ressalto",
  },
  {
    kicker: '1.4', title: "Escoamento uniforme", sub: "A equação de Manning",
    body: `
      <p class="lede">Longe de comportas e ressaltos, um canal longo se estabiliza em uma profundidade constante, a <b>profundidade normal</b>, em que a força da gravidade ao longo da declividade <i>S</i> equilibra exatamente o atrito nas paredes molhadas. Os engenheiros dimensionam canais com a fórmula empírica de Manning (unidades do SI):</p>
      <div class="eq">${tex(String.raw`V = \frac{1}{n} R_h^{2/3} S^{1/2}, \qquad R_h = \frac{A}{P}`)}</div>
      <p>O <b>raio hidráulico</b> <i>R</i><sub>h</sub> é a área do escoamento dividida pelo <b>perímetro molhado</b>. Para este canal de concreto (<i>n</i> = ${C.n}), com ${f(C.b, 1)} m de largura, ${f(C.y, 1)} m de profundidade e queda de ${f(C.S * 1000, 0)} m por km: <i>A</i> = ${f(C.A, 1)} m², <i>P</i> = ${f(C.P, 1)} m, <i>R</i><sub>h</sub> = ${f(C.R, 3)} m, portanto <i>V</i> = ${f(C.V)} m/s e <i>Q</i> = ${f(C.Q)} m³/s, subcrítico (Fr = ${f(C.Fr)}).</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: 0, y1: 3.5, xlabel: "profundidade y (m)", ylabel: "vazão Q (m³/s)", cursors: ['manning'], label: "Vazão em função da profundidade no canal: Q cresce mais rápido que y", h: 150,
        series: [{ pts: sample(y => M.manning(C.b, y).Q, 0.01, 1) }], marks: [[C.y, C.Q, `${f(C.Q)} m³/s`]] })}</div>
      <p class="hintline">A profundidade sobe e desce; a leitura acompanha.</p>`,
    cam: cam('manning', 13, { az: -8, el: 5 }), lit: 'perimeter', look: {}, scene: 'manning',
    fig: "Área do escoamento e perímetro molhado",
  },
  {
    kicker: '1.5', title: "Medindo a vazão", sub: "um vertedouro de soleira delgada",
    body: `
      <p class="lede">Para medir a vazão de um canal, faça-a cair sobre uma placa fina. A água a montante está quase parada; sobre a crista ela acelera, como diz Bernoulli, e integrar a velocidade √(2<i>gh</i>) ao longo da altura da lâmina vertente dá a <b>equação do vertedouro</b>:</p>
      <div class="eq">${tex(String.raw`Q = C_d\,\tfrac23\sqrt{2g}\;b\,H^{3/2}`)}</div>
      <p><i>H</i> é a carga acima da crista, lida a pelo menos 4<i>H</i> a montante, antes que a superfície comece a baixar. <i>C</i><sub>d</sub> ≈ ${Wr.Cd} leva em conta a contração da lâmina que cai (a <b>lâmina vertente</b>). Para uma crista de ${f(Wr.b, 1)} m de largura e <i>H</i> = ${f(Wr.H, 1)} m, <i>Q</i> = ${f(Wr.Q, 3)} m³/s.</p>
      <p>Como <i>Q</i> cresce com <i>H</i><sup>3/2</sup>, uma leitura errada em um centímetro com cargas pequenas faz diferença: dobrar a carga multiplica a vazão por 2<sup>3/2</sup> = ${f(2 ** 1.5)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 0.5, y0: 0, y1: 0.7, xlabel: "carga H (m)", ylabel: "vazão Q (m³/s)", cursors: ['weir'], label: "Vazão do vertedouro em função da carga: Q cresce como H elevado a três meios", h: 150,
        series: [{ pts: sample(H => M.weirQ(H), 0, 0.5) }] })}</div>`,
    cam: cam('weir', 21, { az: -8, el: 5 }), lit: 'head', look: {}, scene: 'weir',
    fig: "Água sobre um vertedouro de soleira delgada",
  },
];

// ---------- click a thing: what it breaks into ----------
export const PLATES = {
  jump: { text: `Um ressalto hidráulico transforma um escoamento rápido e raso em um lento e profundo ao longo de poucas profundidades do canal. A vazão é a mesma dos dois lados; o balanço de quantidade de movimento define as profundidades, e o rolo dissipa a diferença de energia.`,
    facts: () => [["q = y₁V₁ = y₂V₂", `${f(J.q, 2)} m²/s`], ['Fr₁', f(J.Fr1)], ['y₂', `${f(J.y2, 3)} m`], ['Fr₂', f(J.Fr2)], ["perda de carga", `${f(J.loss, 3)} m`]] },
  eline: { text: `A linha de energia fica uma altura cinética V²/2g acima da superfície da água. Ao longo do ressalto ela cai: a energia vai para o rolo turbulento.`,
    facts: () => [["E₁ = y₁ + V₁²/2g", `${f(J.y1, 2)} + ${f(J.V1 ** 2 / (2 * M.G), 3)} = ${f(J.E1, 3)} m`], ["E₂ = y₂ + V₂²/2g", `${f(J.y2, 3)} + ${f(J.V2 ** 2 / (2 * M.G), 3)} = ${f(J.E2, 3)} m`], ["E₁ − E₂", `${f(J.E1 - J.E2, 3)} m`], ["(y₂ − y₁)³ / 4y₁y₂", `${f(J.loss, 3)} m`]] },
  slow: { text: `Subcrítico: as ondas são mais rápidas que a corrente, então uma perturbação chega a montante. Seus anéis são assimétricos, mas ainda envolvem a pedrinha.`,
    facts: () => [["c = √(gy)", `${f(SL.c)} m/s`], ['V', `${f(SL.V, 1)} m/s`], ["a borda a montante se move", `${f(-SL.up)} m/s contra a corrente`], ["Fr", f(SL.Fr)]] },
  fast: { text: `Supercrítico: a corrente é mais rápida que as ondas, então todo anel é levado para jusante e nada chega a montante. Os anéis ficam dentro de uma cunha.`,
    facts: () => [["c = √(gy)", `${f(FA.c)} m/s`], ['V', `${f(FA.V, 1)} m/s`], ["Fr", f(FA.Fr)], ["semiângulo da cunha sin⁻¹(1/Fr)", `${f(FA.wedge * 180 / Math.PI, 1)}°`]] },
  ecurve: { text: `A curva E(y) para uma vazão. O ramo de cima é subcrítico (principalmente profundidade), o de baixo supercrítico (principalmente altura cinética). Eles se encontram na profundidade crítica, a menor energia capaz de transportar q.`,
    facts: () => [['q', `${f(M.Q1, 1)} m²/s`], ["y_c = (q²/g)^(1/3)", `${f(M.YC, 3)} m`], ["E_min = 1.5 y_c", `${f(M.EMIN, 3)} m`], ["V em y_c = √(g y_c)", `${f(M.Q1 / M.YC, 3)} m/s`]] },
  alternate: { text: `Uma reta vertical em uma energia cruza a curva duas vezes: as duas profundidades alternadas. Sem perdas, uma comporta ou uma queda suave pode passar o escoamento de uma para a outra.`,
    facts: () => [['E', `${f(G.E, 1)} m`], ["profunda: y, V, Fr", `${f(G.y1, 3)} m, ${f(G.V1)} m/s, ${f(G.Fr1)}`], ["rasa: y, V, Fr", `${f(G.y2, 3)} m, ${f(G.V2)} m/s, ${f(G.Fr2)}`]] },
  gate: { text: `A água se acumula atrás da comporta (subcrítico) e dispara por baixo dela (supercrítico). A linha de energia fica nivelada: uma comporta bem feita perde muito pouco.`,
    facts: () => [['upstream', `${f(G.y1, 3)} m a ${f(G.V1)} m/s`], ['downstream', `${f(G.y2, 3)} m a ${f(G.V2)} m/s`], ["contração C_c", G.Cc], ["abertura y₂ / C_c", `${f(G.a, 3)} m`]] },
  section: { text: `A área do escoamento é a seção transversal da água. Em um canal retangular, ela é b·y.`,
    facts: () => [['b', `${f(C.b, 1)} m`], ["y (profundidade normal)", `${f(C.y, 1)} m`], ["A = by", `${f(C.A, 2)} m²`], ['V', `${f(C.V, 3)} m/s`], ["Q = VA", `${f(C.Q, 3)} m³/s`]] },
  perimeter: { text: `O atrito age onde a água toca o canal: o fundo e as duas paredes, b + 2y. A superfície livre só roça o ar e não conta.`,
    facts: () => [["P = b + 2y", `${f(C.P, 1)} m`], ["R_h = A/P", `${f(C.R, 3)} m`], ['R_h^(2/3)', f(C.R ** (2 / 3), 4)], ['S^(1/2)', f(Math.sqrt(C.S), 4)], ["V = R^(2/3)S^(1/2)/n", `${f(C.V, 3)} m/s`]] },
  weir: { text: `O vertedouro faz o escoamento passar pela profundidade crítica em um lugar conhecido, então a vazão depende apenas da carga acima da crista.`,
    facts: () => [['b', `${f(Wr.b, 1)} m`], ['H', `${f(Wr.H, 2)} m`], ['C_d', Wr.Cd], ['Q', `${f(Wr.Q, 3)} m³/s`]] },
  head: { text: `A carga é medida do nível da crista até a superfície da água não perturbada, longe o bastante a montante para que a superfície ainda não tenha começado a baixar em direção à crista.`,
    facts: () => [['H', `${f(Wr.H, 2)} m`], ['H^(3/2)', f(Wr.H ** 1.5, 4)], ['(2/3)√(2g)', f(2 / 3 * Math.sqrt(2 * M.G), 3)], ["medidor a pelo menos", `${f(Wr.gauge, 1)} m a montante`]] },
};
