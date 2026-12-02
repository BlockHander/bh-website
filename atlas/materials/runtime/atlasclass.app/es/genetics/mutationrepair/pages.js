// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every sequence and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const codons = s => s.match(/.{1,3}/g).join(' ');

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Mutación y reparación", sub: "cómo cambia el ADN y cómo lo arreglan las células",
    body: `
      <p class="lede">El ADN se copia con muy pocos errores, pero no con ninguno, y cada día lo dañan sustancias químicas, la radiación y su propia inestabilidad. Un cambio en la secuencia que se transmite es una <b>mutación</b>.</p>
      <p>Las mutaciones son la materia prima de la evolución y la causa de las enfermedades genéticas y del cáncer. Este capítulo las clasifica por tamaño, desde una sola base hasta juegos completos de cromosomas, muestra cómo los genetistas demostraron que surgen al azar y cómo se prueba si ciertas sustancias las causan, y sigue los sistemas de reparación que mantienen la tasa de error cerca de uno entre mil millones.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: -10, el: 8, dist: 27 }, lit: 'mrnaMut', look: {}, scene: 'subst',
    fig: "Un codón, cuatro mutaciones",
  },
  {
    kicker: '6.1', title: "Mutaciones puntuales", sub: "una base cambiada, agregada o perdida",
    body: `
      <p class="lede">La figura muestra el inicio del ARNm de la β-globina humana, ${codons(M.HBB)}, y la proteína que codifica. La primera metionina se elimina, así que el sexto aminoácido es el glutamato codificado por GAG.</p>
      <table class="data">
        <tr><th>mutación</th><th>codón 6</th><th>proteína a partir de ahí</th></tr>
        ${M.MUTS.map(m => `<tr><td>${m.name}</td><td>${m.seq.slice(M.AT6, M.AT6 + 3)}</td><td>${m.protein.slice(6).join('-')}</td></tr>`).join('')}
      </table>
      <p>Una mutación <b>silenciosa</b> (sinónima) cambia un codón por otro para el mismo aminoácido, casi siempre en la tercera base. Una mutación de <b>sentido erróneo</b> cambia el aminoácido. GAG → GUG, de glutamato a valina, es la mutación de la anemia falciforme: la valina hace que la hemoglobina desoxigenada se pegue en fibras largas que doblan los glóbulos rojos en forma de hoz. Una mutación <b>sin sentido</b> crea un codón de paro y acorta la proteína. Insertar o eliminar un número de bases que no es múltiplo de tres es un <b>cambio del marco de lectura</b>: todos los codones posteriores se leen en el marco equivocado, por lo general hasta que aparece un codón de paro.</p>
      <p>Las sustituciones de bases son de dos tipos. Una <b>transición</b> cambia una purina por una purina (A ↔ G) o una pirimidina por una pirimidina (C ↔ T). Una <b>transversión</b> cambia una purina por una pirimidina o al revés. De los ${M.SUBS.length} cambios posibles, ${M.N_TRANSITIONS} son transiciones y ${M.N_TRANSVERSIONS} transversiones, y sin embargo las transiciones son más comunes en los genomas reales: los apareamientos erróneos que las causan encajan mejor en la hélice.</p>
      <p>Una mutación <b>directa</b> cambia el tipo silvestre; una mutación <b>inversa</b> (reversión) lo restablece. Una mutación <b>supresora</b> en otro sitio oculta el efecto de la primera sin deshacerla.</p>`,
    cam: { target: [ST.subst, 0.2, 0], az: 0, el: 3, dist: 26 }, lit: 'protein', look: {}, scene: 'subst',
    fig: "Silenciosa, de sentido erróneo, sin sentido, cambio del marco de lectura",
  },
  {
    kicker: '6.2', title: "Las mutaciones son aleatorias", sub: "la prueba de fluctuación",
    body: `
      <p class="lede">Las bacterias expuestas a un virus pronto incluyen células resistentes. ¿El virus causó la resistencia, o ya había mutantes resistentes? En 1943, Salvador Luria y Max Delbrück respondieron con una prueba de varianzas.</p>
      <p>Si el virus induce la resistencia, todos los cultivos del mismo tamaño deberían dar aproximadamente el mismo número de colonias resistentes, variando solo por azar, así que la varianza sería cercana a la media. Si las mutaciones ocurren al azar durante el crecimiento, un cultivo donde una surgió temprano está lleno de descendientes resistentes (un <b>premio mayor</b>), y la mayoría de los cultivos no tiene ninguno: la varianza es mucho mayor que la media.</p>
      <p>La figura usa conteos hipotéticos con el patrón que ellos encontraron. Veinte cultivos separados, cada uno sembrado con fago: media ${M.mean(M.CULTURES)}, varianza ${Math.round(M.variance(M.CULTURES))}. Veinte muestras de un cultivo grande: media ${M.mean(M.SAMPLES)}, varianza ${M.variance(M.SAMPLES).toFixed(1)}, como se espera solo por muestreo. Las mutaciones ya estaban antes del virus. Joshua y Esther Lederberg mostraron lo mismo en 1952 con la siembra en réplica: las colonias resistentes estaban en los mismos lugares de las copias de una placa que nunca había conocido la selección.</p>
      <p>Los cultivos también dan la <b>tasa de mutación</b>. Las mutaciones surgen al azar, así que el número por cultivo sigue una distribución de Poisson, y la proporción de cultivos sin ninguna es P₀ = e<sup>−m</sup>. Aquí P₀ = ${M.CULTURES.filter(x => x === 0).length}/${M.CULTURES.length}, así que m = −ln ${M.P0} = ${M.M_MUT.toFixed(2)} mutaciones por cultivo. Dividida entre las ${sci(M.FLUCT.cells)} células a las que creció cada cultivo, la tasa es de aproximadamente ${sci(M.MU)} por división celular.</p>`,
    cam: { target: [ST.fluct - 0.4, -0.6, 0], az: 0, el: 3, dist: 27 }, lit: 'cultures', look: {}, scene: 'fluct',
    fig: "Premios mayores frente al ruido del muestreo",
  },
  {
    kicker: '6.3', title: "Mutágenos", sub: "y la prueba de Ames",
    body: `
      <p class="lede">Las mutaciones que surgen sin una causa externa son <b>espontáneas</b>: errores de replicación, formas raras de las bases y daños como la pérdida de una base o la desaminación de C a U. Un <b>mutágeno</b> aumenta la tasa.</p>
      <table class="data">
        <tr><th>tipo</th><th>ejemplo</th><th>qué hace</th></tr>
        ${M.MUTAGENS.map(([k, e, w]) => `<tr><td>${k}</td><td>${e}</td><td>${w}</td></tr>`).join('')}
      </table>
      <p>La mayoría de los carcinógenos son mutágenos, así que Bruce Ames construyó una prueba rápida basada en eso. Las cepas de <i>Salmonella</i> con una mutación en un gen <i>his</i> no pueden producir histidina y no crecen sin ella. Sembradas en un medio con solo un rastro de histidina, forman una colonia únicamente si una célula revierte a <i>his</i><sup>+</sup>. Algunas cepas revierten por una sustitución de base y otras por un cambio del marco de lectura, así que la prueba muestra de qué tipo es el daño que causa una sustancia.</p>
      <p>Muchas sustancias se vuelven mutágenos solo después de que las enzimas del hígado las procesan, por lo que se añade un extracto de hígado de rata (S9). En las placas hipotéticas de la figura, el control tiene ${M.AMES.control} colonias revertantes y la sustancia de prueba ${M.AMES.test}, ${M.FOLD.toFixed(2)} veces más. Una regla común considera positivo un resultado de ${M.AMES.rule} veces el control o más, que aumenta con la dosis.</p>`,
    cam: { target: [ST.ames, 0, 0], az: 0, el: 3, dist: 25 }, lit: 'testPlate', look: {}, scene: 'ames',
    fig: "Revertantes: control y prueba",
  },
  {
    kicker: '6.4', title: "Reparación del ADN", sub: "corrección de pruebas, reparación de apareamientos erróneos, escisión",
    body: `
      <p class="lede">La polimerasa elige la base correcta la mayor parte del tiempo; varios sistemas posteriores atrapan casi todo lo que se le escapa.</p>
      <table class="data">
        <tr><th>paso</th><th>errores por base</th></tr>
        ${M.FIDELITY.map(([s, r]) => `<tr><td>${s}</td><td>aproximadamente 10<sup>${Math.log10(r)}</sup></td></tr>`).join('')}
      </table>
      <p><b>Corrección de pruebas:</b> la exonucleasa 3′→5′ de la polimerasa retira una base equivocada recién añadida. La <b>reparación de apareamientos erróneos</b> corrige los desajustes que quedan tras la replicación. En <i>E. coli</i>, MutS encuentra el desajuste y la cadena nueva se reconoce porque aún no está metilada en los sitios GATC, de modo que se conserva la base de la cadena vieja.</p>
      <p>La <b>reversión directa</b> deshace el daño en el lugar: la fotoliasa separa los dímeros de timina usando luz, y una metiltransferasa quita el grupo alquilo de la O⁶-metilguanina. La <b>reparación por escisión de bases</b> empieza con una glicosilasa que retira una base dañada, como el uracilo. La <b>reparación por escisión de nucleótidos</b>, en la figura, se encarga del daño voluminoso que distorsiona la hélice, como el <b>dímero de timina</b> que produce la luz UV. En <i>E. coli</i>, las proteínas UvrABC cortan la cadena dañada a ambos lados, a ${M.NER.cut[1] - M.NER.cut[0]} nucleótidos de distancia; una helicasa retira el fragmento, la ADN polimerasa I rellena el hueco usando la otra cadena y la ligasa lo sella. Los humanos cortan de 24 a 32 nucleótidos con otras proteínas; las personas que carecen de una de ellas tienen <b>xerodermia pigmentosa</b>, con sensibilidad extrema a la luz solar y cáncer de piel.</p>
      <p>Las rupturas en las dos cadenas se unen por <b>unión de extremos no homólogos</b>, que puede perder unas pocas bases, o por <b>recombinación homóloga</b>, que copia la cromátida hermana. Las fallas heredadas en la reparación de apareamientos erróneos causan el síndrome de Lynch; las de la recombinación (BRCA1, BRCA2), cáncer de mama y de ovario.</p>`,
    cam: { target: [ST.repair, 0.6, 0], az: 0, el: 3, dist: 26 }, lit: 'patch', look: {}, scene: 'repair',
    fig: "Reparación por escisión de nucleótidos",
  },
  {
    kicker: '6.5', title: "Reordenamientos cromosómicos", sub: "deleciones, duplicaciones, inversiones, translocaciones",
    body: `
      <p class="lede">Las mutaciones más grandes cambian la estructura de un cromosoma. La figura rotula sus segmentos de la A a la G, con el centrómero entre D y E.</p>
      <table class="data">
        <tr><th>reordenamiento</th><th>orden nuevo</th></tr>
        ${M.MODES.map(m => `<tr><td>${m.name}</td><td>${m.order.replace('|', '•').replace(/[a-z]/g, c => `<b>${c.toUpperCase()}</b>`)}</td></tr>`).join('')}
      </table>
      <p>Una <b>deleción</b> pierde un segmento; una grande suele ser dañina también en un heterocigoto, pues la dosis de una sola copia no basta para algunos genes. El síndrome de maullido de gato (cri du chat) es una deleción en el brazo corto del cromosoma 5. Una <b>duplicación</b> repite un segmento. Los genes duplicados pueden cambiar libremente, y familias de genes como las globinas surgieron así.</p>
      <p>Una <b>inversión</b> da vuelta a un segmento (en negritas en la tabla). Una <b>paracéntrica</b> queda dentro de un brazo; una <b>pericéntrica</b> incluye el centrómero y puede cambiar la longitud de los brazos. Las inversiones no pierden nada, pero en un heterocigoto un entrecruzamiento dentro del asa produce gametos con piezas faltantes o sobrantes, de modo que se pierde la descendencia recombinante y los genes de la inversión se heredan juntos.</p>
      <p>Una <b>translocación</b> mueve un segmento a otro cromosoma. En una translocación recíproca, dos cromosomas intercambian extremos. El cromosoma Filadelfia, un intercambio entre el 9 y el 22, fusiona <i>BCR</i> con <i>ABL</i> y causa leucemia mieloide crónica. Una translocación robertsoniana fusiona dos cromosomas acrocéntricos por sus centrómeros; es la causa de un pequeño porcentaje de los casos de síndrome de Down.</p>`,
    cam: { target: [ST.rearr, 0.3, 0], az: 0, el: 3, dist: 26 }, lit: 'moved', look: {}, scene: 'rearr',
    fig: "Cinco arreglos de un cromosoma",
  },
  {
    kicker: '6.6', title: "Aneuploidía y poliploidía", sub: "cambios en el número de cromosomas",
    body: `
      <p class="lede">El organismo de la figura tiene ${M.PLOIDY.n} tipos de cromosoma. Un diploide normal tiene dos de cada uno, 2<i>n</i> = ${M.count(0)}.</p>
      <table class="data">
        <tr><th>cariotipo</th><th>cromosomas</th><th>cuenta</th></tr>
        ${M.KARYO.map((k, i) => `<tr><td>${k.name}</td><td>${k.label}</td><td>${M.count(i)}</td></tr>`).join('')}
      </table>
      <p>La <b>aneuploidía</b> es la ganancia o pérdida de cromosomas individuales, casi siempre por <b>no disyunción</b>, cuando los homólogos o las cromátidas hermanas no se separan en la meiosis. En humanos, la mayoría es letal antes del nacimiento. El síndrome de Down es la trisomía 21 (${M.HUMAN.trisomy21} cromosomas), y su riesgo aumenta bruscamente con la edad de la madre. El síndrome de Turner es 45,X (${M.HUMAN.turner}), la única monosomía humana viable. El síndrome de Klinefelter es 47,XXY (${M.HUMAN.klinefelter}). Los cromosomas X de más o de menos se toleran mejor que los autosomas porque todos los X menos uno se inactivan.</p>
      <p>La <b>poliploidía</b> añade juegos completos. Es rara en animales pero común en plantas: un <b>autopoliploide</b> duplica sus propios juegos; un <b>alopoliploide</b> combina los juegos de dos especies. El trigo harinero es un alohexaploide de tres especies ancestrales, 2<i>n</i> = ${M.WHEAT.ploidy}<i>x</i> = ${M.WHEAT.ploidy * M.WHEAT.x}. Los triploides suelen ser estériles, porque tres juegos no se pueden repartir por igual en la meiosis: por eso el plátano común (3<i>x</i> = ${M.BANANA.ploidy * M.BANANA.x}) y las sandías sin semillas no tienen semillas.</p>`,
    cam: { target: [ST.ploidy, 0.3, 0], az: 0, el: 3, dist: 25 }, lit: 'karyotype', look: {}, scene: 'ploidy',
    fig: "Euploide, aneuploide, poliploide",
  },
];

export const PLATES = {
  mrnaMut: { text: "Los primeros nueve codones del ARNm de la β-globina. Las bases cambiadas se dibujan más gruesas.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['mutation', m.name], ["codón 6", m.seq.slice(M.AT6, M.AT6 + 3)]]; } },
  protein: { text: "Los aminoácidos que codifica el ARNm, una cuenta cada uno; en rojo donde la mutación cambió uno.", facts: s => { const m = M.MUTS[M.mutAt(s.c)]; return [['protein', m.protein.join('-')]]; } },
  cultures: { text: "Colonias resistentes de 20 cultivos separados (hipotético): casi todos ninguna, unos pocos premios mayores.", facts: () => [['mean', `${M.mean(M.CULTURES)}`], ['variance', `${Math.round(M.variance(M.CULTURES))}`], ["cultivos sin ninguna", `${M.CULTURES.filter(x => x === 0).length} of ${M.CULTURES.length}`]] },
  samples: { text: "Colonias resistentes de 20 muestras de un mismo cultivo (hipotético): solo ruido de muestreo.", facts: () => [['mean', `${M.mean(M.SAMPLES)}`], ['variance', M.variance(M.SAMPLES).toFixed(1)]] },
  control: { text: "La placa de control: Salmonella his⁻ sin ninguna sustancia añadida. Cada colonia es una revertante espontánea.", facts: () => [['colonies', `${M.AMES.control}`]] },
  testPlate: { text: "La placa con la sustancia de prueba y el extracto de hígado.", facts: () => [['colonies', `${M.AMES.test}`], ["veces el control", M.FOLD.toFixed(2)]] },
  dnaRepair: { text: "El ADN que se repara: la cadena dañada arriba, el molde intacto abajo.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  dimer: { text: "Dos timinas adyacentes unidas por la luz UV en un dímero de ciclobutano. Dobla la hélice y bloquea la replicación.", facts: () => [["producida por", "luz UV"]] },
  excised: { text: "El fragmento cortado alrededor del dímero y retirado por una helicasa.", facts: () => [['length', `${M.NER.cut[1] - M.NER.cut[0]} nucleótidos (E. coli)`]] },
  patch: { text: "ADN nuevo (rojo) hecho por la ADN polimerasa I a partir de la cadena intacta y luego sellado por la ligasa.", facts: s => [['stage', M.NER_STAGES[M.nerStage(s.c)][1]]] },
  segments: { text: "Los segmentos del cromosoma, de A a G, con el centrómero (tinta) entre D y E.", facts: s => [['arrangement', M.MODES[M.rearrAt(s.c)].name]] },
  moved: { text: "Los segmentos que cambió el reordenamiento: duplicados, invertidos o junto a un hueco.", facts: s => { const m = M.MODES[M.rearrAt(s.c)]; return [['order', m.order.replace('|', '•')], ["incluye el centrómero", M.pericentric(m.order) ? 'yes' : 'no']]; } },
  karyotype: { text: "Los cromosomas de la célula, ordenados por tipo: tres tipos y cuántas copias hay de cada uno.", facts: s => { const k = M.karyoAt(s.c); return [['karyotype', `${M.KARYO[k].name}, ${M.KARYO[k].label}`], ['chromosomes', `${M.count(k)}`]]; } },
  extra: { text: "El cromosoma extra de una trisomía: tres copias del cromosoma 2, por no disyunción.", facts: () => [["ejemplo humano", `trisomía 21, ${M.HUMAN.trisomy21} cromosomas`]] },
};
