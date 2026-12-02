// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d));
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Impulso y cantidad de movimiento", sub: "lo que hace una fuerza durante un tiempo",
    body: `
      <p class="lede">En el capítulo 3 integramos la ley de Newton a lo largo de la trayectoria y obtuvimos el trabajo y la energía. Si la integramos respecto al tiempo, obtenemos la otra gran regla contable de la mecánica: el <b>impulso</b> de una fuerza cambia la <b>cantidad de movimiento</b> del cuerpo sobre el que actúa.</p>
      <div class="eq">${tex(String.raw`\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2 - m\mathbf v_1`)}</div>
      <p>Es la herramienta natural cuando las fuerzas son enormes y breves, tanto que nadie podría medirlas instante por instante. Un bate golpea una pelota de béisbol de ${M.BAT.m} kg que llega a ${M.BAT.u} m/s y la devuelve a ${M.BAT.v} m/s. Tomando como positiva la dirección de salida, el impulso es</p>
      <div class="eq">${tex(String.raw`\begin{gathered} J = m(v_2 - v_1) \\ = ${M.BAT.m}\,(${M.BAT.v} - (-${M.BAT.u})) = ${n(M.J_BAT, 2)}\text{ N}\cdot\text{s} \end{gathered}`)}</div>
      <p>En unos ${M.BAT.tau * 1000} ms de contacto, eso es una fuerza promedio de ${tex.inline(String.raw`J/\Delta t \approx ${n(M.F_AVG / 1000, 1)}\text{ kN}`)}, cercana al peso de un auto pequeño. La fuerza real sube y baja: aquí se dibuja como un pulso suave con la misma área, y alcanza su máximo cerca de ${n(M.F_PK / 1000, 1)} kN. A la pelota solo le importa el área.</p>`,
    cam: cam('open', 19, { az: -3, el: 4 }), lit: 'bPulse', look: {}, scene: 'open',
    fig: "El área bajo el pulso",
  },
  {
    kicker: '4.1', title: "Impulso y cantidad de movimiento lineales", sub: "mv₁ + Σ∫F dt = mv₂",
    body: `
      <p class="lede">La <b>cantidad de movimiento lineal</b> de una partícula es ${tex.inline(String.raw`\mathbf L = m\mathbf v`)}, un vector en la dirección de su velocidad, que se mide en kg·m/s (igual que N·s). Escribiendo ΣF = <i>m</i> d<b>v</b>/d<i>t</i> e integrando:</p>
      <div class="eq">${tex(String.raw`m\mathbf v_1 + \sum\int_{t_1}^{t_2}\mathbf F\,dt = m\mathbf v_2`)}</div>
      <p>Es una ecuación vectorial, así que se cumple en cada dirección por separado. Es la herramienta adecuada cuando las fuerzas se dan como funciones del <b>tiempo</b>, igual que el trabajo y la energía lo son cuando se dan como funciones de la posición.</p>
      <p>Una caja de ${M.CR.m} kg descansa sobre un piso con μ = ${M.CR.mu}. Un empuje ${tex.inline(String.raw`P = ${M.CR.k}t`)} N actúa durante ${M.CR.T} s. La fricción puede sostener hasta ${tex.inline(String.raw`\mu mg = ${n(M.F_FR, 2)}\text{ N}`)}, así que la caja solo empieza a deslizarse en ${tex.inline(String.raw`t_0 = ${n(M.F_FR, 2)}/${M.CR.k} = ${n(M.T0, 3)}\text{ s}`)}. A partir de ahí, en la horizontal:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CR.m}\,v_2 &= \int_{t_0}^{4} ${M.CR.k}t\,dt - ${n(M.F_FR, 2)}\,(4 - t_0) \\ v_2 &= ${n(M.V_CR, 1)}\text{ m/s} \end{aligned}`)}</div>
      <p>El empuje por sí solo aporta ${tex.inline(String.raw`\int_0^4 ${M.CR.k}t\,dt = ${M.J_P}\text{ N}\cdot\text{s}`)}, pero la parte anterior a <i>t</i><sub>0</sub> solo lucha contra la fricción estática, y después la fricción se lleva su parte. En la gráfica, la cantidad de movimiento de la caja es el área entre el empuje y la fricción.</p>`,
    cam: cam('crate', 21.5, { az: 2 }), lit: 'kImp', look: {}, scene: 'crate',
    fig: "La cantidad de movimiento es el área entre P y f",
  },
  {
    kicker: '4.2', title: "Conservación de la cantidad de movimiento lineal", sub: "cuando el impulso externo es cero",
    body: `
      <p class="lede">Cuando dos cuerpos se empujan entre sí, las fuerzas son iguales y opuestas y actúan durante el mismo tiempo, así que sus impulsos se cancelan. Si nada externo al par aporta un impulso en alguna dirección, la cantidad de movimiento total en esa dirección no cambia:</p>
      <div class="eq">${tex(String.raw`\sum m\mathbf v_1 = \sum m\mathbf v_2`)}</div>
      <p>El peso y las fuerzas normales sobre un suelo horizontal son verticales, por lo que la cantidad de movimiento se conserva en la horizontal. Las fuerzas pequeñas que actúan solo durante una colisión breve (aquí, la resistencia a la rodadura) también dan un impulso despreciable.</p>
      <p>Un carro de ferrocarril de ${M.CPL.m1} kg que rueda a ${M.CPL.u1} m/s choca con otro de ${M.CPL.m2} kg en reposo, y quedan acoplados:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} ${M.CPL.m1}(${M.CPL.u1}) + 0 = (${M.CPL.m1} + ${M.CPL.m2})\,v \\ v = ${n(M.V_CPL, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>La cantidad de movimiento se conserva, pero la energía no: la energía cinética baja de ${g(M.KE1 / 1000, 1)} kJ a ${g(M.KE2 / 1000, 2)} kJ, y ${g(M.KE_LOST, 0)} J (${g(M.KE_LOST / M.KE1 * 100, 0)}%) se van en los acopladores, el ruido y el calor. El trabajo y la energía ni siquiera darían la respuesta aquí, porque nadie conoce el trabajo de la fuerza de acoplamiento; la cantidad de movimiento no lo necesita.</p>`,
    cam: cam('couple', 24, { az: -2, dx: 0.6, dy: -0.4 }), lit: 'uBars', look: {}, scene: 'couple',
    fig: "El total se conserva",
  },
  {
    kicker: '4.3', title: "Impacto", sub: "el coeficiente de restitución",
    body: `
      <p class="lede">En un <b>impacto central</b> los dos cuerpos se mueven a lo largo de la línea que une sus centros de masa. La cantidad de movimiento se conserva durante el impacto, pero esa es una ecuación para dos rapideces finales desconocidas. La segunda sale de qué tan elástico es el contacto.</p>
      <p>El <b>coeficiente de restitución</b> compara la rapidez con que se separan con la rapidez con que se acercaron:</p>
      <div class="eq">${tex(String.raw`e = \frac{v'_B - v'_A}{u_A - u_B}`)}</div>
      <p>Depende de los materiales y de la rapidez del impacto, y va de 1 (perfectamente <b>elástico</b>: sin pérdida de energía) a 0 (perfectamente <b>plástico</b>: quedan unidos, como los carros de ferrocarril).</p>
      <p>La bola A, de ${M.CI.mA} kg a ${M.CI.uA} m/s, golpea a la bola B, de ${M.CI.mB} kg en reposo, con e = ${M.CI.e}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${M.CI.mA}(${M.CI.uA}) + 0 &= ${M.CI.mA}\,v'_A + ${M.CI.mB}\,v'_B \\ v'_B - v'_A &= ${M.CI.e}\,(${M.CI.uA}) = ${M.CI.e * M.CI.uA} \end{aligned}`)}</div>
      <p>así que ${tex.inline(String.raw`v'_A = ${g(M.CI_OUT.v1)}`)} y ${tex.inline(String.raw`v'_B = ${g(M.CI_OUT.v2)}\text{ m/s}`)}: A se detiene en seco. La energía cinética baja de ${g(M.CI_KE[0])} J a ${g(M.CI_KE[1])} J. Con e = 1, A rebotaría a ${g(-M.CI_EL.v1)} m/s y B saldría a ${g(M.CI_EL.v2)}; con e = 0 ambas seguirían a ${g(M.CI_PL.v1)}. La gráfica muestra todos los casos intermedios.</p>`,
    cam: cam('central', 20, { az: 2, dy: 0.3 }), lit: 'eGraph', look: {}, scene: 'central',
    fig: "El rebote, fijado por e",
  },
  {
    kicker: '4.4', title: "Impacto oblicuo", sub: "a lo largo de la línea de impacto y a través de ella",
    body: `
      <p class="lede">Cuando las velocidades no van a lo largo de la línea que une los centros, descompón cada una en su parte a lo largo de la <b>línea de impacto</b> <i>n</i> (que pasa por ambos centros en el contacto) y su parte transversal a ella, <i>t</i>.</p>
      <ul>
        <li><b>A lo largo de n</b> actúa el impacto: la cantidad de movimiento se conserva para el par, y la regla de restitución se cumple, igual que en un impacto central.</li>
        <li><b>A lo largo de t</b>, las superficies lisas empujan solo a lo largo de <i>n</i>, así que la cantidad de movimiento de cada cuerpo, y su velocidad, no cambia.</li>
      </ul>
      <p>Dos discos lisos iguales: A se mueve a ${M.OB.u} m/s y golpea a B en reposo, con la línea de impacto a ${M.OB.deg}° de la trayectoria de A y e = ${M.OB.e}. La velocidad de A tiene ${tex.inline(String.raw`${M.OB.u}\cos ${M.OB.deg}° = ${n(M.UN, 2)}`)} a lo largo de <i>n</i> y ${tex.inline(String.raw`${M.OB.u}\sin ${M.OB.deg}° = ${n(M.UT, 2)}`)} transversal a ella. A lo largo de <i>n</i>, con masas iguales:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} v'_{An} + v'_{Bn} = ${n(M.UN, 2)} \\ v'_{Bn} - v'_{An} = ${M.OB.e}\,(${n(M.UN, 2)}) \\ v'_{An} = ${n(M.VAN, 3)}, \quad v'_{Bn} = ${n(M.VBN, 3)}\text{ m/s} \end{gathered}`)}</div>
      <p>B sale a lo largo de <i>n</i> a ${g(M.VB_OB, 2)} m/s. A conserva sus ${n(M.UT, 2)} m/s transversales a la línea, así que sale a ${tex.inline(String.raw`\sqrt{${n(M.VAN, 3)}^2 + ${n(M.UT, 2)}^2} = ${n(M.VA_OB, 2)}\text{ m/s}`)}, desviado de B. (Con e = 1 los dos saldrían exactamente en ángulo recto, como saben los jugadores de billar.)</p>`,
    cam: cam('oblique', 19, { el: 6 }), lit: 'qComp', look: {}, scene: 'oblique',
    fig: "Dos partes, dos reglas",
  },
  {
    kicker: '4.5', title: "Cantidad de movimiento angular", sub: "el momento de la cantidad de movimiento",
    body: `
      <p class="lede">La <b>cantidad de movimiento angular</b> de una partícula respecto a un punto O es el momento de su cantidad de movimiento lineal respecto a O:</p>
      <div class="eq">${tex(String.raw`\mathbf H_O = \mathbf r\times m\mathbf v, \qquad \sum\mathbf M_O = \dot{\mathbf H}_O`)}</div>
      <p>En un plano su magnitud es <i>m v d</i>, donde <i>d</i> es la distancia perpendicular de O a la línea de la velocidad, en kg·m²/s. Integrado en el tiempo, el impulso angular de los momentos la cambia. Así que si las fuerzas <b>no tienen momento respecto a O</b>, H<sub>O</sub> se conserva.</p>
      <p>Una bola de ${M.ST.m} kg se desliza en un círculo de radio ${M.ST.r1} m a ${M.ST.v1} m/s sobre una mesa lisa, sujeta por un hilo que pasa por un orificio. Luego se jala el hilo hacia abajo hasta que el radio es ${M.ST.r2} m. Su tensión siempre apunta al orificio, así que no tiene momento respecto a él:</p>
      <div class="eq">${tex(String.raw`\begin{gathered} m r_1 v_1 = m r_2 v_2 \\ v_2 = \frac{${M.ST.r1}\,(${M.ST.v1})}{${M.ST.r2}} = ${g(M.V2_ST)}\text{ m/s} \end{gathered}`)}</div>
      <p>Reducir el radio a la mitad duplica la rapidez, y el tiempo por vuelta se reduce a la cuarta parte. La energía no se conserva: la mano que jala el hilo realiza ${tex.inline(String.raw`\tfrac12(${M.ST.m})(${g(M.V2_ST)}^2 - ${M.ST.v1}^2) = ${n(M.W_ST, 2)}\text{ J}`)} de trabajo. Los planetas conservan su cantidad de movimiento angular respecto al Sol del mismo modo, y esa es la segunda ley de Kepler.</p>`,
    cam: cam('string', 15, { el: 8 }), lit: 'sVel', look: {}, scene: 'string',
    fig: "Al acercarse, gira más rápido",
  },
  {
    kicker: '4.6', title: "Masa variable", sub: "la ecuación del cohete",
    body: `
      <p class="lede">Un cohete empuja sus gases de escape y estos lo empujan de vuelta. En un tiempo corto d<i>t</i> expulsa una masa d<i>m</i> con rapidez <i>u</i> relativa a sí mismo. La cantidad de movimiento del cohete más los gases, sin fuerza externa, da</p>
      <div class="eq">${tex(String.raw`m\,\frac{dv}{dt} = \dot m_e\,u`)}</div>
      <p>donde ${tex.inline(String.raw`\dot m_e`)} es la razón a la que salen los gases. El lado derecho es el <b>empuje</b>: actúa como una fuerza, aunque nada externo al cohete la suministra. Como ${tex.inline(String.raw`\dot m_e = -dm/dt`)}, separando variables e integrando desde la masa inicial <i>m</i><sub>0</sub> hasta la masa al agotarse el combustible <i>m</i><sub>f</sub>:</p>
      <div class="eq">${tex(String.raw`\Delta v = u\ln\frac{m_0}{m_f}`)}</div>
      <p>Con gases de escape a ${M.RK.u} m/s y tres cuartas partes de la masa inicial en forma de combustible (una razón de masas de ${M.RK.ratio}), ${tex.inline(String.raw`\Delta v = ${M.RK.u}\ln ${M.RK.ratio} = ${n(M.DV_RK, 0)}\text{ m/s}`)}, en el espacio vacío, sin gravedad ni resistencia. El logaritmo es la parte difícil de los viajes espaciales: cada <i>u</i> adicional de rapidez requiere multiplicar la razón de masas por otro <i>e</i> ≈ 2.72, y por eso los cohetes sueltan sus etapas vacías. Un cohete puede ir más rápido que sus propios gases: aquí supera ${M.RK.u} m/s cuando se ha consumido el ${g((1 - Math.exp(-1)) * 100, 0)}% de la masa inicial.</p>`,
    cam: cam('rocket', 20, { el: 3, dy: 0.3 }), lit: 'tCurve', look: {}, scene: 'rocket',
    fig: "La rapidez a partir de un logaritmo",
  },
];

const P = (scene, s) => M.phase(scene, s);
const bt = s => M.batT(P('open', s));
const ct = s => (P('couple', s) - M.TC) * 3.2;
const it = s => P('central', s) - 0.45;
const it4 = s => P('oblique', s) - 0.42;

export const PLATES = {
  bBat: { text: "El bate, fijo aquí: la pelota es el cuerpo cuyo movimiento cambia el impulso.", facts: () => [['contact', `${M.BAT.tau * 1000} ms`]] },
  bBall: { text: `Una pelota de béisbol de ${M.BAT.m} kg.`, facts: s => [['v', `${g(M.batV(bt(s)), 1)} m/s`], ['mv', `${g(M.BAT.m * M.batV(bt(s)), 2)} kg·m/s`]] },
  bPulse: { text: "La fuerza del bate sobre la pelota contra el tiempo. El área bajo la curva es el impulso.", facts: s => [["F ahora", `${g(M.batF(bt(s)) / 1000, 1)} kN`], ["área acumulada", `${g(M.batJ(bt(s)), 2)} N·s`], ['average', `${g(M.F_AVG / 1000, 2)} kN`]] },
  bVel: { text: "La velocidad de la pelota, que aumenta J/m a medida que crece el área.", facts: () => [["Δv", `${M.BAT.u + M.BAT.v} m/s`]] },
  kCrate: { text: `La caja de ${M.CR.m} kg sobre un piso con μ = ${M.CR.mu}.`, facts: s => [['t', `${g(M.crT(P('crate', s)), 2)} s`], ['v', `${g(M.crV(M.crT(P('crate', s))), 2)} m/s`]] },
  kPush: { text: "El empuje, que crece 100 N cada segundo.", facts: s => [['P', `${g(M.CR.k * M.crT(P('crate', s)), 0)} N`]] },
  kFric: { text: "Fricción: igual al empuje hasta que alcanza μmg, y luego constante en μmg cuando la caja se desliza.", facts: () => [['μmg', `${g(M.F_FR, 2)} N`], ["se desliza desde", `${g(M.T0, 3)} s`]] },
  kImp: { text: "El área entre el empuje y la fricción: el impulso neto, igual a la cantidad de movimiento de la caja.", facts: s => { const t = M.crT(P('crate', s)); return [['area', `${g(M.CR.m * M.crV(t), 1)} N·s`]]; } },
  uCar1: { text: `Un carro de ferrocarril de ${M.CPL.m1} kg.`, facts: s => [['v', `${g(ct(s) < 0 ? M.CPL.u1 : M.V_CPL, 3)} m/s`]] },
  uCar2: { text: `Un carro de ferrocarril de ${M.CPL.m2} kg, en reposo hasta que lo golpean.`, facts: s => [['v', `${g(ct(s) < 0 ? 0 : M.V_CPL, 3)} m/s`]] },
  uBars: { text: "La cantidad de movimiento de cada carro y el total. El acoplamiento pasa cantidad de movimiento de un carro al otro y conserva el total.", facts: () => [['total', `${M.CPL.m1 * M.CPL.u1} kg·m/s`]] },
  uKE: { text: "Energía cinética antes y después: no se conserva en un acoplamiento.", facts: () => [['before', `${g(M.KE1, 0)} J`], ['after', `${g(M.KE2, 0)} J`]] },
  eA: { text: `Bola A, ${M.CI.mA} kg.`, facts: s => [['v', `${g(it(s) < 0 ? M.CI.uA : M.CI_OUT.v1, 2)} m/s`]] },
  eB: { text: `Bola B, ${M.CI.mB} kg.`, facts: s => [['v', `${g(it(s) < 0 ? 0 : M.CI_OUT.v2, 2)} m/s`]] },
  eGraph: { text: "Ambas rapideces después del impacto, para cada e de 0 (plástico) a 1 (elástico). Los puntos marcan e = 0.5.", facts: () => [["e = 0", `${g(M.CI_PL.v1)}, ${g(M.CI_PL.v2)} m/s`], ["e = 1", `${g(M.CI_EL.v1)}, ${g(M.CI_EL.v2)} m/s`]] },
  qLine: { text: "La línea de impacto, n: pasa por ambos centros en el contacto. La fuerza de contacto actúa solo a lo largo de ella.", facts: () => [["ángulo respecto a la trayectoria de A", `${M.OB.deg}°`]] },
  qA: { text: "Disco A: su parte t no cambia; su parte n disminuye por el impacto.", facts: s => [['speed', `${g(it4(s) < 0 ? M.OB.u : M.VA_OB, 3)} m/s`]] },
  qB: { text: "El disco B sale a lo largo de n: solo sintió una fuerza a lo largo de n.", facts: s => [['speed', `${g(it4(s) < 0 ? 0 : M.VB_OB, 3)} m/s`]] },
  qComp: { text: "La velocidad de A, descompuesta a lo largo de la línea de impacto y transversal a ella.", facts: s => it4(s) < 0 ? [['n', `${g(M.UN, 2)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] : [['n', `${g(M.VAN, 3)} m/s`], ['t', `${g(M.UT, 2)} m/s`]] },
  sHole: { text: "El orificio, O. El hilo jala hacia él, así que el hilo no tiene momento respecto a O.", facts: () => [['H_O', `${g(M.H_ST, 2)} kg·m²/s`]] },
  sBall: { text: `Una bola de ${M.ST.m} kg que se desliza sobre una mesa lisa.`, facts: s => { const r = M.stR(P('string', s)); return [['r', `${g(r, 3)} m`], ["m r v", `${g(M.H_ST, 2)} kg·m²/s`]]; } },
  sVel: { text: "La velocidad, aquí siempre transversal al hilo. r v permanece fijo, así que v crece cuando r disminuye.", facts: s => { const r = M.stR(P('string', s)); return [['v', `${g(M.H_ST / (M.ST.m * r), 2)} m/s`]]; } },
  sPull: { text: "La tensión del hilo, mv²/r hacia el orificio. Realiza trabajo a medida que se jala el hilo.", facts: s => { const r = M.stR(P('string', s)), v = M.H_ST / (M.ST.m * r); return [['T', `${g(M.ST.m * v * v / r, 2)} N`]]; } },
  tRocket: { text: `Un cohete cuyos gases salen a ${M.RK.u} m/s relativos a él. Tres cuartas partes de su masa inicial son combustible.`, facts: s => [["masa restante", `${g(M.rkM(M.rkF(P('rocket', s))) * 100, 0)}%`]] },
  tThrust: { text: "Empuje: la razón a la que salen los gases por su rapidez relativa.", facts: () => [['u', `${M.RK.u} m/s`]] },
  tCurve: { text: "Rapidez contra combustible quemado: v = u ln(m₀/m). Crece más rápido a medida que el cohete se aligera.", facts: s => [['v', `${g(M.rkV(M.rkF(P('rocket', s))), 0)} m/s`], ["al agotarse el combustible", `${g(M.DV_RK, 0)} m/s`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/impulse.mjs
