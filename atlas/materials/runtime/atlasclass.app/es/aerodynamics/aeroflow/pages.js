// Chapter 1, page by page: air in flight. Text on the left page; on the right, the camera, the lit scene and what is
// shown. Fluid basics (pressure, continuity, Bernoulli) are the Fluids book's; this chapter starts where air meets a
// wing. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 0) => (x < 0 ? '−' : '') + Math.abs(x).toFixed(n).replace(/\B(?=(\d{3})+(?!\d))/g, ' ');   // 101 325
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A0 = M.isa(0), A11 = M.isa(11000);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "El aire en vuelo", sub: "el viento relativo",
    body: `
      <p class="lede">La <b>aerodinámica</b> es el estudio de las fuerzas que el aire ejerce sobre un cuerpo que se mueve a través de él: la sustentación que mantiene arriba a un avión y la resistencia que lo frena.</p>
      <p>Solo importa el movimiento <i>relativo</i>. Un ala que vuela a ${M.AIRSPEED} m/s en aire quieto siente exactamente las mismas fuerzas que un ala quieta con aire que sopla a su lado a ${M.AIRSPEED} m/s. Por eso los aerodinamicistas se sientan en el ala y miran pasar el aire: el aire que llega es el <b>viento relativo</b>, o <b>corriente libre</b>, con rapidez <i>V</i><sub>∞</sub>. Un túnel de viento es esta idea hecha de acero.</p>
      <p>Las herramientas son las de <a href="/atlas/atlas/es/physics/fluids/">Fluidos</a>: presión, continuidad y la ecuación de Bernoulli a lo largo de una línea de corriente. Este libro las aplica a las alas y añade lo que el aire hace y el agua casi no: su densidad cambia con la altitud y, cerca de la rapidez del sonido, se comprime.</p>
      <p>Una sección de ala se dibuja con su <b>línea de cuerda</b>, de la nariz a la cola; el ángulo entre la cuerda y el viento relativo es el <b>ángulo de ataque</b> α, aquí ${f(M.WIND.alpha * 180 / Math.PI, 0)}°.</p>
      <p class="hintline">Cada punto azul es una porción de aire que se mueve a lo largo de una línea de corriente exacta del flujo. Haz clic en la sección para ver qué es.</p>`,
    cam: { target: at('wind', 0, 1.6), az: 0, el: 6, dist: 21 }, lit: 'wing', scene: 'wind', look: {},
    fig: "Una sección de ala en el viento",
  },
  {
    kicker: '1.1', title: "La atmósfera estándar", sub: "más delgada y fría con la altura",
    body: `
      <p class="lede">Las fuerzas de un avión escalan con la densidad del aire en que vuela, y esa densidad baja a menos de la mitad en el camino a la altitud de crucero. Los ingenieros diseñan con un promedio acordado: la <b>atmósfera estándar</b> (Atmósfera Estándar de EE. UU., 1976).</p>
      <p>El aire es un gas ideal, y cada capa sostiene el peso del aire que tiene encima:</p>
      <div class="eq">${tex(String.raw`p = \rho R T, \qquad \frac{dp}{dh} = -\rho g`)}</div>
      <p>con <i>R</i> = ${f(M.R_AIR, 1)} J/(kg·K) para el aire. En la <b>troposfera</b> la temperatura baja ${f(M.LAPSE * 1000, 1)} K por km hasta la tropopausa, a ${M.TROPO / 1000} km; por encima, hasta 20 km, se mantiene en ${f(M.T11, 2)} K.</p>
      <table class="data">
        <tr><th><i>h</i></th><th><i>T</i></th><th><i>p</i></th><th>ρ</th></tr>
        ${M.ALTS.map(h => { const a = M.isa(h); return `<tr><td>${h / 1000} km</td><td>${f(a.T, 2)} K</td><td>${g(a.p)} Pa</td><td>${f(a.rho, 4)} kg/m³</td></tr>`; }).join('')}
      </table>
      <p>La densidad se reduce a la mitad hacia los ${f(M.RHO_HALF / 1000, 1)} km. A 11 km, el ala de un avión de pasajeros encuentra aire con ${f(A11.rho / A0.rho * 100, 0)}% de la densidad que hay en la pista, así que debe volar más rápido para la misma sustentación.</p>
      <p class="hintline">Izquierda: temperatura. Derecha: densidad (azul) y presión (gris), como fracciones de las del nivel del mar.</p>`,
    cam: { target: at('isa', 0, 2.6), az: -8, el: 6, dist: 32 }, lit: 'isa', scene: 'isa', look: {},
    fig: "La atmósfera estándar hasta 20 km",
  },
  {
    kicker: '1.2', title: "Presión dinámica", sub: "lo que mide un tubo pitot",
    body: `
      <p class="lede">Si detienes el aire, su presión sube en ½ρ<i>V</i>². Esa cantidad tiene nombre, la <b>presión dinámica</b>, y casi toda fuerza aerodinámica se escribe como un coeficiente multiplicado por ella:</p>
      <div class="eq">${tex(String.raw`q_\infty = \tfrac12 \rho_\infty V_\infty^2, \qquad p_0 = p + q`)}</div>
      <p>Un <b>tubo pitot-estático</b> la lee directamente. El orificio de su nariz mira al viento: el aire ahí se detiene (el <b>punto de estancamiento</b>) y el orificio siente la <b>presión total</b> <i>p</i><sub>0</sub>. Los orificios de su costado sienten la <b>presión estática</b> <i>p</i> sin perturbar. La diferencia es <i>q</i>, así que (a baja rapidez)</p>
      <div class="eq">${tex(String.raw`V = \sqrt{\frac{2(p_0 - p)}{\rho}}`)}</div>
      <p>Al nivel del mar, ${M.PITOT.vMin} m/s da <i>q</i> = ${g(M.qAt(M.PITOT.vMin))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMin)) * 100, 1)} cm de agua); ${M.PITOT.vMax} m/s da ${g(M.qAt(M.PITOT.vMax))} Pa (${f(M.dhWater(M.qAt(M.PITOT.vMax)) * 100, 1)} cm). Cuatro veces la rapidez, dieciséis veces la presión.</p>
      <p>Un indicador de velocidad aerodinámica convierte <i>q</i> en rapidez usando la densidad del nivel del mar. En lo alto marca de menos: ${M.EAS} m/s indicados a 10 km son ${f(M.tasFor(M.EAS, 10000), 0)} m/s reales. Pero lo que siente el ala es <i>q</i>, y por eso los pilotos vuelan guiándose por él.</p>
      <p class="hintline">La rama de presión total es empujada hacia abajo y la rama estática sube. Haz clic en el tubo para ver las lecturas.</p>`,
    cam: { target: at('pitot', -0.3, 1.25), az: -10, el: 10, dist: 12.5 }, lit: 'pitot', scene: 'pitot', look: {},
    fig: "Un tubo pitot-estático y su manómetro",
  },
  {
    kicker: '1.3', title: "Número de Mach", sub: "la rapidez frente a la rapidez del sonido",
    body: `
      <p class="lede">El aire se puede comprimir, y cuánto lo comprime un flujo depende de cómo se compara su rapidez con la rapidez a la que viajan las noticias de la presión: la <b>rapidez del sonido</b>,</p>
      <div class="eq">${tex(String.raw`a = \sqrt{\gamma R T}, \qquad M = \frac{V}{a}`)}</div>
      <p>con γ = ${M.GAMMA} para el aire. Depende solo de la temperatura: ${f(A0.a, 1)} m/s al nivel del mar, ${f(A11.a, 1)} m/s en el aire frío por encima de 11 km.</p>
      <p>Así, la misma rapidez es un <b>número de Mach</b> mayor en lo alto. Un jet que mantiene ${M.MACH.V} m/s sube de <i>M</i> = ${f(M.machAt(M.MACH.V, 0), 3)} en la pista a <i>M</i> = ${f(M.machAt(M.MACH.V, 11000), 3)} por encima de la tropopausa.</p>
      <table class="data">
        <tr><th>régimen</th><th><i>M</i></th></tr>
        <tr><td>casi incompresible</td><td>menor que 0.3</td></tr>
        <tr><td>subsónico</td><td>0.3 a cerca de 0.8</td></tr>
        <tr><td>transónico</td><td>cerca de 0.8 a 1.2</td></tr>
        <tr><td>supersónico</td><td>1.2 a 5</td></tr>
        <tr><td>hipersónico</td><td>mayor que cerca de 5</td></tr>
      </table>
      <p>El Capítulo 5 trata lo que pasa más allá de <i>M</i> = 1.</p>`,
    cam: { target: at('mach', 0.9, 2.3), az: -6, el: 5, dist: 19 }, lit: 'mach', scene: 'mach', look: {},
    fig: "La rapidez del sonido baja con la altitud",
  },
  {
    kicker: '1.4', title: "número de Reynolds", sub: "por qué un modelo no es un avión pequeño",
    body: `
      <p class="lede">El aire también es un poco pegajoso. Cuánto importa esa pegajosidad lo mide el <b>número de Reynolds</b>, la razón entre la inercia del aire y sus fuerzas viscosas:</p>
      <div class="eq">${tex(String.raw`Re = \frac{\rho V L}{\mu}`)}</div>
      <p>En un ala, <i>L</i> es la cuerda. Al nivel del mar la viscosidad es μ = ${f(M.MU0 * 1e5, 3)} × 10⁻⁵ Pa·s, así que una cuerda de ${M.RE.chord} m a ${M.RE.V} m/s tiene <i>Re</i> = ${f(M.RE_FULL / 1e6, 2)} millones. Dos flujos con la misma forma, el mismo <i>Re</i> y el mismo <i>M</i> son el mismo flujo, a escala: eso es lo que hace funcionar a los túneles de viento.</p>
      <p>El problema: un modelo 1:10 a la misma rapidez tiene <i>Re</i> = ${f(M.RE_MODEL / 1e6, 3)} millones, diez veces menor, y la delgada capa de aire sobre su superficie se comporta distinto (Capítulo 3). Igualar <i>Re</i> con la rapidez exige ${M.V_MATCH} m/s, Mach ${f(M.M_MATCH, 2)}: un Mach equivocado. La salida es aire más denso: a ${M.P_MATCH} atmósferas (la misma temperatura) ρ es ${M.P_MATCH} veces mayor y <i>Re</i> coincide. Los grandes túneles de investigación presurizan su aire o lo enfrían para aumentar su densidad.</p>
      <p class="hintline">El aire del modelo (derecha) corre diez veces más rápido alrededor de un cuerpo diez veces más pequeño: el mismo patrón, pero no el mismo flujo viscoso.</p>`,
    cam: { target: at('re', 0.6, 1.5), az: -12, el: 8, dist: 18 }, lit: 're', scene: 're', look: {},
    fig: "Un ala y su modelo 1:10",
  },
];

