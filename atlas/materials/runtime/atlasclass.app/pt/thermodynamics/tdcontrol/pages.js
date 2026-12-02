// The chapter, page by page (engineering thermodynamics, chapter 4: mass and energy in control volumes): text on the
// left, and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const T = M.TURB, A = M.AIR;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Volumes de controle ", sub: "massa e energia através de dispositivos",
    body: `
      <p class="lede">A maioria dos dispositivos de engenharia tem um fluido escoando por dentro: turbinas, compressores, bombas, bocais, válvulas, trocadores de calor. Acompanhar uma mesma porção de fluido por eles é incômodo. Em vez disso, desenhe um <b>volume de controle</b> em volta do dispositivo e conte o que atravessa a sua superfície.</p>
      <p>O vapor entra na turbina a ${T.P1 / 1000} MPa e ${T.T1} °C, ${T.m} quilogramas a cada segundo. Ele se expande por fileiras de pás, empurrando-as, e sai a ${T.P2} kPa como uma mistura úmida. Cada quilograma traz ${f(M.H1, 1)} kJ de entalpia na entrada e leva ${f(M.H2, 1)} kJ na saída; a diferença de ${f(M.W_T, 1)} kJ sai pelo eixo como trabalho. A ${T.m} kg/s isso dá ${f(M.POWER, 2)} MW.</p>
      <p>Este capítulo estende as duas leis de conservação, a de massa e a de energia, aos sistemas abertos. Com elas, cada dispositivo comum se reduz a uma ou duas linhas de álgebra e uma tabela de propriedades.</p>`,
    cam: { target: [ST.turbine + 0.4, -0.4, 0], az: 6, el: 8, dist: 35 }, lit: 'hbars', look: {}, scene: 'turbine',
    fig: "Uma turbina a vapor",
  },
  {
    kicker: '4.1', title: "Conservação da massa ", sub: "o que entra sai",
    body: `
      <p class="lede">A massa não pode ser criada nem destruída; assim, em um volume de controle, a massa em seu interior só muda pelo que entra e sai:</p>
      <div class="eq">${tex(String.raw`\dot m_\text{in} - \dot m_\text{out} = \frac{dm_\text{CV}}{dt}`)}</div>
      <p>A <b>vazão mássica</b> através de uma seção transversal de área <i>A</i>, em que o fluido se move com velocidade média <i>V</i> e densidade ρ, é</p>
      <div class="eq">${tex(String.raw`\dot m = \rho V A = \frac{VA}{v}`)}</div>
      <p>e a <b>vazão volumétrica</b> é <i>V̇</i> = <i>VA</i>. A maioria dos dispositivos opera em <b>regime permanente</b>: nada em seu interior muda com o tempo, de modo que Σ<i>ṁ</i><sub>ent</sub> = Σ<i>ṁ</i><sub>sai</sub>. Para uma entrada e uma saída, ρ<sub>1</sub><i>V</i><sub>1</sub><i>A</i><sub>1</sub> = ρ<sub>2</sub><i>V</i><sub>2</sub><i>A</i><sub>2</sub>.</p>
      <p><b>Exemplo.</b> A água (ρ = ${M.RHO_W} kg/m³) escoa a ${f(M.PIPE.V1, 1)} m/s em um tubo de ${M.PIPE.d1 * 100} cm de diâmetro, que se estreita para ${M.PIPE.d2 * 100} cm:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m &= (${M.RHO_W})(${f(M.PIPE.V1, 1)})\frac{\pi(${M.PIPE.d1})^2}{4} \\ &= ${f(M.MDOT, 3)}\ \text{kg/s} \\ V_2 &= V_1\frac{A_1}{A_2} = ${f(M.PIPE.V1, 1)}\left(\frac{${M.PIPE.d1 * 100}}{${M.PIPE.d2 * 100}}\right)^2 \\ &= ${f(M.V2, 1)}\ \text{m/s}\end{aligned}`)}</div>
      <p>Metade do diâmetro é um quarto da área, então a água se move quatro vezes mais rápido. Os líquidos são quase incompressíveis, de modo que a vazão volumétrica também se conserva; para um gás, cuja densidade muda, só a vazão mássica se conserva.</p>`,
    cam: { target: [ST.mass - 0.5, -0.4, 0], az: 8, el: 12, dist: 24 }, lit: 'sections', look: {}, scene: 'mass',
    fig: "Mesma massa, escoamento mais rápido",
  },
  {
    kicker: '4.2', title: "Trabalho de escoamento e a equação de energia em regime permanente", sub: "por que a entalpia aparece",
    body: `
      <p class="lede">O fluido não entra em um volume de controle por conta própria: o fluido que vem atrás o empurra para dentro. Esse empurrão é trabalho, o <b>trabalho de escoamento</b>. Uma porção de volume <i>V</i> à pressão <i>P</i> é empurrada por uma distância <i>L</i> por uma força <i>PA</i>, de modo que o trabalho é <i>PAL</i> = <i>PV</i>, ou, por unidade de massa,</p>
      <div class="eq">${tex(String.raw`w_\text{flow} = Pv`)}</div>
      <p>Cada quilograma que cruza a superfície traz, portanto, sua energia interna <i>u</i> mais <i>Pv</i>, que juntas formam a <b>entalpia</b> <i>h</i> = <i>u</i> + <i>Pv</i>, além de suas energias cinética e potencial. Para o ar a ${M.FW.T} K, <i>Pv</i> = <i>RT</i> = (${A.R})(${M.FW.T}) = ${f(M.FLOWWORK, 1)} kJ/kg. A entalpia é a propriedade natural para tudo o que escoa; por isso as tabelas a listam.</p>
      <p>Com isso, a conservação da energia para um dispositivo em regime permanente com uma entrada e uma saída é</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q - \dot W = \dot m\Big[&h_2 - h_1 + \frac{V_2^2 - V_1^2}{2} \\ &+ g(z_2 - z_1)\Big]\end{aligned}`)}</div>
      <p><i>Q̇</i> é a taxa de calor que entra no dispositivo e <i>Ẇ</i> a potência que ele fornece (no eixo ou elétrica). Por unidade de massa, <i>q</i> − <i>w</i> = Δ<i>h</i> + Δec + Δep. Atenção às unidades: <i>V</i>²/2 em m²/s² é J/kg, então divida por 1000 para somá-lo a <i>h</i> em kJ/kg.</p>
      <p>Para um dispositivo com várias correntes, some <i>ṁθ</i> em todas as saídas menos todas as entradas, onde θ = <i>h</i> + <i>V</i>²/2 + <i>gz</i>.</p>`,
    cam: { target: [ST.flow - 1.5, -0.4, 0], az: 10, el: 10, dist: 22 }, lit: 'imagpiston', look: {}, scene: 'flow',
    fig: "Trabalho de escoamento",
  },
  {
    kicker: '4.3', title: "Bocais e difusores", sub: "trocando entalpia por velocidade",
    body: `
      <p class="lede">Um <b>bocal</b> acelera um fluido à custa de sua pressão e de sua entalpia; um <b>difusor</b> o desacelera e eleva sua pressão. Foguetes, motores a jato, mangueiras de jardim e estágios de turbina os usam.</p>
      <p>Sem eixo, <i>Ẇ</i> = 0. O fluido passa depressa demais para trocar muito calor, então <i>Q̇</i> ≈ 0, e Δep ≈ 0. A energia cinética é o ponto central, por isso ela permanece:</p>
      <div class="eq">${tex(String.raw`h_1 + \frac{V_1^2}{2} = h_2 + \frac{V_2^2}{2}`)}</div>
      <p><b>Exemplo.</b> O ar entra em um bocal adiabático a ${M.NOZ.T1} K e ${M.NOZ.V1} m/s e sai a ${M.NOZ.V2} m/s. Com Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>, <i>c</i><sub>p</sub> = ${A.cp} kJ/(kg·K):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= T_1 - \frac{V_2^2 - V_1^2}{2c_p} \\ &= ${M.NOZ.T1} - \frac{${M.NOZ.V2}^2 - ${M.NOZ.V1}^2}{2(${Math.round(A.cp * 1000)})} \\ &= ${f(M.NOZ_T2, 1)}\ \text{K}\end{aligned}`)}</div>
      <p>O ar esfria ${f(M.NOZ.T1 - M.NOZ_T2, 1)} K: sua entalpia diminuiu os ${f(M.NOZ_DKE, 1)} kJ/kg que sua energia cinética ganhou. (Note o ${A.cp * 1000} em J/(kg·K), para combinar com os m²/s².)</p>
      <p>Os bocais subsônicos convergem, como aqui. Acima da velocidade do som a regra se inverte, e um bocal supersônico precisa divergir, e é por isso que os bocais de foguete têm forma de sino depois da garganta.</p>`,
    cam: { target: [ST.nozzle - 2.5, -0.3, 0], az: 0, el: 6, dist: 22 }, lit: 'tcurve', look: {}, scene: 'nozzle',
    fig: "Ar em um bocal",
  },
  {
    kicker: '4.4', title: "Turbinas e compressores", sub: "trabalho através de um eixo",
    body: `
      <p class="lede">Uma <b>turbina</b> retira trabalho de um fluido em escoamento por meio de suas pás giratórias: turbinas a vapor em usinas, turbinas a gás em motores a jato, turbinas hidráulicas em represas. <b>Compressores</b>, <b>bombas</b> e <b>ventiladores</b> fazem o oposto, fornecendo trabalho de eixo para elevar a pressão de um fluido.</p>
      <p>A transferência de calor costuma ser pequena perto do trabalho de eixo, e as variações de energia cinética e potencial também; assim, para um quilograma,</p>
      <div class="eq">${tex(String.raw`w_\text{out} = h_1 - h_2 \qquad w_\text{in} = h_2 - h_1`)}</div>
      <p><b>Exemplo: a turbina.</b> Vapor entrando a ${T.P1 / 1000} MPa, ${T.T1} °C: a tabela de vapor superaquecido dá <i>h</i><sub>1</sub> = ${M.T_IN.h} kJ/kg. Saindo a ${T.P2} kPa, com título ${T.x2}: <i>h</i><sub>2</sub> = <i>h</i><sub>f</sub> + <i>xh</i><sub>fg</sub> = ${M.T_OUT.hf} + ${T.x2}(${M.T_OUT.hfg}) = ${f(M.H2, 1)} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w &= ${M.T_IN.h} - ${f(M.H2, 1)} \\ &= ${f(M.W_T, 1)}\ \text{kJ/kg} \\ \dot W &= (${T.m})(${f(M.W_T, 1)}) = ${f(M.POWER * 1000, 0)}\ \text{kW} \\ &= ${f(M.POWER, 2)}\ \text{MW}\end{aligned}`)}</div>
      <p><b>Exemplo: um compressor.</b> O ar entra a 100 kPa e ${M.COMP.T1} K e sai a ${M.COMP.T2} K; <i>ṁ</i> = ${M.COMP.m} kg/s. Então <i>w</i><sub>ent</sub> = <i>c</i><sub>p</sub>(<i>T</i><sub>2</sub> − <i>T</i><sub>1</sub>) = (${A.cp})(${M.COMP.T2 - M.COMP.T1}) = ${f(M.W_C, 1)} kJ/kg e <i>Ẇ</i><sub>ent</sub> = ${f(M.POWER_C, 1)} kW.</p>
      <p>Saber se esses estados de saída são tão bons quanto poderiam ser é a pergunta da segunda lei (Capítulo 6, eficiência isentrópica).</p>`,
    cam: { target: [ST.turbine + 0.6, -0.4, 0], az: 0, el: 6, dist: 33 }, lit: 'shaft', look: {}, scene: 'turbine',
    fig: "Trabalho a partir do vapor",
  },
  {
    kicker: '4.5', title: "Válvulas de estrangulamento", sub: "uma queda de pressão a entalpia constante",
    body: `
      <p class="lede">Uma <b>válvula de estrangulamento</b> é qualquer restrição que faz a pressão de um fluido cair bruscamente: uma válvula parcialmente fechada, um tampão poroso, um tubo capilar longo. Ela não realiza trabalho, é pequena e rápida, de modo que troca pouco calor, e a variação de energia cinética costuma ser pequena. Então</p>
      <div class="eq">${tex(String.raw`h_2 = h_1`)}</div>
      <p>Para um gás ideal, <i>h</i> constante significa <i>T</i> constante. Já para um líquido próximo da saturação, a queda de pressão faz parte dele ferver (ele sofre <b>vaporização instantânea</b>, o flash), e a energia para fervê-lo vem do próprio fluido, que esfria bastante. Todo refrigerador e todo aparelho de ar-condicionado dependem disso.</p>
      <p><b>Exemplo.</b> O R-134a sai de um condensador como líquido saturado a ${M.THR.P1} kPa (${f(M.THR_T1, 2)} °C, <i>h</i><sub>1</sub> = ${M.THR_H} kJ/kg) e é estrangulado até ${M.THR.P2} kPa, onde <i>T</i><sub>sat</sub> = ${f(M.THR_T2, 2)} °C, <i>h</i><sub>f</sub> = ${M.R120.hf} e <i>h</i><sub>g</sub> = ${M.R120.hg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x_2 &= \frac{h_2 - h_f}{h_g - h_f} \\ &= \frac{${M.THR_H} - ${M.R120.hf}}{${M.R120.hg} - ${M.R120.hf}} = ${f(M.THR_X, 3)}\end{aligned}`)}</div>
      <p>Um terço dele vira vapor, e a temperatura cai ${f(M.THR_T1 - M.THR_T2, 1)} K sem que nenhum calor seja retirado. (Essas entalpias usam o estado de referência do IIR; tabelas construídas sobre outra referência listam todos os valores deslocados por uma constante, de modo que o título dá o mesmo.)</p>`,
    cam: { target: [ST.valve - 0.6, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'temps', look: {}, scene: 'valve',
    fig: "Refrigerante estrangulado",
  },
  {
    kicker: '4.6', title: "Câmaras de mistura e trocadores de calor", sub: "mais de uma corrente",
    body: `
      <p class="lede">Uma <b>câmara de mistura</b> junta correntes em uma só, como a água quente e a fria em um registro de chuveiro. Sem trabalho e (se isolada) sem calor, a equação de energia diz que a entalpia que sai é igual à entalpia que entra:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_1h_1 + \dot m_2h_2 &= \dot m_3h_3 \\ \dot m_3 &= \dot m_1 + \dot m_2\end{aligned}`)}</div>
      <p><b>Exemplo.</b> A água fria a ${M.MIX.Tc} °C entra a ${M.MIX.mc} kg/s. Quanta água quente a ${M.MIX.Th} °C produz uma corrente a ${M.MIX.T3} °C? Para a água líquida, <i>h</i> ≈ <i>c</i><i>T</i> + constante, então</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot m_h(${M.MIX.Th} - ${M.MIX.T3}) &= \dot m_c(${M.MIX.T3} - ${M.MIX.Tc}) \\ \dot m_h &= \frac{(${M.MIX.mc})(${M.MIX.T3 - M.MIX.Tc})}{${M.MIX.Th - M.MIX.T3}} \\ &= ${f(M.MIX_MH, 2)}\ \text{kg/s}\end{aligned}`)}</div>
      <p>e saem ${f(M.MIX_M3, 2)} kg/s. O calor que a corrente quente cede é exatamente o que a fria recebe.</p>
      <p>Um <b>trocador de calor</b> faz a mesma troca sem misturar: as correntes passam dos dois lados de uma parede. Escolha o trocador inteiro como volume de controle e nenhum calor cruza a sua superfície; escolha um só fluido e o calor através da parede aparece.</p>
      <p><b>Exemplo.</b> ${M.HX.mo} kg/s de óleo (<i>c</i> = ${f(M.HX.co, 1)} kJ/(kg·K)) é resfriado de ${M.HX.To1} °C a ${M.HX.To2} °C por água que se aquece de ${M.HX.Tw1} °C a ${M.HX.Tw2} °C. O óleo cede <i>Q̇</i> = (${M.HX.mo})(${f(M.HX.co, 1)})(${M.HX.To1 - M.HX.To2}) = ${f(M.HX_Q, 0)} kW, então a água precisa de <i>ṁ</i> = ${f(M.HX_Q, 0)}/((${M.HX.cw})(${M.HX.Tw2 - M.HX.Tw1})) = ${f(M.HX_MW, 2)} kg/s.</p>`,
    cam: { target: [ST.mixer - 0.4, 0.6, 0], az: 0, el: 6, dist: 25 }, lit: 'mbars', look: {}, scene: 'mixer',
    fig: "Duas correntes em uma",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  turbine: { text: "O vapor empurra fileiras de pás curvas e faz o rotor girar. Sua pressão e sua temperatura caem de estágio em estágio, por isso as pás ficam mais longas em direção à saída.", facts: () => [['in', `${T.P1 / 1000} MPa, ${T.T1} °C`], ['out', `${T.P2} kPa, x = ${T.x2}`]] },
  shaft: { text: "O trabalho sai pelo eixo até um gerador. Regime permanente: a mesma potência a cada segundo.", facts: () => [['w', `${f(M.W_T, 1)} kJ/kg`], ['Ẇ', `${f(M.POWER, 2)} MW`]] },
  steam: { text: `${T.m} kg de vapor por segundo, entrando pelo tubo superior e saindo pelo escape. Regime permanente: sai a mesma massa que entra.`, facts: () => [['ṁ', `${T.m} kg/s`]] },
  cs: { text: "A superfície de controle, desenhada em volta da turbina. A massa a cruza na entrada e na saída; o trabalho a cruza onde o eixo a atravessa.", facts: () => [['crossing', "massa, trabalho"]] },
  hbars: { text: "Cada quilograma traz h₁ na entrada e leva h₂ na saída. Sem perda de calor e com pequenas variações de velocidade e altura, a diferença é o trabalho de eixo.", facts: () => [['h₁', `${M.T_IN.h} kJ/kg`], ['h₂', `${f(M.H2, 1)} kJ/kg`], ["w = h₁ − h₂", `${f(M.W_T, 1)} kJ/kg`]] },
  pipe: { text: "Um tubo que se estreita até metade do diâmetro: um quarto da área.", facts: () => [['A₁', `${f(M.area(M.PIPE.d1) * 1e4, 3)} cm²`], ['A₂', `${f(M.area(M.PIPE.d2) * 1e4, 3)} cm²`]] },
  water: { text: "Água escoando em regime permanente. Entre contas vizinhas há a mesma massa em toda parte; elas se afastam onde a água acelera.", facts: () => [['ṁ', `${f(M.MDOT, 3)} kg/s`], ['V̇', `${f(M.VDOT * 1000, 3)} L/s`]] },
  sections: { text: "Duas seções transversais. A cada segundo a mesma massa cruza cada uma: ρV₁A₁ = ρV₂A₂.", facts: () => [['V₁', `${f(M.PIPE.V1, 1)} m/s`], ['V₂', `${f(M.V2, 1)} m/s`]] },
  inlet: { text: "O tubo que leva ao volume de controle, cheio de fluido à pressão P.", facts: () => [['P', "a pressão do fluido na entrada"]] },
  cvbox: { text: "O dispositivo para o qual o fluido escoa, dentro de sua superfície de controle.", facts: () => [['boundary', "fixo no espaço"]] },
  plug: { text: "Uma porção de fluido prestes a cruzar a superfície de controle. Ela leva consigo u, ec e ep, e é empurrada para dentro pelo fluido que vem atrás.", facts: () => [["energia que ela traz", "u + Pv + V²/2 + gz = h + V²/2 + gz"]] },
  imagpiston: { text: "O fluido a montante age como um êmbolo que empurra a porção, com força PA ao longo do comprimento da porção: trabalho PV.", facts: () => [["trabalho de escoamento", "Pv por kg"], ["ar a 300 K", `${f(M.FLOWWORK, 1)} kJ/kg`]] },
  nozzle: { text: "Um bocal adiabático: sem trabalho, sem calor. A entalpia diminui à medida que a energia cinética aumenta.", facts: () => [["T₁ → T₂", `${M.NOZ.T1} → ${f(M.NOZ_T2, 1)} K`], ["V₁ → V₂", `${M.NOZ.V1} → ${M.NOZ.V2} m/s`]] },
  jet: { text: "O ar acelera à medida que o bocal se estreita; as contas se afastam.", facts: () => [["Δec", `${f(M.NOZ_DKE, 1)} kJ/kg`]] },
  vcurve: { text: "A velocidade do ar ao longo do bocal.", facts: () => [['inlet', `${M.NOZ.V1} m/s`], ['exit', `${M.NOZ.V2} m/s`]] },
  tcurve: { text: "A temperatura do ar ao longo do bocal, caindo à medida que a velocidade aumenta: c_pΔT = −Δ(V²/2).", facts: () => [['inlet', `${M.NOZ.T1} K`], ['exit', `${f(M.NOZ_T2, 1)} K`]] },
  valve: { text: "Uma válvula parcialmente fechada. O refrigerante se espreme por ela, perdendo pressão sem realizar trabalho nem trocar calor.", facts: () => [['P', `${M.THR.P1} → ${M.THR.P2} kPa`], ['h', 'unchanged']] },
  r134a: { text: "Líquido saturado na entrada. Depois da válvula, sua pressão está abaixo da saturação, e parte dele vaporiza instantaneamente.", facts: () => [['x₂', f(M.THR_X, 3)]] },
  temps: { text: "A temperatura de cada lado. O vapor que se forma retira seu calor de vaporização do resto do fluido.", facts: () => [['T₁', `${f(M.THR_T1, 2)} °C`], ['T₂', `${f(M.THR_T2, 2)} °C`]] },
  chamber: { text: "Uma câmara isolada onde duas correntes se misturam. Sem trabalho e sem calor: entalpia que entra igual à entalpia que sai.", facts: () => [['outlet', `${M.MIX.T3} °C`]] },
  cold: { text: "A corrente fria.", facts: () => [['ṁ', `${M.MIX.mc} kg/s`], ['T', `${M.MIX.Tc} °C`]] },
  hot: { text: "A corrente quente, dimensionada para que a mistura saia a 40 °C.", facts: () => [['ṁ', `${f(M.MIX_MH, 2)} kg/s`], ['T', `${M.MIX.Th} °C`]] },
  mixed: { text: "A corrente misturada: a soma das duas vazões, entre as suas temperaturas.", facts: () => [['ṁ', `${f(M.MIX_M3, 2)} kg/s`], ['T', `${M.MIX.T3} °C`]] },
  mbars: { text: "Vazão mássica em cada corrente: a saída carrega a soma.", facts: () => [["fria + quente", `${M.MIX.mc} + ${f(M.MIX_MH, 2)} = ${f(M.MIX_M3, 2)} kg/s`]] },
};
