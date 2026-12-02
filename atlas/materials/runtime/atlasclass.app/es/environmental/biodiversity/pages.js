// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "El mundo vivo: biodiversidad", sub: "la variedad, su valor y cómo cambia",
    body: `
      <p class="lede">La biodiversidad es la variedad de la vida: de genes dentro de una población, de especies dentro de una comunidad y de hábitats a lo largo de un paisaje.</p>
      <p>La figura es un modelo de cómo se acumulan las especies en las islas. Llegan especies nuevas desde el continente (azul) y otras se extinguen (rojo). En una isla grande cercana al continente, ambos procesos se equilibran en ${NEAR.S} especies; en una isla pequeña y lejana, en solo ${FAR.S}.</p>
      <p>El capítulo empieza con cómo se mide la biodiversidad, por qué hace resilientes a los ecosistemas y qué da gratis cada ecosistema a las personas. Luego se pregunta qué limita dónde puede vivir cada especie: las islas, la tolerancia a las condiciones y las perturbaciones naturales, desde tormentas hasta glaciaciones. Termina con cómo se adaptan las poblaciones por selección natural y cómo se reconstruyen las comunidades tras una perturbación, mediante la sucesión.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "Especies en las islas",
  },
  {
    kicker: '2.1', title: "Introducción a la biodiversidad", sub: "diversidad genética, de especies y de hábitats",
    body: `
      <p class="lede">La biodiversidad se encuentra en tres niveles: la <b>diversidad genética</b> dentro de una población, la <b>diversidad de especies</b> dentro de una comunidad y la <b>diversidad de hábitats</b> dentro de un ecosistema o paisaje.</p>
      <p>La <b>riqueza de especies</b> es el número de especies distintas. La <b>equidad de especies</b> es qué tan parejo se reparten los individuos entre ellas, su abundancia relativa. Una comunidad puede ser rica pero desigual.</p>
      <p><b>La figura.</b> Los estudiantes cuentan tres parcelas de 20 plantas, una planta a la vez. A y B tienen la misma riqueza, ${M.richness(A.counts)} especies, pero las de A son parejas (${A.counts.join(', ')}) y B está dominada por una (${B.counts.join(', ')}). C es pareja pero solo tiene ${M.richness(C.counts)}. El índice de diversidad de Simpson combina riqueza y equidad:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, pareja pero con la mitad de las especies, obtiene ${F(M.simpson(C.counts))}. Aquí <i>n</i> es el conteo de una especie y <i>N</i> el conteo de todas. El índice es la probabilidad de que dos plantas elegidas al azar sean de especies distintas.</p>
      <p><b>Por qué importa.</b> Los ecosistemas con más especies tienen más probabilidad de recuperarse de una perturbación: si se pierde una especie, otras pueden ocupar su papel. Cuando se pierde hábitat, las especies <b>especialistas</b>, que necesitan condiciones estrechas o un solo alimento, desaparecen primero, seguidas de las <b>generalistas</b>. Las especies que necesitan territorios grandes, como los lobos y los grandes felinos, también disminuyen.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "Conteo de tres parcelas",
  },
  {
    kicker: '2.1', title: "Diversidad genética y cuellos de botella", sub: "por qué una población pequeña es frágil",
    body: `
      <p class="lede">Cuanto más diversa genéticamente es una población, mejor puede responder a factores de estrés ambiental como una enfermedad nueva, una sequía o el aumento de temperatura: es probable que algunos individuos tengan alelos que les ayuden a sobrevivir.</p>
      <p>Un <b>cuello de botella poblacional</b> es una caída brusca en el tamaño de una población, por un desastre, una enfermedad o la caza excesiva. Los pocos sobrevivientes portan solo algunos de los alelos de la población, y los alelos que les faltan se pierden aunque la población se recupere.</p>
      <p><b>La figura.</b> ${M.BOT_N} individuos portan ${M.ALLELES_BEFORE} alelos de un gen, de A a E (una forma cada uno), en cantidades ${M.BOT.counts.join(', ')}. Un desastre mata a todos menos ${M.SURV.length}, al azar. Los sobrevivientes portan los alelos ${letters(kept)}. Se reproducen hasta llegar a ${M.BOT_N}, pero todos ellos heredan ${letters(kept)}: los alelos ${letters(lost)} desaparecieron, aunque ${letters(lost)} representaban ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} de la población original.</p>
      <p><b>Un caso real.</b> Los elefantes marinos del norte fueron cazados hasta quedar quizá ${M.SEALS.low} animales hacia ${M.SEALS.lowYear}. Protegidos, hoy son más de ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)}, pero tienen muy poca variación genética, así que una sola enfermedad nueva podría amenazarlos a todos.</p>
      <p>Las poblaciones pequeñas también pierden alelos por azar de una generación a otra, y la endogamia hace más comunes los rasgos recesivos dañinos. La conservación busca mantener las poblaciones grandes y conectadas.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "Un cuello de botella poblacional",
  },
  {
    kicker: '2.2', title: "Servicios ecosistémicos", sub: "lo que los ecosistemas hacen por las personas",
    body: `
      <p class="lede">Los ecosistemas dan beneficios a las personas, llamados <b>servicios ecosistémicos</b>. Se dividen en cuatro categorías.</p>
      <table class="data">
        <tr><th>servicio</th><th>qué es</th><th>ejemplos</th></tr>
        <tr><td>de aprovisionamiento</td><td>bienes tomados directamente de los ecosistemas</td><td>alimentos, agua dulce, madera, fibras, medicinas</td></tr>
        <tr><td>de regulación</td><td>beneficios de la regulación de procesos naturales</td><td>regulación del clima por almacenamiento de carbono, control de inundaciones, purificación del agua y del aire</td></tr>
        <tr><td>culturales</td><td>beneficios no materiales</td><td>recreación, turismo, valor espiritual, estudio científico</td></tr>
        <tr><td>de soporte</td><td>procesos de los que dependen todos los demás servicios</td><td>ciclo de nutrientes, formación del suelo, producción primaria, hábitat</td></tr>
      </table>
      <p>La polinización de cultivos por las abejas también es un servicio; algunas listas la clasifican como de regulación y otras como de soporte.</p>
      <p><b>La figura.</b> La lluvia cae sobre dos laderas. En la boscosa, las hojas, la hojarasca y las raíces frenan el agua, y la mayor parte se infiltra en el suelo (azul), recarga el agua subterránea y la libera despacio y filtrada. En este modelo solo escurre ${pct(M.RAIN.runoff.forest)}. En la ladera despejada escurre ${pct(M.RAIN.runoff.cleared)}, rápido, y arrastra suelo (rojo) al arroyo: inundaciones, agua turbia, pérdida de suelo fértil. El control de inundaciones y la purificación del agua que hace el bosque son servicios de regulación.</p>
      <p><b>Los servicios tienen valor económico.</b> La ciudad de Nueva York obtiene su agua potable de las montañas Catskill. En la década de 1990, en lugar de construir una planta de filtración estimada en $${CK.plant[0]}–${CK.plant[1]} mil millones, la ciudad gastó cerca de $${CK.protect} mil millones en proteger la cuenca, y dejó que los bosques y los suelos limpiaran el agua.</p>
      <p>Las actividades humanas, como la tala rasa, el drenado de humedales y la pesca excesiva, perturban los servicios ecosistémicos, con consecuencias tanto ecológicas como económicas.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "Lluvia sobre dos laderas",
  },
  {
    kicker: '2.3', title: "Biogeografía de islas", sub: "tamaño, distancia y las especies que tiene una isla",
    body: `
      <p class="lede">La <b>biogeografía de islas</b> estudia las relaciones ecológicas y la distribución de los organismos en las islas, y cómo se estructuran sus comunidades. Toda especie de una isla llegó de otro lugar en algún momento, o evolucionó de una que lo hizo.</p>
      <p><b>El modelo de equilibrio.</b> Las especies llegan a una isla desde un grupo continental, aquí de ${I.P} especies. Cuantas menos tiene ya la isla, más de las llegadas son nuevas, así que la <b>tasa de inmigración</b> baja conforme se acumulan especies. Cuantas más tiene, más hay que puedan extinguirse, así que la <b>tasa de extinción</b> sube. Donde las dos líneas se cruzan, las llegadas equilibran las pérdidas y el número de especies se mantiene estable, aunque las especies presentes sigan cambiando.</p>
      <ul>
        <li><b>Distancia:</b> una isla cercana recibe más llegadas. Aquí la inmigración empieza en ${I.a.near} especies nuevas por siglo en la cercana y ${I.a.far} en la lejana.</li>
        <li><b>Tamaño:</b> una isla grande tiene más hábitats y poblaciones mayores, que tienen menos probabilidad de extinguirse. Aquí la tasa de extinción de cada especie es ${I.b.large} por siglo en la isla grande y ${I.b.small} en la pequeña.</li>
      </ul>
      <p>La isla grande y cercana se estabiliza en ${NEAR.S} especies; la pequeña y lejana, en ${FAR.S}. Las otras combinaciones dan ${M.eqS(I.a.near, I.b.small)} cada una.</p>
      <p><b>Especies y área.</b> En la mayoría de los casos, cuanto mayor es la isla, más especies tiene. Diez veces el área suele contener cerca de ${Math.round(M.areaFactor(10))} veces las especies.</p>
      <p><b>Evolución en las islas.</b> Con pocos competidores y alimento y territorio limitados, las especies de las islas suelen evolucionar hacia <b>especialistas</b>, y un solo colonizador puede dar origen a muchas especies (<b>radiación adaptativa</b>), como hicieron los pinzones de Darwin en las Galápagos. Estos especialistas son vulnerables cuando se introducen <b>especies invasoras</b>, por lo general generalistas, que los superan en la competencia.</p>
      <p>El modelo también se aplica a las <b>islas de hábitat</b>: un fragmento de bosque rodeado de tierras de cultivo, un lago, la cima de una montaña, un parque nacional.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "El modelo de equilibrio",
  },
  {
    kicker: '2.4', title: "Tolerancia ecológica", sub: "el rango de condiciones que una especie puede soportar",
    body: `
      <p class="lede">La <b>tolerancia ecológica</b> es el rango de condiciones, como temperatura, salinidad, velocidad del flujo y luz solar, que un organismo puede soportar antes de sufrir daño o morir.</p>
      <p>La tolerancia se aplica tanto a individuos como a especies. Dentro del <b>rango óptimo</b>, los organismos crecen y se reproducen mejor, y la población es mayor. En las <b>zonas de estrés fisiológico</b> a cada lado, sobreviven pero crecen y se reproducen menos, y son menos. Más allá de los límites, en las <b>zonas de intolerancia</b>, mueren.</p>
      <p><b>La figura.</b> Un pez de arroyo hipotético. Su rango óptimo es de ${T.s1} a ${T.s2} °C; sufre estrés de ${T.lo} a ${T.s1} °C y de ${T.s2} a ${T.hi} °C, y no puede sobrevivir por debajo de ${T.lo} °C ni por encima de ${T.hi} °C. Los peces del arroyo bajo la gráfica se agrupan donde el agua les conviene más.</p>
      <p>Los organismos fuera de su rango óptimo pueden responder moviéndose, cambiando su comportamiento o, a lo largo de generaciones, adaptándose. Los límites de tolerancia de una especie explican gran parte de dónde vive: los corales, por ejemplo, viven solo donde el agua es lo bastante cálida, clara y salada, y se <b>blanquean</b>, expulsando las algas que los alimentan, cuando el agua se mantiene incluso cerca de 1 °C más caliente de lo normal.</p>
      <p>El factor más escaso en relación con las necesidades del organismo suele fijar el límite (un <b>factor limitante</b>): el fósforo en muchos lagos, el agua en un desierto.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "Una curva de tolerancia",
  },
  {
    kicker: '2.5', title: "Perturbaciones naturales de los ecosistemas", sub: "periódicas, episódicas y aleatorias, de días a eras",
    body: `
      <p class="lede">Las perturbaciones naturales pueden cambiar un ecosistema tanto como muchas de origen humano, o más. La erupción de 1980 del monte St. Helens arrasó cerca de 600 km² de bosque en minutos.</p>
      <p>Los procesos del sistema terrestre operan en muchas escalas de tiempo y pueden ser:</p>
      <ul>
        <li><b>periódicos</b>, que se repiten a intervalos regulares: las mareas, las estaciones, los ciclos de las glaciaciones;</li>
        <li><b>episódicos</b>, que se repiten de forma irregular: sequías, El Niño cada pocos años, inundaciones;</li>
        <li><b>aleatorios</b>, sin patrón: erupciones volcánicas, terremotos, el impacto de un meteorito.</li>
      </ul>
      <p><b>El clima a lo largo del tiempo geológico.</b> El clima de la Tierra ha cambiado por muchas razones: variaciones en su órbita, actividad volcánica, el movimiento de los continentes. Durante los últimos cientos de miles de años, las glaciaciones han ido y venido más o menos cada ${k(SEA.cycle)} años.</p>
      <p><b>La figura.</b> A medida que crecen los casquetes de hielo en tierra, el agua que contienen sale del océano y el nivel del mar baja. En el punto máximo de la última glaciación, hace unos ${k(SEA.lgm)} años, estaba unos ${-SEA.low} m más bajo que hoy. El fondo del estrecho de Bering, entre Asia y Alaska, está a solo unos ${-SEA.sill} m de profundidad, así que quedó en tierra seca, un puente de cerca de 1,000 km de ancho. Animales y personas lo cruzaron hacia Norteamérica; al derretirse el hielo, el mar subió y lo inundó de nuevo.</p>
      <p>Los grandes trastornos ambientales cambian los hábitats en áreas extensas, y la fauna responde migrando, a corto plazo (migraciones estacionales) y a largo plazo (áreas de distribución que se desplazan al cambiar el clima).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "El puente terrestre de Beringia",
  },
  {
    kicker: '2.6', title: "Adaptaciones", sub: "cómo responden las poblaciones a un ambiente cambiante",
    body: `
      <p class="lede">La selección natural actúa sobre rasgos heredables y hace que las poblaciones se adapten a su ambiente a lo largo de generaciones mediante cambios graduales en el nivel genético.</p>
      <p>Los individuos no se adaptan; las poblaciones sí. Los individuos varían, en parte porque portan alelos distintos. Aquellos cuyos rasgos se ajustan al ambiente actual sobreviven y se reproducen más, y transmiten esos alelos, así que la siguiente generación tiene más de ellos.</p>
      <p><b>La figura.</b> Pinzones hipotéticos, según los estudios de Peter y Rosemary Grant en Daphne Major, en las Galápagos, donde una sequía en 1977 dejó sobre todo semillas grandes y duras y los sobrevivientes tenían picos más profundos. Aquí ${S.N} aves tienen picos con una profundidad media de ${F(S.mu0, 1)} mm. En cada generación, el ${pct(1 - M.SURVIVE)} de picos menos profundos no puede romper las semillas y muere de hambre (rojo). Los sobrevivientes tienen en promedio ${F(M.S_DIFF)} mm más de profundidad. Como el rasgo solo es en parte heredable, su descendencia (azul) tiene en promedio ${F(M.RESP)} mm más de profundidad que la generación de sus padres:</p>
      <table class="data">
        <tr><th>generación</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>profundidad media del pico (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>El cambio ambiental, repentino o gradual, puede amenazar la supervivencia de una especie. Los individuos deben cambiar su comportamiento, moverse o morir. Una población se adapta solo si existe variación heredable y el cambio es lo bastante lento en relación con su tiempo generacional. Por eso las bacterias y los insectos, con generaciones cortas y poblaciones enormes, evolucionan rápido la resistencia a los antibióticos y a los plaguicidas, mientras que las especies grandes y de reproducción lenta a menudo no pueden seguir el ritmo de un cambio rápido.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "Selección sobre la profundidad del pico",
  },
  {
    kicker: '2.7', title: "Sucesión ecológica", sub: "sucesión primaria, desde la roca desnuda",
    body: `
      <p class="lede">La <b>sucesión ecológica</b> es el cambio, con el tiempo, de las especies que forman una comunidad. Hay dos tipos principales: primaria y secundaria.</p>
      <p>La <b>sucesión primaria</b> ocurre donde no había suelo ni comunidad previa: roca que dejó desnuda un glaciar en retirada, un flujo de lava enfriado, una isla volcánica nueva. Toma siglos o más.</p>
      <p><b>La figura.</b> Las <b>especies pioneras</b>, líquenes y musgos (rojo), colonizan primero la roca desnuda. Toleran condiciones duras, secas y pobres en nutrientes, y empiezan a formar suelo: los ácidos de los líquenes erosionan la roca y sus restos muertos aportan materia orgánica. Al profundizarse el suelo llegan los pastos y las hierbas, luego los arbustos, luego los árboles amantes del sol y, por último, los árboles tolerantes a la sombra, cuyas plántulas pueden crecer bajo la sombra de los árboles que tienen encima. Cada etapa cambia las condiciones de modo que la siguiente pueda tomar el relevo.</p>
      <p>A lo largo de la sucesión, la <b>biomasa total</b> aumenta a medida que las plantas crecen. La <b>riqueza de especies</b> (azul) tiende a alcanzar su máximo en las etapas intermedias, donde se traslapan especies de varias etapas. La <b>productividad primaria neta</b> es alta en comunidades jóvenes de crecimiento rápido y menor en las maduras, donde la respiración consume gran parte de lo que produce la fotosíntesis.</p>
      <p>Los miembros pioneros de las especies de sucesión temprana suelen mudarse a hábitats desocupados y, con el tiempo, se adaptan a sus condiciones particulares, lo que puede originar nuevas especies, como en las islas recién formadas.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "Sucesión primaria",
  },
  {
    kicker: '2.7', title: "Sucesión secundaria, especies clave e indicadoras", sub: "rebrote donde queda suelo",
    body: `
      <p class="lede">La <b>sucesión secundaria</b> ocurre donde una perturbación eliminó la comunidad pero dejó el suelo: tras un incendio, una inundación, un huracán, una tala o un campo de cultivo abandonado.</p>
      <p><b>La figura.</b> Un incendio (tocones rojos) mata las plantas, pero el suelo (beige) permanece, con sus semillas, raíces y nutrientes. No hay etapa de líquenes: los pastos y las hierbas de crecimiento rápido regresan en un año, luego los arbustos y luego los árboles. La sucesión secundaria es mucho más rápida que la primaria: de décadas a cerca de ${M.SUCC.secondaryYears} años hasta un bosque maduro, en lugar de siglos o más.</p>
      <p>Una perturbación reinicia la sucesión, y un paisaje de parches en distintas etapas contiene más hábitats, y más especies, que un bosque maduro uniforme.</p>
      <p>Las <b>especies clave</b> son aquellas cuyas actividades tienen un gran papel en determinar la estructura de la comunidad, desproporcionado respecto a su número. Las nutrias marinas comen erizos de mar; donde se cazó a las nutrias, los erizos devoraron los bosques de kelp, y las muchas especies que se refugiaban en el kelp también desaparecieron. Los castores, cuyas presas convierten los arroyos en estanques y humedales, son otro ejemplo. Eliminar una especie clave puede cambiar un ecosistema drásticamente.</p>
      <p>Las <b>especies indicadoras</b> son plantas o animales cuya presencia, abundancia, escasez o composición química muestra algo sobre la calidad de su ambiente. Los líquenes son sensibles al dióxido de azufre, así que su ausencia sugiere aire contaminado. Las larvas de efímeras y de plecópteros necesitan agua limpia y bien oxigenada, así que encontrarlas en un arroyo indica buena calidad del agua.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "Sucesión secundaria",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} plantas de ${M.richness(L.counts)} especies. ${L.counts[0] === 17 ? "Rica pero desigual: una especie domina." : M.richness(L.counts) === 2 ? "Pareja, pero solo dos especies." : "Rica y pareja."}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["índice de Simpson", F(M.simpson(L.counts))], ["contadas hasta ahora", `${M.counted(s.c)} de 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["especies ahora", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} especies por siglo`]];
