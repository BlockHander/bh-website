// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const n = x => x.toLocaleString('en-US');
const ho = M.NUC.find(x => x.name === 'HO⁻').rate, iod = M.NUC.find(x => x.name === 'I⁻').rate, cl = M.NUC.find(x => x.name === 'Cl⁻').rate;

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Sustitución y eliminación", sub: "lo que ocurre en un carbono que lleva un grupo saliente",
    body: `
      <p class="lede">Un carbono unido a un halógeno es ligeramente positivo, y el haluro puede salir con los electrones del enlace. Pueden ocurrir dos cosas: un <b>nucleófilo</b> ocupa el lugar del haluro (sustitución), o una <b>base</b> arranca un H vecino y se forma un doble enlace (eliminación).</p>
      <p>La figura muestra el caso más sencillo: el hidróxido reemplazando al bromuro en el bromometano, en un solo paso fluido.</p>
      <p>Cada tipo tiene dos mecanismos, que se nombran según lo que interviene en el paso lento: <b>SN2</b> y <b>E2</b> (dos especies, un paso), <b>SN1</b> y <b>E1</b> (una especie, a través de un carbocatión). Este capítulo trata de cada uno, de qué determina su velocidad y de cómo saber cuál seguirán un sustrato y un reactivo dados.</p>`,
    cam: { target: [ST.sn2, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'nu', look: {}, scene: 'sn2',
    fig: "Una reacción SN2",
  },
  {
    kicker: '5.1', title: "La reacción SN2", sub: "un paso, por detrás",
    body: `
      <p class="lede"><b>SN2</b> significa sustitución nucleofílica bimolecular. El par libre del nucleófilo ataca al carbono mientras sale el grupo saliente, todo en un solo paso.</p>
      <div class="eq">${tex(String.raw`\text{HO}^- + \text{CH}_3\text{Br} \longrightarrow \text{CH}_3\text{OH} + \text{Br}^-`)}</div>
      <p><b>Ataque por la parte de atrás.</b> El nucleófilo entra por el lado opuesto al grupo saliente, hacia el orbital antienlazante C–Br. En el <b>estado de transición</b> el carbono está parcialmente enlazado a ambos, con sus otros tres grupos en un plano entre ellos.</p>
      <p><b>Inversión.</b> Los tres grupos se voltean como un paraguas en el viento. En un estereocentro la configuración se invierte (la <b>inversión de Walden</b>): el (R)-2-bromobutano y el hidróxido dan (S)-butan-2-ol.</p>
      <p><b>Cinética.</b> Ambas especies están en el único estado de transición, así que la velocidad depende de las dos:</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{Nu}^-]`)}</div>
      <p>Si duplicas cualquiera de las concentraciones, la velocidad se duplica. El perfil de energía tiene una joroba y ningún intermediario.</p>`,
    cam: { target: [ST.sn2, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'substrate', look: {}, scene: 'sn2',
    fig: "SN2: ataque por detrás e inversión",
  },
  {
    kicker: '5.2', title: "Qué hace rápida a la SN2", sub: "sustrato, nucleófilo, grupo saliente, disolvente",
    body: `
      <p class="lede">Cuatro cosas determinan la velocidad de una SN2.</p>
      <p><b>El sustrato.</b> El nucleófilo debe llegar a la parte de atrás del carbono. Cada grupo alquilo ahí estorba: metilo &gt; primario &gt; secundario, y los haluros terciarios no reaccionan por SN2 en absoluto. Los haluros vinílicos y arílicos tampoco.</p>
      <p><b>El nucleófilo.</b> Con CH<sub>3</sub>Br, respecto del agua (barras, escala logarítmica): hidróxido ${n(ho)}, cloruro ${n(cl)}, yoduro ${n(iod)}. Un anión supera a su ácido conjugado neutro (HO<sup>−</sup> sobre H<sub>2</sub>O), y en agua o alcohol ganan los átomos más grandes y más polarizables (I<sup>−</sup> sobre Cl<sup>−</sup>).</p>
      <p><b>El grupo saliente.</b> Los buenos grupos salientes son bases débiles, estables por sí solas: TsO<sup>−</sup> (tosilato) &gt; I<sup>−</sup> &gt; Br<sup>−</sup> &gt; Cl<sup>−</sup>. F<sup>−</sup>, HO<sup>−</sup>, RO<sup>−</sup> y NH<sub>2</sub><sup>−</sup> son demasiado básicos para salir; un alcohol reacciona solo una vez que su OH se protona o se convierte en un tosilato.</p>
      <p><b>El disolvente.</b> El agua y los alcoholes forman puentes de hidrógeno con un nucleófilo aniónico y lo frenan. Los disolventes apróticos polares (DMSO, DMF, acetonitrilo) disuelven la sal sin enjaular al anión: el azida con 1-bromobutano reacciona ${n(M.SOLVENT.aprotic)} veces más rápido en HMPA que en metanol.</p>`,
    cam: { target: [ST.steric, -0.6, 0], az: 0, el: 6, dist: 44 }, lit: 'tbu', look: {}, scene: 'steric',
    fig: "Estorbo y nucleófilo",
  },
  {
    kicker: '5.3', title: "La reacción SN1", sub: "dos pasos, a través de un carbocatión",
    body: `
      <p class="lede"><b>SN1</b>: sustitución nucleofílica unimolecular. El grupo saliente sale primero, por sí solo; el nucleófilo se adiciona después al carbocatión.</p>
      <ol>
        <li><b>Ionización</b> (lenta): (CH<sub>3</sub>)<sub>3</sub>C–Br → (CH<sub>3</sub>)<sub>3</sub>C<sup>+</sup> + Br<sup>−</sup>.</li>
        <li><b>Captura</b> (rápida): el agua se adiciona al carbocatión y luego pierde un protón para dar el alcohol.</li>
      </ol>
      <p>Solo el sustrato interviene en el paso lento, así que</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]`)}</div>
      <p>y la concentración del nucleófilo no importa. El perfil tiene dos jorobas, con el carbocatión en el valle entre ellas.</p>
      <p><b>Estereoquímica.</b> El carbocatión es plano, así que el nucleófilo puede adicionarse por cualquiera de las caras: un estereocentro da una mezcla de ambas configuraciones, cercana a la racémica, a menudo con un pequeño exceso de inversión porque el haluro que se va aún protege la cara frontal.</p>
      <p><b>Lo que favorece la SN1</b> es lo contrario de la SN2: sustratos terciarios (con agua, el bromuro de terc-butilo reacciona más de ${n(M.SN1_FACTOR.vsMethyl)} veces más rápido que el CH<sub>3</sub>Br), nucleófilos débiles como el agua y los alcoholes, y disolventes próticos polares que estabilizan los iones: el cloruro de terc-butilo se ioniza ${n(M.SN1_FACTOR.solvent)} veces más rápido en agua que en etanol.</p>`,
    cam: { target: [ST.sn1, -0.6, 0], az: 0, el: 8, dist: 32 }, lit: 'cation', look: {}, scene: 'sn1',
    fig: "SN1: ionización y luego captura",
  },
  {
    kicker: '5.4', title: "Carbocationes", sub: "estabilidad y reordenamiento",
    body: `
      <p class="lede">El carbono de un carbocatión es sp², plano, con un <b>orbital p vacío</b>. Todo lo que le aporte densidad electrónica estabiliza al catión:</p>
      <div class="eq">${tex(String.raw`3^\circ > 2^\circ > 1^\circ > \text{methyl}`)}</div>
      <p><b>Hiperconjugación.</b> Un enlace C–H de un carbono vecino, alineado con el orbital vacío, comparte un poco de su par con él. Cada metilo ofrece tres de esos enlaces: el catión terciario tiene ${M.neighborCH(3)}, el catión metilo ninguno (barras). Los grupos alquilo también empujan densidad por los enlaces σ (inducción).</p>
      <p>La <b>resonancia</b> ayuda más que todo. Un catión alílico o bencílico reparte su carga entre varios carbonos: un catión alílico primario es casi tan estable como un alquilo secundario.</p>
      <p><b>El postulado de Hammond.</b> El estado de transición de un paso cuesta arriba se parece al producto de alta energía. Así, lo que estabiliza al carbocatión también baja la barrera para formarlo: mientras más estable es el catión, más rápidas son la SN1 y la E1.</p>
      <p><b>Reordenamientos.</b> Un carbocatión junto a un carbono que podría llevar mejor la carga puede desplazar un hidrógeno (con su par, un <b>desplazamiento de hidruro</b>) o un metilo: un catión secundario junto a un C–H terciario se convierte en el catión terciario. Los productos de la SN1 y la E1 suelen provenir del catión reordenado.</p>`,
    cam: { target: [ST.cation, -0.6, 0], az: 0, el: 8, dist: 44 }, lit: 'p', look: {}, scene: 'cation',
    fig: "De carbocationes metílicos a terciarios",
  },
  {
    kicker: '5.5', title: "La reacción E2", sub: "un paso, y la regla de Zaitsev",
    body: `
      <p class="lede">En la <b>E2</b> (eliminación bimolecular) una base retira un protón del carbono vecino al grupo saliente mientras se forma el C=C y sale el grupo saliente, todo a la vez.</p>
      <div class="eq">${tex(String.raw`\text{rate} = k\,[\text{RX}]\,[\text{base}]`)}</div>
      <p><b>Antiperiplanar.</b> El H y el grupo saliente están en un mismo plano, en lados opuestos del enlace C–C. Entonces el orbital C–H queda alineado para fluir hacia el orbital antienlazante C–Br, y los dos orbitales que quedan se convierten en el enlace π. En los ciclohexanos ambos deben ser axiales.</p>
      <p><b>El enlace C–H se rompe en el paso lento.</b> Cambiar ese H por deuterio frena la reacción ${M.E2.kie} veces (el efecto isotópico del deuterio).</p>
      <p><b>La regla de Zaitsev.</b> Cuando la base puede tomar un H de más de un carbono, el alqueno más sustituido (más estable) suele ganar. El 2-bromo-2-metilbutano con etóxido de sodio da ${M.ZAITSEV.ethoxide.more}% de 2-metilbut-2-eno y ${M.ZAITSEV.ethoxide.less}% de 2-metilbut-1-eno.</p>
      <p>Una base voluminosa, el terc-butóxido de potasio, llega con más facilidad al CH<sub>3</sub> más expuesto y lo invierte: ${M.ZAITSEV.tbutoxide.less}% del alqueno menos sustituido (el producto de Hofmann).</p>`,
    cam: { target: [ST.e2, -1.2, 0], az: 0, el: 8, dist: 32 }, lit: 'anti', look: {}, scene: 'e2',
    fig: "E2: eliminación antiperiplanar",
  },
  {
    kicker: '5.6', title: "E1, y cómo elegir una ruta", sub: "lo que deciden el sustrato y el reactivo",
    body: `
      <p class="lede">La <b>E1</b> empieza como la SN1: el grupo saliente se ioniza en el paso lento (velocidad = <i>k</i>[RX]). Luego una base débil, a menudo el disolvente, toma un protón junto al carbocatión y se forma el enlace π. Sigue la regla de Zaitsev y compite con la SN1, ganando terreno a mayor temperatura.</p>
      <p><b>¿Qué mecanismo?</b> Parte del sustrato y luego del reactivo:</p>
      <table class="data">
        <tr><th>sustrato</th><th>base fuerte (HO<sup>−</sup>, RO<sup>−</sup>)</th><th>buen nucleófilo, base débil (I<sup>−</sup>, CN<sup>−</sup>, RS<sup>−</sup>)</th><th>débil (H<sub>2</sub>O, ROH)</th></tr>
        <tr><td>metílico</td><td>SN2</td><td>SN2</td><td>lenta o ninguna</td></tr>
        <tr><td>primario</td><td>SN2 (E2 con una base voluminosa)</td><td>SN2</td><td>lenta o ninguna</td></tr>
        <tr><td>secundario</td><td>E2 sobre todo</td><td>SN2</td><td>SN1 y E1, lentamente</td></tr>
        <tr><td>terciario</td><td>E2</td><td>SN1 y E1</td><td>SN1 y E1</td></tr>
      </table>
      <p>El calor favorece la eliminación sobre la sustitución, porque la eliminación produce más moléculas de las que consume.</p>`,
    cam: { target: [ST.e1, 0.2, 0], az: 30, el: 22, dist: 26 }, lit: 'proton', look: {}, scene: 'e1',
    fig: "E1: un protón sale del carbocatión",
  },
];

