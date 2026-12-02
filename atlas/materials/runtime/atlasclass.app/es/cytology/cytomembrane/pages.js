// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Membranas y potenciales", sub: "la bicapa, los gradientes de iones y la ecuación de Nernst",
    body: `
      <p class="lede">Toda célula está envuelta en una película de grasa de dos moléculas de grosor. Mantiene el interior dentro, deja pasar lo que debe pasar y mantiene a través de sí un voltaje que impulsa gran parte de lo que hace la célula.</p>
      <p>El capítulo arma la membrana por partes: los lípidos y cómo se mueven, las proteínas insertadas en ellos, la bomba que crea los gradientes de sodio y potasio, y la electroquímica que convierte esos gradientes en el potencial de reposo de toda célula animal.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Un fragmento de bicapa",
  },
  {
    kicker: '2.1', title: "La bicapa lipídica", sub: "un fluido bidimensional",
    body: `
      <p class="lede">Los fosfolípidos son <b>anfipáticos</b>: una cabeza hidrofílica y dos colas de ácidos grasos hidrofóbicas. En agua se ensamblan solos en una bicapa de unos ${M.BI.thick} nm de grosor, con las colas ocultas en el centro.</p>
      <p>Las dos capas son distintas. En la membrana plasmática:</p>
      <table class="data">
        <tr><th>lípido</th><th>dónde</th><th>nota</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>La asimetría se mantiene gracias a enzimas (flipasas) que pasan ciertos lípidos de un lado a otro. Cuando una célula muere por apoptosis, la fosfatidilserina aparece en su cara externa, una señal que les indica a los macrófagos que se la coman. Los glucolípidos se encuentran solo en la capa externa.</p>
      <p>Dentro de una capa, los lípidos se mueven libremente: un fosfolípido intercambia lugar con un vecino unas 10<sup>7</sup> veces por segundo. Su coeficiente de difusión lateral es de unos <i>D</i> = ${M.BI.D} µm²/s, y en dos dimensiones la distancia típica que recorre en un tiempo <i>t</i> es</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>así que tarda unos ${M.CELL_CROSS} s en recorrer una célula de 20 µm. Pasar de una capa a la otra (flip-flop) es raro: sin una flipasa, menos de una vez al mes para la mayoría de los fosfolípidos, porque la cabeza polar tendría que atravesar el núcleo aceitoso.</p>
      <p>La fluidez depende de las colas. Las colas más cortas y los dobles enlaces <i>cis</i> (los quiebres) mantienen fluida la bicapa; las colas saturadas largas se empaquetan y la rigidizan. El colesterol, alrededor de una molécula por fosfolípido en las membranas plasmáticas animales, llena los huecos y hace que la bicapa sea menos deformable y menos permeable.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Un lípido que vaga por su capa",
  },
  {
    kicker: '2.2', title: "Proteínas de membrana", sub: "cómo se sitúan las proteínas en una bicapa",
    body: `
      <p class="lede">Los lípidos forman la barrera; las proteínas hacen el trabajo: transporte, señalización, anclaje. En masa, una membrana plasmática es más o menos la mitad proteína.</p>
      <p>Las proteínas <b>integrales</b> (transmembranales) atraviesan la bicapa. Sus partes que cruzan la membrana deben ocultar su esqueleto polar del núcleo aceitoso, y lo logran de una de dos maneras. Una <b>hélice α</b> forma enlaces de hidrógeno con su propio esqueleto; cada residuo avanza ${M.HELIX.rise} nm a lo largo del eje, de modo que para atravesar un núcleo hidrofóbico de ${M.HELIX.core} nm necesita</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>residuos en su mayoría hidrofóbicos. Las proteínas pueden cruzar una vez (paso único, como muchos receptores) o muchas veces (paso múltiple: las siete hélices de un receptor acoplado a proteína G). Un <b>barril β</b> enrolla hebras β en un cilindro, como en las porinas de las membranas externas de las bacterias y las mitocondrias.</p>
      <p>Un <b>gráfico de hidropatía</b> encuentra las hélices solo a partir de la secuencia: se promedia la hidrofobicidad de cada residuo en una ventana de unos ${M.HYD.window} residuos y se buscan tramos por encima de un umbral (alrededor de ${M.HYD.threshold} en la escala de Kyte–Doolittle). La proteína de la figura, un ejemplo inventado, tiene uno, así que probablemente es de paso único.</p>
      <p>Las proteínas <b>periféricas</b> se unen a la superficie o a otras proteínas y se desprenden con un lavado con sal; las proteínas <b>ancladas a lípidos</b> cuelgan de un ácido graso o de un ancla de GPI. Las proteínas integrales requieren detergentes, que ocupan el lugar de los lípidos alrededor del tramo hidrofóbico. La cara externa de la membrana plasmática está cubierta de azúcares unidos a proteínas y lípidos, el glucocáliz.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "Cuatro maneras de estar en una membrana",
  },
  {
    kicker: '2.3', title: "Gradientes de iones", sub: "la bomba de Na⁺/K⁺",
    body: `
      <p class="lede">El interior y el exterior de una célula son soluciones distintas. Concentraciones típicas en mamíferos:</p>
      <table class="data">
        <tr><th>ion</th><th>afuera</th><th>adentro</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>Los gradientes de sodio y potasio los crea la <b>bomba de Na⁺/K⁺</b> (Na⁺/K⁺-ATPasa), una <b>bomba de tipo P</b>: se fosforila a sí misma con ATP, y el fosfato cambia hacia qué lado miran sus sitios de unión. Cada ciclo:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Salen tres cargas por cada dos que entran, así que la bomba misma genera una pequeña corriente: es <b>electrogénica</b>, y sale ${M.NET_CHARGE} carga positiva por ciclo. Usa ${M.PUMP.share} del ATP de una célula animal típica, y más en las células nerviosas. La ouabaína y la digoxina la bloquean.</p>
      <p>Los gradientes son energía almacenada. El Na⁺ que vuelve a entrar con fuerza impulsa a los <b>transportadores acoplados</b>: el simportador de Na⁺ y glucosa del revestimiento intestinal lleva glucosa contra su propio gradiente, y el intercambiador de Na⁺ y Ca²⁺ saca Ca²⁺. El calcio se mantiene 10,000 veces más bajo en el interior gracias a sus propias bombas, de modo que una pequeña entrada de Ca²⁺ pueda servir de señal.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "La bomba de Na⁺/K⁺ en acción",
  },
  {
    kicker: '2.4', title: "El potencial de Nernst", sub: "cuando un gradiente y un voltaje se equilibran",
    body: `
      <p class="lede">Supón que una membrana es permeable solo al K⁺. El K⁺ sale por su gradiente, llevando carga positiva, y el interior se vuelve negativo hasta que el voltaje jala al K⁺ de regreso con tanta fuerza como el gradiente lo empuja hacia afuera.</p>
      <p>Ese equilibrio es el <b>potencial de equilibrio</b> del ion, dado por la ecuación de Nernst (el interior respecto al exterior):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>Para las concentraciones de 2.3:</p>
      <table class="data">
        <tr><th>ion</th><th><i>z</i></th><th>fuera/dentro</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>Se necesitan muy pocos iones para establecer el voltaje. La membrana es un capacitor de unos ${M.CAP * 1e6} µF/cm²; para una célula de 20 µm de diámetro a −70 mV, la carga separada es de unos ${f(M.IONS_MOVED / 1e6)} millones de iones, frente a aproximadamente ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ en el interior: unos ${f(M.IONS_MOVED / M.K_HELD * 1e5)} de cada 100,000. Las concentraciones no cambian de forma medible.</p>
      <p>En la figura la concentración de K⁺ exterior baja de igual a una centésima de la interior: cada paso de diez veces mueve <i>E</i><sub>K</sub> en ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K frente a la razón de K⁺",
  },
  {
    kicker: '2.5', title: "El potencial de reposo", sub: "la ecuación de Goldman",
    body: `
      <p class="lede">Una membrana real deja pasar más de un ion, así que su voltaje se sitúa entre sus potenciales de equilibrio, más cerca del correspondiente al ion al que es más permeable.</p>
      <p>La <b>ecuación de Goldman–Hodgkin–Katz</b> pondera cada ion por su permeabilidad <i>P</i> (los aniones con el interior y el exterior intercambiados):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>En reposo dominan los canales de fuga de K⁺: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. Con las concentraciones de 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>cercano a <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV) pero desplazado hacia arriba por la fuga de Na⁺. La figura barre <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> de una centésima a cien: el voltaje sube de cerca de <i>E</i><sub>K</sub> a cerca de <i>E</i><sub>Na</sub>. Eso es un potencial de acción: los canales de Na⁺ dependientes de voltaje se abren, <i>P</i><sub>Na</sub> salta a unas 20 veces <i>P</i><sub>K</sub>, y la membrana oscila hasta unos ${f(M.VPEAK, 0)} mV antes de que los canales de K⁺ la hagan volver.</p>
      <p>La bomba no crea directamente el potencial de reposo (su parte electrogénica es de unos pocos milivoltios). Mantiene los gradientes que los canales de fuga convierten en un voltaje.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "Voltaje frente a permeabilidad",
  },
  {
    kicker: '2.6', title: "Canales iónicos", sub: "poros con compuerta, uno a la vez",
    body: `
      <p class="lede">Un canal es un poro lleno de agua que deja pasar un solo tipo de ion, rápidamente, cuando está abierto. Los canales se abren y se cierran al azar, pero las probabilidades las fija su <b>compuerta</b>.</p>
      <table class="data">
        <tr><th>se abre por</th><th>ejemplo</th></tr>
        <tr><td>voltaje</td><td>los canales de Na⁺ y K⁺ del potencial de acción</td></tr>
        <tr><td>un ligando</td><td>el receptor de acetilcolina del músculo</td></tr>
        <tr><td>estiramiento</td><td>los canales de las células ciliadas del oído, del tacto (Piezo)</td></tr>
      </table>
      <p>El <b>filtro de selectividad</b> del canal de K⁺ es un anillo de oxígenos carbonilo del esqueleto, espaciados para sustituir el agua que el K⁺ pierde al entrar. El Na⁺, más pequeño, encaja mal y se queda fuera, así que el canal deja pasar K⁺ unas 10,000 veces mejor que Na⁺ (Roderick MacKinnon, Premio Nobel de Química de 2003).</p>
      <p>El <b>patch clamp</b> (Erwin Neher y Bert Sakmann, Premio Nobel de 1991) sella una pipeta de vidrio sobre un fragmento de membrana que contiene un solo canal y registra su corriente: saltos entre cero y un tamaño fijo. El tamaño sigue la ley de Ohm con la fuerza impulsora <i>V</i> − <i>E</i>. Un canal de K⁺ de conductancia ${M.CH.g * 1e12} pS mantenido a ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>lo que equivale a unos ${f(M.PER_S / 1e6)} millones de iones K⁺ por segundo (<i>i</i>/<i>e</i>). En el registro hipotético de la figura el canal está abierto ${f(M.P_OPEN * 100, 0)}% del tiempo; la corriente de una célula es la suma de miles de canales como este.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "Un canal, una corriente",
  },
];

export const PLATES = {
  bilayer: { text: "Las cabezas miran al agua en ambos lados; las colas se encuentran en el centro. Los lípidos se agitan e intercambian lugares dentro de cada capa.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "raro sin una flipasa"]] },
  wanderer: { text: "Un fosfolípido rojo que se difunde en la capa externa y uno azul en la capa interna. Ninguno cambia de capa.", facts: () => [['D', `${M.BI.D} µm²/s`], ["en 1 s", `≈ ${M.RMS_1S} µm`], ["a lo largo de 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "Una hélice α de residuos en su mayoría hidrofóbicos atraviesa la bicapa una vez.", facts: () => [["residuos para atravesarla", `≈ ${M.RESIDUES}`], ["avance por residuo", `${M.HELIX.rise} nm`]] },
  multi: { text: "Siete hélices en un haz, como un receptor acoplado a proteína G; los lazos las unen en caras alternas.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "Las hebras β forman enlaces de hidrógeno lado a lado y se enrollan en un barril; los residuos que miran hacia afuera son hidrofóbicos.", facts: () => [["se encuentra en", "porinas de las membranas externas"]] },
  periph: { text: "Sujeta a la cara citosólica por otras proteínas o por cabezas de lípidos; un lavado con sal la libera.", facts: () => [["atraviesa la bicapa", 'no']] },
  hydropathy: { text: "La hidropatía promediada en una ventana deslizante; el tramo por encima del umbral es probablemente una hélice que cruza la membrana. La proteína es hipotética.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "Un ciclo: 3 Na⁺ se unen por dentro, el ATP fosforila la bomba, esta gira hacia afuera y los libera, se unen 2 K⁺, el fosfato se va y la bomba gira de regreso.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["carga neta que sale por ciclo", `+${M.NET_CHARGE}`]] },
  gradients: { text: "El resultado: Na⁺ (rojo) concentrado afuera, K⁺ (azul) adentro.", facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} afuera, ${M.IONS['Na⁺'].in} adentro (mM)`], ['K⁺', `${M.IONS['K⁺'].out} afuera, ${M.IONS['K⁺'].in} adentro (mM)`]] },
  nernstLine: { text: "El voltaje que equilibra exactamente un gradiente de K⁺: 61.5 mV por cada razón de diez a la temperatura corporal.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "Una membrana que solo deja pasar K⁺, con K⁺ a 140 mM adentro y menos afuera.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "Los potenciales a los que el K⁺ y el Na⁺ estarían cada uno en equilibrio.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "El voltaje de Goldman al cambiar P_Na/P_K: cerca de E_K cuando domina el K⁺, cerca de E_Na cuando domina el Na⁺.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["en reposo", `${f(M.VREST)} mV`]]; } },
  channel: { text: "Cuatro subunidades alrededor de un poro central; la compuerta de abajo se abre y se cierra al azar.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "La corriente a través del canal a lo largo del tiempo: alrededor de 1 pA cuando está abierto, cero cuando está cerrado.", facts: () => [["corriente abierta", `${f(M.I1 * 1e12, 2)} pA`], ["iones por segundo", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% del tiempo`]] },
};
