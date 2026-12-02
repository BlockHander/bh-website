// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const dH = k => M.HYDRO.find(h => h.key === k).dH;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Alquenos y alquinos", sub: "adición sobre el enlace π",
    body: `
      <p class="lede">Un doble enlace C=C es un enlace σ más un enlace π, y los electrones π están por encima y por debajo del plano, expuestos. Los electrófilos, que buscan electrones, los atacan. El enlace π se rompe y se forman dos enlaces σ nuevos: una <b>adición</b>.</p>
      <p>La figura muestra al HBr adicionándose al propeno. El H va a un carbono y el Br al otro, y cuál va adónde no se decide al azar.</p>
      <p>Este capítulo trata de qué tan estables son los alquenos, la adición de HX y de agua (y por qué el H va donde va), la adición de halógenos, las adiciones por una misma cara, la ruptura del doble enlace y los triples enlaces de los alquinos.</p>`,
    cam: { target: [ST.hbr, -0.6, 0], az: 0, el: 24, dist: 34 }, lit: 'arrows', look: {}, scene: 'hbr',
    fig: "El HBr se adiciona al propeno",
  },
  {
    kicker: '6.1', title: "Estabilidad de los alquenos", sub: "calores de hidrogenación",
    body: `
      <p class="lede">Adicionar H<sub>2</sub> a un C=C libera calor. Todos los alquenos que se hidrogenan al mismo alcano terminan con la misma energía, así que el calor liberado compara qué tan estables eran los alquenos: <b>menos calor, más estable</b>.</p>
      <p>Las barras, en kJ/mol: etileno ${dH('ethene')}, propeno ${dH('propene')}, cis-but-2-eno ${dH('cisbutene')}, trans-but-2-eno ${dH('transbutene')}, un alqueno trisustituido ${dH('trisub')}, uno tetrasustituido ${dH('tetrasub')}.</p>
      <p><b>Más grupos alquilo en el C=C, más estable.</b> Los grupos alquilo ceden densidad electrónica a los carbonos sp² (hiperconjugación), y un enlace sp²–sp³ es más fuerte que uno sp³–sp³.</p>
      <p><b>El trans supera al cis</b> por cerca de ${M.cisTrans()} kJ/mol en el but-2-eno: en el isómero cis los dos metilos se estorban entre sí del mismo lado.</p>
      <p>Contando los grupos alquilo en el doble enlace, el orden es</p>
      <div class="eq">${tex(String.raw`\text{tetra} > \text{tri} > \text{di} > \text{mono} > \text{unsubstituted}`)}</div>`,
    cam: { target: [ST.heat, -0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'heat',
    fig: "Calores de hidrogenación",
  },
  {
    kicker: '6.2', title: "Adición de HX", sub: "La regla de Markovnikov",
    body: `
      <p class="lede">El HBr, el HCl y el HI se adicionan en dos pasos. Los electrones π toman el H<sup>+</sup> y dejan un carbocatión; luego el haluro se enlaza a él.</p>
      <p><b>La regla de Markovnikov.</b> El H va al carbono del alqueno que ya tiene más H, así que el halógeno queda en el carbono más sustituido. El propeno da 2-bromopropano, no 1-bromopropano.</p>
      <p><b>Por qué.</b> Adicionar el H al extremo CH<sub>2</sub> deja un carbocatión <b>secundario</b>; adicionarlo al carbono central dejaría uno <b>primario</b>. El catión secundario es más estable y, según el postulado de Hammond, el paso que lo produce tiene la barrera más baja (perfil de energía: tinta, frente al azul).</p>
      <p>El enunciado moderno: el electrófilo se adiciona de modo que se forme el carbocatión más estable.</p>
      <p>Aquí ocurren <b>reordenamientos</b> igual que en la SN1: si un desplazamiento de hidruro o de metilo convierte el primer catión en uno más estable, parte del producto proviene del catión desplazado.</p>
      <p><b>La excepción.</b> El HBr con peróxidos se adiciona al revés (anti-Markovnikov) mediante una cadena de radicales, porque ahí el átomo de Br se adiciona primero.</p>`,
    cam: { target: [ST.hbr, -0.8, 0], az: 0, el: 24, dist: 34 }, lit: 'paths', look: {}, scene: 'hbr',
    fig: "Adición de HBr según Markovnikov",
  },
  {
    kicker: '6.3', title: "Adición de agua", sub: "tres rutas hacia un alcohol",
    body: `
      <p class="lede">Un alqueno más agua produce un alcohol, por tres rutas estándar que difieren en dónde queda el OH y en si el esqueleto de carbono puede reordenarse.</p>
      <ul>
        <li><b>Hidratación catalizada por ácido</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>): pasa por un carbocatión, así que es Markovnikov y pueden ocurrir reordenamientos.</li>
        <li><b>Oximercuración–desmercuración</b> (Hg(OAc)<sub>2</sub>, H<sub>2</sub>O, y luego NaBH<sub>4</sub>): un ion mercurinio con puente en lugar de un carbocatión libre. Markovnikov, sin reordenamiento.</li>
        <li><b>Hidroboración–oxidación</b> (BH<sub>3</sub>, y luego H<sub>2</sub>O<sub>2</sub>, NaOH): el B y el H se adicionan juntos, por una misma cara (<b>sin</b>), con el B en el carbono menos impedido. La oxidación pone el OH donde estaba el B, con la misma geometría: <b>anti-Markovnikov</b>.</li>
      </ul>
      <p>A partir del propeno, las dos primeras dan propan-2-ol y la hidroboración da propan-1-ol.</p>`,
    cam: { target: [ST.hyd, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'routes', look: {}, scene: 'hyd',
    fig: "Markovnikov o no",
  },
  {
    kicker: '6.4', title: "Adición de halógenos", sub: "un ion bromonio y la adición anti",
    body: `
      <p class="lede">El Br<sub>2</sub> y el Cl<sub>2</sub> se adicionan a un C=C y dan 1,2-dihaluros. Cuando el Br<sub>2</sub> se acerca, los electrones π empujan hacia él, un Br se enlaza y el otro sale como Br<sup>−</sup>.</p>
      <p>El bromo que se enlaza forma un puente entre ambos carbonos: un <b>ion bromonio</b> de tres miembros, no un carbocatión abierto. Cubre una cara del antiguo doble enlace.</p>
      <p>Entonces el bromuro ataca un carbono por la <b>otra cara</b>, como en la SN2, y abre el anillo. Los dos Br quedan en caras opuestas: <b>adición anti</b>. El ciclohexeno da únicamente trans-1,2-dibromociclohexano.</p>
      <p><b>En agua</b>, el disolvente, presente en enorme exceso, abre el ion bromonio en lugar del bromuro: una <b>halohidrina</b>, con Br y OH en anti, y el OH en el carbono más sustituido (ese carbono lleva más de la carga positiva).</p>`,
    cam: { target: [ST.br2, 1.0, 0], az: 24, el: 14, dist: 31 }, lit: 'ethylene', look: {}, scene: 'br2',
    fig: "Adición anti de Br₂",
  },
  {
    kicker: '6.5', title: "Adiciones sin y ruptura", sub: "hidrogenación, epóxidos, dioles, ozonólisis",
    body: `
      <p class="lede">Algunos reactivos entregan los dos grupos nuevos por la misma cara: <b>adición sin</b>.</p>
      <ul>
        <li><b>Hidrogenación</b> (H<sub>2</sub> con Pd, Pt o Ni). El metal divide el H<sub>2</sub> en átomos de H en su superficie; el alqueno se recuesta sobre ella y toma ambos desde abajo.</li>
        <li><b>Epoxidación</b> (un peroxiácido como el mCPBA): se adiciona un O al C=C y forma un anillo de tres miembros. Al abrir un epóxido con agua y ácido se obtiene un diol anti.</li>
        <li><b>Dihidroxilación</b> (OsO<sub>4</sub>, y luego NaHSO<sub>3</sub>): dos OH, sin, a través de un osmato cíclico.</li>
      </ul>
      <p>La <b>ozonólisis</b> corta por completo el doble enlace. El O<sub>3</sub>, y luego un reductor suave (Zn o (CH<sub>3</sub>)<sub>2</sub>S), convierte cada carbono del alqueno en un C=O: el 2-metilbut-2-eno da acetona y acetaldehído. Si lees de vuelta los fragmentos carbonílicos, sabes dónde estaba el doble enlace.</p>`,
    cam: { target: [ST.h2, 0.6, 0], az: 20, el: 16, dist: 28 }, lit: 'metal', look: {}, scene: 'h2',
    fig: "Hidrogenación sobre una superficie metálica",
  },
  {
    kicker: '6.6', title: "Alquinos", sub: "dos enlaces π y un H ácido",
    body: `
      <p class="lede">Un triple enlace C≡C es un enlace σ y dos π, con ambos carbonos sp y lineales. Los alquinos adicionan casi todo lo que adicionan los alquenos, a menudo dos veces.</p>
      <p><b>Reducción que se detiene a la mitad.</b> El H<sub>2</sub> con el <b>catalizador de Lindlar</b> (Pd envenenado con plomo y quinolina) adiciona un H<sub>2</sub>, sin: el alqueno <b>cis</b>. El <b>sodio en amoniaco líquido</b> adiciona un electrón, un protón, un electrón, un protón; el intermediario se acomoda con sus grupos separados: el alqueno <b>trans</b>. El Pd común con H<sub>2</sub> llega hasta el alcano.</p>
      <p>La <b>hidratación</b> (H<sub>2</sub>O, H<sub>2</sub>SO<sub>4</sub>, HgSO<sub>4</sub>) da un enol, que se convierte en una cetona; un alquino terminal da una metilcetona.</p>
      <p><b>Los alquinos terminales son ácidos.</b> Un ≡C–H tiene un pKa de cerca de ${M.ALKYNE.pKa.ethyne}, frente a ${M.ALKYNE.pKa.ethene} para un C–H de alqueno: el orbital sp que contiene el par tiene la mitad de carácter s, cerca del núcleo. El NaNH<sub>2</sub> (el pKa del amoniaco es ${M.ALKYNE.pKa.ammonia}) lo elimina, y el anión acetiluro es un nucleófilo que forma nuevos enlaces C–C con haluros de alquilo primarios por SN2.</p>`,
    cam: { target: [ST.alkyne, 0, 0], az: 0, el: 6, dist: 37 }, lit: 'reduce', look: {}, scene: 'alkyne',
    fig: "De alquino a alqueno cis o trans",
  },
];

const hbrU = s => M.hbrAt(M.tOf(s, 'hbr')).u;
export const PLATES = {
  bars: { text: "Calor liberado cuando se adiciona H₂ a cada alqueno. Todos terminan como alcanos, así que menos calor significa que el alqueno partió más abajo: es más estable.", facts: () => M.HYDRO.filter((_, k) => k % 2 === 0).map(h => [h.name, `${h.dH} kJ/mol`]) },
  this: { text: "El alqueno mostrado arriba y su calor de hidrogenación.", facts: s => { const k = M.heatAt(M.tOf(s, 'heat')).i; return [['alkene', M.HYDRO[k].name], ['ΔH', `${M.HYDRO[k].dH} kJ/mol`]]; } },
  ...Object.fromEntries(M.HYDRO.map(h => [h.key, { text: `${h.name[0].toUpperCase() + h.name.slice(1)}, con este número de grupos alquilo en el doble enlace (carbonos en rojo): ${h.subs}.`, facts: () => [["calor de hidrogenación", `${h.dH} kJ/mol`]] }])),
  hbr: { text: "Propeno y HBr. El H (rojo) se adiciona al extremo CH₂; el Br (azul) queda en el carbono central.", facts: s => [['now', M.HBR.states[Math.round(hbrU(s))]], ['product', '2-bromopropane']] },
  cation: { text: "El carbocatión secundario y su orbital p vacío. Dos grupos alquilo lo estabilizan.", facts: () => [['type', "secundario (2°)"]] },
  arrows: { text: "Primera flecha: el par π toma el protón del HBr. Segunda: el par del bromuro se enlaza al catión.", facts: () => [['steps', '2']] },
  paths: { text: "Energía de las dos trayectorias posibles: a través del catión secundario (tinta) o del primario (azul). Gana la trayectoria más baja.", facts: () => [["trayectoria más rápida", "vía el catión 2°"]] },
  alkene: { text: "Propeno: el doble enlace (azul) donde se adiciona el agua.", facts: () => [] },
  markov: { text: "Propan-2-ol: OH en el carbono más sustituido. Por hidratación catalizada por ácido u oximercuración.", facts: () => [['rule', "Markovnikov"]] },
  boron: { text: "Propan-1-ol: OH en el carbono del extremo. Por hidroboración–oxidación.", facts: () => [['rule', 'non-Markovnikov'], ['stereo', 'syn']] },
  routes: { text: "Qué ruta produce qué alcohol. La flecha muestra la ruta nombrada arriba.", facts: s => { const k = M.hydAt(M.tOf(s, 'hyd')).i, h = M.HYDRATION[k]; return [['route', h.name], ['reagents', h.reagent], ['rearranges', h.rearranges ? 'can' : 'no']]; } },
  ethylene: { text: "Etileno y Br₂. El primer Br (rojo) forma un puente entre ambos carbonos; el segundo sale como bromuro (azul) y regresa por debajo.", facts: s => [['now', M.BR2.states[Math.round(M.br2At(M.tOf(s, 'br2')).u)]]] },
  attack: { text: "El bromuro ataca un carbono por la cara opuesta al Br puente y abre el anillo.", facts: () => [['addition', 'anti']] },
  metal: { text: "La superficie del catalizador, que sostiene átomos de H separados del H₂.", facts: () => [['metals', "Pd, Pt, Ni"]] },
  ethane: { text: "El etileno se posa plano, toma dos H (rojo) del lado del metal y sale como etano.", facts: s => [['now', M.H2.states[Math.round(M.h2At(M.tOf(s, 'h2')).u)]], ['addition', 'syn']] },
  yne: { text: "But-2-ino. Los dos carbonos sp (rojo) y sus vecinos están en línea recta.", facts: () => [['bonds', "1 σ + 2 π"]] },
  lindlar: { text: "cis-But-2-eno, a partir de H₂ con el catalizador de Lindlar: ambos H se adicionan por una misma cara.", facts: () => [['E/Z', 'Z']] },
  dissolving: { text: "trans-But-2-eno, a partir de sodio en amoniaco líquido.", facts: () => [['E/Z', 'E']] },
  reduce: { text: "Dos reducciones del mismo alquino, al alqueno cis y al trans.", facts: () => [] },
};
