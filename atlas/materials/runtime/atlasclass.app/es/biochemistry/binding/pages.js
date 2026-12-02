// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Función de las proteínas", sub: "uniendo oxígeno, una subunidad a la vez",
    body: `
      <p class="lede">Casi todo lo que hacen las proteínas empieza con una unión: una molécula encaja en un sitio y la proteína la sujeta, la mueve o la cambia. El transporte de oxígeno muestra la unión con la mayor claridad.</p>
      <p>La figura grafica qué tan llenas están dos proteínas que unen oxígeno a medida que sube la presión de oxígeno. La <b>mioglobina</b> (azul) almacena oxígeno en el músculo; es una sola cadena con un solo hemo. La <b>hemoglobina</b> (roja) transporta oxígeno en los glóbulos rojos; son cuatro cadenas, cada una con un hemo, y sus subunidades se comunican entre sí.</p>
      <p>Esa comunicación le da a la hemoglobina su curva en forma de S, y esa forma es lo que le permite tomar oxígeno en los pulmones y soltar buena parte de él en los tejidos.</p>
      <p>Este capítulo construye la idea paso a paso: un sitio de unión y su constante de disociación; por qué una proteína con un solo sitio no puede entregar bien; cómo cuatro subunidades alternan entre un estado de baja afinidad y otro de alta afinidad; cómo medir la cooperatividad; y cómo el ácido, el CO<sub>2</sub>, el BPG, el monóxido de carbono y un solo aminoácido cambiado actúan a través de ese interruptor.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "Dos maneras de unir oxígeno",
  },
  {
    kicker: '2.1', title: "Un sitio de unión", sub: "la constante de disociación y la hipérbola",
    body: `
      <p class="lede">Una proteína P une un ligando L de forma reversible: P + L ⇌ PL. En el equilibrio, la constante de disociación <i>K</i><sub>d</sub> relaciona las tres concentraciones.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i> (theta) es la fracción de sitios de unión ocupados. Cuando [L] = <i>K</i><sub>d</sub>, <i>θ</i> = ½: <b><i>K</i><sub>d</sub> es la concentración de ligando que llena la mitad de los sitios</b>. Una <i>K</i><sub>d</sub> menor significa una unión más fuerte (mayor afinidad).</p>
      <p>La curva es una <b>hipérbola</b>. Primero sube con fuerza y luego se aplana al agotarse los sitios: pasar de la mitad a 90% de ocupación requiere nueve veces la <i>K</i><sub>d</sub>, y los últimos sitios solo se llenan con [L] muy alta.</p>
      <p><b>Ejemplo resuelto.</b> La proteína de la figura (hipotética) tiene <i>K</i><sub>d</sub> = ${K} µM. Con [L] = ${L4} µM, <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}: ${pc(M.theta(L4, K))} de los sitios están ocupados.</p>
      <p>Para un gas como el O<sub>2</sub>, la concentración se mide como presión parcial, <i>p</i>O<sub>2</sub>, y la presión de semisaturación se llama P<sub>50</sub>.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "Llenando un sitio",
  },
  {
    kicker: '2.2', title: "Almacenar oxígeno y transportarlo", sub: "por qué una hipérbola no puede entregar",
    body: `
      <p class="lede">Un transportador tiene que unir oxígeno donde abunda y soltarlo donde escasea. Un solo sitio con curva hiperbólica hace una cosa o la otra, pero no ambas.</p>
      <p>En los pulmones, la <i>p</i>O<sub>2</sub> es de unos ${O.lungs} torr (${f1(O.lungs * M.TORR_KPA)} kPa); en un tejido en reposo, de unos ${O.tissue} torr; en un músculo que trabaja intensamente puede bajar a ${O.exercise}.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th><i>θ</i> en los pulmones</th><th><i>θ</i> en el tejido</th><th>entregado</th></tr>
        <tr><td>mioglobina</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>hemoglobina</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>La mioglobina une tan fuerte que sigue casi llena en los tejidos y no entregaría casi nada. Eso le conviene a su función: guardar una reserva de oxígeno dentro de las células musculares y soltarla solo cuando el músculo queda muy escaso.</p>
      <p>La curva de la hemoglobina es <b>sigmoidea</b> (en forma de S) y tiene su mayor pendiente justo en el intervalo entre los tejidos y los pulmones. Sale de los pulmones ${pc(hbL)} llena y cede ${pc(hbL - hbT)} de su oxígeno en un tejido en reposo. En un músculo que trabaja, a ${O.exercise} torr, está llena solo ${pc(hbE)}, así que entrega ${pc(hbL - hbE)}: la parte empinada de la curva responde a la demanda de forma automática.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "Mioglobina y hemoglobina",
  },
  {
    kicker: '2.3', title: "Cooperatividad", sub: "cuatro subunidades, dos estados",
    body: `
      <p class="lede">Las cuatro subunidades de la hemoglobina cambian juntas entre dos formas. Que se una oxígeno a un hemo hace que los demás se unan con más facilidad: <b>cooperatividad positiva</b>.</p>
      <p>La hemoglobina es un tetrámero de dos cadenas α (${M.HB.alpha} residuos) y dos cadenas β (${M.HB.beta}), dispuestas como dos dímeros αβ. Cada cadena se pliega como la mioglobina y contiene un hemo: un ion Fe<sup>2+</sup> en un anillo de porfirina, que une una molécula de O<sub>2</sub>.</p>
      <ul>
        <li>El <b>estado T</b> (tenso) tiene baja afinidad. Lo estabilizan puentes salinos entre las subunidades y predomina cuando no hay oxígeno unido.</li>
        <li>El <b>estado R</b> (relajado) tiene alta afinidad. Cuando se une O<sub>2</sub>, el hierro se mueve al plano del anillo y arrastra consigo una histidina y su hélice. Eso tensa los puentes salinos del estado T; un dímero αβ gira unos 15° respecto al otro y todo el tetrámero pasa a R.</li>
      </ul>
      <p>En la figura, el primer O<sub>2</sub> se une con dificultad a una molécula en estado T; cuando se unen el segundo y el tercero, los dímeros giran y los hemos restantes, ya en R, se llenan rápido. Al salir el oxígeno ocurre lo contrario. El resultado es una curva plana a <i>p</i>O<sub>2</sub> baja, empinada en el medio y de nuevo plana cerca de la saturación.</p>
      <p>Dos modelos la describen: el modelo <b>concertado</b> (MWC), en el que las cuatro subunidades cambian a la vez, y el modelo <b>secuencial</b>, en el que cada subunidad cambia al unirse y empuja a sus vecinas. La hemoglobina se comporta en su mayor parte, aunque no a la perfección, como predice el modelo concertado.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "De T a R al unirse el oxígeno",
  },
  {
    kicker: '2.4', title: "Cómo medir la cooperatividad", sub: "la ecuación de Hill",
    body: `
      <p class="lede">La ecuación de Hill ajusta una curva de unión sigmoidea con un número adicional, el coeficiente de Hill <i>n</i><sub>H</sub>, y la convierte en una recta.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>Graficada así (un <b>diagrama de Hill</b>), la unión es una recta de pendiente <i>n</i><sub>H</sub> que cruza el cero en log P<sub>50</sub>.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: sin cooperatividad, una hipérbola. La mioglobina.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: cooperatividad positiva. La de la hemoglobina es de alrededor de ${O.n}.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: cooperatividad negativa; unir un ligando dificulta el siguiente.</li>
      </ul>
      <p><i>n</i><sub>H</sub> no puede ser mayor que el número de sitios (4 en la hemoglobina), y lo alcanzaría solo si los cuatro se unieran a la vez. ${O.n} indica una cooperatividad fuerte, pero no total. Los diagramas medidos de la hemoglobina se curvan hasta pendiente 1 en los extremos, donde la proteína está casi por completo en el estado T o en el R; la figura dibuja la recta de Hill idealizada.</p>
      <p><b>Ejemplo resuelto.</b> Aumentar la <i>p</i>O<sub>2</sub> diez veces multiplica <i>θ</i>/(1 − <i>θ</i>) por 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)} en la hemoglobina, pero solo por 10 en la mioglobina.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "El diagrama de Hill",
  },
  {
    kicker: '2.5', title: "Afinar la curva", sub: "H⁺, CO₂ y BPG",
    body: `
      <p class="lede">Las moléculas que se unen a otra parte de la hemoglobina, no al hemo, desplazan su curva. Son reguladores <b>alostéricos</b> y todos favorecen el estado T.</p>
      <p><b>El efecto Bohr.</b> Un tejido en actividad produce CO<sub>2</sub> y ácido. El H<sup>+</sup> protona algunas histidinas, que entonces forman puentes salinos del estado T; el CO<sub>2</sub> se une a los extremos amino de las cadenas como carbamato y añade más. Ambos reducen la afinidad y desplazan la curva a la derecha justo donde se necesita el oxígeno. En sangre completa, log P<sub>50</sub> aumenta alrededor de ${-M.BOHR.coef} por cada unidad que baja el pH:</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>A ${O.tissue} torr eso baja la hemoglobina de ${pc(hbT)} a ${pc(hbTlow)} de saturación: se libera ${pc(hbT - hbTlow)} más de su oxígeno, solo por el ácido.</p>
      <p><b>BPG.</b> El 2,3-bisfosfoglicerato se une en la cavidad central de la hemoglobina en estado T, entre las cadenas β, y la mantiene allí. Sin BPG, la P<sub>50</sub> de la hemoglobina es de unos ${M.STRIPPED} torr, demasiado fuerte para entregar nada. Los glóbulos rojos producen más BPG a gran altitud y desplazan la curva aún más a la derecha.</p>
      <p>La <b>hemoglobina fetal</b> tiene cadenas γ en lugar de β. Unen peor el BPG, así que la P<sub>50</sub> de la sangre fetal es de unos ${M.FETAL} torr frente a ${O.hbP50} de la madre: a ${O.tissue} torr, la hemoglobina fetal estaría ${pc(fetT)} llena donde la de la madre está ${pc(hbT)}, y el oxígeno pasa de la madre al feto a través de la placenta.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "La curva se desplaza a la derecha",
  },
  {
    kicker: '2.6', title: "Cuando la unión falla", sub: "monóxido de carbono y anemia falciforme",
    body: `
      <p class="lede">Como la función de la hemoglobina depende de dos estados y de un hemo, pequeños cambios en cualquiera de ellos causan un gran daño.</p>
      <p>El <b>monóxido de carbono</b> se une al hierro del hemo unas ${M.CO_X} veces más fuerte que el O<sub>2</sub>. Un hemo con CO empuja al resto del tetrámero hacia el estado R, de modo que los demás hemos retienen su oxígeno. La hemoglobina con CO transporta menos oxígeno y además libera menos del que lleva: su curva se desplaza a la izquierda y pierde su forma de S.</p>
      <p>La <b>anemia falciforme</b> se debe a un solo cambio en la cadena β: el residuo ${M.HB.sickle}, glutamato (con carga), se vuelve valina (no polar). En la desoxihemoglobina, la valina forma una zona hidrofóbica pegajosa que encaja en una cavidad de una molécula vecina. Las moléculas se enlazan en fibras largas que doblan los glóbulos rojos hasta darles forma de hoz rígida; estos bloquean los vasos pequeños y se destruyen antes de tiempo.</p>
      <p>Los portadores con una copia del alelo (rasgo falciforme) están casi sanos y resisten la malaria grave, por lo que el alelo es común donde hay malaria.</p>
      <p>Ambos casos muestran un tema de este capítulo: la función de una proteína viene de su forma y de las maneras en que esa forma puede cambiar.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "Los dos dímeros de la hemoglobina",
  },
];

export const PLATES = {
  hyper: { text: "La fracción de sitios ocupados al subir la concentración de ligando: una hipérbola que nunca llega del todo a 1.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: donde la curva cruza la mitad. Menor Kd, unión más fuerte.", facts: () => [["Kd (hipotética)", `${K} µM`]] },
  proteins: { text: "Diez moléculas de la proteína. En cada instante, una fracción θ de ellas tiene un ligando en el sitio.", facts: s => [['filled', `${Math.round(M.theta(M.kdL(s.c), K) * 10)} de 10`]] },
  ligand: { text: "El ligando, que va y viene. La unión es reversible: la misma molécula no se queda unida.", facts: () => [] },
  mb: { text: "Mioglobina: alta afinidad, hiperbólica. Casi llena a cualquier presión de oxígeno del cuerpo.", facts: () => [['P50', `${O.mbP50} torr`], ["θ a 30 torr", pc(mbT)]] },
  hb: { text: "Hemoglobina: menor afinidad, sigmoidea. Llena en los pulmones, casi a la mitad en los tejidos.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["θ a 30 torr", pc(hbT)]] },
  sites: { text: "Las dos presiones que importan: pulmones ricos en oxígeno y tejidos pobres en oxígeno.", facts: () => [['lungs', `${O.lungs} torr`], ["tejido en reposo", `${O.tissue} torr`], ["músculo en actividad", `${O.exercise} torr`]] },
  delivered: { text: "El oxígeno que la hemoglobina descarga en un viaje: su θ en los pulmones menos su θ en los tejidos.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "Un dímero αβ. Al pasar de T a R gira unos 15° respecto al otro dímero.", facts: s => [["O₂ unido", `${M.bound(s.c)} de 4`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "El otro dímero αβ. En la hemoglobina falciforme, cada cadena β tiene valina en lugar de glutamato en la posición 6.", facts: () => [["cadena α", `${M.HB.alpha} residues`], ["cadena β", `${M.HB.beta} residues`]] },
  oxygen: { text: "Cada O₂ se une a un hierro del hemo, que sigue siendo Fe²⁺. Cada uno que se une facilita el siguiente.", facts: s => [["unido ahora", `${M.bound(s.c)}`]] },
  hillMb: { text: "Mioglobina en un diagrama de Hill: pendiente 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "Hemoglobina en un diagrama de Hill: pendiente nH, que cruza el cero en log P50.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "Hemoglobina en sangre arterial, pH 7.4.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "La misma hemoglobina al bajar el pH. El H⁺ estabiliza el estado T, así que la curva se desplaza a la derecha.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["θ a 30 torr", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "Hemoglobina fetal (α₂γ₂): une débilmente el BPG, así que retiene el oxígeno con más fuerza que la de la madre.", facts: () => [['P50', `unos ${M.FETAL} torr`]] },
  tissueLine: { text: "Tejido en reposo, donde el desplazamiento importa más.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
