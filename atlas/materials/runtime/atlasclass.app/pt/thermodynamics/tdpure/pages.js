// The chapter, page by page (engineering thermodynamics, chapter 2: pure substances): text on the left, and for the
// figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js (and through
// it from props.js's IAPWS-95 steam data).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.ATM, Q = M.Q2;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Substâncias puras", sub: "água, vapor e as tabelas de propriedades",
    body: `
      <p class="lede">A maior parte da eletricidade do mundo vem da água em ebulição: o vapor aciona as turbinas das usinas a carvão, a gás, nucleares e heliotérmicas. Para projetar qualquer uma delas, é preciso conhecer as propriedades da água em todos os estados por que ela passa: líquido, em ebulição e vapor.</p>
      <p>Uma <b>substância pura</b> tem a mesma composição química em toda parte: água, nitrogênio, hélio, dióxido de carbono. Uma mistura de água líquida e vapor ainda é uma substância pura, e o ar também, desde que permaneça gasoso e sua composição não mude.</p>
      <p>No cilindro, a água a ${M.HEAT.T1} °C é aquecida sob um êmbolo que a mantém a 1 atm. Ela esquenta, começa a ferver a ${f(A.T, 2)} °C, vira vapor por inteiro e continua a aquecer como vapor superaquecido até ${M.HEAT.T5} °C. No diagrama, seu estado sobe pela borda esquerda da campânula, a atravessa a uma única temperatura e sai pela direita.</p>
      <p>Este capítulo trata de ler esse diagrama e as tabelas que estão por trás dele: as fases, a saturação, a campânula de vapor, o título e quando um gás pode ser tratado como ideal.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "Água aquecida a 1 atm",
  },
  {
    kicker: '2.1', title: "Mudança de fase a pressão constante", sub: "cinco estados da água a 1 atm",
    body: `
      <p class="lede">Acompanhe a água no cilindro por cinco estados, todos a 101.325 kPa:</p>
      <ol><li><b>Líquido comprimido (sub-resfriado)</b>, ${M.HEAT.T1} °C. Não está prestes a ferver. Aquecê-lo eleva sua temperatura e quase não muda seu volume: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Líquido saturado</b>, ${f(A.T, 2)} °C. Prestes a ferver: qualquer calor a mais começa a vaporizá-lo.</li>
      <li><b>Mistura saturada de líquido e vapor.</b> Ebulição. A temperatura permanece em ${f(A.T, 2)} °C enquanto o calor transforma líquido em vapor, e o volume cresce enormemente.</li>
      <li><b>Vapor saturado</b>, ${f(A.T, 2)} °C. A última gota acabou de vaporizar: <i>v</i> = ${f(A.vg, 4)} m³/kg, ${f(M.EXPAND, 0)} vezes o volume do líquido. Qualquer calor retirado começaria a condensá-lo.</li>
      <li><b>Vapor superaquecido</b>, ${M.HEAT.T5} °C. Não está prestes a condensar; sua temperatura volta a subir com o aquecimento (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Ferver 1 kg a 1 atm exige ${f(M.HFG_ATM, 1)} kJ, a <b>entalpia de vaporização</b> <i>h</i><sub>fg</sub> (calor latente), quase sete vezes os ${f(M.WARM, 1)} kJ necessários para aquecê-lo de ${M.HEAT.T1} °C até a ebulição (<i>h</i><sub>f</sub> sobe de ${M.HF20} para ${A.hf} kJ/kg). Resfrie-o, e o mesmo caminho é percorrido ao contrário: o vapor condensa a ${f(A.T, 2)} °C e devolve essa energia.</p>
      <p>O diagrama traça <i>v</i> em escala logarítmica. Em uma escala linear, toda a região do líquido seria uma linha finíssima junto ao eixo esquerdo.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "Cinco estados ao longo de uma isobárica",
  },
  {
    kicker: '2.2', title: "Temperatura e pressão de saturação", sub: "onde a água ferve",
    body: `
      <p class="lede">A uma dada pressão, uma substância pura ferve a uma só temperatura, sua <b>temperatura de saturação</b> <i>T</i><sub>sat</sub>. A uma dada temperatura, ela ferve a uma só pressão, sua <b>pressão de saturação</b> <i>P</i><sub>sat</sub>. As duas estão ligadas pela curva de saturação.</p>
      <p>Diminua a pressão e a água ferve a uma temperatura menor; aumente-a e ela ferve a uma temperatura maior:</p>
      <table class="data"><tr><th>local</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(As pressões das montanhas são as da atmosfera padrão a 1609 m e 8849 m; o tempo as desloca em alguns kPa.) O macarrão demora mais para cozinhar em Denver porque a água não consegue passar de cerca de ${f(M.PLACES[1].T, 0)} °C. Uma panela de pressão faz o oposto, cerca de 100 kPa acima da atmosfera, de modo que sua água chega a ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Os engenheiros usam a mesma física de propósito. O condensador de uma usina a vapor opera a poucos kPa, então o vapor se condensa ali a 40 a 50 °C e pode descarregar seu calor em um rio ou em uma torre de resfriamento. O evaporador de um refrigerador mantém o refrigerante a baixa pressão, de modo que ele ferve abaixo do ponto de congelamento (Capítulo 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "A curva de saturação",
  },
  {
    kicker: '2.3', title: "O diagrama T–v e a campânula de vapor", sub: "todos os estados da água em uma só figura",
    body: `
      <p class="lede">Repita o aquecimento a pressões mais altas e una os estados saturados: os estados de líquido saturado formam o lado esquerdo de uma <b>campânula</b>, os de vapor saturado, o lado direito.</p>
      <ul><li>À esquerda da campânula: <b>líquido comprimido</b>. Dentro dela: a <b>mistura saturada de líquido e vapor</b>. À direita: <b>vapor superaquecido</b>.</li>
      <li>Cada <b>isobárica</b> atravessa a campânula na horizontal, a sua temperatura de saturação: ${M.ISOBARS.map(b => `${b.name} a ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>Quanto maior a pressão, mais curto esse trecho plano. No topo da campânula ele se reduz a um ponto, o <b>ponto crítico</b>: ${M.CRIT.T} °C e ${f(M.CRIT.P / 1000, 3)} MPa para a água. Acima dele não há ebulição distinta: o líquido se transforma em vapor suavemente, sem trecho plano e sem superfície entre as fases.</li></ul>
      <p>A mesma campânula aparece no diagrama <i>P</i>–<i>v</i> (com isotermas em vez de isobáricas) e no diagrama <i>T</i>–<i>s</i> do Capítulo 6. Toda substância tem uma; os refrigerantes são escolhidos pela posição da sua.</p>
      <p>Abaixo do ponto triplo (0.01 °C e 0.6117 kPa para a água), o líquido não pode existir: o gelo vai direto a vapor, como a geada que desaparece em um dia frio e seco sem derreter.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "Três isobáricas através da campânula",
  },
  {
    kicker: '2.4', title: "Título e as tabelas de propriedades", sub: "quanto da mistura é vapor",
    body: `
      <p class="lede">Dentro da campânula, a temperatura e a pressão não são independentes (uma fixa a outra), então não podem fixar o estado sozinhas. A propriedade extra é o <b>título</b>, a fração em massa que é vapor:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 é líquido saturado, <i>x</i> = 1 vapor saturado. Qualquer propriedade específica da mistura é uma média ponderada pela massa dos dois valores saturados, que as tabelas listam com o subscrito f (líquido) e g (vapor), e fg para a diferença:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Reorganizando, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: o estado fica a uma fração <i>x</i> do caminho entre <i>v</i><sub>f</sub> e <i>v</i><sub>g</sub>, a <b>regra da alavanca</b>.</p>
      <p><b>Exemplo.</b> Um tanque rígido contém ${f(M.QUAL.m, 2)} kg de água a 200 kPa com título ${f(M.QUAL.x, 2)}. A tabela dá <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} e <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>No sentido inverso: ${f(M.INV.m, 2)} kg em um tanque de ${f(M.INV.V, 3)} m³ a 200 kPa têm <i>v</i> = ${f(M.INV_v, 4)} m³/kg, entre <i>v</i><sub>f</sub> e <i>v</i><sub>g</sub>, então é uma mistura com <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Fora da campânula, <i>T</i> e <i>P</i> juntas fixam o estado, e a tabela de <b>vapor superaquecido</b> lista <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> para cada par. Quando um valor cai entre entradas, interpole linearmente. O líquido comprimido raramente é tabelado em detalhe: use o valor do líquido saturado à mesma temperatura (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "Uma mistura e sua alavanca",
  },
  {
    kicker: '2.5', title: "O gás ideal e a compressibilidade", sub: "quando Pv = RT é suficiente",
    body: `
      <p class="lede">Longe da campânula, em baixa densidade, um gás obedece à <b>equação de estado dos gases ideais</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) é a constante universal dos gases e <i>M</i> a massa molar, então cada gás tem a sua própria <i>R</i>: ${M.TIRE.R} kJ/(kg·K) para o ar, ${f(M.R_WATER, 4)} para o vapor de água. <i>P</i> e <i>T</i> são absolutas.</p>
      <p><b>Exemplo.</b> O pneu de um carro contém ${f(M.TIRE.V, 3)} m³ de ar a ${M.TIRE.P} kPa absolutos e ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>O quanto um gás real se afasta do ideal é medido pelo <b>fator de compressibilidade</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 para um gás ideal. O ar em condições ambientes tem <i>Z</i> a uma fração de um por cento de 1, bem acima de sua temperatura crítica e bem abaixo de sua pressão crítica. O vapor em uma usina é outra história.</p>
      <p><b>Exemplo.</b> Vapor a ${f(M.ZEX.P / 1000, 0)} MPa e ${M.ZEX.T} °C. A equação dos gases ideais dá <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. A tabela de vapor superaquecido dá ${f(M.ZEX_TABLE, 5)} m³/kg, então o valor de gás ideal é ${f(100 * M.ZEX_ERR, 1)}% alto demais e <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>A regra: trate um gás como ideal quando sua pressão é pequena em comparação com a pressão crítica ou sua temperatura está bem acima da temperatura crítica (mais de cerca do dobro). Use as tabelas para o vapor e os refrigerantes perto de suas campânulas.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "Quão ideal é o vapor?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "Um quilograma de água, com a pressão mantida a 1 atm. O calor muda sua temperatura ou sua fase, nunca as duas ao mesmo tempo.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["título x", q.x.toFixed(2)]])]; } },
  piston: { text: "O peso mantém a pressão sobre a água em 101.325 kPa o tempo todo. O êmbolo sobe à medida que a água se expande; desenhado em escala logarítmica, pois o vapor ocupa cerca de 1600 vezes o volume do líquido.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "Calor que entra na água enquanto ela esquenta, ferve e superaquece; que sai enquanto ela esfria e condensa na volta.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "A linha de líquido saturado (à esquerda) e a de vapor saturado (à direita) se encontram no ponto crítico. Entre elas, líquido e vapor coexistem.", facts: () => [["ponto crítico", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "Todo estado por que a água passa a 1 atm: quase vertical no líquido, plano através da campânula, subindo na região superaquecida.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "O estado atual da água. Dentro da campânula, sua temperatura é fixada pela pressão, e seu título diz o quanto ela já avançou.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "Pressão de saturação em função da temperatura. Sobre a curva, líquido e vapor coexistem; acima dela a água é líquida, abaixo dela, vapor.", facts: () => [["a 100 °C", `${f(M.psat(100), 1)} kPa`], ["a 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "O ponto de ebulição da água em quatro lugares. A pressão do ar diminui com a altitude, e o ponto de ebulição também.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "Uma pressão e a temperatura em que a água ferve sob ela, lidas na curva de saturação.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "A campânula de vapor em um diagrama T–v, com v em escala logarítmica. Seu pico é o ponto crítico.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "Linhas de pressão constante. Cada uma atravessa a campânula na horizontal, em sua própria temperatura de saturação; o trecho plano encurta à medida que a pressão aumenta.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "Um estado movendo-se ao longo de uma isobárica, do líquido frio, através da campânula, até o vapor superaquecido.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "Líquido e vapor saturados em um tanque rígido a 200 kPa. Mesmo quando a maior parte da massa é líquida, o líquido ocupa só uma fatia do volume.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["fração do volume ocupada pelo líquido", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "A massa da mistura, dividida em líquido e vapor. O título é a parte do vapor.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "O v da mistura fica na reta de v_f a v_g, a uma fração x do caminho. A mesma regra vale para u, h e s.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "O fator de compressibilidade do vapor a 400 °C. Perto de 1 em baixa pressão, caindo bem abaixo disso à medida que a pressão se aproxima da pressão crítica.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "Um gás ideal tem Z = 1 em qualquer pressão: suas moléculas não ocupam espaço e não se atraem.", facts: () => [['Z', '1']] },
  zNow: { text: "Z na pressão mostrada: abaixo de 1, o vapor é mais denso do que um gás ideal seria, porque suas moléculas se atraem.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
