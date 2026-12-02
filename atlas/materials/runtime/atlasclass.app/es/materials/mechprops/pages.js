// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { SC } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const sciT = (x, n = 3) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const E1 = M.EX1, E2 = M.EX2, S = M.ST, D = M.DES, H = M.HB;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Propiedades mecánicas", sub: "esfuerzo, deformación y el ensayo de tracción",
    body: `
      <p class="lede">¿Qué tan rígido es un material, cuánta carga aguanta antes de doblarse para siempre, cuánta antes de romperse y cuánto se estira en el camino? Un solo ensayo responde las cuatro preguntas.</p>
      <p>En un <b>ensayo de tracción</b>, una barra redonda se sujeta por ambos extremos y se jala a velocidad constante mientras la máquina registra la fuerza y el alargamiento. La figura corre uno: la barra se alarga de manera uniforme, luego se adelgaza en un punto, un <b>cuello</b>, y se rompe ahí. A su lado se traza el registro como una <b>curva esfuerzo–deformación</b> (roja).</p>
      <p>Este capítulo define el esfuerzo y la deformación, y luego lee la curva: la recta elástica y su módulo, el estrechamiento lateral de la razón de Poisson, el esfuerzo de fluencia y la resistencia a la tracción, la ductilidad, la resiliencia y la tenacidad, el esfuerzo real, la dureza y, por último, cómo los diseñadores convierten resultados de ensayo dispersos en un esfuerzo de trabajo seguro.</p>`,
    cam: { target: [SC.tensile + 1, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'sscurve', look: {}, scene: 'tensile',
    fig: "Un ensayo de tracción",
  },
  {
    kicker: '3.1', title: "Esfuerzo y deformación", sub: "carga por área, alargamiento por longitud",
    body: `
      <p class="lede">Una barra gruesa soporta más que una delgada, y una barra larga se estira más que una corta con la misma carga. Al dividir entre el tamaño se obtienen propiedades del material mismo.</p>
      <p>El <b>esfuerzo ingenieril</b> es la fuerza entre la sección transversal original, y la <b>deformación ingenieril</b>, el cambio de longitud entre la longitud original:</p>
      <div class="eq">${tex(String.raw`\sigma = \frac{F}{A_0},\qquad \varepsilon = \frac{l_i - l_0}{l_0} = \frac{\Delta l}{l_0}`)}</div>
      <p>El esfuerzo se mide en pascales; 1 MPa = 10<sup>6</sup> N/m<sup>2</sup> = 1 N/mm<sup>2</sup>. La deformación no tiene unidades; a menudo se da en porcentaje.</p>
      <p>La figura muestra tres formas de cargar un cubo. La <b>tracción</b> lo estira; la <b>compresión</b> es lo mismo con la fuerza invertida, un esfuerzo negativo. En el <b>cortante</b> (rojo) las fuerzas son paralelas a las caras: el <b>esfuerzo cortante</b> es τ = <i>F</i>/<i>A</i><sub>0</sub> sobre la cara en la que actúan, y la <b>deformación cortante</b> es γ = tan θ, la tangente del ángulo que se inclina el cubo. Torcer un eje (<b>torsión</b>) también es cortante.</p>`,
    cam: { target: [SC.loads, 0.4, 0], az: 8, el: 12, dist: 30 }, lit: 'shear', look: {}, scene: 'loads',
    fig: "Tracción, compresión y cortante",
  },
  {
    kicker: '3.2', title: "Deformación elástica", sub: "La ley de Hooke y el módulo",
    body: `
      <p class="lede">Con deformaciones pequeñas, la mayoría de los metales cumplen la <b>ley de Hooke</b>: el esfuerzo es proporcional a la deformación, y la barra recupera su forma por completo al descargarla.</p>
      <div class="eq">${tex(String.raw`\sigma = E\varepsilon`)}</div>
      <p><i>E</i> es el <b>módulo de elasticidad</b>, o módulo de Young: la pendiente de la recta elástica, la rigidez del material. Viene de los enlaces: cuanto más empinada es la curva de fuerza contra separación en <i>r</i><sub>0</sub> (capítulo 1), mayor es <i>E</i>.</p>
      <table class="data"><tr><th>metal</th><th><i>E</i> (GPa)</th><th><i>G</i> (GPa)</th><th>ν</th></tr>
        ${M.MODULI.map(([n, e, g, nu]) => `<tr><td>${n}</td><td>${e}</td><td>${g}</td><td>${nu.toFixed(2)}</td></tr>`).join('')}</table>
      <p>La figura carga barras de acero, cobre y aluminio con los mismos ${M.ELAST.sigma} MPa: el aluminio, con un tercio del módulo del acero, se estira tres veces más.</p>
      <p><b>Ejemplo.</b> Una barra de cobre de ${E1.L0} mm de largo se jala hasta ${E1.sigma} MPa, dentro de su intervalo elástico. Su alargamiento:</p>
      <div class="eq">${tex(String.raw`\Delta l = \frac{\sigma l_0}{E} = \frac{(${E1.sigma}\ \text{MPa})(${E1.L0}\ \text{mm})}{${E1.E}\times10^{3}\ \text{MPa}} = ${f(M.EX1_DL)}\ \text{mm}`)}</div>`,
    cam: { target: [SC.elastic + 1.5, 0, 0], az: 0, el: 4, dist: 38 }, lit: 'e_aluminum', look: {}, scene: 'elastic',
    fig: "Tres módulos bajo un mismo esfuerzo",
  },
  {
    kicker: '3.3', title: "Razón de Poisson", sub: "al estirarla, se adelgaza",
    body: `
      <p class="lede">Estira una barra y se estrecha. El cociente entre la deformación lateral y la deformación longitudinal es la <b>razón de Poisson</b>:</p>
      <div class="eq">${tex(String.raw`\nu = -\frac{\varepsilon_x}{\varepsilon_z}`)}</div>
      <p>El signo menos hace que ν sea positiva: ε<sub><i>x</i></sub> es negativa en tracción. La mayoría de los metales tienen ν entre cerca de 0.25 y 0.35. En un material isótropo el módulo de cortante se obtiene de <i>E</i> y ν:</p>
      <div class="eq">${tex(String.raw`G = \frac{E}{2(1+\nu)}`)}</div>
      <p><b>Ejemplo.</b> Un cilindro de latón de ${E2.d0} mm de diámetro se jala a lo largo de su eje hasta que su diámetro se reduce ${f(-E2.dd * 1000, 1)} µm. Latón: ν = ${E2.nu}, <i>E</i> = ${E2.E} GPa. ¿Qué fuerza se aplica?</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\varepsilon_x &= \frac{${sciT(E2.dd, 2)}}{${E2.d0}} = ${sciT(E2.ex, 2)}\\ \varepsilon_z &= -\frac{\varepsilon_x}{\nu} = ${sciT(E2.ez, 3)}\\ \sigma &= E\varepsilon_z = (${E2.E}\times10^{3})(${sciT(E2.ez, 3)}) = ${f(E2.sigma, 1)}\ \text{MPa}\\ F &= \sigma\,\frac{\pi d_0^2}{4} = ${f(E2.F, 0)}\ \text{N}\end{aligned}`)}</div>
      <p>La figura dibuja las deformaciones 200 veces más grandes que en la realidad; a escala real el cambio es invisible.</p>`,
    cam: { target: [SC.poisson, 0, 0], az: 16, el: 12, dist: 24 }, lit: 'lateral', look: {}, scene: 'poisson',
    fig: "Alargamiento y estrechamiento",
  },
  {
    kicker: '3.4', title: "Deformación plástica", sub: "esfuerzo de fluencia y resistencia a la tracción",
    body: `
      <p class="lede">Pasado cierto punto, la barra ya no recupera su forma. Esa deformación permanente, <b>plástica</b>, es la de átomos que se deslizan hacia nuevos vecinos, llevados por las dislocaciones (capítulo 2).</p>
      <p>El paso de elástico a plástico es gradual en la mayoría de los metales, así que el <b>esfuerzo de fluencia</b> σ<sub><i>y</i></sub> se define por convención: se traza una recta de pendiente <i>E</i> que parte de ε = 0.002 (el <b>desplazamiento de 0.2%</b>, azul en el recuadro de la derecha, que amplía el primer 1% de deformación) y se lee dónde corta la curva. Para este acero hipotético, σ<sub><i>y</i></sub> = ${f(M.SY, 0)} MPa.</p>
      <p>A medida que crece la deformación plástica, el metal se hace más resistente (<b>endurecimiento por deformación</b>, capítulo 4) y el esfuerzo sigue subiendo hasta un máximo, la <b>resistencia a la tracción</b>: aquí TS = ${f(M.SU, 0)} MPa con ε = ${f(M.EU)}. Ahí la barra empieza a formar un cuello. Todo el alargamiento posterior se concentra en el cuello, la carga que puede soportar disminuye, y se fractura con ε = ${f(S.ef)}.</p>
      <p>El diseño usa el esfuerzo de fluencia: una pieza que fluye ya falló en su trabajo. La resistencia a la tracción es lo máximo que puede soportar una estructura antes de empezar a deshacerse.</p>`,
    cam: { target: [SC.curve + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'yield', look: {}, scene: 'curve',
    fig: "Cómo leer la curva esfuerzo–deformación",
  },
  {
    kicker: '3.5', title: "Ductilidad, resiliencia y tenacidad", sub: "qué tanto se deforma y cuánta energía absorbe",
    body: `
      <p class="lede">La <b>ductilidad</b> es cuánta deformación plástica soporta un material antes de romperse. Se reporta de dos maneras:</p>
      <div class="eq">${tex(String.raw`\%\text{EL} = \frac{l_f - l_0}{l_0}\times100,\qquad \%\text{RA} = \frac{A_0 - A_f}{A_0}\times100`)}</div>
      <p>Para este acero, %EL = ${f(M.PCT_EL, 0)}% (la deformación plástica en la fractura). Una probeta de ${M.RA.d0} mm de diámetro que se rompe con un cuello de ${f(M.RA.df, 1)} mm tiene %RA = ${f(M.PCT_RA, 0)}%. Un material con menos de cerca de 5% de alargamiento se llama <b>frágil</b>.</p>
      <p>La <b>resiliencia</b> (rojo, en el recuadro) es la energía que un material absorbe elásticamente y devuelve al descargarse, el área bajo la parte elástica:</p>
      <div class="eq">${tex(String.raw`U_r = \frac{\sigma_y^2}{2E} = \frac{(${f(M.SY, 0)})^2}{2(${S.E / 1000}\times10^{3})} = ${f(M.RESIL, 3)}\ \text{MJ/m}^3`)}</div>
      <p>La <b>tenacidad</b> (azul) es la energía hasta la fractura, el área completa bajo la curva: ${f(M.TOUGH, 0)} MJ/m<sup>3</sup> para este acero. La cerámica hipotética que está a su lado es casi igual de resistente, pero se rompe con casi nada de área bajo su recta: ${f(M.BRITTLE_TOUGH, 2)} MJ/m<sup>3</sup>. Los materiales tenaces necesitan resistencia y ductilidad.</p>`,
    cam: { target: [SC.areas + 2.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'tough', look: {}, scene: 'areas',
    fig: "Resiliencia y tenacidad como áreas",
  },
  {
    kicker: '3.6', title: "Esfuerzo y deformación reales", sub: "la carga entre el área que realmente hay",
    body: `
      <p class="lede">El esfuerzo ingenieril divide entre el área original. Después de formarse el cuello, el área real es mucho menor, así que la curva descendente no significa que el metal se esté debilitando; es el cuello que soporta la carga con cada vez menos metal.</p>
      <p>El <b>esfuerzo real</b> usa el área instantánea <i>A<sub>i</sub></i>; la <b>deformación real</b> suma cada pequeño alargamiento sobre la longitud del momento. Antes del cuello, con el volumen conservado,</p>
      <div class="eq">${tex(String.raw`\sigma_T = \frac{F}{A_i} = \sigma(1+\varepsilon),\qquad \varepsilon_T = \ln\frac{l_i}{l_0} = \ln(1+\varepsilon)`)}</div>
      <p>La curva real (roja) sigue subiendo hasta la fractura. En la región plástica hasta el cuello, a menudo se ajusta con la <b>ecuación de Hollomon</b>,</p>
      <div class="eq">${tex(String.raw`\sigma_T = K\varepsilon_T^{\,n}`)}</div>
      <p>donde <i>n</i> es el <b>exponente de endurecimiento por deformación</b>. Este acero tiene <i>K</i> = ${S.K} MPa y <i>n</i> = ${S.n}. El cuello empieza donde ε<sub><i>T</i></sub> = <i>n</i>: en la resistencia a la tracción, el esfuerzo real es ${f(M.SUT, 0)} MPa frente a ${f(M.SU, 0)} MPa ingenieril.</p>`,
    cam: { target: [SC.true, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'truecurve', look: {}, scene: 'true',
    fig: "Esfuerzo real e ingenieril",
  },
  {
    kicker: '3.7', title: "Dureza", sub: "resistencia a una pequeña abolladura",
    body: `
      <p class="lede">La <b>dureza</b> mide la resistencia a la deformación plástica local. Un indentador duro se presiona contra la superficie con una carga fija y se mide el tamaño o la profundidad de la huella: cuanto más pequeña es la huella, más duro es el material. El ensayo es rápido, barato y casi no destruye la pieza.</p>
      <p>En un ensayo <b>Brinell</b> se presiona una bola de ${H.D} mm, normalmente con ${H.P} kg para los aceros, y se mide el diámetro <i>d</i> de la huella:</p>
      <div class="eq">${tex(String.raw`\text{HB} = \frac{2P}{\pi D\left(D - \sqrt{D^2 - d^2}\right)}`)}</div>
      <p>con <i>P</i> en kilogramos y <i>D</i>, <i>d</i> en milímetros. Una huella de ${f(H.d, 1)} mm da HB = ${f(M.HB_VAL, 0)}.</p>
      <p>Los ensayos <b>Rockwell</b> leen la profundidad a partir de una carga menor y una mayor en varias escalas (HRB, HRC); los ensayos de microdureza <b>Vickers</b> y <b>Knoop</b> usan una pirámide de diamante y cargas pequeñas, para capas delgadas o granos individuales.</p>
      <p>La dureza acompaña a la resistencia. Para la mayoría de los aceros, TS (MPa) ≈ ${M.TS_HB} × HB, así que este acero tendría una resistencia a la tracción cercana a ${f(M.TS_HB * M.HB_VAL, 0)} MPa.</p>`,
    cam: { target: [SC.hardness, 1, 0], az: 18, el: 22, dist: 34 }, lit: 'dent', look: {}, scene: 'hardness',
    fig: "Un ensayo de dureza Brinell",
  },
  {
    kicker: '3.8', title: "Variabilidad y diseño", sub: "de ensayos dispersos a un esfuerzo de trabajo seguro",
    body: `
      <p class="lede">Veinte ensayos de tracción de un mismo acero no dan un solo número. Las probetas difieren en detalles diminutos, y también los montajes de ensayo. La figura grafica veinte resultados hipotéticos: media de ${f(M.TEST_MEAN, 0)} MPa, desviación estándar de ${f(M.TEST_SD, 0)} MPa.</p>
      <p>El diseño tiene que prever esa dispersión, cargas mayores de las esperadas y las consecuencias de una falla. Lo hace con un <b>factor de seguridad</b> <i>N</i>, que divide el esfuerzo de fluencia para obtener un <b>esfuerzo de trabajo</b>:</p>
      <div class="eq">${tex(String.raw`\sigma_w = \frac{\sigma_y}{N}`)}</div>
      <p><i>N</i> suele estar entre 1.2 y 4: menor cuando las cargas y los materiales se conocen bien y el peso importa, mayor cuando una falla sería costosa o peligrosa.</p>
      <p><b>Ejemplo.</b> Una varilla de acero con σ<sub><i>y</i></sub> = ${D.sy} MPa debe soportar ${(D.F / 1000).toFixed(0)} kN en tracción con <i>N</i> = ${D.N}. Su diámetro mínimo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\sigma_w &= \frac{${D.sy}}{${D.N}} = ${D.sw}\ \text{MPa}\\ d &= 2\sqrt{\frac{F}{\pi\sigma_w}} = 2\sqrt{\frac{${D.F}\ \text{N}}{\pi(${D.sw}\ \text{N/mm}^2)}} = ${f(D.d, 1)}\ \text{mm}\end{aligned}`)}</div>`,
    cam: { target: [SC.design, 0, 0], az: 0, el: 4, dist: 32 }, lit: 'working', look: {}, scene: 'design',
    fig: "Dispersión de los ensayos y esfuerzo de trabajo",
  },
];

