// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "La historia de la Tierra", sub: "cómo leer la edad de las rocas y 4.5 mil millones de años de cambio",
    body: `
      <p class="lede">La Tierra tiene unos ${M.EARTH_AGE} mil millones de años. Nadie estuvo ahí para verla formarse, así que ¿cómo lo sabemos? Las rocas guardan el tiempo: algunos de los átomos encerrados en ellas se desintegran a un ritmo constante y conocido, como la arena que cae por un reloj de arena.</p>
      <p>La figura muestra ese reloj. Una charola contiene 100 átomos radiactivos «padre» (rojos). Cada uno se desintegra en un átomo «hijo» (azul) en un momento al azar, pero en promedio la mitad ya no está después de una <b>vida media</b>, la mitad del resto después de la siguiente, y así sucesivamente. Si cuentas los padres y los hijos en una roca, puedes leer hace cuánto se formó.</p>
      <p>Este capítulo usa ese reloj para fechar la Tierra y el sistema solar, para mostrar que el fondo oceánico es joven mientras que partes de los continentes son antiquísimas, para presentar la escala del tiempo geológico y para seguir cómo la vida y el planeta se han transformado mutuamente.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "Átomos que se desintegran",
  },
  {
    kicker: '4.1', title: "Datación radiométrica", sub: "la desintegración radiactiva como reloj",
    body: `
      <p class="lede">Un isótopo radiactivo <b>padre</b> se desintegra en un isótopo estable <b>hijo</b>. Nadie puede decir cuándo se desintegrará un solo átomo, pero un gran número de ellos se desintegra a un ritmo constante y predecible, determinado por la <b>vida media</b>: el tiempo que tarda en desintegrarse la mitad de los átomos padre. El calor, la presión y la química no la cambian.</p>
      <table class="data">
        <tr><th>padre</th><th>hijo</th><th>vida media</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>Después de <i>n</i> vidas medias, la fracción de padre que queda es ${tex.inline(String.raw`(1/2)^n`)}: la mitad, un cuarto, un octavo. <b>La figura</b> corre ${M.DECAY.halves} vidas medias con ${M.DECAY.n} átomos; los conteos oscilan alrededor de la curva suave porque cada átomo se desintegra al azar.</p>
      <p><b>Leer el reloj.</b> Cuando un mineral cristaliza atrapa átomos padre pero (en los minerales adecuados) ningún hijo. A partir de entonces, cada átomo hijo que contiene fue alguna vez un padre. Si una roca tiene 3 átomos hijo por cada padre, queda una cuarta parte del padre original: ${tex.inline(String.raw`(1/2)^2`)}, así que han pasado ${EX1n()} vidas medias. En general</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Ejemplo</b> (hipotético). Un circón tiene 1 átomo de plomo-206 por cada 7 de uranio-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} mil millones de años.</p>
      <p>Cada isótopo sirve para un intervalo de edades: el uranio para las rocas más antiguas, el potasio-argón para capas volcánicas y el carbono-14 para seres que alguna vez estuvieron vivos, de hasta unos 50,000 años. Los geólogos comparan un método con otro y con el orden de las capas de roca.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "Vidas medias",
  },
  {
    kicker: '4.2', title: "La edad de la Tierra", sub: "fechada con meteoritos, la Luna y cristales antiguos",
    body: `
      <p class="lede">La superficie de la Tierra se rehace constantemente, así que no sobrevive ninguna roca de su nacimiento. Su edad proviene del resto del sistema solar, que se formó al mismo tiempo, y de las piezas más antiguas de la Tierra que quedan.</p>
      <p><b>La figura</b> muestra lo más antiguo que se ha fechado en cada lugar (miles de millones de años):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Los meteoritos</b> son escombros sobrantes del nacimiento del sistema solar, que nunca se fundieron ni se reciclaron. Sus granos más antiguos tienen ${A.cai.age} mil millones de años, y los isótopos de plomo de los meteoritos y de las rocas terrestres dan la edad de la Tierra: ${M.EARTH_AGE} ± ${M.EARTH_ERR} mil millones de años. Clair Patterson obtuvo por primera vez este número en 1956.</p>
      <p><b>La Luna y Marte</b> no tienen tectónica de placas y la Luna no tiene clima, así que sus superficies conservan roca antigua y cráteres del sistema solar temprano, cuando los impactos eran mucho más comunes. Las muestras del Apolo llegan a ${A.moon.age} mil millones de años.</p>
      <p><b>En la Tierra</b> la roca más antigua, el gneis de Acasta, tiene ${A.acasta.age} mil millones de años, pero unos diminutos cristales de circón en una roca más joven de Australia tienen ${A.zircon.age} mil millones de años. Su química sugiere que para entonces ya existía agua líquida.</p>
      <p><b>Por qué tan poco de la Tierra es tan antiguo:</b> la tectónica de placas lleva el fondo oceánico hacia el manto, y la erosión química y física desgastan la roca y la reconstruyen, así que la mayor parte de la superficie de la Tierra es mucho más joven que el planeta. El fondo oceánico nunca tiene más de unos ${M.OLDEST_FLOOR} millones de años (página 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "Lo más antiguo, fechado",
  },
  {
    kicker: '4.3', title: "Fondo oceánico joven, continentes antiguos", sub: "las edades de las rocas como evidencia de la tectónica de placas",
    body: `
      <p class="lede">Fechar rocas por todo el planeta revela un patrón. El fondo oceánico es más joven en las dorsales oceánicas y se vuelve cada vez más viejo, de la misma manera a ambos lados, hacia los continentes. En ningún lugar tiene más de unos ${M.OLDEST_FLOOR} millones de años. Los continentes, en cambio, tienen rocas de hasta 4 mil millones de años.</p>
      <p><b>La figura.</b> La corteza nueva se forma en la dorsal (roja) y se aleja hacia ambos lados, como dos bandas transportadoras. La edad de un núcleo de perforación aumenta con su distancia a la dorsal. Con una tasa de expansión de ${M.FLOOR.halfRate} cm al año a cada lado (hipotética),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>para una corteza a ${k(M.EDGE_KM)} km de la dorsal. Las edades que aumentan de manera uniforme con la distancia indican que el fondo marino se ha expandido a un ritmo constante.</p>
      <p><b>¿Por qué la diferencia?</b> La corteza oceánica es basalto denso. Donde se encuentra con otra placa, se hunde de nuevo en el manto en una zona de subducción, así que el fondo oceánico viejo se destruye continuamente. La corteza continental es más gruesa y ligera, demasiado boyante para hundirse, así que sobrevive, y piezas de corteza muy antigua (cratones) se encuentran en el corazón de los continentes.</p>
      <p>Junto con las bandas magnéticas en imagen especular a cada lado de las dorsales y los sedimentos que se vuelven más gruesos al alejarse de ellas, estas edades fueron evidencia clave de la tectónica de placas en la década de 1960 (capítulo 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "El fondo oceánico envejece al alejarse de una dorsal",
  },
  {
    kicker: '4.4', title: "El tiempo profundo", sub: "la escala del tiempo geológico en un reloj de 24 horas",
    body: `
      <p class="lede">Los geólogos dividen la historia de la Tierra en <b>eones</b>, luego eras, periodos y épocas, marcados sobre todo por cambios en las rocas y en los fósiles que contienen, y fechados con métodos radiométricos.</p>
      <table class="data">
        <tr><th>eón</th><th>miles de millones de años atrás</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>La figura</b> comprime los ${M.EARTH_AGE} mil millones de años en un solo día, así que cada hora equivale a unos ${k(M.MYR_PER_HOUR)} millones de años:</p>
      <table class="data">
        <tr><th>suceso</th><th>hora en el reloj</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>Durante la mayor parte del día la vida fue de una sola célula. Los animales aparecen apenas hacia las 9 p. m., los dinosaurios se extinguen unos ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} minutos antes de la medianoche y nuestra especie llega en los últimos ${F(M.HUMAN_S)} segundos.</p>
      <p>El Fanerozoico («vida visible») está dividido por extinciones masivas, como la del final del Pérmico, hace ${EV['end-Permian extinction'] * 1000} millones de años, cuando murieron la mayoría de las especies del mar, y el impacto del asteroide hace ${EV['dinosaurs die out'] * 1000} millones de años que acabó con los dinosaurios.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "La historia de la Tierra en un día",
  },
  {
    kicker: '4.5', title: "La vida y la Tierra cambian juntas", sub: "cómo los seres vivos transformaron el aire, los océanos y la tierra",
    body: `
      <p class="lede">La vida no solo se adaptó a la Tierra; la cambió, y esos cambios moldearon lo que vino después. Los geólogos llaman a esto <b>coevolución</b> de los sistemas de la Tierra y la vida.</p>
      <p><b>Oxígeno.</b> El aire de la Tierra primitiva casi no tenía oxígeno libre. Las cianobacterias, células individuales que hacen fotosíntesis, liberaban oxígeno desde hace al menos ${M.GOE[0]} mil millones de años, y sus tapetes en capas dejaron fósiles llamados <b>estromatolitos</b>, algunos de unos ${M.STROMATOLITE} mil millones de años. Al principio el oxígeno se gastaba en oxidar el hierro disuelto, que se depositó como <b>formaciones de hierro bandeado</b>. Entre hace unos ${M.GOE[0]} y ${M.GOE[1]} mil millones de años el oxígeno comenzó a acumularse en el aire: el <b>Gran Evento de Oxidación</b>. <b>La figura</b> traza el aumento (esquemático: los niveles exactos se debaten); hoy el aire tiene ${M.O2_NOW}% de oxígeno.</p>
      <p><b>Lo que siguió.</b> El oxígeno permitió que se formara ozono en lo alto de la atmósfera, que protege la superficie de la luz ultravioleta; hizo posibles las células de los animales, que requieren mucha energía y que se diversificaron con rapidez en la explosión cámbrica, hace unos ${EV['Cambrian explosion'] * 1000} millones de años.</p>
      <p><b>Las plantas en tierra</b>, desde hace unos ${EV['plants on land'] * 1000} millones de años, cambiaron la tierra misma: las raíces fragmentaron la roca en <b>suelo</b>, frenaron la erosión y cambiaron cómo fluyen los ríos, y la expansión de los bosques retiró dióxido de carbono del aire y enfrió el clima. Sus restos enterrados se convirtieron en carbón.</p>
      <p>La retroalimentación funciona en ambos sentidos hoy: los arrecifes de caliza construidos por los corales, el carbono almacenado en los suelos y el oxígeno que respiramos son obra de la vida, y los cambios en el clima y en la química del océano deciden a su vez qué seres vivos prosperan.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "El oxígeno del aire a lo largo del tiempo",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "Cien átomos de un isótopo radiactivo. La figura recorre cuatro vidas medias y luego empieza de nuevo.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["padres restantes", `${M.parentsAt(n)}`]]; } },
  parent: { text: "Átomos padre: núcleos inestables que se desintegrarán. Cada uno tiene la misma probabilidad de desintegrarse en cualquier momento.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "Átomos hijo: el producto estable. En una roca cerrada se acumulan conforme desaparece el padre.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "La fracción de padre restante se reduce a la mitad en cada vida media: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} mil millones de años`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "Corteza oceánica que se aleja de la dorsal hacia ambos lados. Las franjas son pasos iguales de edad.", facts: () => [['spreading', `${M.FLOOR.halfRate} cm/año a cada lado`]] },
  ridge: { text: "Una dorsal oceánica, donde se forma corteza nueva: el fondo oceánico más joven.", facts: () => [['age', '0']] },
  sea: { text: "El océano que está encima. La corteza más vieja se ha enfriado y encogido, así que el mar es más profundo sobre ella.", facts: () => [] },
  cont: { text: "Corteza continental: granito grueso y ligero que flota alto y resiste la subducción.", facts: () => [["roca más antigua", `${A.acasta.age} mil millones de años`]] },
  drill: { text: "Un núcleo de perforación del fondo marino. El basalto de su base da la edad de la corteza.", facts: s => { const km = M.probeKm(s.c); return [["desde la dorsal", `${k(km)} km`], ['age', `${F(M.ageAt(km))} millones de años`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `El eón ${e.name}.`, facts: () => [['from', `hace ${e.from} mil millones de años`], ['to', `${e.to || 'today'}${e.to ? " mil millones de años atrás" : ''}`], ["en el reloj", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "Hitos de la historia de la Tierra, colocados según su edad.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "La manecilla avanza desde la formación de la Tierra a la medianoche hasta hoy en la siguiente medianoche.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["miles de millones de años atrás", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "Oxígeno en la atmósfera, como proporción del 20.95% actual. Es un esquema: las reconstrucciones publicadas no coinciden, sobre todo entre hace 2 y 0.6 mil millones de años.", facts: s => { const g = M.oxyGa(s.c); return [["miles de millones de años atrás", F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% del actual`]]; } },
  goe: { text: "El Gran Evento de Oxidación: el oxígeno producido por las cianobacterias por fin superó lo que podían absorber las rocas y el hierro disuelto.", facts: () => [['when', `hace ${M.GOE[0]}–${M.GOE[1]} mil millones de años`]] },
  life: { text: "Hitos de la historia de la vida que cambiaron el planeta.", facts: () => [['stromatolites', `hace ${M.STROMATOLITE} mil millones de años`], ['plants on land', `hace ${EV['plants on land'] * 1000} millones de años`]] },
};
