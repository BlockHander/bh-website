// Chapter 2, page by page: pressure in a fluid at rest. Text on the left page; on the right, the camera, the one lit
// thing and which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample, rows, f, big } from '../charts.js';

const cam = (k, dist, { dx = 0, dy = 0, az = -12, el = 10 } = {}) => ({ target: [SPOT[k] + dx, dy, 0], az, el, dist: dist * 3.6 });
const flat = (k, dist, dy = 1.9) => ({ target: [SPOT[k], dy, 0], az: 0, el: 3, dist: dist * 3.6 });
const kPa = (p, n = 1) => `${f(p / 1000, n)} kPa`;
const ph = (k, s) => M.phase(k, s);
const EX = M.MANO_EX, PA_EX = M.manoPA(EX.h1, EX.h2);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Pressão e estática dos fluidos ", sub: "o mesmo empurrão em todas as direções",
    body: `
      <p class="lede">Um fluido em repouso não suporta tensão de cisalhamento (Capítulo 1), então a única força que uma parte dele pode exercer sobre outra é um empurrão perpendicular à superfície entre elas: a <b>pressão</b>, força por área, em pascais (1 Pa = 1 N/m²).</p>
      <p>Corte uma pequena cunha de dentro de água em repouso. Três faces suportam as pressões <i>p<sub>x</sub></i>, <i>p<sub>z</sub></i> e <i>p<sub>s</sub></i>. Seu peso é proporcional ao seu volume, δ<i>x</i> δ<i>z</i>, enquanto as forças de pressão são proporcionais às áreas das faces, δ<i>x</i> e δ<i>z</i>; assim, quando a cunha encolhe até um ponto, o peso desaparece e o equilíbrio das forças deixa</p>
      <div class="eq">${tex(String.raw`p_x = p_z = p_s`)}</div>
      <p>para qualquer ângulo θ da face inclinada. <b>A pressão num ponto é a mesma em todas as direções</b> (lei de Pascal). Ela é um escalar: um único número em cada ponto, que este capítulo determina em todo o fluido em repouso.</p>
      <p class="hintline">Todas as setas têm o mesmo comprimento: a pressão é a mesma em todas as faces, seja qual for o ângulo.</p>`,
    cam: cam('wedge', 3.6, { dy: 0.6, dx: 0.1, el: 8 }), lit: 'wedge', look: {}, scene: 'wedge',
    fig: "Uma cunha de água em repouso",
  },
  {
    kicker: '2.1', title: "A pressão cresce com a profundidade", sub: "a equação básica da estática dos fluidos",
    body: `
      <p class="lede">Acompanhe um pequeno cubo de água, de ${f(M.ELEM.d * 100, 0)} cm de lado, enquanto ele afunda. Ele permanece em equilíbrio, então o empurrão para cima na face de baixo deve superar o empurrão para baixo na face de cima exatamente pelo seu peso.</p>
      <p>Escreva isso para uma lâmina de espessura <i>dz</i> e área <i>A</i>, com <i>z</i> para cima: <i>p A</i> − (<i>p</i> + <i>dp</i>)<i>A</i> − γ<i>A dz</i> = 0, logo</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\gamma`)}</div>
      <p>A pressão diminui ao subir, a uma taxa igual ao peso específico. Na horizontal ela não muda: as forças horizontais sobre um fluido em repouso só têm umas às outras para se equilibrar, então <b>pontos na mesma profundidade, no mesmo fluido conectado, têm a mesma pressão</b>.</p>
      ${rows(['depth', "empurrão para baixo no topo", "empurrão para cima no fundo", 'weight'], [1, 2, 4].map(h => { const F = M.elemForces(h); return [`${h} m`, `${f(F.top, 1)} N`, `${f(F.bot, 1)} N`, `${f(F.W, 2)} N`]; }))}
      <p>Em toda profundidade a diferença é o peso do cubo, ${f(M.elemForces(1).W, 2)} N, embora os dois empurrões cresçam.</p>
      <p class="hintline">Pressões manométricas, água a 20 °C (γ = ${big(M.GAMMA_W)} N/m³).</p>`,
    cam: cam('element', 5.2, { dy: 2.6, el: 6 }), lit: 'elem', look: {}, scene: 'element',
    fig: "Um cubo de água descendo",
  },
  {
    kicker: '2.2', title: "Pressão hidrostática", sub: "só a profundidade importa",
    body: `
      <p class="lede">Para um líquido, γ é constante, e integrar <i>dp</i>/<i>dz</i> = −γ ao longo de uma profundidade <i>h</i> a partir de uma superfície livre à pressão <i>p</i><sub>0</sub> dá</p>
      <div class="eq">${tex(String.raw`p = \gamma h + p_0`)}</div>
      <p>Nada sobre o recipiente aparece. Os três vasos contêm quantidades muito diferentes de água, mas compartilham um canal, então a água fica no mesmo nível em todos, e no fundo de cada um, ${f(M.VESSELS.h0 + M.VESSELS.base, 2)} m abaixo, a pressão é a mesma, ${kPa(M.pBottom(M.VESSELS.h0 + M.VESSELS.base), 2)} manométrica. Isso surpreendeu tanto as pessoas que foi chamado de <b>paradoxo hidrostático</b>.</p>
      <p>A regra prática para a água: cerca de ${f(M.GAMMA_W / 1000, 1)} kPa por metro de profundidade, ou mais uma atmosfera a cada ${f(M.P_ATM / M.GAMMA_W, 1)} m.</p>
      <p>A mesma ideia faz funcionar um <b>macaco hidráulico</b>: um empurrão num pistão pequeno aumenta a pressão em todo o fluido conectado, e um pistão com 100 vezes a área sente 100 vezes a força.</p>`,
    cam: cam('paradox', 4.0, { dy: 0.6, el: 9 }), lit: 'vessels', look: {}, scene: 'paradox',
    fig: "Três vasos, um nível",
  },
  {
    kicker: '2.3', title: "Absoluta, manométrica e vácuo", sub: "a partir de qual zero a pressão é medida",
    body: `
      <p class="lede">A <b>pressão absoluta</b> é medida a partir de um vácuo perfeito. A maioria dos manômetros lê, em vez disso, a diferença em relação à atmosfera ao redor: a <b>pressão manométrica</b>. Abaixo da atmosférica, a falta costuma ser chamada de <b>vácuo</b>.</p>
      <div class="eq">${tex(String.raw`p_\text{gauge} = p_\text{abs} - p_\text{atm}`)}</div>
      <p>Com a atmosfera padrão, ${big(M.P_ATM)} Pa:</p>
      ${rows(['', 'absolute', 'gauge'], [['A', kPa(M.PT_A, 0), kPa(M.gauge(M.PT_A))], ['B', kPa(M.PT_B, 0), `${kPa(M.gauge(M.PT_B))} (um vácuo de ${kPa(-M.gauge(M.PT_B))})`]])}
      <p>Um pneu a “32 psi” está a 32 psi manométricos, cerca de 47 psi absolutos. A pressão absoluta nunca pode ser negativa; a manométrica pode, até −${f(M.P_ATM / 1000, 1)} kPa ao nível do mar.</p>
      <p>Qual usar? A lei dos gases ideais e a pressão de vapor exigem pressões absolutas. Forças em paredes com ar do outro lado exigem pressões manométricas, já que a atmosfera empurra os dois lados e se cancela.</p>`,
    cam: flat('scales', 5.4), lit: 'gauge', look: {}, scene: 'scales',
    fig: "Uma pressão, medida a partir de dois zeros",
  },
  {
    kicker: '2.4', title: "O barômetro", sub: "pesando a atmosfera",
    body: `
      <p class="lede">Encha um tubo com mercúrio, feche uma ponta e vire-o de cabeça para baixo numa cuba. O mercúrio desce até que a coluna que sobra no tubo seja o que a atmosfera consegue sustentar. Acima dela há quase um vácuo, preenchido apenas por vapor de mercúrio a cerca de 0.16 Pa. Evangelista Torricelli fez isso em 1643.</p>
      <div class="eq">${tex(String.raw`p_\text{atm} = \gamma h + p_\text{vapor}`)}</div>
      <p>A 20 °C (γ = ${big(M.GAMMA_HG)} N/m³), a pressão padrão sustenta ${f(M.baroHg() * 1000, 0)} mm. Os 760 mm padrão são para o mercúrio a 0 °C, que é um pouco mais denso.</p>
      <p>Um barômetro de água precisaria de ${f(M.baroW(), 2)} m, e sua pressão de vapor deixa de ser desprezível: ${f(M.PV_W / 1000, 2)} kPa a 20 °C tiram ${f(M.PV_W / M.GAMMA_W * 100, 0)} cm da coluna.</p>
      <p>Quando os sistemas meteorológicos passam, a pressão da atmosfera oscila alguns quilopascals, e o mercúrio acompanha: uma coluna que desce significa que vem uma baixa pressão.</p>`,
    cam: cam('baro', 2.4, { dy: 0.65, el: 8 }), lit: 'hgbaro', look: {}, scene: 'baro',
    fig: "Barômetros de mercúrio e de água",
  },
  {
    kicker: '2.5', title: "O manômetro de tubo em U", sub: "pressão a partir de colunas de líquido",
    body: `
      <p class="lede">Um tubo em U com um líquido pesado lê uma pressão sem nenhuma peça móvel. A regra: comece numa ponta, <b>some γ<i>h</i> ao descer, subtraia ao subir</b>, e termine na outra ponta.</p>
      <p>Do tubo em A, descendo pela água até o mercúrio e depois subindo pelo mercúrio até a ponta aberta, à pressão atmosférica (zero manométrico):</p>
      <div class="eq">${tex(String.raw`p_A + \gamma_w h_1 - \gamma_\text{Hg} h_2 = 0`)}</div>
      <p>Com <i>h</i><sub>1</sub> = ${f(EX.h1 * 100, 0)} cm e <i>h</i><sub>2</sub> = ${f(EX.h2 * 100, 0)} cm:</p>
      <div class="eq">${tex(String.raw`p_A = ${big(M.GAMMA_HG)}(${EX.h2}) - ${big(M.GAMMA_W)}(${EX.h1}) = ${big(PA_EX)}\ \text{Pa}`)}</div>
      <p>cerca de ${kPa(PA_EX)} manométrica. Usa-se mercúrio por ser tão denso: ${f(M.GAMMA_HG / M.GAMMA_W, 1)} vezes a água, então uma pressão grande cabe num tubo curto. Para pressões pequenas, um líquido mais leve dá uma coluna mais longa e mais fácil de ler.</p>`,
    cam: cam('manometer', 2.6, { dy: 0.95, dx: -0.3, el: 6 }), lit: 'utube', look: {}, scene: 'manometer',
    fig: "Um manômetro de tubo em U numa tubulação de água",
  },
  {
    kicker: '2.6', title: "O manômetro inclinado", sub: "ampliando uma leitura pequena",
    body: `
      <p class="lede">Uma diferença de pressão de ${M.inclDp(0.5)} Pa, típica de dutos de ar e túneis de vento de baixa velocidade, levanta a água apenas ${f(M.inclDp(0.5) / M.GAMMA_W * 1000, 1)} mm: difícil de ler. Incline o tubo num ângulo pequeno θ e o líquido precisa percorrer um comprimento ℓ ao longo dele para subir a mesma altura:</p>
      <div class="eq">${tex(String.raw`\Delta p = \gamma\,\ell\sin\theta \quad\Rightarrow\quad \ell = \frac{\Delta p}{\gamma \sin\theta}`)}</div>
      <p>Com θ = ${M.INCL.theta}°, a leitura é ampliada em 1/sen θ = ${f(1 / Math.sin(M.INCL.theta * Math.PI / 180), 2)} vezes: ${M.inclDp(0.5)} Pa se lê como ${f(M.inclLength(M.inclDp(0.5)) * 1000, 0)} mm ao longo do tubo.</p>
      <p>O reservatório é feito muito mais largo que o tubo, então seu próprio nível mal baixa e a leitura é feita só no tubo.</p>
      <p class="hintline">Água no tubo. Leituras desenhadas 10 vezes maiores.</p>`,
    cam: cam('inclined', 2.2, { dy: 0.55, el: 8 }), lit: 'incl', look: {}, scene: 'inclined',
    fig: "Um manômetro de tubo inclinado",
  },
  {
    kicker: '2.7', title: "A atmosfera padrão", sub: "quando o próprio fluido se comprime",
    body: `
      <p class="lede">A massa específica do ar diminui com a altura, então γ em <i>dp</i>/<i>dz</i> = −γ não é constante. Coloque ρ = <i>p</i>/(<i>RT</i>) nela:</p>
      <div class="eq">${tex(String.raw`\frac{dp}{dz} = -\frac{g\,p}{R\,T(z)}`)}</div>
      <p>A <b>Atmosfera Padrão dos EUA</b> fixa <i>T</i>(<i>z</i>): ${f(M.ATM.T0 - 273.15, 0)} °C e ${big(M.P_ATM)} Pa ao nível do mar, esfriando ${M.ATM.beta * 1000} K por km pela troposfera até 11 km. Integrando, obtém-se</p>
      <div class="eq">${tex(String.raw`p = p_0\left(1 - \frac{\beta z}{T_0}\right)^{g/(R\beta)}, \qquad \frac{g}{R\beta} = ${f(M.EXP, 2)}`)}</div>
      ${rows(['z', 'T', 'p', 'ρ'], [0, 1600, 5000, 11000].map(z => [`${f(z / 1000, 1)} km`, `${f(M.tAt(z) - 273.15, 1)} °C`, kPa(M.pStd(z)), `${f(M.rhoStd(z), 3)} kg/m³`]))}
      <p>Tratando o ar como incompressível, com a massa específica do nível do mar, a atmosfera acabaria a ${f(M.ZTOP / 1000, 1)} km. Em algumas centenas de metros, porém, a massa específica quase não muda, e é por isso que um γ constante serve para um edifício ou um balão.</p>`,
    cam: flat('atmos', 5.4), lit: 'std', look: {}, scene: 'atmos',
    fig: "Pressão em função da altitude",
  },
];

export const PLATES = {
  wedge: { text: "As forças sobre a cunha, por metro de profundidade. Na horizontal, p_x δz equilibra a parte da face inclinada, p_s δs sen θ; na vertical, p_z δx equilibra p_s δs cos θ. Como δz = δs sen θ e δx = δs cos θ, as pressões são iguais.", facts: s => { const th = M.wedgeAngle(ph('wedge', s)), w = M.wedgeForces(th, 0.01); return [['θ', `${f(th * 180 / Math.PI, 0)}°`], ["p_x = p_z", kPa(M.WEDGE.p, 0)], ['p_s', kPa(w.ps, 0)]]; } },
  elem: { text: "O cubo em equilíbrio: o empurrão de baixo supera o de cima exatamente pelo seu peso, em qualquer profundidade.", facts: s => { const h = M.elemDepth(ph('element', s)), F = M.elemForces(h); return [["profundidade (centro)", `${f(h, 2)} m`], ["de cima", `${f(F.top, 1)} N`], ["de baixo", `${f(F.bot, 1)} N`], ['difference', `${f(F.bot - F.top, 2)} N`], ['weight', `${f(F.W, 2)} N`]]; } },
  column: { text: "A coluna de água acima da face superior do cubo. Seu peso, mais a atmosfera por cima, é o empurrão sobre essa face.", facts: s => { const h = M.elemDepth(ph('element', s)) - M.ELEM.d / 2; return [['height', `${f(h, 2)} m`], ["peso por m²", `${f(M.GAMMA_W * h / 1000, 2)} kN`], ["p manométrica", kPa(M.GAMMA_W * h, 2)]]; } },
  vessels: { text: "Os vasos compartilham um só corpo de água, então as superfícies livres ficam no mesmo nível e a pressão em cada fundo é γh, seja qual for o conteúdo do vaso.", facts: s => { const h = M.vesselLevel(ph('paradox', s)) + M.VESSELS.base; return [["profundidade h", `${f(h, 2)} m`], ["p = γh", kPa(M.pBottom(h), 2)], ['absolute', kPa(M.pBottom(h) + M.P_ATM)]]; } },
  abs: { text: "A pressão absoluta é contada a partir do zero, um vácuo perfeito. A atmosfera local é um ponto nessa escala.", facts: () => [["atmosfera padrão", `${big(M.P_ATM)} Pa`], ['A', kPa(M.PT_A, 0)], ['B', kPa(M.PT_B, 0)]] },
  gauge: { text: "A pressão manométrica é contada a partir da atmosfera: positiva acima dela, vácuo abaixo.", facts: s => { const p = M.scaleAt(ph('scales', s)); return [["leitura, absoluta", kPa(p)], ['gauge', kPa(M.gauge(p))]]; } },
  hgbaro: { text: "A coluna de mercúrio. Seu peso por área é o que a atmosfera empurra sobre a cuba, e ela sobe e desce com o tempo.", facts: s => { const p = M.weather(ph('baro', s)); return [['p_atm', kPa(p, 2)], ["h = p/γ", `${f(M.baroHg(p) * 1000, 0)} mm`]]; } },
  wbaro: { text: "Água, desenhada a um décimo da altura. Sua pressão de vapor preenche o topo e tira cerca de 24 cm da coluna.", facts: s => { const p = M.weather(ph('baro', s)); return [["h = (p − p_v)/γ", `${f(M.baroW(p), 2)} m`], ["p_v a 20 °C", `${M.PV_W} Pa`]]; } },
  utube: { text: "Percorra o tubo: de A some γ_w h₁ descendo até a interface, subtraia γ_Hg h₂ subindo até a superfície aberta, e o total é zero manométrico.", facts: s => { const p = M.pAAt(ph('manometer', s)), x = M.manoX(p); return [['h₁', `${f((M.MANO.H1 + x) * 100, 1)} cm`], ['h₂', `${f(2 * x * 100, 1)} cm`], ["γ_Hg h₂ − γ_w h₁", kPa(M.manoPA(M.MANO.H1 + x, 2 * x), 2)]]; } },
  pipeA: { text: "A tubulação de água. Sua pressão em A empurra a água para baixo no ramo esquerdo até que a altura extra do mercúrio a equilibre.", facts: s => [["p_A manométrica", kPa(M.pAAt(ph('manometer', s)), 1)]] },
  incl: { text: "O tubo inclinado de 10°. O líquido sobe uma altura Δh = Δp/γ, mas percorre um comprimento ℓ = Δh/sen θ ao longo do tubo, que é o que se lê.", facts: s => { const dp = M.inclDp(ph('inclined', s)), l = M.inclLength(dp); return [["Δp", `${f(dp, 0)} Pa`], ["Δh", `${f(l * Math.sin(M.INCL.theta * Math.PI / 180) * 1000, 2)} mm`], ['ℓ', `${f(l * 1000, 1)} mm`]]; } },
  std: { text: "A atmosfera padrão: um modelo da atmosfera média, usado para classificar aeronaves e calibrar altímetros.", facts: s => { const z = M.altAt(ph('atmos', s)); return [['z', `${f(z / 1000, 2)} km`], ['T', `${f(M.tAt(z) - 273.15, 1)} °C`], ['p', kPa(M.pStd(z))], ['ρ', `${f(M.rhoStd(z), 3)} kg/m³`]]; } },
  incomp: { text: "Duas atmosferas mais simples para comparação. Com massa específica constante, a pressão cai em linha reta; com temperatura constante, cai exponencialmente, p = p₀e^(−gz/RT).", facts: () => [["massa específica constante: acaba em", `${f(M.ZTOP / 1000, 2)} km`], ["15 °C constantes: p a 11 km", kPa(M.pIsoT(11000))], ["padrão: p a 11 km", kPa(M.pStd(11000))]] },
};