const r0 = x => x.toFixed(0);
export const PLATES = {
  specimen: { text: "Una probeta de tracción redonda: una sección calibrada estrecha entre dos extremos gruesos sujetos por las mordazas. Su volumen se mantiene al estirarse, así que se adelgaza.", facts: s => { const e = M.tensE(M.U(s, 'tensile')); return [['strain', f(e, 3)], ['necking', e > M.EU ? 'yes' : "aún no"]]; } },
  pull: { text: "La fuerza, que separa las dos mordazas a velocidad constante.", facts: s => { const u = M.U(s, 'tensile'), e = M.tensE(u); return [['σ', M.broken(u) ? 'broken' : `${r0(M.sigmaEng(e))} MPa`]]; } },
  sscurve: { text: "El registro del ensayo: esfuerzo ingenieril contra deformación ingenieril, trazado mientras la barra se estira.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ['TS', `${r0(M.SU)} MPa`], ["deformación de fractura", f(S.ef)]] },
  tension: { text: "Tracción: fuerzas que jalan a lo largo del eje. El cubo se alarga y, al conservar su volumen, se estrecha.", facts: () => [['σ', "F/A₀ > 0"]] },
  compression: { text: "Compresión: fuerzas que empujan a lo largo del eje. El esfuerzo y la deformación son negativos.", facts: () => [['σ', "F/A₀ < 0"]] },
  shear: { text: "Cortante: fuerzas iguales y opuestas a lo largo de las caras superior e inferior. El cubo se inclina un ángulo θ.", facts: () => [['τ', 'F/A₀'], ['γ', "tan θ"]] },
  ...Object.fromEntries(M.ELAST.metals.map(n => [`e_${n}`, { text: `${n[0].toUpperCase() + n.slice(1)} bajo ${M.ELAST.sigma} MPa. La deformación es el esfuerzo entre el módulo.`, facts: () => [['E', `${M.mod(n)[1]} GPa`], ['ε', `${(M.elastStrain(n) * 1000).toFixed(2)} × 10⁻³`], ["alargamiento de 1 m", `${(M.elastStrain(n) * 1000).toFixed(2)} mm`]] }])),
  cylinder: { text: "El cilindro de latón del ejemplo. El fantasma es su forma original.", facts: () => [['ν', `${E2.nu}`], ['E', `${E2.E} GPa`]] },
  axial: { text: "La deformación longitudinal, a lo largo de la tracción.", facts: () => [['ε_z', `${(E2.ez * 1e4).toFixed(2)} × 10⁻⁴`]] },
  lateral: { text: "La deformación lateral: el diámetro se reduce ν veces la deformación axial.", facts: () => [['ε_x', `${(E2.ex * 1e4).toFixed(2)} × 10⁻⁴`]] },
  fullcurve: { text: "La curva esfuerzo–deformación ingenieril de un acero de bajo carbono recocido hipotético: elástica, luego plástica con endurecimiento por deformación y después el cuello hasta la fractura.", facts: () => [['E', `${S.E / 1000} GPa`], ["K, n", `${S.K} MPa, ${S.n}`]] },
  yield: { text: "La construcción del desplazamiento de 0.2% en el primer 1% de deformación: una recta de pendiente E desde ε = 0.002 corta la curva en el esfuerzo de fluencia.", facts: () => [['σ_y', `${r0(M.SY)} MPa`], ["con ε", f(M.EY, 4)]] },
  uts: { text: "La resistencia a la tracción: el esfuerzo ingenieril más alto. Aquí empieza el cuello.", facts: () => [['TS', `${r0(M.SU)} MPa`], ["con ε", f(M.EU, 3)]] },
  fracture: { text: "La barra se rompe en el cuello.", facts: () => [['ε_f', f(S.ef)], ['%EL', `${r0(M.PCT_EL)}%`]] },
  tough: { text: "Tenacidad: energía absorbida por volumen hasta la fractura, el área completa bajo la curva.", facts: () => [['toughness', `${r0(M.TOUGH)} MJ/m³`]] },
  resil: { text: "Resiliencia: energía almacenada elásticamente por volumen, recuperada al descargar.", facts: () => [['U_r', `${f(M.RESIL, 3)} MJ/m³`]] },
  brittle: { text: "Una cerámica frágil hipotética: resistente, rígida y elástica hasta la fractura.", facts: () => [['E', `${M.BRITTLE.E / 1000} GPa`], ['strength', `${M.BRITTLE.sf} MPa`], ['toughness', `${f(M.BRITTLE_TOUGH, 2)} MJ/m³`]] },
  eng: { text: "Esfuerzo ingenieril, F/A₀: baja después de la resistencia a la tracción porque el cuello soporta la carga con menos área.", facts: () => [['max', `${r0(M.SU)} MPa`]] },
  truecurve: { text: "Esfuerzo real, F/Aᵢ, contra deformación real: sube todo el tiempo. Después del cuello se dibuja como la ley de Hollomon prolongada.", facts: () => [['K', `${S.K} MPa`], ['n', `${S.n}`], ["σ_T en el cuello", `${r0(M.SUT)} MPa`]] },
  block: { text: "La pieza de ensayo: su superficie debe ser plana y lisa para poder medir la huella.", facts: () => [] },
  indenter: { text: "Una bola de acero endurecido o de carburo de tungsteno, presionada con una carga fija durante un tiempo determinado.", facts: () => [['D', `${H.D} mm`], ['P', `${H.P} kg`]] },
  dent: { text: "La huella que queda, medida de lado a lado con un microscopio.", facts: () => [['d', `${H.d} mm`], ['HB', r0(M.HB_VAL)]] },
  tests: { text: "Veinte ensayos de esfuerzo de fluencia de un mismo acero (resultados hipotéticos), apilados en intervalos de 10 MPa.", facts: () => [['mean', `${r0(M.TEST_MEAN)} MPa`], ["desv. est.", `${r0(M.TEST_SD)} MPa`]] },
  mean: { text: "El esfuerzo de fluencia que usa el diseño.", facts: () => [['σ_y', `${D.sy} MPa`]] },
  rod: { text: "La varilla cuyo tamaño se calcula.", facts: () => [['F', `${D.F / 1000} kN`], ['d', `${f(D.d, 1)} mm`]] },
  working: { text: "El esfuerzo de trabajo: el esfuerzo de fluencia dividido entre el factor de seguridad.", facts: () => [['N', `${D.N}`], ['σ_w', `${D.sw} MPa`]] },
};
