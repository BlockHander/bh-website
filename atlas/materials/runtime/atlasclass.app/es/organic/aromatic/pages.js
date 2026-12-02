// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const D = k => M.DIRECT.find(d => d.key === k);

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Compuestos conjugados y aromáticos", sub: "el benceno y sus reacciones",
    body: `
      <p class="lede">Cuando los orbitales p se alinean a lo largo de una cadena o alrededor de un anillo, sus electrones π se reparten entre todos ellos. Ese reparto, la <b>conjugación</b>, baja la energía. En el benceno llega más lejos: seis orbitales p en un anillo cerrado, seis electrones π compartidos por igual.</p>
      <p>La figura muestra los seis orbitales p del benceno y la nube π que forman, un anillo de densidad electrónica por encima y por debajo del hexágono plano. Los seis enlaces C–C tienen la misma longitud, 140 pm, entre la de un enlace sencillo y la de uno doble.</p>
      <p>Este capítulo trata de los dienos conjugados y la reacción de Diels–Alder, por qué el benceno es inusualmente estable, la regla que dice qué anillos son aromáticos y cómo reacciona el benceno: por sustitución, conservando su anillo, y no por adición.</p>`,
    cam: { target: [ST.benzene, -0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'pi', look: {}, scene: 'benzene',
    fig: "El sistema π del benceno",
  },
  {
    kicker: '8.1', title: "Dienos conjugados", sub: "y la reacción de Diels–Alder",
    body: `
      <p class="lede">En el buta-1,3-dieno los dos enlaces C=C están separados por un enlace sencillo, así que los cuatro orbitales p se traslapan. El dieno es más estable que dos dobles enlaces aislados, y reacciona como una sola unidad.</p>
      <p>Al <b>adicionar HBr</b> se forma un catión alílico, con su + compartido por dos carbonos, así que el bromuro puede enlazarse a cualquiera de los dos: <b>adición 1,2</b> o <b>adición 1,4</b>. A baja temperatura el producto 1,2 se forma más rápido (control cinético); a mayor temperatura, las adiciones se revierten y se acumula el producto 1,4, más estable, con el C=C más sustituido (control termodinámico).</p>
      <p>La <b>reacción de Diels–Alder</b> une un dieno y un alqueno (el <b>dienófilo</b>) en un ciclohexeno, en un solo paso: tres enlaces π se convierten en dos enlaces σ nuevos y un enlace π nuevo.</p>
      <ul>
        <li>El dieno debe estar en <b>s-cis</b>, con ambos extremos del mismo lado, como se dibuja.</li>
        <li>Es más rápida con un dienófilo pobre en electrones, uno que lleve C=O o C≡N.</li>
        <li>Ambos enlaces nuevos se forman en una misma cara de cada reactivo, así que los grupos que están en cis en el dienófilo permanecen en cis en el anillo.</li>
      </ul>`,
    cam: { target: [ST.da, 0.4, 0], az: 0, el: 10, dist: 22 }, lit: 'dienes', look: {}, scene: 'da',
    fig: "Una reacción de Diels–Alder",
  },
  {
    kicker: '8.2', title: "La estabilidad del benceno", sub: "más que tres dobles enlaces",
    body: `
      <p class="lede">Hidrogenar ciclohexeno a ciclohexano libera ${M.HH.cyclohexene} kJ/mol. Si el benceno fuera ciclohexa-1,3,5-trieno, con tres C=C aislados, liberaría el triple: ${M.expected()} kJ/mol.</p>
      <p>Solo libera ${M.HH.benzene} kJ/mol. El benceno parte ${M.resonance()} kJ/mol más abajo de lo esperado (la diferencia, en rojo): su <b>energía de resonancia</b>, o estabilización aromática.</p>
      <div class="eq">${tex(String.raw`3 \times ${M.HH.cyclohexene} - ${M.HH.benzene} = ${M.resonance()}\ \text{kJ/mol}`)}</div>
      <p>Las dos estructuras de Kekulé no son dos moléculas que se alternan: el benceno real es una sola estructura, con sus electrones π repartidos uniformemente alrededor del anillo.</p>
      <p>La estabilidad se nota en su química. El bromo se adiciona de inmediato a un alqueno, pero deja en paz al benceno a menos que haya un catalizador, e incluso entonces sustituye un H en lugar de adicionarse, porque adicionarse rompería el anillo aromático.</p>`,
    cam: { target: [ST.stab, 0.2, 0], az: 0, el: 6, dist: 42 }, lit: 'gap', look: {}, scene: 'stab',
    fig: "Calores de hidrogenación",
  },
  {
    kicker: '8.3', title: "Aromaticidad: la regla de Hückel", sub: "4n + 2 electrones π",
    body: `
      <p class="lede">Un anillo es <b>aromático</b> si es cíclico, plano, conjugado en todo su contorno (un orbital p en cada átomo del anillo) y contiene</p>
      <div class="eq">${tex(String.raw`4n + 2 \ \pi\ \text{electrons}`)}</div>
      <p>para un número entero <i>n</i> = 0, 1, 2…: es decir, 2, 6, 10, 14… Con 4<i>n</i> electrones π (4, 8…) un anillo plano es <b>antiaromático</b>, menos estable que una cadena abierta.</p>
      <p><b>Por qué.</b> El círculo de Frost da los niveles de energía π: dibuja el anillo como un polígono, con un vértice hacia abajo, dentro de un círculo; cada vértice es un nivel. Por debajo de la línea central, enlazante; por encima, antienlazante. El benceno, de seis miembros, tiene un nivel bajo y dos apareados: seis electrones los llenan exactamente. Los cuatro electrones del ciclobutadieno dejan dos desapareados en un par de niveles no enlazantes.</p>
      <p><b>Los iones y los heterociclos también cuentan.</b> El anión ciclopentadienilo tiene 6 electrones π y es aromático, y por eso el ciclopentadieno es inusualmente ácido (pKa de cerca de 16). En la piridina, el par libre del N apunta hacia afuera del anillo y no se cuenta; en el pirrol, el par libre del N forma parte de los seis.</p>`,
    cam: { target: [ST.huckel, 0.3, 0], az: 0, el: 6, dist: 36 }, lit: 'electrons', look: {}, scene: 'huckel',
    fig: "Anillos y sus círculos de Frost",
  },
  {
    kicker: '8.4', title: "Sustitución electrofílica aromática", sub: "se adiciona y luego devuelve el H",
    body: `
      <p class="lede">Los electrones π del benceno atacan a un electrófilo fuerte, E<sup>+</sup>. El anillo pierde brevemente su aromaticidad y luego la recupera al perder H<sup>+</sup>. En total: E sustituye a H.</p>
      <ol>
        <li><b>Ataque</b> (lento): un par π se enlaza al E<sup>+</sup>. Ese carbono se vuelve sp³ y el + se reparte entre los otros cinco: el <b>complejo σ</b> (ion arenio).</li>
        <li><b>Pérdida de H<sup>+</sup></b> (rápida): una base toma el H del carbono sp³ y regresa el anillo aromático.</li>
      </ol>
      <p>El electrófilo se produce a partir de los reactivos:</p>
      <ul>
        <li><b>Nitración</b>: HNO<sub>3</sub> + H<sub>2</sub>SO<sub>4</sub> → NO<sub>2</sub><sup>+</sup>.</li>
        <li><b>Halogenación</b>: Br<sub>2</sub> con FeBr<sub>3</sub>, o Cl<sub>2</sub> con FeCl<sub>3</sub>.</li>
        <li><b>Sulfonación</b>: SO<sub>3</sub> en H<sub>2</sub>SO<sub>4</sub>.</li>
        <li><b>Alquilación de Friedel–Crafts</b> (RCl, AlCl<sub>3</sub>): el carbocatión puede reordenarse, y el producto, más reactivo que el benceno, puede reaccionar otra vez.</li>
        <li><b>Acilación de Friedel–Crafts</b> (RCOCl, AlCl<sub>3</sub>): un ion acilio, que no se reordena; la cetona formada desactiva el anillo, así que se detiene en una.</li>
      </ul>`,
    cam: { target: [ST.eas, 0.2, 0], az: 0, el: 6, dist: 22 }, lit: 'sigma', look: {}, scene: 'eas',
    fig: "Nitración a través del complejo σ",
  },
  {
    kicker: '8.5', title: "Efectos de los sustituyentes", sub: "más rápido o más lento, y dónde",
    body: `
      <p class="lede">Un grupo que ya está en el anillo cambia dos cosas: qué tan rápido reacciona el anillo y adónde va el grupo nuevo.</p>
      <p><b>Activadores, orto/para</b>: grupos que dan electrones al anillo, mediante pares libres (–OH, –NH<sub>2</sub>, –OR) o por inducción (alquilo). Para el ataque en orto o para, una forma del complejo σ pone el + justo al lado del grupo, donde se estabiliza. Nitración del fenol: ${D('phenol').o}% orto, ${D('phenol').p}% para. Tolueno: ${D('toluene').o}% o, ${D('toluene').m}% m, ${D('toluene').p}% p.</p>
      <p><b>Desactivadores, meta</b>: grupos que sacan electrones (–NO<sub>2</sub>, –CHO, –COR, –CN, –CO<sub>2</sub>H, –SO<sub>3</sub>H). El ataque en orto o para pondría el + junto a un grupo que ya es pobre en electrones, así que meta gana por descarte. Nitrobenceno: ${D('nitrobenzene').m}% meta.</p>
      <p>Los <b>halógenos</b> son la excepción: sacan electrones por inducción, así que desactivan, pero sus pares libres aún dirigen a orto/para. Clorobenceno: ${D('chlorobenzene').o}% o, ${D('chlorobenzene').p}% p.</p>
      <p>Al planear una síntesis, el orden importa: para obtener m-bromonitrobenceno, primero se nitra y luego se broma.</p>`,
    cam: { target: [ST.direct, 0.2, 0], az: 0, el: 6, dist: 36 }, lit: 'split', look: {}, scene: 'direct',
    fig: "Adónde va la nitración",
  },
];

