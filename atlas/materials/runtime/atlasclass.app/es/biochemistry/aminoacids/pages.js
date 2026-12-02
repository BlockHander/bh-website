// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, LIVE } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const G = M.GLY;
// worked examples: histidine and aspartate side chains at the pH of blood
const His = M.AMINO.find(a => a[0] === 'His'), Asp = M.AMINO.find(a => a[0] === 'Asp');
const hisRatio = 10 ** (M.PH_CELL - His[3]), hisProt = 100 / (1 + hisRatio);
const aspRatio = 10 ** (M.PH_CELL - Asp[3]);
const mass300 = 300 * M.RESIDUE / 1000;
const levY = 10 ** (M.levYears - Math.floor(M.levYears));
const byClass = k => M.AMINO.filter(a => a[2] === k);
const sci = (m, e) => `${m.toFixed(1)} × 10<sup>${e}</sup>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Aminoácidos y proteínas", sub: "veinte bloques de construcción, una forma plegada",
    body: `
      <p class="lede">Toda proteína de todo organismo es una cadena formada por los mismos ${M.STANDARD} aminoácidos. El orden de esos aminoácidos decide cómo se pliega la cadena, y el plegamiento decide lo que hace la proteína.</p>
      <p>La figura es la alanina, el segundo aminoácido más simple, junto a su imagen especular. Ambas tienen un <b>carbono α</b> central que lleva cuatro grupos distintos: un grupo amino (nitrógeno azul), un grupo carboxilo (oxígenos rojos), un hidrógeno y una cadena lateral, el <b>grupo R</b> (carbono rojo). El grupo R es lo único que cambia de un aminoácido a otro.</p>
      <p>Este capítulo va del aminoácido individual a la proteína plegada: cómo los aminoácidos ganan y pierden protones, cómo son las veinte cadenas laterales, cómo el enlace peptídico las une en un esqueleto rígido y cómo ese esqueleto se enrolla en hélices y láminas y se pliega hasta adoptar una forma funcional.</p>
      <p>Supone que conoces química general: ácidos y bases, enlaces covalentes y no covalentes, y energía libre.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 8, dist: 36 }, lit: null, look: {}, scene: 'aa',
    fig: "La alanina y su imagen especular",
  },
  {
    kicker: '1.1', title: "El aminoácido", sub: "un carbono α con cuatro grupos distintos",
    body: `
      <p class="lede">Un α-aminoácido tiene un grupo amino y un grupo carboxilo en el mismo carbono, el carbono α, junto con un hidrógeno y un grupo R.</p>
      <p>Con cuatro grupos distintos a su alrededor, el carbono α es un <b>centro quiral</b>: la molécula y su imagen especular no se pueden superponer, igual que una mano izquierda no se puede superponer a una derecha. Las dos formas son <b>enantiómeros</b>, llamados <b>L</b> y <b>D</b>. Solo la glicina, cuyo grupo R es un segundo hidrógeno, no tiene centro quiral.</p>
      <p>Los aminoácidos de las proteínas son todos <b>L</b>. Los ribosomas y las enzimas que cargan aminoácidos en el ARNt reconocen solo las formas L. Los D-aminoácidos sí existen en la naturaleza, en las paredes celulares bacterianas y en algunos antibióticos peptídicos, pero los colocan allí otras enzimas.</p>
      <p>En agua cerca de pH 7, ningún extremo es neutro. El grupo carboxilo ha cedido su protón (–COO<sup>−</sup>) y el grupo amino ha tomado uno (–NH<sub>3</sub><sup>+</sup>). Una molécula con ambas cargas y sin carga neta es un <b>zwitterión</b>, como el que se dibuja en la figura.</p>
      <p>Unidos en una proteína, los aminoácidos se llaman <b>residuos</b>: lo que queda después de quitar una molécula de agua para enlazar cada uno con el siguiente. Un residuo pesa en promedio ${M.RESIDUE} dalton, así que una proteína de 300 residuos tiene una masa de unos 300 × ${M.RESIDUE} = ${mass300} kDa.</p>`,
    cam: { target: [ST.aa, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'lAla', look: {}, scene: 'aa',
    fig: "L y D: imágenes especulares",
  },
  {
    kicker: '1.2', title: "Los aminoácidos como ácidos y bases", sub: "pKa, titulación y punto isoeléctrico",
    body: `
      <p class="lede">Un aminoácido tiene al menos dos grupos que pueden ceder un protón. Cuáles lo han cedido depende del pH, y eso determina la carga de la molécula.</p>
      <p>La <b>ecuación de Henderson–Hasselbalch</b> relaciona el pH con el cociente entre las dos formas de un grupo:</p>
      <div class="eq">${tex(String.raw`\mathrm{pH} = \mathrm{p}K_a + \log\frac{[\mathrm{A^-}]}{[\mathrm{HA}]}`)}</div>
      <p>Cuando pH = p<i>K</i><sub>a</sub>, las dos formas son iguales. Cada unidad de pH por encima del p<i>K</i><sub>a</sub> multiplica el cociente por diez.</p>
      <p>La figura titula glicina con una base, partiendo de la forma totalmente protonada. Hay dos mesetas, una por cada grupo. Cerca de la primera, p<i>K</i><sub>a1</sub> = ${G.pKa1}, el carboxilo cede su protón; cerca de la segunda, p<i>K</i><sub>a2</sub> = ${G.pKa2}, lo cede el grupo amino. Cada meseta es una región <b>amortiguadora</b>: la base añadida cambia poco el pH porque se consume quitando protones.</p>
      <p>Entre ambas, en el <b>punto isoeléctrico</b>, casi todas las moléculas son el zwitterión, sin carga neta. En un aminoácido sin cadena lateral ionizable, el pI es el promedio de los dos p<i>K</i><sub>a</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{pI} = \tfrac{1}{2}(${G.pKa1} + ${G.pKa2}) = ${M.pI.toFixed(2)}`)}</div>
      <p><b>Ejemplo resuelto.</b> La cadena lateral de la histidina tiene un p<i>K</i><sub>a</sub> de ${His[3].toFixed(2)}. A pH ${M.PH_CELL}, [A<sup>−</sup>]/[HA] = 10<sup>${f1(M.PH_CELL - His[3])}</sup> = ${f1(hisRatio)}, así que ${f1(hisProt)}% de las cadenas laterales de histidina llevan el protón. Como su p<i>K</i><sub>a</sub> está cerca de 7, la histidina puede ceder o tomar un protón al pH de una célula, por eso aparece en tantos sitios activos de enzimas. La cadena lateral del aspartato (p<i>K</i><sub>a</sub> ${Asp[3]}) está desprotonada en una proporción de aproximadamente ${Math.round(aspRatio).toLocaleString('en-US')} a 1.</p>`,
    cam: { target: [ST.titr, -0.6, 0], az: 0, el: 4, dist: 44 }, lit: 'curve', look: {}, scene: 'titr',
    fig: "Glicina titulada con una base",
  },
  {
    kicker: '1.3', title: "Veinte cadenas laterales", sub: "agrupadas según cómo se relacionan con el agua",
    body: `
      <p class="lede">Los grupos R son lo que hace distintos a los veinte aminoácidos. Se agrupan por polaridad: qué tan fuertemente interactúan con el agua.</p>
      <table class="data">
        <tr><th>clase</th><th>aminoácidos</th></tr>
        ${M.CLASSES.map(C => `<tr><td>${C.name}</td><td>${byClass(C.k).map(a => `${a[0]} (${a[1]})`).join(', ')}</td></tr>`).join('')}
      </table>
      <ul>
        <li>Las cadenas laterales <b>no polares y alifáticas</b> son hidrocarburos. Se agrupan en el interior de una proteína plegada, lejos del agua. La glicina es la más pequeña y flexible; la cadena lateral de la prolina se curva hasta su propio grupo amino y forma un doblez rígido.</li>
        <li>Las cadenas laterales <b>aromáticas</b> llevan anillos. La tirosina y el triptófano absorben luz ultravioleta a 280 nm, que es como suele medirse la concentración de proteínas.</li>
        <li>Las cadenas laterales <b>polares sin carga</b> forman puentes de hidrógeno con el agua. Dos cisteínas pueden oxidarse y formar un <b>enlace disulfuro</b> covalente, que fija partes de una proteína entre sí.</li>
        <li>Las cadenas laterales <b>con carga</b> están totalmente ionizadas a pH 7 (salvo la histidina, solo en parte): lisina y arginina positivas, aspartato y glutamato negativos. Se ubican en la superficie y forman enlaces iónicos (<b>puentes salinos</b>).</li>
      </ul>
      <p>p<i>K</i><sub>a</sub> de las cadenas laterales: ${M.AMINO.filter(a => a[3]).map(a => `${a[0]} ${a[3].toFixed(2)}`).join(', ')}.</p>`,
    cam: { target: [ST.side, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'cls0', look: {}, scene: 'side',
    fig: "Los veinte, por clase",
  },
  {
    kicker: '1.4', title: "El enlace peptídico", sub: "rígido y plano, con dos giros por residuo",
    body: `
      <p class="lede">Un enlace peptídico une el carbono carboxilo de un aminoácido con el nitrógeno amino del siguiente y libera una molécula de agua. La resonancia lo vuelve rígido.</p>
      <p>El par libre del nitrógeno se comparte con el carbonilo, de modo que el enlace C–N es en parte doble. Mide ${M.BOND.CN} Å: entre un enlace sencillo C–N (${M.BOND.single} Å) y un doble enlace C=N (${M.BOND.double} Å). No gira. Los seis átomos que lo rodean, los dos carbonos α, el C, el O, el N y su H, están en un mismo plano, el <b>grupo peptídico</b>, casi siempre en disposición <i>trans</i>, con los dos carbonos α en lados opuestos.</p>
      <p>Así, el esqueleto es una cadena de placas planas articuladas en los carbonos α. Cada residuo tiene solo dos enlaces que pueden girar: <b>φ</b> (phi), alrededor del enlace N–Cα, y <b>ψ</b> (psi), alrededor del enlace Cα–C. La forma del esqueleto de una proteína es la lista de sus pares (φ, ψ).</p>
      <p>La mayoría de los pares harían chocar átomos entre sí. Los permitidos se grafican en un <b>diagrama de Ramachandran</b> y se agrupan en dos regiones: la hélice α dextrógira, cerca de (${M.ANGLES.helix[0]}°, ${M.ANGLES.helix[1]}°), y la lámina β, cerca de (${M.ANGLES.sheet[0]}°, ${M.ANGLES.sheet[1]}°). La figura oscila entre ellas.</p>`,
    cam: { target: [ST.pep, 0, 0], az: 18, el: 14, dist: 30 }, lit: 'plane1', look: {}, scene: 'pep',
    fig: "Planos peptídicos girando sobre φ y ψ",
  },
  {
    kicker: '1.5', title: "Hélices y láminas", sub: "estructura secundaria, sostenida por puentes de hidrógeno del esqueleto",
    body: `
      <p class="lede">La estructura secundaria es una forma regular y repetitiva del esqueleto, sostenida por puentes de hidrógeno entre los grupos C=O y N–H del propio esqueleto.</p>
      <p><b>La hélice α.</b> El esqueleto se enrolla en una espiral dextrógira con ${M.HELIX.perTurn} residuos por vuelta. Cada residuo avanza ${M.HELIX.rise} Å a lo largo del eje, así que una vuelta mide ${M.HELIX.perTurn} × ${M.HELIX.rise} = ${M.pitch.toFixed(1)} Å. El C=O del residuo <i>n</i> forma un puente de hidrógeno con el N–H del residuo <i>n</i> + ${M.HB_GAP}, de modo que todos los C=O y N–H del esqueleto dentro de la hélice están unidos, con enlaces casi paralelos al eje. Las cadenas laterales apuntan hacia afuera.</p>
      <p><b>La lámina β.</b> El esqueleto está casi totalmente extendido, unos ${M.SHEET.rise} Å por residuo, en zigzag. Dos o más hebras quedan lado a lado y forman puentes de hidrógeno entre sí, <b>paralelas</b> (hebras que van en el mismo sentido) o <b>antiparalelas</b> (en sentidos opuestos, como en el dibujo). Las cadenas laterales apuntan alternadamente por encima y por debajo de la lámina.</p>
      <p>Algunos residuos favorecen una forma u otra. La prolina rompe las hélices (su nitrógeno no tiene H que ceder y su anillo bloquea la vuelta); la glicina, demasiado flexible, es común en los <b>giros β</b> cerrados que unen las hebras.</p>
      <p><b>Ejemplo resuelto.</b> Una hélice de 36 residuos da 36 / ${M.HELIX.perTurn} = ${36 / M.HELIX.perTurn} vueltas y mide 36 × ${M.HELIX.rise} = ${36 * M.HELIX.rise} Å de largo; los mismos 36 residuos como hebra β se extienden unos 36 × ${M.SHEET.rise} = ${36 * M.SHEET.rise} Å.</p>`,
    cam: { target: [ST.helix, 0, 0], az: 0, el: 8, dist: 38 }, lit: 'hbonds', look: {}, scene: 'helix',
    fig: "Hélice α y lámina β",
  },
  {
    kicker: '1.6', title: "Plegamiento", sub: "estructura terciaria y cuaternaria, y por qué se mantiene",
    body: `
      <p class="lede">Una cadena se pliega en su estructura terciaria porque la forma plegada tiene menor energía libre. El margen es pequeño y la información está en la secuencia.</p>
      <p>La <b>estructura terciaria</b> es la disposición 3D de toda la cadena; la <b>estructura cuaternaria</b>, cómo encajan varias cadenas. Ambas se mantienen sobre todo por interacciones débiles: el <b>efecto hidrofóbico</b> (cadenas laterales no polares enterradas, que liberan el agua ordenada a su alrededor, una ganancia de entropía), los puentes de hidrógeno, los puentes salinos, los contactos de van der Waals y, en algunas proteínas, los enlaces disulfuro.</p>
      <p>Plegarse cuesta la entropía propia de la cadena a cambio de esas interacciones, y ambas casi se cancelan. Una proteína plegada típica es más estable que su forma desplegada por solo ${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol, la energía de unos pocos puentes de hidrógeno. Por eso el calor, los pH extremos, los detergentes o la urea <b>desnaturalizan</b> las proteínas con tanta facilidad.</p>
      <p><b>El experimento de Anfinsen.</b> La ribonucleasa, desnaturalizada con urea y con sus disulfuros reducidos, se replegó en la enzima activa cuando se retiró la urea lentamente. La secuencia sola contenía la información del plegamiento.</p>
      <p><b>La paradoja de Levinthal.</b> Una cadena de ${M.LEVINTHAL.n} residuos, cada uno con ${M.LEVINTHAL.states} formas posibles, tiene ${M.LEVINTHAL.states}<sup>${M.LEVINTHAL.n}</sup> = 10<sup>${M.levCount}</sup> conformaciones. Muestrear una cada 10<sup>${Math.log10(M.LEVINTHAL.tryS)}</sup> s tardaría unos ${sci(levY, Math.floor(M.levYears))} años. Las proteínas reales se pliegan en milisegundos o segundos, así que el plegamiento no es una búsqueda al azar: la cadena se desliza por un <b>embudo de plegamiento</b>, y cada estado parcialmente plegado es más bajo y compacto que el anterior. A muchas proteínas las ayudan las <b>chaperonas</b>, que evitan que las cadenas a medio plegar se agrupen en masas.</p>`,
    cam: { target: [ST.fold, 0, 0], az: 0, el: 22, dist: 38 }, lit: 'chain', look: {}, scene: 'fold',
    fig: "Por el embudo de plegamiento",
  },
];

export const PLATES = {
  lAla: { text: "L-alanina, tal como se encuentra en las proteínas. El carbono α tiene cuatro grupos distintos: amino, carboxilo, hidrógeno y un grupo R metilo.", facts: () => [["centro quiral", "el carbono α"], ["carga neta a pH 7", "0 (zwitterión)"]] },
  dAla: { text: "D-alanina: los mismos átomos, enlazados igual, reflejados. Ninguna rotación la superpone con la forma L.", facts: () => [["en las proteínas", 'never'], ["se encuentra en", "paredes celulares bacterianas"]] },
  mirror: { text: "Un espejo intercambia dos de los grupos alrededor del carbono α. La glicina, con dos hidrógenos ahí, es su propia imagen especular.", facts: () => [] },
  curve: { text: "pH frente a la base añadida. Cada tramo plano es un amortiguador: un grupo que intercambia su protón.", facts: s => { const e = M.titrE(s.c); return [["OH⁻ agregado", `${f2(e)} eq`], ['pH', f2(M.titrPH(e))]]; } },
  pka: { text: "En cada pKa, la mitad de ese grupo ha perdido su protón. El pI queda a medio camino entre los dos.", facts: () => [["pKa₁ (–COOH)", `${G.pKa1}`], ["pKa₂ (–NH₃⁺)", `${G.pKa2}`], ['pI', M.pI.toFixed(2)]] },
  forms: { text: "La proporción de glicina en cada forma al pH actual: catión, zwitterión, anión.", facts: s => { const F = M.glyForms(M.titrPH(M.titrE(s.c))); return [['cation', `${Math.round(F[0] * 100)}%`], ['zwitterion', `${Math.round(F[1] * 100)}%`], ['anion', `${Math.round(F[2] * 100)}%`]]; } },
  ...Object.fromEntries(M.CLASSES.map((C, k) => [`cls${k}`, { text: `Cadenas laterales ${C.name}.`, facts: () => byClass(C.k).map(a => [`${a[0]} (${a[1]})`, a[3] ? `pKa de la cadena lateral ${a[3].toFixed(2)}` : '']) }])),
  plane1: { text: "Un grupo peptídico: seis átomos en un plano. El enlace peptídico C–N rojo es en parte doble, así que no puede girar.", facts: () => [['C–N', `${M.BOND.CN} Å`], ["sencillo, doble", `${M.BOND.single}, ${M.BOND.double} Å`]] },
  plane2: { text: "El siguiente grupo peptídico. Su ángulo respecto al primero lo fijan solo φ y ψ en el carbono α que hay entre ambos.", facts: () => [['φ', `${Math.round(LIVE.phi)}°`], ['ψ', `${Math.round(LIVE.psi)}°`]] },
  rgroup: { text: "La cadena lateral del residuo 2, en el carbono α entre los dos planos. Las cadenas laterales voluminosas descartan muchos pares (φ, ψ).", facts: () => [] },
  helix: { text: "Una hélice α dextrógira: el esqueleto se enrolla y las cadenas laterales apuntan hacia afuera. Cada cuarto residuo está marcado en rojo.", facts: () => [["residuos por vuelta", `${M.HELIX.perTurn}`], ["avance por residuo", `${M.HELIX.rise} Å`], ['pitch', `${M.pitch.toFixed(1)} Å`]] },
  hbonds: { text: "Puentes de hidrógeno del esqueleto: dentro de la hélice del residuo n al n + 4; en la lámina, directamente de una hebra a otra.", facts: () => [["hélice, de C=O de n a N–H de", `n + ${M.HB_GAP}`]] },
  sheet: { text: "Dos hebras extendidas en sentidos opuestos, unidas por puentes de hidrógeno.", facts: () => [["por residuo", `unos ${M.SHEET.rise} Å`]] },
  funnel: { text: "Un esbozo del paisaje de energía. El borde es ancho (innumerables formas desplegadas); el fondo es estrecho (la única forma nativa).", facts: () => [["estabilidad del plegamiento", `${M.FOLD.dGlo}–${M.FOLD.dGhi} kJ/mol`]] },
  chain: { text: "La cadena que se pliega: cada paso hacia abajo es más compacto y de menor energía libre, hasta llegar al estado nativo.", facts: s => [['progress', `${Math.round(M.foldU(s.c) * 100)}%`]] },
  native: { text: "El estado nativo: la proteína plegada y funcional. Solo su secuencia determina dónde está.", facts: () => [] },
};
export const PRACTICE = {};   // the paid questions are in problems/aminoacids.mjs
