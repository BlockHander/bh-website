// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const mac = k => M.MACROS.find(m => m.key === k);
const share = k => Math.round(100 * M.mealKcal(k) / M.MEAL_KCAL);
const sys = k => M.SYSTEMS.find(x => x.key === k);
const range = a => `${a[0]}–${a[1]}`;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Nutrición y sistemas energéticos", sub: "el agua, el combustible y cómo el músculo produce su ATP",
    body: `
      <p class="lede">Un atleta funciona con agua y comida. El agua transporta, enfría y amortigua; la comida aporta el combustible que tres sistemas de energía convierten en ATP, la única energía que un músculo puede usar.</p>
      <p>El agua es cerca del ${100 * M.TBW_FRAC}% de la masa corporal de un adulto: ${f(M.TBW)} L en un adulto de ${M.BM} kg. La proporción es menor en las personas con más grasa corporal (el tejido adiposo contiene poca agua) y mayor en los bebés. Se encuentra en dos compartimentos principales, separados por membranas celulares:</p>
      ${tbl(['compartment', 'volume', 'where'], M.COMPART.slice(0, 3).map(c => [c.name, `${f(c.L, 1)} L`, c.is]))}
      <p>El <b>líquido intracelular</b> es rico en potasio; el <b>líquido extracelular</b> (líquido intersticial y plasma) es rico en sodio y cloruro. El agua se mueve libremente entre ellos por ósmosis, hacia el lado que tiene más partículas disueltas, así que el cuerpo controla adónde va el agua controlando sus <b>electrolitos</b>.</p>
      <p>El agua en el cuerpo es un <b>medio de transporte</b> (el plasma lleva glucosa, oxígeno, hormonas y calor), un <b>refrigerante</b> (el sudor que se evapora de la piel se lleva el calor), un <b>lubricante</b> (el líquido sinovial de las articulaciones), un <b>reactivo</b> (reacciones de hidrólisis) y un <b>amortiguador</b> (alrededor del cerebro y la médula espinal).</p>
      <p>Este capítulo sigue primero el agua (balance, sudor, deshidratación), luego la comida (macronutrientes, micronutrientes, alimentación para el rendimiento) y después los sistemas de energía que convierten el combustible en ATP.</p>`,
    cam: { target: [ST.body, 4.6, 0], az: -8, el: 10, dist: 50 }, lit: 'icf', look: {}, scene: 'body',
    fig: "Dónde está el agua del cuerpo",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Balance hídrico", sub: "el agua que entra es igual a la que sale, y la sed y los riñones lo mantienen así",
    body: `
      <p class="lede">A lo largo de un día, el cuerpo toma casi tanta agua como pierde. En reposo, para un adulto típico, ambos lados llegan a unos ${M.IN_TOT} mL.</p>
      ${tbl(["agua que entra", 'mL', '%', "agua que sale", 'mL', '%'], M.OUT.map((o, i) => { const x = M.IN[i]; return [x ? x.name : '', x ? x.mL : '', x ? M.pct(x.mL, M.IN_TOT) : '', o.name, o.mL, M.pct(o.mL, M.OUT_TOT)]; }))}
      <p>El <b>agua metabólica</b> se produce en la respiración aeróbica, cuando el oxígeno recibe el hidrógeno al final de la cadena de transporte de electrones. Las <b>pérdidas insensibles</b> son el agua que se evapora de la piel y sale con la respiración sin que lo notemos.</p>
      <p>Los <b>riñones</b> son el principal regulador. Cuando el plasma se concentra más (tras sudar, o sin beber), los osmorreceptores del <b>hipotálamo</b> lo detectan. Provocan la <b>sed</b>, y la hipófisis posterior libera la <b>hormona antidiurética (ADH)</b>, que hace que los conductos colectores de los riñones reabsorban más agua: menos orina, y más concentrada. Cuando baja el volumen de sangre, la <b>aldosterona</b> de la corteza suprarrenal hace que los riñones retengan más sodio, y el agua lo sigue.</p>
      <p>Los <b>electrolitos</b> (sodio, potasio, cloruro, calcio, magnesio) son iones disueltos en los líquidos corporales. Llevan las cargas de los impulsos nerviosos y de la contracción muscular y determinan adónde va el agua. El sudor arrastra sodio y cloruro, así que sudar mucho hace perder electrolitos además de agua.</p>
      <p>En el ejercicio, el lado de la salida es el que más cambia: el sudor, unos cientos de mL al día en reposo, puede superar un litro por hora.</p>`,
    cam: { target: [ST.balance, 6.2, 0], az: -6, el: 8, dist: 52 }, lit: 'output', look: {}, scene: 'balance',
    fig: "Agua que entra, agua que sale",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Medir la pérdida de sudor", sub: "una tasa de sudoración con una báscula de baño",
    body: `
      <p class="lede">La forma más sencilla de medir la pérdida de sudor es pesar al atleta antes y después del ejercicio. Casi todo el cambio de masa corporal a corto plazo es agua, y 1 kg de agua es 1 L.</p>
      <p>Un corredor hipotético, secado con una toalla y pesado con la misma ropa ligera, corre durante ${M.RUNW.hours} h:</p>
      ${tbl(['', ''], [["masa antes", `${f(M.RUNW.pre, 1)} kg`], ["masa después", `${f(M.RUNW.post, 1)} kg`], ["bebido durante la carrera", `${M.RUNW.drink} L`], ["orina eliminada", `${M.RUNW.urine} L`]])}
      <div class="eq">${tex(String.raw`\text{sweat loss} = \Delta\text{mass} + \text{fluid drunk} - \text{urine} = ${f(M.MASS_LOSS, 1)} + ${M.RUNW.drink} - ${M.RUNW.urine} = ${f(M.SWEAT_L, 2)}\ \text{L}`)}</div>
      <div class="eq">${tex(String.raw`\text{sweat rate} = \frac{${f(M.SWEAT_L, 2)}\ \text{L}}{${M.RUNW.hours}\ \text{h}} = ${f(M.SWEAT_RATE, 1)}\ \text{L/h} \qquad \text{mass lost} = \frac{${f(M.MASS_LOSS, 1)}}{${f(M.RUNW.pre, 1)}} = ${f(M.LOSS_PCT, 1)}\%`)}</div>
      <p>Hay que contar lo que bebió y la orina: el corredor sudó más de lo que muestra la báscula por sí sola. Una pérdida de ${f(M.LOSS_PCT, 1)}% de la masa corporal está justo por debajo del ${M.DEHYD_PCT}% en que el rendimiento de resistencia suele empezar a resentirse.</p>
      <p>El sudor también arrastra sodio. Con un valor típico de ${M.RUNW.naSweat} mmol/L (varía varias veces entre personas), ${f(M.SWEAT_L, 2)} L de sudor contienen ${f(M.NA_MMOL)} mmol, unos ${f(M.NA_MG / 1000, 1)} g de sodio.</p>
      <p>Para rehidratarse después del ejercicio, se aconseja a los atletas beber de ${M.REPLACE[0]} a ${M.REPLACE[1]} L por cada kg perdido, más de lo que se perdió porque la orina sigue fluyendo mientras beben: aquí, de ${f(M.REPLACE[0] * M.MASS_LOSS, 1)} a ${f(M.REPLACE[1] * M.MASS_LOSS, 1)} L, con algo de sodio para que el cuerpo lo retenga.</p>
      <p>Las tasas de sudoración van de menos de 0.5 a más de 2 L/h y aumentan con el calor, la humedad, la intensidad, el tamaño corporal y la aclimatación al calor, y por eso una medición personal vale más que una regla general.</p>`,
    cam: { target: [ST.sweat, 5.0, 0], az: -10, el: 10, dist: 42 }, lit: 'sweatdrops', look: {}, scene: 'sweat',
    fig: "Pesado antes y después",
  },
  {
    kicker: "A.2.1 · IB SEHS", title: "Deshidratación e hiponatremia", sub: "muy poca agua, y demasiada",
    body: `
      <p class="lede">El sodio del plasma normalmente está entre ${M.NA.lo} y ${M.NA.hi} mmol/L. Si se pierde agua más rápido que sodio, el plasma se concentra; si se bebe mucha más agua de la que se pierde, se diluye. En ambos casos el agua cruza las membranas celulares y las células cambian de tamaño.</p>
      <p>La <b>deshidratación</b> es un déficit de agua corporal. Perder más de aproximadamente ${M.DEHYD_PCT}% de la masa corporal perjudica el rendimiento de resistencia y la concentración. Sus efectos:</p>
      <ul>
        <li>el volumen del plasma baja, así que <b>baja el volumen sistólico</b> y sube la frecuencia cardiaca para mantener el gasto cardiaco (<b>deriva cardiovascular</b>);</li>
        <li>el flujo sanguíneo de la piel y la sudoración bajan, así que <b>la temperatura central sube</b> más rápido y crece el riesgo de enfermedad por calor;</li>
        <li>el ejercicio se siente más duro (mayor valoración del esfuerzo percibido); la orina es oscura y escasa; siguen la sed, el dolor de cabeza y el mareo.</li>
      </ul>
      <p>El plasma concentrado saca agua <i>de</i> las células: en la figura, a ${M.NA.dehyd} mmol/L, una célula se encoge hasta el ${Math.round(100 * M.cellVol(M.NA.dehyd))}% de su volumen.</p>
      <p>La <b>hiponatremia</b> es un sodio en plasma por debajo de ${M.NA.lo} mmol/L. En el deporte proviene sobre todo de <b>beber más de lo que se suda</b> durante una prueba larga, a menudo en corredores más lentos que beben en todos los puestos y terminan más pesados de lo que empezaron; el sodio perdido en el sudor se suma. El plasma diluido empuja el agua <i>hacia dentro</i> de las células: a ${M.NA.severe} mmol/L una célula se hincha hasta el ${Math.round(100 * M.cellVol(M.NA.severe))}%. En el cráneo no hay espacio para hincharse, así que los signos son dolor de cabeza, náuseas, confusión y, en casos graves, convulsiones, coma y muerte.</p>
      <p>La protección contra ambas es la misma: conocer tu tasa de sudoración, beber para reponer las pérdidas pero sin excederlas (ganar masa durante una prueba es una señal de alerta) y tomar sodio en las pruebas largas.</p>`,
    cam: { target: [ST.cell, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'cell', look: {}, scene: 'cell',
    fig: "Una célula en plasma concentrado y diluido",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Macronutrientes", sub: "carbohidratos, grasas y proteínas, y la energía de cada uno",
    body: `
      <p class="lede">Los macronutrientes se comen en gramos y aportan toda la energía del cuerpo.</p>
      ${tbl(['macronutrient', "energía por gramo", "se almacena como", "uso principal"], M.MACROS.map(m => [m.name, `${m.kcal} kcal (${m.kJ} kJ)`, m.store, m.use]))}
      <ul>
        <li>Los <b>carbohidratos</b> están formados por azúcares (C, H y O): monosacáridos (glucosa, fructosa, galactosa), disacáridos (sacarosa, lactosa, maltosa) y polisacáridos (almidón en las plantas, glucógeno en los animales y fibra, que no podemos digerir).</li>
        <li>Las <b>grasas</b> son sobre todo triglicéridos: glicerol con tres ácidos grasos. Los ácidos grasos saturados no tienen dobles enlaces C=C; los insaturados tienen uno o más.</li>
        <li>Las <b>proteínas</b> son cadenas de aminoácidos; de los 20, nueve son esenciales, es decir, deben venir de los alimentos.</li>
      </ul>
      <p>La energía de una comida es los gramos de cada uno por su energía por gramo. Una comida hipotética de pasta con ${M.MEAL.carb} g de carbohidrato, ${M.MEAL.fat} g de grasa y ${M.MEAL.protein} g de proteína:</p>
      <div class="eq">${tex(String.raw`E = ${M.MEAL.carb}\times ${mac('carb').kcal} + ${M.MEAL.fat}\times ${mac('fat').kcal} + ${M.MEAL.protein}\times ${mac('protein').kcal} = ${M.mealKcal('carb')} + ${M.mealKcal('fat')} + ${M.mealKcal('protein')} = ${M.MEAL_KCAL}\ \text{kcal}`)}</div>
      <p>Eso es ${M.MEAL_KCAL} × ${M.KJ_PER_KCAL} ≈ ${f(M.MEAL_KJ)} kJ. El carbohidrato aporta el ${share('carb')}% de la energía, la grasa el ${share('fat')}% y la proteína el ${share('protein')}%, aunque hay cuatro veces más carbohidrato que grasa en masa: la grasa contiene más del doble de energía por gramo.</p>
      <p>El agua, la fibra, las vitaminas y los minerales no aportan energía. El alcohol aporta unas 7 kcal por gramo, pero ningún nutriente.</p>`,
    cam: { target: [ST.macros, 3.4, 0], az: -8, el: 12, dist: 46 }, lit: 'fat', look: {}, scene: 'macros',
    fig: "La energía de una comida",
  },
  {
    kicker: "A.2.2 · IB SEHS HL", title: "Micronutrientes y microbioma intestinal", sub: "pequeñas cantidades que importan, y los microbios que se alimentan de la fibra",
    body: `
      <p class="lede">Los micronutrientes se necesitan en miligramos o microgramos y no aportan energía, pero sin ellos no se puede liberar energía.</p>
      <p>Las <b>vitaminas</b> son orgánicas. Las liposolubles (A, D, E, K) se almacenan en el hígado y la grasa; las hidrosolubles (el grupo B y la C) casi no se almacenan, así que se necesitan con regularidad. Los <b>minerales</b> son elementos inorgánicos: macrominerales como el calcio, el sodio, el potasio y el magnesio, y oligoelementos como el hierro, el zinc y el yodo.</p>
      ${tbl(['micronutrient', 'role', "si hay deficiencia"], M.MICRO.map(m => [m.name, m.role, m.low]))}
      <p>Los atletas se quedan cortos con más frecuencia de hierro (sobre todo las atletas de resistencia), de vitamina D (entrenamiento en interiores, invierno) y de calcio (cuando la ingesta de energía es demasiado baja). Primero va una dieta variada; los suplementos tienen sentido cuando se diagnostica una deficiencia.</p>
      <p>La <b>microbiota intestinal</b> es la comunidad de billones de microbios, sobre todo bacterias, que viven en el intestino grueso. <b>Fermentan la fibra</b> que nuestras propias enzimas no pueden digerir y producen <b>ácidos grasos de cadena corta</b> (acetato, propionato y butirato). El butirato es el principal combustible de las células que recubren el colon; los ácidos grasos de cadena corta ayudan a que la pared intestinal sea una barrera hermética e influyen en la inmunidad y la inflamación.</p>
      <p>Una dieta rica en fibra variada favorece una microbiota más diversa, y el ejercicio regular se asocia con una mayor diversidad. El ejercicio muy largo o con calor desvía sangre del intestino, lo que puede hacer que su revestimiento sea más permeable y causar molestias estomacales en pruebas de resistencia. La evidencia sobre los suplementos probióticos en atletas todavía es mixta.</p>`,
    cam: { target: [ST.gut, 4.0, 0], az: -10, el: 14, dist: 46 }, lit: 'microbes', look: {}, scene: 'gut',
    fig: "Microbios que se alimentan de fibra",
  },
  {
    kicker: "A.2.2 · IB SEHS", title: "Alimentarse para la salud y el rendimiento", sub: "carga de carbohidratos, momento de la ingesta y proteínas",
    body: `
      <p class="lede">Para la salud, una dieta equilibrada obtiene la mayor parte de su energía de los carbohidratos (sobre todo cereales integrales, frutas y verduras), limita la grasa saturada, el azúcar añadida y la sal, e incluye mucha fibra. Los atletas necesitan los mismos alimentos, en cantidades acordes con su entrenamiento.</p>
      ${tbl(["carga de entrenamiento", "carbohidratos por día"], M.CARB_DAY.map(c => [c.load, `${range(c.g)} g/kg`]))}
      <p>Las reservas de glucógeno son pequeñas: unos cientos de gramos en el músculo y unos 100 g en el hígado, suficientes para unos 90 minutos de ejercicio de resistencia intenso. La <b>carga de carbohidratos</b> las eleva antes de pruebas de más de ${M.LOADING.event} minutos: se reduce el entrenamiento y se comen ${range(M.LOADING.g)} g de carbohidrato por kg de masa corporal al día durante ${range(M.LOADING.hours)} horas. La figura muestra el resultado ilustrativo, con el glucógeno muscular que sube a cerca de ${M.PEAK_X} veces lo normal.</p>
      <p>Para un corredor de ${M.ATH} kg, ${M.LOADING.g[0]} g/kg es ${M.ATH} × ${M.LOADING.g[0]} = ${M.LOAD_G} g al día, ${M.LOAD_G} × 4 = ${M.LOAD_KCAL} kcal solo de carbohidratos. Cada gramo de glucógeno se almacena con unos 3 g de agua, así que los atletas que hacen la carga ganan algo de masa.</p>
      <ul>
        <li><b>Antes:</b> una comida de carbohidratos de ${range(M.PRE.g)} g/kg, ${range(M.PRE.h)} h antes de la prueba, baja en grasa y fibra para que salga rápido del estómago.</li>
        <li><b>Durante:</b> ${range(M.DURING.g)} g de carbohidrato por hora en pruebas de 1 a ${M.DURING.longH} h; hasta ${M.DURING.long} g/h más allá de eso, con mezclas de azúcares (la glucosa y la fructosa usan transportadores intestinales distintos).</li>
        <li><b>Después:</b> de ${M.RECOVER.g[0]} a ${M.RECOVER.g[1]} g/kg de carbohidrato por hora durante las primeras ${M.RECOVER.h} h cuando la siguiente sesión está cerca, pues el glucógeno se reconstruye más rápido justo después del ejercicio.</li>
        <li><b>Proteína:</b> de ${M.PROTEIN.day[0]} a ${M.PROTEIN.day[1]} g/kg al día, repartida, con unos ${M.PROTEIN.dose} g/kg (${f(M.PROT_DOSE)} g para este corredor) poco después del entrenamiento y cada pocas horas, para reparar y construir músculo.</li>
      </ul>`,
    cam: { target: [ST.glycogen, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'loaded', look: {}, scene: 'glycogen',
    fig: "Carga de carbohidratos",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "El ATP y el sistema ATP–CP", sub: "la moneda de energía, y la forma más rápida de reconstruirla",
    body: `
      <p class="lede">Cada contracción muscular se paga con ATP. Al separarse su fosfato terminal se libera energía que las cabezas de miosina usan para el golpe de fuerza.</p>
      <div class="eq">${tex(String.raw`\text{ATP} + \text{H}_2\text{O} \xrightarrow{\text{ATPase}} \text{ADP} + \text{P}_i + \text{energy}`)}</div>
      <p>El <b>ATP</b> (trifosfato de adenosina) es adenina y ribosa con una cadena de tres fosfatos. Un músculo solo tiene suficiente para unos ${M.ATP_STORE_S} segundos de trabajo máximo, así que el ATP debe reconstruirse a partir del ADP tan rápido como se usa. Tres sistemas de energía lo hacen; se diferencian en la rapidez y en cuánto duran.</p>
      <p>El más rápido es el <b>sistema ATP–PC</b> (el sistema de la fosfocreatina). La <b>fosfocreatina (PCr)</b>, almacenada en el sarcoplasma, cede su fosfato directamente al ADP, catalizada por la creatina cinasa:</p>
      <div class="eq">${tex(String.raw`\text{PCr} + \text{ADP} \xrightarrow{\text{creatine kinase}} \text{ATP} + \text{Cr}`)}</div>
      <ul>
        <li>Es <b>anaeróbico</b> y tiene un solo paso, así que suministra ATP al ritmo más alto.</li>
        <li>Las reservas de PCr son pequeñas: duran unos ${M.PCR_S[0]}–${M.PCR_S[1]} s de esfuerzo máximo (una carrera de 100 m, un salto, un lanzamiento).</li>
        <li>No deja subproductos que causen fatiga. La PCr se reconstruye de forma aeróbica en la recuperación: cerca de la mitad en ${M.PCR_HALF} s y casi toda en unos ${M.PCR_FULL} minutos.</li>
      </ul>
      <p>Ese tiempo de recuperación es la razón por la que los sprints repetidos con descansos cortos se vuelven más lentos, y por la que los suplementos de creatina, que elevan las reservas musculares de PCr, ayudan más en esfuerzos cortos e intensos repetidos.</p>`,
    cam: { target: [ST.atp + 1, 5.0, 0], az: -6, el: 8, dist: 44 }, lit: 'pcr', look: {}, scene: 'atp',
    fig: "ATP que se divide y se reconstruye",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Glucólisis anaerobia", sub: "de glucosa a lactato, rápido pero breve",
    body: `
      <p class="lede">El segundo sistema descompone la glucosa sin necesitar oxígeno. Es rápido, pero rinde poco ATP por glucosa y sus subproductos se acumulan.</p>
      <p>La <b>glucólisis</b> es una cadena de diez pasos controlados por enzimas en el sarcoplasma. Su combustible es la glucosa de la sangre o el glucógeno almacenado en el músculo, y su enzima reguladora clave es la fosfofructocinasa (PFK).</p>
      <ol>${M.GLY_STEPS.map(x => `<li>${x.say}.</li>`).join('')}</ol>
      <p>El rendimiento neto es de <b>${M.GLY.net} ATP por glucosa</b> (${M.GLY.fromGlycogen} por unidad de glucosa tomada del glucógeno, que se salta el primer paso que gasta ATP).</p>
      <p>Cuando el suministro de oxígeno y las mitocondrias no pueden seguir el ritmo de la glucólisis, el piruvato se convierte en <b>lactato</b>. Eso libera NAD⁺ para que la glucólisis pueda continuar. El sistema domina en los esfuerzos de alta intensidad desde unos 10 segundos hasta unos 2 minutos (una carrera de 400 m, un nado de 100 m).</p>
      <p>Su límite es la acidez. Los iones de hidrógeno se acumulan con el lactato y bajan el pH en el músculo, lo que inhibe enzimas como la PFK e interfiere con la contracción: una causa de fatiga en los esfuerzos intensos. El lactato en sí no es un desecho: se lleva al hígado y se reconstruye en glucosa, o lo usan como combustible el corazón y las fibras de contracción lenta.</p>`,
    cam: { target: [ST.glyco + 1.5, 4.6, 0], az: -6, el: 8, dist: 48 }, lit: 'lactate', look: {}, scene: 'glyco',
    fig: "De glucosa a lactato",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "El sistema aeróbico", sub: "descomposición completa en las mitocondrias",
    body: `
      <p class="lede">Con oxígeno, el combustible se descompone por completo hasta dióxido de carbono y agua, y libera mucho más ATP, pero más despacio.</p>
      ${tbl(['stage', 'where', "qué ocurre"], M.AERO_STAGES.map(x => [x.name, x.where, x.does]))}
      <ul>
        <li><b>Carbohidrato:</b> el piruvato de la glucólisis entra en las mitocondrias. Una glucosa rinde en total cerca de ${M.AERO.glucose} ATP.</li>
        <li><b>Grasa:</b> los ácidos grasos de los triglicéridos se cortan por beta-oxidación en acetil-CoA. Un palmitato (16 carbonos) rinde cerca de ${M.AERO.palmitate} ATP, pero necesita más oxígeno por ATP que la glucosa. Por eso la grasa es el combustible principal en reposo y en el ejercicio suave, y el carbohidrato toma el relevo al subir la intensidad.</li>
        <li><b>Proteína:</b> por lo general unos pocos puntos porcentuales de la energía, más al final del ejercicio muy largo, cuando el glucógeno escasea.</li>
      </ul>
      <p>El oxígeno es el aceptor final de electrones al final de la cadena de transporte de electrones, y forma agua. Sin él, la cadena se detiene, y también el ciclo de Krebs.</p>
      <p>El sistema aeróbico tarda en alcanzar su ritmo máximo, porque primero tiene que subir el suministro de oxígeno, y no puede suministrar ATP tan rápido como los sistemas anaeróbicos. Pero su capacidad es prácticamente ilimitada (dura mientras haya combustible) y sus subproductos, dióxido de carbono y agua, se eliminan con facilidad. Suministra casi toda la energía del ejercicio que dura más de unos pocos minutos y de la recuperación.</p>`,
    cam: { target: [ST.aerobic, 4.8, 0], az: -8, el: 12, dist: 50 }, lit: 'atpout', look: {}, scene: 'aerobic',
    fig: "Una mitocondria en acción",
  },
  {
    kicker: "A.2.3 · IB SEHS", title: "Sistemas de energía que trabajan juntos", sub: "qué sistema domina depende de la intensidad y la duración",
    body: `
      <p class="lede">Los tres sistemas funcionan todo el tiempo. Lo que cambia con la intensidad y la duración del esfuerzo es la parte que aporta cada uno.</p>
      ${tbl(['system', 'fuel', "velocidad de producción de ATP", "dura (a máxima intensidad)", 'by-products', 'example'], M.SYSTEMS.map(x => [x.name, x.fuel, x.rate, x.lasts, x.by, x.ex]))}
      <p>La figura muestra proporciones aproximadas en esfuerzos máximos de distinta duración, a partir de estudios revisados por Gastin (2001). Incluso un sprint de ${M.GASTIN[0][0]} s obtiene cerca del ${M.GASTIN[0][1]}% de su energía de forma aeróbica. Los dos lados son iguales a los ${Math.round(M.CROSS)} s aproximadamente, y a los ${M.GASTIN[M.GASTIN.length - 1][0]} s cerca del ${M.GASTIN[M.GASTIN.length - 1][1]}% es aeróbico.</p>
      <p>Para leer un valor entre los puntos medidos, se interpola. Para un esfuerzo máximo de ${M.WORKED_T} s, entre ${M.GASTIN[4][0]} s (${M.GASTIN[4][1]}%) y ${M.GASTIN[5][0]} s (${M.GASTIN[5][1]}%):</p>
      <div class="eq">${tex(String.raw`${M.GASTIN[4][1]} + (${M.GASTIN[5][1]} - ${M.GASTIN[4][1]}) \times \frac{${M.WORKED_T} - ${M.GASTIN[4][0]}}{${M.GASTIN[5][0]} - ${M.GASTIN[4][0]}} \approx ${Math.round(M.aerobicPct(M.WORKED_T))}\%\ \text{aerobic}`)}</div>
      <p>así que cerca del ${100 - Math.round(M.aerobicPct(M.WORKED_T))}% viene del sistema ATP–PC y la glucólisis anaeróbica juntos.</p>
      <p>Los deportes intermitentes los mezclan en cuestión de segundos. En el futbol o el basquetbol, cada sprint recurre al sistema ATP–PC y a la glucólisis, mientras que el sistema aeróbico reconstruye la PCr y elimina el lactato en los tramos más suaves, y por eso una buena condición aeróbica ayuda a los jugadores a repetir sus sprints.</p>`,
    cam: { target: [ST.share, 4.4, 0], az: -6, el: 6, dist: 46 }, lit: 'anaer', look: {}, scene: 'share',
    fig: "Porciones aeróbica y anaeróbica",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "El punto de inflexión del lactato", sub: "donde el lactato en sangre empieza a subir",
    body: `
      <p class="lede">El lactato se produce y se elimina todo el tiempo. A baja intensidad la eliminación sigue el ritmo y el lactato en sangre se mantiene cerca de su nivel de reposo; por encima de cierta intensidad la producción supera a la eliminación y el lactato sube de forma pronunciada.</p>
      <p>Esa intensidad es el <b>punto de inflexión del lactato (LIP)</b>, también llamado umbral de lactato. Se encuentra con una prueba escalonada: la velocidad sube en cada etapa y se toma una gota de sangre al final de cada una. Un corredor hipotético:</p>
      ${tbl(["velocidad (km/h)", ...M.STAGES], [["lactato (mmol/L)", ...M.LAC.map(l => f(l, 1))]])}
      <p>Una regla común sitúa el LIP en la primera etapa en que el lactato está ${M.LIP_RISE} mmol/L o más por encima de la línea base: aquí la línea base es ${f(M.LAC[0], 1)} mmol/L y la primera etapa igual o mayor que ${f(M.LAC[0] + M.LIP_RISE, 1)} es <b>${M.LIP_V} km/h</b> (${f(M.LAC[M.LIP_I], 1)} mmol/L). Un segundo marcador, el <b>inicio de la acumulación de lactato en sangre (OBLA)</b>, es la intensidad a la que el lactato llega a un valor fijo de ${M.OBLA} mmol/L: unos ${f(M.OBLA_V, 1)} km/h para este corredor.</p>
      <p>Por qué sube: a mayor intensidad se reclutan más fibras glucolíticas rápidas, la adrenalina acelera la glucólisis y el lactato se produce más rápido de lo que el hígado, el corazón y las fibras de contracción lenta pueden captarlo.</p>
      <p>En personas sin entrenamiento el LIP suele estar en un 50–60% del VO₂max; en atletas de resistencia entrenados puede ser del 70–80% o más. El entrenamiento de resistencia desplaza la curva a la derecha (más mitocondrias y capilares, mejor eliminación del lactato), así que los atletas pueden mantener un ritmo más rápido antes de que se acumulen el lactato y el H⁺. Los entrenadores usan el LIP para fijar el ritmo de carrera y las zonas de entrenamiento.</p>`,
    cam: { target: [ST.lactate, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'lip', look: {}, scene: 'lactate',
    fig: "Una prueba escalonada de lactato",
  },
  {
    kicker: "A.2.3 · IB SEHS HL", title: "Déficit de oxígeno y EPOC", sub: "la deuda de oxígeno y cómo se paga",
    body: `
      <p class="lede">Cuando empieza el ejercicio, el trabajo necesita más ATP de inmediato, pero el consumo de oxígeno tarda uno o dos minutos en subir para alcanzarlo. Cuando el ejercicio termina, el consumo se mantiene por encima del de reposo durante un tiempo. Ambas brechas se ven en una gráfica del consumo de oxígeno.</p>
      <p>Un corredor hipotético está en reposo a ${M.OX.rest} L/min y luego corre de forma constante del minuto ${M.OX.t0} al minuto ${M.OX.t1} a un ritmo que requiere ${M.OX.steady} L/min.</p>
      <ul>
        <li>El <b>déficit de oxígeno</b> (azul) es la diferencia entre el oxígeno requerido y el oxígeno captado al inicio, aquí unos ${f(M.DEFICIT, 1)} L. Lo cubren los sistemas anaeróbicos (ATP almacenado, PCr y glucólisis) y el oxígeno almacenado en la mioglobina.</li>
        <li>El <b>exceso de consumo de oxígeno después del ejercicio (EPOC)</b> (rojo) es el oxígeno captado por encima del nivel de reposo durante la recuperación, aquí unos ${f(M.EPOC, 1)} L en los ${M.OX.end - M.OX.t1} minutos mostrados. El EPOC es mayor que el déficit, porque la recuperación tiene costos adicionales propios.</li>
      </ul>
      ${tbl(['component', "oxígeno aquí", "qué paga"], [["rápido (aláctico)", `${f(M.EPOC_FAST, 1)} L, durante los primeros 2 a 3 minutos`, "resíntesis de ATP y PCr; recarga de la mioglobina con oxígeno"], ["lento (láctico)", `${f(M.EPOC_SLOW, 1)} L, de minutos a horas`, "conversión y eliminación del lactato; aumento de la temperatura corporal, la frecuencia cardiaca y la respiración; hormonas como la adrenalina; resíntesis de glucógeno"]])}
      <p>Cuanto más intenso y más largo es el ejercicio, mayor y más largo es el EPOC. Los atletas entrenados alcanzan un estado estable antes, porque su suministro de oxígeno sube más rápido, así que acumulan un déficit menor; y se recuperan más rápido.</p>`,
    cam: { target: [ST.epoc, 4.2, 0], az: -6, el: 6, dist: 46 }, lit: 'epoc', look: {}, scene: 'epoc',
    fig: "Déficit de oxígeno y EPOC",
  },
];

const comp = k => { const c = M.COMPART.find(x => x.key === k); return { text: `${c.name}: ${c.is}.`, facts: () => [['amount', `${f(c.L, 1)} ${k === 'solids' ? 'kg' : 'L'}`], ["fracción de la masa corporal", `${Math.round(100 * c.L / M.BM)}%`]] }; };
const macro = k => { const m = mac(k); return { text: `${m.name}: ${m.use}. Se almacena como ${m.store}.`, facts: () => [['energy', `${m.kcal} kcal/g (${m.kJ} kJ/g)`], ["en la comida", `${M.MEAL[k]} g → ${M.mealKcal(k)} kcal`]] }; };
export const PLATES = {
  person: { text: `Un adulto de ${M.BM} kg: cerca del ${100 * M.TBW_FRAC}% de la masa es agua, que entra al beber y comer y se pierde por la orina, el sudor y la respiración.`, facts: () => [["agua corporal", `${f(M.TBW)} L`]] },
  icf: comp('icf'), isf: comp('isf'), plasma: comp('plasma'), solids: comp('solids'),
  beam: { text: "En un día en reposo, el agua que entra y la que sale se equilibran; los riñones ajustan la orina para mantenerlo así.", facts: () => [["cada lado", `${M.IN_TOT} mL`]] },
  intake: { text: "Entrada de agua: bebidas, el agua de los alimentos y el agua metabólica producida por la respiración aeróbica.", facts: () => M.IN.map(x => [x.name, `${x.mL} mL`]) },
  output: { text: "Salida de agua: orina, pérdidas insensibles por la piel y los pulmones, sudor y heces. En el ejercicio, el sudor es lo que más crece.", facts: () => M.OUT.map(x => [x.name, `${x.mL} mL`]) },
  scale: { text: "Pesarse antes y después del ejercicio: el cambio es casi todo agua, 1 kg por cada litro.", facts: () => [['before', `${f(M.RUNW.pre, 1)} kg`], ['after', `${f(M.RUNW.post, 1)} kg`]] },
  athlete: { text: `Un corredor hipotético, ${M.RUNW.hours} h de carrera.`, facts: () => [["masa perdida", `${f(M.MASS_LOSS, 1)} kg (${f(M.LOSS_PCT, 1)}%)`], ['urine', `${M.RUNW.urine} L`]] },
  sweatdrops: { text: "Sudor: masa perdida, más el líquido bebido, menos la orina.", facts: () => [["pérdida de sudor", `${f(M.SWEAT_L, 2)} L`], ["tasa de sudoración", `${f(M.SWEAT_RATE, 1)} L/h`], ["sodio perdido", `${f(M.NA_MMOL)} mmol`]] },
  bottle: { text: "Lo que se bebió durante la carrera hay que volver a sumarlo: reemplazó parte del sudor.", facts: () => [['drunk', `${M.RUNW.drink} L`]] },
  bath: { text: "El líquido extracelular. Su concentración de sodio decide hacia dónde cruza el agua las membranas celulares.", facts: s => [["Na⁺ plasmático ahora", `${Math.round(M.naAt(M.U(s, 'cell')))} mmol/L`], ['normal', `${M.NA.lo}–${M.NA.hi} mmol/L`]] },
  cell: { text: "Una célula se comporta como un osmómetro: su volumen cambia de forma inversa a la concentración de afuera. Dibujado con un cambio cuatro veces mayor que el real.", facts: s => [["volumen ahora", `${Math.round(100 * M.cellVol(M.naAt(M.U(s, 'cell'))))}%`]] },
  sodium: { text: "El sodio es el ion principal fuera de las células, así que fija la concentración que sigue el agua.", facts: () => [["deshidratación (figura)", `${M.NA.dehyd} mmol/L`], ["hiponatremia por debajo de", `${M.NA.lo} mmol/L`]] },
  waterflow: { text: "El agua se mueve por ósmosis hacia el lado más concentrado: fuera de las células en la deshidratación, dentro de ellas en la hiponatremia.", facts: s => { const n = M.naAt(M.U(s, 'cell')); return [['now', n > M.NA.normal + 0.5 ? "hacia afuera de la célula" : n < M.NA.normal - 0.5 ? "hacia dentro de la célula" : 'balanced']]; } },
  carb: macro('carb'), fat: macro('fat'), protein: macro('protein'),
  wall: { text: "El revestimiento del intestino grueso. Los ácidos grasos de cadena corta alimentan sus células y lo mantienen como una barrera hermética.", facts: () => [["combustible principal de las células del colon", 'butyrate']] },
  microbes: { text: "La microbiota intestinal: billones de microbios, sobre todo bacterias, la mayoría en el colon. Una dieta variada y rica en fibra favorece la diversidad.", facts: () => [["producen", "ácidos grasos de cadena corta, algunas vitaminas (K, algunas del grupo B)"]] },
  fiber: { text: "Fibra dietética: carbohidrato vegetal que llega sin digerir al colon, donde los microbios lo fermentan.", facts: () => [["se encuentra en", "cereales integrales, frijoles, fruta, verduras"]] },
  scfa: { text: "Ácidos grasos de cadena corta: acetato, propionato y butirato, producidos al fermentar la fibra.", facts: () => [['effects', "alimentan a las células del colon; barrera intestinal; inmunidad"]] },
  window: { text: `Carga de carbohidratos: ${range(M.LOADING.g)} g/kg al día durante ${range(M.LOADING.hours)} h, con el entrenamiento reducido, antes de pruebas de más de ${M.LOADING.event} min.`, facts: () => [[`atleta de ${M.ATH} kg`, `${M.LOAD_G} g al día o más`]] },
  normal: { text: "Glucógeno muscular con una dieta de entrenamiento normal, que baja un poco con cada día de entrenamiento (ilustrativo).", facts: () => [['level', "1 × lo normal"]] },
  loaded: { text: "Glucógeno muscular con carga de carbohidratos (ilustrativo).", facts: s => { const d = M.DAYS * smooth01(M.U(s, 'glycogen')); return [['day', f(d, 1)], ['diet', M.carbAt(d)], ['glycogen', `${f(M.glyAt(d), 2)} × normal`]]; } },
  atp: { text: "ATP: adenina, ribosa y tres fosfatos. El enlace con el fosfato terminal se rompe para liberar energía.", facts: () => [["el ATP almacenado dura", `unos ${M.ATP_STORE_S} s a tope`]] },
  pcr: { text: "La fosfocreatina cede su fosfato al ADP en un solo paso: la forma más rápida de reconstruir ATP.", facts: () => [['lasts', `unos ${M.PCR_S[0]}–${M.PCR_S[1]} s a tope`], ['restored', `la mitad en ${M.PCR_HALF} s; casi todo en ${M.PCR_FULL} min`]] },
  energy: { text: "La energía liberada al dividir el ATP impulsa el golpe de fuerza de la miosina, las bombas de calcio y las bombas de sodio y potasio.", facts: s => [['now', M.ATP_STEPS[M.atpStep(M.U(s, 'atp'))].say]] },
  glucose: { text: "Glucólisis: una glucosa de 6 carbonos se divide en dos piruvatos de 3 carbonos y luego, sin suficiente oxígeno, en dos lactatos.", facts: s => [['now', M.GLY_STEPS[M.glyStep(M.U(s, 'glyco'))].say]] },
  gatp: { text: `La glucólisis gasta ${M.GLY.used} ATP y produce ${M.GLY.made}.`, facts: () => [["neto por glucosa", `${M.GLY.net} ATP`], ["neto por unidad de glucógeno", `${M.GLY.fromGlycogen} ATP`]] },
  lactate: { text: "La formación de lactato regenera NAD⁺ para que la glucólisis continúe. El H⁺ que se acumula baja el pH del músculo.", facts: () => [['dominant', "de unos 10 s a 2 min de esfuerzo intenso"]] },
  mito: { text: "La mitocondria: la reacción de enlace, el ciclo de Krebs y la beta-oxidación en la matriz; la cadena de transporte de electrones en las crestas.", facts: () => [['needs', 'oxygen']] },
  fuel: { text: "Combustible del sistema aeróbico: piruvato de la glucólisis y ácidos grasos de los triglicéridos.", facts: () => [["ATP por glucosa", M.AERO.glucose], ["ATP por palmitato", `about ${M.AERO.palmitate}`]] },
  oxygen: { text: "El oxígeno recibe los electrones al final de la cadena y forma agua; el dióxido de carbono sale de la reacción de enlace y del ciclo de Krebs.", facts: () => [['by-products', "CO₂ y agua"]] },
  atpout: { text: "El sistema aeróbico produce mucho más ATP por glucosa que la glucólisis sola, pero a menor ritmo.", facts: () => [["por glucosa", `${M.AERO.glucose} frente a ${M.GLY.net} ATP`]] },
  aerob: { text: "La parte aeróbica de la energía en un esfuerzo máximo, según su duración (aproximado, Gastin 2001).", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['aerobic', `${Math.round(M.aerobicPct(t))}%`]]; } },
  anaer: { text: "La parte anaeróbica: el sistema ATP–PC y la glucólisis anaeróbica juntos.", facts: s => { const t = shareT(s); return [['effort', `${Math.round(t)} s`], ['anaerobic', `${100 - Math.round(M.aerobicPct(t))}%`]]; } },
  cursor: { text: "Arrastra por esfuerzos desde un sprint hasta cuatro minutos.", facts: () => [["mitad y mitad a", `unos ${Math.round(M.CROSS)} s`]] },
  stages: { text: "Lactato en sangre al final de cada etapa de una prueba escalonada (corredor hipotético).", facts: () => M.STAGES.map((v, i) => [`${v} km/h`, `${f(M.LAC[i], 1)} mmol/L`]).slice(0, 9) },
  lip: { text: "El punto de inflexión del lactato: la intensidad a la que el lactato en sangre empieza a subir bruscamente.", facts: () => [['here', `${M.LIP_V} km/h`], ["regla usada", `${M.LIP_RISE} mmol/L sobre la línea base`]] },
  obla: { text: `Inicio de la acumulación de lactato en sangre: la intensidad a la que el lactato llega a ${M.OBLA} mmol/L.`, facts: () => [['here', `unos ${f(M.OBLA_V, 1)} km/h`]] },
  need: { text: "El oxígeno que requiere el trabajo: un escalón hacia arriba al empezar a correr y hacia abajo al terminar.", facts: () => [['running', `${M.OX.steady} L/min`], ['rest', `${M.OX.rest} L/min`]] },
  vo2: { text: "Consumo de oxígeno: se retrasa al principio y desciende poco a poco después.", facts: s => { const t = epocT(s); return [['time', `${f(t, 1)} min`], ['uptake', `${f(M.vo2At(t), 2)} L/min`]]; } },
  deficit: { text: "Déficit de oxígeno: cubierto por el ATP–PC, la glucólisis y el oxígeno de la mioglobina.", facts: () => [['size', `${f(M.DEFICIT, 2)} L`]] },
  epoc: { text: "EPOC: oxígeno por encima del de reposo durante la recuperación. Primero el componente rápido, después el lento.", facts: () => [["total mostrado", `${f(M.EPOC, 2)} L`], ['fast', `${f(M.EPOC_FAST, 2)} L`], ['slow', `${f(M.EPOC_SLOW, 2)} L`]] },
};
function smooth01(u) { return 0.999 * M.smooth(0.03, 0.85, u); }
function shareT(s) { return 10 + (M.SPAN - 10) * Math.sin(Math.PI * M.U(s, 'share')) ** 2; }
function epocT(s) { return M.OX.end * 0.999 * M.smooth(0.02, 0.86, M.U(s, 'epoc')); }
