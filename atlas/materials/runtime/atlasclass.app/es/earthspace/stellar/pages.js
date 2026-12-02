// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "El Sol y las estrellas", sub: "cómo brillan las estrellas, cuánto duran y qué producen",
    body: `
      <p class="lede">Casi toda la energía que impulsa el clima, los océanos y la vida de la Tierra viene de una estrella. El Sol brilla porque, en lo profundo de su núcleo, núcleos de hidrógeno se fusionan en helio y una pequeña parte de su masa se convierte en energía.</p>
      <p>La figura abre el Sol en corte. Su <b>núcleo</b> (rojo) es donde ocurre la fusión, a cerca de ${S.core} millones de kelvin. La energía que se produce ahí toma un camino largo y lento hacia afuera: por la <b>zona radiativa</b>, donde la luz se absorbe y se reemite una y otra vez (la trayectoria errante del fotón azul), y luego por la <b>zona convectiva</b>, donde el gas caliente sube, se enfría en la superficie y se hunde de nuevo.</p>
      <p>Este capítulo sigue esa energía del núcleo a la Tierra y luego se amplía: cuánto tiempo puede seguir brillando el Sol, cómo se comparan otras estrellas con él y cómo las estrellas fabrican los elementos químicos que forman los planetas y las personas.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "Dentro del Sol",
  },
  {
    kicker: '1.1', title: "La fusión en el núcleo del Sol", sub: "entran cuatro núcleos de hidrógeno, salen un núcleo de helio y energía",
    body: `
      <p class="lede">En el núcleo, la temperatura y la presión son tan altas que los núcleos de hidrógeno (protones) chocan con fuerza suficiente para fusionarse. Mediante una cadena de pasos llamada <b>cadena protón–protón</b>, cuatro de ellos se convierten en un núcleo de helio-4 y liberan energía, dos positrones y dos neutrinos.</p>
      <p>El núcleo de helio tiene una masa ligeramente menor que los cuatro protones que lo formaron. Con masas atómicas,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>que es ${pct(M.DM_FRAC)} de la masa inicial. La ${tex.inline(String.raw`E = mc^2`)} de Einstein dice que esa masa faltante se convirtió en energía: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV por cada núcleo de helio formado.</p>
      <p><b>¿Cuánta masa pierde el Sol?</b> El Sol emite <i>L</i> = ${sci(S.L)} watts (joules por segundo). Dividiendo entre ${tex.inline(String.raw`c^2`)}, con <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>Así que el Sol convierte cerca de ${k(M.LOSS / 1e9)} mil millones de kilogramos de masa en energía cada segundo. Como solo se pierde ${pct(M.DM_FRAC)} de la masa del hidrógeno, debe fusionar cerca de ${sci(M.FUSED, 1)} kg de hidrógeno por segundo. Aun así, el Sol es tan masivo (${sci(S.M)} kg) que apenas se nota.</p>
      <p><b>Salir.</b> La energía sale del núcleo como luz de alta energía. En la zona radiativa el gas es tan denso que la luz recorre solo una distancia diminuta antes de ser absorbida y reemitida en una dirección al azar, así que la energía tarda muchos miles de años en atravesarla. En el ${pct(1 - S.radR, 0)} exterior del radio, la convección lleva la energía hasta la <b>fotosfera</b>, la superficie visible, a cerca de ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "El hidrógeno que se fusiona en helio",
  },
  {
    kicker: '1.2', title: "La luz solar que llega a la Tierra", sub: "la misma energía repartida sobre esferas cada vez más grandes",
    body: `
      <p class="lede">El Sol envía su energía por igual en todas direcciones. A una distancia <i>d</i>, esa energía se reparte sobre una esfera de área ${tex.inline(String.raw`4\pi d^2`)}, así que la energía que llega a cada metro cuadrado disminuye como ${tex.inline(String.raw`1/d^2`)}: la <b>ley del inverso del cuadrado</b>.</p>
      <p><b>La figura.</b> La luz que pasa por un cuadrado a la distancia <i>d</i> cubre 4 cuadrados a 2<i>d</i> y 9 cuadrados a 3<i>d</i>. Al doble de distancia, una cuarta parte de la energía por metro cuadrado; al triple, una novena parte.</p>
      <p>A la distancia de la Tierra, 1 unidad astronómica (UA) o ${sci(M.AU, 3)} m, la energía por metro cuadrado que mira al Sol, con <i>L</i> = ${sci(S.L)} W, es</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>Esta es la <b>constante solar</b>, medida por encima de la atmósfera. La misma ley da la de los otros planetas:</p>
      <table class="data">
        <tr><th>planeta</th><th>distancia (UA)</th><th>luz solar (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>La luz cruza 1 UA en ${k(M.LIGHT_S)} segundos, cerca de ${F(M.LIGHT_S / 60)} minutos: vemos al Sol como era hace ${F(M.LIGHT_S / 60)} minutos.</p>
      <p><b>¿Es constante?</b> Casi. La emisión del Sol sube y baja solo cerca de ${M.CYCLE.swing}% durante el <b>ciclo de manchas solares</b> de unos ${M.CYCLE.years} años, cuando su superficie está más y menos activa. Las erupciones solares y las partículas del <b>viento solar</b> aún pueden perturbar satélites, radio y redes eléctricas, y producir las auroras.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "La ley del inverso del cuadrado",
  },
  {
    kicker: '1.3', title: "La vida del Sol", sub: "unos 10 mil millones de años de hidrógeno, luego una gigante, luego una enana",
    body: `
      <p class="lede">La vida de una estrella es una contienda entre la gravedad que la jala hacia adentro y la presión del gas caliente que empuja hacia afuera. La fusión mantiene el núcleo lo bastante caliente para contener la gravedad, mientras el núcleo tenga hidrógeno que fusionar.</p>
      <p><b>La figura</b> recorre la vida del Sol en una línea de tiempo:</p>
      <table class="data">
        <tr><th>etapa</th><th>miles de millones de años</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>El Sol se formó hace cerca de ${S.age} mil millones de años a partir de una nube de gas y polvo en colapso, así que está un poco antes de la mitad de su vida de unos ${S.life} mil millones de años en la <b>secuencia principal</b>. Conforme el helio se acumula en el núcleo, este se contrae lentamente y se calienta, y el Sol se vuelve más brillante: el Sol joven emitía solo cerca de ${Math.round(M.YOUNG * 100)}% de la energía que emite hoy.</p>
      <p>En cerca de ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} mil millones de años se agotará el hidrógeno del núcleo. El núcleo se contraerá y las capas externas se hincharán hasta formar una <b>gigante roja</b> de cerca de ${M.GIANT_R} veces el radio actual, cerca de la órbita de la Tierra. Luego el núcleo fusionará helio en carbono y oxígeno durante un tiempo. Por último, las capas externas se alejarán como una envoltura brillante (una nebulosa planetaria) y dejarán una <b>enana blanca</b>: un núcleo de cerca de ${M.DWARF.mass} masas solares, ${M.DWARF.size}, que se enfría lentamente.</p>
      <p><b>La evidencia.</b> No podemos observar a una estrella vivir miles de millones de años. En cambio, los astrónomos observan miles de estrellas en distintas etapas y las comparan con modelos construidos con la física del gas, la gravedad y la fusión, comprobados con la masa, el tamaño y el brillo del propio Sol y con los neutrinos de su núcleo.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "La vida del Sol, esquemática",
  },
  {
    kicker: '1.4', title: "Estrellas de todas las masas", sub: "el diagrama de Hertzsprung–Russell",
    body: `
      <p class="lede">Si graficas las estrellas por temperatura superficial y luminosidad (potencia total, en Soles), no se dispersan al azar. La mayoría cae en una banda, la <b>secuencia principal</b>: estrellas que fusionan hidrógeno en su núcleo. Esta gráfica es el <b>diagrama de Hertzsprung–Russell (H-R)</b>.</p>
      <p>La temperatura va al revés, con lo caliente a la izquierda, y la luminosidad está en una escala donde cada línea es diez veces la de abajo. Sobre la secuencia principal están las gigantes y las <b>supergigantes</b>, enormes y brillantes pero frías (Betelgeuse); debajo están las <b>enanas blancas</b>, calientes pero diminutas y tenues (Sirio B).</p>
      <p><b>La masa decide.</b> A lo largo de la secuencia principal, las estrellas más masivas son más calientes y mucho más luminosas. Una regla práctica es ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (en Soles). La vida de una estrella es su combustible (∝ <i>M</i>) dividido entre qué tan rápido lo quema (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: mil millones de años.)</p>
      <table class="data">
        <tr><th>masa (Soles)</th><th>luminosidad (Soles)</th><th>vida</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} mil millones de años` : `${k(r.t * 1000)} millones de años`}</td></tr>`).join('')}
      </table>
      <p>Una estrella con 10 veces la masa del Sol brilla cerca de ${k(M.lum(10))} veces más y dura solo unos ${k(M.msLife(10) * 1000)} millones de años. Las enanas rojas más pequeñas brillarán mucho más tiempo del que el universo ha existido hasta ahora.</p>
      <p><b>Cómo terminan</b> también depende de la masa. Las estrellas como el Sol se convierten en enanas blancas. Las estrellas de más de unas ${M.SN_MIN} masas solares terminan en una <b>supernova</b> y dejan una estrella de neutrones o un agujero negro.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "El diagrama H-R",
  },
  {
    kicker: '1.5', title: "De dónde vienen los elementos", sub: "formados en el Big Bang, en las estrellas y en sus explosiones",
    body: `
      <p class="lede">El Big Bang produjo casi solo hidrógeno y helio, con una traza de litio. Casi todos los demás elementos, el carbono que hay en ti, el oxígeno que respiras, el hierro de tu sangre, se formaron después dentro de las estrellas: la <b>nucleosíntesis estelar</b>.</p>
      <p><b>De helio a carbono.</b> Cuando al núcleo de una estrella se le acaba el hidrógeno, se contrae y se calienta hasta que el helio puede fusionarse. Tres núcleos de helio-4 (partículas alfa) se unen en carbono-12, el <b>proceso triple alfa</b> de la figura:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>Esa masa se convierte en ${M.E3_MEV.toFixed(2)} MeV de energía. Al agregar otro núcleo de helio al carbono se forma oxígeno.</p>
      <p><b>Capas.</b> Una estrella de más de unas ${M.SN_MIN} veces la masa del Sol llega más lejos. Cada vez que se acaba un combustible, el núcleo se contrae, se calienta y empieza a fusionar la ceniza de la etapa anterior, mientras los combustibles anteriores siguen quemándose en capas a su alrededor, como las capas de una cebolla: hidrógeno, helio, carbono, oxígeno y neón, silicio y, en el centro, hierro.</p>
      <p><b>Por qué el hierro es el final.</b> Los núcleos de hierro y níquel son los más fuertemente ligados de todos (cerca de ${M.BIND.Fe56} MeV por nucleón para el hierro-56). Fusionar núcleos más ligeros hacia ellos libera energía; fusionar hierro en algo más pesado requiere energía. Sin energía que lo sostenga, un núcleo de hierro de cerca de ${M.CHANDRA} masas solares colapsa en menos de un segundo y la estrella explota como <b>supernova</b>.</p>
      <p><b>Más pesados que el hierro.</b> Los elementos más allá del hierro se forman cuando los núcleos capturan neutrones: lentamente en las estrellas gigantes (el proceso s) y con rapidez en las supernovas y en las colisiones de estrellas de neutrones (el proceso r), la fuente de gran parte del oro, el platino y el uranio de la Tierra. Las explosiones y los vientos estelares esparcen todo al espacio, donde se reúne en nuevas estrellas y planetas.</p>
      <p><b>La evidencia</b> está en la luz de las estrellas: cada elemento absorbe y emite su propio conjunto de longitudes de onda, así que el <b>espectro</b> de una estrella muestra de qué está hecha. Las estrellas viejas tienen menos elementos pesados que las jóvenes como el Sol, que se formó de gas ya enriquecido por generaciones anteriores.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "Capas de una estrella masiva",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "El núcleo del Sol, hasta cerca de una cuarta parte de su radio. Solo aquí hace suficiente calor y hay suficiente densidad para que el hidrógeno se fusione.", facts: () => [['temperature', `${S.core} millones de K`], ["masa a energía", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "La zona radiativa. La energía se mueve hacia afuera como luz, absorbida y reemitida en direcciones al azar, así que tarda muchos miles de años en atravesarla.", facts: () => [['extent', `${S.coreR}–${S.radR} del radio`]] },
  convect: { text: "La zona convectiva. El gas calentado desde abajo sube, cede su calor en la superficie y se hunde otra vez, en celdas que se ven en la superficie como gránulos.", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "La trayectoria de un fotón, dibujada mucho más corta que la real: una caminata al azar fuera del núcleo, luego un viaje hacia arriba por convección y luego 8 minutos hasta la Tierra.", facts: () => [["Del Sol a la Tierra", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "La reacción neta de la cadena protón–protón: cuatro protones se convierten en un núcleo de helio-4 (dos protones, dos neutrones), y la masa perdida se libera como energía.", facts: () => [["masa perdida", pct(M.DM_FRAC)], ["energía por He", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "El Sol irradia por igual en todas direcciones, así que su potencia total se reparte sobre una esfera a su alrededor.", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "La misma luz cruza 1 cuadrado a d, 4 a 2d y 9 a 3d: la energía por cuadrado disminuye como 1/d².", facts: () => [["a 2d", '1/4'], ["a 3d", '1/9']] },
  light: { text: "La luz conserva su energía al viajar; solo se reparte sobre un área mayor.", facts: () => [["en la Tierra", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "La vida del Sol en miles de millones de años, de una nube en colapso a una enana blanca que se enfría.", facts: () => [["edad actual", `${S.age} mil millones de años`]] },
  proto: { text: "Una protoestrella: una nube de gas y polvo que colapsa por la gravedad y se calienta al encogerse, hasta que su núcleo alcanza millones de kelvin y empieza la fusión.", facts: () => [] },
  main: { text: "La secuencia principal: el hidrógeno se fusiona de manera estable en el núcleo. Es la mayor parte de la vida de una estrella.", facts: () => [['length', `cerca de ${S.life} mil millones de años`]] },
  giant: { text: "Una gigante roja: con el hidrógeno del núcleo agotado, el núcleo se contrae y las capas externas se hinchan y se enfrían.", facts: () => [['radius', `cerca de ${M.GIANT_R} × el actual`]] },
  dwarf: { text: "Una enana blanca: el núcleo sobrante, que ya no se fusiona y brilla solo por el calor almacenado.", facts: () => [['mass', `cerca de ${M.DWARF.mass} Soles`]] },
  today: { text: "Dónde está el Sol ahora.", facts: () => [['age', `${S.age} mil millones de años`]] },
  star: { text: "El tamaño del Sol a lo largo de su vida, esquemático: la gigante roja se dibuja mucho más pequeña de lo que será.", facts: () => [] },
  // 1.4
  mainseq: { text: "Las estrellas que fusionan hidrógeno en su núcleo están a lo largo de esta banda, de las enanas rojas frías y tenues (abajo a la derecha) a las estrellas azules calientes y brillantes (arriba a la izquierda).", facts: () => [["regla práctica", "L ≈ M^3.5"]] },
  stars: { text: "Seis estrellas reales, con valores de catálogo redondeados.", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "Una estrella de la secuencia principal con la masa indicada: las más pesadas son más calientes, mucho más brillantes y viven mucho menos.", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Soles`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Soles`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} mil millones de años`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `La capa de ${s.name}, ${s.key === 'sFe' ? "el núcleo" : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: "Tres núcleos de helio-4 forman un núcleo de carbono-12; la masa perdida se libera como energía.", facts: () => [["masa perdida", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