const sn2u = s => M.sn2At(M.tOf(s, 'sn2')).u, sn1u = s => M.sn1At(M.tOf(s, 'sn1')).u;
export const PLATES = {
  substrate: { text: "Bromometano (C con tres H y Br, azul) con el hidróxido (O, rojo) entrando por detrás.", facts: s => [['now', M.SN2.states[Math.round(sn2u(s))]], ["ley de velocidad", 'k[RX][Nu⁻]']] },
  nu: { text: "Las flechas curvas: el par libre del O forma el enlace C–O; el par del C–Br sale con el bromuro.", facts: () => [['arrows', '2'], ['steps', '1']] },
  sn2e: { text: "Energía a lo largo de la reacción: un estado de transición, ningún intermediario.", facts: s => [['progress', `${(50 * sn2u(s)).toFixed(0)}%`]] },
  sub0: { text: "Bromometano: nada bloquea la parte de atrás del carbono.", facts: () => [['SN2', 'fastest']] },
  sub1: { text: "Bromoetano, un haluro primario: un metilo cerca de la parte de atrás, aún rápida.", facts: () => [['SN2', 'fast']] },
  sub2: { text: "2-Bromopropano, un haluro secundario: dos metilos estorban por detrás.", facts: () => [['SN2', 'slow']] },
  tbu: { text: "Bromuro de terc-butilo: tres metilos tapan la parte de atrás del carbono. No hay SN2.", facts: () => [['SN2', 'none'], ['SN1', 'fast']] },
  nucleophiles: { text: "Qué tan rápido desplaza cada nucleófilo al bromuro del CH₃Br, respecto del agua, en escala logarítmica.", facts: () => M.NUC.filter((_, k) => k % 2 === 0).map(x => [x.name, n(x.rate)]) },
  hydroxide: { text: "Hidróxido: un anión, mucho más fuerte como nucleófilo que el agua.", facts: () => [["velocidad relativa", n(ho)]] },
  tbubr: { text: "Bromuro de terc-butilo en agua. Primero el enlace C–Br se rompe por sí solo; luego una molécula de agua se adiciona al catión.", facts: s => [['now', M.SN1.states[Math.round(sn1u(s))]], ["ley de velocidad", 'k[RX]']] },
  cation: { text: "El catión terc-butilo: plano, sp², con un orbital p vacío abierto por arriba y por abajo.", facts: () => [['charge', "+1 en el C"], ['faces', "2, igualmente abiertas"]] },
  sn1e: { text: "Energía a lo largo de la reacción: la primera joroba, la ionización, es la más alta; el carbocatión está en el valle.", facts: () => [["paso lento", 'ionization']] },
  methyl: { text: "El catión metilo: sin enlaces C–H vecinos que ayuden. Demasiado inestable para formarse en disolución.", facts: () => [["C–H junto al C⁺", '0']] },
  primary: { text: "El catión etilo, primario: un grupo metilo, tres enlaces C–H al lado.", facts: () => [["C–H junto al C⁺", '3']] },
  secondary: { text: "El catión isopropilo, secundario: seis enlaces C–H vecinos.", facts: () => [["C–H junto al C⁺", '6']] },
  tertiary: { text: "El catión terc-butilo, terciario: nueve enlaces C–H vecinos, el más estable de los cuatro.", facts: () => [["C–H junto al C⁺", '9']] },
  p0: { text: "El orbital p vacío del catión metilo.", facts: () => [] },
  p1: { text: "El orbital p vacío del catión etilo.", facts: () => [] },
  p2: { text: "El orbital p vacío del catión isopropilo.", facts: () => [] },
  p: { text: "El orbital p vacío del catión terc-butilo: los enlaces C–H de los tres metilos le ceden densidad electrónica.", facts: () => [] },
  count: { text: "Enlaces C–H de los carbonos junto al carbono catiónico, tres por cada grupo alquilo.", facts: () => M.CATIONS.map(c => [c.name, `${M.neighborCH(c.alkyls)}`]) },
  bromoethane: { text: "Bromoetano con hidróxido. El H que toma la base (azul) es antiperiplanar al Br.", facts: () => [["ángulo diedro H–C–C–Br", '180°'], ["ley de velocidad", 'k[RX][base]']] },
  anti: { text: "Tres flechas en un paso: la base toma el H, el par del C–H se convierte en el enlace π, el par del C–Br sale con el Br.", facts: () => [["efecto isotópico", `${M.E2.kie}`]] },
  e2e: { text: "Energía a lo largo de la reacción: un paso, como en la SN2.", facts: () => [] },
  tbucation: { text: "El catión terc-butilo y una molécula de agua que actúa como base.", facts: () => [['product', '2-methylpropene']] },
  proton: { text: "El orbital p vacío. El enlace C–H alineado con él cede su par para formar el enlace π.", facts: () => [] },
  arrows: { text: "Dos flechas: el par libre del agua toma el protón; el par del C–H forma el C=C.", facts: () => [["ley de velocidad", "k[RX]: la ionización previa es lenta"]] },
};
