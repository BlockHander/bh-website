// Chapter 2, page by page: water waves (linear wave theory). Text and charts on the left page; on the right, the
// camera, the lit thing and the scene. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';
import { chart, sample } from '../flow.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const W = M.SWELL, SH = M.SHALLOW, GR = M.GROUP, SO = M.SHOAL, TS = M.TSUNAMI;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Olas del agua", sub: "la energía se mueve, el agua se queda",
    body: `
      <p class="lede">Un oleaje cruza un océano, pero el agua que lo forma no. Cada partícula da un pequeño giro y vuelve a donde empezó; solo siguen adelante la <b>forma</b> y la <b>energía</b>.</p>
      <p>La figura es un oleaje de ${W.H} m con un periodo de ${W.T} s: crestas separadas ${f(W.L, 0)} m, que avanzan a ${f(W.c, 1)} m/s. Cada punto es una partícula de agua, que gira una vez por ola. La roja está en la superficie.</p>
      <p>Este capítulo usa la <b>teoría lineal de olas (de Airy)</b>: olas pequeñas, así que la pendiente de la superficie es pequeña, sobre agua que de otro modo está quieta. Explica por qué las olas largas superan a las cortas, por qué un tsunami cruza un océano a la rapidez de un avión y por qué las olas se empinan y rompen en una playa.</p>
      <p class="hintline">Movimiento dibujado ${M.DRAW}× más grande de lo que es.</p>`,
    cam: cam('orbits', 23, { az: -12, el: 8 }), lit: 'swell', look: {}, scene: 'orbits',
    fig: "Partículas girando bajo un oleaje",
  },
  {
    kicker: '2.1', title: "Describir una ola", sub: "altura, longitud, periodo, rapidez",
    body: `
      <p class="lede">La superficie de una ola pequeña es un coseno viajero:</p>
      <div class="eq">${tex(String.raw`\eta(x, t) = \frac{H}{2}\cos(kx - \omega t), \qquad k = \frac{2\pi}{\lambda},\quad \omega = \frac{2\pi}{T}`)}</div>
      <p>La <b>altura</b> <i>H</i> va de cresta a valle (${W.H} m), la <b>longitud de onda</b> λ de cresta a cresta (${f(W.L, 1)} m) y el <b>periodo</b> <i>T</i> es el tiempo entre crestas que pasan por un punto (${W.T} s). Una cresta avanza una longitud de onda por periodo, así que su rapidez, la <b>rapidez de fase</b> o celeridad, es</p>
      <div class="eq">${tex(String.raw`c = \frac{\lambda}{T} = \frac{\omega}{k} = ${f(W.c, 1)}\text{ m/s}`)}</div>
      <p>La <b>pendiente</b> <i>H</i>/λ = ${f(W.steep, 3)} es lo que aquí significa “pequeña”: la teoría lineal vale mientras sea de unos cuantos por ciento.</p>
      <p class="hintline">Alturas dibujadas unas 9× más grandes que las longitudes.</p>`,
    cam: cam('anatomy', 23, { az: -6, el: 5 }), lit: 'crest', look: {}, scene: 'anatomy',
    fig: "Altura, longitud de onda y una cresta en marcha",
  },
  {
    kicker: '2.2', title: "La relación de dispersión", sub: "las olas largas viajan más rápido",
    body: `
      <p class="lede">La gravedad jala hacia abajo una cresta elevada; la inercia del agua la lleva más allá del nivel. Al resolver la ecuación de Laplace para el flujo de abajo, con ese equilibrio en la superficie, se relaciona la frecuencia con el número de onda y el tirante <i>h</i>:</p>
      <div class="eq">${tex(String.raw`\omega^2 = g k \tanh(kh)`)}</div>
      <p>Así que la rapidez <i>c</i> = ω/<i>k</i> depende de la longitud de onda: las olas del agua son <b>dispersivas</b>. Dos límites:</p>
      <div class="eq">${tex(String.raw`kh \gg 1:\; c = \sqrt{\frac{g\lambda}{2\pi}} \qquad\quad kh \ll 1:\; c = \sqrt{g h}`)}</div>
      <p>El agua profunda (<i>h</i> &gt; λ/2) no siente el fondo: las olas más largas son más rápidas. El agua somera (<i>h</i> &lt; λ/20) frena a todas las olas hasta el mismo √(<i>gh</i>). En la gráfica, <i>h</i> = ${M.DISP_H} m: las olas cortas siguen la curva de aguas profundas y las largas se aplanan en ${f(M.cShallow(M.DISP_H))} m/s. El oleaje de ${W.T} s que llega aquí se ha frenado a ${f(M.DISP.swell)} m/s y acortado a ${f(M.DISP.swellL, 1)} m; su periodo no cambia.</p>`,
    cam: cam('disp', 25, { az: -6, el: 5, dx: 0.4 }), lit: 'disp', look: {}, scene: 'disp',
    fig: "Rapidez de la ola contra longitud de onda, con 10 m de profundidad",
  },
  {
    kicker: '2.3', title: "Aguas profundas", sub: "círculos que se desvanecen con la profundidad",
    body: `
      <p class="lede">Bajo una ola de aguas profundas cada partícula se mueve en un círculo. En la superficie su radio es <i>H</i>/2 = ${f(W.a, 1)} m y su rapidez ${tex.inline(String.raw`a\omega`)} = ${f(W.u)} m/s, mucho menos que los ${f(W.c, 1)} m/s de la cresta. Más abajo, los círculos se achican exponencialmente:</p>
      <div class="eq">${tex(String.raw`r(z) = \frac{H}{2}\,e^{kz} \qquad (z \le 0)`)}</div>
      <p>A media longitud de onda de profundidad (${f(W.L / 2, 0)} m) la órbita es <i>e</i><sup>−π</sup> = ${f(100 * W.half, 1)}% de la de la superficie: un submarino ahí apenas siente una tormenta. Por eso también “profunda” significa <i>h</i> &gt; λ/2: el fondo queda fuera de su alcance.</p>
      <p>En aguas profundas <i>c</i> = <i>gT</i>/2π y λ = <i>gT</i>²/2π, así que un oleaje de ${W.T} s mide ${f(W.L, 0)} m de largo. Mide el periodo de las olas en una playa y sabrás de qué tan lejos vienen y con qué rapidez.</p>
      <div class="charts">${chart({ x0: 0, x1: 80, y0: 0, y1: 100, xlabel: "profundidad bajo la superficie (m)", ylabel: "tamaño de la órbita, % del de la superficie", label: "Tamaño de la órbita contra profundidad: una caída exponencial hasta 4 por ciento a media longitud de onda", h: 140,
        series: [{ pts: sample(d => 100 * M.decay(-d), 0, 80) }], marks: [[W.L / 2, 100 * W.half, 'λ/2', -10, -10]] })}</div>`,
    cam: cam('orbits', 20, { az: -4, el: 3 }), lit: 'decay', look: {}, scene: 'orbits',
    fig: "Órbitas que se achican con la profundidad",
  },
  {
    kicker: '2.4', title: "Aguas someras y tsunamis", sub: "toda ola a √(gh)",
    body: `
      <p class="lede">Cuando la ola es mucho más larga que la profundidad del agua, las órbitas se aplanan en <b>elipses</b>. El agua se mueve de un lado a otro casi tanto en el fondo como arriba, y la rapidez ya no depende de la longitud de onda. En esta plataforma de ${SH.h} m una ola de ${SH.T} s mide ${f(SH.L, 0)} m de largo (<i>h</i>/λ = ${f(SH.ratio, 3)}) y avanza a ${f(SH.c, 2)} m/s; √(<i>gh</i>) da ${f(SH.cs, 2)} m/s.</p>
      <p>Un <b>tsunami</b>, provocado por un sismo que levanta el fondo del mar, puede medir cien kilómetros de largo, así que hasta el océano profundo es somero para él:</p>
      <table class="data"><tr><th></th><th>profundidad</th><th><i>c</i> = √(<i>gh</i>)</th></tr>
        ${TS.map(t => `<tr><td>${t.where}</td><td>${t.h.toLocaleString('en-US')} m</td><td>${f(t.c, 0)} m/s = ${f(t.kmh, 0)} km/h</td></tr>`).join('')}</table>
      <p>Al llegar al agua somera se frena de la rapidez de un avión de pasajeros a la de una carrera. La parte de atrás alcanza al frente, la ola se acorta y su energía se amontona en altura.</p>
      <p class="hintline">Movimiento lateral dibujado ${M.XDRAW}× más grande de lo que es.</p>`,
    cam: cam('shallow', 22, { az: -6, el: 4 }), lit: 'ellipses', look: {}, scene: 'shallow',
    fig: "Órbitas aplanadas en una plataforma somera",
  },
  {
    kicker: '2.5', title: "Velocidad de grupo", sub: "la energía viaja con su propia rapidez",
    body: `
      <p class="lede">Suma dos olas de longitud ligeramente distinta y producen pulsos: las crestas quedan agrupadas bajo una <b>envolvente</b>. Cada cresta viaja con la rapidez de fase, pero la envolvente, y con ella la energía, viaja con la <b>velocidad de grupo</b>:</p>
      <div class="eq">${tex(String.raw`c_g = \frac{d\omega}{dk} = \frac{c}{2}\left(1 + \frac{2kh}{\sinh 2kh}\right)`)}</div>
      <p>En aguas profundas <i>c</i><sub>g</sub> = <i>c</i>/2; en aguas someras <i>c</i><sub>g</sub> = <i>c</i>. Aquí, dos olas de aguas profundas de ${f(GR.L1, 1)} m y ${f(GR.L2, 1)} m de largo: las crestas avanzan a ${f(GR.c, 2)} m/s y la envolvente a ${f(GR.cg, 2)} m/s.</p>
      <p>Sigue la cresta roja: nace en la parte de atrás de un grupo, crece al pasar por el centro y muere al frente. Un oleaje de una tormenta lejana llega en esos grupos (“series”), y su energía ha cruzado el océano a <i>c</i><sub>g</sub>, no a <i>c</i>.</p>
      <p class="hintline">Se muestra ${GR.speed}× más rápido que en la realidad; alturas sin escala.</p>`,
    cam: cam('group', 22, { az: -6, el: 4 }), lit: 'envelope', look: {}, scene: 'group',
    fig: "Crestas que corren por una envolvente más lenta",
  },
  {
    kicker: '2.6', title: "Asomeramiento y rompiente", sub: "más lenta, más corta, más alta, y rompe",
    body: `
      <p class="lede">Al llegar a la costa, una ola conserva su periodo pero se frena, así que se acorta: esta ola de ${SO.T} s mide ${f(SO.L0, 0)} m de largo con ${SO.h0} m de agua y ${f(SO.Lb, 0)} m de largo donde rompe. Su flujo de energía, la energía por área por <i>c</i><sub>g</sub>, no tiene adónde ir, así que al bajar <i>c</i><sub>g</sub> la altura sube:</p>
      <div class="eq">${tex(String.raw`H\sqrt{c_g} = \text{constant} \quad\Rightarrow\quad \frac{H}{H_0} = \sqrt{\frac{c_{g0}}{c_g}}`)}</div>
      <p>Una ola rompe cuando ya no puede sostener su cresta. En aguas someras eso ocurre cuando <i>H</i> ≈ ${SO.gamma}<i>h</i> (límite de McCowan); en aguas profundas, cuando la pendiente pasa de cerca de 1/7. Esta ola de ${SO.H0} m crece hasta ${f(SO.Hb)} m y rompe con ${f(SO.hb)} m de agua, a ${f(SO.len - SO.xb, 0)} m de la orilla.</p>
      <div class="charts">${chart({ x0: 0, x1: SO.h0, y0: 0, y1: 2, xlabel: "profundidad h (m)", ylabel: "altura de la ola H (m)", label: "Altura de la ola contra profundidad durante el asomeramiento, y la línea de rompiente H = 0.78h", h: 140, xlabels: [0, SO.h0],
        series: [{ pts: sample(h => M.heightAt(h), SO.hb, SO.h0) }, { cls: 'trend', pts: [[0, 0], [2 / SO.gamma, 2]], tag: [1.5, SO.gamma * 1.5, "H = 0.78h"] }], marks: [[SO.hb, SO.Hb, 'breaks', 8, 4]] })}</div>`,
    cam: cam('shoal', 22, { az: -8, el: 4 }), lit: 'break', look: {}, scene: 'shoal',
    fig: "Una ola que se asomera y rompe en una playa",
  },
];

