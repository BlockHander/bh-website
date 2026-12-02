// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const p3 = x => +x.toPrecision(3);
// 1.34 × 10<sup>−5</sup>
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x)) + 1e-9), m = x / 10 ** e; return `${m.toFixed(n - 1)}\\times10^{${e}}`; };
const AB = M.AB, [AE, BE] = M.AB_EQ, [S1, S2] = M.DIR.starts;
const HX = M.HI.exps, HT = M.HI_TABLE, NS = M.NO_STEPS;
const H2 = "H<sub>2</sub>", I2 = "I<sub>2</sub>", N2O4 = "N<sub>2</sub>O<sub>4</sub>", NO2 = "NO<sub>2</sub>", AG = "Ag<sup>+</sup>", CL = "Cl<sup>−</sup>";
const ice = M.ICE, [eh, , ec] = M.HI_EQ[0];

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Equilibrio", sub: "directa e inversa, en equilibrio",
    body: `
      <p class="lede">Muchas reacciones no se completan. Ocurren en ambos sentidos a la vez y se estabilizan donde las dos direcciones llevan el mismo ritmo: un <b>equilibrio químico</b>.</p>
      <p>La caja contiene ${AB.N} moléculas que empiezan como A (azul). A se convierte en B (rojo), y B vuelve a convertirse en A: A ⇌ B. Al principio solo puede ocurrir la reacción directa. Conforme se acumula B, la reacción inversa se acelera, hasta que A se convierte en B exactamente con la misma frecuencia con que B se convierte en A.</p>
      <p>A partir de ahí las cantidades casi no cambian, unas ${AB.N * AE} de A por ${AB.N * BE} de B, y aun así las moléculas individuales siguen cambiando. Desde fuera no se ve ninguna diferencia, pero las reacciones no se han detenido.</p>
      <p>Este capítulo describe el equilibrio, lo mide con <i>Q</i> y <i>K</i>, calcula las cantidades en el equilibrio, predice cómo responde un equilibrio a una perturbación y aplica las mismas ideas a las sales que se disuelven en agua.</p>`,
    cam: { target: [ST.box + 0.9, -0.3, 0], az: 12, el: 9, dist: 39 }, lit: 'molB', look: {}, scene: 'box',
    fig: "A ⇌ B en una caja cerrada",
  },
  {
    kicker: '7.1', title: "El equilibrio es dinámico", sub: "velocidades iguales, cantidades constantes",
    body: `
      <p class="lede">Un proceso reversible alcanza el <b>equilibrio</b> cuando las velocidades directa e inversa son iguales. Las cantidades se mantienen constantes, aunque ambos procesos continúan.</p>
      <p>El agua en una botella cerrada se evapora y se condensa; una sal en una disolución saturada se disuelve y precipita; un gas sobre un líquido se disuelve y escapa. Cada uno llega a un estado estacionario solo en un sistema cerrado, donde nada puede salir.</p>
      <p>En la figura, A ⇌ B avanza con velocidad <i>k</i><sub>d</sub>[A] y retrocede con velocidad <i>k</i><sub>i</sub>[B], con</p>
      <table class="data">
        <tr><th><i>k</i><sub>d</sub></th><td>${AB.kf.toFixed(2)} s<sup>−1</sup></td><th><i>k</i><sub>i</sub></th><td>${AB.kr.toFixed(2)} s<sup>−1</sup></td></tr>
      </table>
      <p>En <i>t</i> = 0, [A] = ${AB.total.toFixed(2)} M y [B] = 0: la velocidad directa es ${f(M.rateF(AB.total), 3)} M/s y la inversa es 0. Conforme se consume A, la velocidad directa disminuye; conforme se acumula B, la inversa aumenta. Se igualan en ${f(M.RATE_EQ, 3)} M/s, con [A] = ${f(AE)} M y [B] = ${f(BE)} M.</p>
      <p>Son iguales las <i>velocidades</i>, no las <i>concentraciones</i>: aquí hay tres veces más B que A. En el equilibrio están presentes todos los reactivos y productos, y las propiedades observables (color, presión, masa del sólido) ya no cambian.</p>`,
    cam: { target: [ST.box + 1.2, -0.6, 0], az: -6, el: 3, dist: 38 }, lit: 'rates', look: {}, scene: 'box',
    fig: "Las velocidades se igualan, las concentraciones se estabilizan",
  },
  {
    kicker: '7.2', title: "Hacia dónde avanza una reacción", sub: "gana la dirección más rápida, hasta que las velocidades coinciden",
    body: `
      <p class="lede">Si la velocidad directa es mayor que la inversa, en conjunto los reactivos se convierten en productos. Si la inversa es mayor, los productos se convierten en reactivos. Si son iguales, no hay cambio neto: el sistema está en equilibrio.</p>
      <p>La figura ejecuta la misma reacción dos veces, desde lados opuestos:</p>
      <table class="data">
        <tr><th></th><th>[A]<sub>0</sub> (M)</th><th>[B]<sub>0</sub> (M)</th><th>velocidad directa</th><th>velocidad inversa</th><th>cambio neto</th></tr>
        <tr><td>corrida 1</td><td>${S1[0]}</td><td>${S1[1]}</td><td>${f(M.rateF(S1[0]), 3)}</td><td>${f(M.rateR(S1[1]), 3)}</td><td>A → B</td></tr>
        <tr><td>corrida 2</td><td>${S2[0]}</td><td>${S2[1]}</td><td>${f(M.rateF(S2[0]), 3)}</td><td>${f(M.rateR(S2[1]), 3)}</td><td>B → A</td></tr>
      </table>
      <p>Las velocidades están en M/s. La corrida 1 produce B, la corrida 2 produce A, y ambas terminan en [A] = ${f(AE)} M y [B] = ${f(BE)} M. Se llega al mismo equilibrio desde cualquier dirección, siempre que haya los mismos átomos en el mismo volumen y a la misma temperatura.</p>
      <p>En una gráfica de concentración contra tiempo, el equilibrio es donde todas las curvas se han vuelto planas. Las curvas no tienen que cruzarse: un cruce solo marca el momento en que dos concentraciones resultan ser iguales.</p>`,
    cam: { target: [ST.dir + 2.5, 2.3, 0], az: -6, el: 3, dist: 22 }, lit: 'run2', look: {}, scene: 'dir',
    fig: "Dos experimentos, un equilibrio",
  },
  {
    kicker: '7.3', title: "El cociente de reacción y K", sub: "dónde está una mezcla y hacia dónde va",
    body: `
      <p class="lede">Para una reacción <i>a</i>A + <i>b</i>B ⇌ <i>c</i>C + <i>d</i>D, el <b>cociente de reacción</b> es productos entre reactivos, cada uno elevado a su coeficiente:</p>
      <div class="eq">${tex(String.raw`Q_c = \frac{[\mathrm{C}]^c[\mathrm{D}]^d}{[\mathrm{A}]^a[\mathrm{B}]^b}`)}</div>
      <p><i>Q</i> se puede calcular en cualquier momento. En el equilibrio toma un valor fijo, la <b>constante de equilibrio</b> <i>K</i>, que depende solo de la reacción y de la temperatura. Para gases, las presiones parciales dan <i>Q</i><sub>p</sub> y <i>K</i><sub>p</sub>.</p>
      <p><b>Los sólidos puros y los líquidos puros se omiten</b>, y también el agua como disolvente: sus concentraciones no cambian. Para CaCO<sub>3</sub>(s) ⇌ CaO(s) + CO<sub>2</sub>(g), <i>K</i><sub>c</sub> = [CO<sub>2</sub>] y <i>K</i><sub>p</sub> = <i>P</i><sub>CO<sub>2</sub></sub>.</p>
      <p>Comparar <i>Q</i> con <i>K</i> indica hacia dónde va una mezcla:</p>
      <table class="data">
        <tr><td><i>Q</i> &lt; <i>K</i></td><td>muy pocos productos: avanza hacia la derecha</td></tr>
        <tr><td><i>Q</i> &gt; <i>K</i></td><td>demasiados productos: avanza hacia la izquierda</td></tr>
        <tr><td><i>Q</i> = <i>K</i></td><td>en equilibrio: sin cambio neto</td></tr>
      </table>
      <p>En la figura (escala logarítmica), la corrida 1 empieza en <i>Q</i> = ${S1[1]}/${S1[0]} = ${f(M.Qab(S1), 3)} y sube; la corrida 2 empieza en ${f(M.Qab(S2), 0)} y baja. Ambas se detienen en <i>K</i> = [B]/[A] = ${M.K_AB}. Los valores de <i>K</i> se escriben sin unidades.</p>`,
    cam: { target: [ST.dir + 2.5, -3.4, 0], az: -6, el: 3, dist: 22 }, lit: 'kline', look: {}, scene: 'q',
    fig: "Q tiende a K",
  },
  {
    kicker: '7.4', title: "Cálculo de K", sub: "a partir de las cantidades medidas en el equilibrio",
    body: `
      <p class="lede">Mide todas las concentraciones (o presiones parciales) cuando el sistema ya está en equilibrio, sustitúyelas en la expresión y el resultado es <i>K</i>.</p>
      <p>H<sub>2</sub>(g) + I<sub>2</sub>(g) ⇌ 2HI(g) a 430 °C, tres experimentos con distintos puntos de partida (M):</p>
      <table class="data">
        <tr><th></th><th>inicio [${H2}], [${I2}], [HI]</th><th>equilibrio [${H2}], [${I2}], [HI]</th><th><i>K</i><sub>c</sub></th></tr>
        ${HX.map((e, k) => `<tr><td>${k + 1}</td><td>${e.map(v => v.toFixed(3)).join(', ')}</td><td>${HT[k].join(', ')}</td><td>${f(M.kFrom(HT[k]), 1)}</td></tr>`).join('')}
      </table>
      <p>Para el experimento 1:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_c &= \frac{[\mathrm{HI}]^2}{[\mathrm{H_2}][\mathrm{I_2}]} \\ &= \frac{(${HT[0][2]})^2}{(${HT[0][0]})(${HT[0][1]})} = ${f(M.kFrom(HT[0]), 1)}\end{aligned}`)}</div>
      <p>Todos los experimentos dan la misma <i>K</i>, dentro de la precisión de los datos, sin importar las cantidades iniciales, incluso partiendo solo de HI. Las barras de la figura se estabilizan en estos valores.</p>
      <p><b>A partir de presiones.</b> Un matraz con ${N2O4} y ${NO2} en equilibrio tiene <i>P</i><sub>NO<sub>2</sub></sub> = ${M.KP_EX.pNO2} atm y <i>P</i><sub>N<sub>2</sub>O<sub>4</sub></sub> = ${M.KP_EX.pN2O4} atm, por lo que <i>K</i><sub>p</sub> = ${M.KP_EX.pNO2}²/${M.KP_EX.pN2O4} = ${f(M.KP_EX.Kp)}.</p>`,
    cam: { target: [ST.hi + 2.7, 2.1, 0], az: -14, el: 10, dist: 21 }, lit: 'exp3', look: {}, scene: 'hi',
    fig: "Tres inicios, una K",
  },
  {
    kicker: '7.5', title: "El valor de K", sub: "qué lado se favorece",
    body: `
      <p class="lede">Una <i>K</i> grande significa que en el equilibrio se favorecen los productos; una <i>K</i> pequeña significa que se favorecen los reactivos.</p>
      <p>Para A ⇌ B, <i>K</i> = [B]/[A] es la razón de moléculas en el equilibrio. Cada caja contiene ${M.MAG.N}:</p>
      <table class="data">
        <tr><th><i>K</i></th>${M.MAG.Ks.map((K, k) => `<td>${['9', '1', '1/9'][k]}</td>`).join('')}</tr>
        <tr><th>B : A</th>${M.MAG.Ks.map(K => `<td>${M.magB(K)} : ${M.MAG.N - M.magB(K)}</td>`).join('')}</tr>
      </table>
      <p>Las moléculas siguen intercambiando lugares, una A por una B, así que la razón se mantiene. Los valores reales de <i>K</i> abarcan un intervalo mucho mayor:</p>
      <table class="data">
        <tr><th>reacción, 25 °C</th><th><i>K</i></th></tr>
        ${M.BIG.map(r => `<tr><td>${r.eq}</td><td>≈ 10<sup>${r.log10K < 0 ? '−' : ''}${Math.abs(Math.round(r.log10K))}</sup></td></tr>`).join('')}
        <tr><td>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq)</td><td>${sci(M.KSP.AgCl)}</td></tr>
      </table>
      <p>Cuando <i>K</i> ≫ 1, la reacción se completa prácticamente; cuando <i>K</i> ≪ 1, casi no se forma producto.</p>
      <p><i>K</i> no dice nada sobre la rapidez. El hidrógeno y el oxígeno pueden estar mezclados durante años; <i>K</i> solo indica dónde terminarían.</p>`,
    cam: { target: [ST.mag, 0.1, 0], az: 8, el: 13, dist: 36 }, lit: 'bigK', look: {}, scene: 'mag',
    fig: "K = 9, 1 y 1/9",
  },
  {
    kicker: '7.6', title: "Combinación de equilibrios", sub: "invertir, multiplicar, sumar",
    body: `
      <p class="lede">Cuando las reacciones se invierten, se multiplican o se suman, sus constantes de equilibrio cambian según tres reglas:</p>
      <table class="data">
        <tr><th>cambio en la ecuación</th><th><i>K</i> nueva</th></tr>
        <tr><td>invertirla</td><td>1/<i>K</i></td></tr>
        <tr><td>multiplicar todos los coeficientes por <i>n</i></td><td><i>K</i><sup><i>n</i></sup></td></tr>
        <tr><td>sumar dos ecuaciones</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub></td></tr>
      </table>
      <p>Cada una se deduce de la expresión. Al invertir, la fracción se voltea. Al duplicar los coeficientes, cada término se eleva al cuadrado. Al sumar, se juntan ambas fracciones y la especie compartida se cancela.</p>
      <p><b>Ejemplo.</b> (1) A ⇌ B, <i>K</i><sub>1</sub> = ${sci(M.PROPS.K1)}; (2) B ⇌ C, <i>K</i><sub>2</sub> = ${sci(M.PROPS.K2)}.</p>
      <table class="data">
        <tr><td>A ⇌ C</td><td><i>K</i><sub>1</sub><i>K</i><sub>2</sub> = ${f(M.K_SUM)}</td></tr>
        <tr><td>B ⇌ A</td><td>1/<i>K</i><sub>1</sub> = ${sci(M.K_REV)}</td></tr>
        <tr><td>2A ⇌ 2B</td><td><i>K</i><sub>1</sub><sup>2</sup> = ${sci(M.K_POW)}</td></tr>
      </table>
      <p>En la escala logarítmica de la figura, sumar reacciones suma sus flechas, invertir una la voltea y duplicar apila una copia.</p>`,
    cam: { target: [ST.props + 1.1, 0.1, 0], az: -6, el: 3, dist: 22 }, lit: 'overall', look: {}, scene: 'props',
    fig: "K en escala logarítmica",
  },
  {
    kicker: '7.7', title: "Concentraciones en el equilibrio", sub: "la tabla ICE",
    body: `
      <p class="lede">Dados <i>K</i> y las cantidades iniciales, una <b>tabla ICE</b> (inicial, cambio, equilibrio) permite hallar las cantidades en el equilibrio.</p>
      <p>El experimento 1 de 7.4 parte de ${HX[0][0].toFixed(3)} M de ${H2} y de ${I2}. Sea <i>x</i> M de ${H2} que reaccionan; los coeficientes fijan los cambios:</p>
      <table class="data">
        <tr><th></th><th>${H2}</th><th>${I2}</th><th>2HI</th></tr>
        <tr><td>I</td><td>${HX[0][0].toFixed(3)}</td><td>${HX[0][1].toFixed(3)}</td><td>0</td></tr>
        <tr><td>C</td><td>−<i>x</i></td><td>−<i>x</i></td><td>+2<i>x</i></td></tr>
        <tr><td>E</td><td>${HX[0][0].toFixed(3)} − <i>x</i></td><td>${HX[0][1].toFixed(3)} − <i>x</i></td><td>2<i>x</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${M.HI.K} &= \frac{(2x)^2}{(${HX[0][0].toFixed(3)} - x)^2} \\ \frac{2x}{${HX[0][0].toFixed(3)} - x} &= \sqrt{${M.HI.K}} = ${f(ice.rootK, 3)} \\ x &= ${f(ice.x, 4)}\end{aligned}`)}</div>
      <p>Entonces [${H2}] = [${I2}] = ${p3(eh)} M y [HI] = ${p3(ec)} M, los valores medidos en 7.4.</p>
      <p><b>Cuando <i>K</i> es pequeña.</b> ${N2O4}(g) ⇌ 2${NO2}(g), <i>K</i><sub>c</sub> = ${sci(M.SMALL.K)}, a partir de ${M.SMALL.n0.toFixed(2)} M de ${N2O4}: 4<i>x</i><sup>2</sup>/(${M.SMALL.n0.toFixed(2)} − <i>x</i>) = <i>K</i>. Reacciona muy poco, así que toma ${M.SMALL.n0.toFixed(2)} − <i>x</i> ≈ ${M.SMALL.n0.toFixed(2)}: <i>x</i> ≈ ${tex.inline(String.raw`\sqrt{${sciT(M.SMALL.K)}/4}`)} = ${f(M.SMALL.xApprox, 4)}. Eso es ${f(M.SMALL.pct, 1)}% de ${M.SMALL.n0.toFixed(2)}, suficientemente pequeño para confiar en la aproximación (la respuesta exacta es ${f(M.SMALL.xExact, 4)}).</p>`,
    cam: { target: [ST.hi + 2.6, -5.2, 0], az: -6, el: 3, dist: 19 }, lit: 'change', look: {}, scene: 'ice',
    fig: "Inicial, cambio, equilibrio",
  },
  {
    kicker: '7.8', title: "Imaginar el equilibrio", sub: "contar partículas",
    body: `
      <p class="lede">Un diagrama de partículas de una caja cerrada se puede leer como datos: cuenta cada tipo de partícula y calcula <i>Q</i>.</p>
      <p>Para A<sub>2</sub>(g) + B<sub>2</sub>(g) ⇌ 2AB(g), <i>Q</i> = [AB]²/([A<sub>2</sub>][B<sub>2</sub>]). Cada concentración es una cantidad de partículas dividida entre el volumen. Como hay dos moléculas en cada lado, los volúmenes se cancelan y se pueden usar directamente los conteos:</p>
      <table class="data">
        <tr><th></th><th>A<sub>2</sub></th><th>B<sub>2</sub></th><th>AB</th><th><i>Q</i></th></tr>
        ${M.PART.boxes.map((b, k) => `<tr><td>${['start', 'equilibrium', "otra mezcla"][k]}</td><td>${b[0]}</td><td>${b[1]}</td><td>${b[2]}</td><td>${M.qPart(b)}</td></tr>`).join('')}
      </table>
      <p>La caja del centro está en equilibrio: ${M.PART.boxes[1][2]}²/(${M.PART.boxes[1][0]} × ${M.PART.boxes[1][1]}) = ${M.K_PART} = <i>K</i>. Todas las cajas tienen los mismos ${2 * M.PART.boxes[0][0]} átomos de A y ${2 * M.PART.boxes[0][1]} átomos de B, acomodados de forma distinta.</p>
      <p>La caja de la izquierda (<i>Q</i> = 0 &lt; <i>K</i>) producirá AB. La caja de la derecha (<i>Q</i> = ${M.qPart(M.PART.boxes[2])} &gt; <i>K</i>) convertirá AB de nuevo en A<sub>2</sub> y B<sub>2</sub>, perdiendo un par de AB a la vez hasta igualar la del centro.</p>
      <p>Un diagrama en equilibrio siempre muestra partículas de reactivos además de partículas de productos; cuántas hay de cada una refleja el tamaño de <i>K</i>.</p>`,
    cam: { target: [ST.part, 0, 0], az: 6, el: 12, dist: 37 }, lit: 'equil', look: {}, scene: 'part',
    fig: "A₂ + B₂ ⇌ 2AB, contado",
  },
  {
    kicker: '7.9', title: "Principio de Le Châtelier", sub: "un equilibrio se opone al cambio",
    body: `
      <p class="lede"><b>Principio de Le Châtelier</b>: si se perturba un sistema en equilibrio, este se desplaza en la dirección que contrarresta en parte la perturbación.</p>
      <p>${N2O4}(g) ⇌ 2${NO2}(g) tiene Δ<i>H</i>° = +57.2 kJ/mol: la reacción directa es endotérmica. ${NO2} es café y ${N2O4} es incoloro, así que cada desplazamiento se ve como un cambio de color. La figura aplica tres perturbaciones (M):</p>
      <table class="data">
        <tr><th>perturbación</th><th>desplazamiento</th><th>nuevas [${N2O4}], [${NO2}]</th></tr>
        <tr><td>agregar ${NO2}</td><td>hacia ${N2O4}</td><td>${f(NS.s1[0], 3)}, ${f(NS.s1[1], 3)}</td></tr>
        <tr><td>reducir el volumen a la mitad</td><td>hacia menos moléculas de gas: ${N2O4}</td><td>${f(NS.s2[0], 3)}, ${f(NS.s2[1], 3)}</td></tr>
        <tr><td>subir la temperatura</td><td>en el sentido endotérmico: ${NO2}</td><td>${f(NS.s3[0], 3)}, ${f(NS.s3[1], 3)}</td></tr>
      </table>
      <p>El ${NO2} agregado se consume solo en parte: [${NO2}] se estabiliza por encima de su valor inicial. Reducir el volumen a la mitad duplica ambas concentraciones, y el desplazamiento elimina después parte del exceso de apiñamiento.</p>
      <p>Otras perturbaciones:</p>
      <table class="data">
        <tr><td>retirar un producto o agregar un reactivo</td><td>se desplaza hacia los productos</td></tr>
        <tr><td>bajar la temperatura</td><td>se desplaza en el sentido exotérmico</td></tr>
        <tr><td>agregar un catalizador</td><td>no hay desplazamiento; el equilibrio se alcanza antes</td></tr>
        <tr><td>agregar un gas inerte a volumen constante</td><td>no hay desplazamiento; ninguna concentración cambia</td></tr>
        <tr><td>cambiar el volumen cuando ambos lados tienen los mismos moles de gas</td><td>no hay desplazamiento</td></tr>
      </table>`,
    cam: { target: [ST.stress + 2.7, 2.2, 0], az: -6, el: 3, dist: 22 }, lit: 'no2', look: {}, scene: 'stress',
    fig: "Tres perturbaciones, tres desplazamientos",
  },
  {
    kicker: '7.10', title: "Le Châtelier mediante Q", sub: "una perturbación mueve Q o K, y el sistema la sigue",
    body: `
      <p class="lede">Todo desplazamiento de 7.9 es la regla de 7.3: una perturbación hace que <i>Q</i> ≠ <i>K</i>, y la reacción avanza hasta que vuelven a igualarse.</p>
      <p>Para ${N2O4} ⇌ 2${NO2}, <i>Q</i> = [${NO2}]²/[${N2O4}], y <i>K</i> = ${M.NO.K1.toFixed(2)} a la temperatura inicial.</p>
      <table class="data">
        <tr><th>perturbación</th><th><i>Q</i> justo después</th><th><i>K</i></th><th>por lo tanto</th></tr>
        <tr><td>agregar ${NO2}</td><td>${f(NS.s1in[1], 2)}²/${f(NS.s1in[0], 2)} = ${f(M.Qno(...NS.s1in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: inversa</td></tr>
        <tr><td>reducir el volumen a la mitad</td><td>${f(M.Qno(...NS.s2in), 2)}</td><td>${M.NO.K1.toFixed(2)}</td><td><i>Q</i> &gt; <i>K</i>: inversa</td></tr>
        <tr><td>calentar</td><td>${f(M.Qno(...NS.s2), 2)}</td><td>${M.NO.K2.toFixed(2)}</td><td><i>Q</i> &lt; <i>K</i>: directa</td></tr>
      </table>
      <p>Reducir el volumen a la mitad duplica todas las concentraciones. El numerador está al cuadrado y el denominador no, así que <i>Q</i> se duplica: (2[${NO2}])²/(2[${N2O4}]) = 2<i>Q</i>.</p>
      <p>Cambiar las concentraciones o el volumen cambia <i>Q</i>, pero no <i>K</i>. Solo un cambio de temperatura cambia <i>K</i>. Aquí, calentar aumenta <i>K</i>, porque la reacción directa es endotérmica. En una reacción exotérmica, calentar disminuye <i>K</i>.</p>`,
    cam: { target: [ST.stress + 2.7, -3.95, 0], az: -6, el: 3, dist: 22 }, lit: 'qno', look: {}, scene: 'qk',
    fig: "Q se aleja de K y vuelve",
  },
  {
    kicker: '7.11', title: "Equilibrios de solubilidad", sub: "el producto de solubilidad, Kps",
    body: `
      <p class="lede">En una <b>disolución saturada</b> el sólido se disuelve tan rápido como sus iones se recombinan sobre él. La constante de equilibrio es el <b>producto de solubilidad</b>, <i>K</i><sub>ps</sub>.</p>
      <p>AgCl(s) ⇌ ${AG}(aq) + ${CL}(aq). El sólido no aparece en la expresión:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}K_{sp} &= [\mathrm{Ag^+}][\mathrm{Cl^-}] \\ &= ${sciT(M.KSP.AgCl)}\ \ \text{at }25\,{}^\circ\mathrm{C}\end{aligned}`)}</div>
      <p>La <b>solubilidad molar</b> <i>s</i> es la cantidad de moles de sólido que se disuelven por litro. Cada mol de AgCl produce un ${AG} y un ${CL}, así que <i>s</i>² = <i>K</i><sub>ps</sub> y <i>s</i> = ${sci(M.S_AGCL, 3)} M.</p>
      <p><b>Proporciones distintas.</b> Ag<sub>2</sub>CrO<sub>4</sub>(s) ⇌ 2${AG}(aq) + CrO<sub>4</sub><sup>2−</sup>(aq), <i>K</i><sub>ps</sub> = ${sci(M.KSP.Ag2CrO4)}. Con [CrO<sub>4</sub><sup>2−</sup>] = <i>s</i> y [${AG}] = 2<i>s</i>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}(2s)^2 s = 4s^3 &= ${sciT(M.KSP.Ag2CrO4)} \\ s &= ${sciT(M.S_AG2CRO4, 2)}\ \mathrm{M}\end{aligned}`)}</div>
      <p>Ag<sub>2</sub>CrO<sub>4</sub> tiene la <i>K</i><sub>ps</sub> menor, pero se disuelve más. Ordena las solubilidades por <i>K</i><sub>ps</sub> solo en sales con la misma proporción de iones; de lo contrario, compara <i>s</i>.</p>
      <p>También funciona al revés: una solubilidad medida permite obtener <i>K</i><sub>ps</sub>.</p>`,
    cam: { target: [ST.sat - 2.1, 0.2, 0], az: 10, el: 16, dist: 19 }, lit: 'ions', look: {}, scene: 'sat',
    fig: "AgCl saturado",
  },
  {
    kicker: '7.12', title: "El efecto del ion común", sub: "un ion ya presente reduce la solubilidad",
    body: `
      <p class="lede">Una sal es menos soluble en una disolución que ya contiene uno de sus iones.</p>
      <p>Disuelve AgCl en NaCl ${M.KSP.NaCl.toFixed(2)} M en lugar de agua. El ${CL} del NaCl desplaza AgCl(s) ⇌ ${AG} + ${CL} hacia el sólido, como predice Le Châtelier. La <i>K</i><sub>ps</sub> no cambia; la solubilidad sí:</p>
      <table class="data">
        <tr><th></th><th>I</th><th>C</th><th>E</th></tr>
        <tr><td>[${AG}]</td><td>0</td><td>+<i>s</i></td><td><i>s</i></td></tr>
        <tr><td>[${CL}]</td><td>${M.KSP.NaCl.toFixed(2)}</td><td>+<i>s</i></td><td>${M.KSP.NaCl.toFixed(2)} + <i>s</i></td></tr>
      </table>
      <div class="eq">${tex(String.raw`\begin{aligned}${sciT(M.KSP.AgCl)} &= s\,(${M.KSP.NaCl.toFixed(2)} + s) \approx ${M.KSP.NaCl.toFixed(2)}\,s \\ s &= ${sciT(M.S_COMMON)}\ \mathrm{M}\end{aligned}`)}</div>
      <p><i>s</i> es tan pequeña que ${M.KSP.NaCl.toFixed(2)} + <i>s</i> ≈ ${M.KSP.NaCl.toFixed(2)}. En agua <i>s</i> = ${sci(M.S_AGCL, 2)} M, así que el ion común reduce la solubilidad unas ${Math.round(M.COMMON_RATIO / 100) * 100} veces.</p>
      <p>En la figura, el vaso de la derecha está lleno de ${CL} y Na<sup>+</sup>, y el ${AG} que sale del cristal pronto vuelve a ser capturado.</p>`,
    cam: { target: [ST.sat, 0.2, 0], az: 0, el: 14, dist: 28 }, lit: 'common', look: {}, scene: 'common',
    fig: "AgCl en agua y en NaCl",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const conc = c => { const t = M.boxT(c), [a, b] = M.abConc(AB.total, 0, t); return { t, a, b }; };
const dirQ = (c, k) => { const t = M.dirT(c), y = M.abConc(...M.DIR.starts[k], t); return [['t', `${f(t, 1)} s`], ['[A]', `${f(y[0], 3)} M`], ['[B]', `${f(y[1], 3)} M`], ['Q', f(M.Qab(y), 3)], ["directa − inversa", `${f(M.rateF(y[0]) - M.rateR(y[1]), 3)} M/s`]]; };
const hiF = k => s => { const y = M.HI_RUNS[k](M.hiT(s.c)); return [['[H₂]', `${f(y[0], 4)} M`], ['[I₂]', `${f(y[1], 4)} M`], ['[HI]', `${f(y[2], 4)} M`], ["Qc", y[0] * y[1] > 1e-9 ? f(M.kFrom(y), 1) : '∞'], ["Kc", `${M.HI.K}`]]; };
const noF = s => { const t = M.noT(s.c), [n, d, K] = M.noAt(t); return [['t', `${f(t, 1)} s`], ['[N₂O₄]', `${f(n, 3)} M`], ['[NO₂]', `${f(d, 3)} M`], ['Q', f(M.Qno(n, d), 3)], ['K', f(K)]]; };
const magF = k => () => { const K = M.MAG.Ks[k], b = M.magB(K); return [['K', ['9', '1', '1/9'][k]], ['B', `${b}`], ['A', `${M.MAG.N - b}`], ['B/A', f(b / (M.MAG.N - b), 3)]]; };
const partF = k => () => { const b = M.PART.boxes[k]; return [['A₂', `${b[0]}`], ['B₂', `${b[1]}`], ['AB', `${b[2]}`], ["Q = AB²/(A₂·B₂)", `${M.qPart(b)}`], ['K', `${M.K_PART}`]]; };
const sciP = (x, n = 2) => sci(x, n).replace(/<sup>(.*?)<\/sup>/, (_, e) => e.replace(/[−\d]/g, ch => '⁻⁰¹²³⁴⁵⁶⁷⁸⁹'['−0123456789'.indexOf(ch)]));
export const PLATES = {
  box: { text: `Una caja cerrada: nada entra ni sale, así que las moléculas de ${AB.N} solo pueden convertirse unas en otras. Un sistema cerrado permite que una reacción reversible llegue al equilibrio.`, facts: s => { const t = M.boxT(s.c), nb = M.countB(t); return [['t', `${f(t, 1)} s`], ['A', `${AB.N - nb}`], ['B', `${nb}`]]; } },
  molA: { text: "Moléculas de A, el reactivo. Cada una se convierte en B al azar, con una probabilidad proporcional a kf; cuanto más A hay, más rápido se forma B.", facts: s => { const { a } = conc(s.c); return [['[A]', `${f(a, 3)} M`], ["velocidad directa kf[A]", `${f(M.rateF(a), 3)} M/s`]]; } },
  molB: { text: "Moléculas de B, el producto. Cada una vuelve a ser A con una probabilidad proporcional a kr. Una molécula que acaba de cambiar se hincha un instante.", facts: s => { const { b } = conc(s.c); return [['[B]', `${f(b, 3)} M`], ["velocidad inversa kr[B]", `${f(M.rateR(b), 3)} M/s`]]; } },
  conc: { text: "[A] disminuye y [B] aumenta hasta que ambas se estabilizan en las líneas punteadas. En el equilibrio permanecen constantes, pero no iguales.", facts: s => { const { t, a, b } = conc(s.c); return [['t', `${f(t, 1)} s`], ['[A]', `${f(a, 3)} M`], ['[B]', `${f(b, 3)} M`], ["en el equilibrio", `${f(AE)} M, ${f(BE)} M`]]; } },
  rates: { text: "La velocidad directa kf[A] disminuye a medida que se gasta A; la velocidad inversa kr[B] aumenta a medida que se acumula B. Donde se igualan, ya no hay cambio neto: equilibrio.", facts: s => { const { a, b } = conc(s.c); return [['forward', `${f(M.rateF(a), 3)} M/s`], ['reverse', `${f(M.rateR(b), 3)} M/s`], ["en el equilibrio", `${f(M.RATE_EQ, 3)} M/s cada una`]]; } },
  run1: { text: "La corrida 1 empieza con casi todo A. La velocidad directa es mayor, así que se forma B, hasta que las velocidades se igualan.", facts: s => dirQ(s.c, 0) },
  run2: { text: "La corrida 2 empieza con casi todo B. La velocidad inversa es mayor, así que se forma A. Termina donde termina la corrida 1.", facts: s => dirQ(s.c, 1) },
  kline: { text: `K, el valor que toma Q en el equilibrio: ${M.K_AB} para esta reacción a esta temperatura. Debajo de la línea Q < K y la reacción avanza en sentido directo; arriba, en sentido inverso.`, facts: () => [["K = kf/kr", `${M.K_AB}`], ["[B]/[A] en el equilibrio", `${f(BE)}/${f(AE)}`]] },
  exp1: { text: "Experimento 1: cantidades iguales de H₂ y I₂, sin HI. Se forma HI hasta que Q llega a K.", facts: hiF(0) },
  exp2: { text: "Experimento 2: el doble de H₂ que de I₂. Casi todo el I₂ se consume, pero resulta la misma K.", facts: hiF(1) },
  exp3: { text: "Experimento 3: solo HI. Q empieza siendo infinita y la reacción avanza en sentido inverso, hasta la misma K.", facts: hiF(2) },
  ice: { text: "El experimento 1 a lo largo del tiempo. H₂ e I₂ disminuyen juntos (inicios iguales, coeficientes iguales); HI aumenta al doble de rapidez.", facts: s => { const y = M.HI_RUNS[0](M.hiT(s.c)); return [["[H₂] = [I₂]", `${f(y[0], 4)} M`], ['[HI]', `${f(y[2], 4)} M`]]; } },
  change: { text: "La fila C de la tabla ICE: H₂ e I₂ pierden cada uno x, y HI gana 2x, según los coeficientes 1 : 1 : 2.", facts: () => [['x', `${f(ice.x, 4)} M`], ['2x', `${f(2 * ice.x, 4)} M`], ["[H₂] en el equilibrio", `${f(eh, 4)} M`]] },
  bigK: { text: "K = 9: en el equilibrio hay nueve veces más B que A. Se favorecen los productos.", facts: magF(0) },
  oneK: { text: "K = 1: en el equilibrio hay cantidades iguales de A y B.", facts: magF(1) },
  smallK: { text: "K = 1/9: nueve veces más A que B. Se favorecen los reactivos, pero siempre hay algo de producto.", facts: magF(2) },
  step1: { text: "Reacción (1), A ⇌ B. Su flecha es log K₁: invertir la reacción la cambia de signo, duplicar la reacción la duplica.", facts: () => [['K₁', sciP(M.PROPS.K1)], ["log K₁", f(Math.log10(M.PROPS.K1))]] },
  step2: { text: "Reacción (2), B ⇌ C, o una segunda copia de la reacción (1). Se suma a continuación de la reacción (1).", facts: () => [['K₂', sciP(M.PROPS.K2)], ["log K₂", f(Math.log10(M.PROPS.K2))]] },
  overall: { text: "La reacción global. En escala logarítmica su K es la suma de las flechas de arriba: al sumar reacciones, sus K se multiplican.", facts: s => [['now', ["A ⇌ C: K₁K₂", "B ⇌ A: 1/K₁", "2A ⇌ 2B: K₁²"][M.propPhase(s.c)]], ['K', [f(M.K_SUM), sciP(M.K_REV), sciP(M.K_POW)][M.propPhase(s.c)]]] },
  start: { text: "Solo A₂ y B₂: Q = 0, menor que K, así que se formará AB.", facts: partF(0) },
  equil: { text: "En el equilibrio: las cantidades que dan Q = K. Las moléculas siguen reaccionando, pero AB se forma tan rápido como se descompone.", facts: partF(1) },
  other: { text: "Los mismos átomos con más AB que en el equilibrio: Q > K, así que AB se descompondrá en A₂ y B₂.", facts: partF(2) },
  n2o4: { text: "N₂O₄, incoloro. Aumenta cuando se agrega NO₂ y cuando el volumen se reduce a la mitad; disminuye cuando la mezcla se calienta.", facts: noF },
  no2: { text: "NO₂, café. De cada N₂O₄ se forman dos, absorbiendo calor. Cada perturbación lo cambia, y el sistema deshace parte del cambio.", facts: noF },
  qno: { text: "Q = [NO₂]²/[N₂O₄]. Agregar NO₂ o reducir el volumen a la mitad lo pone por encima de K; entonces la reacción avanza en sentido inverso hasta que Q = K.", facts: noF },
  kno: { text: "K no cambia con las variaciones de concentración ni de volumen. Al calentar aumenta, porque la reacción directa es endotérmica; entonces Q es menor que K y se forma más NO₂.", facts: () => [["K antes de calentar", f(M.NO.K1)], ["K después de calentar", f(M.NO.K2)], ['ΔH°', "+57.2 kJ/mol"]] },
  beaker: { text: "AgCl saturado en agua pura: sólido en el fondo, iones en la disolución, que se disuelven y precipitan con la misma rapidez.", facts: () => [["Kps", sciP(M.KSP.AgCl)], ["solubilidad molar", `${sciP(M.S_AGCL, 3)} M`]] },
  solid: { text: "AgCl sólido, una red iónica. Su «concentración» nunca cambia, por eso no aparece en Kps; sirve cualquier cantidad de sólido, mientras haya algo.", facts: () => [["Kps = [Ag⁺][Cl⁻]", sciP(M.KSP.AgCl)]] },
  ions: { text: "Ag⁺ (azul) y Cl⁻ (rojo) en la disolución. Unos iones salen del cristal y otros vuelven a él; en una disolución saturada las dos rapideces son iguales.", facts: () => [["[Ag⁺] = [Cl⁻] = s", `${sciP(M.S_AGCL, 3)} M`], ['[Ag⁺][Cl⁻]', sciP(M.KSP.AgCl)]] },
  beaker2: { text: "AgCl saturado en NaCl 0.10 M. La misma Kps, pero se disuelve mucho menos AgCl.", facts: () => [["Kps", sciP(M.KSP.AgCl)], ['solubility', `${sciP(M.S_COMMON)} M`]] },
  solid2: { text: "AgCl sólido en la disolución de NaCl. Salen menos de sus iones, porque cualquier Ag⁺ que sale se encuentra pronto con un Cl⁻.", facts: () => [["solubilidad aquí", `${sciP(M.S_COMMON)} M`], ["en agua", `${sciP(M.S_AGCL)} M`]] },
  ions2: { text: "Los pocos iones Ag⁺. Con [Cl⁻] fija cerca de 0.10 M por el NaCl, [Ag⁺] debe ser Kps/0.10.", facts: () => [["[Ag⁺] = Kps/[Cl⁻]", `${sciP(M.S_COMMON)} M`]] },
  common: { text: "Na⁺ (gris) y Cl⁻ del NaCl disuelto. El Cl⁻ es el ion común; el Na⁺ no participa.", facts: () => [['[Cl⁻]', `${M.KSP.NaCl.toFixed(2)} M`], ["disminución de la solubilidad", `aprox. ${Math.round(M.COMMON_RATIO / 100) * 100}×`]] },
};
export const PRACTICE = {};   // the paid questions are in problems/equilibrium.mjs
