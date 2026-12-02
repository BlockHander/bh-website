// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';
import { tex } from '../engine/tex.js';

const f = M.f;
const range = r => `${r[0]}° a ${r[1]}°`;
const FX = [2, 4, 6, 8, 10];

export const PAGES = [
  {
    kicker: "Capítulo 10", title: "Movimiento y palancas", sub: "planos, articulaciones y las palancas del cuerpo",
    body: `
      <p class="lede">Para describir un movimiento con precisión, todos tienen que partir de la misma postura y usar las mismas palabras. Esa postura es la <b>posición anatómica</b>: de pie, erguido, mirando al frente, con los pies juntos, los brazos a los lados y las <b>palmas hacia el frente</b>.</p>
      <p>Cada término direccional describe dónde está una parte respecto de otra, como si el cuerpo estuviera en esa posición, sea lo que sea que esté haciendo en realidad. Vienen en pares de opuestos:</p>
      ${tbl(['term', 'means', 'example'], M.DIRS.map(d => [d.pair.join(' / '), d.is, d.ex]))}
      <p>Proximal y distal se usan para las extremidades; superior e inferior, para la cabeza y el tronco. Algunos pares más:</p>
      ${tbl(['term', 'means'], M.MORE_DIRS)}
      <p>Este capítulo nombra los planos en que se mueve el cuerpo y los movimientos de cada articulación, y luego trata los huesos y los músculos como <b>palancas</b>: un músculo tira de un hueso, que gira en torno a una articulación.</p>`,
    cam: { target: [ST.position, 4.8, 0], az: 28, el: 10, dist: 34 }, lit: 'dirs', look: {}, scene: 'position',
    fig: "Posición anatómica",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Planos y ejes", sub: "tres cortes del cuerpo y las líneas en torno a las que giran los movimientos",
    body: `
      <p class="lede">Tres <b>planos</b> imaginarios cortan el cuerpo en ángulo recto entre sí. La mayoría de los movimientos ocurren en uno de ellos, girando en torno a un <b>eje</b> perpendicular a ese plano.</p>
      ${tbl(['plane', "divide el cuerpo en", 'axis', 'movements'], M.PLANES.map(p => [p.name, p.divides, p.axis, p.moves]))}
      <p>La figura toma cada plano por turno: brazos levantados al frente en el plano <b>sagital</b>, girando en torno a un eje de lado a lado que pasa por los hombros; brazos levantados a los lados en el plano <b>frontal</b>, girando en torno a un eje de adelante hacia atrás; el cuerpo entero girando en el plano <b>transversal</b> en torno a un eje vertical.</p>
      ${tbl(['plane', "ejemplos deportivos"], M.PLANES.map(p => [p.name, p.ex]))}
      <p>Los movimientos deportivos reales suelen combinar planos: un saque de tenis usa los tres. Analizar una articulación a la vez lo hace manejable.</p>`,
    cam: { target: [ST.planes, 4.8, 0], az: 36, el: 16, dist: 40 }, lit: 'axis', look: {}, scene: 'planes',
    fig: "Planos y ejes",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Flexión y extensión", sub: "doblar y enderezar, en el plano sagital",
    body: `
      <p class="lede">La <b>flexión</b> disminuye el ángulo de una articulación; la <b>extensión</b> lo aumenta, de regreso hacia la posición anatómica. Ambas ocurren en el plano sagital.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Flexión", "Extensión", "Dorsiflexión", "Flexión plantar"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>La figura, vista de lado, recorre cuatro articulaciones. Los ángulos son rangos típicos desde la posición anatómica, no límites que toda persona alcance:</p>
      ${tbl(['movement', 'joint', "rango típico"], M.SAGITTAL.map(j => [j.name, j.joint, j.key === 'ankle' ? `${-j.range[0]}° de flexión plantar a ${j.range[1]}° de dorsiflexión` : `0° a ${j.range[1]}° de flexión`]))}
      <p>En el hombro, la flexión levanta el brazo hacia el frente; en la rodilla, la flexión acerca el talón al glúteo. En el tobillo cambian las palabras: levantar el empeine hacia la espinilla es <b>dorsiflexión</b>, y apuntar los dedos, como al ponerse de puntas, es <b>flexión plantar</b>.</p>
      <p>Una patada muestra el par en secuencia: la rodilla se flexiona cuando la pierna se balancea hacia atrás y luego se extiende cuando pasa hacia adelante.</p>`,
    cam: { target: [ST.flex, 4.8, 0], az: 0, el: 6, dist: 32 }, lit: 'flexbody', look: {}, scene: 'flex',
    fig: "Flexión y extensión",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Abducción, rotación y circunducción", sub: "lejos de la línea media, alrededor de un eje longitudinal y en un cono",
    body: `
      <p class="lede">Los movimientos en el plano frontal alejan una extremidad de la línea media del cuerpo o la acercan de nuevo; la rotación gira una parte en torno a su propio eje longitudinal.</p>
      ${tbl(['term', 'means'], M.MOVES.filter(m => ["Abducción", "Aducción", "Rotación", "Circunducción"].includes(m.name)).map(m => [m.name, m.is]))}
      <p>La figura, vista de frente:</p>
      ${tbl(['movement', "rango típico"], M.FRONTAL.map(j => [j.name, j.key === 'neckrot' ? `unos ${j.range[1]}° hacia cada lado` : j.key === 'circum' ? "un círculo completo" : range(j.range)]))}
      <p>La <b>abducción</b> del hombro levanta el brazo hacia un lado, como en un salto de tijera; la <b>aducción</b> lo regresa. La rotación de la cabeza es un giro en el plano transversal en torno a un eje vertical. La <b>circunducción</b> no es una dirección nueva: encadena flexión, abducción, extensión y aducción, de modo que la mano dibuja un círculo y el brazo barre un cono. Necesita una articulación esferoidea, como el hombro o la cadera, o una articulación que se mueva en dos planos.</p>`,
    cam: { target: [ST.abduct, 5.2, 0], az: 18, el: 10, dist: 34 }, lit: 'abbody', look: {}, scene: 'abduct',
    fig: "Abducción y circunducción",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Más términos de movimiento", sub: "el antebrazo, el pie y el cinturón escapular",
    body: `
      <p class="lede">Algunas articulaciones tienen movimientos propios, con nombres propios.</p>
      ${tbl(['movement', 'means'], M.OTHER.map(o => [o.name, o.is]))}
      <p>En la figura, el codo está doblado a 90° para que se vea el giro del antebrazo. Con la palma hacia arriba, el antebrazo está en <b>supinación</b> (como una mano que sostiene sopa); con la palma hacia abajo, en <b>pronación</b>. El radio rueda sobre el cúbito para lograrlo, así que es una rotación en el codo y la muñeca, no en el hombro.</p>
      <p>El pie hace <b>inversión</b> cuando su planta gira hacia adentro, el movimiento detrás de la mayoría de los esguinces de tobillo, y <b>eversión</b> cuando gira hacia afuera. El cinturón escapular se <b>eleva</b> al encoger los hombros y se <b>deprime</b> al bajar.</p>
      ${tbl(['term', 'means'], M.MORE_MOVES)}`,
    cam: { target: [ST.other, 4.8, 0], az: 24, el: 14, dist: 32 }, lit: 'otbody', look: {}, scene: 'other',
    fig: "Pronación, inversión, elevación",
  },
  {
    kicker: "B.1.1 · IB SEHS", title: "Analizar un movimiento: la sentadilla", sub: "articulación por articulación, fase por fase",
    body: `
      <p class="lede">Un análisis del movimiento nombra, para cada articulación y cada fase, el movimiento, su plano y los músculos que lo producen.</p>
      ${tbl(['joint', "al bajar", "al subir", 'plane', "músculos principales"], M.SQUAT.map(j => [j.joint, j.down, j.up, j.plane, j.agonist]))}
      <p>En esta sentadilla ilustrativa, la posición más baja tiene ${M.SQ.hip}° de flexión de cadera, ${M.SQ.knee}° de flexión de rodilla y ${M.SQ.ankle}° de dorsiflexión. Las tres articulaciones se mueven en el plano sagital, así que una vista lateral, como la de la figura, muestra todo el movimiento.</p>
      <p>Al bajar, los músculos que van a extender las articulaciones se alargan bajo carga: una contracción <b>excéntrica</b> que controla el descenso. Al subir, los mismos músculos se acortan: una contracción <b>concéntrica</b>. La gravedad hace la flexión; los extensores trabajan en ambas fases.</p>
      <p>Los brazos se adelantan (flexión de hombro) para mantener el centro de masa sobre los pies mientras las caderas van hacia atrás.</p>`,
    cam: { target: [ST.squat, 4.6, 0], az: 0, el: 6, dist: 32 }, lit: 'joints', look: {}, scene: 'squat',
    fig: "Una sentadilla",
  },
  {
    kicker: "B.1.1 · IB SEHS HL", title: "Antropometría y diseño ergonómico", sub: "medir a las personas para ajustarles el equipo",
    body: `
      <p class="lede">La <b>antropometría</b> es la medición del tamaño y las proporciones del cuerpo: estatura, longitud de las extremidades, alcance, perímetros. La <b>ergonomía</b> usa esas mediciones para diseñar equipos, ropa y espacios que se ajusten a las personas que los usan.</p>
      <p>Las dimensiones corporales de una población suelen seguir una distribución normal, así que se dan en <b>percentiles</b>: el percentil 5 es el valor por debajo del cual está el 5% de las personas. Para una población hipotética con estatura media de ${M.STAT.mean} cm y desviación estándar de ${M.STAT.sd} cm:</p>
      ${tbl(['percentile', ...M.PCTS.map(p => `${p}th`)], [['z', ...M.PCTS.map(p => f(M.Z[p], 3))], ["estatura (cm)", ...M.PCTS.map(p => f(M.statureAt(p), 1))]])}
      <div class="eq">${tex(String.raw`x = \mu + z\sigma = ${M.STAT.mean} + (${f(M.Z[95], 3)})(${M.STAT.sd}) = ${f(M.statureAt(95), 1)}\ \text{cm}`)}</div>
      <p>Los diseñadores suelen buscar ajustarse del <b>percentil 5 al 95</b>, el 90% de los usuarios: una puerta se dimensiona para un usuario alto (holgura), un control o un estante para uno bajo (alcance). Cuando una sola talla no sirve para todos, el diseño se hace <b>ajustable</b>, como el asiento de un coche o el reposapiés de una máquina de remo.</p>
      <p>En el deporte, el sillín de una bicicleta se ajusta con la entrepierna del ciclista. Una regla práctica común coloca la parte superior del sillín a ${M.SEAT.k} × entrepierna por encima del centro del eje del pedalier: para una entrepierna de ${M.SEAT.inseam} cm, ${M.SEAT.k} × ${M.SEAT.inseam} = ${f(M.SEAT_CM, 1)} cm. Los tamaños de empuñadura de las raquetas, las hormas de los zapatos y el equipo juvenil (bates más cortos, pelotas más pequeñas, redes más bajas) son otras decisiones antropométricas.</p>`,
    cam: { target: [ST.anthro - 1, 5.2, 0], az: 0, el: 6, dist: 64 }, lit: 'range', look: {}, scene: 'anthro',
    fig: "Cinco estaturas",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Las tres clases de palanca", sub: "punto de apoyo, carga y esfuerzo, en tres órdenes",
    body: `
      <p class="lede">Una <b>palanca</b> es una barra rígida que gira en torno a un punto fijo, el <b>punto de apoyo</b> (fulcro). Un <b>esfuerzo</b> aplicado en un lugar mueve una <b>carga</b> (la resistencia) en otro. En el cuerpo, los huesos son las barras, las articulaciones los puntos de apoyo y los músculos aportan el esfuerzo; la carga es el peso de la parte del cuerpo más lo que sostenga.</p>
      <p>Cuál de los tres está en medio determina el género:</p>
      ${tbl(['class', 'arrangement', "en el cuerpo", "fuera del cuerpo"], M.CLASSES.map(c => [c.name, c.order, c.body, c.other]))}
      <p>Una forma de recordarlo: <b>${M.MNEMONIC}</b>.</p>
      <p>En la figura, cada palanca se balancea por turno en torno a su punto de apoyo: las flechas rojas son esfuerzos; las flechas y los bloques azules son cargas. La mayoría de las palancas del cuerpo son de tercer género, con el músculo unido cerca de la articulación.</p>`,
    cam: { target: [ST.classes, 6.4, 0], az: 0, el: 4, dist: 52 }, lit: 'first', look: {}, scene: 'classes',
    fig: "Tres clases",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Ventaja mecánica", sub: "brazo de esfuerzo entre brazo de carga",
    body: `
      <p class="lede">Cada fuerza hace girar la palanca con un <b>momento</b>: la fuerza × su distancia perpendicular al punto de apoyo. Esa distancia es el <b>brazo</b> de la fuerza: el <b>brazo de esfuerzo</b> para el esfuerzo, el <b>brazo de carga</b> para la carga. La palanca está en equilibrio cuando los dos momentos son iguales:</p>
      <div class="eq">${tex(String.raw`\text{effort} \times \text{effort arm} = \text{load} \times \text{load arm}`)}</div>
      <p>La <b>ventaja mecánica</b> compara los brazos:</p>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{\text{effort arm}}{\text{load arm}} = \frac{\text{load}}{\text{effort}}`)}</div>
      <p>En la figura, un punto de apoyo se desliza a lo largo de una barra de ${M.BEAM.len * M.BEAM.cm} cm con una carga de ${M.BEAM.load} N en un extremo:</p>
      ${tbl(["brazo de carga (cm)", "brazo de esfuerzo (cm)", 'MA', "esfuerzo (N)"], FX.map(x => [f(x * M.BEAM.cm), f((M.BEAM.len - x) * M.BEAM.cm), f(M.maAt(x), 2), f(M.effortAt(x), 1)]))}
      <p>Con VM mayor que 1, un esfuerzo pequeño mueve una carga grande, pero el esfuerzo tiene que desplazarse más que la carga. Con VM menor que 1, el esfuerzo debe ser mayor que la carga, pero la carga se mueve más y más rápido que el punto donde actúa el esfuerzo: una ganancia en <b>rapidez y en amplitud de movimiento</b>. Las palancas de segundo género siempre tienen VM mayor que 1, las de tercer género siempre menor que 1, y las de primer género pueden tener cualquiera de las dos.</p>`,
    cam: { target: [ST.ma, 4.2, 0], az: 0, el: 8, dist: 46 }, lit: 'fulcrum', look: {}, scene: 'ma',
    fig: "Un fulcro deslizante",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Primera clase: asentir con la cabeza", sub: "el cráneo en equilibrio sobre el atlas",
    body: `
      <p class="lede">El cráneo se balancea sobre la primera vértebra, el atlas, en la <b>articulación atlantooccipital</b>: el punto de apoyo. El centro de masa de la cabeza queda delante de ella, así que su peso (la carga) tiende a inclinar la cara hacia abajo. Los músculos extensores del cuello tiran hacia abajo de la parte posterior del cráneo (el esfuerzo) para mantenerlo en alto. Punto de apoyo en medio: una palanca de primer género.</p>
      <p>Con tamaños hipotéticos pero realistas: una cabeza de ${M.NECK.kg} kg cuyo peso actúa a ${M.NECK.load} cm delante de la articulación, y extensores que actúan a ${M.NECK.effort} cm detrás de ella.</p>
      <div class="eq">${tex(String.raw`W = mg = ${M.NECK.kg} \times ${M.G} = ${f(M.NECK_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.NECK.effort} = ${f(M.NECK_W, 1)} \times ${M.NECK.load} \;\Rightarrow\; E = ${f(M.NECK_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.NECK.effort}}{${M.NECK.load}} = ${f(M.NECK_MA)}`)}</div>
      <p>El tríceps que extiende el codo es otra palanca de primer género: la articulación del codo queda entre la inserción del tríceps en el olécranon y la carga en la mano. Su brazo de esfuerzo es corto, así que su VM es menor que 1.</p>`,
    cam: { target: [ST.neck, 2.6, 0], az: 0, el: 6, dist: 44 }, lit: 'extensors', look: {}, scene: 'neck',
    fig: "La cabeza sobre el cuello",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Segunda clase: ponerse de puntillas", sub: "el pie gira sobre la punta",
    body: `
      <p class="lede">En una elevación de talones, el pie gira sobre la <b>planta anterior del pie</b> (el punto de apoyo). El peso corporal actúa hacia abajo a través del tobillo (la carga), y el gastrocnemio y el sóleo tiran del talón hacia arriba a través del tendón de Aquiles (el esfuerzo). La carga está en medio: una palanca de segundo género.</p>
      <p>Para un atleta hipotético de ${M.CALF.kg} kg sobre un solo pie, con el tobillo a ${M.CALF.load} cm y la inserción del tendón de Aquiles a ${M.CALF.effort} cm detrás de la planta anterior del pie:</p>
      <div class="eq">${tex(String.raw`W = ${M.CALF.kg} \times ${M.G} = ${f(M.CALF_W)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CALF.effort} = ${f(M.CALF_W)} \times ${M.CALF.load} \;\Rightarrow\; E = ${f(M.CALF_E, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CALF.effort}}{${M.CALF.load}} = ${f(M.CALF_MA, 2)}`)}</div>
      <p>El brazo de esfuerzo siempre es más largo que el brazo de carga, así que la VM es mayor que 1: los músculos de la pantorrilla levantan una carga mayor que su propia tensión. El precio es la distancia: el talón debe subir más de lo que sube el tobillo.</p>
      <p>Este es el modelo simplificado de los libros de texto; los biomecánicos también analizan el mismo movimiento con el tobillo como punto de apoyo, pero la versión que se suele enseñar lo trata como de segundo género.</p>`,
    cam: { target: [ST.calf, 3.2, 0], az: 0, el: 8, dist: 40 }, lit: 'calfmuscle', look: {}, scene: 'calf',
    fig: "Una elevación de talones",
  },
  {
    kicker: "B.1.4 · IB SEHS", title: "Tercera clase: el curl de bíceps", sub: "una fuerza grande para lograr rapidez y alcance",
    body: `
      <p class="lede">El codo es el punto de apoyo, el bíceps tira del radio justo debajo de él (el esfuerzo) y el peso en la mano es la carga. El esfuerzo está en medio: una palanca de tercer género, la más común en el cuerpo.</p>
      <p>Con tamaños hipotéticos, una mancuerna de ${M.CURL.kg} kg sostenida a ${M.CURL.load} cm del codo, el bíceps insertado a ${M.CURL.effort} cm de él y el antebrazo horizontal:</p>
      <div class="eq">${tex(String.raw`W = ${M.CURL.kg} \times ${M.G} = ${f(M.CURL_W, 1)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`E \times ${M.CURL.effort} = ${f(M.CURL_W, 1)} \times ${M.CURL.load} \;\Rightarrow\; E = ${f(M.CURL_E)}\ \text{N}`)}</div>
      <div class="eq">${tex(String.raw`\text{MA} = \frac{${M.CURL.effort}}{${M.CURL.load}} = ${f(M.CURL_MA, 3)}`)}</div>
      <p>El bíceps tira con ${f(M.CURL_E / M.CURL_W, 2)} veces el peso de la mancuerna (sin contar el peso del propio antebrazo). La recompensa está en los dos arcos de la figura: cuando el codo se flexiona de ${M.CURL_ANG[0]}° a ${M.CURL_ANG[1]}°, la mano recorre ${f(M.CURL_SPEED, 2)} veces la distancia de la inserción, en el mismo tiempo, así que se mueve ${f(M.CURL_SPEED, 2)} veces más rápido. Un acortamiento pequeño del músculo se convierte en un barrido largo y rápido de la mano: lo que necesita un lanzamiento o un golpe de raqueta.</p>
      <p>Los brazos son distancias perpendiculares, así que cambian con el ángulo de la articulación; estos números valen con el antebrazo horizontal y el bíceps tirando en vertical.</p>`,
    cam: { target: [ST.curl, 7, 0], az: 0, el: 6, dist: 58 }, lit: 'biceps', look: {}, scene: 'curl',
    fig: "Un curl de bíceps",
  },
];