export const PLATES = {
  swell: { text: `Cada partícula da una vuelta a su órbita por periodo de la ola. Su rapidez es mucho menor que la de la cresta: la forma avanza, el agua no.`,
    facts: () => [['T', `${W.T} s`], ["λ = gT²/2π", `${f(W.L, 1)} m`], ["c = λ/T", `${f(W.c, 2)} m/s`], ["rapidez en la órbita aω", `${f(W.u, 2)} m/s`]] },
  decay: { text: `Las órbitas se achican un factor e por cada λ/2π de profundidad (${f(1 / W.k, 1)} m aquí).`,
    facts: () => [['k', `${f(W.k, 4)} 1/m`], ["a 8 m", `${f(100 * M.decay(-8), 1)}%`], ["a 28 m", `${f(100 * M.decay(-28), 1)}%`], ["a λ/2", `${f(100 * W.half, 1)}%`]] },
  anatomy: { text: `La superficie de una ola pequeña: un coseno que se mueve hacia la derecha.`,
    facts: () => [['H', `${W.H} m`], ['λ', `${f(W.L, 1)} m`], ['T', `${W.T} s`], ['H/λ', f(W.steep, 4)]] },
  crest: { text: `Una cresta avanza una longitud de onda en un periodo.`,
    facts: () => [["k = 2π/λ", `${f(W.k, 4)} 1/m`], ["ω = 2π/T", `${f(W.w, 4)} 1/s`], ["c = ω/k", `${f(W.c, 2)} m/s`]] },
  disp: { text: `Cada longitud de onda tiene su propia rapidez. Con 10 m de agua, las olas cortas no sienten el fondo y siguen la curva de aguas profundas; las largas quedan limitadas a √(gh).`,
    facts: () => [['h', `${M.DISP_H} m`], ["λ = 20 m", `${f(M.cOfLambda(20, M.DISP_H), 2)} m/s`], ["λ = 100 m", `${f(M.cOfLambda(100, M.DISP_H), 2)} m/s`], ["λ = 300 m", `${f(M.cOfLambda(300, M.DISP_H), 2)} m/s`], ['√(gh)', `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  limits: { text: `La recta de aguas profundas sube sin fin como √λ; la de aguas someras es plana. La curva verdadera se aleja de la primera y se une a la segunda.`,
    facts: () => [["profundas, λ = 20 m", `${f(M.cDeep(20), 2)} m/s`], ["someras, h = 10 m", `${f(M.cShallow(M.DISP_H), 2)} m/s`]] },
  shallow: { text: `Una ola larga en una plataforma: la rapidez la fija solo la profundidad.`,
    facts: () => [['h', `${SH.h} m`], ['T', `${SH.T} s`], ['λ', `${f(SH.L, 1)} m`], ['c', `${f(SH.c, 2)} m/s`], ['√(gh)', `${f(SH.cs, 2)} m/s`]] },
  ellipses: { text: `Cerca del fondo el movimiento vertical desaparece (el agua no puede atravesar el piso), pero el vaivén lateral es casi tan grande como arriba.`,
    facts: () => [0.4, 3.4].flatMap(z => { const [A, Bv] = M.ellipse(z); return [[`${f(z, 1)} m sobre el fondo: de lado a lado`, `${f(A, 2)} m`], [`${f(z, 1)} m sobre el fondo: arriba y abajo`, `${f(Bv, 3)} m`]]; }) },
  group: { text: `Dos olas de longitud casi igual, sumadas: donde sus crestas coinciden la suma es alta; medio pulso después se cancelan.`,
    facts: () => [["λ₁, λ₂", `${f(GR.L1, 1)} m, ${f(GR.L2, 1)} m`], ["un grupo", `${f(GR.packet, 0)} m de largo`], ["crestas c", `${f(GR.c, 2)} m/s`]] },
  envelope: { text: `La envolvente es el pulso lento entre las dos olas. Se mueve a Δω/Δk, la velocidad de grupo.`,
    facts: () => [['Δω/Δk', `${f(GR.cg, 2)} m/s`], ["c_g / c", f(GR.cg / GR.c, 3)]] },
  beach: { text: `La ola se frena y se acorta al volverse somera el agua, y su altura crece para llevar el mismo flujo de energía.`,
    facts: () => [["mar adentro: h, H, λ", `${SO.h0} m, ${SO.H0} m, ${f(SO.L0, 1)} m`], ["al romper: h, H, λ", `${f(SO.hb, 2)} m, ${f(SO.Hb, 2)} m, ${f(SO.Lb, 1)} m`]] },
  break: { text: `Pasada esta línea la cresta supera al agua que tiene debajo y se derrama o se enrosca; la ola rota llega a la orilla como un frente de choque, con su altura cerca de 0.78h.`,
    facts: () => [["H / h al romper", f(SO.Hb / SO.hb, 3)], ["distancia a la orilla", `${f(SO.len - SO.xb, 1)} m`]] },
};
