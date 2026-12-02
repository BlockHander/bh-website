// The chapter, page by page (engineering thermodynamics, chapter 7: power and refrigeration cycles): text on the left,
// and for the figure on the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const A = M.AIR, O = M.OT_S, D = M.DI_S, K0 = M.K0;
const RK_CARNOT = 1 - (M.RK_T1 + K0) / (M.RK.T3 + K0);
const VC_CARNOT = 1 / ((M.VC_T3 + K0) / (M.VC_T1 + K0) - 1);
const OT_MEP = M.OT_W / (O[0].v - O[1].v);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Ciclos de potência e de refrigeração", sub: "as máquinas que movem o mundo",
    body: `
      <p class="lede">Quase toda a eletricidade do mundo vem de um fluido de trabalho levado por um ciclo: água e vapor em usinas a carvão, nucleares e heliotérmicas, ar e gás de combustão em turbinas a gás. Os motores de automóveis executam um ciclo em cada cilindro milhares de vezes por minuto. Refrigeradores e aparelhos de ar-condicionado executam um ao contrário.</p>
      <p>Os capítulos anteriores fornecem todas as ferramentas: tabelas de propriedades, a primeira lei para cada dispositivo e os limites da segunda lei. Este capítulo as reúne para os <b>ciclos ideais</b> clássicos, cada um um modelo com as irreversibilidades removidas, de modo que sua análise é simples e suas lições são claras:</p>
      <ul><li>os ciclos <b>Otto</b> e <b>Diesel</b> dos motores a pistão;</li><li>o ciclo <b>Brayton</b> das turbinas a gás;</li><li>o ciclo <b>Rankine</b> das usinas a vapor, desenhado na figura;</li><li>o ciclo de <b>refrigeração por compressão de vapor</b>.</li></ul>
      <p>Para cada um, as mesmas perguntas: quanto calor entra, quanto trabalho sai e o que define a eficiência.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "Uma usina termelétrica a vapor",
  },
  {
    kicker: '7.1', title: "O ciclo Otto", sub: "o motor ideal de ignição por centelha",
    body: `
      <p class="lede">Os motores reais queimam combustível no ar e expelem os produtos; as <b>hipóteses de ar padrão</b> substituem isso por uma massa fixa de ar, um gás ideal, levada por um ciclo fechado de processos internamente reversíveis, com a combustão modelada como calor que entra e o escape como calor que sai. Aqui os calores específicos são constantes, à temperatura ambiente (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>Em um motor a gasolina, a centelha dispara tão depressa que o calor entra a volume quase constante. O <b>ciclo Otto</b>:</p>
      <ol><li><b>1→2</b> compressão isentrópica;</li><li><b>2→3</b> calor fornecido a volume constante;</li><li><b>3→4</b> expansão isentrópica, o tempo de potência;</li><li><b>4→1</b> calor rejeitado a volume constante.</li></ol>
      <p>Sua eficiência depende apenas da <b>razão de compressão</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Exemplo.</b> <i>r</i> = ${M.OT.r}, ar a ${M.OT.P1} kPa e ${M.OT.T1} K no início da compressão, ${M.OT.qin} kJ/kg adicionados.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>como 1 − 1/${M.OT.r}<sup>0.4</sup> prevê. A pressão máxima é ${f(O[2].P / 1000, 2)} MPa. A <b>pressão média efetiva</b>, a pressão constante que daria o mesmo trabalho ao longo de um curso, é <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p>Uma <i>r</i> maior significa maior eficiência, mas então a mistura de combustível e ar se inflama sozinha antes da centelha (a <b>detonação</b>), o que limita os motores a gasolina a cerca de 8 a 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "O ciclo Otto",
  },
  {
    kicker: '7.2', title: "O ciclo Diesel", sub: "ignição por compressão",
    body: `
      <p class="lede">Um motor diesel comprime só o ar, tão quente que o combustível pulverizado no alto do curso se inflama sozinho. O combustível queima enquanto o pistão começa a descer, de modo que, no <b>ciclo Diesel</b> ideal, o calor entra a <b>pressão constante</b>; as outras três etapas são como no ciclo Otto.</p>
      <p>Com a <b>razão de corte</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, o quanto o pistão se move enquanto o combustível queima:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>O último fator é sempre maior que 1, então, com a mesma <i>r</i>, um ciclo Diesel é menos eficiente que um ciclo Otto. Mas, sem detonação a temer, os diesel operam com <i>r</i> = 12 a 24 e acabam sendo mais eficientes.</p>
      <p><b>Exemplo.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, começando a ${M.DI.P1} kPa e ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>A fórmula dá os mesmos ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%. A pressão no topo é ${f(D[1].P / 1000, 2)} MPa e permanece nela enquanto o combustível queima.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "O ciclo Diesel",
  },
  {
    kicker: '7.3', title: "O ciclo Brayton", sub: "turbinas a gás e motores a jato",
    body: `
      <p class="lede">Uma turbina a gás é uma máquina de regime permanente: um compressor comprime o ar, o combustível queima nele em uma câmara de combustão, e o gás quente se expande em uma turbina que aciona tanto o compressor quanto, pelo mesmo eixo, um gerador ou uma hélice. Modele o circuito aberto como um fechado e você obtém o <b>ciclo Brayton</b> ideal:</p>
      <ol><li><b>1→2</b> compressão isentrópica;</li><li><b>2→3</b> calor fornecido a pressão constante;</li><li><b>3→4</b> expansão isentrópica;</li><li><b>4→1</b> calor rejeitado a pressão constante.</li></ol>
      <p>Com a <b>razão de pressão</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Exemplo.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, ar entrando a ${M.BR.T1} K, entrada da turbina a ${M.BR.T3} K. Cada dispositivo é um dispositivo de regime permanente do capítulo 4, com <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Com ${M.BR.m} kg/s de ar, a usina fornece ${f(M.BR_POWER, 2)} MW. Note a <b>razão de trabalho reverso</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: quase metade do que a turbina produz volta direto para o compressor. A bomba de uma usina a vapor consome uma fração de um por cento. Por isso as turbinas a gás exigem compressores e turbinas muito eficientes, e por isso eram impraticáveis até que eles existissem.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "Uma turbina a gás",
  },
  {
    kicker: '7.4', title: "O ciclo Rankine", sub: "a usina a vapor ideal",
    body: `
      <p class="lede">Uma usina a vapor bombeia água líquida a alta pressão, a ferve e a superaquece, expande o vapor em uma turbina e o condensa de volta a líquido. Bombear um líquido exige quase nenhum trabalho, e essa é a grande vantagem de um ciclo a vapor. O <b>ciclo Rankine</b> ideal:</p>
      <ol><li><b>1→2</b> bombeamento isentrópico;</li><li><b>2→3</b> calor fornecido a pressão constante na caldeira;</li><li><b>3→4</b> expansão isentrópica na turbina;</li><li><b>4→1</b> calor rejeitado a pressão constante no condensador.</li></ol>
      <p><b>Exemplo.</b> O vapor entra na turbina a ${M.RK.PH / 1000} MPa e ${M.RK.T3} °C; o condensador está a ${M.RK.PL} kPa. Pelas tabelas: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>A ${M.RK.m} kg/s, isso dá ${f(M.RK_POWER, 1)} MW. Uma máquina de Carnot entre as mesmas temperaturas máxima e mínima alcançaria ${f(100 * RK_CARNOT, 1)}%: a maior parte do calor entra enquanto a água está bem abaixo de ${M.RK.T3} °C.</p>
      <p>As usinas reais aumentam a eficiência <b>reduzindo a pressão do condensador</b>, <b>elevando a pressão da caldeira e a temperatura de superaquecimento</b>, <b>reaquecendo</b> o vapor no meio da turbina e por <b>regeneração</b>: pré-aquecer a água de alimentação com vapor extraído da turbina. O título na saída também importa: abaixo de cerca de 90%, as gotículas de água erodem as últimas pás da turbina.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "O ciclo Rankine",
  },
  {
    kicker: '7.5', title: "Refrigeração por compressão de vapor", sub: "o ciclo de toda geladeira",
    body: `
      <p class="lede">Inverta um ciclo de potência a vapor e troque a turbina por uma válvula barata, e você tem o <b>ciclo ideal de refrigeração por compressão de vapor</b>, o que existe em quase todo refrigerador, aparelho de ar-condicionado e bomba de calor:</p>
      <ol><li><b>1→2</b> o vapor saturado é comprimido isentropicamente e sai superaquecido;</li><li><b>2→3</b> ele se condensa a pressão constante, rejeitando calor para o ambiente;</li><li><b>3→4</b> o líquido é <b>estrangulado</b> em uma válvula de expansão, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, caindo para uma mistura fria de líquido e vapor;</li><li><b>4→1</b> ele evapora a pressão constante, retirando calor do espaço frio.</li></ol>
      <p><b>Exemplo.</b> R-134a entre ${M.VC.PL / 1000} e ${M.VC.PH / 1000} MPa a ${M.VC.m} kg/s. Pelas tabelas do R-134a: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> a ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; a ${M.VC.PH / 1000} MPa com <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> a ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>Um refrigerador reversível entre as próprias temperaturas do refrigerante, ${f(M.VC_T1, 1)} °C e ${f(M.VC_T3, 1)} °C, alcançaria ${f(VC_CARNOT, 2)}. O estrangulamento e o vapor superaquecido que sai do compressor são onde o ciclo ideal perde para o de Carnot; o estrangulamento permanece porque uma turbina para recuperar esse pouco trabalho custaria muito mais do que economizaria.</p>
      <p>As entalpias aqui usam a referência do IIR (<i>h</i> = 200 kJ/kg para líquido saturado a 0 °C). Tabelas em outra referência deslocam todo <i>h</i> pela mesma constante, de modo que toda diferença acima permanece a mesma.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "O ciclo de um refrigerador",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "Um quilograma de ar no lugar da mistura de combustível e ar e do escape: o modelo de ar padrão.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "O pistão se move entre o ponto morto inferior (maior volume) e o ponto morto superior (menor volume).", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "Calor fornecido, no lugar da combustão; calor rejeitado, no lugar do escape.", facts: s => [['now', ['compressing', "calor fornecido", 'expanding', "calor rejeitado"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "A área delimitada pelo laço no diagrama P–v é o trabalho líquido por ciclo.", facts: () => extra.work },
  [`${key}Now`]: { text: "O estado atual, percorrendo o sentido horário.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "O ciclo Otto: compressão, calor fornecido a volume constante, expansão, calor rejeitado a volume constante.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "O ciclo Diesel: como o ciclo Otto, mas o calor entra a pressão constante.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "Um compressor axial elevando a pressão dez vezes. Idealmente isentrópico.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "O combustível queima no ar comprimido a pressão quase constante.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "O gás quente se expande na turbina até a pressão atmosférica.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "Um só eixo: a turbina aciona o compressor, e o que sobra aciona o gerador.", facts: () => [["razão de trabalho reverso", `${f(100 * M.BR_BWR, 1)}%`], ["potência líquida", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "Ar aspirado, comprimido, aquecido e expelido. O ciclo ideal fecha o laço com uma rejeição de calor a pressão constante.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "Trabalho da turbina, trabalho do compressor (retirado da turbina) e o trabalho líquido que sobra.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "Uma usina a vapor como um circuito: a mesma água dá voltas e voltas.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["potência líquida", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "A caldeira aquece o líquido comprimido, o ferve e superaquece o vapor, tudo a 3 MPa.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["ferve a", `${M.RK_TB} °C`]] },
  rturbine: { text: "A turbina expande o vapor até a pressão do condensador, idealmente a entropia constante.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["título na saída", f(M.RK_X4, 4)]] },
  condenser: { text: "O condensador transforma o escape úmido de volta em líquido, rejeitando calor para a água de resfriamento.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "A bomba eleva o líquido até a pressão da caldeira. O pequeno volume de um líquido torna isso barato.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "Calor fornecido na caldeira, trabalho na turbina, calor rejeitado no condensador, um pouco de trabalho na bomba.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "O diagrama T–s da água, com a temperatura em kelvins.", facts: () => [["ponto crítico", "647.1 K"]] },
  rcycle: { text: "O ciclo Rankine ideal em T–s. O trecho da bomba é curto demais para se ver; o aquecimento segue a linha de líquido, a ebulição atravessa a campânula, o superaquecimento sobe pela isobárica de 3 MPa e a turbina desce em linha reta.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["Carnot, mesma faixa de T", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "A água agora, uma volta pelo ciclo.", facts: () => [['loop', "bomba → caldeira → turbina → condensador"]] },
  vloop: { text: "R-134a circulando pelos quatro componentes.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "O compressor recebe vapor saturado e entrega vapor superaquecido à pressão do condensador.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "As serpentinas do condensador, geralmente na parte de trás da geladeira, rejeitam calor para a cozinha.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "A válvula de expansão ou o tubo capilar: um estrangulamento, de modo que a entalpia não muda enquanto a pressão e a temperatura caem.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["título depois", f(M.VC_X4, 3)]] },
  vevap: { text: "O evaporador, dentro do espaço frio: o refrigerante ferve, absorvendo calor.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "Calor retirado mais potência do compressor é igual ao calor rejeitado.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["Limite de Carnot", f(VC_CARNOT, 2)]] },
};
