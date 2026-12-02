// The chapter, page by page (AP Calculus AB/BC Unit 8): text on the left; for the figure on the right the camera, the
// lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 3) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const g = (x, n = 3) => +x.toFixed(n);   // plain, for inside tex
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Aplicaciones de la integral", sub: "suma de rebanadas",
    body: `
      <p class="lede">Una integral definida suma rebanadas delgadas. Cambia lo que es una rebanada, y la misma integral mide un promedio, un cambio neto, un área, un volumen o una longitud.</p>
      <p>La figura hace girar la región entre ${tex.inline(String.raw`y = \sqrt{x}`)} y ${tex.inline(String.raw`y = x/2`)} alrededor de la recta <i>y</i> = −1. Cada rebanada del sólido es una <b>arandela</b>, un disco con un hueco, de grosor ${tex.inline('dx')}, con radio exterior ${tex.inline(String.raw`R = \sqrt{x} + 1`)} y radio interior ${tex.inline(String.raw`r = \tfrac{x}{2} + 1`)}. Súmalas todas:</p>
      <div class="eq">${tex(String.raw`V = \pi\int_0^4 (R^2 - r^2)\,dx = \frac{16\pi}{3}`)}</div>
      <p>Cada página de este capítulo sigue los mismos tres pasos:</p>
      <ul class="rules">
        <li>dibuja una rebanada y escribe su tamaño en términos de <i>x</i> (o <i>y</i>)</li>
        <li>encuentra dónde empiezan y terminan las rebanadas</li>
        <li>integra el tamaño de una rebanada en ese intervalo</li>
      </ul>`,
    cam: { target: [ST.washo + 2, -0.9, 0], az: 26, el: 26, dist: 25 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Una región convertida en sólido",
  },
  {
    kicker: '8.1', title: "Valor promedio", sub: "la altura con la misma área",
    body: `
      <p class="lede">El <b>valor promedio</b> de <i>f</i> en [<i>a</i>, <i>b</i>] es la altura del rectángulo sobre [<i>a</i>, <i>b</i>] con la misma área que la región bajo <i>f</i>:</p>
      <div class="eq">${tex(String.raw`f_\text{avg} = \frac{1}{b - a}\int_a^b f(x)\,dx`)}</div>
      <p>Para ${tex.inline(String.raw`f(x) = \tfrac{x^2}{2} + 1`)} en [0, 3]: ${tex.inline(String.raw`\int_0^3 f\,dx = \left[\tfrac{x^3}{6} + x\right]_0^3 = ${g(M.AV.int)}`)}, así que ${tex.inline(String.raw`f_\text{avg} = ${g(M.AV.int)}/3 = ${g(M.AV.avg)}`)}.</p>
      <p>Por qué: toma muestras de <i>f</i> en el punto medio de <i>n</i> partes iguales y promedia. La media es una suma de Riemann dividida entre <i>b</i> − <i>a</i>, así que tiende a la fórmula de la integral:</p>
      <table class="data"><tr><th><i>n</i></th>${[1, 4, 32].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>media</th>${[1, 4, 32].map(n => `<td>${f(M.sampleMean(n), 4)}</td>`).join('')}</tr></table>
      <p>Como <i>f</i> es continua, alcanza su promedio en algún punto (el teorema del valor medio para integrales): ${tex.inline(String.raw`f(c) = ${g(M.AV.avg)}`)} en ${tex.inline(String.raw`c = \sqrt3 \approx ${g(M.AV.c)}`)}. No lo confundas con la <i>razón de cambio</i> promedio, ${tex.inline(String.raw`\frac{f(3) - f(0)}{3} = ${g((M.AV.f(3) - M.AV.f(0)) / 3)}`)}.</p>`,
    cam: { target: [ST.avg + 1.55, 2.75, 0], az: -10, el: 5, dist: 25 }, lit: 'avgLevel', scene: 'avg', look: {},
    fig: "Promedio de más y más muestras",
  },
  {
    kicker: '8.2', title: "Movimiento sobre una recta", sub: "desplazamiento y distancia total",
    body: `
      <p class="lede">Integra la velocidad para obtener el cambio de posición. Integra la rapidez, |<i>v</i>|, para obtener la distancia recorrida.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}x(t) &= x(0) + \int_0^t v(u)\,du \\ \text{distance} &= \int_a^b |v(t)|\,dt\end{aligned}`)}</div>
      <p>Una partícula tiene ${tex.inline(String.raw`v(t) = t^2 - 4t + 3`)} m/s en 0 ≤ <i>t</i> ≤ 4, y parte de <i>x</i> = 0. Vale cero en <i>t</i> = 1 y <i>t</i> = 3, donde la partícula da la vuelta. Divide ahí:</p>
      <table class="data">
        <tr><th>intervalo</th><th>${tex.inline(String.raw`\int v\,dt`)}</th><th>movimiento</th></tr>
        ${row('0 → 1', `+${f(M.px(1) - M.px(0))} m`, 'forward')}
        ${row('1 → 3', `${f(M.px(3) - M.px(1))} m`, 'backward')}
        ${row('3 → 4', `+${f(M.px(4) - M.px(3))} m`, 'forward')}
      </table>
      <p><b>Desplazamiento</b> ${tex.inline(String.raw`\int_0^4 v\,dt = ${g(M.PV_DISP)}`)} m: el tramo hacia atrás cancela uno hacia adelante. <b>Distancia</b> ${tex.inline(String.raw`\int_0^4 |v|\,dt = ${g(M.PV_DIST)}`)} m: cada tramo cuenta. La partícula termina en <i>x</i> = ${f(M.px(4))}.</p>
      <p>Lo mismo vale un nivel más abajo: ${tex.inline(String.raw`v(t) = v(0) + \int_0^t a(u)\,du`)}.</p>`,
    cam: { target: [ST.pva + 2, 1.7, 0], az: 8, el: 5, dist: 24 }, lit: 'vArea', scene: 'pva', look: {},
    fig: "Área con signo bajo v(t)",
  },
  {
    kicker: '8.3', title: "Acumulación en contexto", sub: "tasa de entrada, tasa de salida",
    body: `
      <p class="lede">Una cantidad que parte de un valor conocido y cambia a una razón conocida: el valor inicial más la integral de la razón.</p>
      <p>Un tanque contiene ${M.TK.A0} L en <i>t</i> = 0. El agua entra a ${tex.inline(String.raw`R(t) = 5 + 3\sin(\pi t/4)`)} y sale a ${tex.inline(String.raw`D(t) = 1 + t`)}, ambas en litros por minuto, para 0 ≤ <i>t</i> ≤ ${M.TK.T}.</p>
      <div class="eq">${tex(String.raw`A(t) = ${M.TK.A0} + \int_0^t \big(R(s) - D(s)\big)\,ds`)}</div>
      <p>Revisa las unidades: L/min × min = L. En <i>t</i> = ${M.TK.T}: ${tex.inline(String.raw`A(${M.TK.T}) = ${M.TK.A0} + 6 + \tfrac{12}{\pi} \approx ${g(M.TK_END, 2)}`)} L.</p>
      <p><b>¿Cuándo está más lleno el tanque?</b> ${tex.inline(String.raw`A'(t) = R(t) - D(t)`)}, que vale cero en <i>t</i> = ${M.TK_TMAX} y cambia de + a −. Compara con los extremos:</p>
      <table class="data"><tr><th><i>t</i></th><td>0</td><td>${M.TK_TMAX}</td><td>${M.TK.T}</td></tr><tr><th><i>A</i> (L)</th><td>${f(M.tA(0), 2)}</td><td><b>${f(M.TK_MAX, 2)}</b></td><td>${f(M.TK_END, 2)}</td></tr></table>
      <p>El área azul (entra más de lo que sale) agrega agua; el área roja la quita.</p>`,
    cam: { target: [ST.tank + 3.0, 2.8, 0], az: -6, el: 6, dist: 24 }, lit: 'net', scene: 'tank', look: {},
    fig: "Un tanque que se llena y se vacía",
  },
  {
    kicker: '8.4', title: "Área entre curvas", sub: "superior menos inferior, en x",
    body: `
      <p class="lede">Divide la región en franjas verticales. Cada una tiene altura (superior − inferior) y ancho ${tex.inline('dx')}; súmalas.</p>
      <div class="eq">${tex(String.raw`A = \int_a^b \big(\text{top}(x) - \text{bottom}(x)\big)\,dx`)}</div>
      <p>${tex.inline(String.raw`y = 4x - x^2`)} y ${tex.inline(String.raw`y = x^2`)} se cortan donde ${tex.inline(String.raw`4x - x^2 = x^2`)}: en <i>x</i> = 0 y <i>x</i> = 2. Entre ambos puntos, prueba <i>x</i> = 1: 3 frente a 1, así que ${tex.inline(String.raw`4x - x^2`)} queda arriba.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_0^2 \big[(4x - x^2) - x^2\big]\,dx \\ &= \Big[2x^2 - \tfrac{2}{3}x^3\Big]_0^2 = \frac{8}{3}\end{aligned}`)}</div>
      <p>Superior menos inferior nunca es negativo, así que el área tampoco lo es, incluso donde la región baja del eje <i>x</i>. Los límites vienen de donde se cortan las curvas, no de donde cruzan el eje.</p>`,
    cam: { target: [ST.areax + 1.0, 2.0, 0], az: -8, el: 5, dist: 21 }, lit: 'axStrip', scene: 'areax', look: {},
    fig: "Una franja que barre la región",
  },
  {
    kicker: '8.5', title: "Área en y", sub: "derecha menos izquierda",
    body: `
      <p class="lede">Cuando las curvas están dadas como <i>x</i> en términos de <i>y</i>, divide horizontalmente: longitud (derecha − izquierda), grosor ${tex.inline('dy')}.</p>
      <div class="eq">${tex(String.raw`A = \int_c^d \big(\text{right}(y) - \text{left}(y)\big)\,dy`)}</div>
      <p>${tex.inline(String.raw`x = y^2`)} y ${tex.inline(String.raw`x = y + 2`)} se cortan donde ${tex.inline(String.raw`y^2 = y + 2`)}: <i>y</i> = −1 y <i>y</i> = 2. La recta queda a la derecha.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-1}^{2} (y + 2 - y^2)\,dy \\ &= \Big[\tfrac{y^2}{2} + 2y - \tfrac{y^3}{3}\Big]_{-1}^{2} = \frac{9}{2}\end{aligned}`)}</div>
      <p>En <i>x</i> esto requiere dos integrales, porque el borde inferior cambia en <i>x</i> = 1 (de ${tex.inline(String.raw`-\sqrt{x}`)} a la recta):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}&\int_0^1 2\sqrt{x}\,dx + \int_1^4 \big(\sqrt{x} - x + 2\big)\,dx \\ &= \tfrac{4}{3} + \tfrac{19}{6} = \tfrac{9}{2}\end{aligned}`)}</div>
      <p>Elige la variable cuyas franjas siempre van entre las mismas dos curvas.</p>`,
    cam: { target: [ST.areay + 2.0, 0.5, 0], az: 8, el: 5, dist: 21 }, lit: 'ayStrip', scene: 'areay', look: {},
    fig: "Franjas en y",
  },
  {
    kicker: '8.6', title: "Más de dos cruces", sub: "divide donde se cruzan las curvas",
    body: `
      <p class="lede">Si las curvas se cruzan dentro del intervalo, la superior y la inferior se intercambian ahí. Divide en cada cruce, o integra |<i>f</i> − <i>g</i>|.</p>
      <p>${tex.inline(String.raw`f(x) = x^3 - 3x`)} y ${tex.inline(String.raw`g(x) = x`)} se cortan donde ${tex.inline(String.raw`x^3 - 4x = 0`)}: <i>x</i> = −2, 0, 2. En [−2, 0], <i>f</i> está arriba (en <i>x</i> = −1: 2 frente a −1); en [0, 2], lo está <i>g</i>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}A &= \int_{-2}^{0} (x^3 - 4x)\,dx \\ &\quad + \int_0^2 (4x - x^3)\,dx \\ &= ${M.MX.left} + ${M.MX.right} = ${M.MX.area}\end{aligned}`)}</div>
      <p>Sin dividir, las dos partes se cancelan:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\int_{-2}^{2} \big(f - g\big)\,dx &= ${M.MX.signed} \\ \int_{-2}^{2} |f - g|\,dx &= ${M.MX.area}\end{aligned}`)}</div>
      <p>En la calculadora, integra el valor absoluto; a mano, encuentra primero todos los cruces.</p>`,
    cam: { target: [ST.multi, 0, 0], az: -6, el: 5, dist: 23 }, lit: 'mRegions', scene: 'multi', look: {},
    fig: "Dos partes que se cancelan",
  },
  {
    kicker: '8.7', title: "Secciones transversales: cuadrados y rectángulos", sub: "placas apoyadas sobre una base",
    body: `
      <p class="lede">Un sólido cuyas rebanadas tienen un área conocida <i>A</i>(<i>x</i>) tiene volumen ${tex.inline(String.raw`V = \int_a^b A(x)\,dx`)}: cada losa es área × grosor.</p>
      <p>La base es la región bajo ${tex.inline(String.raw`y = 2 - \tfrac{x^2}{2}`)}, arriba del eje <i>x</i>. Las secciones perpendiculares al eje <i>x</i> son <b>cuadrados</b> apoyados en la base, así que cada lado es el ancho de la base en ese punto, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \int_{-2}^{2} \Big(2 - \frac{x^2}{2}\Big)^2 dx \\ &= \frac{128}{15} \approx ${g(M.CS.square)}\end{aligned}`)}</div>
      <p>Para <b>rectángulos</b> cuya altura es la mitad de la base, ${tex.inline(String.raw`A = s \cdot \tfrac{s}{2}`)} y ${tex.inline(String.raw`V = \tfrac{64}{15} \approx ${g(M.CS.rect)}`)}.</p>
      <p>El lado es la distancia a lo largo de la base (superior − inferior), nunca una altura sobre el piso.</p>`,
    cam: { target: [ST.squares, 0.9, -1.0], az: 28, el: 26, dist: 21 }, lit: 'sqSlabs', scene: 'squares', look: {},
    fig: "Placas cuadradas sobre una base",
  },
  {
    kicker: '8.8', title: "Secciones transversales: triángulos y semicírculos", sub: "la misma base, otras formas",
    body: `
      <p class="lede">Solo cambia la fórmula del área. Escríbela en términos del lado <i>s</i>(<i>x</i>) a lo largo de la base y luego integra.</p>
      <table class="data">
        <tr><th>sección transversal</th><th>área</th><th><i>V</i> en esta base</th></tr>
        ${row("cuadrado, lado <i>s</i>", tex.inline('s^2'), f(M.CS.square))}
        ${row("triángulo equilátero, lado <i>s</i>", tex.inline(String.raw`\tfrac{\sqrt3}{4}s^2`), f(M.CS.tri))}
        ${row("triángulo rectángulo isósceles, cateto <i>s</i>", tex.inline(String.raw`\tfrac12 s^2`), f(M.CS.isoRight))}
        ${row("semicírculo, diámetro <i>s</i>", tex.inline(String.raw`\tfrac{\pi}{8}s^2`), f(M.CS.semi))}
      </table>
      <p>La misma base de antes, ${tex.inline(String.raw`s(x) = 2 - \tfrac{x^2}{2}`)}, así que cada volumen es el factor por ${tex.inline(String.raw`\int_{-2}^{2} s^2\,dx = \tfrac{128}{15}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V_\triangle &= \frac{\sqrt3}{4}\cdot\frac{128}{15} \approx ${g(M.CS.tri)} \\ V_\text{semi} &= \frac{\pi}{8}\cdot\frac{128}{15} = \frac{16\pi}{15} \approx ${g(M.CS.semi)}\end{aligned}`)}</div>
      <p>Un semicírculo de diámetro <i>s</i> tiene radio <i>s</i>/2, así que su área es ${tex.inline(String.raw`\tfrac12\pi(s/2)^2`)}. Usar <i>s</i> como radio es el error más común.</p>`,
    cam: { target: [ST.tri, 0.7, -1.8], az: 70, el: 22, dist: 27 }, lit: 'triSlice', scene: 'tri', look: {},
    fig: "Triángulos y semicírculos",
  },
  {
    kicker: '8.9', title: "El método de discos", sub: "giro de una región alrededor de un eje",
    body: `
      <p class="lede">Gira una región alrededor de un eje que toca a todo lo largo. Cada rebanada perpendicular al eje es un <b>disco</b> de área ${tex.inline(String.raw`\pi R^2`)}.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b R(x)^2\,dx`)}</div>
      <p>La región bajo ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4, que gira alrededor del eje <i>x</i>: el radio en <i>x</i> es la altura de la curva, ${tex.inline(String.raw`R = \sqrt{x}`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 (\sqrt{x})^2\,dx = \pi\int_0^4 x\,dx \\ &= 8\pi \approx ${g(M.DX.vol)}\end{aligned}`)}</div>
      <p><b>Alrededor del eje <i>y</i></b>, divide horizontalmente e integra en <i>y</i>. La región entre ${tex.inline(String.raw`x = y^2`)} y el eje <i>y</i>, 0 ≤ <i>y</i> ≤ 2, da discos de radio ${tex.inline('y^2')}: ${tex.inline(String.raw`\pi\int_0^2 y^4\,dy = \tfrac{32\pi}{5} \approx ${g(M.DX.yAxis)}`)}.</p>
      <p>Las rebanadas siempre son perpendiculares al eje, así que integras a lo largo de él.</p>`,
    cam: { target: [ST.discx + 2.0, 0, 0], az: 32, el: 18, dist: 22 }, lit: 'dxSolid', scene: 'discx', look: {},
    fig: "Discos alrededor del eje x",
  },
  {
    kicker: '8.10', title: "Discos alrededor de otros ejes", sub: "el radio es la distancia al eje",
    body: `
      <p class="lede">Para cualquier eje, el radio es la distancia del eje a la curva: ${tex.inline(String.raw`|f(x) - k|`)} para la recta <i>y</i> = <i>k</i>, ${tex.inline(String.raw`|h - x(y)|`)} para <i>x</i> = <i>h</i>.</p>
      <p>Gira la misma región (bajo ${tex.inline(String.raw`y = \sqrt{x}`)}, 0 ≤ <i>x</i> ≤ 4) alrededor de la recta vertical <i>x</i> = 4. Las rebanadas son horizontales, así que integra en <i>y</i> de 0 a 2. A la altura <i>y</i>, la región va de la curva, ${tex.inline(String.raw`x = y^2`)}, al eje, <i>x</i> = 4:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R(y) &= 4 - y^2 \\ V &= \pi\int_0^2 (4 - y^2)^2\,dy = \frac{256\pi}{15}\end{aligned}`)}</div>
      <p>La región toca el eje a lo largo de todo su borde (<i>x</i> = 4, 0 ≤ <i>y</i> ≤ 2), así que no hay hueco: discos, no arandelas.</p>
      <p>Escribe el radio como (más lejos) − (más cerca) para que salga positivo; al elevar al cuadrado se oculta un error de signo, pero no una distancia equivocada.</p>`,
    cam: { target: [ST.discv, 1.0, 0], az: 24, el: 22, dist: 24 }, lit: 'dvSolid', scene: 'discv', look: {},
    fig: "Discos alrededor de x = 4",
  },
  {
    kicker: '8.11', title: "El método de arandelas", sub: "un disco con un orificio",
    body: `
      <p class="lede">Cuando la región no toca el eje, cada rebanada es una <b>arandela</b>: un disco exterior menos uno interior.</p>
      <div class="eq">${tex(String.raw`V = \pi\int_a^b \big(R(x)^2 - r(x)^2\big)\,dx`)}</div>
      <p>La región entre ${tex.inline(String.raw`y = \sqrt{x}`)} y ${tex.inline(String.raw`y = x/2`)} (se cruzan en <i>x</i> = 0 y 4), alrededor del eje <i>x</i>. El radio exterior es la curva más lejana, ${tex.inline(String.raw`R = \sqrt{x}`)}; el interior es la más cercana, ${tex.inline(String.raw`r = x/2`)}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \Big(x - \frac{x^2}{4}\Big)dx \\ &= \pi\Big(8 - \frac{16}{3}\Big) = \frac{8\pi}{3}\end{aligned}`)}</div>
      <p>Eleva al cuadrado cada radio y luego resta. ${tex.inline(String.raw`\pi\int (R - r)^2\,dx`)} da ${f(M.WX.minusSquared)}, el volumen de un sólido distinto.</p>`,
    cam: { target: [ST.washx + 2.0, 0, 0], az: 30, el: 16, dist: 22 }, lit: 'wxWasher', scene: 'washx', look: {},
    fig: "Arandelas alrededor del eje x",
  },
  {
    kicker: '8.12', title: "Arandelas alrededor de otros ejes", sub: "mide cada radio desde el eje",
    body: `
      <p class="lede">Mide ambos radios desde el eje de giro, no desde el eje <i>x</i>.</p>
      <p>La misma región, girada alrededor de <i>y</i> = −1. La recta está debajo de la región, así que suma 1 a cada altura:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}R &= \sqrt{x} - (-1) = \sqrt{x} + 1 \\ r &= \tfrac{x}{2} + 1\end{aligned}`)}</div>
      <div class="eq">${tex(String.raw`\begin{aligned}V &= \pi\int_0^4 \big[R^2 - r^2\big]\,dx \\ &= \pi\int_0^4 \Big(2\sqrt{x} - \frac{x^2}{4}\Big)dx = \frac{16\pi}{3}\end{aligned}`)}</div>
      <p>El doble del volumen de la arandela alrededor del eje <i>x</i>: el hueco y el anillo crecieron.</p>
      <p>Alrededor de <i>y</i> = 2, arriba de la región, los papeles se invierten. Ahora la recta <i>y</i> = <i>x</i>/2 está más lejos: ${tex.inline(String.raw`R = 2 - \tfrac{x}{2}`)}, ${tex.inline(String.raw`r = 2 - \sqrt{x}`)} y ${tex.inline(String.raw`V = \tfrac{8\pi}{3}`)}.</p>`,
    cam: { target: [ST.washo + 2.0, -1.0, 0], az: 30, el: 14, dist: 27 }, lit: 'woSolid', scene: 'washo', look: {},
    fig: "Arandelas alrededor de y = −1",
  },
  {
    kicker: "8.13 · BC", title: "Longitud de arco", sub: "y distancia recorrida",
    body: `
      <p class="lede">Un trozo corto de una curva es casi recto: ${tex.inline(String.raw`\sqrt{dx^2 + dy^2} = \sqrt{1 + f'(x)^2}\,dx`)}. Suma los trozos:</p>
      <div class="eq">${tex(String.raw`L = \int_a^b \sqrt{1 + \big(f'(x)\big)^2}\,dx`)}</div>
      <p>Para ${tex.inline(String.raw`y = \tfrac23 x^{3/2}`)} en [0, 3], ${tex.inline(String.raw`f'(x) = \sqrt{x}`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}L &= \int_0^3 \sqrt{1 + x}\,dx \\ &= \tfrac23 (1 + x)^{3/2}\Big|_0^3 = \frac{14}{3} \approx ${g(M.AL.len)}\end{aligned}`)}</div>
      <p>Cuerdas desde abajo: todo polígono es más corto que la curva y se va acercando a ella.</p>
      <table class="data"><tr><th>cuerdas</th>${[1, 4, 16].map(n => `<td>${n}</td>`).join('')}</tr><tr><th>longitud</th>${[1, 4, 16].map(n => `<td>${f(M.chordLen(n))}</td>`).join('')}</tr></table>
      <p>Una partícula en ${tex.inline(String.raw`(x(t), y(t))`)} recorre ${tex.inline(String.raw`\int_a^b \sqrt{x'(t)^2 + y'(t)^2}\,dt`)}, la integral de su rapidez. Con <i>x</i> = <i>t</i>, ${tex.inline(String.raw`y = \tfrac23 t^{3/2}`)}, la rapidez es ${tex.inline(String.raw`\sqrt{1 + t}`)} y recorre la misma ${g(M.AL.len)} hasta <i>t</i> = 3.</p>`,
    cam: { target: [ST.arc + 1.5, 1.8, 0], az: -8, el: 5, dist: 21 }, lit: 'arcChords', scene: 'arc', look: {},
    fig: "Cuerdas que se acercan a una curva",
  },
];

// ---------- breakdowns: the facts read the live clock (s.c) ----------
const p = M.revPhase;
const slideX = (c, a, b) => { const u = p(c).slide; return u < 0 ? null : a + u * (b - a); };
export const PLATES = {
  avgCurve: { text: "La función cuyo promedio se calcula, y el área bajo ella en [0, 3], 7.5.", facts: () => [['f(x)', "x²/2 + 1"], ["∫₀³ f dx", f(M.AV.int)], ["b − a", '3']] },
  avgSamples: { text: "f evaluada en el punto medio de n partes iguales. Su media es (1/n)Σf(xᵢ) = (1/(b − a))Σf(xᵢ)Δx: una suma de Riemann sobre el ancho.", facts: s => { const n = M.avgN(s.c); return [['n', `${n}`], ["Δx", f(3 / n, 4)], ["media de las muestras", f(M.sampleMean(n), 4)]]; } },
  avgLevel: { text: "La recta roja es la media de las muestras; se estabiliza en el valor promedio, 2.5. El punto es donde f lo alcanza, x = c.", facts: s => [["media actual", f(M.sampleMean(M.avgN(s.c)), 4)], ['f_avg', f(M.AV.avg)], ['c', `√3 ≈ ${f(M.AV.c)}`]] },
  vGraph: { text: "v(t) = t² − 4t + 3: positiva (avanza) antes de t = 1 y después de t = 3, negativa entre ambos.", facts: s => { const t = M.pvTime(s.c); return [['t', f(t, 2)], ['v(t)', `${f(M.pv(t))} m/s`], ['a(t) = v′(t)', `${f(M.pa(t))} m/s²`]]; } },
  vArea: { text: "El área sobre el eje cuenta el movimiento hacia adelante; la de abajo, hacia atrás. Con signo dan el desplazamiento; todas positivas, la distancia.", facts: s => { const t = M.pvTime(s.c); return [["∫₀ᵗ v dt", `${f(M.px(t) - M.px(0))} m`], ["∫₀ᵗ |v| dt", `${f(M.pdist(t))} m`]]; } },
  particle: { text: "La posición de la partícula es x(0) más el área con signo acumulada. Da la vuelta donde v = 0.", facts: s => { const t = M.pvTime(s.c); return [['x(t)', `${f(M.px(t))} m`], ['direction', M.pv(t) > 1e-9 ? 'forward' : M.pv(t) < -1e-9 ? 'backward' : 'turning']]; } },
  rates: { text: "Dos tasas en litros por minuto. Donde se cruzan (t = 4), la cantidad deja de subir y empieza a bajar.", facts: s => { const t = M.tkTime(s.c); return [['t', `${f(t, 2)} min`], ['R(t)', `${f(M.tR(t))} L/min`], ['D(t)', `${f(M.tD(t))} L/min`]]; } },
  net: { text: "El área entre las curvas es el cambio neto de agua: azul donde R > D (ganancia), rojo donde D > R (pérdida).", facts: s => { const t = M.tkTime(s.c); return [["∫₀ᵗ (R − D) ds", `${f(M.tA(t) - M.TK.A0)} L`]]; } },
  tank: { text: "Cantidad = cantidad inicial + cambio neto. Está más lleno en t = 4, donde R − D pasa de positivo a negativo.", facts: s => { const t = M.tkTime(s.c); return [['A(t)', `${f(M.tA(t), 2)} L`], ["A′(t) = R − D", `${f(M.tR(t) - M.tD(t))} L/min`], ['max', `${f(M.TK_MAX, 2)} L en t = 4`]]; } },
  axCurves: { text: "Arriba y = 4x − x², abajo y = x². Se cruzan en x = 0 y x = 2, que son los límites.", facts: () => [['meet', "x = 0, 2"], ["superior − inferior", "4x − 2x²"]] },
  axRegion: { text: "El área acumulada es la integral de superior − inferior de 0 a x.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ["área acumulada", f(2 * x * x - 2 / 3 * x ** 3)], ['whole', `8/3 ≈ ${f(M.AX.area)}`]]; } },
  axStrip: { text: "Una tira vertical: altura superior − inferior, ancho dx. Su área es (f − g) dx.", facts: s => { const x = M.axX(s.c); return [['x', f(x)], ['height', f(M.AX.f(x) - M.AX.g(x))]]; } },
  ayCurves: { text: "x = y² abre hacia la derecha; la recta x = y + 2 queda a su derecha entre y = −1 y y = 2.", facts: () => [['meet', '(1, −1), (4, 2)'], ["derecha − izquierda", "y + 2 − y²"]] },
  ayRegion: { text: "Sumando en y, basta una integral. Sumando en x, se necesitan dos, divididas en x = 1.", facts: s => { const y = M.ayY(s.c), F = u => u * u / 2 + 2 * u - u ** 3 / 3; return [['y', f(y)], ["área acumulada", f(F(y) - F(-1))], ['whole', '9/2']]; } },
  ayStrip: { text: "Una tira horizontal: longitud derecha − izquierda, grosor dy.", facts: s => { const y = M.ayY(s.c); return [['y', f(y)], ['length', f(M.AY.right(y) - M.AY.left(y))]]; } },
  mCurves: { text: "f(x) = x³ − 3x y g(x) = x se cruzan tres veces: x = −2, 0, 2.", facts: () => [["f − g", "x³ − 4x"], ['crossings', '−2, 0, 2']] },
  mRegions: { text: "Rojo: f arriba. Azul: g arriba. La integral con signo de f − g cuenta el azul como negativo, así que se cancelan.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["∫(f − g) dx hasta ahora", f(M.mxSigned(x))], ["∫|f − g| dx hasta ahora", f(M.mxAbs(x))]]; } },
  mStrip: { text: "Una tira siempre va de la curva inferior a la superior, sea cual sea.", facts: s => { const x = M.mxX(s.c); return [['x', f(x)], ["arriba", M.MX.f(x) > M.MX.g(x) ? 'f' : 'g'], ["|f − g|", f(Math.abs(M.MX.f(x) - M.MX.g(x)))]]; } },
  sqBase: { text: "La base está sobre el piso: la región entre y = 2 − x²/2 y el eje x. Su ancho en x es el lado del cuadrado ahí.", facts: () => [['s(x)', "2 − x²/2"], ['from', "x = −2 a 2"]] },
  sqSlabs: { text: "Placas de grosor dx y volumen s² dx. En el límite, su suma es la integral.", facts: () => [["placas mostradas", `${M.CS.n}`], ["V = ∫ s² dx", `128/15 ≈ ${f(M.CS.square)}`]] },
  sqSlice: { text: "La sección transversal en x: un cuadrado de lado s(x).", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['x', f(x)], ['s(x)', f(q)], ["A(x) = s²", f(q * q)]]; } },
  triSolid: { text: "Triángulos equiláteros sobre la base: área (√3/4)s².", facts: () => [['V', f(M.CS.tri)]] },
  semiSolid: { text: "Semicírculos sobre la base, de diámetro s: radio s/2, área (π/8)s².", facts: () => [['V', `16π/15 ≈ ${f(M.CS.semi)}`]] },
  triSlice: { text: "El mismo ancho s(x) en el mismo x, con dos formas distintas encima.", facts: s => { const x = M.csX(s.c), q = M.CS.s(x); return [['s(x)', f(q)], ['triangle', f(Math.sqrt(3) / 4 * q * q)], ['semicircle', f(Math.PI / 8 * q * q)]]; } },
  dxSolid: { text: "La región girada una vuelta completa alrededor del eje x. Su volumen es π∫R² dx con R = √x.", facts: () => [['V', `8π ≈ ${f(M.DX.vol)}`]] },
  dxRegion: { text: "La región bajo y = √x de 0 a 4. Toca el eje en toda su longitud, así que las rebanadas son discos completos.", facts: () => [['area', `16/3 ≈ ${f(16 / 3)}`]] },
  dxDisc: { text: "Un disco en x: radio √x, área πx, volumen πx dx.", facts: s => { const x = slideX(s.c, 0.06, 3.94); return x === null ? [['disc', "esperando a que termine el giro"]] : [['x', f(x)], ["R = √x", f(Math.sqrt(x))], ['πR²', f(Math.PI * x)]]; } },
  dvSolid: { text: "La región girada alrededor de la recta x = 4. Las rebanadas perpendiculares a ella son horizontales, así que integra en y.", facts: () => [['V', `256π/15 ≈ ${f(M.DV.vol)}`]] },
  dvRegion: { text: "La misma región, bajo y = √x. En términos de y, va de x = y² a x = 4.", facts: () => [['y', "0 a 2"]] },
  dvDisc: { text: "Un disco horizontal a la altura y: su radio es la distancia del eje x = 4 a la curva x = y².", facts: s => { const y = slideX(s.c, 0.05, 1.95); return y === null ? [['disc', "esperando a que termine el giro"]] : [['y', f(y)], ["R = 4 − y²", f(4 - y * y)], ['πR²', f(Math.PI * (4 - y * y) ** 2)]]; } },
  wxSolid: { text: "La región entre √x y x/2 girada alrededor del eje x: un cuenco al que se le quitó un cono.", facts: () => [['V', `8π/3 ≈ ${f(M.WX.vol)}`], ["no π∫(R − r)²", f(M.WX.minusSquared)]] },
  wxRegion: { text: "Entre y = √x (más lejos del eje) y y = x/2 (más cerca). Se cruzan en x = 0 y x = 4.", facts: () => [['area', `4/3 ≈ ${f(4 / 3)}`]] },
  wxWasher: { text: "Una arandela en x: radio exterior √x, interior x/2. Área π(R² − r²).", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "esperando a que termine el giro"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x))}, ${f(x / 2)}`], ["π(R² − r²)", f(Math.PI * (x - x * x / 4))]]; } },
  woSolid: { text: "La misma región alrededor de y = −1 (la recta roja). Ambos radios se miden desde esa recta.", facts: () => [['V', `16π/3 ≈ ${f(M.WO.vol)}`]] },
  woRegion: { text: "La misma región de la página anterior; solo cambió el eje.", facts: () => [['axis', "y = −1"]] },
  woWasher: { text: "Una arandela en x: radio exterior √x + 1, interior x/2 + 1.", facts: s => { const x = slideX(s.c, 0.15, 3.85); return x === null ? [['washer', "esperando a que termine el giro"]] : [['x', f(x)], ["R, r", `${f(Math.sqrt(x) + 1)}, ${f(x / 2 + 1)}`], ["π(R² − r²)", f(Math.PI * ((Math.sqrt(x) + 1) ** 2 - (x / 2 + 1) ** 2))]]; } },
  arcCurve: { text: "y = (2/3)x^(3/2), así que dy/dx = √x y √(1 + (dy/dx)²) = √(1 + x).", facts: () => [['L', `14/3 ≈ ${f(M.AL.len)}`]] },
  arcChords: { text: "n cuerdas entre puntos igualmente espaciados. Cada una es más corta que su arco, así que el total también, y sube hacia 14/3.", facts: s => { const n = M.alN(s.c); return [['n', `${n}`], ['chords', f(M.chordLen(n), 4)], ['curve', f(M.AL.len, 4)]]; } },
  arcParticle: { text: "x = t, y = (2/3)t^(3/2). Su rapidez es √(x′² + y′²) = √(1 + t); la distancia recorrida es la integral de eso.", facts: s => { const t = M.alT(s.c); return [['t', f(t, 2)], ['speed', f(Math.sqrt(1 + t))], ['distance', f(M.alDist(t))]]; } },
};
