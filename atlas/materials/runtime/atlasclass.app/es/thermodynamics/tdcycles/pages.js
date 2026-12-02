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
    kicker: "Capítulo 7", title: "Ciclos de potencia y de refrigeración", sub: "las máquinas que mueven al mundo",
    body: `
      <p class="lede">Casi toda la electricidad del mundo viene de un fluido de trabajo que recorre un ciclo: agua y vapor en las plantas de carbón, nucleares y solares térmicas; aire y gases de combustión en las turbinas de gas. Los motores de los autos realizan un ciclo en cada cilindro miles de veces por minuto. Los refrigeradores y los aires acondicionados recorren uno en sentido inverso.</p>
      <p>Los capítulos anteriores aportan todas las herramientas: las tablas de propiedades, la primera ley para cada dispositivo y los límites de la segunda ley. Este capítulo las reúne en los <b>ciclos ideales</b> clásicos, cada uno un modelo sin irreversibilidades, de modo que su análisis es sencillo y sus lecciones son claras:</p>
      <ul><li>los ciclos <b>Otto</b> y <b>Diésel</b> de los motores de pistón;</li><li>el ciclo <b>Brayton</b> de las turbinas de gas;</li><li>el ciclo <b>Rankine</b> de las plantas de vapor, dibujado en la figura;</li><li>el ciclo de <b>refrigeración por compresión de vapor</b>.</li></ul>
      <p>Para cada uno, las mismas preguntas: cuánto calor entra, cuánto trabajo sale y qué determina la eficiencia.</p>`,
    cam: { target: [ST.rankine - 6.8, 0, 0], az: 0, el: 5, dist: 30 }, lit: 'plant', look: {}, scene: 'rankine',
    fig: "Una central termoeléctrica de vapor",
  },
  {
    kicker: '7.1', title: "El ciclo Otto", sub: "el motor ideal de encendido por chispa",
    body: `
      <p class="lede">Los motores reales queman combustible en aire y expulsan los productos; las <b>suposiciones de aire estándar</b> lo sustituyen por una masa fija de aire, un gas ideal, que recorre un ciclo cerrado de procesos internamente reversibles, con la combustión modelada como calor de entrada y el escape como calor de salida. Aquí los calores específicos son constantes, a temperatura ambiente (<i>c</i><sub>v</sub> = ${A.cv}, <i>k</i> = ${A.k}).</p>
      <p>En un motor de gasolina la chispa salta tan rápido que el calor entra casi a volumen constante. El <b>ciclo Otto</b>:</p>
      <ol><li><b>1→2</b> compresión isentrópica;</li><li><b>2→3</b> calor de entrada a volumen constante;</li><li><b>3→4</b> expansión isentrópica, el tiempo de potencia;</li><li><b>4→1</b> calor de salida a volumen constante.</li></ol>
      <p>Su eficiencia depende solo de la <b>relación de compresión</b> <i>r</i> = <i>v</i><sub>1</sub>/<i>v</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Otto} = 1 - \frac{1}{r^{\,k-1}}`)}</div>
      <p><b>Ejemplo.</b> <i>r</i> = ${M.OT.r}, aire a ${M.OT.P1} kPa y ${M.OT.T1} K al inicio de la compresión, se agregan ${M.OT.qin} kJ/kg.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.OT.T1}(${M.OT.r})^{0.4} = ${f(O[1].T, 1)}\ \text{K} \\ T_3 &= T_2 + \frac{${M.OT.qin}}{${A.cv}} = ${f(O[2].T, 0)}\ \text{K} \\ T_4 &= T_3 / ${M.OT.r}^{0.4} = ${f(O[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.OT_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.OT_QOUT, 1)}}{${M.OT.qin}} = ${f(100 * M.OT_ETA, 1)}\%\end{aligned}`)}</div>
      <p>como predice 1 − 1/${M.OT.r}<sup>0.4</sup>. La presión máxima es ${f(O[2].P / 1000, 2)} MPa. La <b>presión media efectiva</b>, la presión constante que daría el mismo trabajo en una carrera, es <i>w</i>/(<i>v</i><sub>1</sub> − <i>v</i><sub>2</sub>) = ${f(OT_MEP, 0)} kPa.</p>
      <p>Una <i>r</i> mayor significa mayor eficiencia, pero entonces la mezcla de combustible y aire se enciende sola antes de la chispa (<b>detonación</b>), lo que limita los motores de gasolina a cerca de 8 a 12.</p>`,
    cam: { target: [ST.otto - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'otLoop', look: {}, scene: 'otto',
    fig: "El ciclo Otto",
  },
  {
    kicker: '7.2', title: "El ciclo Diésel", sub: "encendido por compresión",
    body: `
      <p class="lede">Un motor diésel comprime solo aire, tan caliente que el combustible rociado en lo alto de la carrera se enciende por sí mismo. El combustible arde mientras el pistón empieza a bajar, así que en el <b>ciclo Diésel</b> ideal el calor entra a <b>presión constante</b>; los otros tres tramos son como en el ciclo Otto.</p>
      <p>Con la <b>relación de corte</b> <i>r</i><sub>c</sub> = <i>v</i><sub>3</sub>/<i>v</i><sub>2</sub>, cuánto se mueve el pistón mientras arde el combustible:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Diesel} = 1 - \frac{r_c^{\,k} - 1}{k\,(r_c - 1)\,r^{\,k-1}}`)}</div>
      <p>El último factor siempre es mayor que 1, así que con la misma <i>r</i> un ciclo Diésel es menos eficiente que un ciclo Otto. Pero como no hay que temer la detonación, los diésel operan con <i>r</i> = 12 a 24 y terminan siendo más eficientes.</p>
      <p><b>Ejemplo.</b> <i>r</i> = ${M.DI.r}, <i>r</i><sub>c</sub> = ${M.DI.rc}, comenzando a ${M.DI.P1} kPa y ${M.DI.T1} K.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.DI.T1}(${M.DI.r})^{0.4} = ${f(D[1].T, 1)}\ \text{K} \\ T_3 &= r_c T_2 = ${f(D[2].T, 1)}\ \text{K} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.DI_QIN, 1)}\ \text{kJ/kg} \\ T_4 &= T_3 (r_c/r)^{0.4} = ${f(D[3].T, 1)}\ \text{K} \\ q_\text{out} &= c_v(T_4 - T_1) = ${f(M.DI_QOUT, 1)}\ \text{kJ/kg} \\ \eta &= 1 - \frac{${f(M.DI_QOUT, 1)}}{${f(M.DI_QIN, 1)}} = ${f(100 * M.DI_ETA, 1)}\%\end{aligned}`)}</div>
      <p>La fórmula da el mismo ${f(100 * M.etaDiesel(M.DI.r, M.DI.rc), 1)}%. La presión en el punto más alto es ${f(D[1].P / 1000, 2)} MPa y se mantiene mientras arde el combustible.</p>`,
    cam: { target: [ST.diesel - 2.25, -0.3, 0], az: 0, el: 5, dist: 38 }, lit: 'diLoop', look: {}, scene: 'diesel',
    fig: "El ciclo Diésel",
  },
  {
    kicker: '7.3', title: "El ciclo Brayton", sub: "turbinas de gas y motores a reacción",
    body: `
      <p class="lede">Una turbina de gas es una máquina de flujo estacionario: un compresor comprime aire, el combustible arde en él en una cámara de combustión y el gas caliente se expande en una turbina que mueve tanto al compresor como, por la misma flecha, a un generador o una hélice. Si modelas el circuito abierto como uno cerrado, obtienes el <b>ciclo Brayton</b> ideal:</p>
      <ol><li><b>1→2</b> compresión isentrópica;</li><li><b>2→3</b> calor de entrada a presión constante;</li><li><b>3→4</b> expansión isentrópica;</li><li><b>4→1</b> calor de salida a presión constante.</li></ol>
      <p>Con la <b>relación de presiones</b> <i>r</i><sub>p</sub> = <i>P</i><sub>2</sub>/<i>P</i><sub>1</sub>:</p>
      <div class="eq">${tex(String.raw`\eta_\text{Brayton} = 1 - \frac{1}{r_p^{\,(k-1)/k}}`)}</div>
      <p><b>Ejemplo.</b> <i>r</i><sub>p</sub> = ${M.BR.rp}, aire que entra a ${M.BR.T1} K, entrada a la turbina a ${M.BR.T3} K. Cada dispositivo es uno de flujo estacionario del capítulo 4, con <i>w</i> = Δ<i>h</i> = <i>c</i><sub>p</sub>Δ<i>T</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}T_2 &= ${M.BR.T1}(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T2, 1)}\ \text{K} \\ T_4 &= ${M.BR.T3}/(${M.BR.rp})^{0.4/1.4} = ${f(M.BR_T4, 1)}\ \text{K} \\ w_C &= c_p(T_2 - T_1) = ${f(M.BR_WC, 1)}\ \text{kJ/kg} \\ w_T &= c_p(T_3 - T_4) = ${f(M.BR_WT, 1)}\ \text{kJ/kg} \\ w_\text{net} &= w_T - w_C = ${f(M.BR_W, 1)}\ \text{kJ/kg} \\ q_\text{in} &= c_p(T_3 - T_2) = ${f(M.BR_QIN, 1)}\ \text{kJ/kg} \\ \eta &= ${f(M.BR_W, 1)}/${f(M.BR_QIN, 1)} = ${f(100 * M.BR_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Con ${M.BR.m} kg/s de aire, la planta entrega ${f(M.BR_POWER, 2)} MW. Observa la <b>relación de trabajo de retroceso</b>, <i>w</i><sub>C</sub>/<i>w</i><sub>T</sub> = ${f(100 * M.BR_BWR, 1)}%: casi la mitad de lo que produce la turbina regresa directo al compresor. La bomba de una planta de vapor toma una fracción de un por ciento. Por eso las turbinas de gas necesitan compresores y turbinas muy eficientes, y por eso no fueron prácticas hasta que existieron.</p>`,
    cam: { target: [ST.brayton - 1.5, 0, 0], az: 0, el: 8, dist: 42 }, lit: 'bwork', look: {}, scene: 'brayton',
    fig: "Una turbina de gas",
  },
  {
    kicker: '7.4', title: "El ciclo Rankine", sub: "la planta de vapor ideal",
    body: `
      <p class="lede">Una planta de vapor bombea agua líquida a alta presión, la hierve y la sobrecalienta, expande el vapor en una turbina y lo condensa de nuevo a líquido. Bombear un líquido casi no requiere trabajo, que es la gran ventaja de un ciclo de vapor. El <b>ciclo Rankine</b> ideal:</p>
      <ol><li><b>1→2</b> bombeo isentrópico;</li><li><b>2→3</b> calor de entrada a presión constante en la caldera;</li><li><b>3→4</b> expansión isentrópica en la turbina;</li><li><b>4→1</b> calor de salida a presión constante en el condensador.</li></ol>
      <p><b>Ejemplo.</b> El vapor entra a la turbina a ${M.RK.PH / 1000} MPa y ${M.RK.T3} °C; el condensador está a ${M.RK.PL} kPa. De las tablas: <i>h</i><sub>1</sub> = ${f(M.RK_H1, 2)}, <i>h</i><sub>3</sub> = ${f(M.RK_H3, 1)} kJ/kg, <i>s</i><sub>3</sub> = ${M.RK_S3} kJ/(kg·K).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}w_P &= v_1(P_2 - P_1) \\ &= (0.00101)(${M.RK.PH} - ${M.RK.PL}) \\ &= ${f(M.RK_WP, 2)}\ \text{kJ/kg} \\ x_4 &= \frac{s_3 - s_f}{s_{fg}} \\ &= \frac{${M.RK_S3} - 0.6492}{7.4996} = ${f(M.RK_X4, 4)} \\ h_4 &= 191.81 + (${f(M.RK_X4, 4)})(2392.1) \\ &= ${f(M.RK_H4, 1)}\ \text{kJ/kg} \\ q_\text{in} &= h_3 - h_2 = ${f(M.RK_QIN, 1)}\ \text{kJ/kg} \\ w_T &= h_3 - h_4 = ${f(M.RK_WT, 1)}\ \text{kJ/kg} \\ \eta &= \frac{w_T - w_P}{q_\text{in}} = \frac{${f(M.RK_W, 1)}}{${f(M.RK_QIN, 1)}} = ${f(100 * M.RK_ETA, 1)}\%\end{aligned}`)}</div>
      <p>Con ${M.RK.m} kg/s eso son ${f(M.RK_POWER, 1)} MW. Un motor de Carnot entre las mismas temperaturas máxima y mínima alcanzaría ${f(100 * RK_CARNOT, 1)}%: la mayor parte del calor entra cuando el agua está muy por debajo de ${M.RK.T3} °C.</p>
      <p>Las plantas reales aumentan la eficiencia al <b>bajar la presión del condensador</b>, <b>subir la presión de la caldera y la temperatura de sobrecalentamiento</b>, <b>recalentar</b> el vapor a mitad de la turbina y mediante la <b>regeneración</b>: precalentar el agua de alimentación con vapor extraído de la turbina. La calidad a la salida también importa: por debajo de cerca de 90%, las gotas de agua erosionan los últimos álabes de la turbina.</p>`,
    cam: { target: [ST.rankine - 3.6, -0.2, 0], az: 0, el: 5, dist: 47 }, lit: 'rcycle', look: {}, scene: 'rankine',
    fig: "El ciclo Rankine",
  },
  {
    kicker: '7.5', title: "Refrigeración por compresión de vapor", sub: "el ciclo de todo refrigerador",
    body: `
      <p class="lede">Invierte un ciclo de potencia de vapor y cambia la turbina por una válvula barata, y tendrás el <b>ciclo ideal de refrigeración por compresión de vapor</b>, el que hay en casi todos los refrigeradores, aires acondicionados y bombas de calor:</p>
      <ol><li><b>1→2</b> el vapor saturado se comprime isentrópicamente y sale sobrecalentado;</li><li><b>2→3</b> se condensa a presión constante y cede calor al cuarto;</li><li><b>3→4</b> el líquido se <b>estrangula</b> en una válvula de expansión, <i>h</i><sub>4</sub> = <i>h</i><sub>3</sub>, y baja a una mezcla fría de líquido y vapor;</li><li><b>4→1</b> se evapora a presión constante y toma calor del espacio frío.</li></ol>
      <p><b>Ejemplo.</b> R-134a entre ${M.VC.PL / 1000} y ${M.VC.PH / 1000} MPa con ${M.VC.m} kg/s. De las tablas del R-134a: <i>h</i><sub>1</sub> = <i>h</i><sub>g</sub> a ${M.VC.PL / 1000} MPa = ${M.VC_H1} kJ/kg; a ${M.VC.PH / 1000} MPa con <i>s</i><sub>2</sub> = <i>s</i><sub>1</sub>, <i>h</i><sub>2</sub> = ${M.VC_H2} kJ/kg; <i>h</i><sub>3</sub> = <i>h</i><sub>f</sub> a ${M.VC.PH / 1000} MPa = ${M.VC_H3} kJ/kg = <i>h</i><sub>4</sub>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\dot Q_L &= \dot m (h_1 - h_4) \\ &= ${M.VC.m}(${f(M.VC_H1 - M.VC_H4, 2)}) = ${f(M.VC_QL, 2)}\ \text{kW} \\ \dot W_\text{in} &= \dot m (h_2 - h_1) \\ &= ${M.VC.m}(${f(M.VC_H2 - M.VC_H1, 2)}) = ${f(M.VC_W, 2)}\ \text{kW} \\ \dot Q_H &= \dot m (h_2 - h_3) = ${f(M.VC_QH, 2)}\ \text{kW} \\ \text{COP}_R &= \frac{${f(M.VC_QL, 2)}}{${f(M.VC_W, 2)}} = ${f(M.VC_COP, 2)}\end{aligned}`)}</div>
      <p>Un refrigerador reversible entre las temperaturas del propio refrigerante, ${f(M.VC_T1, 1)} °C y ${f(M.VC_T3, 1)} °C, alcanzaría ${f(VC_CARNOT, 2)}. El estrangulamiento y el vapor sobrecalentado que sale del compresor son donde el ciclo ideal pierde frente al de Carnot; el estrangulamiento se queda porque una turbina para recuperar ese poco trabajo costaría mucho más de lo que ahorra.</p>
      <p>Las entalpías aquí usan la referencia del IIR (<i>h</i> = 200 kJ/kg para líquido saturado a 0 °C). Las tablas con otra referencia desplazan cada <i>h</i> por la misma constante, así que todas las diferencias de arriba no cambian.</p>`,
    cam: { target: [ST.vcr - 3.1, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'vbars', look: {}, scene: 'vcr',
    fig: "El ciclo de un refrigerador",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const pvPlates = (key, S, legs, run, extra) => ({
  [`${key}Gas`]: { text: "Un kilogramo de aire que sustituye a la mezcla de combustible y aire y a los gases de escape: el modelo de aire estándar.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`], ['v', `${f(st.v, 3)} m³/kg`]]; } },
  [`${key}Piston`]: { text: "El pistón se mueve entre el punto muerto inferior (mayor volumen) y el punto muerto superior (menor volumen).", facts: () => [["v₁ / v₂", f(S[0].v / S[1].v, 0)]] },
  [`${key}Heat`]: { text: "Calor de entrada, en lugar de la combustión; calor de salida, en lugar del escape.", facts: s => [['now', ['compressing', "calor suministrado", 'expanding', "calor de salida"][M.cycleAt(legs, s.c, run).i]]] },
  [`${key}Work`]: { text: "El área encerrada por el lazo en el diagrama P–v es el trabajo neto por ciclo.", facts: () => extra.work },
  [`${key}Now`]: { text: "El estado actual, en sentido horario.", facts: s => { const st = M.cycleAt(legs, s.c, run); return [['T', `${st.T.toFixed(0)} K`], ['P', `${st.P.toFixed(0)} kPa`]]; } },
  [`${key}Loop`]: { text: extra.loop, facts: () => S.map((st, i) => [`state ${i + 1}`, `${st.T.toFixed(0)} K, ${st.P.toFixed(0)} kPa`]) },
});

export const PLATES = {
  ...pvPlates('ot', O, M.OT_LEGS, M.OT.run, { loop: "El ciclo Otto: compresión, calor de entrada a volumen constante, expansión, calor de salida a volumen constante.", work: [['w_net', `${f(M.OT_W, 1)} kJ/kg`], ['η', `${f(100 * M.OT_ETA, 1)}%`]] }),
  ...pvPlates('di', D, M.DI_LEGS, M.DI.run, { loop: "El ciclo Diésel: como el ciclo Otto, pero el calor entra a presión constante.", work: [['w_net', `${f(M.DI_W, 1)} kJ/kg`], ['η', `${f(100 * M.DI_ETA, 1)}%`]] }),
  compressor: { text: "Un compresor axial que decuplica la presión. Idealmente isentrópico.", facts: () => [['T₂', `${f(M.BR_T2, 1)} K`], ['w_C', `${f(M.BR_WC, 1)} kJ/kg`]] },
  combustor: { text: "El combustible arde en el aire comprimido a presión casi constante.", facts: () => [['q_in', `${f(M.BR_QIN, 1)} kJ/kg`], ['T₃', `${M.BR.T3} K`]] },
  turbine: { text: "El gas caliente se expande en la turbina hasta la presión atmosférica.", facts: () => [['T₄', `${f(M.BR_T4, 1)} K`], ['w_T', `${f(M.BR_WT, 1)} kJ/kg`]] },
  shaft: { text: "Una sola flecha: la turbina mueve al compresor y lo que sobra mueve al generador.", facts: () => [["relación de trabajo de retroceso", `${f(100 * M.BR_BWR, 1)}%`], ["potencia neta", `${f(M.BR_POWER, 2)} MW`]] },
  airflow: { text: "Aire que se admite, se comprime, se calienta y se expulsa. El ciclo ideal cierra el lazo con un rechazo de calor a presión constante.", facts: () => [['ṁ', `${M.BR.m} kg/s`]] },
  bwork: { text: "Trabajo de la turbina, trabajo del compresor (que se toma de la turbina) y el trabajo neto que queda.", facts: () => [['w_T', `${f(M.BR_WT, 1)}`], ['w_C', `${f(M.BR_WC, 1)}`], ['w_net', `${f(M.BR_W, 1)} kJ/kg`]] },
  plant: { text: "Una planta de vapor como un lazo: la misma agua da vueltas y vueltas.", facts: () => [['ṁ', `${M.RK.m} kg/s`], ["potencia neta", `${f(M.RK_POWER, 1)} MW`]] },
  boiler: { text: "La caldera calienta el líquido comprimido, lo hierve y sobrecalienta el vapor, todo a 3 MPa.", facts: () => [['q_in', `${f(M.RK_QIN, 1)} kJ/kg`], ["hierve a", `${M.RK_TB} °C`]] },
  rturbine: { text: "La turbina expande el vapor hasta la presión del condensador, idealmente a entropía constante.", facts: () => [['w_T', `${f(M.RK_WT, 1)} kJ/kg`], ["calidad a la salida", f(M.RK_X4, 4)]] },
  condenser: { text: "El condensador convierte el escape húmedo de nuevo en líquido y cede calor al agua de enfriamiento.", facts: () => [['q_out', `${f(M.RK_QOUT, 1)} kJ/kg`], ['T', `${f(M.RK_T1, 2)} °C`]] },
  pump: { text: "La bomba eleva el líquido hasta la presión de la caldera. El poco volumen de un líquido lo hace barato.", facts: () => [['w_P', `${f(M.RK_WP, 2)} kJ/kg`]] },
  rflows: { text: "Calor de entrada en la caldera, trabajo de salida en la turbina, calor de salida en el condensador, un poco de trabajo de entrada en la bomba.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`]] },
  rdome: { text: "El diagrama T–s del agua, con la temperatura en kelvin.", facts: () => [["punto crítico", "647.1 K"]] },
  rcycle: { text: "El ciclo Rankine ideal en T–s. El tramo de la bomba es demasiado corto para verse; el calentamiento sigue la línea del líquido, la ebullición cruza la campana, el sobrecalentamiento sube por la isobara de 3 MPa y la turbina baja en vertical.", facts: () => [['η', `${f(100 * M.RK_ETA, 1)}%`], ["Carnot, mismo intervalo de T", `${f(100 * RK_CARNOT, 1)}%`]] },
  rnow: { text: "El agua ahora, una vuelta completa al ciclo.", facts: () => [['loop', "bomba → caldera → turbina → condensador"]] },
  vloop: { text: "R-134a circulando por los cuatro componentes.", facts: () => [['ṁ', `${M.VC.m} kg/s`]] },
  vcomp: { text: "El compresor toma vapor saturado y entrega vapor sobrecalentado a la presión del condensador.", facts: () => [["h₁ → h₂", `${M.VC_H1} → ${M.VC_H2} kJ/kg`], ['Ẇ', `${f(M.VC_W, 2)} kW`]] },
  vcond: { text: "Las espirales del condensador, por lo general en la parte trasera del refrigerador, ceden calor a la cocina.", facts: () => [['Q̇_H', `${f(M.VC_QH, 2)} kW`]] },
  valve: { text: "La válvula de expansión o el tubo capilar: un estrangulamiento, así que la entalpía no cambia mientras bajan la presión y la temperatura.", facts: () => [['h', `${M.VC_H3} kJ/kg`], ["calidad después", f(M.VC_X4, 3)]] },
  vevap: { text: "El evaporador, dentro del espacio frío: el refrigerante hierve y absorbe calor.", facts: () => [['Q̇_L', `${f(M.VC_QL, 2)} kW`], ['T', `${f(M.VC_T1, 2)} °C`]] },
  vbars: { text: "El calor extraído más la potencia del compresor es igual al calor rechazado.", facts: () => [['COP_R', f(M.VC_COP, 2)], ["Límite de Carnot", f(VC_CARNOT, 2)]] },
};