export const PLATES = {
  ring: { text: "Benceno: seis carbonos sp², cada uno con un H, en un hexágono plano.", facts: () => [['C–C', "140 pm, los seis"], ["electrones π", '6']] },
  porb: { text: "Los seis orbitales p, uno por carbono, todos paralelos.", facts: () => [] },
  pi: { text: "La nube π: seis electrones en anillos de densidad por encima y por debajo del plano.", facts: () => [] },
  dienes: { text: "Buta-1,3-dieno (extremos en rojo) y etileno (azul) cerrándose en ciclohexeno.", facts: s => [['now', M.DA.states[Math.round(M.daAt(M.tOf(s, 'da')).u)]], ["enlaces σ nuevos", '2']] },
  heats: { text: "Calor liberado cuando cada uno adiciona H₂ para formar ciclohexano, junto con lo que darían tres C=C aislados.", facts: () => M.STAB.map(b => [b.name, `${b.dH} kJ/mol`]) },
  benzenebar: { text: `Calor de hidrogenación del benceno: ${M.HH.benzene} kJ/mol.`, facts: () => [['expected', `${M.expected()} kJ/mol`]] },
  gap: { text: "La diferencia entre el calor esperado y el medido: la estabilización aromática del benceno.", facts: () => [["energía de resonancia", `${M.resonance()} kJ/mol`]] },
  m0: { text: "Ciclohexeno: un C=C.", facts: () => [['ΔH', `${M.HH.cyclohexene} kJ/mol`]] },
  m1: { text: "Ciclohexa-1,3-dieno: dos C=C conjugados.", facts: () => [['ΔH', `${M.HH.diene} kJ/mol`]] },
  m3: { text: "Benceno.", facts: () => [['ΔH', `${M.HH.benzene} kJ/mol`]] },
  hring: { text: "Benceno: seis orbitales p, seis electrones π. Aromático.", facts: () => [["4n + 2", "n = 1"]] },
  cyclobutadiene: { text: "Ciclobutadieno: cuatro electrones π. Antiaromático, y demasiado inestable para conservarse.", facts: () => [["electrones π", '4']] },
  cp: { text: "El anión ciclopentadienilo: cinco orbitales p, seis electrones π. Aromático.", facts: () => [["electrones π", '6']] },
  pyridine: { text: "Piridina: como el benceno con un CH reemplazado por N. Su par libre está en el plano del anillo, fuera del sistema π.", facts: () => [["electrones π", '6']] },
  pyrrole: { text: "Pirrol: el par libre del N forma parte de los seis electrones π.", facts: () => [["electrones π", '6']] },
  frost: { text: "El círculo de Frost: el anillo dibujado con un vértice hacia abajo dentro de un círculo; cada vértice es un nivel de energía π.", facts: () => [] },
  electrons: { text: "Los electrones π en esos niveles, dos por nivel, empezando por el más bajo.", facts: s => { const r = M.RINGS[M.hkAt(M.tOf(s, 'huckel')).i]; return [['ring', r.name], ["electrones π", `${r.pi}`], ['verdict', M.huckel(r.pi)]]; } },
  arene: { text: "Benceno e ion nitronio (N en rojo). El H que sale está en azul.", facts: s => [['now', M.EAS.states[Math.round(M.easAt(M.tOf(s, 'eas')).u)]]] },
  sigma: { text: "El complejo σ: el + repartido entre cinco carbonos (rojo), el sexto sp³ con H y NO₂.", facts: () => [['aromatic', "no, brevemente"], ['step', 'slow']] },
  ...Object.fromEntries(M.DIRECT.map(d => [d.key === 'nitrobenzene' ? 'nitro' : d.key, { text: `${d.name[0].toUpperCase() + d.name.slice(1)}: ${d.kind}. Los carbonos del anillo adonde va sobre todo el NO₂ están en rojo.`, facts: () => [['ortho', `${d.o}%`], ['meta', `${d.m}%`], ['para', `${d.p}%`]] }])),
  split: { text: "La proporción de cada producto de nitración, de la Tabla 16.1 de OpenStax.", facts: s => { const d = M.DIRECT[M.drAt(M.tOf(s, 'direct')).i]; return [['compound', d.name], ["o / m / p", `${d.o} / ${d.m} / ${d.p}`]]; } },
};
