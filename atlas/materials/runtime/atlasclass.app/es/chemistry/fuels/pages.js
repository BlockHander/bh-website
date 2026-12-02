// The chapter, page by page (IB Chemistry Reactivity 1.3, energy from fuels): text on the left, and for the figure on
// the right the camera, the one lit thing and what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const t = (x, n = 1) => (x < -1e-9 ? '-' : '') + Math.abs(x).toFixed(n);
const FU = M.FUELS, CH4 = FU.ch4, OCT = FU.oct, ETH = FU.eth, H2 = FU.h2, MEOH = FU.meoh;
const CO2 = "CO<sub>2</sub>", H2O = "H<sub>2</sub>O", O2 = "O<sub>2</sub>";
const ROW = k => `<tr><td>${FU[k].name}</td><td>${FU[k].f}</td><td>${f(FU[k].dHc, 0)}</td><td>${f(M.specE(k))}</td><td>${FU[k].rho ? f(M.densE(k)) : '–'}</td></tr>`;
const CO2KG = 1000 / CH4.M * M.M_CO2 / 1000;                               // kg CO₂ per kg methane
const OCT_L = 1000 * OCT.rho / OCT.M, OCT_CO2 = OCT_L * 8 * M.M_CO2 / 1000;   // mol per liter; kg CO₂ per liter

