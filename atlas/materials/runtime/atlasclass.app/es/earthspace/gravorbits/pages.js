// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Órbitas y gravedad", sub: "cómo se mueven los planetas, las lunas y los satélites, y por qué",
    body: `
      <p class="lede">Los planetas no se mueven en círculos con rapidez constante. A principios de los años 1600, Johannes Kepler, a partir de las cuidadosas observaciones de Marte de Tycho Brahe, encontró tres reglas que todo planeta sigue. Décadas después, Isaac Newton mostró que las tres provienen de una sola causa: la gravedad.</p>
      <p>La figura muestra un planeta en una órbita alargada. Pasa a toda velocidad junto al Sol y avanza lentamente por el extremo lejano, y aun así una línea del Sol al planeta barre la misma área en cada intervalo de tiempo igual: la cuña roja cerca del Sol y la azul lejos se barrieron cada una en una décima parte de la órbita.</p>
      <p>Las mismas leyes que gobiernan el sistema solar ponen a la Luna en su órbita y mantienen los satélites sobre nosotros, y con ellas podemos pesar el Sol.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "Áreas iguales en tiempos iguales",
  },
  {
    kicker: '3.1', title: "La primera ley de Kepler", sub: "toda órbita es una elipse con el Sol en uno de los focos",
    body: `
      <p class="lede">Una <b>elipse</b> es la forma que se dibuja con un lazo de hilo alrededor de dos alfileres: la suma de las distancias a los dos alfileres (los <b>focos</b>) permanece igual, ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, donde <i>a</i> es el <b>semieje mayor</b>, la mitad del ancho más largo.</p>
      <p><b>Primera ley de Kepler:</b> cada planeta se mueve en una elipse con el Sol en uno de los focos. El otro foco está vacío. El punto más cercano es el <b>perihelio</b>, a una distancia ${tex.inline(String.raw`a(1-e)`)}; el más lejano es el <b>afelio</b>, a ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p>La <b>excentricidad</b> <i>e</i> mide qué tan alargada es la elipse, de 0 (un círculo) hacia 1. La órbita de la figura tiene <i>e</i> = ${M.ELL.e}. Las órbitas de los planetas reales son casi círculos:</p>
      <table class="data">
        <tr><th>órbita</th><th>excentricidad</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Cometa Halley</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Ejemplo.</b> La órbita de la Tierra tiene <i>a</i> = 1 UA (${sci(M.AU, 3)} m) y <i>e</i> = ${EARTH[3]}. En el perihelio, a principios de enero, está a ${F(M.EARTH_PERI, 3)} UA, cerca de ${F(M.PERI_KM)} millones de km del Sol; en el afelio, a principios de julio, a ${F(M.EARTH_APH, 3)} UA, cerca de ${F(M.APH_KM)} millones de km. Esa diferencia de cerca de 3% no es lo que causa las estaciones: la Tierra está más cerca del Sol en el invierno del hemisferio norte. Las estaciones vienen de la inclinación del eje de la Tierra.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "Una elipse y sus focos",
  },
  {
    kicker: '3.2', title: "La segunda ley de Kepler", sub: "áreas iguales en tiempos iguales",
    body: `
      <p class="lede"><b>Segunda ley de Kepler:</b> una línea del Sol a un planeta barre áreas iguales en intervalos de tiempo iguales.</p>
      <p><b>La figura.</b> Las dos cuñas son lo que barre la línea en una décima parte de la órbita. Cerca del Sol la línea es corta, así que el planeta debe recorrer un tramo largo de órbita para barrer esa área; lejos, la línea es larga, así que un tramo corto basta. Por eso un planeta se mueve más rápido en el perihelio y más lento en el afelio (la flecha muestra su rapidez).</p>
      <p>La razón entre su rapidez máxima y su rapidez mínima es</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>Para la órbita de la figura (<i>e</i> = ${M.AREA.e}) es ${F(M.SPEED_RATIO(M.AREA.e))}: cuatro veces más rápido cerca del Sol. Para la Tierra es solo ${F(M.EARTH_V_RATIO, 3)}, una diferencia de cerca de ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Los cometas en elipses largas dan la vuelta al Sol en semanas y pasan décadas muy lejos.</p>
      <p><b>Por qué.</b> La atracción del Sol siempre apunta directo hacia el Sol, así que puede acelerar o frenar a un planeta pero no puede hacerlo girar alrededor del Sol. Como resultado, el momento angular del planeta se mantiene igual, y eso equivale a áreas iguales en tiempos iguales. Un planeta que cae hacia el perihelio se acelera, igual que una pelota que rueda cuesta abajo.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "Áreas iguales en tiempos iguales",
  },
  {
    kicker: '3.3', title: "La tercera ley de Kepler", sub: "las órbitas más grandes tardan más, según una regla",
    body: `
      <p class="lede"><b>Tercera ley de Kepler:</b> el cuadrado del periodo orbital de un planeta es proporcional al cubo de su semieje mayor. Con <i>T</i> en años y <i>a</i> en UA, para cualquier cosa que orbite el Sol,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>planeta</th><th><i>a</i> (UA)</th><th><i>T</i> (años)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>La figura</b> los grafica en papel log-log, donde la ley se convierte en una recta de pendiente 3/2 (porque log <i>T</i> = 1.5 log <i>a</i>). Todos los planetas quedan sobre ella.</p>
      <p><b>Ejemplo.</b> La órbita de Marte mide ${MARS[1]} UA de ancho (su semieje mayor), así que su año dura ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} años terrestres, muy cerca del valor medido de ${MARS[2]}. Un asteroide que orbita a ${M.EX3.a} UA tarda ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} años.</p>
      <p>La regla vale para todo lo que orbita el mismo cuerpo central: las lunas de Júpiter siguen su propia <i>T</i>² ∝ <i>a</i>³, con una constante distinta, porque la constante depende de la masa del cuerpo central (página 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "La tercera ley de Kepler",
  },
  {
    kicker: '3.4', title: "La ley de la gravitación de Newton", sub: "una sola fuerza detrás de las tres leyes",
    body: `
      <p class="lede">Newton propuso que toda masa atrae a toda otra masa con una fuerza proporcional a ambas masas e inversamente proporcional al cuadrado de la distancia entre sus centros:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>La figura.</b> Las dos masas se atraen con fuerzas iguales y opuestas (la tercera ley de Newton). Al alejarse, la fuerza cae rápido: al doble de la distancia es una cuarta parte, al triple una novena parte, la curva de abajo.</p>
      <p><b>Ejemplo.</b> El Sol (${sci(M.M_SUN, 3)} kg) y la Tierra (${sci(M.M_EARTH, 3)} kg), separados ${sci(M.AU, 3)} m, se atraen con cerca de ${sci(M.F_SUN_EARTH)} N. Un estudiante de ${M.W_EX.kg} kg en la superficie de la Tierra, a ${k(M.R_E)} km de su centro, es atraído con ${k(M.WEIGHT)} N: su peso.</p>
      <p><b>De Newton a Kepler.</b> Para una órbita circular, la gravedad proporciona la fuerza centrípeta, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, y la rapidez es la circunferencia entre el periodo, ${tex.inline(String.raw`v = 2\pi r/T`)}. Juntas dan</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>que es la tercera ley de Kepler, con la constante determinada por la masa central <i>M</i>. Al revés, cualquier órbita pesa lo que rodea. La órbita de la Tierra (<i>r</i> = 1 UA, <i>T</i> = 1 año = ${sci(M.YEAR, 3)} s) da la masa del Sol:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "La gravedad entre dos masas",
  },
  {
    kicker: '3.5', title: "Satélites y lunas", sub: "cayendo alrededor de la Tierra",
    body: `
      <p class="lede">Un satélite siempre está cayendo hacia la Tierra, pero se mueve de lado tan rápido que la superficie de la Tierra se curva por debajo de él tan rápido como él cae. Para una órbita circular de radio <i>r</i> (medido desde el centro de la Tierra), la gravedad determina la rapidez y el periodo:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>Para la Tierra, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Órbita baja.</b> La Estación Espacial Internacional vuela a cerca de ${M.ISS.alt} km de altura, así que <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. Se mueve a ${F(M.ISS_V / 1000, 2)} km/s y da la vuelta en ${F(M.ISS_T / 60)} minutos, cerca de ${F(M.SIDEREAL_DAY / M.ISS_T)} veces al día.</p>
      <p><b>Órbita geoestacionaria.</b> Un satélite que da una vuelta por día sidéreo (${k(M.SIDEREAL_DAY)} s), sobre el ecuador y en el sentido en que gira la Tierra, permanece sobre un mismo punto. La tercera ley de Kepler fija su radio:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>cerca de ${k(M.GEO_ALT)} km sobre la superficie. Los satélites meteorológicos y de televisión están ahí, moviéndose a solo ${F(M.GEO_V / 1000, 2)} km/s. <b>La figura</b> está a escala: la estación roza la Tierra por encima mientras el satélite geoestacionario gira con el punto azul del ecuador.</p>
      <p>La Luna sigue la misma ley, a ${k(M.MOON.a)} km de distancia, una vez cada ${M.MOON.T} días. Las órbitas más altas siempre son más lentas y tardan más.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "Dos órbitas alrededor de la Tierra, a escala",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "Una elipse, dibujada mucho más alargada que la de un planeta para que se vea su forma.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "El Sol está en uno de los focos de la elipse. El otro foco es solo un punto en el espacio.", facts: () => [] },
  planet: { text: "El planeta. Sus distancias a los dos focos siempre suman la misma longitud, 2a.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "Un lazo de hilo alrededor de dos alfileres dibuja exactamente esta forma: la longitud del hilo nunca cambia.", facts: () => [] },
  // 3.2
  orbit2: { text: "Una órbita con excentricidad 0.6, más o menos la forma de las órbitas de algunos cometas.", facts: () => [] },
  near: { text: "El área barrida en una décima parte de la órbita cerca del perihelio: radio corto, arco largo.", facts: () => [['time', "1/10 del periodo"]] },
  far: { text: "El área barrida en una décima parte de la órbita cerca del afelio: radio largo, arco corto. La misma área.", facts: () => [['time', "1/10 del periodo"]] },
  planet2: { text: "El planeta se acelera al caer hacia el Sol y frena al alejarse.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × el promedio`]]; } },
  // 3.3
  law: { text: "T² = a³ (años, UA). En papel log-log es una recta de pendiente 3/2.", facts: () => [] },
  planets: { text: "Los ocho planetas, cada uno exactamente sobre la recta.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} UA, ${T} años`]) },
  probe3: { text: "Cualquier cuerpo que orbita el Sol, desde un asteroide cercano a la Tierra hasta un cometa lejano.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "Dos masas cualesquiera. Cada una siente una atracción del mismo tamaño hacia la otra.", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × inicial`]] },
  forces: { text: "Las fuerzas gravitacionales: iguales en magnitud, opuestas en dirección, y decrecen como 1/r².", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × inicial`]] },
  curve: { text: "F contra r: una curva de inverso del cuadrado.", facts: () => [["a 2r", '1/4'], ["a 3r", '1/9']] },
  // 3.5
  earth: { text: "La Tierra, dibujada a escala con las dos órbitas.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "La Estación Espacial Internacional, en órbita baja terrestre.", facts: () => [['altitude', `cerca de ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "Un satélite geoestacionario: una órbita por día sidéreo, así que se queda sobre un punto del ecuador. (La figura muestra a la estación dando " + M.ISS_LAPS + " vueltas al día; la cifra real es de cerca de " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
