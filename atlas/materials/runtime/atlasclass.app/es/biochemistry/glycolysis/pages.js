// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const sgn = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x);
const sci = x => { const e = Math.floor(Math.log10(x)), m = x / 10 ** e; return `${m.toFixed(1)} × 10<sup>${e}</sup>`; };
const A = M.ATP;
const lnQ = Math.log(A.adp * A.pi / A.atp);
const keqATP = M.keq(A.dG0);
const ald = M.STEPS[3];

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Glucólisis", sub: "la glucosa se parte, se produce ATP, se gasta NAD⁺",
    body: `
      <p class="lede">La glucólisis parte una glucosa en dos piruvatos en diez pasos, en el citosol de casi todas las células de la Tierra. No necesita oxígeno y rinde dos ATP.</p>
      <p>La figura sigue los seis carbonos de la glucosa (negros) a lo largo de la vía. En los primeros cinco pasos, la <b>fase preparatoria</b>, la célula <i>gasta</i> dos ATP para poner fosfatos (rojos) en el azúcar y luego la corta en dos mitades de tres carbonos. En los últimos cinco, la <b>fase de beneficio</b>, cada mitad se oxida y rinde dos ATP, cuatro en total, y un NADH.</p>
      <div class="eq">${tex(String.raw`\text{glucose} + 2\,\mathrm{NAD^+} + 2\,\mathrm{ADP} + 2\,\mathrm{P_i} \rightarrow 2\,\text{pyruvate} + 2\,\mathrm{NADH} + 2\,\mathrm{H^+} + 2\,\mathrm{ATP} + 2\,\mathrm{H_2O}`)}</div>
      <p>Este capítulo empieza con la contabilidad de energía libre que hace funcionar al metabolismo, luego recorre la vía, encuentra los tres pasos que fijan su dirección y su velocidad, sigue lo que le pasa al NADH cuando no hay oxígeno y termina con la vía que corre en sentido contrario: la <b>gluconeogénesis</b>.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'carbons', look: { gng: 0 }, scene: 'path',
    fig: "Glucosa, a lo largo de diez pasos",
  },
  {
    kicker: '4.1', title: "Energía libre y ATP", sub: "ΔG = ΔG°′ + RT ln Q",
    body: `
      <p class="lede">Una reacción avanza solo si su cambio de energía libre es negativo. En una célula, ese cambio depende de las concentraciones, no solo del valor estándar de una tabla.</p>
      <div class="eq">${tex(String.raw`\Delta G = \Delta G'^\circ + RT \ln Q, \qquad \Delta G'^\circ = -RT\ln K'_{eq}`)}</div>
      <p>Δ<i>G</i>′° es el cambio en condiciones estándar bioquímicas (1 M de todo, pH 7). <i>Q</i> es el cociente entre productos y reactivos realmente presentes. En el equilibrio, Δ<i>G</i> = 0.</p>
      <p>El <b>ATP</b> transporta energía libre entre reacciones. Quitar su fosfato terminal (γ) libera mucha: Δ<i>G</i>′° = ${A.dG0} kJ/mol (<i>K</i>′<sub>eq</sub> ≈ ${sci(keqATP)} a 37 °C). Sus productos se estabilizan por resonancia y por una menor aglomeración de cargas negativas.</p>
      <p><b>Ejemplo resuelto.</b> En un glóbulo rojo humano, [ATP] = ${A.atp * 1e3} mM, [ADP] = ${A.adp * 1e3} mM, [P<sub>i</sub>] = ${A.pi * 1e3} mM. A 37 °C, <i>RT</i> = ${f2(M.RT)} kJ/mol:</p>
      <div class="eq">${tex(String.raw`\Delta G = ${A.dG0} + ${f2(M.RT)}\ln\frac{(${A.adp * 1e3}\times10^{-3})(${A.pi * 1e3}\times10^{-3})}{${A.atp * 1e3}\times10^{-3}} = ${A.dG0} + (${f1(M.RT * lnQ)}) = ${f1(M.dGcell)}\ \text{kJ/mol}`)}</div>
      <p>La célula mantiene el ATP muy lejos del equilibrio con el ADP, así que su hidrólisis libera mucho más que el valor de la tabla. Esa es la energía libre que la célula gasta.</p>
      <p><b>Acoplamiento.</b> Una reacción desfavorable avanza cuando comparte un intermediario con una favorable, de modo que los dos Δ<i>G</i> se suman. Glucosa + P<sub>i</sub> → glucosa 6-fosfato (+13.8 kJ/mol) no ocurre; glucosa + ATP → glucosa 6-fosfato + ADP sí (${M.STEPS[0][3]} kJ/mol), el primer paso de la glucólisis.</p>`,
    cam: { target: [ST.atp - 0.6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'gamma', look: {}, scene: 'atp',
    fig: "ATP, que pierde y recupera su fosfato γ",
  },
  {
    kicker: '4.2', title: "Los diez pasos", sub: "se invierten dos ATP, se cobran cuatro",
    body: `
      <p class="lede">Cada paso lo cataliza su propia enzima. La lógica es atrapar la glucosa, partirla en dos mitades iguales y luego pasar grupos fosfato al ADP.</p>
      <table class="data">
        <tr><th>paso</th><th>enzima</th><th>qué ocurre</th></tr>
        <tr><td>1</td><td>hexocinasa</td><td>el ATP fosforila la glucosa y la atrapa en la célula</td></tr>
        <tr><td>2</td><td>fosfohexosa isomerasa</td><td>de glucosa 6-P a fructosa 6-P</td></tr>
        <tr><td>3</td><td>fosfofructocinasa-1</td><td>se gasta un segundo ATP: fructosa 1,6-bisfosfato (el paso comprometido)</td></tr>
        <tr><td>4</td><td>aldolasa</td><td>el azúcar de seis carbonos se corta en dos triosas</td></tr>
        <tr><td>5</td><td>triosa fosfato isomerasa</td><td>de DHAP a gliceraldehído 3-P, para que ambas mitades continúen</td></tr>
        <tr><td>6</td><td>gliceraldehído 3-P deshidrogenasa</td><td>oxidación: de NAD<sup>+</sup> a NADH, y se añade P<sub>i</sub></td></tr>
        <tr><td>7</td><td>fosfoglicerato cinasa</td><td>el 1,3-BPG cede un fosfato al ADP: ATP</td></tr>
        <tr><td>8</td><td>fosfoglicerato mutasa</td><td>el fosfato pasa del C-3 al C-2</td></tr>
        <tr><td>9</td><td>enolasa</td><td>se retira agua: fosfoenolpiruvato (PEP)</td></tr>
        <tr><td>10</td><td>piruvato cinasa</td><td>el PEP cede su fosfato al ADP: ATP</td></tr>
      </table>
      <p>Los pasos 6 a 10 ocurren dos veces por glucosa. Los pasos 7 y 10 son <b>fosforilación a nivel de sustrato</b>: un fosfato que pasa directamente de un sustrato de alta energía al ADP. La cuenta: −2 ATP en los pasos 1 y 3, +2 en el paso 7 y +2 en el paso 10, un neto de <b>2 ATP</b>, más <b>2 NADH</b> del paso 6.</p>
      <p>El piruvato aún guarda la mayor parte de la energía de la glucosa. Con oxígeno, sigue al ciclo del ácido cítrico (capítulo 5); sin él, se reduce (página 4.5).</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'energy', look: { gng: 0 }, scene: 'path',
    fig: "La cuenta: −2, +4",
  },
  {
    kicker: '4.3', title: "Qué pasos deciden", sub: "lejos del equilibrio y cerca de él",
    body: `
      <p class="lede">Lo que importa en una célula es el Δ<i>G</i>, no el Δ<i>G</i>′°. Medidos en glóbulos rojos, siete pasos de la glucólisis están cerca del equilibrio y tres están lejos de él.</p>
      <table class="data">
        <tr><th>paso</th><th>Δ<i>G</i>′° (kJ/mol)</th><th>Δ<i>G</i> en un glóbulo rojo</th></tr>
        ${M.STEPS.map(s => `<tr><td>${s[0]}</td><td>${sgn(s[3])}</td><td>${sgn(s[4])}</td></tr>`).join('')}
      </table>
      <p><b>Cerca del equilibrio</b> (Δ<i>G</i> próximo a 0): estos pasos corren en la dirección que las concentraciones les imponen. La aldolasa es el caso llamativo: Δ<i>G</i>′° = +${ald[3]} kJ/mol, muy desfavorable sobre el papel, pero ${sgn(ald[4])} kJ/mol en la célula, porque sus productos se mantienen a concentraciones muy bajas (dos productos a partir de un sustrato hacen pequeño a <i>Q</i>).</p>
      <p><b>Lejos del equilibrio</b>: los pasos 1 (hexocinasa), 3 (fosfofructocinasa-1) y 10 (piruvato cinasa). Son prácticamente irreversibles, dan a la vía su dirección y es donde se <b>regula</b>: cambiar la actividad de una enzima cercana al equilibrio apenas modificaría el flujo, pero estas tres lo controlan.</p>
      <p>En toda la vía, los valores de Δ<i>G</i>′° de la tabla (contando dos veces los pasos 6–10) suman ${f1(M.sumDG0)} kJ/mol, y los Δ<i>G</i>, ${f1(M.sumDG)} kJ/mol. La glucólisis va cuesta abajo de principio a fin.</p>`,
    cam: { target: [ST.profile, -1.2, 0], az: 0, el: 4, dist: 40 }, lit: 'irrev', look: {}, scene: 'profile',
    fig: "ΔG de cada paso, en un glóbulo rojo",
  },
  {
    kicker: '4.4', title: "Regulación de la glucólisis", sub: "la fosfofructocinasa-1 lee la energía de la célula",
    body: `
      <p class="lede">La célula hace correr la glucólisis rápido cuando necesita ATP y despacio cuando tiene de sobra. El principal punto de control es la fosfofructocinasa-1 (PFK-1), el primer paso comprometido solo con la glucólisis.</p>
      <ul>
        <li>El <b>ATP</b> es a la vez sustrato de la PFK-1 e inhibidor alostérico: a concentración alta se une a un sitio regulador y aumenta la <i>K</i><sub>0.5</sub> de la enzima para la fructosa 6-fosfato. En la figura (números hipotéticos), <i>K</i><sub>0.5</sub> oscila entre ${M.PFK.lowATP} y ${M.PFK.highATP} mM.</li>
        <li>El <b>AMP</b> y el <b>ADP</b>, que aumentan al usarse el ATP, eliminan la inhibición. Como la adenilato cinasa mantiene 2 ADP ⇌ ATP + AMP cerca del equilibrio, una pequeña caída del ATP produce un gran aumento relativo del AMP: una señal sensible.</li>
        <li>El <b>citrato</b>, señal de que el ciclo del ácido cítrico está lleno, inhibe la PFK-1.</li>
        <li>La <b>fructosa 2,6-bisfosfato</b>, que se produce cuando el azúcar en sangre es alto (señalado por la insulina), es un potente activador en el hígado.</li>
      </ul>
      <p>Con ${M.PFK.highATP / 2} mM de fructosa 6-fosfato, la enzima trabaja a ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.lowATP) * 100)}% de su máximo con ATP bajo y a ${Math.round(M.pfkRate(M.PFK.highATP / 2, M.PFK.highATP) * 100)}% con ATP alto.</p>
      <p>Los otros dos pasos irreversibles también se regulan: la hexocinasa es inhibida por su propio producto, la glucosa 6-fosfato; la piruvato cinasa es inhibida por el ATP y la alanina y activada por la fructosa 1,6-bisfosfato (activación <b>por anticipación</b> desde el paso anterior).</p>`,
    cam: { target: [ST.pfk, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pfkNow', look: {}, scene: 'pfk',
    fig: "El ATP frena la PFK-1",
  },
  {
    kicker: '4.5', title: "Fermentación", sub: "regenerar NAD⁺ sin oxígeno",
    body: `
      <p class="lede">El paso 6 necesita NAD<sup>+</sup> y una célula tiene muy poco. Sin oxígeno para reoxidar el NADH, la glucólisis se detendría en segundos, a menos que la célula encuentre otra forma de deshacerse de los electrones.</p>
      <p>La respuesta es entregárselos al piruvato. En la <b>fermentación láctica</b> (músculo en una carrera corta, glóbulos rojos, muchas bacterias), la lactato deshidrogenasa reduce el piruvato a lactato:</p>
      <div class="eq">${tex(String.raw`\text{pyruvate} + \mathrm{NADH} + \mathrm{H^+} \rightarrow \text{lactate} + \mathrm{NAD^+}, \qquad \Delta G'^\circ = ${M.LDH.dG0}\ \text{kJ/mol}`)}</div>
      <p>La figura es el circuito: el NAD<sup>+</sup> (blanco) recoge electrones en la GAPDH y se convierte en NADH (azul); el NADH los cede al piruvato en la LDH y vuelve a ser NAD<sup>+</sup>. No se produce NADH neto y la célula conserva los <b>2 ATP</b> por glucosa de la glucólisis.</p>
      <p>En la <b>fermentación alcohólica</b> (levaduras), el piruvato se descarboxila primero a acetaldehído, con liberación de CO<sub>2</sub>, y el NADH reduce el acetaldehído a etanol. El CO<sub>2</sub> hace subir el pan; el etanol está en la cerveza y el vino.</p>
      <p>Dos ATP por glucosa es un rendimiento pequeño. Oxidar por completo la glucosa con oxígeno da unos 30 a 32 (capítulo 6), así que una célula que fermenta consume glucosa unas quince veces más rápido para obtener el mismo ATP. El lactato que produce el músculo va al hígado, que lo convierte de nuevo en glucosa: el <b>ciclo de Cori</b>.</p>`,
    cam: { target: [ST.ferm, 0, 0], az: 0, el: 6, dist: 32 }, lit: 'carriers', look: {}, scene: 'ferm',
    fig: "NAD⁺ y NADH, dando vueltas",
  },
  {
    kicker: '4.6', title: "Gluconeogénesis", sub: "fabricar glucosa rodeando los pasos irreversibles",
    body: `
      <p class="lede">El hígado y los riñones fabrican glucosa a partir de piruvato, lactato, glicerol y la mayoría de los aminoácidos. Usan en sentido inverso los siete pasos reversibles de la glucólisis y enzimas nuevas para sortear los tres que no se pueden invertir.</p>
      <table class="data">
        <tr><th>desvío</th><th>enzimas</th><th>rodea</th></tr>
        ${M.BYPASS.map(([r, e, s]) => `<tr><td>${r}</td><td>${e}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>El primer desvío requiere dos pasos y dos compartimentos: la piruvato carboxilasa, en la mitocondria, usa ATP para añadir CO<sub>2</sub> y formar oxaloacetato; la PEP carboxicinasa gasta GTP para quitarlo de nuevo y formar PEP. Gastar energía dos veces es lo que hace favorable el sentido inverso.</p>
      <p><b>El costo.</b> Pasar de dos piruvatos a una glucosa requiere ${M.GNG.atp} ATP, ${M.GNG.gtp} GTP y ${M.GNG.nadh} NADH, frente a los 2 ATP y 2 NADH que da la glucólisis en el otro sentido. Los cuatro enlaces fosfoanhídrido adicionales son el precio de que ambos sentidos vayan cuesta abajo.</p>
      <p><b>Regulación recíproca.</b> Si ambas vías funcionaran a la vez, la célula solo quemaría ATP en un <b>ciclo fútil</b>. Por eso las señales que aceleran una frenan la otra: la fructosa 2,6-bisfosfato y el AMP activan la PFK-1 e inhiben la fructosa 1,6-bisfosfatasa; el acetil-CoA activa la piruvato carboxilasa y a la vez inhibe la oxidación del piruvato.</p>`,
    cam: { target: [ST.path, -0.4, 0], az: 0, el: 4, dist: 42 }, lit: 'bypass', look: { gng: 1 }, scene: 'path',
    fig: "Tres desvíos remontan la vía",
  },
];

export const PLATES = {
  adenosine: { text: "Adenosina: la base adenina unida al azúcar ribosa. Los fosfatos cuelgan del carbono 5′ de la ribosa.", facts: () => [] },
  phosphates: { text: "Los fosfatos α y β. En el ADP, el fosfato β es el extremo de la cadena.", facts: () => [] },
  gamma: { text: "El fosfato γ: se transfiere a otra molécula o se libera como fosfato inorgánico (Pi).", facts: () => [["ΔG°′ de hidrólisis", `${A.dG0} kJ/mol`], ["ΔG en un glóbulo rojo", `${f1(M.dGcell)} kJ/mol`]] },
  dgbars: { text: "La misma reacción, dos cambios de energía libre: con 1 M de todo y con las concentraciones que mantiene la célula.", facts: () => [["ATP, ADP, Pi", `${A.atp * 1e3}, ${A.adp * 1e3}, ${A.pi * 1e3} mM`]] },
  stations: { text: "Los diez intermediarios de la glucosa al piruvato. Todos los que siguen a la glucosa llevan un fosfato, que los mantiene dentro de la célula.", facts: () => [] },
  carbons: { text: "Los seis carbonos de la glucosa. Tras la aldolasa y la triosa fosfato isomerasa, dos moléculas idénticas de tres carbonos siguen juntas.", facts: s => { const t = M.tally(s.c); return [["pasos hechos", `${t.k} of ${M.MOVES.length}`]]; } },
  energy: { text: "Energía que entra y sale, por glucosa: 2 ATP gastados (rojo), 4 ATP y 2 NADH producidos (azul).", facts: s => { const t = M.tally(s.c); return [["ATP neto", sgn(t.atp) || '0'], ['NADH', `${t.nadh}`]]; } },
  bypass: { text: "Los tres desvíos que toma la gluconeogénesis alrededor de los pasos irreversibles de la glucólisis.", facts: () => M.BYPASS.map(([, e, s]) => [s, e]) },
  irrev: { text: "Hexocinasa, fosfofructocinasa-1 y piruvato cinasa: ΔG muy negativo en la célula. Fijan la dirección y están regulados.", facts: () => M.STEPS.filter(s => M.IRREV.includes(s[0])).map(s => [s[2], `${s[4]} kJ/mol`]) },
  rev: { text: "Los demás pasos: ΔG cercano a cero, así que las mismas enzimas sirven a la gluconeogénesis en sentido inverso.", facts: () => [] },
  lowATP: { text: "PFK-1 con ATP bajo: alta afinidad por la fructosa 6-fosfato, así que la glucólisis avanza.", facts: () => [['K0.5', `${M.PFK.lowATP} mM`]] },
  highATP: { text: "PFK-1 con ATP alto: el ATP en el sitio regulador reduce su afinidad, así que la glucólisis se frena.", facts: () => [['K0.5', `${M.PFK.highATP} mM`]] },
  pfkNow: { text: "La PFK-1 mientras la carga energética de la célula sube y baja.", facts: s => [['K0.5', `${f1(M.pfkK(s.c))} mM`]] },
  loop: { text: "El camino del NAD⁺: reducido en la glucólisis, reoxidado por la fermentación.", facts: () => [] },
  gapdh: { text: "Gliceraldehído 3-fosfato deshidrogenasa, paso 6: la única oxidación de la glucólisis.", facts: () => [['makes', "2 NADH por glucosa"]] },
  ldh: { text: "Lactato deshidrogenasa: el piruvato toma los electrones del NADH y se convierte en lactato.", facts: () => [['ΔG°′', `${M.LDH.dG0} kJ/mol`]] },
  carriers: { text: "NAD⁺ (blanco) y NADH (azul): un mismo transportador que lleva electrones de la GAPDH a la LDH.", facts: () => [] },
};
