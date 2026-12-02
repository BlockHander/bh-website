// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("Estados Unidos"), JP = country("Japón");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Poblaciones", sub: "cómo las poblaciones crecen, se estabilizan, se desploman y cambian",
    body: `
      <p class="lede">Una población es el conjunto de individuos de una especie que viven en un área. Su tamaño cambia por los nacimientos, las muertes y los movimientos de entrada y salida, y el ambiente determina hasta dónde puede crecer.</p>
      <p>El capítulo comienza con las estrategias: especies de nichos estrechos o amplios, especies que tienen muchas crías o pocas, y las curvas de supervivencia que se derivan de ellas. Luego pasa a los límites: la capacidad de carga, el sobrepasamiento y la mortandad, y las curvas de crecimiento en forma de J y de S con recursos abundantes o escasos.</p>
      <p>La segunda mitad aplica las mismas ideas a las personas. La figura muestra tres diagramas modelo de estructura por edades, con cada grupo de edad subiendo una franja a la vez: una base ancha significa una población en crecimiento, una angosta una población que disminuye. Las últimas páginas miden la fecundidad, las tasas de natalidad y mortalidad, la tasa de incremento natural y el tiempo de duplicación, y siguen a un país a través de la transición demográfica.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tres poblaciones, tres futuros",
  },
  {
    kicker: '3.1', title: "Especies generalistas y especialistas", sub: "nichos amplios, nichos estrechos y un mundo cambiante",
    body: `
      <p class="lede">El <b>nicho</b> de una especie es su función y las condiciones que necesita: qué come, dónde vive, las temperaturas que tolera. Algunos nichos son amplios y otros estrechos.</p>
      <p>Las <b>especies especialistas</b> tienen un nicho estrecho. Necesitan un alimento o hábitat particular y lo aprovechan bien. Un panda gigante come casi solo bambú; un koala come hojas de eucalipto. En un ambiente estable un especialista prospera, porque poco compite con él por aquello en lo que es mejor.</p>
      <p>Las <b>especies generalistas</b> tienen un nicho amplio. Los mapaches, las ratas, los coyotes y las cucarachas comen muchos alimentos y viven en muchos hábitats, incluidas las ciudades. Ninguna pérdida individual los deja sin alimento.</p>
      <p><b>La figura.</b> Dos especies modelo comparten diez tipos de alimento. El especialista (rojo) obtiene ${pct(Math.max(...M.DIET.spec))} de su dieta de un solo alimento; el generalista reparte su dieta entre los diez. Luego una mortandad acaba con la mayor parte del alimento del que depende el especialista (los bloques azules bajan). En el peor momento el especialista solo encuentra ${pct(M.FOOD_LOW.spec)} de su alimento habitual y su número disminuye con él; el generalista aún encuentra ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>¿Cuál prospera más?</b> Los especialistas son favorecidos cuando las condiciones se mantienen; los generalistas son favorecidos cuando el ambiente cambia, ya sea por una sequía, una enfermedad nueva o porque los humanos talan un bosque. Por eso los especialistas tienen más probabilidad de quedar en peligro de extinción, y los generalistas de volverse especies invasoras exitosas.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "Un especialista y un generalista",
  },
  {
    kicker: '3.2', title: "Especies de estrategia K y de estrategia r", sub: "muchas crías dejadas al azar, o unas pocas criadas con cuidado",
    body: `
      <p class="lede">La estrategia reproductiva de una especie es un compromiso: la energía para reproducirse puede producir muchas crías pequeñas o unas pocas grandes.</p>
      <p>Las <b>especies de estrategia r</b> (r por tasa de crecimiento) producen muchas crías pequeñas, maduran pronto y dan poco o ningún cuidado parental, así que la mayoría de las crías muere joven. Muchas se reproducen una sola vez. Sus poblaciones crecen rápido después de una perturbación y a menudo se pasan de la capacidad y se desploman. Los insectos, los ratones, las malezas, las ostras y muchos peces son de estrategia r.</p>
      <p>Las <b>especies de estrategia K</b> (K por capacidad de carga) producen pocas crías grandes, maduran tarde, se reproducen varias veces en la vida e invierten mucho en cuidado parental. Sus poblaciones se mantienen cerca de la capacidad de carga y son fuertes competidoras cuando los recursos son limitados. Los elefantes, las ballenas, los grandes simios y los humanos son de estrategia K.</p>
      <p><b>La figura.</b> En una temporada modelo, el progenitor de estrategia r libera ${M.RK.r.young} crías y las abandona; la mayoría es devorada o muere de hambre, y ${M.RK.r.live} viven. El progenitor de estrategia K cría ${M.RK.K.young} crías a su lado, y ambas sobreviven.</p>
      <p><b>Perturbación.</b> Una población de una especie de estrategia K se recupera lentamente de una pérdida, por lo que las especies de estrategia K corren más riesgo por el cambio de hábitat, la caza excesiva y las especies invasoras. Las especies de estrategia r se recuperan rápido, y muchas especies invasoras son de estrategia r. La mayoría de las especies se ubica en algún punto entre los dos extremos.</p>
      <table class="data">
        <tr><th></th><th>estrategia r</th><th>estrategia K</th></tr>
        <tr><td>descendencia</td><td>mucha, pequeña</td><td>poca, grande</td></tr>
        <tr><td>cuidado parental</td><td>poco o ninguno</td><td>mucho</td></tr>
        <tr><td>madurez</td><td>temprana</td><td>tardía</td></tr>
        <tr><td>población</td><td>auges y desplomes</td><td>se mantiene cerca de K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "Una temporada de cría, dos estrategias",
  },
  {
    kicker: '3.3', title: "Curvas de supervivencia", sub: "cuántos de una cohorte siguen vivos a cada edad",
    body: `
      <p class="lede">Una <b>curva de supervivencia</b> sigue a una cohorte, un grupo nacido al mismo tiempo, y grafica cuántos siguen vivos a cada edad. El número de vivos se dibuja en escala logarítmica, de modo que pasos iguales hacia abajo significan fracciones perdidas iguales.</p>
      <p>Cada curva modelo comienza con ${k(M.SURV.born)} nacidos y termina con 1 en la duración máxima de vida.</p>
      <p><b>Tipo I</b> (azul): la mayoría sobrevive hasta la vejez y luego muere en un lapso corto. La muerte llega tarde, como en los humanos y los elefantes, especies con pocas crías y mucho cuidado parental.</p>
      <p><b>Tipo II</b> (negro): una fracción constante muere a cada edad, así que en escala logarítmica la línea es recta. Muchas aves canoras y algunas lagartijas se acercan a esto.</p>
      <p><b>Tipo III</b> (rojo): la mayoría muere muy joven, y los pocos que llegan a adultos viven mucho. Las ostras, las tortugas marinas y la mayoría de los peces liberan enormes cantidades de huevos o crías sin cuidado.</p>
      <p>Al 10% de la duración de la vida, ${M.HALF[0]} de la cohorte del Tipo I está viva, ${M.HALF[1]} del Tipo II y solo ${M.HALF[2]} del Tipo III.</p>
      <p><b>Conectando las ideas.</b> Las especies de estrategia K tienden a tener curvas del Tipo I y las de estrategia r curvas del Tipo III. Las curvas reales cambian con las condiciones: la supervivencia humana se mueve hacia el Tipo I a medida que mejoran la atención médica, el saneamiento y la nutrición.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "Curvas de supervivencia",
  },
  {
    kicker: '3.4', title: "Capacidad de carga", sub: "sobrepasamiento, agotamiento de recursos y mortandad",
    body: `
      <p class="lede">La <b>capacidad de carga</b> (<i>K</i>) de un ambiente es la mayor población de una especie que puede sostener, determinada por su alimento, agua, espacio y otros recursos.</p>
      <p>Cuando una población crece más allá de <i>K</i>, está en <b>sobrepasamiento</b>. Usa los recursos más rápido de lo que se renuevan, lo que degrada el ambiente: se sobrepastorea el alimento, se ensucia el agua, se erosiona el suelo.</p>
      <p>Un efecto importante del sobrepasamiento es la <b>mortandad</b>: una caída brusca, a menudo severa, de la población cuando la falta de recursos trae hambruna, enfermedad o conflicto.</p>
      <p><b>La figura.</b> Una población modelo comienza en ${O.N0} con <i>K</i> = ${k(O.K)}. Sus nacimientos responden al hacinamiento con unos años de retraso, así que sigue creciendo más allá de <i>K</i> hasta cerca de ${k(Math.round(M.PEAK.N / 10) * 10)} en el año ${Math.round(M.PEAK.t)}. Su reserva de alimento (azul) es consumida hasta ${pct(M.FOOD_MIN)} de lo intacto. Luego se desploma hasta cerca de ${Math.round(M.TROUGH.N / 10) * 10} en el año ${Math.round(M.TROUGH.t)}, y oscila en ciclos cada vez más pequeños alrededor de <i>K</i> mientras el alimento vuelve a crecer.</p>
      <p><b>Un caso real.</b> En ${M.MATTHEW[0][0]}, se liberaron ${M.MATTHEW[0][1]} renos en la isla San Mateo, Alaska, que no tenía lobos. Llegaron a ser cerca de ${k(M.MATTHEW[1][1])} en ${M.MATTHEW[1][0]} y cerca de ${k(M.MATTHEW[2][1])} en ${M.MATTHEW[2][0]}, época en la que habían sobrepastoreado el liquen del que vivían en invierno. Después del duro invierno de 1963–64 solo quedaban ${M.MATTHEW[3][1]} en ${M.MATTHEW[3][0]}. Sin su liquen, la isla pasó a poder sostener muchos menos renos que antes.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "Sobrepasamiento y mortandad",
  },
  {
    kicker: '3.5', title: "Crecimiento poblacional y disponibilidad de recursos", sub: "la curva J, la curva S y la dependencia de la densidad",
    body: `
      <p class="lede">El crecimiento de una población está limitado por factores ambientales, sobre todo por los recursos y el espacio disponibles. Los recursos son finitos a toda escala.</p>
      <p><b>Crecimiento exponencial.</b> Cuando los recursos son abundantes, cada individuo aporta descendientes al mismo ritmo, así que cuantos más hay, más rápido crece la población. Graficada contra el tiempo, la población forma una <b>curva J</b>. Ninguna población real puede mantenerla mucho tiempo.</p>
      <p><b>Crecimiento logístico.</b> A medida que una población crece, cada individuo recibe una parte menor de alimento, agua y espacio. Los nacimientos bajan y las muertes suben, y el crecimiento se frena hasta que la población se estabiliza en la capacidad de carga. Graficada contra el tiempo forma una <b>curva S</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>donde <i>r</i> es la tasa de crecimiento per cápita sin hacinamiento. En la figura <i>r</i> = ${G.r} por año y <i>K</i> = ${G.K}. Con <i>N</i> = ${GROW_N}, la población crece en ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} individuos al año. La gráfica de la derecha muestra el crecimiento por individuo bajando en línea recta desde ${G.r} hasta cero en <i>K</i>.</p>
      <p>Los <b>factores dependientes de la densidad</b> actúan con más fuerza a medida que la población se hacina: competencia por alimento, agua y territorio, propagación de enfermedades, depredadores. Los <b>factores independientes de la densidad</b> golpean sin importar la densidad: tormentas, incendios, olas de calor, sequías, inundaciones.</p>
      <p><b>Una base de recursos que se reduce.</b> Cuando los recursos se reducen, tienden a repartirse de manera más desigual, y el resultado es más muertes, menos nacimientos, o ambos.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "Curva J y curva S",
  },
  {
    kicker: '3.6', title: "Diagramas de estructura por edades", sub: "los nacimientos pasados de una población y su futuro",
    body: `
      <p class="lede">Un <b>diagrama de estructura por edades</b> (una pirámide de población) muestra cuántas personas hay en cada grupo de edad, los hombres a la izquierda y las mujeres a la derecha. Su forma indica si una población crece, es estable o disminuye.</p>
      <p><b>Crecimiento rápido</b> (una pirámide de base ancha): cada nuevo grupo de niños es mayor que el anterior. Muchos países del África subsahariana y del sur de Asia tienen esta forma.</p>
      <p><b>Crecimiento lento o estable</b> (lados rectos): cada grupo de niños es casi tan grande como el anterior; los lados se estrechan solo en la vejez.</p>
      <p><b>Descenso</b> (más angosta en la base que en el medio): nacen menos niños que en el pasado. Japón e Italia tienen esta forma.</p>
      <p><b>La figura.</b> Tres poblaciones modelo con la misma supervivencia pero distintos nacimientos. Las barras suben una franja de 5 años por ciclo: la franja roja son los niños más recientes, las franjas azules son las edades de 15–44, las personas que tendrán los siguientes hijos. En el modelo de crecimiento rápido ${pct(M.YOUNG[0])} de las personas tienen menos de 15 años y ${pct(M.OLD[0])} tienen 65 o más; en el de descenso, ${pct(M.YOUNG[2])} y ${pct(M.OLD[2])}.</p>
      <p><b>Inercia.</b> Una base ancha significa un grupo numeroso a punto de llegar a la edad de tener hijos, así que una población de crecimiento rápido sigue creciendo durante décadas aunque cada mujer tenga menos hijos. Una base angosta significa una fuerza laboral que se reduce y sostiene a un número creciente de personas mayores.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Tres diagramas de estructura por edades",
  },
  {
    kicker: '3.7', title: "Tasa global de fecundidad", sub: "el número promedio de hijos por mujer",
    body: `
      <p class="lede">La <b>tasa global de fecundidad</b> (TGF) es el número promedio de hijos que tendría una mujer de una población a lo largo de su vida con las tasas de natalidad actuales.</p>
      <p>La <b>fecundidad de reemplazo</b> es la TGF con la que cada generación se reemplaza exactamente a sí misma. Es de cerca de ${M.REPLACE} donde la mortalidad infantil es baja: dos hijos para reemplazar a los padres, más un poco porque algunos niños mueren antes de tener hijos propios y nacen ligeramente más niños que niñas. Es mayor donde la mortalidad infantil es alta.</p>
      <p><b>La figura.</b> Cada punto es una mujer y cada fila una generación, a partir de ${M.TFR.start} mujeres. Con una TGF de ${M.REPLACE} cada generación tiene el mismo tamaño. Con una TGF de ${M.TFR.cases[0].tfr} se reduce a ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} en dos generaciones; con una TGF de ${M.TFR.cases[2].tfr} crece a ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>país</th><th>TGF</th><th>fuente</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>Lo que reduce la TGF:</b> el acceso de las mujeres a la educación, la planificación familiar y los anticonceptivos, una edad mayor al primer embarazo, las mujeres que trabajan fuera del hogar y las políticas gubernamentales (la política del hijo único de China, 1980–2015). <b>Lo que la aumenta:</b> los hijos que trabajan en el campo o cuidan a los padres en la vejez, las normas culturales o religiosas y la alta mortalidad infantil.</p>
      <p>La <b>tasa de mortalidad infantil</b> es el número de bebés que mueren antes de cumplir un año por cada 1,000 nacidos vivos. Donde es alta, las familias tienden a tener más hijos; a medida que baja, la TGF por lo general también baja.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "Generaciones con tres tasas de fecundidad",
  },
  {
    kicker: '3.8', title: "Dinámica de la población humana", sub: "tasas de natalidad y mortalidad, incremento natural y tiempo de duplicación",
    body: `
      <p class="lede">El crecimiento y el descenso de la población humana están determinados por cuatro tasas: natalidad, mortalidad, inmigración y emigración. Las tasas de natalidad y mortalidad dependen del acceso a la educación, la planificación familiar, la atención médica y la nutrición.</p>
      <p>La <b>tasa bruta de natalidad</b> (TBN) y la <b>tasa bruta de mortalidad</b> (TBM) son los nacimientos y las muertes por cada 1,000 personas al año. La <b>tasa de incremento natural</b> (TIN) resta una de la otra y se escribe como porcentaje:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>La tasa de crecimiento global también cuenta la migración: (nacimientos + inmigrantes) − (muertes + emigrantes), dividido entre la población.</p>
      <p><b>Tiempo de duplicación.</b> Una población que crece a un porcentaje constante se duplica en cerca de 70 dividido entre ese porcentaje, la <b>regla del 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>TBN</th><th>TBM</th><th>TIN</th><th>tiempo de duplicación</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Ejemplo.</b> Níger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, y 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} años. La figura llena una población a ese ritmo: los nacimientos (rojo) superan por mucho a las muertes, y se duplica tres veces en ${Math.round(3 * M.NIGER_DBL)} años. La TIN de Estados Unidos es de solo ${F(R(US), 2)}%; su población crece más rápido que eso por la inmigración. La de Japón es de ${F(R(JP), 2)}%: hay más muertes que nacimientos, así que sin migración disminuye.</p>
      <p><b>Límites.</b> El crecimiento de la población humana se ve afectado por <b>factores independientes de la densidad</b> (grandes tormentas, incendios, olas de calor, sequías) y por <b>factores dependientes de la densidad</b> (acceso a agua y aire limpios, alimentos, transmisión de enfermedades, territorio). Thomas Malthus sostuvo en 1798 que la población superaría su suministro de alimentos. El mundo superó los 8 mil millones de personas en 2022, y cuántas personas puede sostener la Tierra depende de cuánto usa cada persona.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "Nacimientos, muertes y tiempo de duplicación",
  },
  {
    kicker: '3.9', title: "Transición demográfica", sub: "las tasas de mortalidad bajan primero, las de natalidad las siguen",
    body: `
      <p class="lede">El <b>modelo de la transición demográfica</b> describe cómo cambian las tasas de natalidad y mortalidad a medida que un país se desarrolla económicamente, en cuatro etapas.</p>
      <p><b>Etapa 1, preindustrial.</b> Las tasas de natalidad y de mortalidad son ambas altas (cerca de ${Math.round(M.cbr(0))} y ${Math.round(M.cdr(0))} por cada 1,000 en el modelo). La enfermedad, el hambre y el mal saneamiento mantienen alta la mortalidad; la población crece lentamente.</p>
      <p><b>Etapa 2, transicional.</b> Un mejor suministro de alimentos, agua limpia, saneamiento y medicina reducen la tasa de mortalidad, pero las de natalidad se mantienen altas. La brecha entre ellas (rojo) es más amplia aquí, de unos ${Math.round(M.GAP_MAX.gap)} por cada 1,000, una tasa de crecimiento de ${F(M.GAP_MAX.gap / 10, 1)}% al año, y la población crece más rápido.</p>
      <p><b>Etapa 3, industrial.</b> La tasa de natalidad baja: las personas se mudan a las ciudades, los niños van a la escuela en lugar de trabajar, las mujeres obtienen educación y empleos, y se difunden los anticonceptivos. El crecimiento se desacelera.</p>
      <p><b>Etapa 4, posindustrial.</b> Las tasas de natalidad y de mortalidad son ambas bajas (cerca de ${Math.round(M.cbr(4))} y ${Math.round(M.cdr(4))} por cada 1,000). La población es estable o disminuye lentamente, y muchas personas son mayores. Algunos países, como Japón, tienen una tasa de natalidad inferior a la de mortalidad.</p>
      <p>La población (azul) sube con fuerza durante las etapas 2 y 3; el país modelo termina unas ${Math.round(M.dtmPop(4))} veces más grande de lo que empezó. Los países en desarrollo, en su mayoría en las etapas 2 y 3, tienden a crecer más rápido que los países desarrollados en la etapa 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "La transición demográfica",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "La dieta del especialista: la mayor parte de un solo tipo de alimento. Lo aprovecha con eficiencia, y sin él queda indefenso.", facts: s => [["proporción del alimento principal", pct(Math.max(...M.DIET.spec))], ["alimento habitual que puede encontrar ahora", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "La dieta del generalista: repartida entre muchos alimentos, así que perder uno le cuesta poco.", facts: s => [["proporción del alimento principal", pct(Math.max(...M.DIET.gen))], ["alimento habitual que puede encontrar ahora", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "Diez tipos de alimento. Una mortandad golpea los alimentos de los que depende el especialista, y luego vuelven a crecer.", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "Los especialistas, tantos como su alimento pueda sostener.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "Los generalistas, tantos como su alimento pueda sostener.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "Un progenitor de estrategia r: madura pronto, tiene muchas crías pequeñas y las abandona.", facts: () => [["crías por temporada", `${M.RK.r.young}`]] },
  kpar: { text: "Un progenitor de estrategia K: madura tarde, tiene pocas crías grandes y las cría.", facts: () => [["crías por temporada", `${M.RK.K.young}`]] },
  ryoung: { text: "Muchas crías pequeñas sin cuidado: la mayoría es devorada o muere de hambre.", facts: s => [["vivas ahora", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["sobreviven a la temporada", `${M.RK.r.live}`]] },
  kyoung: { text: "Unas pocas crías grandes, alimentadas y protegidas: la mayoría sobrevive.", facts: () => [["sobreviven a la temporada", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${["la mayoría vive hasta la vejez y muere tarde", "una fracción constante muere a cada edad", "la mayoría muere joven; los pocos sobrevivientes viven mucho"][i]}. Ejemplos: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% de la vida`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "La capacidad de carga: la mayor población que el hábitat puede sostener.", facts: () => [['K', k(O.K)]] },
  overN: { text: "La población sobrepasa K porque sus nacimientos responden tarde al hacinamiento, y luego se desploma cuando se acaba su alimento.", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} en el año ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: "La reserva de alimento, como proporción de lo intacto. Una población por encima de K lo consume más rápido de lo que se regenera: degradación ambiental.", facts: s => [["reserva de alimento", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Crecimiento exponencial desde ${G.N0} con r = ${G.r} por año: la curva J de una población con recursos ilimitados.`, facts: () => [] },
  growK: { text: `La capacidad de carga, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "Crecimiento logístico: casi exponencial mientras los recursos son abundantes, se frena a medida que escasean y se estabiliza en K.", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "El crecimiento por individuo disminuye a medida que la población se hacina: dependencia de la densidad.", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["tasa per cápita", `${F(M.perCap(n), 3)} por año`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${["cada nuevo grupo de niños mayor que el anterior", "cada nuevo grupo de niños de tamaño casi igual", "cada nuevo grupo de niños menor que el anterior"][i]}. Rojo: los niños más recientes; azul: edades de 15–44.`, facts: () => [["menores de 15", pct(M.YOUNG[pyr(p.key)])], ["65 años o más", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Tasa global de fecundidad ${tfrCase(key).tfr}. Cada punto es una mujer; cada fila una generación.`, facts: () => [["mujeres por generación", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "La población como un stock: los nacimientos entran, las muertes salen. El nivel sube a la tasa de incremento natural.", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × inicial`]] },
  births: { text: `Nacimientos con la tasa bruta de natalidad de Níger en 2023, ${N.cbr} por cada 1,000 personas al año.`, facts: () => [['CBR', `${N.cbr} por cada 1,000`]] },
  deaths: { text: `Muertes con la tasa bruta de mortalidad de Níger en 2023, ${N.cdr} por cada 1,000 personas al año.`, facts: () => [['CDR', `${N.cdr} por cada 1,000`]] },
  dcurve: { text: `Un crecimiento de ${M.NIGER_RNI}% al año duplica la población aproximadamente cada ${Math.round(M.NIGER_DBL)} años: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × inicial`]]; } },
  cbr: { text: "La tasa bruta de natalidad: alta hasta que las personas se mudan a las ciudades, educan a sus hijos y usan la planificación familiar.", facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} por cada 1,000`]] },
  cdr: { text: "La tasa bruta de mortalidad: baja primero, con mejores alimentos, agua limpia, saneamiento y medicina.", facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} por cada 1,000`]] },
  gap: { text: "Tasa de natalidad menos tasa de mortalidad: la tasa de incremento natural. La más amplia en la etapa 2.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "La población, a su propia escala: crece más rápido mientras la brecha es amplia.", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × inicial`]] },
};
