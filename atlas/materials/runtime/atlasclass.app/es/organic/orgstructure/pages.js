// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Estructura y enlace", sub: "el carbono, dibujado de cuatro maneras",
    body: `
      <p class="lede">La química orgánica es la química de los compuestos del carbono. El carbono forma cuatro enlaces, consigo mismo tan fácilmente como con cualquier otro átomo, así que construye cadenas, ramificaciones y anillos de cualquier tamaño.</p>
      <p>La mayor parte de una molécula es un esqueleto de carbono e hidrógeno que hace poco. La parte reactiva es el <b>grupo funcional</b>: un doble enlace, un oxígeno, un nitrógeno, un halógeno. Las moléculas con el mismo grupo reaccionan de la misma manera, así que el curso se organiza por grupos.</p>
      <p>La figura recorre ${M.GROUPS.length} moléculas pequeñas, cada una con su grupo en la nube roja.</p>
      <p>Este capítulo trata de cómo se dibujan las moléculas orgánicas, por qué los enlaces del carbono apuntan como apuntan, la carga formal y la resonancia (el primer uso de las flechas curvas), los grupos funcionales y las fuerzas entre moléculas que determinan los puntos de ebullición.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "Grupos funcionales, una molécula a la vez",
  },
  {
    kicker: '1.1', title: "Cómo se dibujan las moléculas orgánicas", sub: "Lewis, condensada y esquelética",
    body: `
      <p class="lede">Las moléculas orgánicas son demasiado grandes para dibujar cada átomo cada vez. Los químicos dibujan el esqueleto de carbono y dejan que el lector complete los hidrógenos.</p>
      <p>La molécula es el pentan-1-ol, ${M.PENTANOL.formula}. Tres maneras de dibujarlo:</p>
      <ul>
        <li><b>Estructura de Lewis</b>: cada átomo, cada enlace, cada par libre.</li>
        <li><b>Fórmula condensada</b>: ${M.PENTANOL.condensed}. Cada carbono se escribe con sus hidrógenos, de izquierda a derecha.</li>
        <li><b>Estructura esquelética (de líneas y ángulos)</b>: una línea en zigzag. Cada vértice y cada extremo de línea es un carbono. Los hidrógenos sobre carbono no se dibujan; cada carbono tiene los que necesita para completar cuatro enlaces. Los átomos distintos de C y H, y el H que llevan, siempre se dibujan.</li>
      </ul>
      <p>El zigzag no es solo una convención de dibujo: es la forma real. Cada carbono es tetraédrico, 109.5°, así que una cadena estirada corre en zigzag, como lo muestra la figura cuando las esferas se desvanecen.</p>
      <p><b>Cómo leer una estructura esquelética.</b> Un vértice con dos líneas es un CH<sub>2</sub>, un extremo de línea es un CH<sub>3</sub>, tres líneas se juntan en un CH y cuatro en un C sin hidrógenos.</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "Pentan-1-ol, en esferas y varillas y en forma esquelética",
  },
  {
    kicker: '1.2', title: "Hibridación y forma", sub: "sp³, sp², sp",
    body: `
      <p class="lede">El carbono tiene dos tipos de orbital de valencia, 2s y 2p, y sin embargo los cuatro enlaces del metano son idénticos y apuntan a los vértices de un tetraedro. Los orbitales se mezclan: se <b>hibridan</b>.</p>
      <p>Un carbono con cuatro grupos a su alrededor usa cuatro orbitales <b>sp³</b>, separados 109.5°. Con tres grupos usa tres orbitales <b>sp²</b> en un plano, separados 120°, y conserva un orbital p en ángulo recto con el plano. Con dos grupos, dos orbitales <b>sp</b>, separados 180°, y dos orbitales p.</p>
      <p>Los orbitales híbridos se traslapan de frente para formar <b>enlaces σ</b>. Los orbitales p sobrantes de átomos vecinos se traslapan lado a lado para formar <b>enlaces π</b> (lóbulos azules y rojos). Un doble enlace es un σ y un π; un triple enlace, un σ y dos π.</p>
      <table class="data">
        <tr><th>molécula</th><th>carbono</th><th>forma, ángulo</th><th>enlace C–C</th><th>longitud (pm)</th><th>energía (kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>Más enlaces entre los mismos dos carbonos: más cortos y más fuertes. Un enlace π es más débil que un enlace σ, sin embargo: ${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol, menos de lo que sumaría otro enlace σ. Los electrones π expuestos son lo que atacan la mayoría de las reacciones de los alquenos.</p>
      <p>Los carbonos del etano giran libremente alrededor de su enlace σ. Girar el eteno rompería el traslape π, así que su doble enlace lo mantiene plano.</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "Enlaces sencillos, dobles y triples",
  },
  {
    kicker: '1.3', title: "Carga formal y resonancia", sub: "las primeras flechas curvas",
    body: `
      <p class="lede">Algunas moléculas no se pueden dibujar con una sola estructura de Lewis. Los dos enlaces C–O del acetato tienen la misma longitud, ${M.ACETATE_CO.real} pm, entre la de un enlace sencillo C–O (${M.ACETATE_CO.single} pm en un alcohol) y la de un doble enlace C=O (${M.ACETATE_CO.double} pm en una cetona).</p>
      <p>La <b>carga formal</b> lleva la cuenta de los electrones:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>El oxígeno con enlace sencillo en el acetato: 6 − 6 − 1 = ${sgn(M.FC.Osingle)}. El del doble enlace: 6 − 4 − 2 = ${sgn(M.FC.Odouble)}. Patrones que vale la pena conocer: el carbono con tres enlaces y sin par libre es ${sgn(M.FC.Ccation)} (un carbocatión); el nitrógeno con cuatro enlaces es ${sgn(M.FC.Nammonium)}; el oxígeno con un enlace y tres pares libres es ${sgn(M.FC.Osingle)}.</p>
      <p>Las <b>estructuras de resonancia</b> difieren solo en dónde están los electrones; los átomos no se mueven. Una <b>flecha curva</b> muestra un par de electrones que se mueve: empieza en un par libre o en un enlace y apunta hacia donde termina el par. En la figura, un par libre del oxígeno de abajo se convierte en un enlace π, y el antiguo enlace π se convierte en un par libre del oxígeno de arriba.</p>
      <p>El ion real no es ninguna de las dos estructuras. Es el <b>híbrido de resonancia</b>: cada enlace C–O es de 1½ enlaces, y cada oxígeno lleva la mitad de la carga. Repartir una carga entre más átomos baja la energía: la resonancia estabiliza, un tema de cada capítulo que sigue.</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "Las dos estructuras de resonancia del acetato",
  },
  {
    kicker: '1.4', title: "Grupos funcionales", sub: "lo que hace una molécula, y su nombre",
    body: `
      <p class="lede">Un grupo funcional es un conjunto de átomos que se comporta igual sin importar el esqueleto que lo lleve. Aprende los grupos y una molécula que nunca has visto te resultará en gran parte conocida.</p>
      <table class="data">
        <tr><th>grupo</th><th>átomos</th><th>ejemplo</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>Tres cosas que notar:</p>
      <ul>
        <li>El <b>carbonilo</b>, C=O, está en cinco de ellos: aldehídos, cetonas, ácidos carboxílicos, ésteres y amidas. Lo que haya además en el carbono carbonílico decide cuál es.</li>
        <li>Un <b>alcohol</b> tiene el OH en un carbono sp³. El OH en un anillo de benceno es un fenol; el OH en un carbono carbonílico es un ácido carboxílico. Cada uno se comporta distinto.</li>
        <li>Los alcoholes y los haluros de alquilo se clasifican por su carbono: <b>primario</b> (1°, enlazado a otro carbono), <b>secundario</b> (2°, a dos) o <b>terciario</b> (3°, a tres).</li>
      </ul>
      <p>En los nombres IUPAC el grupo determina el sufijo: -ol, -al, -ona, ácido -oico, -oato, -amida, -nitrilo, -amina. Etan<b>ol</b>, etan<b>al</b>, propan<b>ona</b>.</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "Doce grupos funcionales",
  },
  {
    kicker: '1.5', title: "Fuerzas entre moléculas", sub: "por qué un alcohol hierve tan alto",
    body: `
      <p class="lede">Estas cinco moléculas tienen casi la misma masa molar, ${B('pentane').M} o ${B('butanol').M} g/mol. Sus puntos de ebullición abarcan más de ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C.</p>
      <ul>
        <li>Las fuerzas de <b>dispersión de London</b> actúan entre todas las moléculas y crecen con el área de contacto. El pentano (${B('pentane').bp} °C) es largo y toca a sus vecinas a lo largo de toda su longitud; el 2,2-dimetilpropano (${B('neopentane').bp} °C), con la misma fórmula, es una bola compacta.</li>
        <li>Las fuerzas <b>dipolo–dipolo</b> se suman a ellas en las moléculas polares. Los enlaces C–O del éter dietílico son polares, y sin embargo hierve a ${B('ether').bp} °C, cerca del pentano: no puede formar puentes de hidrógeno consigo mismo.</li>
        <li>Los <b>puentes de hidrógeno</b> se forman entre un H unido a O, N o F y un par libre de otro O, N o F. El butan-1-ol, isómero de un éter, hierve a ${B('butanol').bp} °C: ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C más, solo por su O–H.</li>
      </ul>
      <p>Las mismas fuerzas deciden la solubilidad: “lo semejante disuelve a lo semejante”. Los alcoholes y los ácidos pequeños se mezclan con agua por puentes de hidrógeno; una cola larga de hidrocarburo no. En una cadena recta, cada CH<sub>2</sub> adicional sube el punto de ebullición unos 30 °C y baja la solubilidad en agua.</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "Puntos de ebullición de cinco isómeros y casi isómeros",
  },
];

