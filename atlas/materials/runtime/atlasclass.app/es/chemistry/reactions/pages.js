// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const { ch } = M;
const sf = (x, n = 3) => +x.toPrecision(n) === Math.round(+x.toPrecision(n)) && Math.abs(x) >= 10 ** (n - 1) ? x.toFixed(0) : x.toPrecision(n);   // n significant figures
const m = f => M.molar(f).toFixed(2);
const S = M.STO, T = M.TITR, G = M.GAS;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Reacciones químicas", sub: "ecuaciones y estequiometría",
    body: `
      <p class="lede">En una reacción química se rompen enlaces y se forman enlaces nuevos, así que los átomos terminan en sustancias nuevas. Ningún átomo se crea ni se destruye: los mismos átomos solo se reagrupan.</p>
      <p>En la caja, las moléculas de nitrógeno e hidrógeno se convierten en amoniaco. La ecuación balanceada, ${ch("N2 + 3H2 -> 2NH3")}, dice que un N<sub>2</sub> reacciona con tres H<sub>2</sub> para formar dos NH<sub>3</sub>. La caja empieza con ${M.LIMIT.n2} N<sub>2</sub> y ${M.LIMIT.h2} H<sub>2</sub>. El hidrógeno se acaba cuando se han formado ${M.LIMIT_NH3} NH<sub>3</sub>, y quedan ${M.LIMIT_N2_LEFT} N<sub>2</sub> sin nada con qué reaccionar.</p>
      <p>Este capítulo distingue los cambios químicos de los físicos, escribe las reacciones como los iones que realmente reaccionan y lee diagramas de partículas. Usa los coeficientes de una ecuación para calcular cantidades, en gramos, en litros de gas y en titulaciones. Termina con los tres tipos de reacción del examen AP: precipitación, ácido-base (se mueve un protón) y redox (se mueven electrones).</p>
    `,
    cam: { target: [ST.limit, 0.2, 0], az: 22, el: 12, dist: 27 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "El nitrógeno y el hidrógeno forman amoniaco",
  },
  {
    kicker: '4.1', title: "Evidencias de una reacción", sub: "una sustancia nueva, o la misma cambiada",
    body: `
      <p class="lede">Un <b>cambio físico</b> altera la forma de una sustancia, como su estado, su forma o su tamaño, pero no su identidad. Un <b>cambio químico</b> produce sustancias nuevas con propiedades nuevas.</p>
      <p>En el vaso de la izquierda, el hielo se derrite. El agua líquida sigue siendo H<sub>2</sub>O, y al congelarla se recupera el hielo. En el vaso de la derecha, una cinta de magnesio burbujea en ácido clorhídrico y desaparece poco a poco. Las burbujas son de hidrógeno, un gas que antes no estaba: ${ch('Mg(s) + 2HCl(aq) -> MgCl2(aq) + H2(g)')}.</p>
      <p>Algunas señales de que pudo ocurrir una reacción son un gas, un sólido que se forma a partir de dos disoluciones (un <b>precipitado</b>), un cambio de color, luz o un cambio de temperatura. Cada señal también tiene un equivalente físico, así que ninguna observación por sí sola prueba una reacción. La prueba es una sustancia nueva.</p>
      <table class="data">
        <tr><th>observación</th><th>un cambio químico</th><th>un equivalente físico</th></tr>
        <tr><td>se forma un gas</td><td>Mg en ácido produce H<sub>2</sub></td><td>el agua hierve</td></tr>
        <tr><td>se forma un sólido</td><td>Ag<sup>+</sup> + Cl<sup>−</sup> producen AgCl</td><td>la sal cristaliza al evaporarse el agua</td></tr>
        <tr><td>cambia la temperatura</td><td>el metano arde</td><td>el vapor se condensa y calienta el entorno</td></tr>
        <tr><td>cambia el color</td><td>el Cu<sup>2+</sup> azul se desvanece al reaccionar con zinc</td><td>el yodo sólido gris se sublima en vapor violeta</td></tr>
      </table>`,
    cam: { target: [ST.evid, 0.2, 0], az: 14, el: 10, dist: 19 }, lit: 'mg', look: {}, scene: 'evid',
    fig: "Fusión y efervescencia",
  },
  {
    kicker: '4.2', title: "Ecuaciones iónicas netas", sub: "solo los iones que reaccionan",
    body: `
      <p class="lede">Muchas reacciones ocurren entre iones en agua. Una ecuación iónica neta muestra solo los iones que cambian.</p>
      <p>Al mezclar disoluciones de nitrato de plata y cloruro de sodio se forma un sólido blanco. La <b>ecuación molecular</b> escribe cada compuesto completo:</p>
      <div class="eq">${ch("AgNO3(aq) + NaCl(aq) -> AgCl(s) + NaNO3(aq)")}</div>
      <p>Los compuestos iónicos solubles, los ácidos fuertes y las bases fuertes son <b>electrolitos fuertes</b>: en agua existen como iones separados. La <b>ecuación iónica completa</b> los escribe así:</p>
      <div class="eq">${ch("Ag^+(aq) + NO3^-(aq) + Na^+(aq) + Cl^-(aq) -> AgCl(s) + Na^+(aq) + NO3^-(aq)")}</div>
      <p>Na<sup>+</sup> y NO<sub>3</sub><sup>−</sup> aparecen sin cambio en ambos lados. Estos <b>iones espectadores</b> se cancelan, y queda la <b>ecuación iónica neta</b>:</p>
      <div class="eq">${ch("Ag^+(aq) + Cl^-(aq) -> AgCl(s)")}</div>
      <p>En la figura, el Ag<sup>+</sup> rojo y el Cl<sup>−</sup> color tinta se juntan y se depositan como una red. El Na<sup>+</sup> azul y el NO<sub>3</sub><sup>−</sup> color papel siguen a la deriva.</p>
      <p>Deja como fórmulas completas todo lo que no sea un electrolito fuerte en disolución: sólidos, líquidos, gases, y ácidos y bases débiles. Para el ácido acético con hidróxido de sodio, la ecuación iónica neta es ${ch("CH3COOH(aq) + OH^-(aq) -> CH3COO^-(aq) + H2O(l)")}. Todas las sales de Na<sup>+</sup>, K<sup>+</sup>, NH<sub>4</sub><sup>+</sup> y NO<sub>3</sub><sup>−</sup> son solubles; el examen da cualquier otra solubilidad que necesites. Una ecuación iónica neta debe balancear tanto los átomos como la carga.</p>`,
    cam: { target: [ST.ionic, 0.1, 0], az: 12, el: 12, dist: 20 }, lit: 'precip', look: {}, scene: 'ionic',
    fig: "Se forma un precipitado; los iones espectadores se dispersan",
  },
  {
    kicker: '4.3', title: "Representaciones de las reacciones", sub: "diagramas de partículas y ecuaciones balanceadas",
    body: `
      <p class="lede">Una ecuación balanceada y un diagrama de partículas muestran lo mismo: qué partículas reaccionan, en qué proporción, y que después sigue estando cada átomo.</p>
      <p>El monóxido de carbono arde: ${ch("2CO(g) + O2(g) -> 2CO2(g)")}. Los coeficientes son una proporción de partículas, 2 : 1 : 2, así que la caja contiene ${M.MIX.co} CO y ${M.MIX.o2} O<sub>2</sub> y produce ${M.MIX_CO2} CO<sub>2</sub>. Cada O<sub>2</sub> se divide, y sus dos átomos van a dos moléculas distintas de CO<sub>2</sub>.</p>
      <table class="data">
        <tr><th></th><th>átomos de C</th><th>átomos de O</th></tr>
        <tr><td>antes: ${M.MIX.co} CO + ${M.MIX.o2} O<sub>2</sub></td><td>${M.MIX.co}</td><td>${M.MIX.co + 2 * M.MIX.o2}</td></tr>
        <tr><td>después: ${M.MIX_CO2} CO<sub>2</sub></td><td>${M.MIX_CO2}</td><td>${2 * M.MIX_CO2}</td></tr>
      </table>
      <p>Como los átomos se conservan, la masa también. ${M.MIX.co} mol de CO y ${M.MIX.o2} mol de O<sub>2</sub> pesan ${M.MIX.co} × ${m('CO')} + ${M.MIX.o2} × ${m('O2')} = ${M.MIX_MASS.before.toFixed(2)} g. ${M.MIX_CO2} mol de CO<sub>2</sub> pesa ${M.MIX_CO2} × ${m('CO2')} = ${M.MIX_MASS.after.toFixed(2)} g.</p>
      <p>Para balancear una ecuación, cambia solo los coeficientes y usa los números enteros más pequeños. Cambiar un subíndice cambia la sustancia: el CO<sub>2</sub> no es CO. En un diagrama de partículas, dibuja los productos con los mismos átomos e incluye cualquier reactivo sobrante.</p>`,
    cam: { target: [ST.mix, 0.2, 0], az: 18, el: 12, dist: 22 }, lit: 'o2', look: {}, scene: 'mix',
    fig: "2CO + O₂ → 2CO₂, átomo por átomo",
  },
  {
    kicker: '4.4', title: "Cambios físicos y químicos", sub: "atracciones entre partículas, o enlaces dentro de ellas",
    body: `
      <p class="lede">A nivel de partículas, un <b>proceso químico</b> rompe y forma enlaces químicos. Un <b>proceso físico</b>, como un cambio de fase, cambia solo las atracciones entre partículas.</p>
      <p>A la izquierda, el agua hierve. Cada molécula de H<sub>2</sub>O sale del líquido entera: se vencen los puentes de hidrógeno entre moléculas, y todos los enlaces O–H se conservan. A la derecha, el agua se descompone, ${ch("2H2O -> 2H2 + O2")}. Los enlaces O–H se rompen, y se forman enlaces H–H y O=O.</p>
      <p>Las energías muestran la diferencia. Vaporizar un mol de agua requiere ${M.PHASE_E.vap} kJ. Romper los dos enlaces O–H en un mol de moléculas de agua requiere aproximadamente 2 × ${M.PHASE_E.OH} = ${2 * M.PHASE_E.OH} kJ, más de veinte veces más. Los enlaces dentro de una molécula son mucho más fuertes que las atracciones entre moléculas.</p>
      <p>Algunos procesos no están tan claros. Cuando el NaCl se disuelve, se rompen los enlaces iónicos entre Na<sup>+</sup> y Cl<sup>−</sup> y se forman nuevas atracciones ion–dipolo con el agua. Podrías argumentar que es un cambio físico, porque al evaporar el agua se recupera el NaCl, o uno químico, porque se rompen enlaces. Una buena respuesta da el argumento, no solo la etiqueta.</p>`,
    cam: { target: [ST.phase, 0.2, 0], az: 6, el: 10, dist: 31 }, lit: 'split', look: {}, scene: 'phase',
    fig: "Ebullición y descomposición del agua",
  },
  {
    kicker: '4.5', title: "Estequiometría", sub: "cantidades a partir de relaciones molares",
    body: `
      <p class="lede">Los coeficientes de una ecuación balanceada son razones molares. Para hallar una cantidad a partir de otra, pasa por los moles: masa → moles → razón → moles → masa.</p>
      <p><b>Reactivo limitante.</b> ${S.mN2.toFixed(1)} g de N<sub>2</sub> y ${S.mH2.toFixed(2)} g de H<sub>2</sub> reaccionan: ${ch("N2 + 3H2 -> 2NH3")}.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{N}_2} &= \frac{${S.mN2.toFixed(1)}\ \text{g}}{${m('N2')}\ \text{g/mol}} = ${M.STO_n.N2.toFixed(3)}\ \text{mol} \\ n_{\text{H}_2} &= \frac{${S.mH2.toFixed(2)}\ \text{g}}{${m('H2')}\ \text{g/mol}} = ${M.STO_n.H2.toFixed(3)}\ \text{mol}\end{aligned}`)}</div>
      <p>El N<sub>2</sub> necesitaría 3 × ${M.STO_n.N2.toFixed(3)} = ${M.STO_need.toFixed(3)} mol de H<sub>2</sub>, y solo hay ${M.STO_n.H2.toFixed(3)} mol. El H<sub>2</sub> es el <b>reactivo limitante</b>: se agota primero y determina cuánto producto se forma. El N<sub>2</sub> está en <b>exceso</b>, como la molécula sobrante de la caja.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{NH}_3} &= ${M.STO_n.H2.toFixed(3)} \times \tfrac{2}{3} = ${M.STO_nNH3.toFixed(3)}\ \text{mol} \\ m_{\text{NH}_3} &= ${M.STO_nNH3.toFixed(3)} \times ${m('NH3')} = ${M.STO_mNH3.toFixed(1)}\ \text{g}\end{aligned}`)}</div>
      <p>${M.STO_mNH3.toFixed(1)} g es el <b>rendimiento teórico</b>. Si en realidad se recogen ${S.actual.toFixed(1)} g, el <b>rendimiento porcentual</b> es ${S.actual.toFixed(1)}/${M.STO_mNH3.toFixed(1)} × 100 = ${M.STO_pct.toFixed(1)}%. Sobran: ${M.STO_left.toFixed(1)} g de N<sub>2</sub>.</p>
      <p><b>Con un gas.</b> Los ${G.mMg} g de Mg de la página 4.1 son ${M.GAS_nH2.toFixed(4)} mol, y producen ${M.GAS_nH2.toFixed(4)} mol de H<sub>2</sub> (1 : 1). A ${G.T} K y ${G.P.toFixed(2)} atm, ${tex.inline(String.raw`V = nRT/P = ${sf(M.GAS_V)}\ \text{L}`)}. Para disoluciones, moles = molaridad × volumen en litros.</p>`,
    cam: { target: [ST.limit, 0.2, 0], az: -12, el: 8, dist: 22 }, lit: 'excess', look: {}, scene: 'limit',
    fig: "El hidrógeno se agota primero",
  },
  {
    kicker: '4.6', title: "Introducción a la titulación", sub: "cómo hallar una concentración",
    body: `
      <p class="lede">Una <b>titulación</b> determina la cantidad de una sustancia, el <b>analito</b>, agregando una disolución de concentración conocida, el <b>titulante</b>, hasta que ha reaccionado exactamente.</p>
      <p>La bureta contiene NaOH ${T.cB.toFixed(3)} M. El matraz contiene ${T.Va.toFixed(2)} mL de HCl de concentración desconocida, con unas gotas del indicador fenolftaleína. Cada gota de base neutraliza algo de ácido: ${ch("H^+(aq) + OH^-(aq) -> H2O(l)")}.</p>
      <p>El <b>punto de equivalencia</b> se alcanza cuando los moles de OH<sup>−</sup> agregados igualan los moles de H<sup>+</sup> que había en el matraz. El indicador se pone rosa en el <b>punto final</b>, que un buen indicador sitúa muy cerca del punto de equivalencia. Aquí el punto final llegó a ${T.Veq.toFixed(2)} mL:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}n_{\text{OH}^-} &= ${T.cB.toFixed(3)}\ \text{M} \times ${(T.Veq / 1000).toFixed(5)}\ \text{L} \\ &= ${(M.TITR_n / 1000).toFixed(5)}\ \text{mol} \\ [\text{HCl}] &= \frac{${(M.TITR_n / 1000).toFixed(5)}\ \text{mol}}{${(T.Va / 1000).toFixed(5)}\ \text{L}} = ${M.TITR_cA.toFixed(4)}\ \text{M}\end{aligned}`)}</div>
      <p>La gráfica muestra los moles. El ácido restante (color tinta) baja en línea recta hasta cero en ${T.Veq.toFixed(2)} mL. Después, el OH<sup>−</sup> en exceso (azul) se acumula sin nada con qué reaccionar.</p>
      <p>Cuida la proporción. Un ácido diprótico como el H<sub>2</sub>SO<sub>4</sub> necesita dos OH<sup>−</sup> por cada molécula de ácido.</p>`,
    cam: { target: [ST.titr - 0.1, 1.4, 0], az: 6, el: 6, dist: 32 }, lit: 'flask', look: {}, scene: 'titr',
    fig: "NaOH sobre HCl, hasta el punto final",
  },
  {
    kicker: '4.7', title: "Tipos de reacciones químicas", sub: "precipitación, ácido–base, redox",
    body: `
      <p class="lede">AP Chemistry clasifica las reacciones según lo que se transfiere o se forma: un sólido insoluble, un protón o electrones.</p>
      <table class="data">
        <tr><th>tipo</th><th>qué ocurre</th><th>ejemplo</th></tr>
        <tr><td>precipitación</td><td>los iones en disolución se combinan en un sólido insoluble</td><td>${ch("Ag^+ + Cl^- -> AgCl(s)")}</td></tr>
        <tr><td>ácido–base</td><td>un protón, H<sup>+</sup>, pasa de un ácido a una base</td><td>${ch("HCl + NH3 -> NH4^+ + Cl^-")}</td></tr>
        <tr><td>redox</td><td>se mueven electrones; cambian los números de oxidación</td><td>${ch("Zn + Cu^2+ -> Zn^2+ + Cu")}</td></tr>
      </table>
      <p>La figura quema metano: ${ch("CH4 + 2O2 -> CO2 + 2H2O")}. La <b>combustión</b> es una reacción redox. El carbono pasa de −4 en el CH<sub>4</sub> a +4 en el CO<sub>2</sub>, así que se oxida. El oxígeno pasa de 0 en el O<sub>2</sub> a −2, así que se reduce.</p>
      <p>Algunas pruebas rápidas ayudan. Si un elemento aparece sin combinar en un lado y en un compuesto en el otro, la reacción es redox. Si se forma un sólido a partir de dos disoluciones y no cambia ningún número de oxidación, es una precipitación. Si se mueve H<sup>+</sup>, como cuando un ácido se encuentra con un hidróxido, un carbonato o amoniaco, es ácido–base.</p>`,
    cam: { target: [ST.types, 0.2, 0], az: 20, el: 12, dist: 22 }, lit: 'oxy', look: {}, scene: 'types',
    fig: "El metano arde: una reacción redox",
  },
  {
    kicker: '4.8', title: "Introducción a las reacciones ácido–base", sub: "Brønsted–Lowry: un protón cambia de manos",
    body: `
      <p class="lede">Un <b>ácido de Brønsted–Lowry</b> dona un protón (H<sup>+</sup>). Una <b>base de Brønsted–Lowry</b> acepta uno, usando un par libre de electrones.</p>
      <p>Amoníaco en agua:</p>
      <div class="eq">${ch("NH3(aq) + H2O(l) <=> NH4^+(aq) + OH^-(aq)")}</div>
      <p>El agua le da un protón al amoníaco, así que el agua es el ácido y el amoníaco es la base. El par libre del nitrógeno (el lóbulo azul) se convierte en el nuevo enlace N–H. La reacción inversa también es una transferencia de protón: NH<sub>4</sub><sup>+</sup> lo devuelve al OH<sup>−</sup>. La flecha doble indica que ocurren ambos sentidos y, de hecho, la mayor parte del amoníaco permanece como NH<sub>3</sub>.</p>
      <p>Un ácido y la base en que se convierte al perder H<sup>+</sup> forman un <b>par ácido–base conjugado</b>; difieren exactamente en un H<sup>+</sup>. Aquí los pares son H<sub>2</sub>O/OH<sup>−</sup> y NH<sub>4</sub><sup>+</sup>/NH<sub>3</sub>.</p>
      <p>El agua también puede actuar como base. Con HCl, el agua acepta el protón: ${ch('HCl(aq) + H2O(l) -> H3O^+(aq) + Cl^-(aq)')}. Una especie que puede donar o aceptar un protón, como H<sub>2</sub>O o HCO<sub>3</sub><sup>−</sup>, es <b>anfótera</b>. En agua, “H<sup>+</sup>” significa H<sub>3</sub>O<sup>+</sup>.</p>`,
    cam: { target: [ST.proton - 0.2, 0.2, 0], az: 10, el: 10, dist: 17 }, lit: 'proton', look: {}, scene: 'proton',
    fig: "Un protón cambia de manos",
  },
  {
    kicker: '4.9', title: "Reacciones de oxidación–reducción (redox)", sub: "los electrones cambian de manos",
    body: `
      <p class="lede">La <b>oxidación</b> es la pérdida de electrones. La <b>reducción</b> es la ganancia de electrones. Siempre ocurren juntas, y cada electrón que pierde una especie lo gana otra.</p>
      <p>Una tira de zinc en una disolución azul de sulfato de cobre(II). Cada átomo de zinc de la superficie cede dos electrones a un ion Cu<sup>2+</sup>. El zinc se va como Zn<sup>2+</sup>, y el cobre metálico (tinta en la figura) queda sobre la tira:</p>
      <div class="eq">${ch("Zn(s) -> Zn^2+(aq) + 2e^-")}&emsp;oxidación<br>${ch("Cu^2+(aq) + 2e^- -> Cu(s)")}&emsp;reducción</div>
      <p>Cu<sup>2+</sup> es el <b>agente oxidante</b>: toma los electrones y se reduce. Zn es el <b>agente reductor</b>: cede los electrones y se oxida.</p>
      <p>Los <b>números de oxidación</b> llevan la cuenta de los electrones. Son una contabilidad, no cargas reales. Un elemento sin combinar es 0, y un ion monoatómico es su carga. En los compuestos, F es −1, H es +1 con no metales y O suele ser −2. Los números suman la carga de la especie. En MnO<sub>4</sub><sup>−</sup>: Mn + 4(−2) = −1, así que Mn es +7. La oxidación aumenta un número de oxidación; la reducción lo disminuye.</p>
      <p><b>Balanceo en medio ácido.</b> Balancea cada semirreacción por sus átomos, luego agrega H<sub>2</sub>O para balancear O, H<sup>+</sup> para balancear H y electrones para balancear la carga. Después multiplica las mitades para que los electrones se cancelen. Mn pasa de +7 a +2 y toma ${M.MNO4.e} e<sup>−</sup>; cada Fe<sup>2+</sup> cede uno, así que se necesitan ${M.MNO4.Fe}:</p>
      <div class="eq">${ch(`MnO4^- + ${M.MNO4.H}H^+ + ${M.MNO4.Fe}Fe^2+ -> Mn^2+ + ${M.MNO4.Fe}Fe^3+ + ${M.MNO4.W}H2O`)}</div>`,
    cam: { target: [ST.redox + 0.6, 0.0, 0], az: 16, el: 10, dist: 23 }, lit: 'electrons', look: {}, scene: 'redox',
    fig: "El zinc cede electrones al cobre(II)",
  },
];

const P = x => `${Math.round(100 * x)}%`;
export const PLATES = {
  ice: { text: "Un cubo de hielo derritiéndose en agua. Las moléculas siguen siendo H₂O; solo cambia el arreglo, de una red rígida a un líquido. Congelar lo invierte: un cambio físico.", facts: s => [['melted', P(M.evid(s.c))], ['substance', "H₂O antes y después"]] },
  mg: { text: "Una cinta de magnesio en ácido clorhídrico. El metal desaparece porque los átomos de Mg se convierten en iones Mg²⁺ en disolución, una sustancia nueva: un cambio químico (y una reacción redox).", facts: s => [['reacted', P(M.evid(s.c))], ["H₂ liberado", `${(1000 * M.GAS_nH2 * M.evid(s.c)).toFixed(1)} mmol de ${(1000 * M.GAS_nH2).toFixed(1)}`]] },
  bubbles: { text: "Hidrógeno gaseoso, producido por la reacción. La formación de un gas es indicio de una reacción, pero no prueba: el agua al hervir también burbujea. Aquí el gas es una sustancia nueva, H₂.", facts: () => [['gas', 'H₂'], ['from', `${M.GAS.mMg} g de Mg`], ["volumen a 298 K, 1 atm", `${M.GAS_V.toFixed(3)} L`]] },
  precip: { text: "Ag⁺ y Cl⁻, los iones que reaccionan. Se encuentran y se unen en el sólido AgCl, que se sedimenta. La ecuación iónica neta es Ag⁺(aq) + Cl⁻(aq) → AgCl(s).", facts: s => [["unidades de AgCl formadas", `${M.paired(s.c)} of ${M.IONIC.pairs}`]] },
  spect: { text: "Na⁺ y NO₃⁻ son iones espectadores. Están en disolución antes y después de la reacción, sin cambio, así que se cancelan en la ecuación iónica neta.", facts: () => [['Na⁺', `${M.IONIC.pairs}, libres en todo momento`], ['NO₃⁻', `${M.IONIC.pairs}, libres en todo momento`]] },
  co: { text: "Moléculas de monóxido de carbono. Cada una conserva su C y su O y gana un átomo de O más de un O₂.", facts: s => [["CO₂ formado", `${M.formed(s.c, M.MIX_CO2)} of ${M.MIX_CO2}`], ["átomos de C", `${M.MIX.co} antes y después`]] },
  o2: { text: "Moléculas de oxígeno. Cada O₂ se divide; sus dos átomos se unen a dos moléculas de CO distintas. Por eso un O₂ va con dos CO en la ecuación.", facts: () => [["átomos de O", `${M.MIX.co + 2 * M.MIX.o2} antes, ${2 * M.MIX_CO2} después`], ["proporción CO : O₂ : CO₂", '2 : 1 : 2']] },
  boil: { text: "Agua hirviendo. Moléculas enteras de H₂O salen del líquido; se vencen los puentes de hidrógeno entre ellas y no se rompe ningún enlace covalente. Un cambio físico.", facts: s => [["en el vapor", `${M.formed(s.c, M.PHASE.boil)} of ${M.PHASE.boil}`], ["ΔH de vaporización", `${M.PHASE_E.vap} kJ/mol`]] },
  split: { text: "Agua descomponiéndose (como en la electrólisis). Se rompen enlaces O–H y se forman enlaces H–H y O=O: sustancias nuevas, un cambio químico.", facts: s => [["productos formados", `${M.formed(s.c, 6)} de 6 (4 H₂, 2 O₂)`], ["entalpía de enlace O–H", `${M.PHASE_E.OH} kJ/mol`]] },
  n2: { text: "Nitrógeno que reacciona. Cada N₂ aporta el N para dos NH₃.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["NH₃ formado", `${k} of ${M.LIMIT_NH3}`], ["N₂ consumido", `${k / 2}`]]; } },
  h2: { text: "Hidrógeno, el reactivo limitante. Tres H₂ por cada N₂ significa que los nueve H₂ alcanzan solo para tres N₂.", facts: s => { const k = M.formed(s.c, M.LIMIT_NH3); return [["H₂ consumido", `${1.5 * k} of ${M.LIMIT.h2}`], ["necesario para los cuatro N₂", `${3 * M.LIMIT.n2}`]]; } },
  excess: { text: "El reactivo en exceso: queda un N₂ sin reaccionar cuando se acaba el hidrógeno. La cantidad de producto la fija el reactivo limitante, no este.", facts: () => [["sobrante", `${M.LIMIT_N2_LEFT} N₂`], ["en el ejemplo de los gramos", `${M.STO_left.toFixed(1)} g de N₂`]] },
  burette: { text: `La bureta entrega el titulante, NaOH ${M.TITR.cB.toFixed(3)} M, y se lee con precisión de 0.01 mL. El volumen usado es la lectura final menos la inicial.`, facts: s => { const v = M.titrV(s.c); return [["NaOH agregado", `${v.toFixed(2)} mL`], ["OH⁻ agregado", `${(M.TITR.cB * v).toFixed(3)} mmol`]]; } },
  flask: { text: `El analito: ${M.TITR.Va.toFixed(2)} mL de HCl con fenolftaleína, que es incolora en ácido y rosa en base. Cambia de color en el punto final.`, facts: s => { const v = M.titrV(s.c); return [["H⁺ restante", `${M.acidLeft(v).toFixed(3)} mmol`], ['colour', v >= M.TITR.Veq ? 'pink' : 'colourless'], ['[HCl]', `${M.TITR_cA.toFixed(4)} M`]]; } },
  titgraph: { text: "Moles frente al volumen de base. El ácido disminuye 0.100 mmol por cada mL agregado y llega a cero en el punto de equivalencia; después, se acumula OH⁻.", facts: s => { const v = M.titrV(s.c); return [['V', `${v.toFixed(2)} mL`], ["ácido restante", `${M.acidLeft(v).toFixed(3)} mmol`], ["OH⁻ en exceso", `${M.baseXs(v).toFixed(3)} mmol`]]; } },
  ch4: { text: "Metano, el combustible. Su carbono se oxida, de −4 a +4; su hidrógeno sigue en +1 y termina en el agua.", facts: s => [["productos formados", `${M.formed(s.c, M.TYPES_N)} of ${M.TYPES_N}`], ['C', '−4 → +4']] },
  oxy: { text: "Oxígeno, el agente oxidante. Cada átomo de O pasa de 0 en O₂ a −2 en CO₂ o H₂O: se reduce.", facts: () => [['O', '0 → −2'], ["O₂ por CH₄", '2']] },
  water: { text: "El agua como ácido: dona H⁺ al amoníaco y se convierte en su base conjugada, OH⁻.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'H₂O' : 'OH⁻'], ['pair', "H₂O / OH⁻"]] },
  ammonia: { text: "El amoníaco como base: el par libre del N acepta H⁺ y forma el ácido conjugado NH₄⁺.", facts: s => [['now', M.hop(s.c) < 0.5 ? 'NH₃' : 'NH₄⁺'], ['pair', "NH₄⁺ / NH₃"]] },
  proton: { text: "El protón, H⁺: un átomo de hidrógeno sin su electrón. Las reacciones ácido–base de Brønsted–Lowry son su transferencia de una especie a otra, en cualquier sentido.", facts: s => [['on', M.hop(s.c) < 0.5 ? 'H₂O' : 'NH₃']] },
  zinc: { text: "Zinc metálico, el agente reductor. Cada átomo de la superficie pierde dos electrones y se va como Zn²⁺(aq): se oxida, 0 → +2.", facts: s => [["Zn²⁺ formado", `${M.redoxDone(s.c)}`]] },
  copper: { text: "Iones cobre(II), el agente oxidante (dan el color azul a la disolución). Cada uno gana dos electrones y se convierte en cobre metálico: se reduce, +2 → 0.", facts: s => [["Cu depositado", `${M.redoxDone(s.c)}`]] },
  electrons: { text: "Los electrones pasan directamente del Zn al Cu²⁺ donde se tocan: dos perdidos por cada Zn, dos ganados por cada Cu²⁺, así que los totales siempre coinciden.", facts: s => [["electrones transferidos", `${2 * M.redoxDone(s.c)}`]] },
};