export const PLATES = {
  wing: { text: `La sección es un perfil de Joukowski, una forma cuyo flujo ideal se puede escribir de manera exacta; su aire se dibuja con esa solución exacta. Muy adelante el aire se mueve a <i>V</i><sub>∞</sub> en líneas rectas; cerca de la sección las líneas de corriente se curvan y se juntan. Las fuerzas vienen de cómo cambia la presión donde eso ocurre.`,
    facts: () => [["rapidez de la corriente libre", `${M.AIRSPEED} m/s`], ["ángulo de ataque", `${f(M.WIND.alpha * 180 / Math.PI, 0)}°`], ['frame', "el del ala: el aire se mueve, el ala está quieta"]] },
  isa: { text: `La temperatura baja de forma lineal en la troposfera y se mantiene constante por encima de 11 km. La presión baja porque cada capa carga el peso del aire que tiene encima; la densidad se obtiene de <i>p</i> = ρ<i>RT</i>.`,
    facts: s => { const a = M.isa(M.climbH(s.c)); return [['altitude', `${f(a.h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ['p', `${g(a.p)} Pa`], ['ρ', `${f(a.rho, 4)} kg/m³ = ${f(a.rho / M.SL.rho * 100, 1)}% del nivel del mar`]]; } },
  pitot: { text: `El orificio de la nariz ve el aire llevado al reposo: presión total. Los orificios laterales ven la presión propia de la corriente. El manómetro entre ellos sostiene una columna de agua cuyo peso equilibra la diferencia, ½ρ<i>V</i>².`,
    facts: s => { const v = M.pitotV(s.c), qq = M.qAt(v); return [["rapidez V", `${f(v, 1)} m/s`], ["q = ½ρV²", `${g(qq)} Pa`], ["columna de agua Δh = q/(ρ_w g)", `${f(M.dhWater(qq) * 100, 2)} cm`], ["de vuelta a la rapidez √(2q/ρ)", `${f(M.vFromQ(qq), 1)} m/s`]]; } },
  mach: { text: `La rapidez del sonido sigue a la temperatura: baja con ella en la troposfera y se queda constante por encima. La rapidez del jet es fija, así que su número de Mach sube con la altitud.`,
    facts: s => { const h = M.machH(s.c), a = M.isa(h); return [['altitude', `${f(h / 1000, 2)} km`], ['T', `${f(a.T, 2)} K`], ["a = √(γRT)", `${f(a.a, 1)} m/s`], ["M = V/a", f(M.MACH.V / a.a, 3)]]; } },
  re: { text: `Misma forma, mismo aire, misma rapidez; solo cambia el tamaño, así que <i>Re</i> cambia diez veces. Para que el flujo del modelo sea de verdad el del ala, aumenta ρ (o baja μ) diez veces, no la rapidez, que cambiaría el número de Mach.`,
    facts: () => [["tamaño real: ρVc/μ", `${f(M.RE_FULL / 1e6, 2)} × 10⁶`], ["modelo: ρVc/μ", `${f(M.RE_MODEL / 1e6, 3)} × 10⁶`], ["rapidez para igualar", `${M.V_MATCH} m/s (M ${f(M.M_MATCH, 2)})`], ["densidad para igualar", `${M.P_MATCH} × la del nivel del mar`]] },
};