export const PLATES = {
  molecule: { text: "Una molécula pequeña con un grupo funcional. El resto es un esqueleto de carbono con hidrógenos, que casi siempre va de acompañante.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "El grupo funcional: los átomos cuyos enlaces son polares o débiles (π), así que ahí es donde ocurren las reacciones.", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "El pentan-1-ol dibujado completo y luego como estructura esquelética: los carbonos se vuelven vértices y los hidrógenos sobre carbono se sobreentienden.", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "El grupo hidroxilo. Los heteroátomos (que no son C ni H), y los hidrógenos que llevan, siempre se escriben.", facts: () => [['group', "alcohol, −OH"], ["carbono en el que está", "primario (1°)"]] },
  ethane: { text: "Etano: dos carbonos sp³ unidos por un enlace σ. El grupo metilo de la derecha gira libremente alrededor de él.", facts: () => [['C–C', `${H('ethane').len} pm, ${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "Eteno: dos carbonos sp², los seis átomos en un mismo plano.", facts: () => [['C=C', `${H('ethene').len} pm, ${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "Etino: dos carbonos sp en línea recta.", facts: () => [['C≡C', `${H('ethyne').len} pm, ${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "El enlace π del eteno: un orbital p en cada carbono, traslapándose lado a lado por encima y por debajo del plano molecular. Torcer la molécula los separaría.", facts: () => [["enlaces σ", '5'], ["Enlaces π", '1']] },
  pi2: { text: "Los dos enlaces π del etino, en ángulo recto entre sí, envuelven el eje C–C en un cilindro de densidad electrónica.", facts: () => [["enlaces σ", '3'], ["Enlaces π", '2']] },
  acetate: { text: "El ion acetato, la base conjugada del ácido acético. Sus dos oxígenos son equivalentes en el ion real.", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["órdenes de enlace C–O", o.map(x => x.toFixed(2)).join(' and ')], ["C–O medido", `${M.ACETATE_CO.real} pm, ambos`]]; } },
  charge: { text: "La carga −1. En cada estructura de resonancia está en el oxígeno con enlace sencillo; en el híbrido está mitad en cada uno.", facts: () => [["O con enlace sencillo", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["O con enlace doble", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "Dos flechas curvas: un par libre del oxígeno cargado se convierte en un enlace π C=O, y el antiguo enlace π se convierte en un par libre del otro oxígeno. Los átomos se quedan quietos; solo se mueven los electrones.", facts: () => [['tail', "donde empieza el par: un par libre o un enlace"], ['head', "donde termina el par"]] },
  bars: { text: "Puntos de ebullición normales a 1 atm. Los tres isómeros C₅H₁₂ difieren solo en su forma; los dos últimos son isómeros, C₄H₁₀O.", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "La molécula mostrada sobre la gráfica y su punto de ebullición.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["punto de ebullición", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "Cada molécula por turno: ramificada, recta, polar sin O–H y con O–H.", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["masa molar", `${b.M} g/mol`]]; } },
};
