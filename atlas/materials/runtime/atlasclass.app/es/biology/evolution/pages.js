// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Selección natural", sub: "cómo cambian las poblaciones a lo largo de las generaciones",
    body: `
      <p class="lede">Una población evoluciona cuando su composición genética cambia de una generación a la siguiente. La selección natural es el cambio que resulta de que algunos rasgos heredables dejan más descendientes que otros.</p>
      <p>En la figura, las polillas descansan sobre una corteza oscurecida por el hollín. Las aves encuentran fácilmente a las polillas claras y se las comen; las oscuras son difíciles de ver. Las sobrevivientes se reproducen y sus descendientes se les parecen. Generación tras generación, la forma oscura se extiende: ${M.MOTHS[0].n} de ${Mo.n} polillas al inicio, ${M.MOTHS[Mo.gens].n} después de ${Mo.gens} generaciones.</p>
      <p>Ninguna polilla cambió de color. La selección actúa sobre los individuos, pero es la <b>población</b> la que evoluciona.</p>
      <p>Este capítulo trata de cómo funciona la selección y sobre qué actúa, las otras fuerzas que cambian las frecuencias alélicas (deriva, flujo génico, mutación), el modelo de Hardy-Weinberg de una población que no evoluciona, la evidencia de la evolución y del ancestro común, cómo se leen los árboles de parentesco, cómo se forman nuevas especies y cómo pudo comenzar la vida.</p>
`,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "Polillas en corteza oscura",
  },
  {
    kicker: '7.1', title: "Introducción a la selección natural", sub: "variación, herencia, sobreproducción, éxito diferencial",
    body: `
      <p class="lede">La selección natural se deduce de cuatro observaciones sobre cualquier población.</p>
      <table class="data">
        <tr><th>1</th><td>Los individuos <b>varían</b> en sus rasgos.</td></tr>
        <tr><th>2</th><td>Parte de esa variación es <b>heredable</b>: pasa de los padres a los descendientes mediante los genes.</td></tr>
        <tr><th>3</th><td>Se producen más descendientes de los que pueden sobrevivir, así que los individuos <b>compiten</b> por recursos limitados.</td></tr>
        <tr><th>4</th><td>Los que tienen rasgos heredables más adecuados al ambiente sobreviven y se reproducen más.</td></tr>
      </table>
      <p>Así, los rasgos heredables favorecidos se vuelven más comunes en la siguiente generación. El <b>ambiente</b> decide qué rasgos se favorecen, y cuando cambia, cambia también la dirección de la selección.</p>
      <p><b>La polilla del abedul.</b> En la Inglaterra industrial, el hollín oscureció los troncos de los árboles y la forma oscura se volvió común. Cuando se redujo la contaminación del aire, los troncos se aclararon y la forma clara regresó.</p>
      <p><b>Un modelo.</b> Supón que las aves se comen ${pc(Mo.s)} de las polillas claras en cada generación y ninguna de las oscuras. Si una fracción <i>f</i> es oscura, la fracción oscura entre las sobrevivientes es</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>generación</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>oscuras, esperadas</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>oscuras, en la figura</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>La selección no es aleatoria, pero la variación que ordena surge por mutación aleatoria. Una polilla no puede volverse oscura porque ser oscura le ayudaría.</p>
`,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "La forma oscura se propaga",
  },
  {
    kicker: '7.2', title: "La selección natural actúa sobre los fenotipos", sub: "selección direccional, estabilizadora y disruptiva",
    body: `
      <p class="lede">La selección actúa sobre los <b>fenotipos</b>, los rasgos que muestra un organismo, y a través de ellos sobre los genes que los producen. Su presión proviene del ambiente: depredadores, clima, alimento, enfermedades, competidores.</p>
      <p>En cada panel, el gris es la distribución del rasgo antes de la selección, el azul es qué tan bien sobrevive y se reproduce cada valor del rasgo, y el rojo es la población después de ${M.SEL.gens} generaciones.</p>
      <table class="data">
        <tr><th>selección</th><th>favorece</th><th>la población</th></tr>
        <tr><td><b>direccional</b></td><td>un extremo</td><td>la media se desplaza hacia él</td></tr>
        <tr><td><b>estabilizadora</b></td><td>el centro</td><td>la variación se estrecha</td></tr>
        <tr><td><b>disruptiva</b></td><td>ambos extremos</td><td>se divide en dos formas</td></tr>
      </table>
      <p><b>Direccional.</b> Después de que una sequía en las Galápagos dejó sobre todo semillas grandes y duras, los pinzones terrestres con picos más profundos sobrevivieron mejor, y la profundidad promedio del pico en la siguiente generación fue mayor.</p>
      <p><b>Estabilizadora.</b> Los bebés humanos con peso al nacer muy bajo o muy alto han sobrevivido históricamente con menos frecuencia que los de peso medio.</p>
      <p><b>Disruptiva.</b> En un pinzón africano, las aves de pico pequeño comen semillas blandas y las de pico grande rompen las duras; los picos medianos no se desempeñan bien con ninguna.</p>
      <p>La <b>selección sexual</b> favorece rasgos que ayudan a conseguir pareja, como la cola del pavo real, aunque dificulten la supervivencia.</p>
`,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "Tres maneras de remodelar una población",
  },
  {
    kicker: '7.3', title: "Selección artificial", sub: "los humanos eligen quién se reproduce",
    body: `
      <p class="lede">En la <b>selección artificial</b>, las personas deciden qué individuos se reproducen y eligen los rasgos que desean. El mecanismo es el mismo que el de la selección natural; el agente selectivo es humano.</p>
      <p>Un criador conserva como progenitores a las ${pc(A.keep)} plantas más altas de un cultivo en cada generación. En la generación 0 el cultivo promedia ${A.m0} cm; todas las plantas conservadas miden al menos ${M.artCut(0).toFixed(1)} cm, y las plantas conservadas promedian ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Sus descendientes promedian ${M.ART_MEAN[1].toFixed(1)} cm: más altos, pero menos altos que sus progenitores, porque parte de la variación en la altura provino del suelo y del agua y no de los genes.</p>
      <table class="data">
        <tr><th>generación</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>altura media (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>La selección solo ordena la variación que ya existe y es heredable.</p>
      <p><b>Una especie silvestre, muchos cultivos.</b> La mostaza silvestre, <i>Brassica oleracea</i>, se mejoró hasta obtener:</p>
      <table class="data">
        <tr><th>seleccionada por</th><th>cultivo</th></tr>
        <tr><td>hojas</td><td>col rizada</td></tr>
        <tr><td>yema terminal</td><td>repollo</td></tr>
        <tr><td>yemas laterales</td><td>coles de Bruselas</td></tr>
        <tr><td>flores y tallos</td><td>brócoli</td></tr>
        <tr><td>tallo</td><td>colinabo</td></tr>
      </table>
      <p>Las razas de perros, todas descendientes de los lobos, son otro ejemplo. Sus grandes diferencias surgieron en unos pocos miles de años.</p>
`,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "Reproducción a partir del quinto más alto",
  },
  {
    kicker: '7.4', title: "Genética de poblaciones", sub: "deriva, cuellos de botella, fundadores y flujo génico",
    body: `
      <p class="lede">La evolución es un cambio en las <b>frecuencias alélicas</b> de una población. La selección natural es una causa; el azar, la migración y la mutación son otras.</p>
      <p>La <b>mutación</b> es la fuente de alelos nuevos; es la materia prima de todas las demás.</p>
      <p>La <b>deriva génica</b> es un cambio aleatorio en la frecuencia de un alelo de una generación a la siguiente, porque cuáles individuos se reproducen depende en parte del azar. Es más intensa en poblaciones pequeñas. En la figura, cada población empieza con <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>alelo perdido o fijado en la generación ${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} de ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} de ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> en la generación ${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} a ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>La deriva ignora la aptitud: un alelo dañino puede fijarse y uno útil puede perderse. Reduce la variación genética dentro de una población.</p>
      <p>Dos casos de deriva. Un <b>cuello de botella</b>: un desastre o la caza excesiva reduce una población a unos pocos sobrevivientes, cuyos alelos pueden no representar a la población original. Un <b>efecto fundador</b>: unos pocos individuos colonizan un lugar nuevo, y la nueva población lleva solo sus alelos.</p>
      <p>El <b>flujo génico</b> es el movimiento de alelos entre poblaciones por individuos o gametos que migran. Hace que las poblaciones se parezcan más.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "Deriva en poblaciones pequeñas y grandes",
  },
  {
    kicker: '7.5', title: "Equilibrio de Hardy-Weinberg", sub: "una población que no está evolucionando",
    body: `
      <p class="lede">Para un gen con dos alelos, sea <i>p</i> la frecuencia de <i>A</i> y <i>q</i> la frecuencia de <i>a</i>. Entonces</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>Si los gametos se combinan al azar, un descendiente <i>AA</i> necesita <i>A</i> de ambos progenitores, con probabilidad <i>p</i>²; <i>aa</i>, <i>q</i>²; <i>Aa</i>, <i>pq</i> de dos maneras, 2<i>pq</i>. Ese es el cuadro de la figura. Las frecuencias alélicas permanecen sin cambio, generación tras generación, si se cumplen cinco condiciones:</p>
      <table class="data">
        <tr><td>una población grande</td><td>sin deriva</td></tr>
        <tr><td>sin migración</td><td>sin flujo génico</td></tr>
        <tr><td>sin mutación</td><td>sin alelos nuevos</td></tr>
        <tr><td>apareamiento al azar</td><td>sin elección de pareja</td></tr>
        <tr><td>sin selección natural</td><td>aptitud igual</td></tr>
      </table>
      <p>Las poblaciones reales rara vez cumplen las cinco. La ecuación es un modelo nulo: una población que se aparta de ella está evolucionando.</p>
      <p><b>Ejemplo.</b> Las flores blancas son recesivas. En una población en equilibrio, ${M.HWX.white} de ${M.HWX.n} plantas son blancas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>Así, unas ${Math.round(hx.Aa * M.HWX.n)} de ${M.HWX.n} plantas son moradas pero llevan el alelo blanco, y ${Math.round(hx.AA * M.HWX.n)} son <i>AA</i>. Empieza siempre por <i>q</i>²: el fenotipo recesivo es el único genotipo que se ve directamente.</p>
      <p><b>Una prueba.</b> Un conteo encuentra ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Entonces <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, y el equilibrio predice ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Hay muy pocos heterocigotos: algo, como el apareamiento no aleatorio, está actuando. Una prueba de ji cuadrada indica si una diferencia es mayor que el azar.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "Evidencias de la evolución", sub: "fósiles, anatomía, moléculas y geografía",
    body: `
      <p class="lede">La evolución está respaldada por varios tipos de evidencia independientes que concuerdan entre sí.</p>
      <p>Las <b>estructuras homólogas</b> comparten un origen pero pueden diferir en su función. En la figura, las extremidades anteriores de un humano, un gato, una ballena y un murciélago están formadas por los mismos huesos en el mismo orden: un hueso del brazo, dos del antebrazo, huesos de la muñeca, cinco dedos. Se parecen porque se heredaron de un ancestro común, no porque sus funciones sean parecidas.</p>
      <p>Las <b>estructuras análogas</b> cumplen funciones parecidas pero evolucionaron de forma independiente: las alas de las aves y las de los insectos. Eso es <b>evolución convergente</b>, y no es evidencia de un parentesco cercano.</p>
      <p>Las <b>estructuras vestigiales</b> son restos reducidos de estructuras que eran funcionales en los ancestros, como los pequeños huesos de la cadera de las ballenas.</p>
      <p><b>Fósiles.</b> Las capas de roca más profundas suelen ser más antiguas, y sus fósiles muestran cambios a lo largo del tiempo. La <b>datación radiométrica</b> da edades absolutas. El potasio-40 tiene una vida media de ${M.K40.half} mil millones de años; una roca a la que le queda ${pc(M.K40.left)} de su potasio-40 ha pasado por ${Math.log2(1 / M.K40.left)} vidas medias, así que tiene unos ${M.K40_AGE} mil millones de años.</p>
      <p><b>Evidencia molecular.</b> Cuanto más se parecen las secuencias de ADN y de proteínas de dos especies, más recientemente compartieron un ancestro. El citocromo c de humanos y chimpancés, una proteína de la cadena de transporte de electrones, es idéntico en su secuencia de aminoácidos.</p>
      <p><b>Biogeografía.</b> Las especies de las islas se parecen más a las del continente más cercano, como en las Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "Un mismo conjunto de huesos, cuatro usos",
  },
  {
    kicker: '7.7', title: "Ancestro común", sub: "lo que comparten todas las células vivas",
    body: `
      <p class="lede">Las características compartidas por todos los seres vivos se explican mejor por descendencia de un ancestro común.</p>
      <p><b>Los tres dominios</b> (Bacteria, Archaea, Eukarya) comparten:</p>
      <table class="data">
        <tr><td>ADN y ARN</td><td>transportan información genética</td></tr>
        <tr><td>el código genético</td><td>los mismos codones especifican los mismos aminoácidos, con pocas excepciones</td></tr>
        <tr><td>ribosomas</td><td>traducen el ARNm a proteína</td></tr>
        <tr><td>rutas metabólicas básicas</td><td>la glucólisis, por ejemplo</td></tr>
        <tr><td>una membrana plasmática</td><td>una bicapa de fosfolípidos</td></tr>
      </table>
      <p>Por eso un gen humano colocado en una bacteria puede traducirse en la proteína humana.</p>
      <p><b>Todos los eucariontes</b> comparten además rasgos que las bacterias no tienen, evidencia de que descienden de un solo ancestro eucarionte:</p>
      <table class="data">
        <tr><td>organelos con membrana</td><td>núcleo, mitocondrias</td></tr>
        <tr><td>cromosomas lineales</td><td>las bacterias tienen un cromosoma circular</td></tr>
        <tr><td>genes con intrones</td><td>se eliminan del ARN antes de la traducción</td></tr>
      </table>
      <p>En la figura, los pulsos rojos van de un ancestro hacia cada célula: los ribosomas y el código que leen se heredaron, no se inventaron tres veces.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "Tres células, un solo ancestro",
  },
  {
    kicker: '7.8', title: "La evolución continúa", sub: "resistencia, evolucionando ante nuestros ojos",
    body: `
      <p class="lede">Todas las especies siguen evolucionando. Se puede ver en pocos años cuando las generaciones son cortas y la selección es fuerte.</p>
      <p><b>Resistencia a los antibióticos.</b> Un cultivo tiene ${M.BUGS[0].n} células resistentes entre ${Dr.n}. Cada tratamiento mata ${pc(Dr.kill)} de las células susceptibles y ninguna de las resistentes; las sobrevivientes se dividen y vuelven a llenar la caja.</p>
      <table class="data">
        <tr><th>ronda</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>resistentes, esperadas</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>resistentes, en la figura</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>El antibiótico no causa la resistencia. Los alelos de resistencia surgieron antes por mutación al azar; el fármaco los selecciona al matar todo lo demás.</p>
      <p>Lo mismo ocurre con los insectos y los plaguicidas, las malezas y los herbicidas, las células tumorales y la quimioterapia, y el VIH y los antivirales. La influenza cambia tan rápido que la vacuna se rehace cada año. Los patógenos que evolucionan para infectar nuevos huéspedes causan <b>enfermedades emergentes</b>.</p>
      <p>El registro fósil y los genomas registran el mismo cambio continuo a lo largo de tiempos más largos.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "Rondas de antibiótico",
  },
  {
    kicker: '7.9', title: "Filogenia", sub: "leer y construir árboles evolutivos",
    body: `
      <p class="lede">Un <b>árbol filogenético</b> o <b>cladograma</b> es una hipótesis sobre cómo se relacionan los grupos por descendencia.</p>
      <p>Cada <b>nodo</b> es el ancestro común más reciente de todo lo que está más allá de él. Dos grupos están más emparentados cuanto más reciente es su nodo compartido. Girar las ramas alrededor de un nodo no cambia nada.</p>
      <p>Un <b>clado</b> es un ancestro y todos sus descendientes. Los clados se definen por <b>caracteres derivados compartidos</b>, rasgos que surgieron en su ancestro común. Aquí cada barra roja marca dónde surgió un rasgo:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>El <b>grupo externo</b>, el anfioxo, no comparte ninguno de estos rasgos; muestra cuál estado es ancestral. Se prefiere el árbol más simple, con el menor número de cambios (<b>parsimonia</b>).</p>
      <p>Los árboles se construyen a partir de la morfología y, de forma más confiable, de secuencias de ADN y de proteínas. Un cladograma muestra solo el orden de las ramificaciones; un árbol filogenético puede escalar la longitud de las ramas según el tiempo o la cantidad de cambio. Un <b>reloj molecular</b> usa una tasa constante de mutación para estimar cuándo se separaron los linajes.</p>
      <p>Un árbol no es una escalera: el leopardo no está más evolucionado que el atún. Todos los grupos vivos han evolucionado durante el mismo tiempo.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "Un cladograma de vertebrados",
  },
  {
    kicker: '7.10', title: "Especiación", sub: "una especie se convierte en dos",
    body: `      <p class="lede">Según el <b>concepto biológico de especie</b>, una especie es un grupo cuyos miembros pueden reproducirse entre sí en la naturaleza y producir descendencia viable y fértil, y no pueden hacerlo con otros grupos.</p>
      <p>Una especie nueva se forma cuando las poblaciones quedan <b>aisladas reproductivamente</b>. Barreras de aislamiento:</p>
      <table class="data">
        <tr><th>precigóticas</th><td>hábitat, época de reproducción, comportamiento de cortejo, compatibilidad mecánica, gametos que no se fusionan</td></tr>
        <tr><th>poscigóticas</th><td>híbridos que no sobreviven; híbridos estériles (una mula, de una yegua y un burro); híbridos cuya descendencia fracasa</td></tr>
      </table>
      <p><b>Especiación alopátrica</b>, en la figura: una barrera geográfica divide una población. Sin flujo génico, las mitades divergen por mutación, deriva y selección. Si ya no se reproducen entre sí cuando desaparece la barrera, son dos especies.</p>
      <p><b>Especiación simpátrica</b> ocurre sin barrera. En las plantas, un error en la meiosis puede producir descendencia <b>poliploide</b> que no puede formar híbridos fértiles con la especie parental: una especie nueva en una generación.</p>
      <p><b>Ritmo.</b> En el <b>gradualismo</b>, las especies cambian lenta y constantemente; en el <b>equilibrio puntuado</b>, una larga estasis se interrumpe con un cambio rápido. La <b>radiación adaptativa</b> es el surgimiento rápido de muchas especies a partir de un ancestro cuando se abren nuevos hábitats o recursos, como con los pinzones de las Galápagos.</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "Una barrera divide una población",
  },
  {
    kicker: '7.11', title: "Variación y aptitud en las poblaciones", sub: "la diversidad es el seguro de una población",
    body: `      <p class="lede">La variación genética de una población determina qué tan bien puede sobrevivir a un cambio ambiental. La selección solo puede favorecer alelos que ya están presentes.</p>
      <p>En la figura, un tizón cruza dos campos. En el campo de clones, todas las plantas tienen el mismo genotipo y ninguna sobrevive. En el campo variado, ${M.RESIST_N} de ${M.PLOT_N} plantas tienen resistencia y quedan para volver a sembrarlo.</p>
      <p>Esto ocurrió en Irlanda en la década de 1840. Las papas cultivadas se propagaban como clones, y el tizón de la papa mató a casi todas, causando una hambruna.</p>
      <p>La <b>aptitud</b> es el éxito reproductivo: el número de descendientes que un individuo deja que sobreviven hasta reproducirse, en relación con los demás. No es fuerza ni duración de vida. La <b>aptitud relativa</b> divide el éxito de cada genotipo entre el mejor:</p>
      <table class="data">
        <tr><th>genotipo</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>descendientes</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>aptitud relativa</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>La aptitud depende del ambiente. Donde el paludismo es común, las personas heterocigotas para el alelo de células falciformes resisten el paludismo y tienen la mayor aptitud; donde no existe, el mismo alelo solo trae costos. Esta <b>ventaja del heterocigoto</b> mantiene ambos alelos en la población.</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "Un tizón en un campo de clones y en un campo variado",
  },
  {
    kicker: '7.12', title: "Origen de la vida en la Tierra", sub: "de moléculas simples a células",
    body: `      <p class="lede">La Tierra se formó hace unos ${M.ORIGIN.earth} mil millones de años. Su superficie fue demasiado hostil para la vida hasta hace unos ${M.ORIGIN.hostile} mil millones de años, y la evidencia fósil más antigua de vida tiene unos ${M.ORIGIN.fossil} mil millones de años.</p>
      <p><b>Moléculas orgánicas sin vida.</b> En ${M.ORIGIN.year}, Stanley Miller y Harold Urey hirvieron agua en un matraz con metano (CH<sub>4</sub>), amoniaco (NH<sub>3</sub>) e hidrógeno (H<sub>2</sub>), hicieron pasar chispas como si fueran relámpagos y enfriaron los productos. En una semana se habían formado aminoácidos. Experimentos como este muestran que los monómeros orgánicos pueden surgir de moléculas inorgánicas, si hay energía.</p>
      <p>Las moléculas orgánicas también pudieron formarse cerca de las fuentes hidrotermales del fondo marino, o llegar en meteoritos.</p>
      <p>Un modelo de los pasos:</p>
      <table class="data">
        <tr><th>1</th><td>síntesis abiótica de monómeros: aminoácidos, nucleótidos</td></tr>
        <tr><th>2</th><td>los monómeros se unen en polímeros, por ejemplo sobre roca caliente o arcilla</td></tr>
        <tr><th>3</th><td>los polímeros quedan encerrados en membranas: <b>protocélulas</b> con una química interna</td></tr>
        <tr><th>4</th><td>las moléculas autorreplicantes hacen posible la herencia</td></tr>
      </table>
      <p><b>El mundo de ARN.</b> El ARN puede almacenar información y catalizar reacciones (ribozimas), así que pudo ser el primer material genético, antes de que el ADN y las proteínas asumieran esas funciones.</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "El experimento de Miller y Urey",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["desplazamiento de la media", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × el inicio`]] : [["alcanza su máximo en", `±${f2(M.SEL.split * u)} DE`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "Corteza oscurecida por el hollín. Sobre ella, una palomilla clara destaca ante un ave y una oscura no: el ambiente decide qué color es favorecido.", facts: () => [["devoradas en cada generación", `${pc(Mo.s)} de palomillas claras, ninguna oscura`]] },
  moths: { text: "La población. El color es heredable; la descendencia toma el color de su progenitor. Las palomillas que se vuelven rojas son las claras que encuentran las aves; los huecos se llenan con descendencia de las sobrevivientes.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "La fracción de palomillas oscuras en cada generación. Gris: lo que espera el modelo. Rojo: lo que hicieron estas palomillas. El aumento es más rápido cuando ambas formas son comunes.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["oscuras, aquí", f2(M.MOTHS[g].n / Mo.n)], ["oscuras, esperadas", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "Aptitud relativa de cada valor del rasgo: qué tan bien sobreviven y se reproducen en este ambiente los individuos que lo tienen. La selección remodela la población hacia las partes altas.", facts: () => [['scale', "parte superior del tablero = máxima aptitud"]] },
  before: { text: "La distribución del rasgo al inicio: la mayoría de los individuos cerca del centro, unos pocos en cada extremo.", facts: () => [['shape', "curva de campana"]] },
  directional: { text: "Selección direccional: se favorece un extremo, así que toda la distribución se desplaza en esa dirección.", facts: selFacts('directional') },
  stabilizing: { text: "Selección estabilizadora: se favorecen los valores intermedios y ambos extremos pierden, así que la variación se reduce alrededor de una media sin cambios.", facts: selFacts('stabilizing') },
  disruptive: { text: "Selección disruptiva: se favorecen ambos extremos sobre el centro, así que la población se divide hacia dos formas.", facts: selFacts('disruptive') },
  crop: { text: "Las alturas de las plantas del cultivo en la generación actual. La línea gris indica dónde empezó el cultivo.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["dispersión (DE)", `${A.sd} cm`]]; } },
  chosen: { text: `Las ${pc(A.keep)} más altas, conservadas como progenitoras. Solo ellas se reproducen; el resto se descarta.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["media de los padres", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["media de la descendencia", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "La altura promedio del cultivo. En cada generación aumenta la mitad de la ventaja de los progenitores, la mitad heredable.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["ganancia por generación", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Seis poblaciones de ${M.DRIFT.small} individuos (${2 * M.DRIFT.small} copias del gen). Solo el azar empuja p hacia arriba y hacia abajo hasta que el alelo se fija (p = 1) o se pierde (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["fijado o perdido", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["primero en la generación", `${Math.min(...smallFix)}`]]; } },
  large: { text: `Seis poblaciones de ${M.DRIFT.large}. El mismo azar, promediado entre muchos más individuos, mueve p solo un poco.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["rango de p", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "El acervo génico: frecuencias alélicas entre los gametos. El rojo es A (p), el azul es a (q); p + q = 1. Arriba, los espermatozoides; a un lado, los óvulos.", facts: hwFacts },
  AA: { text: "Homocigoto dominante: un espermatozoide A se une con un óvulo A, p × p.", facts: hwFacts },
  Aa: { text: "Heterocigoto: espermatozoide A con óvulo a, o espermatozoide a con óvulo A. Dos rectángulos, pq cada uno: 2pq.", facts: hwFacts },
  aa: { text: "Homocigoto recesivo: q × q. Es el único genotipo que se puede contar a simple vista cuando a es recesivo, por eso los problemas empiezan aquí.", facts: hwFacts },
  humerus: { text: "El húmero: un hueso de la extremidad superior de todos estos mamíferos, sea cual sea la función de la extremidad.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "El radio y el cúbito: dos huesos del antebrazo, largos en el ala del murciélago, cortos y anchos en la aleta de la ballena.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "Los carpianos, los huesos de la muñeca, en el mismo lugar en todas las extremidades.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "Metacarpianos y falanges: cinco dedos. Largos y separados en el murciélago, donde sostienen el ala; cortos en la pata del gato.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "La membrana plasmática, una bicapa de fosfolípidos, delimita todas las células. La célula vegetal y la bacteria también tienen paredes celulares, hechas de materiales distintos.", facts: () => [['in', "los tres"]] },
  dna: { text: "El ADN es el material genético de los tres. El único cromosoma de la bacteria es circular y está en el citoplasma; los cromosomas lineales de los eucariontes están en un núcleo.", facts: () => [['DNA', "los tres"], ['nucleus', "solo eucariotas"]] },
  organelles: { text: "Las mitocondrias, organelos con membrana. Se encuentran en los eucariontes, nunca en las bacterias: evidencia de que todos los eucariontes comparten un ancestro.", facts: () => [['in', "células vegetales y animales"]] },
  ribo: { text: "Los ribosomas traducen el ARNm a proteína en toda célula viva, leyendo el mismo código genético.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "El ancestro común y los linajes que parten de él. Los eucariontes comparten con otro un ancestro más reciente que con la bacteria.", facts: () => [["heredado por todos", "ADN, código, ribosomas, membrana"]] },
  dish: { text: "Una caja de cultivo con agar. En cada ronda se agrega el antibiótico y luego se lava, y las sobrevivientes vuelven a crecer.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "Las bacterias. Las células grises son susceptibles; las rojas tienen un alelo de resistencia que surgió antes por mutación. Las células que se dividen transmiten su tipo.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `El antibiótico mata ${pc(Dr.kill)} de las células susceptibles en cada ronda y ninguna resistente. Selecciona; no muta.`, facts: () => [['kills', `${pc(Dr.kill)} de susceptibles`]] },
  stem: { text: "El linaje que lleva al leopardo y los nodos donde otros linajes se separan de él. Cada nodo es un ancestro común.", facts: s => [["tiempo alcanzado", `${f2(M.treeS(s.c) / M.TREE.top)} del camino`]] },
  outgroup: { text: "El anfioxo: un cordado sin columna vertebral. Como grupo externo, no tiene ninguno de los rasgos derivados, así que muestra el estado ancestral de cada uno.", facts: () => [["caracteres derivados", "0 de 5"]] },
  branches: { text: "Los taxones en las puntas son grupos vivos. El atún y el leopardo son igual de modernos; el árbol registra hace cuánto se separaron los linajes, no cuál es más elevado.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} de 5 rasgos`]) },
  traits: { text: "Caracteres derivados compartidos, cada uno adquirido una sola vez en la rama inferior al clado que lo tiene.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "La mitad occidental. Sin flujo génico desde el este, sus propias mutaciones, deriva y selección la llevan en una dirección (rojo).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "La mitad oriental, que cambia a su manera (azul).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "Un río que los animales no pueden cruzar: no hay flujo génico. Cuando desaparece, los dos grupos se encuentran pero ya no se reproducen entre sí: dos especies.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "Un campo de clones: todas las plantas tienen el mismo genotipo, así que un patógeno que mata a una mata a todas.", facts: () => [['resistant', `0 de ${M.PLOT_N}`]] },
  diverse: { text: "Un campo variado: genotipos diferentes. Algunas (azules) tienen resistencia, así que la población sobrevive al tizón.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "El frente del patógeno. Solo mata las plantas sin un alelo de resistencia.", facts: s => [["a lo largo de los campos", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "El matraz de ebullición representaba el océano primitivo. Al calentarlo, el vapor de agua pasaba al matraz de gases.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "El matraz de gases: metano, amoniaco e hidrógeno con vapor de agua, una atmósfera reductora. Las chispas entre los electrodos aportaban energía, como lo harían los relámpagos.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "chispas eléctricas"]] },
  condenser: { text: "El condensador enfriaba los gases para que el agua y las nuevas moléculas volvieran a caer como líquido, como la lluvia.", facts: () => [['role', 'cooling']] },
  trap: { text: "Aquí se tomaron muestras. Contenían aminoácidos y otros compuestos orgánicos que no estaban presentes al inicio.", facts: () => [['found', "aminoácidos"]] },
  molecules: { text: "Moléculas en circulación. Gris: los gases iniciales y el agua. Rojo: moléculas orgánicas formadas en la chispa y arrastradas hacia el agua.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
