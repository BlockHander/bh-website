// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const Y = M.YIELD, P = M.PO;
const CYC = { target: [ST.cycle, 0, 0], az: 0, el: 4, dist: 36 };

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "El ciclo del ácido cítrico", sub: "entran dos carbonos, salen dos CO₂",
    body: `
      <p class="lede">La glucólisis deja la mayor parte de la energía de la glucosa en el piruvato. El ciclo del ácido cítrico, en la matriz mitocondrial, termina el trabajo: oxida el grupo acetilo de dos carbonos hasta dos CO<sub>2</sub> y carga los electrones en transportadores.</p>
      <p>La figura es el ciclo. Un grupo acetilo (carbonos rojos) se une al <b>oxaloacetato</b> de cuatro carbonos para formar citrato de seis carbonos. Ocho pasos después, dos carbonos han salido como CO<sub>2</sub> y el oxaloacetato regresa, listo para el siguiente acetilo. En el camino, el ciclo produce ${Y.nadh} NADH, ${Y.fadh2} FADH<sub>2</sub> y ${Y.gtp} GTP.</p>
      <p>Se llama <b>ciclo de Krebs</b> por Hans Krebs, quien lo dilucidó en 1937, y <b>ciclo de los ácidos tricarboxílicos (ATC)</b> por los tres grupos carboxilo del citrato.</p>
      <p>Este capítulo va del piruvato al acetil-CoA, recorre los ocho pasos, repasa las cuentas de energía del ciclo y sus controles, y termina con las grasas: el otro combustible que alimenta el ciclo, dos carbonos a la vez.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "El ciclo, una vuelta",
  },
  {
    kicker: '5.1', title: "Del piruvato al acetil-CoA", sub: "el complejo de la piruvato deshidrogenasa",
    body: `
      <p class="lede">El piruvato entra en la mitocondria y se oxida: su grupo carboxilo sale como CO<sub>2</sub> y los dos carbonos restantes se unen a la coenzima A.</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \text{CoA-SH} + \mathrm{NAD^+} \rightarrow \text{acetyl-CoA} + \mathrm{CO_2} + \mathrm{NADH}, \quad \Delta G'^\circ = ${M.PDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>El <b>complejo de la piruvato deshidrogenasa</b> consta de tres enzimas, con muchas copias de cada una, ensambladas en una sola partícula: la E1 elimina el CO<sub>2</sub>, la E2 transfiere el grupo acetilo a la CoA y la E3 pasa los electrones al NAD<sup>+</sup>. El intermediario nunca sale del complejo; un brazo de lipoílo largo y flexible de la E2 lo lleva de un sitio activo al siguiente.</p>
      <table class="data">
        <tr><th>cofactor</th><th>de la vitamina</th><th>usado por</th></tr>
        ${M.COFACTORS.map(([c, v, e]) => `<tr><td>${c}</td><td>${v || '—'}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>La falta de tiamina (vitamina B<sub>1</sub>) paraliza este paso. La enfermedad resultante, el <b>beriberi</b>, afecta primero a los nervios y al corazón, porque el cerebro funciona casi por completo con glucosa.</p>
      <p>El paso es irreversible. Los animales no pueden convertir el acetil-CoA de nuevo en piruvato, así que no pueden fabricar glucosa a partir de ácidos grasos, cuyos carbonos llegan todos como acetil-CoA.</p>`,
    cam: { target: [ST.pdh + 0.6, 0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'complex', look: { ctl: 0 }, scene: 'pdh',
    fig: "El piruvato pierde un carbono",
  },
  {
    kicker: '5.2', title: "Ocho pasos", sub: "condensar, reordenar, oxidar, regenerar",
    body: `
      <p class="lede">El ciclo tiene un plan sencillo: construir un ácido de seis carbonos, quitarle dos carbonos como CO<sub>2</sub> con dos oxidaciones y luego reconstruir el oxaloacetato a partir del resto de cuatro carbonos con otras dos.</p>
      <table class="data">
        <tr><th>paso</th><th>enzima</th><th>producto</th><th>desprende</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${M.CYCLE[(k + 1) % M.CYCLE.length][0]}</td><td>${/acetyl/.test(s[4]) ? '' : s[4]}</td></tr>`).join('')}
      </table>
      <ul>
        <li>El <b>paso 1</b> condensa acetil-CoA con oxaloacetato; la hidrólisis del tioéster lo vuelve muy favorable.</li>
        <li>El <b>paso 2</b> mueve el hidroxilo a un carbono que se pueda oxidar.</li>
        <li>Los <b>pasos 3 y 4</b> son <b>descarboxilaciones oxidativas</b>: cada una libera CO<sub>2</sub> y NADH. La α-cetoglutarato deshidrogenasa funciona exactamente como el complejo de la piruvato deshidrogenasa, con los mismos cofactores.</li>
        <li>El <b>paso 5</b> usa la energía del tioéster de la succinil-CoA para producir GTP (o ATP), una fosforilación a nivel de sustrato.</li>
        <li>Los <b>pasos 6 a 8</b> convierten el succinato de nuevo en oxaloacetato: una oxidación que produce FADH<sub>2</sub>, una hidratación y una oxidación que produce NADH. La succinato deshidrogenasa es la única enzima del ciclo unida a la membrana interna; también es el Complejo II de la cadena respiratoria.</li>
      </ul>`,
    cam: CYC, lit: 'outputs', look: { ctl: 0 }, scene: 'cycle',
    fig: "Recorriendo los ocho pasos",
  },
  {
    kicker: '5.3', title: "Lo que rinde una vuelta", sub: "y adónde van los carbonos",
    body: `
      <p class="lede">El ciclo casi no produce ATP por sí mismo. Su producto son electrones, que el NADH y el FADH<sub>2</sub> llevan a la cadena respiratoria, donde equivalen a la mayor parte del ATP que fabrica la célula.</p>
      <div class="eq">${tex(String.raw`\text{acetyl-CoA} + 3\,\mathrm{NAD^+} + \mathrm{FAD} + \mathrm{GDP} + \mathrm{P_i} + 2\,\mathrm{H_2O} \rightarrow 2\,\mathrm{CO_2} + \text{CoA} + 3\,\mathrm{NADH} + \mathrm{FADH_2} + \mathrm{GTP} + 3\,\mathrm{H^+}`)}</div>
      <p><b>Ejemplo resuelto.</b> Cada NADH equivale a unos ${P.nadh} ATP en la fosforilación oxidativa y cada FADH<sub>2</sub> a unos ${P.fadh2} (capítulo 6). Una vuelta equivale a ${Y.nadh} × ${P.nadh} + ${Y.fadh2} × ${P.fadh2} + ${Y.gtp} = ${M.atpPerAcetyl} ATP. Una glucosa produce dos acetil-CoA, así que el ciclo equivale a ${2 * M.atpPerAcetyl} ATP por glucosa, frente a los 2 de la glucólisis.</p>
      <p><b>Siguiendo los carbonos.</b> Los dos carbonos que salen como CO<sub>2</sub> en los pasos 3 y 4 no son los dos que acaban de entrar. En la figura, los carbonos del acetilo (rojos) sobreviven a la vuelta; el CO<sub>2</sub> proviene de los carbonos del oxaloacetato (tinta). Los carbonos del acetilo se pierden solo en vueltas posteriores. Tras muchas vueltas, todo carbono del acetil-CoA se oxida, pero ninguna vuelta por sí sola produce oxaloacetato a partir de ese acetil-CoA.</p>
      <p>Como el ciclo devuelve su oxaloacetato, una pequeña cantidad de este puede procesar cualquier cantidad de acetil-CoA: es <b>catalítico</b>. Los intermediarios que se desvían para la biosíntesis (α-cetoglutarato a glutamato, oxaloacetato a aspartato, succinil-CoA a hemo) deben reponerse, página 5.5.</p>`,
    cam: CYC, lit: 'carbons', look: { ctl: 0 }, scene: 'cycle',
    fig: "Los carbonos del acetilo sobreviven a la vuelta",
  },
  {
    kicker: '5.4', title: "Las cuentas de energía del ciclo", sub: "un paso cuesta arriba, arrastrado por el siguiente",
    body: `
      <p class="lede">La mayoría de los pasos van cuesta abajo, pero el último, de malato a oxaloacetato, es muy desfavorable en condiciones estándar. Aun así, el ciclo sigue girando.</p>
      <table class="data">
        <tr><th>paso</th><th>enzima</th><th>Δ<i>G</i>′° (kJ/mol)</th></tr>
        ${M.CYCLE.map((s, k) => `<tr><td>${k + 1}</td><td>${s[2]}</td><td>${sgn(s[3])}</td></tr>`).join('')}
      </table>
      <p>El paso 8, la malato deshidrogenasa, tiene Δ<i>G</i>′° = ${sgn(M.CYCLE[7][3])} kJ/mol. En la célula avanza porque la citrato sintasa, paso 1, retira el oxaloacetato tan rápido como se forma, con Δ<i>G</i>′° = ${sgn(M.CYCLE[0][3])} kJ/mol. La concentración de oxaloacetato en la mitocondria se mantiene por debajo de un micromolar, lo que hace que <i>RT</i> ln <i>Q</i> del paso 8 sea grande y negativo.</p>
      <p>Esa es la regla general: no es necesario que cada paso de una vía sea favorable, solo el Δ<i>G</i> real de cada paso en la célula, y eso se puede lograr retirando los productos.</p>
      <p>En una vuelta, los valores de Δ<i>G</i>′° suman ${f1(M.sumDG0)} kJ/mol (contando los dos pasos parciales de la aconitasa juntos como el paso 2). Las grandes liberaciones ocurren en los tres pasos prácticamente irreversibles, y es ahí donde se controla el ciclo.</p>`,
    cam: { target: [ST.dg, 0.6, 0], az: 0, el: 4, dist: 36 }, lit: 'pair', look: { ctl: 0 }, scene: 'dg',
    fig: "ΔG°′ de cada paso",
  },
  {
    kicker: '5.5', title: "Control y reposición", sub: "pasos regulados y reacciones anapleróticas",
    body: `
      <p class="lede">El ciclo corre solo tan rápido como la cadena respiratoria puede recibir su NADH. Se frena en sus pasos irreversibles y se repone cuando se retiran sus intermediarios.</p>
      <ul>
        <li>La <b>piruvato deshidrogenasa</b> (la puerta de entrada al ciclo) es inhibida por sus productos, el acetil-CoA y el NADH, y por el ATP. También se apaga por fosforilación mediante la PDH cinasa, que esas mismas señales activan; la PDH fosfatasa, activada por Ca<sup>2+</sup> en el músculo que trabaja, la vuelve a encender.</li>
        <li>La <b>citrato sintasa</b> es inhibida por el NADH, la succinil-CoA y el propio citrato.</li>
        <li>La <b>isocitrato deshidrogenasa</b> es activada por el ADP y el Ca<sup>2+</sup>, e inhibida por el ATP.</li>
        <li>La <b>α-cetoglutarato deshidrogenasa</b> es inhibida por sus productos, la succinil-CoA y el NADH, y activada por el Ca<sup>2+</sup>.</li>
      </ul>
      <p>La lógica: un cociente NADH/NAD<sup>+</sup> o ATP/ADP alto significa que la célula tiene energía y el ciclo se frena; el Ca<sup>2+</sup>, la señal de la contracción muscular, lo acelera antes de que el ATP tenga oportunidad de bajar.</p>
      <p><b>Anaplerosis</b> («rellenar»). La reacción de reposición más importante es la de la <b>piruvato carboxilasa</b>: piruvato + CO<sub>2</sub> + ATP → oxaloacetato. El acetil-CoA la activa, así que cuando los grupos acetilo se acumulan por falta de oxaloacetato al que unirse, la célula produce más oxaloacetato.</p>`,
    cam: CYC, lit: 'control', look: { ctl: 1 }, scene: 'cycle',
    fig: "Los pasos regulados",
  },
  {
    kicker: '5.6', title: "Las grasas alimentan el ciclo", sub: "β-oxidación, dos carbonos a la vez",
    body: `
      <p class="lede">Los ácidos grasos son el combustible más rico del cuerpo. En la mitocondria se cortan en acetil-CoA, dos carbonos a la vez, y cada ronda produce además un FADH<sub>2</sub> y un NADH.</p>
      <p>Primero, un ácido graso se <b>activa</b> a su tioéster de CoA en el citosol, con un costo de dos enlaces fosfoanhídrido (ATP → AMP + PP<sub>i</sub>), y la lanzadera de carnitina lo lleva a la matriz. Después, cada ronda de <b>β-oxidación</b> consta de cuatro pasos: una oxidación (FADH<sub>2</sub>), una hidratación, una segunda oxidación (NADH) y la tiólisis por la CoA, que corta un acetil-CoA y deja una cadena dos carbonos más corta.</p>
      <p><b>Ejemplo resuelto: palmitato</b> (${M.PALM.n} carbonos). ${M.rounds} rondas lo cortan en ${M.rounds + 1} acetil-CoA (la última ronda deja dos):</p>
      <table class="data">
        <tr><th></th><th>cantidad</th><th>ATP cada uno</th><th>ATP</th></tr>
        <tr><td>FADH<sub>2</sub></td><td>${M.rounds}</td><td>${P.fadh2}</td><td>${M.rounds * P.fadh2}</td></tr>
        <tr><td>NADH</td><td>${M.rounds}</td><td>${P.nadh}</td><td>${M.rounds * P.nadh}</td></tr>
        <tr><td>acetil-CoA, por el ciclo</td><td>${M.rounds + 1}</td><td>${M.atpPerAcetyl}</td><td>${(M.rounds + 1) * M.atpPerAcetyl}</td></tr>
        <tr><td>activación</td><td></td><td></td><td>−${M.ACTIVATION}</td></tr>
        <tr><th>total</th><td></td><td></td><th>${M.palmATP}</th></tr>
      </table>
      <p>El palmitato (masa molar 256 g/mol) da ${M.palmATP} ATP; la glucosa (180 g/mol) da unos 32. Por gramo, la grasa rinde unas ${f1((M.palmATP / 256) / (32 / 180))} veces más ATP que el azúcar y se almacena sin agua.</p>`,
    cam: { target: [ST.beta, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'acetylcoa', look: { ctl: 0 }, scene: 'beta',
    fig: "Palmitato, cortado en ocho",
  },
];

export const PLATES = {
  pyruvate: { text: "Piruvato, de la glucólisis. Su carbono carboxilo sale como CO₂; los otros dos forman el grupo acetilo (rojo).", facts: () => [['carbons', '3']] },
  coa: { text: "Coenzima A: un transportador largo que termina en un tiol. El grupo acetilo viaja en él como un tioéster de alta energía.", facts: () => [["de la vitamina", "pantotenato (B₅)"]] },
  complex: { text: "El complejo de la piruvato deshidrogenasa: E1, E2 y E3, con cinco cofactores, que pasan el intermediario de un sitio a otro.", facts: () => [['ΔG°′', `${M.PDH.dG0} kJ/mol`]] },
  nad: { text: "El NAD⁺ toma los dos electrones retirados del piruvato y se convierte en NADH.", facts: () => [] },
  co2: { text: "El primer carbono de la degradación de la glucosa que se oxida por completo.", facts: () => [] },
  stations: { text: "Los ocho intermediarios. El oxaloacetato, usado en el paso 1, se forma de nuevo en el paso 8.", facts: () => M.CYCLE.map(s => [s[0], `${s[1]} C`]) },
  carbons: { text: "El esqueleto de carbono que da la vuelta. Rojo: los dos carbonos del acetil-CoA de esta vuelta. Tinta: los cuatro del oxaloacetato, dos de los cuales salen como CO₂.", facts: s => { const k = Math.min(Math.floor(M.cycAt(s.c)), 7); return [['now', M.CYCLE[k][0]], ["siguiente paso", M.CYCLE[k][2]]]; } },
  outputs: { text: "Por vuelta: 2 CO₂ (pasos 3, 4), 3 NADH (pasos 3, 4, 8), 1 FADH₂ (paso 6), 1 GTP (paso 5).", facts: () => [['worth', `${M.atpPerAcetyl} ATP`]] },
  control: { text: "Los tres pasos lejos del equilibrio dentro del ciclo, cada uno regulado por el estado de energía de la célula.", facts: () => M.CONTROL.map(k => [`step ${k + 1}`, M.CYCLE[k][2]]) },
  pair: { text: "Citrato sintasa (paso 1) y malato deshidrogenasa (paso 8). La gran caída del primero arrastra al segundo, cuesta arriba.", facts: () => [["paso 1", `${M.CYCLE[0][3]} kJ/mol`], ["paso 8", `+${M.CYCLE[7][3]} kJ/mol`]] },
  steps: { text: "Los demás pasos, con sus cambios de energía libre estándar.", facts: () => [["suma de los ocho", `${f1(M.sumDG0)} kJ/mol`]] },
  chain: { text: "Palmitoil-CoA, que se acorta dos carbonos en cada ronda desde su extremo de CoA.", facts: s => [["rondas hechas", `${M.palmDone(s.c)} of ${M.rounds}`], ["carbonos restantes", `${Math.max(M.PALM.n - 2 * M.palmDone(s.c), 0)}`]] },
  acetylcoa: { text: "Los acetil-CoA cortados, cada uno listo para recorrer el ciclo del ácido cítrico.", facts: () => [["del palmitato", `${M.rounds + 1}`]] },
  carriers: { text: "Un FADH₂ y un NADH por ronda, para la cadena respiratoria.", facts: () => [["por palmitato", `${M.rounds} each`], ["ATP total", `${M.palmATP}`]] },
};
