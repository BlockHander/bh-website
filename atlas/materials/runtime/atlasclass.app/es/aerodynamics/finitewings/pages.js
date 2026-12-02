// Chapter 4, page by page: finite wings. Tip vortices, downwash and induced drag, the spanwise lift, aspect ratio and
// the finite-wing lift slope. Every number from model.js (Prandtl's lifting-line theory, solved there).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const F = M.FLIGHT;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Alas finitas", sub: "lo que pasa en las puntas",
    body: `
      <p class="lede">El perfil del Capítulo 2 era una rebanada de un ala sin extremos. Un ala real termina, y en sus puntas la presión más alta bajo el ala se derrama hacia la parte superior, de menor presión.</p>
      <p>Ese derrame, arrastrado corriente abajo, se enrolla en un par de <b>vórtices de punta</b>: aire que gira hacia arriba fuera de cada punta y hacia abajo por dentro. Se quedan detrás de todo avión por kilómetros, tan fuertes que el control de tránsito aéreo separa a los aviones que van detrás de los más pesados para dejar que se disipen.</p>
      <p>La circulación que da sustentación a una sección de ala no puede terminar sin más en la punta: una línea de vórtice no puede detenerse en el aire (teorema de Helmholtz). La teoría de la línea sustentadora imagina el ala como un <b>vórtice ligado</b> a lo largo de la envergadura que se dobla hacia atrás en cada punta en los vórtices de estela, una herradura.</p>
      <p class="hintline">Los puntos azules viajan con los dos vórtices corriente abajo. Haz clic en el ala para ver sus números.</p>`,
    cam: { target: at('vortex', 2.4, 1.0, 0), az: -38, el: 22, dist: 23 }, lit: 'vortex', scene: 'vortex', look: {},
    fig: "Un ala que deja sus vórtices de punta",
  },
  {
    kicker: '4.1', title: "Corriente descendente y resistencia inducida", sub: "el precio de la sustentación en un ala finita",
    body: `
      <p class="lede">Los vórtices de estela empujan hacia abajo el aire en el ala: la <b>corriente descendente</b> <i>w</i>. Cada sección encuentra entonces un <b>viento relativo local</b> inclinado hacia abajo por el <b>ángulo inducido</b> α<sub><i>i</i></sub> ≈ <i>w</i>/<i>V</i><sub>∞</sub>, y ve un ángulo de ataque efectivo menor:</p>
      <div class="eq">${tex(String.raw`\alpha_\text{eff} = \alpha - \alpha_i`)}</div>
      <p>Su sustentación es perpendicular a ese viento local, así que se inclina hacia atrás en α<sub><i>i</i></sub>. Medida respecto a la corriente libre, tiene una parte hacia atrás: la <b>resistencia inducida</b>, una resistencia que existe solo porque el ala produce sustentación con una envergadura finita.</p>
      <div class="eq">${tex(String.raw`D_i \approx L\,\alpha_i, \qquad C_{D,i} = \frac{C_L^2}{\pi e\, AR}`)}</div>
      <p>Un avión de ${f(F.W / 1000, 0)} kN con un ala de ${M.RECT.b} m por ${M.RECT.c} m a ${F.V} m/s (nivel del mar) vuela con <i>C<sub>L</sub></i> = ${f(F.CL, 3)}. El ángulo inducido es de unos ${f(F.ai / M.DEG, 2)}°, la corriente descendente ronda ${f(F.w, 1)} m/s y la resistencia inducida es ${f(F.Di, 0)} N.</p>
      <p class="hintline">Vista lateral de una sección. Los ángulos están dibujados cinco veces más grandes de lo que son.</p>`,
    cam: { target: at('downwash', -1.0, 1.9), az: 0, el: 4, dist: 14 }, lit: 'downwash', scene: 'downwash', look: {},
    fig: "Sustentación inclinada hacia atrás por la corriente descendente",
  },
  {
    kicker: '4.2', title: "Sustentación a lo largo de la envergadura", sub: "el ideal elíptico",
    body: `
      <p class="lede">La sustentación cae a cero en cada punta y alcanza su máximo en el centro. Cómo se reparte a lo largo de la envergadura fija la corriente descendente, y esta fija la resistencia inducida.</p>
      <p>Prandtl demostró que, para una envergadura y una sustentación dadas, la resistencia inducida es mínima cuando la sustentación se reparte de forma <b>elíptica</b>. Entonces la corriente descendente es la misma a lo largo de toda la envergadura, y</p>
      <div class="eq">${tex(String.raw`\alpha_i = \frac{C_L}{\pi AR}, \qquad C_{D,i} = \frac{C_L^2}{\pi AR}\quad (e = 1)`)}</div>
      <p>Un ala sin torsión con forma en planta elíptica lo logra. Cualquier otra forma tiene una <b>eficiencia de envergadura</b> <i>e</i> &lt; 1. La teoría de la línea sustentadora, resuelta para estas dos alas de la misma envergadura y área, da:</p>
      <table class="data">
        <tr><th>forma en planta</th><th><i>e</i></th><th><i>C<sub>L</sub></i> con α − α<sub>L0</sub> = ${f(M.ALPHA / M.DEG, 0)}°</th></tr>
        <tr><td>elíptica</td><td>${f(M.ell.e, 3)}</td><td>${f(M.ell.CL, 3)}</td></tr>
        <tr><td>rectangular, <i>AR</i> ${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(M.rect.CL, 3)}</td></tr>
      </table>
      <p>El rectángulo pierde poco. Dar conicidad a un ala logra casi todo el beneficio de la elipse y es mucho más fácil de construir.</p>
      <p class="hintline">Barras rojas: sustentación por unidad de envergadura. Flechas azules: corriente descendente, incluso bajo la elipse, más fuerte en las puntas del rectángulo.</p>`,
    cam: { target: at('distribution', 0, 1.9), az: -10, el: 24, dist: 18 }, lit: 'distribution', scene: 'distribution', look: {},
    fig: "Alas elíptica y rectangular",
  },
  {
    kicker: '4.3', title: "Relación de aspecto", sub: "alas largas y esbeltas",
    body: `
      <p class="lede">La <b>relación de aspecto</b> mide qué tan larga y esbelta es un ala: envergadura al cuadrado entre el área.</p>
      <div class="eq">${tex(String.raw`AR = \frac{b^2}{S}`)}</div>
      <p>La resistencia inducida varía como 1/<i>AR</i>: repartir la misma sustentación en una envergadura mayor empuja más aire hacia abajo con más suavidad. Dos alas rectangulares de la misma área de ${f(M.rect.S, 0)} m²:</p>
      <table class="data">
        <tr><th></th><th><i>AR</i></th><th><i>e</i></th><th><i>D<sub>i</sub></i> a ${F.V} m/s, ${f(F.W / 1000, 0)} kN</th></tr>
        <tr><td>${M.RECT.b} m × ${M.RECT.c} m</td><td>${f(M.rect.AR, 2)}</td><td>${f(M.rect.e, 3)}</td><td>${f(F.Di, 0)} N</td></tr>
        <tr><td>${M.GLIDER.b} m × ${M.GLIDER.c} m</td><td>${f(M.glider.AR, 0)}</td><td>${f(M.glider.e, 3)}</td><td>${f(F.DiG, 0)} N</td></tr>
      </table>
      <p>Por eso los planeadores de alto desempeño tienen relaciones de aspecto de 20 o más, y por eso la resistencia inducida importa más a baja rapidez, donde <i>C<sub>L</sub></i> es alto. Las aletillas (winglets) recuperan parte del mismo beneficio sin la envergadura adicional.</p>`,
    cam: { target: at('aspect', 0.5, 2.3), az: -4, el: 5, dist: 22 }, lit: 'aspect', scene: 'aspect', look: {},
    fig: "Misma área, distinta relación de aspecto",
  },
  {
    kicker: '4.4', title: "La pendiente de sustentación del ala finita", sub: "un ala sustenta menos que su perfil",
    body: `
      <p class="lede">Como la corriente descendente se come parte del ángulo de ataque, un ala finita necesita un ángulo mayor que su perfil para la misma sustentación. Su pendiente de sustentación <i>a</i> es menor que la del perfil, <i>a</i><sub>0</sub>:</p>
      <div class="eq">${tex(String.raw`a = \frac{a_0}{1 + \dfrac{a_0}{\pi e\, AR}}`)}</div>
      <p>Para un ala elíptica de <i>AR</i> ${f(M.RECT.b / M.RECT.c, 2)}, es ${f(M.slopeFormula(6.25), 2)} por radián frente a 2π = ${f(M.A0, 2)}. La teoría de la línea sustentadora para alas rectangulares da:</p>
      <table class="data">
        <tr><th><i>AR</i></th><th><i>a</i> (por radián)</th><th>por grado</th></tr>
        ${M.SLOPES.map(s => `<tr><td>${s.AR}</td><td>${f(s.ll, 2)}</td><td>${f(s.ll * M.DEG, 4)}</td></tr>`).join('')}
        <tr><td>∞ (el perfil)</td><td>${f(M.A0, 2)}</td><td>${f(M.A0 * M.DEG, 4)}</td></tr>
      </table>
      <p>Las alas de baja relación de aspecto (cazas, alas voladoras) necesitan ángulos altos para sustentar; los aviones de pasajeros y los planeadores se acercan a la pendiente de sus perfiles.</p>`,
    cam: { target: at('slope', 0.35, 2.3), az: -4, el: 4, dist: 14.5 }, lit: 'slope', scene: 'slope', look: {},
    fig: "Pendientes de sustentación de alas finitas",
  },
];

