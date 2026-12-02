// Chapter 6, page by page: airplane performance. The four forces, the drag polar and the best lift-to-drag ratio,
// drag against speed, gliding, and turns and the stall. Every number from model.js (a hypothetical light airplane).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const A = M.AC, G = M.GLIDE;
const kt = v => v * 3600 / 1852;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Desempeño del avión", sub: "las cuatro fuerzas",
    body: `
      <p class="lede">Todo lo anterior se reúne en cuatro fuerzas sobre el avión completo: la <b>sustentación</b>, el <b>peso</b>, el <b>empuje</b> y la <b>resistencia</b>. En vuelo estable y nivelado se equilibran por pares:</p>
      <div class="eq">${tex(String.raw`L = W, \qquad T = D`)}</div>
      <p>Este capítulo sigue a un avión hipotético de cuatro plazas: ${f(A.W / 1000, 0)} kN, con el ala de ${A.b} m por ${f(A.S / A.b, 1)} m del Capítulo 4 (<i>S</i> = ${A.S} m², <i>AR</i> = ${f(A.AR, 2)}). En crucero a ${A.Vcr} m/s al nivel del mar necesita solo ${f(A.Dcr, 0)} N de empuje para sostener ${f(A.W / 1000, 0)} kN: una relación sustentación-resistencia de ${f(A.W / A.Dcr, 1)}.</p>
      <p>El desempeño pregunta qué se sigue de esos equilibrios: qué tan lento puede volar, qué tan lejos planea, qué tan cerrado gira.</p>
      <p class="hintline">El empuje y la resistencia están dibujados 5 veces más grandes que la sustentación y el peso.</p>`,
    cam: { target: at('forces', 0, 2.2, 0), az: -24, el: 14, dist: 23 }, lit: 'forces', scene: 'forces', look: {},
    fig: "Crucero nivelado a 50 m/s",
  },
  {
    kicker: '6.1', title: "La polar de resistencia", sub: "la mejor relación sustentación-resistencia",
    body: `
      <p class="lede">El coeficiente de resistencia del avión completo es una parte que no depende de la sustentación (fricción superficial y resistencia de presión, Capítulo 3) más la resistencia inducida del Capítulo 4:</p>
      <div class="eq">${tex(String.raw`C_D = C_{D,0} + K C_L^2, \qquad K = \frac{1}{\pi e\, AR}`)}</div>
      <p>Para el avión completo la eficiencia <i>e</i> es menor que la del ala sola, porque el fuselaje y la cola estropean la distribución de sustentación. Aquí <i>C<sub>D</sub></i><sub>,0</sub> = ${A.CD0} y <i>e</i> = ${A.e}, valores típicos de un avión de entrenamiento de tren fijo, de modo que <i>K</i> = ${f(A.K, 4)}.</p>
      <p>Una línea desde el origen hasta un punto de la polar tiene pendiente <i>C<sub>L</sub></i>/<i>C<sub>D</sub></i> = <i>L</i>/<i>D</i>. La más inclinada solo toca la curva, donde las dos partes de la resistencia son iguales:</p>
      <div class="eq">${tex(String.raw`C_{L} = \sqrt{\frac{C_{D,0}}{K}}, \qquad \left(\frac{L}{D}\right)_\text{max} = \frac{1}{2\sqrt{K\,C_{D,0}}}`)}</div>
      <p>Para este avión eso es <i>C<sub>L</sub></i> = ${f(A.CLmd, 3)} y (<i>L</i>/<i>D</i>)<sub>máx</sub> = ${f(A.LDmax, 1)}. Los aviones de pasajeros llegan a 17 a 20, y los mejores planeadores a 50 o más.</p>`,
    cam: { target: at('polar', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'polar', scene: 'polar', look: {},
    fig: "La polar de resistencia y su tangente",
  },
  {
    kicker: '6.2', title: "Resistencia contra rapidez", sub: "la rapidez de resistencia mínima",
    body: `
      <p class="lede">En vuelo nivelado la sustentación debe igualar el peso a cualquier rapidez. Si vuelas más lento, el ala necesita un <i>C<sub>L</sub></i> mayor, así que la resistencia inducida sube; si vuelas más rápido, la resistencia parásita sube con la presión dinámica:</p>
      <div class="eq">${tex(String.raw`D = \tfrac12 \rho V^2 S\, C_{D,0} + \frac{K W^2}{\tfrac12 \rho V^2 S}`)}</div>
      <p>La primera parte crece como <i>V</i>², la segunda baja como 1/<i>V</i>². Su suma es mínima donde son iguales, en la mejor <i>L</i>/<i>D</i>:</p>
      <div class="eq">${tex(String.raw`V_\text{md} = \sqrt{\frac{2W}{\rho S}}\left(\frac{K}{C_{D,0}}\right)^{1/4}`)}</div>
      <p>Para este avión al nivel del mar, <i>V</i><sub>md</sub> = ${f(A.Vmd, 1)} m/s y la resistencia ahí es ${f(A.Dmin, 0)} N, el peso entre ${f(A.LDmax, 1)}. Por debajo de esa rapidez, volar más lento exige <i>más</i> empuje: la <b>región de mando invertido</b>, que los pilotos encuentran en una aproximación final lenta.</p>
      <p class="hintline">El avión entra en pérdida a ${f(A.Vs, 1)} m/s, el borde izquierdo de la curva (6.4).</p>`,
    cam: { target: at('drag', 0, 2.4), az: 0, el: 4, dist: 17 }, lit: 'drag', scene: 'drag', look: {},
    fig: "Resistencia parásita, inducida y total",
  },
  {
    kicker: '6.3', title: "Planeo", sub: "qué tan lejos, con el motor apagado",
    body: `
      <p class="lede">Con el motor apagado, el avión cambia altura por rapidez. La atracción de la gravedad a lo largo de la trayectoria equilibra la resistencia, y el resto del peso lo sostiene la sustentación:</p>
      <div class="eq">${tex(String.raw`D = W\sin\gamma, \quad L = W\cos\gamma \quad\Rightarrow\quad \tan\gamma = \frac{1}{L/D}`)}</div>
      <p>El ángulo de planeo depende solo de <i>L</i>/<i>D</i>, no del peso. El planeo más plano es con (<i>L</i>/<i>D</i>)<sub>máx</sub>: γ = ${f(A.gamma / M.DEG, 1)}°, así que desde ${f(G.h / 1000, 0)} km de altura este avión puede planear ${f(G.dist / 1000, 1)} km, volando a unos ${f(A.Vmd, 0)} m/s y descendiendo ${f(A.sink, 1)} m/s.</p>
      <p>Un avión más pesado planea con el mismo ángulo, solo que más rápido. En 2001, un Airbus A330 que se quedó sin combustible sobre el Atlántico (Air Transat 236) planeó unos 120 km hasta aterrizar en las Azores.</p>
      <p class="hintline">Dibujado con el ángulo real. La resistencia está dibujada 5 veces más grande.</p>`,
    cam: { target: at('glide', 0, 1.2), az: -8, el: 14, dist: 30 }, lit: 'glide', scene: 'glide', look: {},
    fig: "Un planeo con la mejor relación sustentación-resistencia",
  },
  {
    kicker: '6.4', title: "Rapidez de pérdida y giros", sub: "por qué un giro cerrado entra antes en pérdida",
    body: `
      <p class="lede">Lo más lento que puede volar el avión es donde el ala alcanza <i>C<sub>L,</sub></i><sub>máx</sub> (Capítulo 2). Con <i>C<sub>L,</sub></i><sub>máx</sub> = ${A.CLmax} en configuración limpia:</p>
      <div class="eq">${tex(String.raw`V_s = \sqrt{\frac{2W}{\rho S\, C_{L,\max}}}`)}</div>
      <p>que es ${f(A.Vs, 1)} m/s (${f(kt(A.Vs), 0)} nudos) al nivel del mar. Los flaps aumentan <i>C<sub>L,</sub></i><sub>máx</sub> para aterrizar más despacio.</p>
      <p>Para girar, el avión se inclina un ángulo φ. La sustentación se inclina hacia adentro; su parte vertical debe seguir sosteniendo el peso, así que la sustentación crece hasta <i>n</i> veces el peso, el <b>factor de carga</b>, y la rapidez de pérdida crece con él:</p>
      <div class="eq">${tex(String.raw`n = \frac{L}{W} = \frac{1}{\cos\phi}, \qquad V_{s,\text{turn}} = V_s\sqrt{n}, \qquad R = \frac{V^2}{g\tan\phi}`)}</div>
      <table class="data">
        <tr><th>alabeo φ</th><th><i>n</i></th><th>rapidez de pérdida</th><th>radio a ${M.TURN.V} m/s</th></tr>
        ${M.TURN_TABLE.map(r => `<tr><td>${r.d}°</td><td>${f(r.n, 2)}</td><td>${f(r.Vs, 1)} m/s</td><td>${r.d ? `${f(r.R, 0)} m` : 'straight'}</td></tr>`).join('')}
      </table>
      <p>A 60° el ala soporta el doble del peso y entra en pérdida ${f((Math.SQRT2 - 1) * 100, 0)}% más rápido, por eso un giro cerrado a baja rapidez es peligroso.</p>`,
    cam: { target: at('turn', 0, 2.0), az: -14, el: 28, dist: 19 }, lit: 'turn', scene: 'turn', look: {},
    fig: "Un giro inclinado",
  },
];

export const PLATES = {
  forces: { text: `La sustentación y el peso son unas ${f(A.W / A.Dcr, 0)} veces mayores que el empuje y la resistencia. Esa razón, L/D, es en lo que gira el resto del capítulo.`,
    facts: () => [["peso = sustentación", `${f(A.W, 0)} N`], ["empuje = resistencia a 50 m/s", `${f(A.Dcr, 0)} N`], ["C_L en crucero", f(M.CLat(A.Vcr), 3)], ["L/D en crucero", f(A.W / A.Dcr, 1)]] },
  polar: { text: `Cada punto de la curva es el avión con un coeficiente de sustentación, es decir, a una rapidez. La línea roja va del origen hasta él; su pendiente es L/D. La línea azul es la más inclinada que aún toca la curva.`,
    facts: s => { const CL = M.polarCL(s.c); return [['C_L', f(CL, 3)], ['C_D', f(M.CD(CL), 4)], ['L/D', f(CL / M.CD(CL), 2)], ["mejor L/D", `${f(A.LDmax, 2)} con C_L ${f(A.CLmd, 3)}`]]; } },
  drag: { text: `La resistencia parásita sube como V²; la inducida baja como 1/V². El total rojo tiene su mínimo donde se cruzan.`,
    facts: s => { const v = M.dragV(s.c); return [['V', `${f(v, 1)} m/s`], ['C_L', f(M.CLat(v), 3)], ['parasite', `${f(M.Dpar(v), 0)} N`], ['induced', `${f(M.Dind(v), 0)} N`], ['total', `${f(M.Dtot(v), 0)} N`]]; } },
  glide: { text: `Sin empuje, el peso que se inclina a lo largo de la trayectoria es lo que jala al avión hacia adelante contra su resistencia.`,
    facts: () => [["mejor L/D", f(A.LDmax, 2)], ["ángulo de planeo γ", `${f(A.gamma / M.DEG, 2)}°`], ["rapidez de mejor planeo", `${f(A.Vmd, 1)} m/s`], ["razón de descenso", `${f(A.sink, 2)} m/s`], [`desde ${f(G.h, 0)} m`, `${f(G.dist / 1000, 2)} km`]] },
  turn: { text: `La sustentación roja se inclina con las alas. Su parte vertical equilibra el peso en tinta; su parte hacia adentro, en azul, es la fuerza que hace girar al avión.`,
    facts: s => { const phi = M.bankAt(s.c), n = M.nOf(phi); return [["alabeo φ", `${f(phi / M.DEG, 1)}°`], ["factor de carga n", f(n, 3)], ["rapidez de pérdida", `${f(A.Vs * Math.sqrt(n), 1)} m/s`], ["radio a 50 m/s", `${f(M.radius(M.TURN.V, phi), 0)} m`]]; } },
};
