// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Fosforilación oxidativa", sub: "electrones al oxígeno, protones a través de la membrana, ATP producido",
    body: `
      <p class="lede">La glucólisis y el ciclo del ácido cítrico oxidan la glucosa por completo, pero solo producen 4 ATP. Casi toda la energía restante está en los electrones cargados en el NADH y el FADH<sub>2</sub>. La fosforilación oxidativa convierte esos electrones en ATP.</p>
      <p>Ocurre en dos mitades acopladas, ambas en la membrana mitocondrial interna. La <b>cadena respiratoria</b> pasa electrones del NADH al O<sub>2</sub> y usa la energía para bombear protones fuera de la matriz. La <b>ATP sintasa</b> deja que los protones regresen y usa su energía para producir ATP.</p>
      <p>El vínculo entre ambas no es un intermediario químico, sino un gradiente de protones a través de la membrana. Peter Mitchell propuso esta idea <b>quimiosmótica</b> en 1961, frente a una fuerte oposición, y ganó el premio Nobel de 1978 por ella.</p>
      <p>Este capítulo sigue a los electrones por la escalera redox, a través de la cadena, hacia el gradiente y por la turbina que produce ATP; luego suma el ATP por glucosa y muestra qué hacen los venenos.</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "La cadena respiratoria",
  },
  {
    kicker: '6.1', title: "Los electrones caen cuesta abajo", sub: "potencial de reducción y energía libre",
    body: `
      <p class="lede">Cada transportador de electrones tiene un <b>potencial de reducción estándar</b> <i>E</i>°′: qué tan fuerte retiene los electrones. Los electrones fluyen por sí solos de un transportador con <i>E</i>°′ menor a otro con <i>E</i>°′ mayor, liberando energía libre.</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>Aquí <i>n</i> es el número de electrones y <i>F</i> = ${M.F} kJ/(V·mol), la constante de Faraday.</p>
      <table class="data">
        <tr><th>par redox</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>Ejemplo resuelto.</b> Dos electrones del NADH al oxígeno: Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V. Entonces Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol, más que suficiente para varios ATP, a unos 50 kJ/mol cada uno en la célula.</p>
      <p>La cadena libera esta energía por etapas, no de golpe, para que se pueda aprovechar la parte de cada paso.</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "Bajando la escalera",
  },
  {
    kicker: '6.2', title: "La cadena respiratoria", sub: "cuatro complejos y dos transportadores móviles",
    body: `
      <p class="lede">La cadena consta de cuatro grandes complejos proteicos en la membrana interna, unidos por dos pequeños transportadores móviles: la ubiquinona (Q) dentro de la membrana y el citocromo <i>c</i> en su cara externa.</p>
      <table class="data">
        <tr><th>complejo</th><th>función</th><th>H<sup>+</sup> hacia afuera por 2 e<sup>−</sup></th></tr>
        <tr><td>I, NADH deshidrogenasa</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II, succinato deshidrogenasa</td><td>succinato → Q (mediante FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III, citocromo <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → cit <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV, citocromo oxidasa</td><td>cit <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>Los electrones del NADH pasan por I, III y IV: ${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = <b>${M.H_NADH} H<sup>+</sup></b> bombeados. Los electrones del succinato entran en el Complejo II, la propia succinato deshidrogenasa del ciclo del ácido cítrico, y se saltan el Complejo I: <b>${M.H_SUCC} H<sup>+</sup></b>. Por eso el FADH<sub>2</sub> vale menos que el NADH.</p>
      <p>El Complejo IV entrega cuatro electrones a un O<sub>2</sub> y forma dos H<sub>2</sub>O. El oxígeno es el aceptor final de electrones; sin él toda la cadena se detiene y el NADH ya no puede reoxidarse aquí.</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "Los electrones pasan, los protones salen",
  },
  {
    kicker: '6.3', title: "La fuerza protón-motriz", sub: "una batería a través de la membrana",
    body: `
      <p class="lede">Bombear protones fuera de la matriz crea dos gradientes a la vez: uno de concentración (la matriz se vuelve más alcalina) y uno eléctrico (el exterior se vuelve positivo).</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>Ejemplo resuelto.</b> En mitocondrias que respiran, el ΔpH es de unos ${M.PMF.dpH} y el Δψ de unos ${M.PMF.dpsi} V. A 37 °C, la parte química es 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol y la parte eléctrica es ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol. Cada protón bombeado hacia afuera almacena unos <b>${M.dGH.toFixed(0)} kJ/mol</b>, la mayor parte como voltaje.</p>
      <p>Para un NADH, ${M.H_NADH} protones almacenan unos ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol de los ${Math.abs(M.dGtotal).toFixed(0)} que liberan los electrones.</p>
      <p>La membrana interna es casi impermeable a los protones, así que el gradiente se mantiene hasta que los protones regresan por la ATP sintasa. El Δψ medido va de unos 0.15 a 0.20 V; a través de una membrana de apenas 5 nm de grosor, eso es un campo eléctrico de varios cientos de miles de volts por centímetro.</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "Carga y pH a través de la membrana",
  },
  {
    kicker: '6.4', title: "ATP sintasa", sub: "un motor rotatorio que funciona al revés",
    body: `
      <p class="lede">La ATP sintasa es una turbina. Los protones que regresan a la matriz por su parte de membrana, F<sub>o</sub>, hacen girar un anillo de subunidades c y el eje γ unido a él. El eje gira dentro de F<sub>1</sub>, donde se produce el ATP.</p>
      <p><b>El mecanismo de cambio de unión</b> (Paul Boyer). F<sub>1</sub> tiene tres subunidades β catalíticas. El eje γ asimétrico obliga a cada una a adoptar una forma distinta en cada momento:</p>
      <ul>
        <li><b>laxa</b> (L): une ADP y P<sub>i</sub>;</li>
        <li><b>apretada</b> (T): produce ATP, que dentro del sitio está casi en equilibrio con ADP + P<sub>i</sub>;</li>
        <li><b>abierta</b> (O): libera el ATP terminado.</li>
      </ul>
      <p>Cada giro de 120° de γ mueve cada sitio un paso, de modo que se producen <b>${M.SYN.perTurn} ATP por vuelta completa</b>. La energía no se usa para formar el enlace, sino para liberar el ATP fuertemente unido. En 1997, Noji y sus colegas pegaron un filamento fluorescente de actina a γ y lo vieron girar bajo el microscopio.</p>
      <p><b>Protones por ATP.</b> El anillo c de los mamíferos tiene ${M.SYN.c} subunidades, así que una vuelta completa requiere ${M.SYN.c} protones para ${M.SYN.perTurn} ATP: ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} cada uno. Llevar P<sub>i</sub> a la matriz cuesta uno más, así que son unos ${M.hPerATP.toFixed(1)}, que suele redondearse a <b>4</b>.</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "La turbina gira",
  },
  {
    kicker: '6.5', title: "El balance de ATP", sub: "cuánto ATP produce una glucosa",
    body: `
      <p class="lede">Con unos 4 protones por ATP, el NADH (${M.H_NADH} protones) equivale a ${M.PO.nadh} ATP y el FADH<sub>2</sub> (${M.H_SUCC}) equivale a ${M.PO.fadh2}. Estas son las <b>relaciones P/O</b>: ATP producido por cada par de electrones que llega al oxígeno.</p>
      <table class="data">
        <tr><th>fuente, por glucosa</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>total</th><th>${M.total(1)} o ${M.total(2)}</th></tr>
      </table>
      <p>El NADH producido en la glucólisis está en el citosol y la membrana interna no tiene un transportador para él. Sus electrones entran mediante una lanzadera. La <b>lanzadera malato-aspartato</b> (hígado, corazón) los entrega al NAD<sup>+</sup> de la matriz, que vale ${M.PO.nadh} ATP cada uno. La <b>lanzadera del glicerol 3-fosfato</b> (músculo esquelético, cerebro) los entrega al FAD y luego a Q, y solo vale ${M.PO.fadh2}.</p>
      <p>De los ${M.total(1)}, solo 4 provienen de la fosforilación a nivel de sustrato (2 en la glucólisis, 2 GTP en el ciclo). Los otros ${M.total(1) - 4}, casi el 90%, los produce la ATP sintasa.</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "ATP por glucosa",
  },
  {
    kicker: '6.6', title: "Venenos y desacopladores", sub: "bloquear el flujo o ponerlo en cortocircuito",
    body: `
      <p class="lede">Como la cadena y la sintasa están acopladas, bloquear cualquiera de las dos detiene a ambas, y cortar el acoplamiento deja que la cadena funcione sin producir ATP.</p>
      <p><b>Los inhibidores de la cadena</b> detienen el flujo de electrones en un complejo. Todo lo que está antes queda reducido, no se bombea nada y se detiene la síntesis de ATP:</p>
      <table class="data">
        <tr><th>bloquea</th><th>inhibidor</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP sintasa (F<sub>o</sub>)</td><td>oligomicina</td></tr>
      </table>
      <p>El cianuro se une al hierro del hemo <i>a</i><sub>3</sub> del Complejo IV, donde debería unirse el oxígeno, por lo que mata en cuestión de minutos. La oligomicina bloquea el canal de protones de la ATP sintasa; sin camino de regreso para los protones, el gradiente aumenta hasta que las bombas ya no pueden empujar en su contra, y el flujo de electrones también se detiene.</p>
      <p><b>Los desacopladores</b> dejan que los protones regresen a través de la membrana sin pasar por la ATP sintasa. El 2,4-dinitrofenol (DNP), un ácido débil que se disuelve en las membranas, los lleva al otro lado; se vendió como medicamento para adelgazar en la década de 1930 y mató a personas por sobrecalentamiento. La grasa parda hace lo mismo a propósito: la <b>UCP1</b> (termogenina) abre una fuga de protones y la energía sale como calor, que mantiene calientes a los recién nacidos y a los animales en hibernación.</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "El cianuro detiene la cadena",
  },
];

export const PLATES = {
  rungs: { text: "Los transportadores ordenados por potencial de reducción estándar. Los electrones caen desde arriba (E°′ bajo) hasta abajo (E°′ alto).", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "Dos electrones de un NADH, liberados paso a paso en su camino hacia el oxígeno.", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "La membrana mitocondrial interna, plegada en crestas en una mitocondria real y casi impermeable a los protones.", facts: () => [] },
  complexes: { text: "Complejos I a IV. I, III y IV son bombas de protones; II aporta a Q los electrones del succinato.", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "La ubiquinona lleva electrones dentro de la membrana de I y II a III; el citocromo c los lleva de III a IV en la cara externa.", facts: () => [] },
  electrons: { text: "El par de electrones de un NADH, pasando de un transportador a otro.", facts: s => [['stage', ['NADH', "Complejo I", 'Q', "Complejo III", "cit c", "Complejo IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "Los protones que cada complejo bombea de la matriz al espacio intermembrana mientras pasa el par de electrones.", facts: () => [["por NADH", `${M.H_NADH}`], ["por succinato", `${M.H_SUCC}`]] },
  poison: { text: "El cianuro bloquea el Complejo IV. Los electrones esperan en el citocromo c y no se bombea ningún protón.", facts: () => [] },
  gradient: { text: "Más protones afuera que adentro y el exterior positivo: ambos empujan los protones de vuelta a la matriz.", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "La energía libre de devolver un protón, dividida en su parte de concentración y su parte de voltaje.", facts: () => [["parte de ΔpH", `${M.dGchem.toFixed(1)} kJ/mol`], ["parte de Δψ", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "La membrana interna, con Fo, el canal de protones, incrustado en ella.", facts: () => [] },
  rotor: { text: "El anillo c y el eje γ giran juntos. La curvatura de γ empuja cada sitio β a la siguiente forma.", facts: () => [["subunidades c", `${M.SYN.c}`], ["H⁺ por vuelta", `${M.SYN.c}`]] },
  f1: { text: "Cabeza F₁: tres subunidades α y tres β. Pálida: abierta; azul claro: laxa, con ADP + Pᵢ; azul oscuro: apretada, produciendo ATP.", facts: () => [["ATP por giro", `${M.SYN.perTurn}`]] },
  hplus: { text: "Protones que regresan a favor de su gradiente, cada uno gira el anillo una subunidad c.", facts: () => [["por ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP liberado del sitio abierto.", facts: () => [] },
  sources: { text: "Todo el ATP de una glucosa, por fuente, con la lanzadera malato-aspartato.", facts: () => [['total', `${M.total(1)} (${M.total(2)} con la lanzadera del glicerol 3-fosfato)`]] },
};