export const PLATES = {
  vortex: { text: `Debajo del ala la presión es mayor que arriba. En cada punta el aire se derrama de abajo hacia arriba; detrás del ala ese derrame se enrolla en dos vórtices que giran en sentidos opuestos y se hunden lentamente al alejarse.`,
    facts: () => [["rotación, vista desde atrás", "hacia arriba fuera de cada punta, hacia abajo por dentro"], ["lo que transportan", "la circulación del ala, hacia la estela"], ["lo que cuestan", "resistencia inducida"]] },
  downwash: { text: `La corriente libre más la corriente descendente es el viento que cada sección encuentra en realidad. La sustentación es perpendicular a él, así que se inclina hacia atrás; su parte hacia atrás es la resistencia inducida.`,
    facts: () => [['C_L', f(F.CL, 3)], ["α_i ≈ C_L/(π AR)", `${f(F.ai / M.DEG, 2)}°`], ["corriente descendente w", `${f(F.w, 2)} m/s`], ['C_D,i', f(F.CDi, 5)], ['D_i', `${f(F.Di, 0)} N`]] },
  distribution: { text: `La teoría de la línea sustentadora sustituye el ala por un vórtice cuya intensidad Γ varía a lo largo de la envergadura; cada cambio en Γ desprende un vórtice de estela, y juntos producen la corriente descendente. Una Γ elíptica da la misma corriente descendente en todas partes.`,
    facts: () => [["elíptica: e", f(M.ell.e, 4)], ["rectangular: e", f(M.rect.e, 4)], ["rectangular: corriente descendente en la punta / en el centro", f(M.rect.w(M.RECT.b / 2 * 0.98) / M.rect.w(0), 2)], ["misma envergadura, misma área", `${M.RECT.b} m, ${f(M.rect.S, 0)} m²`]] },
  aspect: { text: `Ambas curvas son parábolas, C_L²/(π e AR); la del ala larga es unas cuatro veces menos pronunciada. El avión ligero vuela con C_L ≈ ${f(F.CL, 2)}; si reduces la rapidez o giras, C_L, y con él la resistencia inducida, sube rápido.`,
    facts: s => { const CL = M.arCL(s.c); return [['C_L', f(CL, 3)], [`C_D,i, AR ${f(M.rect.AR, 2)}`, f(M.cdi(CL, M.rect.e, M.rect.AR), 5)], [`C_D,i, AR ${f(M.glider.AR, 0)}`, f(M.cdi(CL, M.glider.e, M.glider.AR), 5)]]; } },
  slope: { text: `Cada línea es el C_L de un ala rectangular contra su ángulo, según la teoría de la línea sustentadora. El punto rojo recorre la línea de AR 6.25; la línea gris es el perfil mismo.`,
    facts: s => { const a = M.slopeA(s.c), ll = M.SLOPES.find(x => x.AR === 6.25).ll; return [["α − α_L0", `${f(a / M.DEG, 1)}°`], ["C_L del ala (AR 6.25)", f(ll * a, 3)], ["c_l del perfil", f(M.A0 * a, 3)]]; } },
};
