// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Ecuaciones autónomas y modelos", sub: "dónde se estabiliza una cantidad",
    body: `
      <p class="lede">Cuando la tasa depende solo de la cantidad, ${t(String.raw`y' = f(y)`)}, la ecuación es <b>autónoma</b>. Su comportamiento a largo plazo se puede leer sin resolverla.</p>
      <div class="eq">${tex(String.raw`y' = -${M.KA}\,y\,(y - 2)(y - 6)`)}</div>
      <p>Donde <i>f</i>(<i>y</i>) = 0 (en <i>y</i> = 0, 2 y 6) la tasa es cero, y una solución que empieza ahí se queda ahí. Entre esos puntos, el signo de <i>f</i> dice si <i>y</i> sube o baja. La columna de flechas a la izquierda, la <b>recta de fase</b>, lo contiene todo: si empiezas debajo de 2 terminas en 0; si empiezas arriba de 2 terminas en 6.</p>
      <p>El capítulo construye modelos a partir de tasas (2.1), lee rectas de fase (2.2) y estabilidad (2.3), observa cómo desaparece un equilibrio al cambiar un parámetro (2.4) y resuelve un modelo no lineal de forma exacta (2.5).</p>`,
    cam: cam('cover', 24, { az: 18, el: 9, dx: -0.6 }), lit: 'coverSols', look: {}, scene: 'cover',
    fig: "Soluciones y su recta de fase",
  },
  {
    kicker: '2.1', title: "Construir un modelo", sub: "tasa de entrada menos tasa de salida",
    body: `
      <p class="lede">Muchos modelos salen de un solo balance: la tasa a la que cambia una cantidad es igual a la tasa a la que entra menos la tasa a la que sale.</p>
      <p>Un tanque contiene ${M.VOL} L de agua. Entra salmuera con ${M.CIN} kg de sal por litro a ${M.FLOW} L/min, y la mezcla agitada sale a ${M.FLOW} L/min. Con <i>Q</i>(<i>t</i>) kg de sal en el tanque:</p>
      <ul>
        <li>entra: ${M.FLOW} L/min × ${M.CIN} kg/L = ${M.RATE_IN} kg/min;</li>
        <li>sale: ${M.FLOW} L/min × <i>Q</i>/${M.VOL} kg/L = <i>Q</i>/${M.TAU} kg/min.</li>
      </ul>
      <div class="eq">${tex(String.raw`\frac{dQ}{dt} = ${M.RATE_IN} - \frac{Q}{${M.TAU}}, \qquad Q(0) = 0`)}</div>
      <p>La ecuación es lineal y separable, y su solución es ${t(String.raw`Q = ${M.QMAX}\left(1 - e^{-t/${M.TAU}}\right)`)}. Después de ${M.T_CHECK} min el tanque contiene ${f(M.Q_CHECK)} kg; llega a la mitad de su límite de ${M.QMAX} kg en ${t(String.raw`t = ${M.TAU}\ln 2`)} ≈ ${f(M.T_HALF)} min.</p>
      <p>El límite no necesita resolverse: la sal deja de acumularse cuando lo que entra es igual a lo que sale, ${t(String.raw`Q/${M.TAU} = ${M.RATE_IN}`)}. Esa es la concentración que entra, ${M.CIN} kg/L, por ${M.VOL} L.</p>`,
    cam: cam('tank', 29, { az: -6, dx: -2.6 }), lit: 'now', look: {}, scene: 'tank',
    fig: "Q′ = 1 − Q/20",
  },
  {
    kicker: '2.2', title: "Equilibrios y la recta de fase", sub: "el signo de f dice hacia dónde",
    body: `
      <p class="lede">Para ${t(String.raw`y' = f(y)`)}, grafica <i>f</i> contra <i>y</i>. Sus ceros son las <b>soluciones de equilibrio</b>, las constantes <i>y</i>* con <i>f</i>(<i>y</i>*) = 0.</p>
      <p>Arriba del eje <i>f</i> &gt; 0, así que <i>y</i> aumenta: la flecha sobre el eje apunta a la derecha. Debajo, <i>y</i> disminuye: la flecha apunta a la izquierda. El eje, con sus flechas y equilibrios, es la recta de fase.</p>
      <table class="data">
        <tr><th><i>y</i></th><td>&lt; 0</td><td>0 a 2</td><td>2 a 6</td><td>&gt; 6</td></tr>
        <tr><th>signo de <i>f</i></th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? '+' : '−'}</td>`).join('')}</tr>
        <tr><th><i>y</i> se mueve</th>${[-0.5, 1, 4, 7].map(y => `<td>${M.f(y) > 0 ? 'up' : 'down'}</td>`).join('')}</tr>
      </table>
      <p>Una solución se mueve a lo largo de la recta hasta acercarse a un equilibrio, y nunca llega a uno ni lo cruza: la unicidad lo prohíbe, ya que el equilibrio es en sí una solución. El punto rojo es la solución que empieza en 2.05, subiendo hacia 6. Se mueve más rápido donde |<i>f</i>| es mayor.</p>
      <p>Como <i>f</i> no depende de <i>t</i>, desplazar una solución en el tiempo da otra solución. Por eso cada columna del campo de pendientes es igual.</p>`,
    cam: cam('phase', 24), lit: 'phaseNow', look: { tan: 0 }, scene: 'phase',
    fig: "f(y) y la recta de fase",
  },
  {
    kicker: '2.3', title: "Estabilidad", sub: "la pendiente de f en un equilibrio",
    body: `
      <p class="lede">Un equilibrio es <b>estable</b> si las soluciones que empiezan cerca de él se quedan cerca y se acercan a él, e <b>inestable</b> si se alejan.</p>
      <p>Cerca de <i>y</i>*, sustituye <i>f</i> por su recta tangente: ${t(String.raw`f(y) \approx f'(y^*)(y - y^*)`)}. Entonces la distancia al equilibrio obedece</p>
      <div class="eq">${tex(String.raw`(y - y^*)' \approx f'(y^*)\,(y - y^*) \;\Rightarrow\; y - y^* \approx Ce^{f'(y^*)\,t}`)}</div>
      <p>Se reduce si ${t(String.raw`f'(y^*) < 0`)} y crece si ${t(String.raw`f'(y^*) > 0`)}. Aquí ${t(String.raw`f'(y) = -${M.KA}(3y^2 - 16y + 12)`)}:</p>
      <table class="data">
        <tr><th><i>y</i>*</th>${M.EQ.map(y => `<td>${y}</td>`).join('')}</tr>
        <tr><th><i>f</i>′(<i>y</i>*)</th>${M.EQ.map(y => `<td>${f(M.df(y), 1)}</td>`).join('')}</tr>
        <tr><th></th>${M.STABLE.map(s => `<td>${s ? 'stable' : 'unstable'}</td>`).join('')}</tr>
      </table>
      <p>Cerca de 6, una separación se cierra como ${t('e^{-1.2t}')}: se reduce a la mitad cada ${f(Math.LN2 / 1.2)} unidades de tiempo. Cerca de 2, una separación se duplica cada ${f(Math.LN2 / 0.4)}.</p>
      <p>Si ${t(String.raw`f'(y^*) = 0`)} la prueba no dice nada. Para ${t(String.raw`y' = (y - 1)^2`)}, <i>y</i> sube a ambos lados de 1: <b>semiestable</b>, atrae desde abajo y repele desde arriba.</p>`,
    cam: cam('phase', 24, { az: 5 }), lit: 'tangents', look: { tan: 1 }, scene: 'stab',
    fig: "Las pendientes f′(y*)",
  },
  {
    kicker: '2.4', title: "Bifurcaciones", sub: "la cosecha de una población",
    body: `
      <p class="lede">Una población de peces crece de forma logística, y una pesquería extrae <i>H</i> peces por año:</p>
      <div class="eq">${tex(String.raw`P' = ${M.R_H}\,P\left(1 - \frac{P}{${M.K_H}}\right) - H`)}</div>
      <p>Los equilibrios resuelven ${t(String.raw`${M.R_H}P(1 - P/${M.K_H}) = H`)}. Por la fórmula cuadrática,</p>
      <div class="eq">${tex(String.raw`P^* = 500\left(1 \pm \sqrt{1 - H/${M.HMAX}}\right)`)}</div>
      <p>Con <i>H</i> = ${M.H_ROUND} son ${f(M.EQ_ROUND[0], 0)} y ${f(M.EQ_ROUND[1], 0)}. El superior es estable, el estado estacionario de la pesquería. El inferior es inestable: una población empujada por debajo de él colapsa.</p>
      <p>A medida que <i>H</i> aumenta, los dos se acercan, y en ${t(String.raw`H = rK/4 = ${M.HMAX}`)}, el máximo de la tasa de crecimiento, se juntan y desaparecen. Para cualquier cosecha mayor, <i>P</i>′ &lt; 0 para toda <i>P</i>, y la población se extingue, por grande que sea al empezar.</p>
      <p>Un cambio repentino en los equilibrios cuando un parámetro pasa por un valor es una <b>bifurcación</b>; este tipo, en el que dos equilibrios se juntan y desaparecen, es una bifurcación silla-nodo. La figura grafica los equilibrios contra <i>H</i>: la rama estable con línea continua, la inestable con línea discontinua.</p>`,
    cam: cam('harvest', 25, { az: -5 }), lit: 'harvestNow', look: {}, scene: 'harvest',
    fig: "Equilibrios contra la cosecha H",
  },
  {
    kicker: '2.5', title: "Un modelo no lineal", sub: "caída con resistencia cuadrática",
    body: `
      <p class="lede">A las rapideces de un paracaidista, la resistencia del aire crece con el cuadrado de la rapidez. Para masa <i>m</i> = ${M.MASS} kg y coeficiente de resistencia <i>c</i> = ${M.CD} kg/m:</p>
      <div class="eq">${tex(String.raw`\frac{dv}{dt} = g - \frac{c}{m}v^2 = ${M.G} - \frac{v^2}{320}`)}</div>
      <p>Es autónoma, y su recta de fase tiene un equilibrio para <i>v</i> &gt; 0: ${t(String.raw`v_T = \sqrt{mg/c} = \sqrt{3136} = ${M.VT}`)} m/s, estable.</p>
      <p>También es separable. Con fracciones parciales, ${t(String.raw`\int \frac{dv}{g - kv^2}`)} da</p>
      <div class="eq">${tex(String.raw`v(t) = v_T \tanh\!\left(\frac{g\,t}{v_T}\right) = ${M.VT}\tanh(${+(M.G / M.VT).toFixed(3)}\,t)`)}</div>
      <p>Para <i>t</i> pequeño, tanh <i>x</i> ≈ <i>x</i>, así que <i>v</i> ≈ <i>gt</i>: al principio la caída es libre (recta discontinua). El paracaidista alcanza 90% de la rapidez terminal cuando ${t(String.raw`\tanh x = 0.9`)}, en <i>t</i> ≈ ${f(M.T90)} s.</p>`,
    cam: cam('drag', 25, { az: 5 }), lit: 'dragNow', look: {}, scene: 'drag',
    fig: "v′ = g − (c/m)v²",
  },
];

const ff = (x, n = 2) => f(x, n);
export const PLATES = {
  coverField: { text: "La pendiente depende solo de y, así que cada columna de segmentos es igual.", facts: () => [['f(y)', "−0.05y(y − 2)(y − 6)"]] },
  coverEq: { text: "Las soluciones constantes y = 0, 2, 6, donde la pendiente es cero.", facts: () => [['equilibria', M.EQ.join(', ')]] },
  coverSols: { text: "Seis soluciones. Las que empiezan debajo de 2 se hunden hasta 0, las que empiezan arriba suben o bajan hasta 6. Ninguna cruza un equilibrio.",
    facts: s => { const tc = M.grow(M.clk(s, 'cover'), M.T_END); return [['t', ff(tc, 1)], ...M.Y0S.map((y0, i) => [`from ${f(y0)}`, ff(M.sol(i, tc))])]; } },
  coverLine: { text: "La recta de fase: el eje y con flechas para el signo de f, puntos rellenos para los equilibrios estables y abiertos para los inestables.",
    facts: () => [['stable', '0, 6'], ['unstable', '2']] },
  tank: { text: `Un tanque bien agitado de ${M.VOL} L. La entrada y la salida son iguales, así que el volumen nunca cambia.`, facts: () => [['volume', `${M.VOL} L`]] },
  flows: { text: `Entra salmuera a ${M.CIN} kg/L con ${M.FLOW} L/min; la mezcla sale a ${M.FLOW} L/min, con la concentración del tanque Q/${M.VOL}.`,
    facts: () => [["sal que entra", `${M.RATE_IN} kg/min`], ["sal que sale", `Q/${M.TAU} kg/min`]] },
  salt: { text: "La sal disuelta en el tanque, acumulándose hacia la concentración de la entrada.",
    facts: s => { const Q = M.tank(M.grow(M.clk(s, 'tank'), M.TANK_T)); return [['Q', `${ff(Q)} kg`], ['concentration', `${ff(Q / M.VOL, 3)} kg/L`]]; } },
  amount: { text: `La solución Q = ${M.QMAX}(1 − e^(−t/${M.TAU})).`, facts: () => [[`Q(${M.T_CHECK})`, `${ff(M.Q_CHECK)} kg`], ["la mitad del límite en", `${ff(M.T_HALF)} min`]] },
  now: { text: "La pendiente de la tangente es la tasa que da la ecuación: 1 − Q/20 kg/min, menor a medida que el tanque se llena.",
    facts: s => { const t = M.grow(M.clk(s, 'tank'), M.TANK_T), Q = M.tank(t); return [['t', `${ff(t, 1)} min`], ['Q', `${ff(Q)} kg`], ['Q′', `${ff(M.tankRate(Q), 3)} kg/min`]]; } },
  tankLimit: { text: `Lo que entra es igual a lo que sale cuando Q/${M.TAU} = ${M.RATE_IN}, en ${M.QMAX} kg.`, facts: () => [['limit', `${M.QMAX} kg`]] },
  fGraph: { text: "El lado derecho de la ecuación, f(y) = −0.05y(y − 2)(y − 6), como función de y. Sus ceros son los equilibrios.",
    facts: () => [['zeros', '0, 2, 6']] },
  phaseLine: { text: "Flechas en el eje y: a la derecha (y aumenta) donde la gráfica está arriba del eje, a la izquierda donde está debajo.", facts: () => [["sube en", '(−∞, 0), (2, 6)'], ["baja en", '(0, 2), (6, ∞)']] },
  phaseEq: { text: "Relleno: estable (las flechas apuntan hacia adentro por ambos lados). Abierto: inestable (las flechas se alejan).", facts: () => [['0', 'stable'], ['2', 'unstable'], ['6', 'stable']] },
  phaseNow: { text: "La solución que empieza en y = 2.05: su valor sobre el eje, y su tasa f(y) arriba de él.",
    facts: s => { const y = M.sol(M.PHASE_I, M.grow(M.clk(s, 'phase'), M.T_END)); return [['y', ff(y)], ['f(y)', ff(M.f(y), 3)]]; } },
  tangents: { text: "Las rectas tangentes a f en sus ceros. Cuesta abajo significa estable, cuesta arriba significa inestable.", facts: () => M.EQ.map(y => [`f′(${y})`, ff(M.df(y), 1)]) },
  upper: { text: "El equilibrio superior 500(1 + √(1 − H/125)): estable, donde se estabiliza la población.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[1], 0) : 'none']]; } },
  lower: { text: "El equilibrio inferior 500(1 − √(1 − H/125)): inestable, un umbral.", facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['P*', e.length ? ff(e[0], 0) : 'none']]; } },
  fold: { text: `En H = ${M.HMAX} los dos equilibrios se juntan en P = ${M.K_H / 2}, y después de ese valor no hay ninguno.`, facts: () => [['H', `${M.HMAX}`], ['P', `${M.K_H / 2}`]] },
  harvestNow: { text: "La recta de fase para la cosecha actual, dibujada en vertical: hacia arriba entre los equilibrios, hacia abajo fuera de ellos.",
    facts: s => { const H = M.harvestH(M.clk(s, 'harvest')), e = M.harvestEq(H); return [['H', ff(H, 0)], ['equilibria', e.length ? e.map(p => ff(p, 0)).join(', ') : "ninguno: colapso"]]; } },
  dragCurve: { text: `v = ${M.VT} tanh(gt/${M.VT}), desde el reposo.`, facts: s => { const t = M.grow(M.clk(s, 'drag'), M.DRAG_T); return [['t', `${ff(t, 1)} s`], ['v', `${ff(M.drag(t), 1)} m/s`]]; } },
  freeFall: { text: "Sin aire, v = gt. Durante el primer segundo o dos, el paracaidista la sigue de cerca.", facts: () => [['slope', `${M.G} m/s²`]] },
  dragTerminal: { text: `El peso y la resistencia se equilibran en v = √(mg/c). El punto es 90% de esa rapidez, ${ff(0.9 * M.VT, 1)} m/s.`, facts: () => [['terminal', `${M.VT} m/s`], ["90% en", `${ff(M.T90)} s`]] },
  dragNow: { text: "La aceleración 9.8 − v²/320, la pendiente de la curva.", facts: s => { const v = M.drag(M.grow(M.clk(s, 'drag'), M.DRAG_T)); return [['v', `${ff(v, 1)} m/s`], ['v′', `${ff(M.dragRate(v))} m/s²`]]; } },
};
