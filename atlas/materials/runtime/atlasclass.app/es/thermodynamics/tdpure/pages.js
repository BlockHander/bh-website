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
    kicker: "Capítulo 2", title: "Sustancias puras", sub: "el agua, el vapor y las tablas de propiedades",
    body: `
      <p class="lede">Gran parte de la electricidad del mundo viene de hervir agua: el vapor mueve las turbinas de las plantas de carbón, de gas, nucleares y solares térmicas por igual. Para diseñar cualquiera de ellas necesitas conocer las propiedades del agua en cada estado por el que pasa: líquido, en ebullición y vapor.</p>
      <p>Una <b>sustancia pura</b> tiene la misma composición química en todas partes: agua, nitrógeno, helio, dióxido de carbono. Una mezcla de agua líquida y vapor sigue siendo una sustancia pura, y también lo es el aire, mientras siga siendo un gas y su composición no cambie.</p>
      <p>En el cilindro, el agua a ${M.HEAT.T1} °C se calienta bajo un pistón que la mantiene a 1 atm. Se calienta, empieza a hervir a ${f(A.T, 2)} °C, pasa por completo a vapor y luego sigue calentándose como vapor sobrecalentado hasta ${M.HEAT.T5} °C. En el diagrama, su estado sube por el borde izquierdo de la campana, la cruza a una sola temperatura y sale por la derecha.</p>
      <p>Este capítulo trata de leer ese diagrama y las tablas que lo respaldan: las fases, la saturación, la campana de vapor, la calidad y cuándo un gas puede tratarse como ideal.</p>`,
    cam: { target: [ST.heat - 1.6, -0.2, 0], az: 4, el: 6, dist: 44 }, lit: 'state', look: {}, scene: 'heat',
    fig: "Agua calentada a 1 atm",
  },
  {
    kicker: '2.1', title: "Cambio de fase a presión constante", sub: "cinco estados del agua a 1 atm",
    body: `
      <p class="lede">Sigue el agua del cilindro por cinco estados, todos a 101.325 kPa:</p>
      <ol><li><b>Líquido comprimido (subenfriado)</b>, ${M.HEAT.T1} °C. No está a punto de hervir. Al calentarlo sube su temperatura y su volumen casi no cambia: <i>v</i> = ${f(M.V20, 6)} m³/kg.</li>
      <li><b>Líquido saturado</b>, ${f(A.T, 2)} °C. A punto de hervir: cualquier calor adicional empieza a vaporizarlo.</li>
      <li><b>Mezcla saturada de líquido y vapor.</b> En ebullición. La temperatura se mantiene en ${f(A.T, 2)} °C mientras el calor se usa para convertir líquido en vapor, y el volumen crece enormemente.</li>
      <li><b>Vapor saturado</b>, ${f(A.T, 2)} °C. La última gota acaba de vaporizarse: <i>v</i> = ${f(A.vg, 4)} m³/kg, ${f(M.EXPAND, 0)} veces el volumen del líquido. Si se le quitara calor, empezaría a condensarse.</li>
      <li><b>Vapor sobrecalentado</b>, ${M.HEAT.T5} °C. No está a punto de condensarse; su temperatura vuelve a subir al calentarlo (<i>v</i> = ${f(M.HOT.v, 4)} m³/kg).</li></ol>
      <p>Hervir 1 kg a 1 atm requiere ${f(M.HFG_ATM, 1)} kJ, la <b>entalpía de vaporización</b> <i>h</i><sub>fg</sub> (calor latente), casi siete veces los ${f(M.WARM, 1)} kJ que costó calentarlo de ${M.HEAT.T1} °C hasta la ebullición (<i>h</i><sub>f</sub> sube de ${M.HF20} a ${A.hf} kJ/kg). Si se enfría, el mismo camino se recorre al revés: el vapor se condensa a ${f(A.T, 2)} °C y devuelve esa energía.</p>
      <p>El diagrama grafica <i>v</i> en escala logarítmica. En una escala lineal toda la región del líquido sería una línea finísima pegada al eje izquierdo.</p>`,
    cam: { target: [ST.heat + 1.0, -0.4, 0], az: 0, el: 4, dist: 29 }, lit: 'isobar', look: {}, scene: 'heat',
    fig: "Cinco estados a lo largo de una isobara",
  },
  {
    kicker: '2.2', title: "Temperatura y presión de saturación", sub: "dónde hierve el agua",
    body: `
      <p class="lede">A una presión dada, una sustancia pura hierve a una sola temperatura, su <b>temperatura de saturación</b> <i>T</i><sub>sat</sub>. A una temperatura dada hierve a una sola presión, su <b>presión de saturación</b> <i>P</i><sub>sat</sub>. Las dos están ligadas por la curva de saturación.</p>
      <p>Si bajas la presión, el agua hierve más fría; si la subes, hierve más caliente:</p>
      <table class="data"><tr><th>lugar</th><th><i>P</i> (kPa)</th><th><i>T</i><sub>sat</sub> (°C)</th></tr>
      ${M.PLACES.map(p => `<tr><td>${p.name}</td><td>${f(p.P, 1)}</td><td>${f(p.T, 2)}</td></tr>`).join('')}</table>
      <p>(Las presiones en las montañas son las de la atmósfera estándar a 1609 m y 8849 m; el clima las mueve unos cuantos kPa.) La pasta tarda más en cocerse en Denver porque su agua no puede pasar de unos ${f(M.PLACES[1].T, 0)} °C. Una olla de presión hace lo contrario, con unos 100 kPa por encima de la atmósfera, así que su agua llega a ${f(M.PLACES[3].T, 0)} °C.</p>
      <p>Los ingenieros usan la misma física a propósito. El condensador de una planta de vapor opera a unos cuantos kPa, así que el vapor se condensa ahí a entre 40 y 50 °C y puede descargar su calor en un río o una torre de enfriamiento. El evaporador de un refrigerador mantiene su refrigerante a baja presión para que hierva por debajo del punto de congelación (capítulo 7).</p>`,
    cam: { target: [ST.psat - 0.2, -0.3, 0], az: 0, el: 4, dist: 25 }, lit: 'boilNow', look: {}, scene: 'psat',
    fig: "La curva de saturación",
  },
  {
    kicker: '2.3', title: "El diagrama T–v y la campana de vapor", sub: "todos los estados del agua en una sola imagen",
    body: `
      <p class="lede">Repite el calentamiento a presiones más altas y une los estados saturados: los estados de líquido saturado forman el lado izquierdo de una <b>campana</b>, los de vapor saturado el lado derecho.</p>
      <ul><li>A la izquierda de la campana: <b>líquido comprimido</b>. Dentro de ella: la <b>mezcla saturada de líquido y vapor</b>. A la derecha: <b>vapor sobrecalentado</b>.</li>
      <li>Cada <b>isobara</b> cruza la campana en línea plana, a su temperatura de saturación: ${M.ISOBARS.map(b => `${b.name} a ${f(b.Ts, 2)} °C`).join(', ')}.</li>
      <li>Cuanto mayor es la presión, más corto es ese tramo plano. En la cima de la campana se reduce a un punto, el <b>punto crítico</b>: ${M.CRIT.T} °C y ${f(M.CRIT.P / 1000, 3)} MPa para el agua. Por encima de él no hay una ebullición distinta: el líquido pasa a vapor de manera continua, sin tramo plano y sin superficie entre fases.</li></ul>
      <p>La misma campana aparece en el diagrama <i>P</i>–<i>v</i> (con isotermas en lugar de isobaras) y en el diagrama <i>T</i>–<i>s</i> del capítulo 6. Toda sustancia tiene una; los refrigerantes se eligen según dónde queda la suya.</p>
      <p>Por debajo del punto triple (0.01 °C y 0.6117 kPa para el agua), el líquido no puede existir: el hielo pasa directo a vapor, como la escarcha que desaparece en un día frío y seco sin derretirse.</p>`,
    cam: { target: [ST.dome - 0.3, -0.2, 0], az: 0, el: 4, dist: 26 }, lit: 'isobars', look: {}, scene: 'dome',
    fig: "Tres isobaras que cruzan la campana",
  },
  {
    kicker: '2.4', title: "La calidad y las tablas de propiedades", sub: "qué parte de la mezcla es vapor",
    body: `
      <p class="lede">Dentro de la campana, la temperatura y la presión no son independientes (una determina la otra), así que no pueden fijar el estado por sí solas. La propiedad adicional es la <b>calidad</b>, la fracción de la masa que es vapor:</p>
      <div class="eq">${tex(String.raw`x = \frac{m_\text{vapor}}{m_\text{total}}`)}</div>
      <p><i>x</i> = 0 es líquido saturado, <i>x</i> = 1 vapor saturado. Cualquier propiedad específica de la mezcla es un promedio ponderado por masa de los dos valores saturados, que las tablas anotan con el subíndice f (líquido) y g (vapor), y fg para la diferencia:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= v_f + x\,v_{fg} \\ u &= u_f + x\,u_{fg} \\ h &= h_f + x\,h_{fg}\end{aligned}`)}</div>
      <p>Despejando, <i>x</i> = (<i>v</i> − <i>v</i><sub>f</sub>)/<i>v</i><sub>fg</sub>: el estado queda a una fracción <i>x</i> del camino de <i>v</i><sub>f</sub> a <i>v</i><sub>g</sub>, la <b>regla de la palanca</b>.</p>
      <p><b>Ejemplo.</b> Un tanque rígido contiene ${f(M.QUAL.m, 2)} kg de agua a 200 kPa con calidad ${f(M.QUAL.x, 2)}. La tabla da <i>T</i><sub>sat</sub> = ${Q.T} °C, <i>v</i><sub>f</sub> = ${Q.vf}, <i>v</i><sub>g</sub> = ${Q.vg} m³/kg, <i>h</i><sub>f</sub> = ${Q.hf} y <i>h</i><sub>fg</sub> = ${Q.hfg} kJ/kg:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}v &= ${Q.vf} + ${M.QUAL.x}(${f(Q.vg - Q.vf, 5)}) \\ &= ${f(M.EX_v, 4)}\ \text{m}^3\text{/kg} \\ V &= mv = ${f(M.EX_V, 3)}\ \text{m}^3 \\ h &= ${Q.hf} + ${M.QUAL.x}(${Q.hfg}) \\ &= ${f(M.EX_h, 1)}\ \text{kJ/kg}\end{aligned}`)}</div>
      <p>Al revés: ${f(M.INV.m, 2)} kg en un tanque de ${f(M.INV.V, 3)} m³ a 200 kPa tienen <i>v</i> = ${f(M.INV_v, 4)} m³/kg, entre <i>v</i><sub>f</sub> y <i>v</i><sub>g</sub>, así que es una mezcla con <i>x</i> = (${f(M.INV_v, 4)} − ${Q.vf})/${f(Q.vg - Q.vf, 5)} = ${f(M.INV_x, 3)}.</p>
      <p>Fuera de la campana, <i>T</i> y <i>P</i> juntas fijan el estado, y la tabla de <b>vapor sobrecalentado</b> da <i>v</i>, <i>u</i>, <i>h</i>, <i>s</i> para cada par. Cuando un valor cae entre dos entradas, se interpola linealmente. El líquido comprimido rara vez se tabula con detalle: usa el valor del líquido saturado a la misma temperatura (<i>v</i> ≈ <i>v</i><sub>f@T</sub>, <i>u</i> ≈ <i>u</i><sub>f@T</sub>).</p>`,
    cam: { target: [ST.quality + 0.1, -0.4, 0], az: 0, el: 6, dist: 38 }, lit: 'lever', look: {}, scene: 'quality',
    fig: "Una mezcla y su palanca",
  },
  {
    kicker: '2.5', title: "El gas ideal y la compresibilidad", sub: "cuándo basta con Pv = RT",
    body: `
      <p class="lede">Lejos de la campana, a baja densidad, un gas obedece la <b>ecuación de estado del gas ideal</b>:</p>
      <div class="eq">${tex(String.raw`Pv = RT \qquad PV = mRT \\ R = \frac{R_u}{M}`)}</div>
      <p><i>R</i><sub>u</sub> = 8.314 kJ/(kmol·K) es la constante universal de los gases y <i>M</i> la masa molar, así que cada gas tiene su propia <i>R</i>: ${M.TIRE.R} kJ/(kg·K) para el aire, ${f(M.R_WATER, 4)} para el vapor de agua. <i>P</i> y <i>T</i> son absolutas.</p>
      <p><b>Ejemplo.</b> La llanta de un auto contiene ${f(M.TIRE.V, 3)} m³ de aire a ${M.TIRE.P} kPa absolutos y ${M.TIRE.T} °C: <i>m</i> = <i>PV</i>/(<i>RT</i>) = (${M.TIRE.P})(${M.TIRE.V})/((${M.TIRE.R})(${f(M.TIRE.T + 273.15, 2)})) = ${f(M.TIRE_M, 4)} kg.</p>
      <p>Qué tanto se aparta un gas real se mide con el <b>factor de compresibilidad</b>:</p>
      <div class="eq">${tex(String.raw`Z = \frac{Pv}{RT}`)}</div>
      <p><i>Z</i> = 1 para un gas ideal. El aire en condiciones ambiente tiene <i>Z</i> a una fracción de por ciento de 1, muy por encima de su temperatura crítica y muy por debajo de su presión crítica. El vapor de una planta de energía es otro asunto.</p>
      <p><b>Ejemplo.</b> Vapor a ${f(M.ZEX.P / 1000, 0)} MPa y ${M.ZEX.T} °C. La ecuación del gas ideal da <i>v</i> = <i>RT</i>/<i>P</i> = (${f(M.R_WATER, 4)})(${f(M.ZEX.T + 273.15, 2)})/${M.ZEX.P} = ${f(M.ZEX_IDEAL, 5)} m³/kg. La tabla de vapor sobrecalentado da ${f(M.ZEX_TABLE, 5)} m³/kg, así que el valor del gas ideal es ${f(100 * M.ZEX_ERR, 1)}% demasiado alto y <i>Z</i> = ${f(M.ZEX_Z, 3)}.</p>
      <p>La regla: trata un gas como ideal cuando su presión es pequeña comparada con su presión crítica o su temperatura está bien por encima de su temperatura crítica (más de aproximadamente el doble). Usa las tablas para el vapor y los refrigerantes cerca de sus campanas.</p>`,
    cam: { target: [ST.z - 0.2, -0.3, 0], az: 0, el: 4, dist: 24 }, lit: 'zcurve', look: {}, scene: 'z',
    fig: "¿Qué tan ideal es el vapor?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const st = s => M.heatState(M.heatU(s.c));
export const PLATES = {
  water: { text: "Un kilogramo de agua, con su presión fija a 1 atm. El calor cambia su temperatura o su fase, nunca ambas a la vez.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase], ['v', `${q.v < 0.01 ? q.v.toFixed(6) : q.v.toFixed(4)} m³/kg`], ...(q.x === null ? [] : [["calidad x", q.x.toFixed(2)]])]; } },
  piston: { text: "El peso mantiene la presión sobre el agua en 101.325 kPa todo el tiempo. El pistón sube al expandirse el agua; se dibuja en escala logarítmica, porque el vapor ocupa unas 1600 veces el volumen del líquido.", facts: () => [['P', "101.325 kPa"]] },
  burner: { text: "Calor que entra al agua mientras se calienta, hierve y se sobrecalienta; sale mientras se enfría y se condensa al regresar.", facts: s => [['now', M.heating(s.c) ? 'heating' : 'cooling']] },
  dome: { text: "La línea de líquido saturado (izquierda) y la de vapor saturado (derecha) se juntan en el punto crítico. Entre ellas coexisten líquido y vapor.", facts: () => [["punto crítico", `${M.CRIT.T} °C, ${f(M.CRIT.P / 1000, 3)} MPa`]] },
  isobar: { text: "Cada estado por el que pasa el agua a 1 atm: casi vertical en el líquido, plano a través de la campana, ascendente en la región sobrecalentada.", facts: () => [['T_sat', `${f(A.T, 2)} °C`], ['v_f', `${A.vf} m³/kg`], ['v_g', `${A.vg} m³/kg`]] },
  state: { text: "El estado actual del agua. Dentro de la campana su temperatura queda fijada por la presión, y su calidad indica qué tanto la ha cruzado.", facts: s => { const q = st(s); return [['T', `${f(q.T, 2)} °C`], ['phase', q.phase]]; } },
  psat: { text: "Presión de saturación contra temperatura. Sobre la curva coexisten líquido y vapor; por encima de ella el agua es líquida, por debajo es vapor.", facts: () => [["a 100 °C", `${f(M.psat(100), 1)} kPa`], ["a 120 °C", `${f(M.psat(120), 1)} kPa`]] },
  places: { text: "El punto de ebullición del agua en cuatro lugares. La presión del aire baja con la altitud, y el punto de ebullición también.", facts: () => M.PLACES.map(p => [p.name, `${f(p.P, 1)} kPa → ${f(p.T, 2)} °C`]) },
  boilNow: { text: "Una presión y la temperatura a la que hierve el agua bajo ella, leídas de la curva de saturación.", facts: s => [['P', `${f(M.psatNow(s.c), 1)} kPa`], ['T_sat', `${f(M.tsat(M.psatNow(s.c)), 1)} °C`]] },
  dome2: { text: "La campana de vapor en un diagrama T–v, con v en escala logarítmica. Su cima es el punto crítico.", facts: () => [['T_cr', `${M.CRIT.T} °C`], ['P_cr', `${f(M.CRIT.P / 1000, 3)} MPa`], ['v_cr', `${M.CRIT.v} m³/kg`]] },
  isobars: { text: "Líneas de presión constante. Cada una cruza la campana en línea plana a su propia temperatura de saturación; el tramo plano se acorta al subir la presión.", facts: () => M.ISOBARS.map(b => [b.name, `T_sat ${f(b.Ts, 2)} °C`]) },
  tour: { text: "Un estado que avanza por una isobara desde líquido frío, a través de la campana, hasta vapor sobrecalentado.", facts: s => { const i = M.domeIsobar(s.c), [v, T] = M.isobarAt(i, M.domeU(s.c)); return [['isobar', M.ISOBARS[i].name], ['T', `${f(T, 1)} °C`], ['v', `${v < 0.01 ? v.toFixed(5) : v.toFixed(4)} m³/kg`]]; } },
  tank: { text: "Líquido y vapor saturados en un tanque rígido a 200 kPa. Aun cuando la mayor parte de la masa es líquida, el líquido ocupa solo una pequeña fracción del volumen.", facts: s => { const x = M.qualX(s.c); return [['T', `${Q.T} °C`], ['x', x.toFixed(2)], ["parte del volumen que es líquido", `${f(100 * (1 - x) * Q.vf / M.mix(x, Q.vf, Q.vg - Q.vf), 2)}%`]]; } },
  masses: { text: "La masa de la mezcla, dividida en líquido y vapor. La calidad es la parte del vapor.", facts: s => [["m_f / m", f(1 - M.qualX(s.c), 2)], ["m_g / m", f(M.qualX(s.c), 2)]] },
  lever: { text: "v de la mezcla está sobre la línea de v_f a v_g, a una fracción x del camino. La misma regla vale para u, h y s.", facts: s => { const x = M.qualX(s.c); return [['x', x.toFixed(2)], ['v', `${M.mix(x, Q.vf, Q.vg - Q.vf).toFixed(4)} m³/kg`], ['h', `${f(M.mix(x, Q.hf, Q.hfg), 1)} kJ/kg`]]; } },
  zcurve: { text: "El factor de compresibilidad del vapor a 400 °C. Cercano a 1 a baja presión, y cae muy por debajo de ese valor al acercarse la presión a la presión crítica.", facts: () => M.Z400.map(([P, Z]) => [`${P} MPa`, `Z = ${Z.toFixed(3)}`]) },
  ideal: { text: "Un gas ideal tiene Z = 1 a cualquier presión: sus moléculas no ocupan espacio y no se atraen entre sí.", facts: () => [['Z', '1']] },
  zNow: { text: "Z a la presión mostrada: menor que 1, el vapor es más denso de lo que sería un gas ideal, porque sus moléculas se atraen entre sí.", facts: s => [['P', `${f(M.zP(s.c), 1)} MPa`], ['Z', M.zAt(M.zP(s.c)).toFixed(3)]] },
};
