// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the CED's own words (AP Art and Design Course
// and Exam Description, effective Fall 2026). The CED lists the principles without defining them: the one-line
// meanings here are the book's, in the ordinary studio sense.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const n0 = n => Math.round(n).toLocaleString('en-US');
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const Q = M.MAQ, K = Q.k, BIG = M.scaled(K), MB = M.MOB, T = M.TIP;
const sumTable = `<table class="data"><tr><th>principio</th><th>qué es</th><th>cómo se muestra en 3D</th></tr>${M.PRINCIPLES.map(p => `<tr><td><b>${p.name}</b></td><td>${p.gloss}</td><td>${p.how}</td></tr>`).join('')}</table>`;
const scaleTable = `<table class="data"><tr><th></th><th>maqueta</th><th>×${K}</th><th>factor</th></tr><tr><td>altura</td><td>${n0(100 * Q.h)} cm</td><td>${f1(BIG.h)} m</td><td>×${K}</td></tr><tr><td>superficie</td><td>${M.MAQ_AREA.toFixed(3)} m²</td><td>${f1(BIG.area)} m²</td><td>×${K * K}</td></tr><tr><td>volumen, peso</td><td>${Q.kg} kg</td><td>${n0(BIG.kg)} kg</td><td>×${n0(K ** 3)}</td></tr></table>`;
const comAt = L => f1(M.comX(L)), MIDL = (T.from + M.TIP_L) / 2;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Principios del diseño 3D", sub: "unidad, ritmo, equilibrio, escala y jerarquía",
    body: `
      <p class="lede">Los elementos son aquello de lo que está hecha una escultura: líneas, planos, formas, masas, espacios. Los principios son cómo se organizan esas partes, y la organización es a lo que realmente responde el espectador.</p>
      <p>En la figura, las mismas ${M.COMPOSE.parts} formas yacen dispersas sobre un pedestal, y luego se reúnen en una composición: ${M.COMPOSE.cubes} cubos en hilera (repetición), un plano tendido sobre ellos con una esfera en su extremo lejano (equilibrio) y una columna roja y alta a la que el ojo va primero (énfasis). No se agregó nada. Solo cambió la organización.</p>
      <p>El CED nombra los elementos y los principios en una sola lista, como las habilidades que muestra un portafolio 3D:</p>
      ${q(`Habilidades 3D: la aplicación de elementos y principios tridimensionales—${M.CED_LIST}`, 'CED')}
      <p>Los trece después del punto y coma son los principios, y este capítulo los toma uno a uno: unidad y variedad, ritmo y repetición, movimiento, proporción, escala, equilibrio (visual y físico), énfasis y contraste, conexión, yuxtaposición y jerarquía.</p>
      <p>Cuentan. En la Sustained Investigation, la fila D (2-D/3-D/Drawing Skills) vale ${pc(M.ROW_D.weight)} de la sección, y en las Selected Works el criterio B pide evidencia visual de habilidades 3D. No hay un examen escrito de vocabulario: la evidencia está en la obra y en las fotografías de ella.</p>`,
    cam: { target: [ST.compose, 2.0, 0], az: -14, el: 16, dist: 44 }, lit: 'col', look: {}, scene: 'compose',
    fig: "Las mismas formas, ordenadas",
  },
  {
    kicker: '2.1', title: "Unidad y variedad", sub: "un todo, vivo por su diferencia",
    body: `
      <p class="lede">La <b>unidad</b> es la sensación de que las partes pertenecen a una misma obra. La <b>variedad</b> es la diferencia que mantiene interesante esa obra. Tiran en sentidos opuestos, y una pieza fuerte sostiene ambas.</p>
      <p>La figura recorre un ciclo por tres estados, con ${M.UNITY.n} unidades en una cuadrícula:</p>
      <ul>
        <li><b>Unidad sin variedad:</b> nueve bloques idénticos. Ordenado, y aburrido: el ojo lo abarca de golpe y se va.</li>
        <li><b>Unidad con variedad:</b> las alturas cambian y las unidades giran, una (roja) más que todas, pero conservan la cuadrícula, el material y una tapa azul compartida. La tapa es lo que las ata.</li>
        <li><b>Variedad sin unidad:</b> las unidades se dispersan y las tapas se resbalan. No se comparte nada, así que nada las mantiene juntas.</li>
      </ul>
      <p>Maneras de construir unidad en 3D: un mismo material o tratamiento de superficie en toda la obra, una forma o módulo repetido, una unión constante, un color compartido, una cuadrícula o un eje. Maneras de agregar variedad: cambiar tamaño, ángulo, espaciado, forma, textura o color en uno de ellos y conservar los otros.</p>
      <p>En el taller: si una pieza se siente aburrida, cambia una propiedad en algunas partes. Si se siente caótica, haz que las partes compartan una cosa más.</p>`,
    cam: { target: [ST.unity, 1.6, 0], az: -20, el: 28, dist: 42 }, lit: 'caps', look: {}, scene: 'unity',
    fig: "Nueve unidades: iguales, variadas, dispersas",
  },
  {
    kicker: '2.2', title: "Ritmo y repetición", sub: "unidades, intervalos y el pulso entre ellos",
    body: `
      <p class="lede">La <b>repetición</b> es usar el mismo elemento otra vez. El <b>ritmo</b> es lo que la repetición hace con el tiempo: al pasar el ojo de una unidad a otra siente un pulso, marcado por los intervalos.</p>
      <p>En la figura, ${M.FINS} aletas se alzan sobre una losa. La aleta roja es el pulso, que recorre la hilera como lo hace tu ojo; las barras azules del piso son los intervalos. Las mismas aletas hacen tres ritmos:</p>
      <ul>
        <li><b>Regular:</b> ${M.RHYTHMS[0].text}. Tranquilo y constante, como una columnata o una cerca.</li>
        <li><b>Alternado:</b> ${M.RHYTHMS[1].text}: una aleta alta, luego una baja, con un hueco corto, luego uno largo.</li>
        <li><b>Progresivo:</b> ${M.RHYTHMS[2].text}, de ${f1(M.RHYTHMS[2].h(0))} a ${f1(M.RHYTHMS[2].h(M.FINS - 1))} unidades de alto, con los huecos también ensanchándose. El pulso se acelera o va creciendo, y lleva el ojo en una dirección.</li>
      </ul>
      <p>En 3D los intervalos son espacio vacío real, así que el ritmo tiene tanto que ver con el espacio desocupado entre unidades como con las unidades mismas. Al caminar frente a una hilera de formas, el espectador también siente el ritmo en el tiempo.</p>
      <p>La repetición también es un método de trabajo: módulos vaciados de un mismo molde, la misma unión en toda la obra, una tira doblada de cincuenta maneras. Construye unidad a bajo costo, y las variaciones dentro de ella se vuelven el interés.</p>`,
    cam: { target: [ST.rhythm, 1.4, 0], az: -18, el: 16, dist: 44 }, lit: 'beat', look: {}, scene: 'rhythm',
    fig: "Doce aletas, tres ritmos",
  },
  {
    kicker: '2.3', title: "Movimiento", sub: "real e implícita",
    body: `
      <p class="lede">La escultura puede moverse de dos maneras: la obra misma puede moverse, o puede hacer que se mueva el ojo del espectador.</p>
      <ul>
        <li><b>Movimiento real:</b> las partes se mueven físicamente, impulsadas por el aire, el agua, un motor, el toque del espectador o la gravedad. La obra que se mueve se llama <b>cinética</b>. En la figura, el aspa roja gira sobre su eje, una vuelta cada ${M.VANE_T} segundos.</li>
        <li><b>Movimiento implícito:</b> la obra está quieta, pero sus líneas, bordes y secuencias llevan el ojo por un recorrido. En la figura, la rampa espiral azul da ${M.SPIRAL.turns} vueltas alrededor de una columna; el punto azul es tu ojo subiéndola.</li>
      </ul>
      <p>El movimiento implícito viene de diagonales y curvas (más que de verticales y horizontales), de una secuencia de formas que cambia paso a paso (un ritmo progresivo), de formas que se inclinan o parecen atrapadas a media acción, y de un recorrido que se enrolla o envuelve de modo que el espectador debe caminar alrededor para seguirlo.</p>
      <p>El movimiento en 3D siempre incluye el del propio espectador: una obra de bulto redondo se ve caminando, y cada paso cambia lo que se ve. Es una razón por la que las Selected Works de 3D piden dos vistas de cada obra.</p>`,
    cam: { target: [ST.movement, 2.6, 0], az: -10, el: 14, dist: 40 }, lit: 'vane', look: {}, scene: 'movement',
    fig: "Un aspa que gira, una espiral que guía",
  },
  {
    kicker: '2.4', title: "Proporción", sub: "partes medidas entre sí y respecto al todo",
    body: `
      <p class="lede">La <b>proporción</b> es la relación entre los tamaños dentro de una obra: la altura de una parte respecto a su ancho, una cabeza respecto a un cuerpo, una base respecto a lo que carga.</p>
      <p>En la figura, un bloque rojo conserva su ancho (digamos 1) mientras su altura recorre cuatro razones junto a un cubo azul del mismo ancho:</p>
      <ul>
        ${M.RATIOS.map(r => `<li><b>${r.name}</b>: altura de ${f2(r.r)} × el ancho.</li>`).join('')}
      </ul>
      <p>El mismo bloque se lee distinto en cada razón: un cubo es estable e inerte; un bloque del doble de alto que de ancho se yergue; con el triple de alto se vuelve un pilar esbelto. La <b>proporción áurea</b>, (1 + √5) ÷ 2 ≈ ${f2(M.PHI)}, es una proporción que los diseñadores han usado y discutido durante mucho tiempo; es una elección, no una regla.</p>
      <p>En 3D, la proporción tiene tres dimensiones: una forma puede ser alta y delgada vista de frente y ancha vista de lado. Revisa la proporción desde más de una vista.</p>
      <p>La proporción exagerada o distorsionada también es una herramienta: agrandar una parte (las manos, un asa, una base) la vuelve el tema.</p>`,
    cam: { target: [ST.proportion, 2.4, 0], az: -16, el: 14, dist: 34 }, lit: 'block', look: {}, scene: 'proportion',
    fig: "Un ancho, cuatro alturas",
  },
  {
    kicker: '2.5', title: "Balanza", sub: "tamaño frente al cuerpo, y la ley del cuadrado-cubo",
    body: `
      <p class="lede">La <b>escala</b> es el tamaño respecto a otra cosa, y para la escultura esa cosa suele ser el cuerpo humano. La proporción está dentro de la obra; la escala es la obra frente al espectador.</p>
      <p>Una pieza que sostienes en la mano, una junto a la que te paras y una por la que caminas por debajo son experiencias distintas aun con las mismas proporciones. En la figura, un espectador de ${M.HUMAN} m está junto a la obra.</p>
      <p><b>De la maqueta al monumento.</b> Una <b>maqueta</b> es un modelo pequeño de una obra planeada. Ampliarla multiplica sus dimensiones de manera desigual: las longitudes por el factor de escala <i>k</i>, las superficies por <i>k</i>², el volumen (y, en el mismo material, el peso) por <i>k</i>³. Esta es la <b>ley del cuadrado-cubo</b>. La figura amplía ×${K} una maqueta sólida inventada de ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm que pesa ${Q.kg} kg:</p>
      ${scaleTable}
      <p>Así que ${K} veces más alto son ${K * K} veces más superficie que lijar, pintar o patinar y ${n0(K ** 3)} veces el peso que cargar. Una pata delgada que sostiene la maqueta no sostendrá el monumento: el peso crece por ${n0(K ** 3)} mientras que la sección transversal de la pata, que es la que sostiene, crece solo por ${K * K}. Las obras grandes se vacían, se construyen sobre una armadura o se rediseñan, en vez de simplemente ampliarse.</p>`,
    cam: { target: [ST.scale, 3.2, 0], az: -12, el: 10, dist: 36 }, lit: 'maq', look: {}, scene: 'scale',
    fig: "Una maqueta ampliada ×10",
  },
  {
    kicker: '2.6', title: "Equilibrio visual", sub: "simétrico, asimétrico y radial",
    body: `
      <p class="lede">El <b>equilibrio</b> es la sensación de balance entre las partes: ningún lado parece más pesado que el otro. En 3D es a la vez visual y físico; esta página trata el visual.</p>
      <p>En la figura, las mismas siete formas se reacomodan alrededor de un eje azul:</p>
      <ul>
        <li>Equilibrio <b>simétrico</b> (formal): ${M.BAL[0].text}. Estable, tranquilo, formal.</li>
        <li>Equilibrio <b>asimétrico</b> (informal): ${M.BAL[1].text}. Aquí la forma roja grande está cerca del eje en un lado y varias formas pequeñas están más lejos en el otro: un peso grande cerca del centro equilibra pesos pequeños lejos de él, como en un sube y baja.</li>
        <li>Equilibrio <b>radial</b>: ${M.BAL[2].text}, como rayos o pétalos. En bulto redondo se lee igual desde muchos lados.</li>
      </ul>
      <p>El <b>peso visual</b> no es solo tamaño. Una parte se ve más pesada si es más oscura, de color más saturado, más densa, más texturizada, más compleja o está aislada. Una forma roja pequeña puede equilibrar una grande y pálida.</p>
      <p>Una escultura tiene un equilibrio desde cada lado. Gira la obra (o camina alrededor de ella) y revisa cada vista.</p>`,
    cam: { target: [ST.balance, 1.6, 0], az: -10, el: 30, dist: 50 }, lit: 'lead', look: {}, scene: 'balance',
    fig: "Siete formas, tres equilibrios",
  },
  {
    kicker: '2.7', title: "Equilibrio físico: el móvil", sub: "peso por distancia, a ambos lados",
    body: `
      <p class="lede">Una escultura colgante se equilibra cuando el efecto de giro del peso de un lado iguala el efecto de giro del otro. Cada efecto de giro (un <b>momento de fuerza</b>) es el peso × la distancia al punto de suspensión.</p>
      <p>En la figura (pesos inventados), un peso azul de ${MB.m1} g cuelga a ${MB.d1} cm a la izquierda del pivote. El peso rojo de ${MB.m2} g empieza a ${MB.from} cm a la derecha y se desliza hacia afuera:</p>
      <ul>
        <li>izquierda: ${MB.m1} g × ${MB.d1} cm = ${n0(M.torque(MB.m1, MB.d1))} g·cm;</li>
        <li>derecha a ${MB.from} cm: ${MB.m2} g × ${MB.from} cm = ${n0(M.torque(MB.m2, MB.from))} g·cm, muy poco, y la barra se inclina a la izquierda;</li>
        <li>derecha a ${n0(M.MOB_BAL)} cm: ${MB.m2} × ${n0(M.MOB_BAL)} = ${n0(M.torque(MB.m2, M.MOB_BAL))} g·cm, y la barra queda nivelada.</li>
      </ul>
      <p>La regla: <i>m</i>₁<i>d</i>₁ = <i>m</i>₂<i>d</i>₂, así que el punto de equilibrio es <i>d</i>₂ = <i>m</i>₁<i>d</i>₁ ÷ <i>m</i>₂. Una parte ligera debe ir más lejos; una parte tres veces más ligera se sitúa tres veces más lejos. Un móvil de varios niveles se equilibra de abajo hacia arriba: cada barra inferior, con todo lo que cuelga de ella, se vuelve un solo peso en la barra de arriba.</p>
      <p>El equilibrio físico también es el equilibrio asimétrico hecho literal: el móvil de la figura es disparejo y está nivelado.</p>`,
    cam: { target: [ST.mobile + 0.8, 4.2, 0], az: 0, el: 6, dist: 38 }, lit: 'm2', look: {}, scene: 'mobile',
    fig: "Momentos iguales, la barra nivelada",
  },
  {
    kicker: '2.8', title: "Centro de masa sobre la base", sub: "por qué una obra de pie se sostiene, o se vuelca",
    body: `
      <p class="lede">Una escultura exenta se mantiene en pie mientras su <b>centro de masa</b>, el punto donde puede considerarse que actúa todo su peso, quede sobre su base. Cuando pasa del borde de la base, la obra se vuelca.</p>
      <p>En la figura (masas inventadas), un poste de ${T.post} kg está sobre una base de ${2 * T.edge} cm de ancho, centrado en ella. Un brazo rojo, de ${T.perCm} kg por cm, crece hacia la derecha desde la parte superior. El punto azul es el centro de masa, con una plomada hasta el piso. Su distancia a la línea central es el promedio de las posiciones de las partes ponderado por sus masas:</p>
      <p style="text-align:center"><i>x</i> = (${T.post} × 0 + ${T.perCm}<i>L</i> × <i>L</i>/2) ÷ (${T.post} + ${T.perCm}<i>L</i>)</p>
      <ul>
        <li>brazo de ${T.from} cm: <i>x</i> = ${comAt(T.from)} cm, bien dentro del borde de ${T.edge} cm;</li>
        <li>brazo de ${n0(MIDL)} cm: <i>x</i> = ${comAt(MIDL)} cm, todavía en pie;</li>
        <li>brazo de ${n0(M.TIP_L)} cm: <i>x</i> = ${comAt(M.TIP_L)} cm, justo sobre el borde. Un poco más largo y se vuelca.</li>
      </ul>
      <p>Soluciones de taller, todas las cuales regresan el centro de masa sobre la base o ensanchan la base debajo de él: una base más ancha o más pesada, un contrapeso del lado opuesto, un material más pesado abajo y uno más ligero arriba, un anclaje oculto atornillado al piso.</p>
      <p>Un voladizo que parece imposible es un efecto visual fuerte precisamente porque los espectadores intuyen dónde está el peso.</p>`,
    cam: { target: [ST.tip + 1.0, 2.4, 0], az: -8, el: 8, dist: 34 }, lit: 'com', look: {}, scene: 'tip',
    fig: "El centro de masa llega al borde",
  },
  {
    kicker: '2.9', title: "Énfasis y contraste", sub: "el punto focal, y qué lo produce",
    body: `
      <p class="lede">El <b>énfasis</b> hace dominante una parte: el punto focal al que el ojo va primero. El <b>contraste</b> es una fuerte diferencia entre partes, y es la manera habitual de crear énfasis.</p>
      <p>En la figura, ${M.FIELD.n * M.FIELD.n} cubos idénticos no le dan al ojo dónde descansar. Luego un cubo cambia, un contraste a la vez:</p>
      <ul>
        <li><b>color</b>: se vuelve rojo, y ya es el punto focal;</li>
        <li><b>tamaño</b>: crece ×${M.SIZE_K};</li>
        <li><b>forma</b>: se vuelve una esfera entre cubos.</li>
      </ul>
      <p>Cada contraste agregado refuerza el énfasis. Otros contrastes en 3D: valor (claro y oscuro), textura (pulida y rugosa), material (vidrio y piedra), opacidad y transparencia, masa y vacío, quietud y movimiento. La ubicación también crea énfasis: la parte más alta, más central o más aislada atrae el ojo.</p>
      <p>Un punto focal es claro; varios que compiten se anulan entre sí. Decide qué debe ver primero el espectador y deja que todo lo demás lo apoye.</p>`,
    cam: { target: [ST.emphasis, 0.8, 0], az: -18, el: 38, dist: 42 }, lit: 'focal', look: {}, scene: 'emphasis',
    fig: "Un cubo entre veinticinco",
  },
  {
    kicker: '2.10', title: "Conexión", sub: "cómo se unen y se relacionan las partes",
    body: `
      <p class="lede">La <b>conexión</b> es cómo las partes de una obra se unen o se relacionan entre sí: físicamente, donde se encuentran, y visualmente, donde el ojo las enlaza.</p>
      <p>En la figura, una barra y un bloque azul se relacionan de cuatro maneras, por turnos; el rojo marca la conexión:</p>
      <ul>
        ${M.JOINS.map(j => `<li><b>${j.name}</b>: ${j.text}.</li>`).join('')}
      </ul>
      <p>Cada una dice algo distinto. Un hueco con bordes alineados es tenso y ligero; el contacto es un encuentro; la interpenetración hace de dos formas una; un puente agrega un tercer elemento que puede tener significado por sí mismo.</p>
      <p>La unión es parte de la obra. Una soldadura visible, una amarra, una clavija o una ranura es una decisión que lee el espectador; una oculta hace que las partes parezcan crecer juntas. Las rúbricas califican una idea relacionada, ‘Visual Relationships: connections between the visual components included in a student’s works of art and design’ (CED, rubric terminology), que en su nivel más fuerte llaman síntesis.</p>
      <p>Cómo se hacen realmente las uniones (ranuras, lengüetas, traslapes, clavijas, pegamento, soldaduras) está en el Capítulo 3.</p>`,
    cam: { target: [ST.connect, 1.6, 0], az: -16, el: 16, dist: 38 }, lit: 'joint', look: {}, scene: 'connect',
    fig: "Alineadas, en contacto, interpenetradas, unidas por un puente",
  },
  {
    kicker: '2.11', title: "Yuxtaposición", sub: "cosas distintas, lado a lado",
    body: `
      <p class="lede">La <b>yuxtaposición</b> es poner cosas diferentes una junto a otra para que la diferencia misma se vuelva el tema. Cada una hace más visible a la otra.</p>
      <p>En la figura, un cubo rojo está junto a, por turnos:</p>
      <ul>
        ${M.PAIRS.map(p => `<li><b>${p.name}</b>: ${p.text}.</li>`).join('')}
      </ul>
      <p>Dos cubos se dicen poco. Un cubo junto a una masa blanda hace que el cubo se vea más duro y la masa más suave. Haz pequeño el cubo y la masa se ve más grande de lo que es.</p>
      <p>Yuxtaposiciones comunes en el trabajo 3D: geométrico y orgánico, rugoso y pulido, pesado y ligero, natural y manufacturado, viejo y nuevo, un objeto encontrado y uno hecho, un material blando en una forma dura. La yuxtaposición se distingue del contraste por su énfasis: el contraste hace destacar una parte; la yuxtaposición pone dos cosas en diálogo, y el significado viene de la pareja.</p>`,
    cam: { target: [ST.juxta, 1.8, 0], az: -10, el: 12, dist: 38 }, lit: 'geo', look: {}, scene: 'juxta',
    fig: "Qué está junto a qué",
  },
  {
    kicker: '2.12', title: "Jerarquía", sub: "un orden de importancia",
    body: `
      <p class="lede">La <b>jerarquía</b> ordena las partes: cuál ve primero el espectador, cuál segundo y cuál al final. El énfasis elige un punto focal; la jerarquía ordena todo.</p>
      <p>En la figura, tres niveles suben en el orden en que los lee el ojo:</p>
      <ul>
        ${M.LEVELS.map(l => `<li><b>${l.name}</b> (${l.n}): ${l.text}.</li>`).join('')}
      </ul>
      <p>Las herramientas de la jerarquía son los demás principios: escala (lo más grande ocupa un rango más alto), posición (más alto, central, elevado sobre un escalón, más cerca del frente), contraste (la forma roja), aislamiento y detalle (la parte más trabajada ocupa el rango más alto). El escalón bajo la forma dominante funciona como un pedestal pequeño: elevar algo dice que importa.</p>
      <p>Revisa la jerarquía de una obra preguntando a un compañero dónde miró primero, segundo y tercero. Si la respuesta no es el orden que pretendías, cambia el tamaño, la posición o el contraste de las partes.</p>`,
    cam: { target: [ST.hierarchy, 2.0, 0], az: -14, el: 18, dist: 42 }, lit: 'dominant', look: {}, scene: 'hierarchy',
    fig: "Dominante, subdominante, subordinado",
  },
  {
    kicker: '2.13', title: "Los trece principios, como evidencia", sub: "lo que buscan la fila D y el criterio B",
    body: `
      <p class="lede">Los principios son un vocabulario para tomar decisiones. El portafolio califica las decisiones, como evidencia visual en la obra.</p>
      ${sumTable}
      ${q("Making work that shows visual evidence of skills is a goal of the AP 2-D Art and Design, AP 3-D Art and Design, and AP Drawing portfolios.", 'CED')}
      <p>La fila D de la Sustained Investigation, ${pc(M.ROW_D.weight)} de la sección, usa estas reglas de decisión:</p>
      ${q("Does the visual evidence include some works with good (proficient) skills? If no, award 1 point. If yes, move to criteria for score point 2. Does the visual evidence include some works with advanced (highly developed) skills? If no, award 2 points. If yes, move to criteria for score point 3. Does the visual evidence across all works include a range of good to advanced skills? If no, award 2 points. If yes, award 3 points.", "CED, rúbrica de la Sustained Investigation, fila D")}
      <p>La figura ilumina cada principio por turnos. En el taller, elige algunos para reforzar a propósito en cada pieza, y fotografía la obra para que se vea la evidencia.</p>`,
    cam: { target: [ST.summary, 1.2, 0], az: -8, el: 26, dist: 40 }, lit: 'current', look: {}, scene: 'summary',
    fig: "Trece principios",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const unity = s => M.unityStep(M.U(s, 'unity'));
const rh = s => M.RHYTHMS[M.rhythmAt(s).k];
const k = s => M.scaleK(M.U(s, 'scale'));
const d2 = s => M.mobD(M.U(s, 'mobile'));
const L = s => M.armL(M.U(s, 'tip'));
export const PLATES = {
  plinth0: { text: "El pedestal: el suelo sobre el que se alza la obra, y parte de la presentación de la obra.", facts: () => [["formas sobre él", `${M.COMPOSE.parts}`]] },
  col: { text: "La columna: la más alta, roja, en un extremo. Énfasis, por tamaño, color y posición a la vez.", facts: () => [['principle', 'emphasis']] },
  cubes: { text: "Tres cubos iguales con el mismo espaciado: repetición y un ritmo regular.", facts: () => [['units', `${M.COMPOSE.cubes}`], ['principle', 'repetition']] },
  plane: { text: "Un plano apoyado sobre los cubos, que carga la esfera: el equilibrio de la composición.", facts: () => [['principle', 'balance']] },
  ball: { text: "La esfera: una forma redonda entre formas rectas, y un peso en el extremo del plano.", facts: () => [['principle', "equilibrio, contraste"]] },
  units: { text: "Nueve unidades en una cuadrícula. Sus alturas y ángulos varían; la cuadrícula las mantiene juntas hasta que se rompe.", facts: s => [['now', unity(s)], ['units', `${M.UNITY.n}`]] },
  accent: { text: "La unidad más variada: la más alta y la más girada. Aquí la variedad es más fuerte.", facts: () => [['height', `${f1(Math.max(...M.UNITY.h))} (base ${f1(M.UNITY.base)})`]] },
  caps: { text: "La tapa compartida: un elemento que tienen todas las unidades. Mientras permanece, las unidades variadas se siguen leyendo como una sola obra.", facts: s => [['now', unity(s)]] },
  fins: { text: "Doce aletas: una unidad, repetida. Sus alturas e intervalos marcan el ritmo.", facts: s => [['rhythm', rh(s).name], ['', rh(s).text]] },
  beat: { text: "El pulso: donde está el ojo al recorrer la hilera.", facts: s => [['rhythm', rh(s).name]] },
  intervals: { text: "Los intervalos: los espacios vacíos entre unidades, tan parte del ritmo como las aletas.", facts: s => { const l = M.LAYOUTS[M.rhythmAt(s).k]; return [["primer hueco", f2(l[1].x - l[0].x)], ["último hueco", f2(l[M.FINS - 1].x - l[M.FINS - 2].x)]]; } },
  vane: { text: `El aspa: movimiento real. La obra cinética se mueve físicamente, aquí una vuelta cada ${M.VANE_T} segundos.`, facts: () => [["una vuelta", `${M.VANE_T} s`], ['kind', "real (cinético)"]] },
  spiral: { text: "La rampa espiral: movimiento implícito. Nada se mueve, pero la curva lleva el ojo hacia arriba y alrededor.", facts: () => [['turns', `${M.SPIRAL.turns}`], ['kind', 'implied']] },
  block: { text: "El bloque: un ancho, cuatro alturas. La proporción es la razón, no el tamaño.", facts: s => [["altura : ancho", `${f2(M.propAt(s).r)} : 1`]] },
  ref: { text: "Un cubo del mismo ancho: la referencia 1 : 1.", facts: () => [['ratio', '1 : 1']] },
  maq: { text: "La maqueta ampliada. La longitud crece por k, la superficie por k², el volumen y el peso por k³.", facts: s => { const S = M.scaled(k(s)); return [['k', f1(k(s))], ['height', `${f2(S.h)} m`], ['surface', `${f2(S.area)} m²`], ['weight', `${n0(S.kg)} kg`]]; } },
  orig: { text: `La maqueta: un estudio sólido inventado, de ${n0(100 * Q.h)} × ${n0(100 * Q.w)} × ${n0(100 * Q.d)} cm.`, facts: () => [['height', `${n0(100 * Q.h)} cm`], ['weight', `${Q.kg} kg`]] },
  viewer: { text: "Un espectador: el cuerpo frente al que se mide toda obra.", facts: () => [['height', `${M.HUMAN} m`]] },
  forms: { text: "Seis formas más pequeñas, reacomodadas alrededor del eje.", facts: s => [['now', M.BAL[M.balAt(s).k].name]] },
  lead: { text: "La forma más grande: la parte de aspecto más pesado, que las demás equilibran.", facts: s => [['now', M.BAL[M.balAt(s).k].name], ['', M.BAL[M.balAt(s).k].text]] },
  axis: { text: "El eje de equilibrio: la línea respecto a la cual se equilibran los pesos visuales.", facts: () => [['kinds', "simétrico, asimétrico, radial"]] },
  beam: { text: "La barra cuelga de un pivote. Está nivelada cuando los momentos de ambos lados son iguales.", facts: s => [['left', `${n0(M.torque(MB.m1, MB.d1))} g·cm`], ['right', `${n0(M.torque(MB.m2, d2(s)))} g·cm`]] },
  m1: { text: `El peso fijo, un valor inventado de ${MB.m1} g a ${MB.d1} cm.`, facts: () => [['torque', `${MB.m1} × ${MB.d1} = ${n0(M.torque(MB.m1, MB.d1))} g·cm`]] },
  m2: { text: "El peso deslizante: más ligero, así que debe colgar más lejos.", facts: s => [['distance', `${f1(d2(s))} cm`], ['torque', `${n0(M.torque(MB.m2, d2(s)))} g·cm`], ["equilibra a", `${n0(M.MOB_BAL)} cm`]] },
  post: { text: "El poste y su base. El borde de la base es el límite que el centro de masa no debe pasar.", facts: () => [['post', `${T.post} kg`], ["borde de la base", `a ${T.edge} cm del centro`]] },
  arm: { text: "El brazo, que crece hacia afuera y lleva consigo el centro de masa.", facts: s => [['length', `${f1(L(s))} cm`], ['mass', `${f2(T.perCm * L(s))} kg`]] },
  com: { text: "El centro de masa, con su plomada. Sobre la base, la obra se sostiene; más allá del borde, se vuelca.", facts: s => [["desde el centro", `${f1(M.comX(L(s)))} cm`], ['edge', `${T.edge} cm`], ["se vuelca más allá de", `${n0(M.TIP_L)} cm de brazo`]] },
  field: { text: "El campo: cubos idénticos, sin contraste, sin punto focal.", facts: () => [['cubes', `${M.FIELD.n * M.FIELD.n}`]] },
  focal: { text: "El punto focal: el único cubo que difiere, primero por el color, luego por el tamaño, luego por la forma.", facts: s => [['now', M.emphStep(M.U(s, 'emphasis'))]] },
  partA: { text: "La barra: la parte que se mueve al encuentro del bloque.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name]] },
  partB: { text: "El bloque: la segunda parte.", facts: () => [["maneras de relacionarse", `${M.JOINS.length}`]] },
  joint: { text: "La conexión: una costura donde las partes se tocan o se interpenetran, un tramo donde las une un puente.", facts: s => [['now', M.JOINS[M.joinAt(s).k].name], ['', M.JOINS[M.joinAt(s).k].text]] },
  geo: { text: "El cubo: geométrico. Junto a una masa orgánica se ve más duro y más exacto.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  organic: { text: "La masa orgánica: irregular y redondeada, lo opuesto del cubo.", facts: s => [['pairing', M.PAIRS[M.juxAt(s).k].name]] },
  dominant: { text: "La forma dominante: la más grande, elevada, central y roja. Se ve primero.", facts: () => [['level', "1 de 3"]] },
  subdominant: { text: "Las formas subdominantes: de tamaño mediano, junto a la dominante. Se ven en segundo lugar.", facts: () => [['level', "2 de 3"], ['forms', `${M.LEVELS[1].n}`]] },
  subordinate: { text: "Las formas subordinadas: pequeñas, bajas, en los bordes. Se ven al final.", facts: () => [['level', "3 de 3"], ['forms', `${M.LEVELS[2].n}`]] },
  pedestals: { text: "Los trece principios en el orden del CED.", facts: () => [['principles', `${M.PRINCIPLES.length}`]] },
  current: { text: "El principio iluminado ahora.", facts: s => { const p = M.PRINCIPLES[M.sumAt(s).k]; return [['principle', p.name], ["qué es", p.gloss], ["en 3D", p.how]]; } },
};