export const PAGES = [
  {
    kicker: "Capítulo 11", title: "Energía de los combustibles", sub: "quemar, almacenar y convertir energía química",
    body: `
      <p class="lede">Un combustible es una sustancia que libera energía útil cuando reacciona, por lo general con oxígeno. La mayor parte de la energía del mundo sigue proviniendo de la combustión de compuestos de carbono.</p>
      <p>En la figura arde metano, el componente principal del gas natural. Con suficiente oxígeno, todos los átomos de carbono terminan en dióxido de carbono y se liberan ${f(-CH4.dHc, 0)} kJ por mol de metano. Con muy poco, parte del carbono se queda en monóxido de carbono y sale menos energía.</p>
      <p>Este capítulo, para Química del IB, trata la combustión completa e incompleta, los combustibles fósiles, cómo se comparan los combustibles por su energía específica y su densidad de energía, el dióxido de carbono que liberan, los biocombustibles producidos por fotosíntesis y las celdas de combustible, que convierten la energía de un combustible en electricidad sin quemarlo.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'complete', look: {}, scene: 'burn',
    fig: "El metano arde",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Combustión completa e incompleta", sub: "dónde termina el carbono",
    body: `
      <p class="lede">La combustión es la reacción exotérmica de un combustible con oxígeno. Cuando un compuesto de carbono arde con abundante oxígeno, la combustión es <b>completa</b>: los productos son dióxido de carbono y agua.</p>
      <div class="eq">${tex(String.raw`\text{CH}_4(g) + 2\,\text{O}_2(g) \rightarrow \text{CO}_2(g) + 2\,\text{H}_2\text{O}(l) \qquad \Delta H = ${t(CH4.dHc, 0)}\ \text{kJ mol}^{-1}`)}</div>
      <p>Con un suministro limitado de oxígeno, la combustión es <b>incompleta</b>. El hidrógeno sigue convirtiéndose en agua, pero parte del carbono queda como monóxido de carbono, CO, o como carbono mismo, C, que se ve como hollín:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}2\,\text{CH}_4 + 3\,\text{O}_2 &\rightarrow 2\,\text{CO} + 4\,\text{H}_2\text{O} \\ \text{CH}_4 + \text{O}_2 &\rightarrow \text{C} + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>La combustión incompleta libera menos energía por mol de combustible, porque el carbono no se oxida por completo. <b>Ejemplo.</b> El CO sigue ardiendo hasta CO<sub>2</sub> con ΔH = ${f(M.DHC_CO, 0)} kJ mol<sup>−1</sup>, así que detenerse en CO renuncia a esa cantidad:</p>
      <div class="eq">${tex(String.raw`${f(-CH4.dHc, 0)} - ${f(-M.DHC_CO, 0)} = ${f(M.Q_CO, 0)}\ \text{kJ per mol CH}_4`)}</div>
      <p>Eso es ${f(100 * M.Q_CO / -CH4.dHc, 0)}% de la energía. Detenerse en hollín (el C arde con ΔH = ${f(M.DHC_C, 0)} kJ mol<sup>−1</sup>) deja solo ${f(M.Q_SOOT, 0)} kJ.</p>
      <p>Los productos también importan. El monóxido de carbono es tóxico: se une a la hemoglobina con más fuerza que el oxígeno y reduce el suministro de oxígeno de la sangre. No tiene color ni olor. Las partículas de hollín dañan los pulmones y ennegrecen las superficies. Ambos son señales de que una llama necesita más aire.</p>`,
    cam: { target: [ST.burn + 0.3, -0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'incomplete', look: {}, scene: 'burn',
    fig: "Con suficiente oxígeno y con muy poco",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Cuánto oxígeno", sub: "balancear ecuaciones de combustión",
    body: `
      <p class="lede">Para balancear una ecuación de combustión, balancea el carbono, luego el hidrógeno y el oxígeno al final, porque el O<sub>2</sub> aparece solo. Se permiten mitades para el O<sub>2</sub>, o bien puede duplicarse toda la ecuación.</p>
      <p><b>Ejemplo.</b> Octano, C<sub>8</sub>H<sub>18</sub>, un modelo de la gasolina. Ocho carbonos dan 8CO<sub>2</sub>; dieciocho hidrógenos dan 9H<sub>2</sub>O. Los productos contienen 16 + 9 = 25 átomos de oxígeno, así que 12½ O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_8\text{H}_{18} + 12\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO}_2 + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 8\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{CO} + 9\,\text{H}_2\text{O} \\ \text{C}_8\text{H}_{18} + 4\tfrac12\,\text{O}_2 &\rightarrow 8\,\text{C} + 9\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>La figura sigue un modelo sencillo de una llama con suministro limitado: el oxígeno va primero al hidrógeno, luego convierte el carbono en CO y solo después el CO en CO<sub>2</sub>. Por debajo de ${M.OCT_CO} mol de O<sub>2</sub> por mol de octano, parte del carbono queda como hollín; entre ${M.OCT_CO} y ${M.OXY.hi}, el CO y el CO<sub>2</sub> se reparten el carbono; con ${M.OXY.hi}, la combustión es completa.</p>
      <p>Las llamas reales mezclan los tres productos, pero la tendencia es la misma: cuanto menos oxígeno, más CO y hollín. Por eso los motores y los calentadores se ajustan para quemar con exceso de aire.</p>`,
    cam: { target: [ST.oxy, 0, 0], az: 0, el: 6, dist: 27 }, lit: 'oxMarker', look: {}, scene: 'oxy',
    fig: "Productos frente al oxígeno suministrado",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Combustibles fósiles", sub: "carbón, petróleo crudo y gas natural",
    body: `
      <p class="lede">El carbón, el petróleo crudo y el gas natural son <b>combustibles fósiles</b>: restos de organismos enterrados hace millones de años y transformados por el calor y la presión sin aire. Almacenan energía que la fotosíntesis captó de la luz solar hace mucho tiempo.</p>
      <ul><li>El <b>carbón</b> se formó a partir de plantas terrestres en pantanos. Es sobre todo carbono, con algo de hidrógeno, oxígeno, azufre y nitrógeno.</li>
      <li>El <b>petróleo crudo</b> se formó a partir de plancton marino. Es una mezcla de hidrocarburos, que se separa por destilación fraccionada en combustibles como gasolina, queroseno y diésel.</li>
      <li>El <b>gas natural</b> se formó del mismo modo que el petróleo y se encuentra junto con él. Es sobre todo metano.</li></ul>
      <p>Son <b>no renovables</b>: se forman mucho más despacio de lo que los usamos. Sus ventajas son una energía específica alta, la facilidad de transporte (petróleo, gas) y la infraestructura existente. Sus desventajas son el CO<sub>2</sub> que liberan, la contaminación como el SO<sub>2</sub> del azufre del carbón y el CO de la combustión incompleta, y el daño que causa su extracción.</p>
      <p>La razón entre átomos de hidrógeno y de carbono aumenta del carbón al petróleo y al gas. Entonces una mayor parte de la energía proviene de formar agua en lugar de CO<sub>2</sub>, por eso el gas natural libera menos dióxido de carbono por cada megajoule (páginas siguientes).</p>`,
    cam: { target: [ST.fossil, -0.5, 0], az: 0, el: 6, dist: 27 }, lit: 'gas', look: {}, scene: 'fossil',
    fig: "Tres combustibles fósiles",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Energía específica y densidad de energía", sub: "por kilogramo y por litro",
    body: `
      <p class="lede">Dos números permiten comparar combustibles. La <b>energía específica</b> es la energía liberada por unidad de masa; la <b>densidad de energía</b> es la energía liberada por unidad de volumen.</p>
      <div class="eq">${tex(String.raw`\text{specific energy} = \frac{\text{energy released}}{\text{mass of fuel}} \qquad \text{energy density} = \frac{\text{energy released}}{\text{volume of fuel}}`)}</div>
      <p><b>Ejemplo.</b> Octano: ΔH<sub>c</sub> = ${f(OCT.dHc, 0)} kJ mol<sup>−1</sup>, <i>M</i> = ${f(OCT.M, 2)} g mol<sup>−1</sup>, densidad ${OCT.rho} g cm<sup>−3</sup>.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{specific energy} &= \frac{${f(-OCT.dHc, 0)}\ \text{kJ}}{${f(OCT.M, 2)}\ \text{g}} = ${f(M.specE('oct'), 1)}\ \text{kJ g}^{-1} = ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \\ \text{energy density} &= ${f(M.specE('oct'), 1)}\ \text{MJ kg}^{-1} \times ${OCT.rho}\ \text{kg L}^{-1} = ${f(M.densE('oct'), 1)}\ \text{MJ L}^{-1}\end{aligned}`)}</div>
      <table class="data"><tr><th>combustible</th><th></th><th>ΔH<sub>c</sub> (kJ mol<sup>−1</sup>)</th><th>MJ kg<sup>−1</sup></th><th>MJ L<sup>−1</sup></th></tr>${M.SCAT.map(ROW).join('')}</table>
      <p>El hidrógeno tiene con mucho la mayor energía específica, ${f(M.specE('h2'), 0)} MJ kg<sup>−1</sup>, pero incluso licuado a −253 °C es tan ligero (${H2.rho} g cm<sup>−3</sup>) que su densidad de energía es de solo ${f(M.densE('h2'), 1)} MJ L<sup>−1</sup>, menos de un tercio de la del octano. Aquí el metano se cuenta como gas natural licuado; como gases, ambos serían varios cientos de veces menores por litro.</p>
      <p>La energía específica importa donde la masa es costosa, como en aviones y cohetes; la densidad de energía importa donde el espacio es limitado, como en el tanque de un auto. El etanol y el metanol ya contienen oxígeno, así que liberan menos por gramo que los hidrocarburos.</p>`,
    cam: { target: [ST.energy, -0.7, 0], az: 0, el: 6, dist: 29 }, lit: 'scatMarker', look: {}, scene: 'energy',
    fig: "Por kilogramo frente a por litro",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Dióxido de carbono y clima", sub: "el carbono de todo combustible va a parar a algún lado",
    body: `
      <p class="lede">Cada átomo de carbono de un combustible que arde por completo se convierte en una molécula de CO<sub>2</sub>. Quemar combustibles fósiles devuelve a la atmósfera, en décadas, carbono que estuvo enterrado millones de años.</p>
      <p><b>Ejemplo.</b> Quemar 1.00 kg de metano:</p>
      <div class="eq">${tex(String.raw`n = \frac{1000}{${f(CH4.M, 2)}} = ${f(1000 / CH4.M, 1)}\ \text{mol} \qquad m_{\text{CO}_2} = ${f(1000 / CH4.M, 1)} \times ${f(M.M_CO2, 2)} = ${f(CO2KG * 1000, 0)}\ \text{g}`)}</div>
      <p>Así, cada kilogramo de metano produce ${f(CO2KG, 2)} kg de CO<sub>2</sub>: más que su propia masa, porque el oxígeno viene del aire. Un litro de octano (${f(OCT_L, 2)} mol) produce ${f(OCT_CO2, 2)} kg.</p>
      <p>Para comparar combustibles con justicia, se divide entre la energía liberada. La figura muestra gramos de CO<sub>2</sub> por megajoule: carbón (tomado como carbono) ${f(M.co2PerMJ('c'), 0)}, petróleo (como octano) ${f(M.co2PerMJ('oct'), 0)}, gas natural (metano) ${f(M.co2PerMJ('ch4'), 0)}. Cuanto más hidrógeno por carbono, menos CO<sub>2</sub> por unidad de energía.</p>
      <p>El CO<sub>2</sub> es un gas de efecto invernadero: absorbe la radiación infrarroja que emite la superficie de la Tierra. Su concentración ha aumentado de unas ${M.CO2_PRE} ppm antes de la industrialización a ${f(M.CO2_2023, 0)} ppm (2023), sobre todo por la quema de combustibles fósiles, y la absorción adicional está calentando el clima. El metano, liberado por fugas de pozos y gasoductos de gas, es un gas de efecto invernadero más potente por molécula que el CO<sub>2</sub>.</p>`,
    cam: { target: [ST.fossil, -0.3, 0], az: 0, el: 6, dist: 26 }, lit: 'co2Bars', look: {}, scene: 'fossil',
    fig: "Dióxido de carbono por megajoule",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Biocombustibles", sub: "combustible hecho con la luz solar de este año",
    body: `
      <p class="lede">Un <b>biocombustible</b> se produce a partir de materia viva, como cultivos, madera o desechos. Su energía vino de la luz solar mediante la fotosíntesis, hace poco y no hace millones de años.</p>
      <div class="eq">${tex(String.raw`6\,\text{CO}_2 + 6\,\text{H}_2\text{O} \xrightarrow{\text{light}} \text{C}_6\text{H}_{12}\text{O}_6 + 6\,\text{O}_2`)}</div>
      <p>La clorofila absorbe la luz; la energía se almacena en la glucosa. Luego la levadura fermenta la glucosa hasta etanol, sin oxígeno:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{C}_6\text{H}_{12}\text{O}_6 &\rightarrow 2\,\text{C}_2\text{H}_5\text{OH} + 2\,\text{CO}_2 \\ \text{C}_2\text{H}_5\text{OH} + 3\,\text{O}_2 &\rightarrow 2\,\text{CO}_2 + 3\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Sigue el carbono en la figura. Seis moléculas de CO<sub>2</sub> entran en una de glucosa; la fermentación devuelve dos, y la combustión de las dos moléculas de etanol devuelve cuatro. En principio el combustible es <b>neutro en carbono</b>: devuelve lo que la planta tomó.</p>
      <p>En la práctica, cultivar, cosechar, fertilizar, fermentar y destilar consumen energía, a menudo de combustibles fósiles, así que el ahorro es menor. Los cultivos para biocombustibles también compiten con los cultivos de alimentos por la tierra y el agua. El biodiésel y el biogás (metano de desechos en descomposición) son otros biocombustibles. La energía específica del etanol, ${f(M.specE('eth'))} MJ kg<sup>−1</sup>, es menor que la de la gasolina, por lo que a menudo se mezcla con ella.</p>`,
    cam: { target: [ST.bio, -0.4, 0], az: 0, el: 6, dist: 31 }, lit: 'carbons', look: {}, scene: 'bio',
    fig: "Carbono del aire y de regreso",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "Celdas de combustible", sub: "electricidad a partir de un combustible, sin llama",
    body: `
      <p class="lede">Una <b>celda de combustible</b> convierte la energía química de un combustible directamente en energía eléctrica. El combustible y el oxidante se suministran de forma continua y reaccionan en electrodos separados, así que nunca arden.</p>
      <p>En una celda de combustible de hidrógeno con electrolito ácido (una membrana de intercambio de protones), el hidrógeno se oxida en el <b>ánodo</b> (negativo) y el oxígeno se reduce en el <b>cátodo</b> (positivo):</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{H}_2 &\rightarrow 2\,\text{H}^+ + 2\,e^- \\ \text{cathode:}\quad \text{O}_2 + 4\,\text{H}^+ + 4\,e^- &\rightarrow 2\,\text{H}_2\text{O} \\ \text{overall:}\quad 2\,\text{H}_2 + \text{O}_2 &\rightarrow 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Los electrones viajan por el circuito externo y realizan trabajo en la lámpara; los iones H<sup>+</sup> viajan por la membrana. Con un electrolito alcalino, los iones OH<sup>−</sup> transportan la carga: H<sub>2</sub> + 2OH<sup>−</sup> → 2H<sub>2</sub>O + 2e<sup>−</sup> y O<sub>2</sub> + 2H<sub>2</sub>O + 4e<sup>−</sup> → 4OH<sup>−</sup>.</p>
      <p>El único producto es agua: ${f(M.H2O_PER_KG_H2, 2)} kg por cada kilogramo de hidrógeno. Una celda de combustible es más eficiente que quemar el combustible en un motor, que convierte gran parte de la energía en calor residual. Pero la mayor parte del hidrógeno todavía se produce a partir de gas natural, y es difícil de almacenar, como muestra su densidad de energía.</p>`,
    cam: { target: [ST.cell, 3.1, 0], az: 0, el: 6, dist: 22 }, lit: 'circuit', look: {}, scene: 'cell',
    fig: "Una celda de combustible de hidrógeno",
  },
  {
    kicker: "Reactivity 1.3 · IB Chemistry", title: "La celda de combustible de metanol", sub: "un combustible líquido, seis electrones por molécula",
    body: `
      <p class="lede">Una celda de combustible de metanol directo usa un combustible líquido, más fácil de almacenar y transportar que el hidrógeno. El metanol reacciona con agua en el ánodo:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\text{anode:}\quad \text{CH}_3\text{OH} + \text{H}_2\text{O} &\rightarrow \text{CO}_2 + 6\,\text{H}^+ + 6\,e^- \\ \text{cathode:}\quad \tfrac32\,\text{O}_2 + 6\,\text{H}^+ + 6\,e^- &\rightarrow 3\,\text{H}_2\text{O} \\ \text{overall:}\quad \text{CH}_3\text{OH} + \tfrac32\,\text{O}_2 &\rightarrow \text{CO}_2 + 2\,\text{H}_2\text{O}\end{aligned}`)}</div>
      <p>Para escribir la semiecuación del ánodo, balancea el carbono, añade agua para balancear el oxígeno, añade H<sup>+</sup> para balancear el hidrógeno y luego añade electrones para balancear la carga. El carbono pasa del estado de oxidación −2 en el metanol a +4 en el CO<sub>2</sub>: seis electrones por molécula, frente a dos por cada H<sub>2</sub>.</p>
      <p><b>Ejemplo.</b> 1.00 mol de metanol hace pasar ${M.E_PER.meoh} mol de electrones, una carga de ${M.E_PER.meoh} × ${M.F} = ${(M.E_PER.meoh * M.F / 1e5).toFixed(2)} × 10<sup>5</sup> C, por el circuito.</p>
      <p>A diferencia de una celda de hidrógeno, una celda de metanol desprende CO<sub>2</sub>. Su reacción global es la misma que la combustión del metanol, así que libera como máximo ${f(-MEOH.dHc, 0)} kJ por mol, y en una celda gran parte de ello como energía eléctrica y no como calor.</p>`,
    cam: { target: [ST.cell, -3.7, 0], az: 0, el: 6, dist: 22 }, lit: 'meohCell', look: {}, scene: 'cell',
    fig: "Una celda de combustible de metanol",
  },
];

const T0 = s => M.tOf(s, 'oxy'), x0 = s => M.oxyX(T0(s));
export const PLATES = {
  complete: { text: "Una molécula de metano y dos de oxígeno: sus enlaces se rompen y los átomos se reúnen como dióxido de carbono y dos moléculas de agua.", facts: () => [['ΔH', `${f(CH4.dHc, 0)} kJ por mol de CH₄`], ["el carbono termina como", 'CO₂']] },
  incomplete: { text: "Dos moléculas de metano y solo tres de oxígeno: el carbono se detiene en monóxido de carbono.", facts: () => [['released', `${f(M.Q_CO, 0)} kJ por mol de CH₄`], ["el carbono termina como", 'CO']] },
  heatOut: { text: "La energía liberada, dibujada por mol de metano quemado: más corta en la combustión incompleta.", facts: () => [['complete', `${f(-CH4.dHc, 0)} kJ`], ["a CO", `${f(M.Q_CO, 0)} kJ`], ["a hollín", `${f(M.Q_SOOT, 0)} kJ`]] },
  sootC: { text: "Moles de carbono que quedan como hollín por mol de octano: los 8 con 4½ mol de O₂, ninguno a partir de 8½.", facts: s => [['now', f(M.soot(x0(s)), 2)]] },
  coC: { text: "Moles de monóxido de carbono: con un máximo de 8 cuando se suministran 8½ mol de O₂.", facts: s => [['now', f(M.co(x0(s)), 2)]] },
  co2C: { text: "Moles de dióxido de carbono: de 8½ mol de O₂ suben hasta 8 con 12½, combustión completa.", facts: s => [['now', f(M.co2(x0(s)), 2)]] },
  oxMarker: { text: "El oxígeno suministrado por mol de octano, que varía de 4½ a 12½ y regresa.", facts: s => [['O₂', `${f(x0(s), 2)} mol`], ["C, CO, CO₂", `${f(M.soot(x0(s)), 1)}, ${f(M.co(x0(s)), 1)}, ${f(M.co2(x0(s)), 1)} mol`]] },
  coal: { text: "Carbón: formado a partir de plantas enterradas en pantanos; sobre todo carbono.", facts: () => [["se toma como", "carbono, ΔHc −394 kJ/mol"], ["energía específica", `${f(M.specE('c'))} MJ/kg`]] },
  oil: { text: "Petróleo crudo: una mezcla de hidrocarburos de plancton marino, separada por destilación fraccionada.", facts: () => [["se toma como", "octano, C₈H₁₈"], ["energía específica", `${f(M.specE('oct'))} MJ/kg`]] },
  gas: { text: "Gas natural: sobre todo metano, a menudo hallado junto con el petróleo.", facts: () => [["se toma como", "metano, CH₄"], ["energía específica", `${f(M.specE('ch4'))} MJ/kg`]] },
  co2Bars: { text: "Gramos de CO₂ liberados por cada megajoule de calor: el carbono de un mol de combustible × 44.01 g, entre la energía que libera.", facts: () => M.FOSSIL.map(F => [F.name, `${f(M.co2PerMJ(F.key), 1)} g/MJ`]) },
  fuelDots: { text: "Cinco combustibles, ubicados según su energía específica (horizontal) y su densidad de energía (vertical), como líquidos.", facts: () => M.SCAT.map(k => [FU[k].name, `${f(M.specE(k))} MJ/kg, ${f(M.densE(k))} MJ/L`]) },
  densLine: { text: "Una recta que pasa por el origen y el combustible: su pendiente es la densidad del combustible, porque MJ/L = MJ/kg × kg/L.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['density', `${FU[k].rho} kg/L`]]; } },
  scatMarker: { text: "El combustible en el que está el marcador ahora.", facts: s => { const k = M.scatNow(M.tOf(s, 'energy')); return [['fuel', `${FU[k].name}, ${FU[k].f.replace(/<\/?sub>/g, '')}`], ['ΔHc', `${f(FU[k].dHc, 0)} kJ/mol`], ["energía específica", `${f(M.specE(k))} MJ/kg`], ["densidad de energía", `${f(M.densE(k))} MJ/L (${FU[k].as})`]]; } },
  plant: { text: "Fotosíntesis: energía de la luz almacenada en glucosa, formada a partir de CO₂ y agua.", facts: () => [['equation', "6CO₂ + 6H₂O → C₆H₁₂O₆ + 6O₂"]] },
  fermenter: { text: "Fermentación por levadura, sin oxígeno: de glucosa a etanol, y se desprenden dos de los seis carbonos como CO₂.", facts: () => [['equation', "C₆H₁₂O₆ → 2C₂H₅OH + 2CO₂"]] },
  burner: { text: "La combustión del etanol devuelve los otros cuatro carbonos como CO₂.", facts: () => [['equation', "C₂H₅OH + 3O₂ → 2CO₂ + 3H₂O"], ['ΔHc', `${f(ETH.dHc, 0)} kJ/mol`]] },
  carbons: { text: "Seis átomos de carbono, seguidos a lo largo del ciclo. Los oxígenos rojos indican cuándo un carbono está en CO₂.", facts: s => [['stage', M.BIO_STAGES[M.bioStage(M.tOf(s, 'bio'))]], ["absorbido, devuelto", '6, 2 + 4']] },
  h2Cell: { text: "Una celda de combustible de hidrógeno: dos electrodos a cada lado de una membrana.", facts: () => [["ánodo (−)", "H₂ → 2H⁺ + 2e⁻"], ["cátodo (+)", "O₂ + 4H⁺ + 4e⁻ → 2H₂O"]] },
  meohCell: { text: "Una celda de combustible de metanol directo: entran metanol y agua por el ánodo y sale CO₂.", facts: () => [["ánodo (−)", "CH₃OH + H₂O → CO₂ + 6H⁺ + 6e⁻"], ["cátodo (+)", "1½O₂ + 6H⁺ + 6e⁻ → 3H₂O"]] },
  circuit: { text: "Los electrones liberados en el ánodo fluyen por el circuito externo, encienden la lámpara y llegan al cátodo.", facts: () => [["por H₂", `${M.E_PER.h2} e⁻`], ["por CH₃OH", `${M.E_PER.meoh} e⁻`]] },
  membrane: { text: "El electrolito: transporta iones H⁺ del ánodo al cátodo y bloquea a los electrones, que deben dar la vuelta por el circuito.", facts: () => [['carries', "H⁺ (ácido), o OH⁻ en sentido contrario (alcalino)"]] },
  fuelIn: { text: "El combustible llega al ánodo y el oxígeno al cátodo, de forma continua, mientras la celda funcione.", facts: () => [] },
  products: { text: "El agua sale por el cátodo; una celda de metanol también desprende CO₂ en el ánodo.", facts: () => [["agua por kg de H₂", `${f(M.H2O_PER_KG_H2, 2)} kg`]] },
};