const pct = p => ({ text: `El percentil ${p} de una distribución hipotética de estatura.`, facts: () => [['stature', `${f(M.statureAt(p), 1)} cm`], ['z', f(M.Z[p], 3)]] });
export const PLATES = {
  posbody: { text: "La posición anatómica: la postura de referencia para todos los términos de dirección y de movimiento.", facts: () => [['palms', 'forward'], ['feet', "juntos, de frente"]] },
  dirs: { text: "Pares de términos direccionales, leídos desde la posición anatómica.", facts: () => M.DIRS.map(d => [d.pair.join(' / '), d.is]) },
  plbody: { text: "El cuerpo, que se mueve en un plano a la vez.", facts: () => M.PLANES.map(p => [p.name, p.ex]) },
  sagittal: { text: "El plano sagital divide el cuerpo en izquierda y derecha.", facts: () => [['axis', M.PLANES[0].axis], ['movements', M.PLANES[0].moves]] },
  frontal: { text: "El plano frontal divide el cuerpo en frente y espalda.", facts: () => [['axis', M.PLANES[1].axis], ['movements', M.PLANES[1].moves]] },
  transverse: { text: "El plano transversal divide el cuerpo en parte superior e inferior.", facts: () => [['axis', M.PLANES[2].axis], ['movements', M.PLANES[2].moves]] },
  axis: { text: "El eje en torno al que gira un movimiento, perpendicular a su plano.", facts: () => M.PLANES.map(p => [p.name, p.axis]) },
  flexbody: { text: "Flexión y extensión, vistas de lado.", facts: s => { const t = M.flexAt(s); return [['joint', t.j.joint], ['movement', t.verb], ['angle', `${Math.round(Math.abs(t.ang))}°`]]; } },
  abbody: { text: "Abducción, aducción, rotación y circunducción, vistas de frente.", facts: s => { const t = M.abductAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  cone: { text: "En la circunducción la mano traza un círculo; el brazo barre un cono.", facts: () => [['combines', "flexión, abducción, extensión, aducción"]] },
  otbody: { text: "Movimientos con nombre propio.", facts: s => { const t = M.otherAt(s); return [['movement', t.j.name], ['now', t.verb]]; } },
  sqbody: { text: "Una sentadilla vista de lado (ángulos ilustrativos).", facts: s => { const t = M.squatAt(s); return [['phase', t.down ? "bajar (excéntrica)" : "subir (concéntrica)"]]; } },
  joints: { text: "Cadera, rodilla y tobillo: las tres se mueven en el plano sagital.", facts: s => { const t = M.squatAt(s); return [["flexión de cadera", `${Math.round(t.hip)}°`], ["flexión de rodilla", `${Math.round(t.knee)}°`], ['dorsiflexion', `${Math.round(t.ankle)}°`]]; } },
  p5: pct(5), p25: pct(25), p50: pct(50), p75: pct(75), p95: pct(95),
  range: { text: "El rango de diseño usual: del percentil 5 al 95.", facts: () => [['from', `${f(M.statureAt(5), 1)} cm`], ['to', `${f(M.statureAt(95), 1)} cm`], ['fits', "90 % de los usuarios"]] },
  ruler: { text: "Estatura en cm.", facts: () => [['mean', `${M.STAT.mean} cm`], ["desviación estándar", `${M.STAT.sd} cm`]] },
  first: { text: `Primer género: ${M.CLASSES[0].order}.`, facts: () => [["en el cuerpo", M.CLASSES[0].body], ['MA', "mayor o menor que 1"]] },
  second: { text: `Segundo género: ${M.CLASSES[1].order}.`, facts: () => [["en el cuerpo", M.CLASSES[1].body], ['MA', "siempre mayor que 1"]] },
  third: { text: `Tercer género: ${M.CLASSES[2].order}.`, facts: () => [["en el cuerpo", M.CLASSES[2].body], ['MA', "siempre menor que 1"]] },
  beam: { text: `Una palanca de ${M.BEAM.len * M.BEAM.cm} cm con una carga de ${M.BEAM.load} N en un extremo.`, facts: () => [['load', `${M.BEAM.load} N`]] },
  fulcrum: { text: "El fulcro, que se desliza por la barra.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["brazo de carga", `${f(x * M.BEAM.cm)} cm`], ['MA', f(M.maAt(x), 2)]]; } },
  forces: { text: "El esfuerzo necesario para equilibrar la carga.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [['load', `${M.BEAM.load} N`], ['effort', `${f(M.effortAt(x), 1)} N`]]; } },
  arms: { text: "El brazo de esfuerzo (rojo) y el brazo de carga (azul), cada uno desde el punto de apoyo.", facts: s => { const x = M.fulcrumAt(M.U(s, 'ma')); return [["brazo de fuerza", `${f((M.BEAM.len - x) * M.BEAM.cm)} cm`], ["brazo de carga", `${f(x * M.BEAM.cm)} cm`]]; } },
  skull: { text: "La cabeza: su peso es la carga (hipotético).", facts: () => [['mass', `${M.NECK.kg} kg`], ['weight', `${f(M.NECK_W, 1)} N`]] },
  cervical: { text: "La articulación atlantooccipital, entre el cráneo y el atlas: el punto de apoyo.", facts: () => [['class', 'first']] },
  extensors: { text: "Los extensores del cuello aportan el esfuerzo.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ["brazo de fuerza", `${M.NECK.effort} cm`]] },
  neckforces: { text: "Esfuerzo y carga sobre la cabeza.", facts: () => [['effort', `${f(M.NECK_E, 1)} N`], ['load', `${f(M.NECK_W, 1)} N`]] },
  neckarms: { text: "Los brazos de palanca de la cabeza.", facts: () => [["brazo de fuerza", `${M.NECK.effort} cm`], ["brazo de carga", `${M.NECK.load} cm`], ['MA', f(M.NECK_MA)]] },
  calffoot: { text: "El pie como palanca, que pivota sobre su planta anterior.", facts: () => [["brazo de carga", `${M.CALF.load} cm`], ['class', 'second']] },
  calfmuscle: { text: "Gastrocnemio y sóleo, que tiran a través del tendón de Aquiles.", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ["brazo de fuerza", `${M.CALF.effort} cm`]] },
  calfforces: { text: "Esfuerzo y carga en una elevación de talones con un solo pie (hipotético).", facts: () => [['effort', `${f(M.CALF_E, 1)} N`], ['load', `${f(M.CALF_W)} N`]] },
  calfarms: { text: "Los brazos de palanca del pie.", facts: () => [["brazo de fuerza", `${M.CALF.effort} cm`], ["brazo de carga", `${M.CALF.load} cm`], ['MA', f(M.CALF_MA, 2)]] },
  upperarm: { text: "La parte superior del brazo, y el codo: el punto de apoyo.", facts: s => [["ángulo del codo", `${Math.round(M.curlAt(M.U(s, 'curl')))}°`]] },
  forearm: { text: "El antebrazo: la palanca.", facts: () => [["brazo de carga", `${M.CURL.load} cm`]] },
  dumbbell: { text: "La mancuerna: la carga (hipotética).", facts: () => [['mass', `${M.CURL.kg} kg`], ['weight', `${f(M.CURL_W, 1)} N`]] },
  biceps: { text: "Bíceps braquial: el esfuerzo, que se inserta cerca del codo.", facts: () => [["brazo de fuerza", `${M.CURL.effort} cm`], ['effort', `${f(M.CURL_E)} N`]] },
  curlforces: { text: "Esfuerzo y carga con el antebrazo horizontal.", facts: () => [['effort', `${f(M.CURL_E)} N`], ['load', `${f(M.CURL_W, 1)} N`], ['MA', f(M.CURL_MA, 3)]] },
  paths: { text: "Los arcos que trazan la mano y la inserción del bíceps.", facts: () => [["mano ÷ inserción", `${f(M.CURL_SPEED, 2)} ×`]] },
};
