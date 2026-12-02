// Chapter 3, page by page: bodies moving through water (ship waves, resistance, model tests, cavitation). Every
// number comes from model.js; the boundary layer and drag themselves are Fluids' and are only used here.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const K = M.KELVIN, HL = M.HULL, SP = M.SHIP, MD = M.MODEL, PR = M.PROP;
const deg = r => f(r * 180 / Math.PI, 2);

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Corpos na água", sub: "navios, modelos e hélices",
    body: `
      <p class="lede">Um corpo que se move na água paga duas vezes. Como um corpo no ar, ele arrasta uma camada-limite junto à pele (Fluidos). Mas na superfície ele também faz <b>ondas</b>, e cada onda que deixa para trás leva energia que o motor precisou fornecer.</p>
      <p>A figura olha de cima um barco a ${K.V} m/s, no referencial do próprio barco: a água passa correndo e a esteira fica parada. Suas cristas estão a ${f(K.L, 1)} m umas das outras e todas ficam dentro de uma cunha de semiângulo ${deg(K.half)}°, seja qual for a velocidade do barco.</p>
      <p>Este capítulo explica essa cunha, por que um casco de deslocamento bate em uma parede na “velocidade do casco”, como um modelo de 40 cm em um tanque pode prever a resistência de um navio e por que hélices rápidas efervescem.</p>`,
    cam: cam('wake', 25, { el: 40, dx: -0.6 }), lit: 'wedge', look: {}, scene: 'wake',
    fig: "A esteira de um barco, vista de cima",
  },
  {
    kicker: '3.1', title: "A esteira de Kelvin", sub: "um ângulo para todos os barcos",
    body: `
      <p class="lede">O barco perturba a água continuamente, lançando ondas de águas profundas em todas as direções. Só sobrevivem como um padrão estacionário as ondas que acompanham o seu ritmo: uma onda que viaja em um ângulo θ com o rumo deve ter velocidade de fase <i>V</i> cos θ.</p>
      <p>Logo atrás (θ = 0) está a onda <b>transversal</b>, com <i>c</i> = <i>V</i>, então, pelo Capítulo 2,</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{2\pi V^2}{g} = ${f(K.L, 1)}\text{ m}`)}</div>
      <p>As ondas que viajam em θ maior são mais curtas e formam as ondas <b>divergentes</b> dos lados. Como a energia se move à velocidade de grupo, metade da velocidade de fase em águas profundas, o padrão preenche uma cunha de semiângulo</p>
      <div class="eq">${tex(String.raw`\sin^{-1}\tfrac13 = ${deg(K.half)}^\circ`)}</div>
      <p>Lord Kelvin a encontrou em 1887. Um pato e um cargueiro fazem o mesmo ângulo; só muda o comprimento de onda, com <i>V</i>².</p>`,
    cam: cam('wake', 21, { el: 55, dx: -1.2 }), lit: 'crests', look: {}, scene: 'wake',
    fig: "Cristas transversais e divergentes dentro da cunha",
  },
  {
    kicker: '3.2', title: "Velocidade do casco", sub: "preso na própria onda",
    body: `
      <p class="lede">Um casco de deslocamento faz uma crista na proa e a onda transversal atrás dela. Conforme acelera, a onda se alonga, com <i>V</i>². Quando a onda tem o comprimento do casco, a popa fica na crista seguinte e o casco navega no vale entre elas: essa velocidade é a <b>velocidade do casco</b>,</p>
      <div class="eq">${tex(String.raw`V_h = \sqrt{\frac{gL}{2\pi}}, \qquad \mathrm{Fn} = \frac{V_h}{\sqrt{gL}} = \frac{1}{\sqrt{2\pi}} = ${f(HL.Fn, 3)}`)}</div>
      <p>Para uma linha-d’água de ${HL.L} m, <i>V</i><sub>h</sub> = ${f(HL.Vh)} m/s = ${f(HL.kn, 1)} nós (a regra dos marinheiros, 1.34√<i>L</i><sub>ft</sub>, dá ${f(HL.rule, 1)}). Ir mais rápido significa subir a onda de proa: a resistência de formação de ondas cresce de modo abrupto, e é por isso que esses barcos raramente a ultrapassam e que cascos planadores se erguem da água em vez disso.</p>
      <p>A razão <i>V</i>/√(<i>gL</i>) é de novo o <b>número de Froude</b>, agora com o comprimento do casco.</p>`,
    cam: cam('hull', 23, { az: -6, el: 4 }), lit: 'ownwave', look: {}, scene: 'hull',
    fig: "Um casco e sua própria onda",
  },
  {
    kicker: '3.3', title: "Resistência", sub: "atrito e formação de ondas",
    body: `
      <p class="lede">A resistência de um navio se divide, seguindo William Froude, em <b>atrito viscoso</b>, que depende do número de Reynolds, e uma parte <b>residual</b> (principalmente formação de ondas), que depende do número de Froude:</p>
      <div class="eq">${tex(String.raw`R = \tfrac12 \rho V^2 S\,(C_F + C_R)`)}</div>
      <p><i>S</i> é a superfície molhada. Para <i>C</i><sub>F</sub>, os arquitetos navais usam a linha de correlação ITTC 1957, uma lei de placa plana com uma margem:</p>
      <div class="eq">${tex(String.raw`C_F = \frac{0.075}{(\log_{10}\mathrm{Re} - 2)^2}`)}</div>
      <p>Para este casco de ${SP.L} m a ${SP.V} m/s em água do mar, Re = ${sci(SP.Re)}, <i>C</i><sub>F</sub> = ${f(SP.CF, 5)} e, com <i>S</i> = ${SP.S} m², o atrito é ${f(SP.RF, 0)} N, cerca de ${f(SP.PF / 1000, 2)} kW de potência de empuxo. O atrito cresce um pouco mais devagar que <i>V</i>²; a parte de formação de ondas, pequena em baixa velocidade, o ultrapassa perto da velocidade do casco.</p>`,
    cam: cam('resist', 24, { az: -6, el: 4 }), lit: 'friction', look: {}, scene: 'resist',
    fig: "Atrito viscoso em função da velocidade",
  },
  {
    kicker: '3.4', title: "Ensaios com modelos", sub: "Escala de Froude em um tanque de reboque",
    body: `
      <p class="lede">Para prever as ondas de um navio, reboque um modelo com o mesmo número de Froude: suas ondas têm então a mesma forma, só que menores. Em 1 : ${MD.scale}, o navio de ${SP.L} m vira um modelo de ${f(MD.L * 100, 0)} cm, e</p>
      <div class="eq">${tex(String.raw`V_m = \frac{V_s}{\sqrt{${MD.scale}}} = ${f(MD.V, 2)}\text{ m/s}`)}</div>
      <p>A onda do navio tem ${f(MD.Lw, 2)} m de comprimento, a do modelo ${f(MD.Lwm * 100, 1)} cm: exatamente 1/${MD.scale}. A força de formação de ondas escala com o deslocamento, ${MD.scale}³ = ${MD.force.toLocaleString('en-US')} vezes.</p>
      <p>O problema: o número de Reynolds não pode coincidir ao mesmo tempo. O do modelo é ${sci(MD.Re)}, cerca de ${f(MD.reRatio, 0)} vezes menor que o do navio, então seu coeficiente de atrito viscoso é maior (${f(MD.CFm, 5)} contra ${f(SP.CF, 5)}). O <b>método de Froude</b> resolve isso: meça a resistência total do modelo, subtraia o atrito dele pela linha ITTC, escale o resto por Froude e depois some de volta o atrito do próprio navio.</p>`,
    cam: cam('ship', 21, { az: -4, el: 4, dy: -1.3 }), lit: 'model', look: {}, scene: 'scale',
    fig: "Um navio e seu modelo 1 : 25, a mesma onda",
  },
  {
    kicker: '3.5', title: "Cavitação", sub: "quando a água ferve a frio",
    body: `
      <p class="lede">Onde a água acelera sobre uma pá de hélice, sua pressão cai, como diz Bernoulli. Se ela cai até a <b>pressão de vapor</b> (${f(M.P_VAP / 1000, 2)} kPa a 20 °C), a água ferve à temperatura do mar: formam-se bolhas de vapor que depois colapsam violentamente mais adiante, corroendo o metal e fazendo barulho.</p>
      <p>O <b>número de cavitação</b> compara a margem acima da pressão de vapor com a pressão dinâmica:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{p - p_v}{\tfrac12 \rho V^2}`)}</div>
      <p>A cavitação começa onde o coeficiente de pressão na pá cai abaixo de −σ. Para a ponta de uma pá a ${PR.depth} m de profundidade (<i>p</i> = ${f(PR.p / 1000, 1)} kPa) encontrando água a ${PR.V} m/s, σ = ${f(PR.sigma, 3)}. Na curva de pressão ilustrativa desta seção, o pico de sucção é ${f(M.CP_PEAK, 2)}, então ela cavita acima de cerca de ${f(PR.Vi, 1)} m/s.</p>
      <p>Água mais funda (<i>p</i> maior) ou pontas mais lentas (<i>V</i> menor) aumentam σ: hélices grandes e lentas, e hélices bem abaixo da superfície, ficam silenciosas.</p>`,
    cam: cam('cav', 21, { az: -6, el: 4 }), lit: 'sigma', look: {}, scene: 'cav',
    fig: "O pico de sucção e um σ decrescente",
  },
];

