// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const W1 = M.W1, W2 = M.INC.m * M.G;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Fuerza y aceleración", sub: "ΣF = ma, en cualquier sistema de coordenadas",
    body: `
      <p class="lede">La cinética pregunta qué hace que una partícula se acelere. La segunda ley de Newton lo responde en una línea: la suma vectorial de las fuerzas sobre una partícula es igual a su masa por su aceleración.</p>
      <div class="eq">${tex(String.raw`\sum \mathbf F = m\mathbf a`)}</div>
      <p>Se cumple en un <b>marco de referencia inercial</b>: uno que no se acelera ni gira. Para máquinas y vehículos sobre el suelo, un marco fijo a la Tierra es una aproximación suficiente.</p>
      <p>Todo problema de este capítulo comienza con dos dibujos. El <b>diagrama de cuerpo libre</b> aísla la partícula y dibuja cada fuerza que actúa sobre ella: su peso, y una fuerza en cada lugar donde algo la toca. El <b>diagrama cinético</b> a su lado dibuja solo <i>m</i><b>a</b>. La ley dice que ambos son iguales como vectores, así que sus componentes son iguales en cualquier dirección que elijas.</p>
      <p>La caja sobre la rampa tiene tres fuerzas, ninguna a lo largo de su aceleración, y aun así suman exactamente <i>m</i><b>a</b> pendiente abajo. Elegir las coordenadas que facilitan esa suma (a lo largo y a través de una pendiente, a lo largo de una curva y hacia su centro, hacia afuera desde un pivote) es gran parte de la habilidad.</p>`,
    cam: cam('open', 24, { az: -3, el: 5, dx: 0.2 }), lit: 'fKin', look: {}, scene: 'open',
    fig: "Diagrama de cuerpo libre = diagrama cinético",
  },
  {
    kicker: '2.1', title: "Ecuaciones de movimiento", sub: "dos componentes, dos ecuaciones",
    body: `
      <p class="lede">En coordenadas rectangulares, la ley vectorial se convierte en tres leyes escalares, ${tex.inline(String.raw`\sum F_x = ma_x,\ \sum F_y = ma_y,\ \sum F_z = ma_z`)}, una para cada dirección. Donde la partícula no puede moverse en una dirección, su aceleración ahí es cero, y esa ecuación sirve para hallar una fuerza desconocida.</p>
      <p>Una caja de ${M.PULL.m} kg es jalada por una cuerda con ${M.PULL.P} N a ${M.PULL.deg}° sobre la horizontal a lo largo de un piso con μ<sub>k</sub> = ${M.PULL.mu}. No puede despegarse del piso, así que <i>a<sub>y</sub></i> = 0:</p>
      <div class="eq">${tex(String.raw`\sum F_y = 0:\quad N + ${M.PULL.P}\sin ${M.PULL.deg}^\circ - ${n(W1, 1)} = 0 \quad\Rightarrow\quad N = ${n(M.N1, 1)}\text{ N}`)}</div>
      <p>La parte vertical del jalón soporta ${g(M.PY)} N del peso, así que el piso empuja menos, y la fricción cinética, ${tex.inline(String.raw`f = \mu_k N = ${n(M.F1, 2)}\text{ N}`)}, es menor que si el jalón fuera horizontal. A lo largo del piso,</p>
      <div class="eq">${tex(String.raw`\sum F_x = ma_x:\quad ${M.PULL.P}\cos ${M.PULL.deg}^\circ - ${n(M.F1, 2)} = ${M.PULL.m}\,a \quad\Rightarrow\quad a = ${n(M.A1, 2)}\text{ m/s}^2`)}</div>
      <p>El orden importa: la fricción depende de <i>N</i>, que salió de la otra ecuación. El peso es <i>mg</i> (<i>g</i> = ${M.G} m/s²), y es una fuerza en newtons; la masa, en kilogramos, va del lado de <i>m</i><b>a</b>.</p>`,
    cam: cam('pull', 15, { az: 5 }), lit: 'pNormal', look: {}, scene: 'pull',
    fig: "Una caja jalada a 30°",
  },
  {
    kicker: '2.2', title: "Ejes inclinados: la rampa", sub: "a lo largo de la pendiente y hacia ella",
    body: `
      <p class="lede">En una pendiente la caja solo puede moverse a lo largo de ella, así que toma <i>x</i> pendiente abajo y <i>y</i> saliendo de la pendiente. Entonces <i>a<sub>y</sub></i> = 0 y toda la aceleración está en <i>x</i>. Solo hay que descomponer el peso: <i>mg</i> sen θ a lo largo de la pendiente y <i>mg</i> cos θ hacia ella.</p>
      <p>Una caja de ${M.INC.m} kg se suelta en una rampa de ${M.INC.deg}° con μ<sub>k</sub> = ${M.INC.mu}:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_y = 0:\quad N = mg\cos\theta = ${n(M.N2, 1)}\text{ N} \\ \sum F_x = ma:\quad mg\sin\theta - \mu_k N = ma \\ a = g(\sin\theta - \mu_k\cos\theta) = ${n(M.A2, 3)}\text{ m/s}^2 \end{gathered}`)}</div>
      <p>La masa se cancela: cualquier caja del mismo material se desliza igual. Con <i>a</i> constante, después de ${M.INC.d} m de pendiente lleva ${tex.inline(String.raw`v = \sqrt{2as} = ${n(M.V2, 2)}\text{ m/s}`)}, ${g(M.T2, 2)} s después de soltarse.</p>
      <p>Si siquiera empieza a moverse es cuestión de fricción estática: puede sostener la caja hasta μ<sub>s</sub><i>N</i>, así que la caja se queda quieta mientras μ<sub>s</sub> ≥ tan θ. En una rampa de ${M.INC.deg}° eso significa cualquier μ<sub>s</sub> de ${g(M.MU_TIP, 3)} o más. Una vez que se desliza, entra la fricción cinética, que suele ser menor.</p>`,
    cam: cam('incline', 17.5, { az: -4, dy: 0.3 }), lit: 'iWeight', look: {}, scene: 'incline',
    fig: "Ejes a lo largo y a través de la pendiente",
  },
  {
    kicker: '2.3', title: "Partículas conectadas", sub: "un diagrama de cuerpo libre para cada una",
    body: `
      <p class="lede">Los cuerpos unidos por una cuerda o un eslabón tienen cada uno su propio diagrama de cuerpo libre. La cuerda jala a cada uno con la misma tensión <i>T</i> (si es ligera y la polea no tiene fricción), y la cinemática de la cuerda (capítulo 1.7) liga sus aceleraciones.</p>
      <p>El bloque A (${M.PAIR.mA} kg) está sobre una mesa con μ<sub>k</sub> = ${M.PAIR.mu}; una cuerda sobre una polea en el borde sostiene al bloque B (${M.PAIR.mB} kg). B cae con la misma <i>a</i> con la que A se desliza:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \text{A:}\quad T - \mu_k m_A g &= m_A a \\ \text{B:}\quad m_B g - T &= m_B a \end{aligned}`)}</div>
      <p>Al sumar las dos ecuaciones se elimina <i>T</i>:</p>
      <div class="eq">${tex(String.raw`a = \frac{m_B g - \mu_k m_A g}{m_A + m_B} = \frac{${n(M.PAIR.mB * M.G, 2)} - ${n(M.PAIR.mu * M.PAIR.mA * M.G, 3)}}{${M.PAIR.mA + M.PAIR.mB}} = ${n(M.A3, 3)}\text{ m/s}^2`)}</div>
      <p>y cualquiera de las dos da ${tex.inline(String.raw`T = m_B(g - a) = ${n(M.T3, 2)}\text{ N}`)}. La tensión es menor que el peso de B (${g(M.PAIR.mB * M.G, 2)} N), o B no aceleraría hacia abajo; y mayor que la fricción sobre A (${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N), o A no aceleraría hacia adelante.</p>
      <p>Tratar ambos bloques como un solo sistema da la misma <i>a</i> en una línea, porque la tensión es interna a él; pero la tensión misma requiere uno de los diagramas por separado.</p>`,
    cam: cam('pair', 15, { az: 4 }), lit: 'cCord', look: {}, scene: 'pair',
    fig: "Una cuerda, dos diagramas de cuerpo libre",
  },
  {
    kicker: '2.4', title: "Fuerzas que cambian", sub: "resistencia del aire y velocidad terminal",
    body: `
      <p class="lede">Cuando la fuerza depende del movimiento, ΣF = <i>ma</i> se convierte en una ecuación diferencial. La resistencia del aire a rapideces cotidianas crece con el cuadrado de la rapidez, ${tex.inline(String.raw`F_D = cv^2`)}. Para un cuerpo en caída, con <i>v</i> hacia abajo,</p>
      <div class="eq">${tex(String.raw`m\frac{dv}{dt} = mg - cv^2`)}</div>
      <p>La aceleración disminuye al crecer la rapidez y llega a cero en la <b>velocidad terminal</b>, donde la resistencia del aire equilibra el peso:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} v_t &= \sqrt{\frac{mg}{c}} \\ &= \sqrt{\frac{${M.DRAG.m}(${M.G})}{${M.DRAG.c}}} = ${n(M.VT, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>para un paracaidista de ${M.DRAG.m} kg que cae boca abajo (<i>c</i> = ${M.DRAG.c} kg/m, unos 194 km/h). Separando variables e integrando desde el reposo se obtiene</p>
      <div class="eq">${tex(String.raw`v = v_t \tanh\!\left(\frac{gt}{v_t}\right)`)}</div>
      <p>La rapidez nunca llega del todo a <i>v<sub>t</sub></i>, pero queda a menos de 5% después de ${tex.inline(String.raw`t = (v_t/g)\tanh^{-1}0.95 = ${n(M.T95, 1)}\text{ s}`)}. Sin resistencia del aire, la misma caída estaría a ${g(M.G * M.T95, 0)} m/s para entonces.</p>
      <p>El mismo método sirve para una fuerza de resorte −<i>kx</i> (usa <i>a</i> = <i>v</i> d<i>v</i>/d<i>x</i>) o para un empuje que varía con el tiempo: escribe la fuerza como función de aquello de lo que depende y luego integra.</p>`,
    cam: cam('drag', 15, { az: -4, dx: -0.4 }), lit: 'dForces', look: {}, scene: 'drag',
    fig: "La resistencia crece hasta igualar al peso",
  },
  {
    kicker: '2.5', title: "Normal y tangencial: la curva peraltada", sub: "ΣFₙ = mv²/ρ",
    body: `
      <p class="lede">A lo largo y a través de la trayectoria, la ley queda ${tex.inline(String.raw`\sum F_t = m\dot v`)} y ${tex.inline(String.raw`\sum F_n = mv^2/\rho`)}. Una partícula en una curva necesita una fuerza neta hacia el centro de curvatura; algo debe suministrarla.</p>
      <p>En un camino con peralte θ = ${M.BANK.deg}° en una curva de radio ${M.BANK.R} m, la fuerza normal se inclina hacia adentro y puede suministrarla por sí sola. Sin fricción, las ecuaciones vertical y hacia adentro dan</p>
      <div class="eq">${tex(String.raw`\begin{gathered} N\cos\theta = mg,\quad N\sin\theta = \frac{mv^2}{R} \\ \Rightarrow\ v = \sqrt{gR\tan\theta} = ${n(M.V_DESIGN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>Esa es la <b>rapidez de diseño</b>, de unos ${g(M.V_DESIGN * 3.6, 0)} km/h. Más rápido, y la fricción debe apuntar pendiente abajo para ayudar a jalar el auto en la curva; más lento, y apunta pendiente arriba para evitar que el auto se deslice hacia adentro. Con μ<sub>s</sub> = ${M.BANK.mu}, la fricción en su límite da el intervalo de rapideces seguras:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v_{\max} = \sqrt{gR\,\frac{\sin\theta + \mu_s\cos\theta}{\cos\theta - \mu_s\sin\theta}} = ${n(M.V_MAX, 1)}\text{ m/s} \\ v_{\min} = ${n(M.V_MIN, 1)}\text{ m/s} \end{gathered}`)}</div>
      <p>En la figura la rapidez sube de 8 a 30 m/s y vuelve a bajar. Observa cómo la flecha de fricción se reduce a nada en ${g(M.V_DESIGN, 1)} m/s y cambia de dirección. Por encima de ${g(M.V_MAX, 1)} m/s, ninguna fricción basta, y el auto se desliza hacia arriba y hacia afuera.</p>`,
    cam: cam('bank', 14, { az: 3 }), lit: 'kForces', look: {}, scene: 'bank',
    fig: "Una curva peraltada, vista por detrás",
  },
  {
    kicker: '2.6', title: "Coordenadas polares", sub: "el brazo solo puede empujar de lado",
    body: `
      <p class="lede">Con las componentes polares del capítulo 1.6, la ley queda</p>
      <div class="eq">${tex(String.raw`\begin{gathered} \sum F_r = m(\ddot r - r\dot\theta^2) \\ \sum F_\theta = m(r\ddot\theta + 2\dot r\dot\theta) \end{gathered}`)}</div>
      <p>Un collarín de ${M.COL.m} kg puede deslizarse sin fricción sobre un brazo que gira a una rapidez constante de ${M.COL.w} rad/s en un plano horizontal. El brazo puede empujar al collarín de lado pero no a lo largo de sí mismo, así que ${tex.inline(String.raw`\sum F_r = 0`)}:</p>
      <div class="eq">${tex(String.raw`\ddot r = r\dot\theta^2 \quad\Rightarrow\quad r = r_0\cosh(\dot\theta t)`)}</div>
      <p>Al soltarse en <i>r</i>₀ = ${M.COL.r0} m, el collarín sale disparado hacia afuera sin que nada lo empuje: desde el punto de vista del brazo giratorio parece que sí, pero desde el suelo solo intenta seguir en línea recta. Después de ${M.COL.t} s está a ${g(M.R6, 4)} m moviéndose hacia afuera a ${g(M.RD6, 3)} m/s, y el brazo debe empujarlo de lado con</p>
      <div class="eq">${tex(String.raw`\begin{aligned} F_\theta &= m(2\dot r\dot\theta) \\ &= ${M.COL.m}(2)(${n(M.RD6, 3)})(${M.COL.w}) = ${n(M.F6, 2)}\text{ N} \end{aligned}`)}</div>
      <p>todo ello el término de Coriolis, ya que θ̈ = 0. El empuje crece a medida que el collarín se acelera hacia afuera, y sale por el extremo de un brazo de 1 m después de ${g(M.T_OFF, 3)} s.</p>`,
    cam: cam('collar', 16, { az: -4 }), lit: 'rForce', look: {}, scene: 'collar',
    fig: "Un collarín en un brazo giratorio, visto desde arriba",
  },
  {
    kicker: '2.7', title: "Movimiento bajo fuerza central", sub: "órbitas",
    body: `
      <p class="lede">Cuando la única fuerza apunta a un centro fijo, como hace la gravedad con un satélite, ${tex.inline(String.raw`F_\theta = 0`)}, y la ecuación en θ se integra a ${tex.inline(String.raw`r^2\dot\theta = h`)}, una constante: la línea al satélite barre áreas iguales en tiempos iguales. El satélite es más rápido en el punto más cercano a la Tierra.</p>
      <p>Para una órbita circular de radio <i>r</i>, la gravedad es toda la fuerza normal:</p>
      <div class="eq">${tex(String.raw`\frac{GMm}{r^2} = \frac{mv^2}{r} \quad\Rightarrow\quad v = \sqrt{\frac{GM}{r}}`)}</div>
      <p>${tex.inline(String.raw`GM = 3.986\times10^{14}\text{ m}^3/\text{s}^2`)} para la Tierra. A ${M.ORB.h / 1000} km de altura, <i>r</i> = ${M.R7 / 1000} km y</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v = \sqrt{\frac{3.986\times10^{14}}{${n(M.R7 / 1e6, 3)}\times10^{6}}} = ${n(M.V7, 0)}\text{ m/s} \\ T = \frac{2\pi r}{v} = ${n(M.P7 / 60, 1)}\text{ min} \end{gathered}`)}</div>
      <p>aproximadamente la órbita de la Estación Espacial Internacional. Ahí la gravedad sigue siendo ${g(M.G7, 2)} m/s², casi 90% de su valor en el suelo; la tripulación flota porque ellos y la estación caen juntos.</p>
      <p>Un lanzamiento más rápido desde la misma altura da una elipse con la Tierra en un foco, como en la figura; en ${tex.inline(String.raw`\sqrt{2GM/r} = ${n(M.VESC / 1000, 2)}\text{ km/s}`)} la trayectoria se abre en una parábola y el satélite escapa.</p>`,
    cam: cam('orbit', 14, { az: 4 }), lit: 'oGrav', look: {}, scene: 'orbit',
    fig: "La gravedad siempre apunta hacia el centro",
  },
];

const P = (scene, s) => M.phase(scene, s);
export const PLATES = {
  fRamp: { text: `Una rampa de ${M.INC.deg}° con coeficiente de fricción cinética ${M.INC.mu}.`, facts: () => [["tan θ", g(M.MU_TIP, 3)]] },
  fCrate: { text: `Una caja de ${M.INC.m} kg que se desliza por la rampa.`, facts: () => [['a', `${g(M.A2, 3)} m/s²`]] },
  fFBD: { text: "Su diagrama de cuerpo libre: el peso, la fuerza normal de la rampa y la fricción. Dibujado en la caja, a una sola escala.", facts: () => [['W', `${g(W2, 1)} N`], ['N', `${g(M.N2, 1)} N`], ['f', `${g(M.F2, 2)} N`]] },
  fKin: { text: "El diagrama cinético: una flecha, ma, pendiente abajo. Las tres fuerzas suman exactamente esto.", facts: () => [['ma', `${g(M.INC.m * M.A2, 1)} N`]] },
  pCrate: { text: `Una caja de ${M.PULL.m} kg sobre un piso rugoso.`, facts: s => [['moved', `${g(M.pullX(P('pull', s)), 2)} m`]] },
  pPull: { text: "El jalón de la cuerda y sus dos componentes.", facts: () => [["P cos 30°", `${g(M.PX, 2)} N`], ["P sen 30°", `${g(M.PY, 2)} N`]] },
  pNormal: { text: "Peso hacia abajo, fuerza normal hacia arriba. La parte vertical del jalón hace que el piso soporte menos que el peso completo.", facts: () => [['W', `${g(M.W1, 1)} N`], ['N', `${g(M.N1, 1)} N`]] },
  pFric: { text: "Fricción cinética, μk N, opuesta al movimiento.", facts: () => [['f', `${g(M.F1, 2)} N`]] },
  pAcc: { text: "La aceleración: la fuerza neta hacia adelante entre la masa.", facts: () => [['ΣFₓ', `${g(M.PX - M.F1, 2)} N`], ['a', `${g(M.A1, 2)} m/s²`]] },
  iRamp: { text: `Una rampa de ${M.INC.deg}°, μk = ${M.INC.mu}.`, facts: () => [] },
  iCrate: { text: `Una caja de ${M.INC.m} kg, soltada desde el reposo.`, facts: s => { const t = M.T2 * M.head(P('incline', s)); return [['t', `${g(t, 2)} s`], ['v', `${g(M.A2 * t, 2)} m/s`]]; } },
  iWeight: { text: "El peso descompuesto en los ejes inclinados: pendiente abajo y hacia la pendiente.", facts: () => [["mg sen θ", `${g(W2 * M.SIN, 2)} N`], ["mg cos θ", `${g(W2 * M.COS, 2)} N`]] },
  iNF: { text: "La fuerza normal equilibra a mg cos θ; la fricción es μk veces ella, pendiente arriba.", facts: () => [['N', `${g(M.N2, 2)} N`], ['f', `${g(M.F2, 2)} N`]] },
  iAcc: { text: "La aceleración, pendiente abajo. La velocidad crece en esa dirección a esa razón.", facts: () => [['a', `${g(M.A2, 3)} m/s²`], [`v después de ${M.INC.d} m`, `${g(M.V2, 2)} m/s`]] },
  cPulley: { text: "Una polea ligera y sin fricción: cambia la dirección de la cuerda, no su tensión.", facts: () => [] },
  cA: { text: `Bloque A, ${M.PAIR.mA} kg: tensión hacia adelante, fricción hacia atrás.`, facts: () => [['f', `${g(M.PAIR.mu * M.PAIR.mA * M.G, 3)} N`]] },
  cB: { text: `Bloque B, ${M.PAIR.mB} kg: su peso hacia abajo, la tensión hacia arriba.`, facts: () => [["m_B g", `${g(M.PAIR.mB * M.G, 2)} N`]] },
  cCord: { text: "Una cuerda, una tensión, que jala a cada bloque hacia la polea.", facts: () => [['T', `${g(M.T3, 2)} N`]] },
  cForces: { text: "Las fuerzas que no son la tensión: el peso de B y la fricción de la mesa sobre A.", facts: () => [] },
  cAcc: { text: "A y B comparten la misma magnitud de aceleración, fijada por la cuerda.", facts: () => [['a', `${g(M.A3, 3)} m/s²`]] },
  dBody: { text: `Un paracaidista de ${M.DRAG.m} kg, boca abajo.`, facts: s => { const t = M.dragT(P('drag', s)); return [['t', `${g(t, 1)} s`], ['v', `${g(M.dv(t), 1)} m/s`], ['fallen', `${g(M.ds(t), 0)} m`]]; } },
  dForces: { text: "El peso se mantiene igual; la resistencia del aire crece como v².", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['W', `${g(M.DRAG.m * M.G, 1)} N`], ['F_D', `${g(M.DRAG.c * v * v, 1)} N`]]; } },
  dAcc: { text: "La fuerza neta entre la masa: g al principio, y luego cada vez menos.", facts: s => { const v = M.dv(M.dragT(P('drag', s))); return [['a', `${g(M.G - M.DRAG.c * v * v / M.DRAG.m, 2)} m/s²`]]; } },
  dCurve: { text: "La rapidez sube hacia v_t y se estabiliza.", facts: () => [['v_t', `${g(M.VT, 1)} m/s`], ["95% después de", `${g(M.T95, 1)} s`]] },
  kRoad: { text: `Un camino con peralte de ${M.BANK.deg}°, que da una curva de radio ${M.BANK.R} m.`, facts: () => [["rapidez de diseño", `${g(M.V_DESIGN, 1)} m/s`]] },
  kCar: { text: "Un auto visto por detrás, que avanza hacia el interior de la página.", facts: s => [['v', `${g(M.bankV(P('bank', s)), 1)} m/s`]] },
  kForces: { text: "Peso, fuerza normal y fricción (por kilogramo). La fricción es cero a la rapidez de diseño y cambia de lado ahí.", facts: s => { const v = M.bankV(P('bank', s)), F = M.bankF(v); return [['N/m', `${g(M.bankN(v), 2)} N/kg`], ['f/m', `${g(Math.abs(F), 2)} N/kg ${F > 1e-3 ? "pendiente abajo" : F < -1e-3 ? "pendiente arriba" : ''}`]]; } },
  kAcc: { text: "v²/R, horizontal, hacia el centro de la curva. No a lo largo de la pendiente.", facts: s => { const v = M.bankV(P('bank', s)); return [['aₙ', `${g(v * v / M.BANK.R, 2)} m/s²`]]; } },
  rArm: { text: `Un brazo que gira a ${M.COL.w} rad/s en un plano horizontal.`, facts: () => [] },
  rCollar: { text: `Un collarín de ${M.COL.m} kg, soltado a ${M.COL.r0} m del pivote.`, facts: s => { const t = M.colT(P('collar', s)); return [['t', `${g(t, 3)} s`], ['r', `${g(M.colR(t), 3)} m`], ['ṙ', `${g(M.colRd(t), 3)} m/s`]]; } },
  rForce: { text: "El empuje del brazo sobre el collarín, F_θ = 2mṙθ̇: crece a medida que el collarín se acelera hacia afuera.", facts: s => [['F_θ', `${g(M.colF(M.colT(P('collar', s))), 3)} N`]] },
  rVel: { text: "La velocidad del collarín: hacia afuera a lo largo del brazo, y alrededor con él.", facts: s => { const t = M.colT(P('collar', s)); return [['v_r', `${g(M.colRd(t), 2)} m/s`], ['v_θ', `${g(M.colR(t) * M.COL.w, 2)} m/s`]]; } },
  oEarth: { text: "La Tierra. GM = 3.986 × 10¹⁴ m³/s².", facts: () => [['radius', `${M.ORB.Re / 1000} km`]] },
  oPath: { text: "Una órbita elíptica y, para comparar, una circular (tenue).", facts: () => [["excentricidad (dibujada)", g(M.E7, 3)]] },
  oSat: { text: "El satélite. Cerca de la Tierra se mueve más rápido, y lejos, más lento.", facts: () => [["circular, 400 km", `${g(M.V7, 0)} m/s`], ['period', `${g(M.P7 / 60, 1)} min`]] },
  oGrav: { text: "La gravedad, la única fuerza: hacia el centro de la Tierra, más débil como 1/r².", facts: () => [["g a 400 km", `${g(M.G7, 2)} m/s²`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/particleforces.mjs