const sec = () => [["primaria, hasta bosque", `~${k(M.SUCC.primaryYears)} años o más`], ["secundaria, hasta bosque", `~${M.SUCC.secondaryYears} años`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "Agua abierta: la barrera que todo colonizador debe cruzar, volando, nadando, a la deriva o transportado.", facts: () => [] },
  mainland: { text: `El continente: la fuente de colonizadores, ${I.P} especies en este modelo.`, facts: () => [["reserva de especies", `${I.P}`]] },
  immig: { text: "Inmigración: llegada de especies nuevas. La tasa baja a medida que la isla se llena, pues ya hay más llegadas presentes, y es mayor en una isla cercana al continente.", facts: () => [["isla cercana y vacía", `${I.a.near} por siglo`], ["isla lejana y vacía", `${I.a.far} por siglo`]] },
  extinct: { text: "Extinción: especies que se extinguen en la isla. La tasa sube con el número de especies presentes, y es mayor en una isla pequeña, cuyas poblaciones son menores.", facts: () => [["por especie, grande", `${I.b.large} por siglo`], ["por especie, pequeña", `${I.b.small} por siglo`]] },
  equil: { text: "Donde la inmigración iguala a la extinción, el número de especies se mantiene estable mientras las especies mismas se siguen renovando.", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "Cercana y grande: muchas llegadas y pocas extinciones, así que alberga muchas especies.", facts: s => isl(NEAR, s) },
  farIsl: { text: "Lejana y pequeña: pocas llegadas y extinciones frecuentes, así que alberga pocas especies.", facts: s => isl(FAR, s) },
  counter: { text: "Un estudiante registra cada planta por turno. Contar cada individuo da tanto la riqueza como la equidad.", facts: s => [["plantas contadas", `${M.counted(s.c)} de 20`]] },
  tally: { text: "El conteo: una columna por especie. Columnas de igual altura significan una comunidad equitativa; una columna alta significa que está dominada.", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "La misma población antes del desastre (izquierda) y después de recuperarse (derecha). El cuello estrecho es el cuello de botella.", facts: () => [] },
  pop: { text: `La población antes: ${M.BOT_N} individuos, ${M.ALLELES_BEFORE} alelos de un gen, mostrados como formas.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `Un desastre mata a todos menos ${M.SURV.length}. Cuáles sobreviven es cuestión de azar, no de cuáles son los mejores alelos.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `La población vuelve a crecer hasta ${M.BOT_N}, pero cada nuevo individuo hereda el alelo de un sobreviviente: ${letters(lost)} desaparecieron para siempre.`, facts: () => [["alelos antes", `${M.ALLELES_BEFORE}`], ["alelos después", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "Las hojas amortiguan la caída de la lluvia, la hojarasca cubre el suelo y las raíces abren canales en él, así que la mayor parte del agua se infiltra.", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "Con los árboles talados, la lluvia golpea el suelo desnudo, sella su superficie y corre cuesta abajo, llevándose suelo consigo.", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "El arroyo recibe el escurrimiento: tras el desmonte, se desborda más rápido y corre turbio.", facts: () => [] },
  infil: { text: "El agua que se infiltra en el suelo se filtra y se libera despacio hacia arroyos y pozos: control de inundaciones y purificación del agua, servicios de regulación.", facts: () => [["infiltración, bosque", pct(1 - M.RAIN.runoff.forest)], ["infiltración, talado", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "El escurrimiento sobre suelo desnudo erosiona la capa superficial del suelo (rojo) y la lleva a los arroyos.", facts: () => [["escurrimiento, bosque", pct(M.RAIN.runoff.forest)], ["escurrimiento, talado", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "El rango óptimo: las condiciones en que el pez crece y se reproduce mejor.", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "Zonas de estrés fisiológico: el pez sobrevive, pero crece y se reproduce menos, así que hay menos.", facts: () => [["lado frío", `${T.lo}–${T.s1} °C`], ["lado cálido", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "Zonas de intolerancia: más allá de los límites de tolerancia el pez muere.", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "Abundancia relativa frente a la temperatura: una meseta en el rango óptimo, que baja por las zonas de estrés hasta cero en los límites.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["abundancia relativa", pct(M.perf(t))]]; } },
  probe: { text: "La temperatura que se lee, que recorre de frío a cálido y de vuelta.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} peces de una especie. La mayoría está en el rango óptimo; menos en las zonas de estrés; ninguno más allá de los límites.`, facts: () => [["en el rango óptimo", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["en las zonas de estrés", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Asia y Alaska, en corte transversal. El fondo del estrecho de Bering está solo unos ${-SEA.sill} m por debajo del nivel del mar actual.`, facts: () => [["fondo del estrecho", `−${-SEA.sill} m`]] },
  ocean: { text: "El océano: el agua que se evaporó de él y cayó como nieve sobre la tierra se almacena en capas de hielo, así que el nivel del mar baja.", facts: s => [["nivel del mar", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "Las capas de hielo en tierra crecen durante un periodo glacial y se derriten en el interglaciar cálido que le sigue.", facts: s => [["proporción de hielo glacial", pct(M.iceShare(s.c))]] },
  animals: { text: "Animales que cruzan mientras el puente terrestre está seco: una migración de largo plazo posible gracias a un cambio natural.", facts: s => [["nivel del mar", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `Profundidades de pico de esta generación, ${S.N} aves en intervalos de ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "Selección: en la sequía solo quedan semillas duras, y las aves con los picos menos profundos no pueden romperlas.", facts: () => [['survive', pct(M.SURVIVE)], ["media de los sobrevivientes, por encima del total", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "La descendencia de los sobrevivientes. La profundidad del pico es en parte heredable, así que se desplaza solo una parte del camino hacia la media de los sobrevivientes.", facts: () => [['heritability', `${S.h2}`], ["desplazamiento por generación", `${F(M.RESP)} mm`]] },
  beak: { text: "El pico de un pinzón, tan profundo como el promedio de esta generación.", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "Roca desnuda: sin suelo, sin semillas. Donde empieza la sucesión primaria.", facts: () => [] },
  soil: { text: "El suelo se forma a partir de roca meteorizada y de los restos de cada etapa. Después de un incendio o una inundación sigue ahí, así que la sucesión secundaria empieza con suelo.", facts: s => [["profundidad actual", `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} del bosque maduro`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "Especies pioneras: líquenes y musgos que colonizan la roca desnuda, la meteorizan y inician el suelo.",
    grasses: "Pastos y hierbas: plantas de crecimiento rápido que aman el sol y necesitan algo de suelo.",
    shrubs: "Arbustos: plantas leñosas que dan sombra a los pastos.",
    pines: "Árboles amantes del sol, como los pinos: crecen rápido a pleno sol, pero sus propias plántulas no pueden crecer a su sombra.",
    hardwoods: "Árboles tolerantes a la sombra, como encinos, arces y hayas: sus plántulas crecen bajo el dosel, así que persisten como un bosque maduro.",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "Un incendio: mata las plantas, pero deja el suelo, las semillas y las raíces, así que la comunidad se regenera por sucesión secundaria.", facts: () => sec() },
  curves: { text: "La biomasa total (negro) aumenta a lo largo de la sucesión. La riqueza de especies (azul) alcanza su máximo donde se traslapan varias etapas.", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
