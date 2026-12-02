// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const plan = k => M.RS_PLANS.find(p => p.key === k);
const trace = (s, key, a, b) => a + (b - a) * 0.999 * M.smooth(0.03, 0.86, M.U(s, key));

export const PAGES = [
  {
    kicker: "Capítulo 7 · IB SEHS HL", title: "Fatiga y recuperación", sub: "por qué se cansan los músculos y cómo se recuperan",
    body: `
      <p class="lede">La <b>fatiga</b> es una disminución de la capacidad de producir fuerza o potencia, provocada por el ejercicio y revertida por el descanso. Sus causas dependen de cómo fue el ejercicio: un sprint cansa al músculo de una manera distinta que un maratón.</p>
      <p>Una prueba de sprints repetidos la muestra. Un jugador hipotético hace ${M.SPR.n} sprints de ${M.SPR.work} s con ${M.SPR.rest} s de descanso entre ellos, y se mide la potencia pico en cada uno:</p>
      ${tbl(['sprint', ...M.POWER.map((_, i) => i + 1)], [["potencia máxima (W)", ...M.POWER]])}
      <p>Un <b>índice de fatiga</b> resume cuánto bajó la potencia:</p>
      <div class="eq">${tex(String.raw`\text{fatigue index} = \frac{\text{highest} - \text{lowest}}{\text{highest}} \times 100 = \frac{${M.P_PEAK} - ${M.P_LOW}}{${M.P_PEAK}} \times 100 = ${f(M.FI, 1)}\%`)}</div>
      <p>La potencia cae más rápido en los primeros sprints, porque las reservas de fosfocreatina se agotan más rápido de lo que ${M.SPR.rest} s de descanso pueden reconstruirlas, y luego se estabiliza a medida que el sistema aeróbico aporta más de la energía. Un jugador con mejor condición física, con una recuperación de PCr más rápida, tiene un índice de fatiga más bajo.</p>
      <p>Este capítulo separa <b>dónde</b> surge la fatiga (central o periférica), luego <b>qué</b> la causa (agotamiento de PCr y glucógeno, H⁺, deshidratación y calor), después cómo se <b>recupera</b> el cuerpo, y qué pasa cuando la recuperación no basta: el sobreentrenamiento.</p>`,
    cam: { target: [ST.sprints, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'power', look: {}, scene: 'sprints',
    fig: "Sprints repetidos",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Fatiga central y periférica", sub: "en el sistema nervioso, o en el propio músculo",
    body: `
      <p class="lede">La fuerza necesita una cadena ininterrumpida desde el cerebro hasta los puentes cruzados. La fatiga puede surgir en cualquier punto de ella.</p>
      ${tbl(['link', 'type', 'role'], M.CHAIN.map(c => [c.name, c.side, c.is]))}
      <p>La <b>fatiga central</b> es una disminución del impulso que el sistema nervioso envía a los músculos: se reclutan menos unidades motoras, que disparan con menos frecuencia. El músculo todavía podría contraerse con más fuerza si se le estimulara directamente. Entre las causas:</p>
      <ul>${M.CENTRAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>Es protectora: el cerebro reduce el impulso antes de que los músculos o la temperatura del cuerpo lleguen a un estado peligroso, por eso la fatiga se siente antes del agotamiento real, y por eso la motivación, la música o el público pueden cambiar el rendimiento.</p>
      <p>La <b>fatiga periférica</b> surge en la unión neuromuscular o más allá, en la propia fibra muscular. Entre las causas:</p>
      <ul>${M.PERIPHERAL.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>En la figura, los potenciales de acción (azules) llevan el impulso por la cadena; los eslabones iluminados cambian entre los sitios centrales y los periféricos. En la mayoría de los ejercicios reales, contribuyen ambos.</p>`,
    cam: { target: [ST.chain, 4.6, 0], az: -8, el: 8, dist: 56 }, lit: 'fiber', look: {}, scene: 'chain',
    fig: "Del cerebro al músculo",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Agotamiento de la fosfocreatina", sub: "la fatiga de los esfuerzos máximos y cortos",
    body: `
      <p class="lede">En esfuerzos máximos de unos pocos segundos, el ATP se reconstruye sobre todo a partir de la fosfocreatina (PCr). La reserva es pequeña y, a medida que se agota, la potencia cae.</p>
      <p>En la figura ilustrativa, un sprint de ${M.PCR.sprint} s deja cerca de ${f(M.pcrEnd)}% de la PCr en reposo. La recuperación es aeróbica: las mitocondrias reconstruyen la PCr con ATP de la fosforilación oxidativa, así que necesita oxígeno y tiempo. Con un tiempo medio de unos ${M.PCR.half} s, la parte de la PCr usada que se ha recuperado es</p>
      <div class="eq">${tex(String.raw`\text{restored} = 100\% \times \left(1 - 0.5^{\,t/${M.PCR.half}\,\text{s}}\right)`)}</div>
      ${tbl(['rest', ...M.REST_TIMES.map(r => `${r} s`)], [["% restablecido", ...M.REST_TIMES.map(r => f(M.restored(r), 1))]])}
      <p>Por eso los intervalos de descanso en el entrenamiento de sprints son largos (2–3 minutos o más) cuando el objetivo es la calidad, y cortos cuando el objetivo es entrenar la tolerancia a la fatiga. El fosfato inorgánico (Pi), liberado al usarse la PCr, también se acumula y reduce directamente la fuerza de los puentes cruzados, así que se suma a la fatiga.</p>
      <p>Entrenar el sistema aeróbico acelera la recuperación de la PCr, lo que ayuda a los jugadores a repetir sprints. Los suplementos de creatina elevan la reserva de PCr y ayudan en esfuerzos repetidos de alta intensidad.</p>`,
    cam: { target: [ST.pcr, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'pcrline', look: {}, scene: 'pcr',
    fig: "PCr usada y reconstruida",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Agotamiento del glucógeno", sub: "la fatiga de las pruebas largas de resistencia",
    body: `
      <p class="lede">En ejercicios que duran más de unos 90 minutos a buen ritmo, el límite suele ser el combustible: el glucógeno muscular y hepático escasea.</p>
      <ul>
        <li>A medida que baja el <b>glucógeno muscular</b>, las fibras ya no pueden sostener la glucólisis con suficiente rapidez, y la oxidación de grasas no puede suministrar ATP tan rápido. El ritmo tiene que bajar: en el maratón, “chocar con el muro”.</li>
        <li>A medida que baja el <b>glucógeno hepático</b>, baja la glucosa en la sangre (hipoglucemia). El cerebro depende de la glucosa, así que esto causa fatiga <b>central</b>: mareo, poca concentración y pérdida de impulso.</li>
      </ul>
      <p>En la figura ilustrativa, un ciclista que bebe solo agua reduce el glucógeno muscular hasta el nivel del “muro” después de unos ${Math.round(M.wallAt(M.GLY.without))} minutos. Tomar ${M.CARB_H} g de carbohidrato por hora mantiene alta la glucosa en la sangre y ahorra algo de glucógeno muscular, retrasándolo hasta unos ${Math.round(M.wallAt(M.GLY.with))} minutos.</p>
      <p>El agotamiento del glucógeno también es específico de cada fibra: las fibras de contracción lenta se vacían primero a ritmo moderado; un arranque final recluta fibras de contracción rápida cuyo glucógeno sigue intacto, hasta que también se agota.</p>
      <p>La prevención sigue las estrategias de alimentación: entrenar el sistema aeróbico (se usa más grasa a un ritmo dado), cargar carbohidratos antes de los eventos largos, comer carbohidratos antes y durante, y llevar un ritmo uniforme.</p>`,
    cam: { target: [ST.glycogen, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'without', look: {}, scene: 'glycogen',
    fig: "El glucógeno en un recorrido largo en bicicleta",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "H⁺ y acidosis", sub: "la fatiga de los esfuerzos intensos que duran cerca de un minuto",
    body: `
      <p class="lede">Cuando la glucólisis anaeróbica funciona rápido, los iones de hidrógeno se acumulan en el músculo más rápido de lo que se pueden amortiguar o eliminar, y el pH baja.</p>
      <p>El pH es una escala logarítmica: [H⁺] = 10<sup>−pH</sup> mol/L. En la figura hipotética, el pH muscular baja de ${f(M.PH.rest, 1)} a ${f(M.PH.end, 1)}:</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{${f(M.PH.end, 1)}}}{[\text{H}^+]_{${f(M.PH.rest, 1)}}} = 10^{\,${f(M.PH.rest, 1)} - ${f(M.PH.end, 1)}} = 10^{${f(M.PH.rest - M.PH.end, 1)}} \approx ${f(M.H_RATIO, 1)}`)}</div>
      <p>una caída de “solo” ${f(M.PH.rest - M.PH.end, 1)} unidades es ${f(M.H_RATIO, 1)} veces más iones de hidrógeno (${Math.round(M.hplus(M.PH.rest))} a ${Math.round(M.hplus(M.PH.end))} nmol/L).</p>
      <p>Cómo se piensa que la acidosis contribuye a la fatiga:</p>
      <ul>
        <li>inhibe la <b>fosfofructocinasa (PFK)</b>, lo que frena la glucólisis;</li>
        <li>interfiere con la liberación de <b>calcio</b> y con la unión del calcio a la troponina, lo que reduce la formación de puentes cruzados;</li>
        <li>estimula los receptores del dolor, lo que se suma a la sensación de esfuerzo (un efecto central).</li>
      </ul>
      <p>Ya no se considera que el lactato mismo sea la causa: es un combustible, y la fatiga de esos esfuerzos proviene del H⁺ junto con el fosfato inorgánico. El bicarbonato de la sangre amortigua el H⁺ (y los suplementos de bicarbonato de sodio pueden ayudar en eventos de 1 a 7 minutos); el entrenamiento aumenta la capacidad amortiguadora del músculo y su capacidad de eliminar H⁺ y lactato.</p>`,
    cam: { target: [ST.acid, 4.0, 0], az: -10, el: 10, dist: 48 }, lit: 'hions', look: {}, scene: 'acid',
    fig: "Una fibra que se vuelve ácida",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Deshidratación e hipertermia", sub: "la fatiga del ejercicio en el calor",
    body: `
      <p class="lede">El músculo en ejercicio libera la mayor parte de su energía como calor. En condiciones de calor y humedad, perder ese calor se vuelve el límite, y la deshidratación lo empeora.</p>
      <ul>
        <li><b>Competencia por la sangre:</b> la sangre la necesitan tanto los músculos como la piel para perder calor. Al bajar el volumen plasmático por el sudor, baja el volumen sistólico y sube la frecuencia cardiaca (deriva cardiovascular); queda menos sangre para repartir.</li>
        <li><b>Menos enfriamiento:</b> un deportista deshidratado suda menos y envía menos sangre a la piel, así que su temperatura central sube más rápido.</li>
        <li><b>Un freno protector:</b> cuando la temperatura central y cerebral se acerca a unos ${M.HEAT.critical} °C, el cerebro reduce el impulso a los músculos: fatiga <b>central</b> que protege contra el golpe de calor.</li>
      </ul>
      <p>En la figura ilustrativa, un corredor que bebe para reponer el sudor se estabiliza cerca de ${f(M.HEAT.fluids, 1)} °C después de una hora, mientras que el mismo corredor sin líquido sube por encima de ${M.HEAT.critical} °C después de unos ${Math.round(M.critAt)} minutos.</p>
      <p>El glucógeno también se usa más rápido con calor. Prevención: aclimatarse (10–14 días de entrenamiento con calor aumentan el volumen plasmático y la tasa de sudoración y bajan la temperatura central a un ritmo dado), hidratarse antes y durante, enfriarse previamente (bebidas con hielo, chalecos de enfriamiento) y ajustar el ritmo y el horario.</p>`,
    cam: { target: [ST.heat, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'dry', look: {}, scene: 'heat',
    fig: "Temperatura central en el calor",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Recuperación: EPOC", sub: "para qué sirve el oxígeno extra después del ejercicio",
    body: `
      <p class="lede">Después del ejercicio, el consumo de oxígeno se mantiene por encima del de reposo durante minutos u horas. Este consumo excesivo de oxígeno después del ejercicio (EPOC) paga la restauración del cuerpo.</p>
      ${tbl(['component', 'when', "lo que restablece"], M.EPOC_PHASES.map(p => [p.name, p.when, p.does]))}
      <p>En la figura hipotética, el consumo baja de ${f(M.vo2At(0), 1)} L/min hacia ${M.EP.rest} L/min. En los ${M.EP.span} minutos mostrados, el componente rápido toma unos ${f(M.EP_FAST, 1)} L de oxígeno y el componente lento unos ${f(M.EP_SLOW, 1)} L: el componente lento es menor por minuto pero dura mucho más.</p>
      <ul>
        <li>El <b>componente rápido</b> termina en su mayor parte en 2–3 minutos. Por eso la PCr se restablece en gran medida en pocos minutos de descanso.</li>
        <li>El <b>componente lento</b> abarca la eliminación del lactato (la mayor parte se oxida como combustible; parte se reconstruye como glucosa en el hígado), el trabajo extra de un corazón y unos músculos respiratorios que aún trabajan con fuerza, la temperatura corporal elevada y los efectos de hormonas como la adrenalina. Después de un ejercicio largo o muy intenso puede durar horas.</li>
      </ul>
      <p>Todo lo que acelera el regreso del cuerpo al reposo, desde una vuelta a la calma activa hasta enfriarse cuando hay calor, acorta el componente lento.</p>`,
    cam: { target: [ST.epoc, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'fast', look: {}, scene: 'epoc',
    fig: "EPOC rápido y lento",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Resíntesis del glucógeno", sub: "reabastecerse lleva un día, y el momento importa",
    body: `
      <p class="lede">Después de un ejercicio de resistencia agotador, el glucógeno tarda mucho más en reconstruirse que la PCr: cerca de un día con suficiente carbohidrato, y más sin él.</p>
      ${tbl(["después del ejercicio", "velocidad (ilustrativa)", "de vuelta al máximo"], M.RS_PLANS.map(p => [p.name, `${p.rate} mmol/kg/h${p.delay ? `, después de ${p.delay} h a un ritmo menor` : ''}`, M.rsHours(p) > M.RS.span ? `más de ${M.RS.span} h` : `unas ${Math.round(M.rsHours(p))} h`]))}
      <p>Tomando la tasa ilustrativa de ${plan('early').rate} mmol/kg por hora, pasar de ${M.RS.from} a ${M.RS.full} mmol/kg toma</p>
      <div class="eq">${tex(String.raw`\frac{${M.RS.full} - ${M.RS.from}\ \text{mmol/kg}}{${plan('early').rate}\ \text{mmol/kg/h}} = ${f((M.RS.full - M.RS.from) / plan('early').rate)}\ \text{h}`)}</div>
      <ul>
        <li><b>El momento:</b> las primeras horas después del ejercicio son las más rápidas, porque el músculo es más sensible a la insulina y la glucógeno sintasa está más activa. Comer carbohidrato (${f(M.RECOVER.g[0], 1)}–${f(M.RECOVER.g[1], 1)} g/kg por hora durante las primeras ${M.RECOVER.h} h) de inmediato importa más cuando la siguiente sesión es en menos de un día.</li>
        <li><b>La cantidad:</b> una dieta baja en carbohidratos deja las reservas cortas incluso después de 2 días.</li>
        <li>Añadir proteína al refrigerio de recuperación ayuda a reparar el músculo y puede ayudar a la síntesis de glucógeno cuando la ingesta de carbohidratos es baja.</li>
      </ul>
      <p>Así, los deportistas que entrenan dos veces al día, o en torneos, se reabastecen de inmediato; con unos días entre eventos, importa más el total diario de carbohidratos que el momento.</p>`,
    cam: { target: [ST.resynth, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'early', look: {}, scene: 'resynth',
    fig: "Reponer el glucógeno",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Recuperación activa y pasiva; sueño", sub: "seguir moviéndose suavemente y luego dormir lo suficiente",
    body: `
      <p class="lede">Cómo pasa un deportista las horas posteriores al ejercicio intenso cambia qué tan rápido se recupera.</p>
      <p>La <b>recuperación activa</b> (trote suave, natación o ciclismo a baja intensidad) mantiene la sangre fluyendo por los músculos. Las fibras musculares que trabajan, el corazón y el hígado captan lactato y lo usan, así que el lactato en sangre baja más rápido que en reposo total (<b>recuperación pasiva</b>). En la figura ilustrativa, empezando en ${M.LR.start} mmol/L:</p>
      ${tbl(['', `después de ${M.LR.at} min`], [["recuperación activa", `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`], ["recuperación pasiva", `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]])}
      <p>La recuperación activa es más útil entre eliminatorias, rondas o partidos del mismo día. El descanso pasivo sigue siendo necesario para reconstruir la PCr entre sprints, donde cualquier trabajo adicional la retrasaría.</p>
      <p>El <b>sueño</b> es la herramienta de recuperación más importante. La hormona del crecimiento se libera sobre todo en el sueño profundo y favorece la reparación de los tejidos; el sueño restaura el sistema nervioso y la función inmunitaria. Los adultos necesitan de ${M.SLEEP.adult[0]} a ${M.SLEEP.adult[1]} horas por noche y los adolescentes de ${M.SLEEP.teen[0]} a ${M.SLEEP.teen[1]}. Dormir muy poco empeora el tiempo de reacción, la resistencia, el estado de ánimo y la toma de decisiones, y se asocia con más lesiones y enfermedades. Ayudan las siestas, los horarios constantes para acostarse y limitar las pantallas y la cafeína al final del día.</p>
      <p>La nutrición y la rehidratación (páginas anteriores) completan el cuadro de la recuperación.</p>`,
    cam: { target: [ST.lactate, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'active', look: {}, scene: 'lactate',
    fig: "Recuperación activa frente a pasiva",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Inmersión en agua fría y otras estrategias", sub: "lo que la evidencia muestra y lo que no muestra",
    body: `
      <p class="lede">Los baños de hielo son comunes después de los partidos. La evidencia a su favor es real pero limitada, y depende del objetivo.</p>
      <p>Un protocolo común es la inmersión hasta la cintura o el pecho en agua a ${M.CWI.range[0]}–${M.CWI.range[1]} °C durante ${M.CWI.dur[0]}–${M.CWI.dur[1]} minutos (en la figura: ${M.CWI.temp} °C durante ${M.CWI.min} minutos). Mecanismos propuestos: el enfriamiento reduce la temperatura del tejido y hace más lenta la conducción nerviosa (menos dolor); los vasos sanguíneos de las piernas se contraen, lo que puede limitar la hinchazón; y la presión del agua empuja el líquido de las piernas de regreso hacia el corazón.</p>
      <ul>
        <li><b>Lo que suelen mostrar los estudios:</b> la inmersión en agua fría puede reducir el dolor muscular y la fatiga percibida en el día o los dos días siguientes, y puede ayudar al rendimiento cuando los eventos están muy próximos.</li>
        <li><b>Lo que no muestran con claridad:</b> efectos grandes o consistentes sobre qué tan rápido se recupera realmente la función muscular; muchos estudios son pequeños, y los deportistas saben si se sumergieron, así que es difícil descartar los efectos placebo.</li>
        <li><b>Un posible costo:</b> se ha encontrado que la inmersión regular en agua fría justo después del entrenamiento de fuerza reduce las ganancias a largo plazo de tamaño y fuerza musculares, probablemente al atenuar la inflamación y las señales que impulsan la adaptación.</li>
      </ul>
      <p>Por eso sirve más para torneos y calendarios apretados que para bloques de entrenamiento cuyo objetivo es la adaptación. Las <b>prendas de compresión</b> y el <b>masaje</b> muestran efectos pequeños sobre el dolor muscular y la recuperación percibida. Ninguno de estos reemplaza el sueño, la comida y el descanso planeado.</p>`,
    cam: { target: [ST.cold, 4.4, 0], az: -14, el: 14, dist: 40 }, lit: 'water', look: {}, scene: 'cold',
    fig: "Un baño de hielo",
  },
  {
    kicker: "A.3.3 · IB SEHS HL", title: "Sobreentrenamiento", sub: "cuando la recuperación no alcanza",
    body: `
      <p class="lede">El entrenamiento intenso busca causar fatiga a corto plazo. El problema empieza cuando la carga sigue superando la capacidad de recuperación.</p>
      ${tbl(['state', "el rendimiento se recupera en"], M.OVER.map(o => [o.name, o.back]))}
      <ul>
        <li>El <b>sobrealcance funcional</b> es un periodo corto y planeado de sobrecarga: el rendimiento baja y luego supercompensa tras unos días de entrenamiento más suave. Es parte de una buena periodización.</li>
        <li>El <b>sobrealcance no funcional</b> dura más: semanas o meses para recuperarse, sin ganancia al final.</li>
        <li>El <b>síndrome de sobreentrenamiento</b> es una disminución a largo plazo del rendimiento a pesar del descanso, que dura meses o más.</li>
      </ul>
      <p>Los signos incluyen rendimiento que baja a pesar del entrenamiento, fatiga persistente y piernas pesadas, alteraciones del ánimo (irritabilidad, poca motivación, depresión), mal sueño, infecciones frecuentes, pérdida de apetito y de peso, y cambios en la frecuencia cardiaca en reposo o en la variabilidad de la frecuencia cardiaca. Ninguna prueba por sí sola lo confirma; deben descartarse otras causas (enfermedad, poca disponibilidad de energía, anemia).</p>
      <p>Prevención: periodizar el entrenamiento con semanas de recuperación, aumentar la carga gradualmente, comer lo suficiente, dormir lo suficiente y <b>monitorear</b>: la carga de entrenamiento y la percepción del esfuerzo (RPE), cuestionarios de estado de ánimo, el sueño y la frecuencia cardiaca en reposo. El tratamiento es el descanso, a veces durante meses, y por eso prevenirlo importa tanto.</p>`,
    cam: { target: [ST.over, 3.6, 0], az: -6, el: 6, dist: 44 }, lit: 'ots', look: {}, scene: 'over',
    fig: "Tres resultados de un bloque duro",
  },
];

const link = k => { const c = M.CHAIN.find(x => x.key === k); return { text: `${c.name} (${c.side}): ${c.is}.`, facts: () => [["la fatiga aquí es", c.side]] }; };
const rs = k => { const p = plan(k); return { text: `${p.name} (ilustrativo).`, facts: s => { const t = trace(s, 'resynth', 0, M.RS.span); return [['hours', f(t, 1)], ['glycogen', `${Math.round(M.rsAt(p, t))} mmol/kg`]]; } }; };
const ov = k => { const o = M.OVER.find(x => x.key === k); return { text: `${o.name}: rendimiento recuperado en ${o.back} (ilustrativo).`, facts: () => [['lowest', `${f(Math.min(...Array.from({ length: 121 }, (_, i) => o.f(i / 10))), 2)} × inicial`]] }; };
export const PLATES = {
  power: { text: "Potencia pico en cada sprint (hipotética).", facts: () => [['highest', `${M.P_PEAK} W`], ['lowest', `${M.P_LOW} W`]] },
  index: { text: "El índice de fatiga: cuánto cayó la potencia, como % de la más alta.", facts: () => [["índice de fatiga", `${f(M.FI, 1)}%`]] },
  brain: link('brain'), cord: link('cord'), neuron: link('neuron'), nmj: link('nmj'), fiber: link('fiber'),
  signals: { text: "Potenciales de acción que llevan el impulso. Con fatiga central llegan con menos frecuencia.", facts: () => [["causas centrales", M.CENTRAL.length], ["causas periféricas", M.PERIPHERAL.length]] },
  sprint: { text: `Un sprint máximo de ${M.PCR.sprint} s.`, facts: () => [["PCr restante", `${f(M.pcrEnd)}%`]] },
  pcrline: { text: "Fosfocreatina muscular: se usa en el sprint y se reconstruye de forma aeróbica en la recuperación (ilustrativo).", facts: s => { const t = trace(s, 'pcr', 0, M.PCR.span); return [['time', `${Math.round(t)} s`], ['PCr', `${f(M.pcrAt(t))}%`]]; } },
  resttimes: { text: "Qué parte de la PCr usada se ha recuperado después de cada descanso.", facts: () => M.REST_TIMES.map(r => [`${r} s`, `${f(M.restored(r), 1)}%`]) },
  without: { text: "Glucógeno muscular en un recorrido con solo agua (ilustrativo).", facts: () => [["en el muro tras", `unos ${Math.round(M.wallAt(M.GLY.without))} min`]] },
  with: { text: `Glucógeno muscular con ${M.CARB_H} g de carbohidrato por hora (ilustrativo).`, facts: () => [["en el muro tras", `unos ${Math.round(M.wallAt(M.GLY.with))} min`]] },
  wall: { text: "El nivel en el que el ritmo tiene que bajar.", facts: () => [['level', `${M.GLY.wall} mmol/kg`]] },
  cell: { text: "El sarcoplasma de una fibra muscular, donde ocurre la glucólisis.", facts: () => [['buffers', "proteínas, fosfato, bicarbonato (en la sangre)"]] },
  hions: { text: "Iones de hidrógeno: dibujados en proporción a su concentración.", facts: s => { const ph = M.phAt(M.U(s, 'acid')); return [['pH', f(ph, 2)], ['[H⁺]', `${Math.round(M.hplus(ph))} nmol/L`]]; } },
  gauge: { text: "pH muscular: una escala logarítmica, así que pequeñas caídas son grandes aumentos de H⁺.", facts: () => [['rest', f(M.PH.rest, 1)], ["final de un minuto intenso", f(M.PH.end, 1)], ["razón de H⁺", `${f(M.H_RATIO, 1)}×`]] },
  dry: { text: "Temperatura central sin líquido (ilustrativo).", facts: () => [["tras 60 min", `${f(M.coreAt(60, M.HEAT.dry), 1)} °C`], [`pasa de ${M.HEAT.critical} °C a los`, `unos ${Math.round(M.critAt)} min`]] },
  fluids: { text: "Temperatura central bebiendo para reponer el sudor (ilustrativo).", facts: () => [["tras 60 min", `${f(M.coreAt(60, M.HEAT.fluids), 1)} °C`]] },
  critical: { text: "Cerca de esta temperatura central el cerebro reduce el impulso a los músculos.", facts: () => [['about', `${M.HEAT.critical} °C`]] },
  fast: { text: `${M.EPOC_PHASES[0].name}: ${M.EPOC_PHASES[0].does}.`, facts: () => [["oxígeno (figura)", `${f(M.EP_FAST, 2)} L`], ['lasts', M.EPOC_PHASES[0].when]] },
  slow: { text: `${M.EPOC_PHASES[1].name}: ${M.EPOC_PHASES[1].does}.`, facts: () => [["oxígeno (figura)", `${f(M.EP_SLOW, 2)} L`], ['lasts', M.EPOC_PHASES[1].when]] },
  recvo2: { text: "Consumo de oxígeno en la recuperación (hipotético).", facts: () => [["al final del ejercicio", `${f(M.vo2At(0), 1)} L/min`], ['resting', `${M.EP.rest} L/min`]] },
  early: rs('early'), late: rs('late'), low: rs('low'),
  full: { text: "Reservas completas de glucógeno muscular (ilustrativo).", facts: () => [['level', `${M.RS.full} mmol/kg`]] },
  active: { text: "Recuperación activa: el lactato en sangre baja más rápido (ilustrativo).", facts: () => [[`después de ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  passive: { text: "Recuperación pasiva: reposo total (ilustrativo).", facts: () => [[`después de ${M.LR.at} min`, `${f(M.lacAt(M.LR.at, M.LR.tauPassive), 1)} mmol/L`]] },
  mark20: { text: `${M.LR.at} minutos de recuperación.`, facts: () => [['difference', `${f(M.lacAt(M.LR.at, M.LR.tauPassive) - M.lacAt(M.LR.at, M.LR.tauActive), 1)} mmol/L`]] },
  tub: { text: "Un baño de hielo.", facts: () => [['water', `${M.CWI.range[0]}–${M.CWI.range[1]} °C`], ['time', `${M.CWI.dur[0]}–${M.CWI.dur[1]} min`]] },
  water: { text: "Agua fría: puede reducir el dolor muscular durante uno o dos días; el uso regular después del entrenamiento de fuerza puede atenuar las ganancias.", facts: () => [['here', `${M.CWI.temp} °C`]] },
  athlete: { text: "Sumergido hasta la cintura.", facts: () => [['time', `${M.CWI.min} min`]] },
  ripples: { text: "Ondas en la superficie.", facts: () => [['moves', "mientras el atleta se acomoda"]] },
  thermo: { text: "La temperatura del agua.", facts: () => [['reading', `${M.CWI.temp} °C`]] },
  for: ov('for'), nfor: ov('nfor'), ots: ov('ots'),
};