export const PLATES = {
  crests: { text: `O padrão é estacionário no referencial do barco. Cada linha de crista é desenhada a partir da solução de Kelvin: os arcos transversais logo atrás, as cristas divergentes se estendendo até as cúspides da cunha.`,
    facts: () => [['V', `${K.V} m/s`], ["transversal λ = 2πV²/g", `${f(K.L, 2)} m`], ["as ondas ao longo da cúspide viajam a", `${deg(K.cusp)}° com o rumo`]] },
  wedge: { text: `O semiângulo da cunha vem de a velocidade de grupo em águas profundas ser metade da velocidade de fase. Ele é o mesmo para qualquer velocidade.`,
    facts: () => [['sin⁻¹(1/3)', `${deg(K.half)}°`], ["ângulo total da esteira", `${deg(2 * K.half)}°`]] },
  boat: { text: `O barco desenhado de cima. No seu referencial, a água passa correndo à sua velocidade.`,
    facts: () => [['V', `${K.V} m/s`], ["k₀ = g/V²", `${f(K.k0, 4)} 1/m`]] },
  hull: { text: `Um casco de deslocamento de ${HL.L} m. Sua proa empurra uma crista para cima; a onda transversal vem atrás.`,
    facts: () => [['L', `${HL.L} m`], ["velocidade do casco √(gL/2π)", `${f(HL.Vh, 2)} m/s`], ["em nós", f(HL.kn, 2)], ["Fn na velocidade do casco", f(HL.Fn, 3)]] },
  ownwave: { text: `O trecho vermelho é um comprimento de onda da onda do casco, 2πV²/g. Na velocidade do casco, ele coincide com o casco.`,
    facts: () => [["λ a 0.6 V_h", `${f(M.waveLen(0.6 * HL.Vh), 2)} m`], ["λ a V_h", `${f(M.waveLen(HL.Vh), 2)} m`], ["λ a 1.25 V_h", `${f(M.waveLen(1.25 * HL.Vh), 2)} m`]] },
  friction: { text: `Atrito viscoso pela linha ITTC. C_F cai devagar conforme Re cresce, então R_F cresce um pouco mais devagar que V².`,
    facts: () => [["a 1 m/s", `${f(M.friction(1), 0)} N`], ["a 3 m/s", `${f(M.friction(3), 0)} N`], ["a 6 m/s", `${f(M.friction(6), 0)} N`], ["C_F a 3 m/s", f(SP.CF, 5)]] },
  hullspeed: { text: `Velocidade do casco para o casco de ${HL.L} m. Abaixo dela, o atrito é a maior parte da resistência; acima, domina a formação de ondas.`,
    facts: () => [['V_h', `${f(HL.Vh, 2)} m/s`], ["Fn", f(HL.Fn, 3)]] },
  ship: { text: `O navio em tamanho real. Suas ondas dependem de Fn; seu atrito, de Re.`,
    facts: () => [["L, V", `${SP.L} m, ${SP.V} m/s`], ["Fn", f(MD.FnShip, 4)], ["Re", `${f(SP.Re / 1e7, 3)} × 10⁷`]] },
  model: { text: `O modelo com o mesmo número de Froude. Seu padrão de ondas é o do navio, reduzido 25 vezes.`,
    facts: () => [["L, V", `${f(MD.L, 2)} m, ${f(MD.V, 2)} m/s`], ["Fn", f(MD.Fn, 4)], ["Re", `${f(MD.Re / 1e5, 3)} × 10⁵`], ["C_F (modelo, navio)", `${f(MD.CFm, 5)}, ${f(SP.CF, 5)}`]] },
  foil: { text: `Uma seção de pá (desenhada com o dobro da espessura real). A água acelera sobre seu lado de sucção curvo.`,
    facts: () => [["profundidade da ponta", `${PR.depth} m`], ["pressão ali", `${f(PR.p / 1000, 1)} kPa`], ["pressão de vapor", `${f(M.P_VAP / 1000, 2)} kPa`]] },
  cp: { text: `Quanto a superfície da pá fica abaixo da pressão da corrente livre, em unidades de ½ρV². Ilustrativo, com pico perto do bordo de ataque, como em uma seção real.`,
    facts: () => [["pico −C_p", f(M.CP_PEAK, 3)]] },
  sigma: { text: `σ é a margem de pressão que a água tem antes de ferver, em unidades de ½ρV². Onde a sucção a ultrapassa, forma-se uma cavidade.`,
    facts: () => [["σ a 25 m/s, 3 m", f(PR.sigma, 3)], ["velocidade de início", `${f(PR.Vi, 1)} m/s`]] },
};
