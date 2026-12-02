// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const grade = s => M.GRADES[M.cycle(s, 'soft', 3).k];
const SESSION_TEXT = `una sesión de ${M.SESSION.min} minutos con esfuerzo percibido ${M.SESSION.rpe} da ${M.SESSION.rpe} × ${M.SESSION.min} = ${M.SESSION_AU} unidades arbitrarias (UA)`;
const week = s => M.weekAt(M.U(s, 'acwr'));

export const PAGES = [
  {
    kicker: "Capítulo 12", title: "Lesiones", sub: "factores de riesgo intrínsecos y extrínsecos",
    body: `
      <p class="lede">La mayoría de las lesiones deportivas no son mala suerte. Ocurren cuando la carga sobre un tejido supera lo que este puede soportar, y muchas cosas, dentro del atleta y a su alrededor, modifican ambos lados de ese equilibrio.</p>
      <p>Los factores de riesgo <b>intrínsecos</b> pertenecen al atleta; los <b>extrínsecos</b> vienen de fuera. La figura ilumina cada uno por turno:</p>
      ${tbl(['factor', 'type', "por qué importa"], M.RISKS.map(r => [r.name, r.kind, r.why]))}
      <p>Los factores se combinan. Un jugador fatigado (intrínseco) en una cancha mojada (extrínseco) al final de una semana saturada de partidos (extrínseco) corre un riesgo mucho mayor que el que sugiere cualquier factor por separado. Una lesión previa es el mejor predictor individual, y por eso la rehabilitación completa importa tanto.</p>
      <p>Algunos factores se pueden cambiar (condición física, técnica, carga, equipo, superficies) y otros no (edad, sexo, lesión previa). La prevención se concentra en el primer grupo y evalúa el segundo para que los atletas en riesgo reciban atención adicional.</p>`,
    cam: { target: [ST.risk, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'previous', look: {}, scene: 'risk',
    fig: "Factores de riesgo de lesión",
  },
  {
    kicker: "B.3.1 · IB SEHS HL", title: "Lesiones agudas y por sobreuso", sub: "una carga grande, o muchas pequeñas",
    body: `
      <p class="lede">Todo tejido tiene una capacidad: la carga que puede soportar antes de fallar. Una lesión es aguda o crónica según cómo se supere esa capacidad.</p>
      <ul>
        <li>Las lesiones <b>agudas</b> ocurren de repente, por un solo evento identificable: una sola carga muy por encima de la capacidad (una entrada, una caída, una caída mal calculada). El dolor y la hinchazón son inmediatos. Los esguinces, los desgarros musculares, las fracturas, las luxaciones y las conmociones suelen ser agudos.</li>
        <li>Las lesiones <b>crónicas (por sobreuso)</b> se forman poco a poco, por cargas repetidas, cada una muy dentro de la capacidad. Si el tejido no se repara del todo entre sesiones, su capacidad baja poco a poco hasta que una carga ordinaria es demasiada. No hay un momento único de lesión; el dolor empieza leve, durante o después del ejercicio, y empeora.</li>
      </ul>
      <p>En el panel ilustrativo de la derecha, cada sesión diaria carga el tejido con ${M.REP.load} de su capacidad inicial. Cada una cuesta ${M.REP.damage} de capacidad, pero un día de recuperación restituye solo ${M.REP.repair}, una pérdida neta de ${f(M.REP.damage - M.REP.repair, 3)} al día. La capacidad baja de ${M.CAP0} a ${M.REP.load} en (${M.CAP0} − ${M.REP.load}) ÷ ${f(M.REP.damage - M.REP.repair, 3)} = ${M.N_FAIL} sesiones: el día ${M.N_FAIL} la sesión habitual causa la lesión.</p>
      ${tbl(["lesión por sobreuso", "caso típico"], M.OVERUSE.map(o => [o.name, o.ex]))}
      <p>Las lesiones por sobreuso provienen sobre todo de errores de entrenamiento: demasiado, demasiado pronto, con demasiada frecuencia, con muy poco descanso. Son comunes en los deportes de resistencia y repetitivos y en los atletas jóvenes, cuyos huesos y uniones tendinosas en crecimiento son vulnerables.</p>`,
    cam: { target: [ST.overuse - 0.4, 3.0, 0], az: -6, el: 8, dist: 60 }, lit: 'overuse', look: {}, scene: 'overuse',
    fig: "Aguda frente a sobreuso",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesiones de tejidos blandos", sub: "esguinces, distensiones y contusiones",
    body: `
      <p class="lede">Los tejidos blandos (ligamentos, músculos, tendones) son los que se lesionan con más frecuencia. Se nombran según el tejido que falla.</p>
      ${tbl(['injury', 'tissue', 'example'], M.SOFT.map(x => [x.name, x.tissue, x.ex]))}
      <p>Los esguinces y los desgarros musculares se <b>clasifican en grados</b> según cuánto del tejido se rompe. En la figura, las fibras de colágeno de un ligamento y de una unidad músculo-tendón se desgarran al subir el grado:</p>
      ${tbl(['grade', 'damage'], M.GRADES.map(g => [g.g, g.is]))}
      <p>Una <b>contusión</b> es un moretón: un golpe directo aplasta el músculo contra el hueso y una hemorragia (un hematoma) se extiende por el tejido. Una contusión profunda en el muslo a la que se dan masajes o calor demasiado pronto puede provocar que se forme hueso en el músculo (miositis osificante), una razón para dar un tratamiento suave al principio.</p>
      <p>Los desgarros musculares son más comunes en los músculos biarticulares que trabajan de forma excéntrica a gran velocidad: los isquiotibiales al correr a toda velocidad, la pantorrilla (gastrocnemio) al impulsarse. Los esguinces de ligamento son más comunes en el tobillo, cuando el pie rueda hacia adentro (inversión).</p>`,
    cam: { target: [ST.soft - 1, 2.0, 0], az: -6, el: 10, dist: 56 }, lit: 'sprain', look: {}, scene: 'soft',
    fig: "Esguince, distensión y contusión",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesiones óseas: fracturas", sub: "cómo se rompen los huesos, y por qué el patrón revela la fuerza",
    body: `
      <p class="lede">Una fractura es la rotura de un hueso. La dirección y el tipo de fuerza dejan su huella en el patrón de la rotura.</p>
      ${tbl(['fracture', "cómo se ve y qué la causa"], M.FRACTURES.map(x => [x.name, x.is]))}
      <p>Una fractura también puede ser <b>cerrada</b> (simple), cuando ${M.OPEN_CLOSED.closed}, o <b>abierta</b> (compuesta), cuando ${M.OPEN_CLOSED.open}.</p>
      <p>Signos: dolor en un punto del hueso, hinchazón, deformidad, pérdida de función y, a veces, una sensación de roce (crepitación). Una radiografía la confirma; una fractura por estrés puede no verse durante dos o tres semanas, y una resonancia magnética o una gammagrafía ósea la encuentran antes.</p>
      <p>Las <b>fracturas por estrés</b> son lesiones por sobreuso: las cargas repetidas causan microdaño más rápido de lo que el hueso se remodela. Son comunes en los corredores (tibia, metatarsianos) tras aumentos repentinos del kilometraje, y son más probables con baja disponibilidad de energía y, en las atletas, con alteraciones menstruales (baja densidad ósea).</p>`,
    cam: { target: [ST.bone, 3.6, 0], az: -6, el: 8, dist: 64 }, lit: 'transverse', look: {}, scene: 'bone',
    fig: "Tipos de fractura",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Lesiones de las articulaciones", sub: "el LCA, los meniscos y la luxación",
    body: `
      <p class="lede">Una articulación se mantiene unida por ligamentos, cartílago y los músculos que la rodean. Las lesiones articulares pueden acabar con una temporada porque los tejidos implicados cicatrizan despacio o no cicatrizan.</p>
      <p><b>Ligamento cruzado anterior (LCA).</b> Dentro de la rodilla, el LCA va de la parte posterior del fémur a la parte anterior de la tibia e impide que la tibia se deslice hacia adelante bajo el fémur (el LCP impide que se deslice hacia atrás). En la figura la tibia se muestra desplazada hacia adelante, como en una prueba clínica (de Lachman): con el LCA intacto se mueve unos ${M.KNEE.normal} mm; una vez roto, mucho más (números ilustrativos). Una diferencia de ${M.SIDE_DIFF} mm o más entre un lado y otro en un artrómetro sugiere una rotura.</p>
      <p>La mayoría de las roturas del LCA son <b>sin contacto</b>, durante:</p>
      <ul>${M.ACL_RISK.map(r => `<li>${r}</li>`).join('')}</ul>
      <p>Un LCA roto no cicatriza por sí solo; los atletas que quieren volver a deportes con cambios de dirección suelen operarse para reconstruirlo con un injerto de tendón, y luego pasan 9 meses o más en rehabilitación. Los <b>meniscos</b>, almohadillas de cartílago que reparten la carga por la rodilla, a menudo se rompen al mismo tiempo por la torsión.</p>
      <p><b>Luxación</b>: los huesos de una articulación son forzados a salir por completo del contacto (si es en parte: subluxación). La del hombro es la más común: la cabeza del húmero es empujada hacia adelante fuera de su cavidad poco profunda por una caída sobre un brazo extendido y girado hacia afuera. Los ligamentos y la cápsula articular se estiran o se rompen, por lo que puede volver a ocurrir.</p>`,
    cam: { target: [ST.knee + 0.4, 4.2, 0], az: -10, el: 8, dist: 40 }, lit: 'acl', look: {}, scene: 'knee',
    fig: "El LCA en la rodilla",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Conmoción cerebral", sub: "una lesión cerebral por un golpe; regreso gradual al deporte",
    body: `
      <p class="lede">La conmoción cerebral es una lesión del cerebro causada por un golpe en la cabeza, o en el cuerpo que sacude la cabeza. La mayoría no implica perder el conocimiento, y por eso tantas pasan inadvertidas.</p>
      <p>El cerebro flota en el líquido cefalorraquídeo dentro del cráneo. Cuando la cabeza es golpeada o se detiene de golpe, el cráneo cambia de rapidez primero; el cerebro se retrasa, choca con el cráneo del lado del impacto (<b>golpe</b>) y rebota contra el lado opuesto (<b>contragolpe</b>). La rotación de la cabeza también cizalla las fibras nerviosas. El daño está en cómo funcionan las células del cerebro, y por lo general no es algo que un estudio ordinario pueda ver.</p>
      <p>Los signos y síntomas pueden aparecer de inmediato o a lo largo de varias horas:</p>
      <ul>${M.SIGNS.map(x => `<li>${x}</li>`).join('')}</ul>
      <p>La regla es <b>«si hay duda, que no juegue»</b>: un atleta con sospecha de conmoción sale del juego y no regresa ese día. Un segundo golpe antes de recuperarse puede ser mucho más grave. El regreso sigue una estrategia gradual, en la que cada paso dura al menos ${M.STEP_H} horas, y si vuelven los síntomas se retrocede un paso:</p>
      ${tbl(['step', 'stage', 'activity'], M.RTS.map(r => [r.step, r.name, r.is]))}
      <p>Así, aunque cada paso se apruebe al primer intento, el regreso al deporte llega, lo más pronto, ${M.MIN_DAYS} días después de empezar el paso 1; a los niños y adolescentes se les suele tratar con más cautela.</p>`,
    cam: { target: [ST.concussion + 1.2, 5.6, 0], az: -6, el: 8, dist: 36 }, lit: 'brain', look: {}, scene: 'concussion',
    fig: "Golpe y contragolpe",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Prevenir lesiones: calentamiento y más", sub: "por qué un músculo caliente se desgarra con menos facilidad",
    body: `
      <p class="lede">La prevención ataca los factores de riesgo que se pueden cambiar. El calentamiento es el más conocido, y funciona en parte porque cambia los propios tejidos.</p>
      ${tbl(["parte del calentamiento", "qué hace"], M.WARMUP.map(w => [w.name, w.is]))}
      <p>Una unidad músculo-tendón caliente es más flexible: se estira más y absorbe más energía antes de fallar. La figura muestra el patrón que se encuentra en pruebas de laboratorio, con curvas ilustrativas: el área bajo cada curva de esfuerzo y deformación es la energía absorbida antes de la rotura, aquí ${f(100 * M.E_GAIN)}% más para el músculo caliente. El calentamiento también acelera la conducción nerviosa y el tiempo de reacción.</p>
      <p>Otras estrategias de prevención:</p>
      <ul>
        <li>Los <b>programas estructurados</b>, como el FIFA 11+ (ejercicios de carrera, fuerza, pliometría y equilibrio), reducen las lesiones en los deportes de equipo cuando se hacen con regularidad.</li>
        <li><b>El entrenamiento de fuerza y neuromuscular</b>: ejercicio excéntrico de isquiotibiales (el curl nórdico) para los desgarros; técnica de aterrizaje y de cambio de dirección para las lesiones del LCA.</li>
        <li><b>El equipo de protección</b>: cascos, protectores bucales, espinilleras, rodilleras y tobilleras, y vendajes, bien ajustados.</li>
        <li><b>Las reglas y el arbitraje</b>: prohibir las entradas peligrosas, permitir sustituciones por conmoción.</li>
        <li><b>El control de la carga</b>, en la página siguiente.</li>
      </ul>`,
    cam: { target: [ST.warm - 0.5, 4.0, 0], az: -6, el: 8, dist: 52 }, lit: 'warm', look: {}, scene: 'warm',
    fig: "Músculo frío y caliente estirados hasta la rotura",
  },
  {
    kicker: "B.3.1 · IB SEHS", title: "Control de la carga: la razón de carga aguda:crónica", sub: "cómo los aumentos bruscos de la carga de entrenamiento elevan el riesgo de lesión",
    body: `
      <p class="lede">Los atletas que entrenan fuerte y de manera constante se lesionan menos, no más. Los problemas vienen de una carga de entrenamiento que sube más rápido de lo que el cuerpo se ha adaptado.</p>
      <p>Los entrenadores cuantifican la carga interna con el <b>RPE de la sesión</b>: la valoración del esfuerzo percibido del atleta (0–10) por los minutos de la sesión. Una sesión de ${SESSION_TEXT}.</p>
      <p>La <b>razón de carga aguda:crónica (ACWR)</b> compara la carga de esta semana (aguda) con el promedio semanal de las últimas cuatro semanas (crónica, para lo que el atleta está preparado):</p>
      <div class="eq">${tex(String.raw`\text{ACWR} = \frac{\text{acute load (this week)}}{\text{chronic load (4-week average)}}`)}</div>
      <p>Las razones de aproximadamente ${M.ZONE.lo}–${M.ZONE.hi} se han asociado con el menor riesgo (la «zona óptima»); por encima de aproximadamente ${M.ZONE.danger} el riesgo sube bruscamente. En el diario hipotético de la figura, la semana ${M.SPIKE_WEEK + 1} salta a ${f(M.WEEKS[M.SPIKE_WEEK])} UA:</p>
      <div class="eq">${tex(String.raw`\text{chronic} = \frac{${M.WEEKS.slice(M.SPIKE_WEEK - 3, M.SPIKE_WEEK + 1).join(' + ')}}{4} = ${f(M.SPIKE_CHRONIC)} \qquad \text{ACWR} = \frac{${M.WEEKS[M.SPIKE_WEEK]}}{${f(M.SPIKE_CHRONIC)}} = ${f(M.SPIKE_ACWR, 2)}`)}</div>
      ${tbl(['week', ...M.WEEKS.map((_, i) => i + 1)], [["carga (UA)", ...M.WEEKS], ['ACWR', ...M.WEEKS.map((_, i) => f(M.acwrAt(i), 2))]])}
      <p>Una razón de ${f(M.SPIKE_ACWR, 2)} pone al atleta en la zona de peligro. La solución es subir la carga poco a poco (una regla práctica común es no más de un 10% por semana) y mantener alta la carga crónica, que protege. El ACWR es una herramienta de seguimiento, no un predictor preciso: los investigadores aún discuten cuál es la mejor manera de calcularlo.</p>`,
    cam: { target: [ST.acwr, 5.0, 0], az: -6, el: 8, dist: 50 }, lit: 'ratio', look: {}, scene: 'acwr',
    fig: "Razón de carga aguda:crónica",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Primeros auxilios: de PRICE a POLICE", sub: "los primeros días y las fases de la cicatrización",
    body: `
      <p class="lede">Lo que se hace en los primeros minutos y días después de una lesión de tejidos blandos limita el daño y prepara la reparación.</p>
      <p>El protocolo tradicional era <b>PRICE</b>: ${M.PRICE.map(([k, n]) => `<b>${k}</b>${n.slice(1)}`).join(', ')}. Ha sido sustituido en gran parte por <b>POLICE</b>: ${M.POLICE.map(([k, n]) => `<b>${k}</b> ${n.toLowerCase()}`).join(', ')}.</p>
      <ul>
        <li><b>Protección</b>: dejar de jugar y proteger la zona (muletas, una ortesis) durante el primer día más o menos.</li>
        <li><b>La carga óptima</b> sustituye al reposo: el movimiento y la carga tempranos, suaves y sin dolor guían al colágeno nuevo y evitan la rigidez y la pérdida de músculo. El reposo completo retrasa la cicatrización.</li>
        <li><b>Hielo</b>: de ${M.ICE.min[0]} a ${M.ICE.min[1]} minutos cada ${M.ICE.every} horas más o menos, a través de una tela, alivia el dolor.</li>
        <li><b>La compresión</b> y <b>la elevación</b> limitan la hinchazón.</li>
      </ul>
      <p>Los tejidos blandos cicatrizan en tres fases que se solapan, mostradas en la figura en una escala de tiempo logarítmica:</p>
      ${tbl(['phase', 'roughly', "qué ocurre"], M.PHASES.map(p => [p.name, `día ${p.from || '0'} a ${p.to >= 365 ? "un año o más" : `day ${p.to}`}`, p.is]))}
      <p>El tratamiento sigue las fases: proteger durante la inflamación, cargar de forma progresiva durante la reparación y añadir fuerza, velocidad y esfuerzos propios del deporte durante la remodelación, para que la cicatriz se alinee con las líneas de esfuerzo.</p>`,
    cam: { target: [ST.healing - 1, 4.2, 0], az: -6, el: 8, dist: 56 }, lit: 'inflam', look: {}, scene: 'healing',
    fig: "Las fases de la cicatrización",
  },
  {
    kicker: "B.3.2 · IB SEHS", title: "Rehabilitación y regreso al juego", sub: "las etapas se superan por criterios, no por el calendario",
    body: `
      <p class="lede">La rehabilitación devuelve al atleta lesionado a su función completa y reduce la probabilidad de que la lesión regrese. Es una secuencia de etapas, y cada una empieza solo cuando la anterior está completa.</p>
      ${tbl(['stage', 'aim'], M.STAGES.map((s, i) => [`${i + 1}. ${s.name}`, s.is]))}
      <p>La rehabilitación moderna se basa en <b>criterios</b>: el atleta avanza al cumplir metas (rango de movimiento completo, sin hinchazón, fuerza a menos de un 10% de diferencia con el otro lado, ejercicios propios del deporte completados), no cuando pasa cierto número de semanas. La preparación psicológica también cuenta: el miedo a volver a lesionarse reduce el rendimiento y aumenta el riesgo.</p>
      <p>Una prueba común para volver a jugar tras una lesión de rodilla es el <b>índice de simetría de las extremidades</b> en pruebas de salto a una pierna. Un atleta hipotético salta ${M.HOP.injured} m con la pierna lesionada y ${M.HOP.healthy} m con la sana:</p>
      <div class="eq">${tex(String.raw`\text{LSI} = \frac{\text{injured}}{\text{healthy}} \times 100 = \frac{${M.HOP.injured}}{${M.HOP.healthy}} \times 100 = ${f(M.LSI, 1)}\%`)}</div>
      <p>Un umbral usual es al menos ${M.LSI_MIN}%, así que este atleta cumple ese criterio. La decisión final de volver a jugar se comparte entre el personal médico, el entrenador y el atleta, y pesa el riesgo del deporte y la etapa de la temporada.</p>`,
    cam: { target: [ST.rehab, 4.6, 0], az: -10, el: 10, dist: 48 }, lit: 'stage0', look: {}, scene: 'rehab',
    fig: "Etapas de la rehabilitación",
  },
];

const risk = r => ({ text: `${r.name} (${r.kind}): ${r.why}.`, facts: () => [['type', r.kind], ["se puede modificar", ['previous', 'age'].includes(r.key) ? 'no' : "sí, al menos en parte"]] });
const frac = x => ({ text: `Fractura ${x.name}: ${x.is}.`, facts: () => [['type', x.name.toLowerCase()]] });
const phase = p => ({ text: `${p.name}: ${p.is}.`, facts: s => { const d = M.dayAt(M.U(s, 'healing')); return [['roughly', `día ${p.from} a ${p.to}`], ["actividad ahora", `${Math.round(100 * M.activity(p, d))}%`]]; } });
const stage = (st, i) => ({ text: `Etapa ${i + 1}, ${st.name.toLowerCase()}: ${st.is}.`, facts: () => [["superada", i === M.STAGES.length - 1 ? `salto LSI ≥ ${M.LSI_MIN}%` : "cumpliendo sus criterios"]] });
export const PLATES = {
  athlete: { text: "El atleta: los factores intrínsecos forman parte de él.", facts: () => [['intrinsic', `${M.RISKS.filter(r => r.kind === 'intrinsic').length} shown`], ['extrinsic', `${M.RISKS.filter(r => r.kind === 'extrinsic').length} shown`]] },
  ...Object.fromEntries(M.RISKS.map(r => [r.key, risk(r)])),
  acute: { text: "Lesión aguda: una carga por encima de la capacidad.", facts: () => [['load', `${M.SPIKE} × capacidad`]] },
  overuse: { text: "Sobreuso: cada carga está por debajo de la capacidad, pero la capacidad se desgasta sin suficiente recuperación.", facts: () => [["carga diaria", `${M.REP.load} × capacidad inicial`], ["pérdida neta al día", f(M.REP.damage - M.REP.repair, 3)], ["lesionado el día", M.N_FAIL]] },
  sprain: { text: "Un esguince: fibras de un ligamento estiradas o desgarradas.", facts: s => [["grado ahora", grade(s).g], ['means', grade(s).is]] },
  strain: { text: "Un desgarro muscular: fibras de músculo o de tendón estiradas o desgarradas.", facts: s => [["grado ahora", grade(s).g]] },
  contusion: { text: "Una contusión: un golpe aplasta el músculo; la hemorragia se extiende.", facts: () => [["también llamado", "un moretón; una \"pierna muerta\""]] },
  ...Object.fromEntries(M.FRACTURES.map(x => [x.key, frac(x)])),
  femur: { text: "El fémur y sus cóndilos; la rótula al frente.", facts: () => [['joint', "la rodilla, una bisagra modificada"]] },
  tibia: { text: "La tibia, desplazada hacia adelante como en una prueba de Lachman.", facts: s => [['forward', `${f(M.transAt(M.U(s, 'knee')).mm, 1)} mm (ilustrativo)`]] },
  acl: { text: "El LCA: de la parte posterior del fémur a la parte anterior de la tibia. Impide que la tibia se deslice hacia adelante.", facts: s => [['now', M.transAt(M.U(s, 'knee')).torn ? 'torn' : 'intact'], ["desgarro sugerido por", `≥ ${M.SIDE_DIFF} mm entre un lado y otro`]] },
  pcl: { text: "El LCP: impide que la tibia se deslice hacia atrás.", facts: () => [['crosses', "el LCA, que forma una X"]] },
  pull: { text: "El tirón hacia adelante sobre la tibia.", facts: () => [['test', "Lachman"]] },
  body: { text: "Cuello y hombros: un golpe en el cuerpo también puede sacudir la cabeza.", facts: () => [['rule', "ante la duda, mejor sacarlos del juego"]] },
  skull: { text: "El cráneo cambia de velocidad primero.", facts: () => [['inside', "líquido cefalorraquídeo"]] },
  brain: { text: "El cerebro se retrasa y luego golpea el cráneo: golpe y luego contragolpe.", facts: () => [['return', `${M.RTS.length} pasos graduales, ≥ ${M.STEP_H} h cada uno`]] },
  ball: { text: "El golpe.", facts: () => [["podría ser", "una pelota, un codo, el suelo"]] },
  cold: { text: "Una unidad músculo-tendón fría: más rígida, falla con un estiramiento menor.", facts: () => [["falla a", `${f(100 * M.CURVES.cold.fail)}% de estiramiento`], ["energía absorbida", `${f(M.E_COLD, 2)} (illustrative)`]] },
  warm: { text: "Una unidad músculo-tendón caliente: se estira más y absorbe más energía antes de fallar.", facts: () => [["falla a", `${f(100 * M.CURVES.warm.fail)}% de estiramiento`], ["energía absorbida", `${f(M.E_WARM, 2)} (illustrative)`]] },
  weekly: { text: "Carga semanal: la suma del RPE de la sesión × minutos (diario hipotético).", facts: s => [['week', week(s) + 1], ['load', `${M.WEEKS[week(s)]} AU`]] },
  chronic: { text: "Carga crónica: el promedio móvil de cuatro semanas.", facts: s => [['now', `${f(M.chronicAt(week(s)))} AU`]] },
  zone: { text: "El punto óptimo y la línea de peligro.", facts: () => [["punto óptimo", `${M.ZONE.lo}–${M.ZONE.hi}`], ["peligro por encima de", M.ZONE.danger]] },
  ratio: { text: "La razón de carga aguda:crónica.", facts: s => [['week', week(s) + 1], ['ACWR', f(M.acwrAt(week(s)), 2)], ['zone', M.zoneOf(M.acwrAt(week(s)))]] },
  ...Object.fromEntries(M.PHASES.map(p => [p.key, phase(p)])),
  today: { text: "Tiempo desde la lesión, en escala logarítmica.", facts: s => [['day', f(M.dayAt(M.U(s, 'healing')), 1)]] },
  police: { text: "POLICE: Protección, carga Óptima, hielo (Ice), Compresión, Elevación.", facts: () => [['replaced', "PRICE (el reposo pasó a ser carga óptima)"]] },
  ...Object.fromEntries(M.STAGES.map((st, i) => [`stage${i}`, stage(st, i)])),
  criteria: { text: "Criterios: el atleta avanza cuando puede hacer lo que pide la siguiente etapa.", facts: () => [['example', `salto LSI ≥ ${M.LSI_MIN}%`]] },
  rehabber: { text: "El atleta, subiendo por las etapas.", facts: s => [['stage', `${M.stageAt(M.U(s, 'rehab')) + 1} of ${M.STAGES.length}`]] },
};
