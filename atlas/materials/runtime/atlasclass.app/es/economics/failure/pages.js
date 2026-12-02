// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const g = x => +x.toFixed(2);                         // a number as short as it can be: 0.5, 2, 0.43
const usd = (v, n = 0) => (v < -1e-9 ? '−' : '') + `$${Math.abs(v).toFixed(n)}`;
const pc = (v, n = 0) => `${(100 * v).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const N = M.NEG, P = M.POS, NM = M.NEG_M, NO = M.NEG_O, PM = M.POS_M, PO = M.POS_O;
const [q1, q2] = M.EFF_AT;
const PE = M.PIG_END, SE = M.SUB_END, PT = M.PT, P0 = M.PT_0, PTE = M.PT_END, PTS = M.PT_START;
const MO = M.MONO, M0 = M.MONO_0, MU = M.MONO_UNIT, ML = M.MONO_LUMP;
const R = M.REG, RM = M.REG_M, RF = M.REG_FAIR, RE = M.REG_EFF;
const goodsTable = tbl(['', 'rival', 'non-rival'], [["<b>excluible</b>", "bienes privados", "bienes de club"], ["<b>no excluible</b>", "recursos comunes", "bienes públicos"]]);
const effTable = tbl(['quantity', "MSB de la última unidad", "MSC de la última unidad", "pérdida de peso muerto"], [q1, NM.Q, q2].map(q => [q, usd(N.D(q)), usd(N.S(q)), `${usd(M.effDWL(q))}k`]));
const ptTable = tbl(['', "sin impuesto", `tax ${usd(PT.t, 2)}`], [["cantidad (miles)", P0.Q, PTE.Q], ["pagan los compradores", usd(PTS.Pb, 2), usd(PTE.Pb, 2)], ["se quedan los vendedores", usd(PTS.Ps, 2), usd(PTE.Ps, 2)],
  ["excedente del consumidor", `${usd(PTS.cs, 1)}k`, `${usd(PTE.cs, 1)}k`], ["excedente del productor", `${usd(PTS.ps, 1)}k`, `${usd(PTE.ps, 1)}k`], ["recaudación fiscal", '–', `${usd(PTE.rev, 1)}k`], ["pérdida de peso muerto", '–', `${usd(PTE.dwl, 1)}k`]]);
const monoTable = tbl(['', "sin impuesto", `impuesto por unidad ${usd(MO.t)}`, `impuesto de suma fija ${usd(MO.T)}k`], [['MC', 'unchanged', "sube en el impuesto", 'unchanged'], ['quantity', M0.Q, MU.Q, ML.Q], ['price', usd(M0.P), usd(MU.P), usd(ML.P)], ["ATC a esa cantidad", usd(M0.atc, 2), usd(MU.atc, 2), usd(ML.atc, 2)], ['profit', `${usd(M0.profit)}k`, `${usd(MU.profit, 1)}k`, `${usd(ML.profit)}k`]]);
const regTable = tbl(['price', 'rule', "viviendas (miles)", 'profit', "pérdida de peso muerto"], [
  [usd(RM.P), "sin regulación: MR = MC", RM.Q, `${usd(M.regProfit(RM.P))}k`, `${usd(M.regDWL(RM.P))}k`],
  [usd(RF.P), "rendimiento justo: P = ATC", RF.Q, `${usd(M.regProfit(RF.P))}k`, `${usd(M.regDWL(RF.P))}k`],
  [usd(RE.P), "óptimo social: P = MC", RE.Q, `${usd(M.regProfit(RE.P))}k`, '$0']]);
const Q0 = M.quintiles(M.LOR.k0), Q1 = M.quintiles(M.LOR.k1);
const lorTable = tbl(["parte del ingreso que va al", "quinto más pobre", '2nd', '3rd', '4th', "quinto más rico"], [["ingreso de mercado", ...Q0.map(v => `${v.toFixed(1)}%`)], ["después de impuestos y transferencias", ...Q1.map(v => `${v.toFixed(1)}%`)]]);
const T = M.TAX;
const taxTable = tbl(['income', ...T.kinds.map(k => k.name)], T.inc.map((y, i) => [`${usd(y)}k`, ...T.kinds.map(k => `${usd(k.paid[i], 1)}k (${pc(k.rates[i])})`)]));
const C = M.COM, F = M.FREE, W = M.WAGE;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Fallas del mercado y papel del gobierno", sub: "externalidades, bienes públicos y desigualdad",
    body: `
      <p class="lede">Un mercado competitivo produce la cantidad en la que el beneficio de los compradores por la última unidad es igual al costo de los vendedores por ella. Esa es la mejor cantidad para la sociedad solo cuando los compradores y vendedores asumen todos los beneficios y todos los costos.</p>
      <p>La figura muestra un químico hipotético. Sus fabricantes pagan a sus trabajadores y materiales, así que la oferta es su <b>costo privado marginal</b>. El humo de su fábrica le cuesta al pueblo que está a favor del viento ${usd(N.mec)} por cada barril, un costo que ningún comprador ni vendedor paga. Súmalo y la curva roja, el <b>costo social marginal</b>, queda por encima de la oferta. El mercado produce ${NM.Q} mil barriles por semana; a la sociedad le iría mejor con ${NO.Q}. El triángulo rojo es lo que desperdician los barriles de más.</p>
      <p>Eso es una <b>falla de mercado</b>: el resultado del propio mercado no es el eficiente. Este capítulo encuentra dónde fallan los mercados (externalidades, bienes públicos, recursos comunes, poder de mercado), qué puede hacer el gobierno en cada caso (impuestos, subsidios, regulación, controles de precios, políticas antimonopolio) y cómo distribuyen los mercados el ingreso, y qué tan desigualmente.</p>
      <p>Esta es la Unidad 6 de AP Microeconomía, 8–13% de la sección de opción múltiple. Se apoya en todo lo anterior: el excedente y los impuestos de la Unidad 2, los costos de la Unidad 3, el monopolio de la Unidad 4 y los pagos a los factores de la Unidad 5.</p>`,
    cam: { target: [ST.neg + 0.2, 0.1, 0], az: -16, el: 9, dist: 33 }, lit: 'dwl', look: {}, scene: 'neg',
    fig: "El costo que el mercado deja fuera",
  },
  {
    kicker: '6.1', title: "Resultados socialmente eficientes", sub: "donde el beneficio social marginal es igual al costo social marginal",
    body: `
      <p class="lede">La cantidad <b>socialmente óptima</b> (eficiente en la asignación) es aquella donde el <b>beneficio social marginal</b> de la última unidad es igual a su <b>costo social marginal</b>: MSB = MSC. Ahí, el excedente económico total es lo más grande posible.</p>
      <p>Supón que el químico no causara ningún daño. Entonces la curva de demanda es el beneficio marginal para la sociedad de cada barril y la curva de oferta su costo marginal para la sociedad. Se cruzan en ${NM.Q} mil barriles y ${usd(NM.P)}, y el excedente total (excedente del consumidor más excedente del productor, azul) es ${usd(M.TS)}k.</p>
      <p>La figura barre la cantidad a ambos lados de ese punto:</p>
      ${effTable}
      <ul>
        <li>En ${q1}, el siguiente barril vale ${usd(N.D(q1))} para alguien y cuesta solo ${usd(N.S(q1))} producirlo. Cada barril hasta ${NM.Q} suma excedente, y dejar de producirlos lo pierde.</li>
        <li>En ${q2}, los últimos barriles cuestan más de producir de lo que alguien los valora: ${usd(N.S(q2))} contra ${usd(N.D(q2))}. Cada uno destruye excedente.</li>
      </ul>
      <p>El excedente que se pierde con cualquier cantidad distinta de la eficiente es <b>pérdida de peso muerto</b> (rojo). En un mercado perfectamente competitivo sin externalidades, los compradores pagan el precio donde su beneficio marginal es igual al costo marginal de los vendedores, así que el mercado llega solo a MSB = MSC: el equilibrio de mercado es la cantidad socialmente óptima. Por eso los economistas llaman a esos mercados <b>socialmente eficientes</b>.</p>`,
    cam: { target: [ST.eff, 0.2, 0], az: -3, el: 3, dist: 29 }, lit: 'effdwl', look: {}, scene: 'eff',
    fig: "El excedente es máximo en MSB = MSC",
  },
  {
    kicker: '6.1', title: "Por qué fallan los mercados", sub: "incentivos privados y pérdida de peso muerto",
    body: `
      <p class="lede">Compradores y vendedores racionales igualan el beneficio marginal <i>privado</i> con el costo marginal <i>privado</i>. Cuando estos difieren de los sociales, o cuando alguien tiene poder de mercado, la elección del mercado no es la eficiente.</p>
      <p>El equilibrio de mercado es igual a la cantidad socialmente óptima solo cuando todos los beneficios y costos sociales los asumen (<b>internalizan</b>) las personas del mercado. Se aparta de ella cuando hay:</p>
      <ul>
        <li><b>poder de mercado</b>: un monopolio, un oligopolio o una empresa de competencia monopolística restringe la producción para subir su precio, así que P &gt; MC en la cantidad que produce (Unidad 4);</li>
        <li><b>externalidades</b>, negativas o positivas, en la producción o el consumo (6.2);</li>
        <li><b>información asimétrica</b>: un lado sabe más que el otro (el vendedor de un auto usado, el comprador de un seguro), así que algunos intercambios que valdría la pena hacer nunca ocurren;</li>
        <li><b>bienes públicos</b>, de los que los mercados producen muy poco, o nada (6.3).</li>
      </ul>
      <p>Producir cualquier cantidad distinta de la eficiente causa pérdida de peso muerto. En una gráfica es un triángulo entre MSB y MSC, desde la cantidad producida hasta la cantidad eficiente, así que su área es ½ × base × altura. Con ${q2} mil barriles de arriba: ½ × (${q2} − ${NM.Q}) × (${usd(N.S(q2))} − ${usd(N.D(q2))}) = ${usd(M.effDWL(q2))}k por semana.</p>
      <p>Quienes diseñan políticas evalúan soluciones con el <b>análisis costo-beneficio</b>: una política vale la pena cuando lo que gana supera lo que cuesta. Una política bien diseñada elimina la ineficiencia haciendo que la elección del mercado caiga donde MSB = MSC.</p>`,
    cam: { target: [ST.eff + 0.4, 0.2, 0], az: 6, el: 6, dist: 27 }, lit: 'qline', look: {}, scene: 'eff',
    fig: "Cualquier otra cantidad desperdicia excedente",
  },
  {
    kicker: '6.2', title: "Externalidades negativas", sub: "costo social marginal por encima del costo privado marginal",
    body: `
      <p class="lede">Una <b>externalidad</b> es un costo o un beneficio de una transacción de mercado que recae en alguien ajeno a ella. Una <b>externalidad negativa</b> es un costo externo: contaminación, ruido, congestión.</p>
      <p>Los fabricantes del químico responden a sus propios costos, no a los del pueblo. La oferta es el <b>costo privado marginal</b> (MPC). El <b>costo externo marginal</b> (MEC, flecha azul) es ${usd(N.mec)} por barril, así que</p>
      <p style="text-align:center">MSC = MPC + MEC</p>
      <p>y la curva roja de MSC queda ${usd(N.mec)} por encima de la oferta. Nada perjudica a los compradores más allá de su propia compra, así que la demanda es a la vez el <b>beneficio privado marginal</b> y el beneficio social marginal.</p>
      <ul>
        <li>El mercado: MPB = MPC en ${NM.Q} mil barriles y ${usd(NM.P)}.</li>
        <li>El óptimo social: MSB = MSC en ${NO.Q} mil barriles y ${usd(NO.P)}.</li>
      </ul>
      <p>Una externalidad negativa lleva a la <b>sobreproducción</b>, a un precio demasiado bajo. Cada barril de ${NO.Q} a ${NM.Q} le cuesta a la sociedad más de lo que vale. La pérdida de peso muerto es el triángulo entre el MSC y la demanda en esos barriles, que apunta de regreso hacia el óptimo: ½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k por semana.</p>
      <p>Dibújalo como lo hace el examen: rotula MPC (= S), MSC por encima, D = MPB = MSB, la cantidad de mercado <i>Q</i><sub>m</sub> donde D corta al MPC y la cantidad socialmente óptima <i>Q</i>* donde D corta al MSC, y sombrea el triángulo entre ellas.</p>`,
    cam: { target: [ST.neg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msc', look: {}, scene: 'neg',
    fig: "Se produce demasiado",
  },
  {
    kicker: '6.2', title: "Externalidades positivas", sub: "beneficio social marginal por encima del beneficio privado marginal",
    body: `
      <p class="lede">Una <b>externalidad positiva</b> es un beneficio externo: una vacuna contra la gripe también protege a las personas a las que habrías contagiado; la educación, la investigación y un jardín bien cuidado también ayudan a otros.</p>
      <p>En una ciudad hipotética, quienes compran vacunas contra la gripe pesan solo su propia protección, así que la demanda es el <b>beneficio privado marginal</b> (MPB). Cada vacuna también da a otros un <b>beneficio externo marginal</b> (MEB) de ${usd(P.meb)}:</p>
      <p style="text-align:center">MSB = MPB + MEB</p>
      <ul>
        <li>El mercado: MPB = MPC en ${PM.Q} mil vacunas y ${usd(PM.P)}.</li>
        <li>El óptimo social: MSB = MSC en ${PO.Q} mil vacunas, donde el MSC es ${usd(PO.P)}.</li>
      </ul>
      <p>Una externalidad positiva lleva a la <b>subproducción</b>: las vacunas de ${PM.Q} a ${PO.Q} mil valen más para la sociedad de lo que cuestan, pero nadie las compra. La pérdida de peso muerto es el triángulo entre el MSB y la oferta en esas vacunas, que apunta hacia afuera, hacia el óptimo: ½ × ${PO.Q - PM.Q} × ${usd(P.meb)} = ${usd(M.POS_DWL)}k.</p>
      <p>Las externalidades surgen porque los <b>derechos de propiedad</b> no están bien definidos (nadie es dueño del aire al que va el humo), o porque los <b>costos de transacción</b> son demasiado altos para que los afectados negocien con quienes las causan (una ciudad entera no puede pagarle a cada persona para que se vacune). Los agentes racionales responden a los costos y beneficios privados, no a los externos.</p>
      <p>La misma idea recorre a los bienes públicos: cuando un bien es no excluible, la gente tiene el incentivo de ser <b>polizón</b> y disfrutarlo sin pagar (6.3).</p>`,
    cam: { target: [ST.pos, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'msb', look: {}, scene: 'pos',
    fig: "Se compra muy poco",
  },
  {
    kicker: '6.2', title: "Corregir una externalidad negativa", sub: "un impuesto pigouviano, regulación, derechos de propiedad",
    body: `
      <p class="lede">Un impuesto por unidad igual al costo externo marginal, un <b>impuesto pigouviano</b>, hace que los productores paguen el costo social completo de cada unidad, y entonces el mercado elige la cantidad socialmente óptima.</p>
      <p>Grava cada barril con ${usd(N.mec)}. La oferta sube en el monto del impuesto, hasta el MSC. El nuevo equilibrio:</p>
      <ul>
        <li>la cantidad baja de ${NM.Q} a ${PE.Q} mil barriles, la cantidad socialmente óptima;</li>
        <li>los compradores pagan ${usd(PE.Pb)}; los vendedores se quedan con ${usd(PE.Ps)} después del impuesto;</li>
        <li>el gobierno recauda ${usd(N.mec)} × ${PE.Q} = ${usd(PE.rev)}k por semana (azul);</li>
        <li>la pérdida de peso muerto de ${usd(M.NEG_DWL)}k desaparece. La externalidad se ha <b>internalizado</b>.</li>
      </ul>
      <p>Aquí un impuesto <i>elimina</i> pérdida de peso muerto, donde en un mercado sin externalidad la crea (6.4). La diferencia es lo que corrige el impuesto.</p>
      <p>Otras políticas para las externalidades negativas:</p>
      <ul>
        <li><b>Regulación ambiental</b>: un límite a las emisiones, o una tecnología obligatoria.</li>
        <li><b>Asignar derechos de propiedad</b>: si el pueblo es dueño del aire limpio, la fábrica debe pagarle para contaminar.</li>
        <li><b>Reasignar derechos mediante transacciones privadas</b>: los permisos de contaminación negociables, que se compran y se venden, dejan que las empresas que pueden reducir la contaminación al menor costo sean las que la reduzcan. Cuando los costos de transacción son bajos, las partes pueden negociar por sí mismas hasta el resultado eficiente (el teorema de Coase).</li>
      </ul>`,
    cam: { target: [ST.pigou, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'taxS', look: {}, scene: 'pigou',
    fig: "Un impuesto igual al costo externo",
  },
  {
    kicker: '6.2', title: "Corregir una externalidad positiva", sub: "un subsidio pigouviano, provisión pública",
    body: `
      <p class="lede">Un subsidio por unidad igual al beneficio externo marginal, un <b>subsidio pigouviano</b>, hace que los compradores cuenten el beneficio para otros, y el mercado elige la cantidad socialmente óptima.</p>
      <p>Paga ${usd(P.meb)} a cada comprador de una vacuna contra la gripe. Lo que los compradores están dispuestos a pagar sube en el monto del subsidio: la demanda sube hasta el MSB. El nuevo equilibrio:</p>
      <ul>
        <li>la cantidad sube de ${PM.Q} a ${SE.Q} mil vacunas, la cantidad socialmente óptima;</li>
        <li>los vendedores reciben ${usd(SE.Ps)} por vacuna; los compradores pagan ${usd(SE.Ps)} − ${usd(P.meb)} = ${usd(SE.Pb)} después del subsidio;</li>
        <li>el subsidio le cuesta al gobierno ${usd(P.meb)} × ${SE.Q} = ${usd(SE.cost)}k (azul);</li>
        <li>la pérdida de peso muerto de ${usd(M.POS_DWL)}k desaparece.</li>
      </ul>
      <p>El subsidio podría ir a los vendedores: la oferta bajaría en ${usd(P.meb)} y el mercado llegaría a las mismas ${SE.Q} mil vacunas con los mismos precios. Quién recibe un impuesto o subsidio por unidad no cambia quién termina cargando con él o beneficiándose de él.</p>
      <p>Otras políticas para las externalidades positivas: la <b>provisión pública</b> (vacunas gratuitas en clínicas públicas, escuelas públicas) y reglas que exigen el bien (requisitos de vacunación escolar).</p>`,
    cam: { target: [ST.subsidy, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'subD', look: {}, scene: 'subsidy',
    fig: "Un subsidio igual al beneficio externo",
  },
  {
    kicker: '6.3', title: "Bienes privados y bienes públicos", sub: "rival o no, excluible o no",
    body: `
      <p class="lede">Dos preguntas clasifican todos los bienes. ¿Es <b>rival</b>: el uso de una persona deja menos para las demás? ¿Es <b>excluible</b>: se puede impedir su uso a quienes no pagan?</p>
      ${goodsTable}
      <ul>
        <li>Los <b>bienes privados</b> son rivales y excluibles: ${M.GOODS[0].eg}. Los mercados los proveen bien.</li>
        <li>Los <b>bienes públicos</b> son no rivales y no excluibles: ${M.GOODS[3].eg}. Una persona más protegida no cuesta nada extra, y no se puede dejar a nadie fuera.</li>
        <li>Los <b>recursos comunes</b> (recursos de acceso abierto) son rivales pero no excluibles: ${M.GOODS[2].eg}.</li>
        <li>Los <b>bienes de club</b> son no rivales (hasta la saturación) pero excluibles: ${M.GOODS[1].eg}.</li>
      </ul>
      <p>El tipo de bien cambia el comportamiento de la gente. Una empresa puede vender un bien privado porque puede negárselo a quien no pague. No puede hacer eso con un bien público, así que rara vez puede venderlo.</p>
      <p>A veces los gobiernos también producen bienes <i>privados</i> y dan acceso gratuito a ellos, como la educación pública: un lugar en un salón de clases es rival y excluible, pero el gobierno decide proveerlo a todos.</p>`,
    cam: { target: [ST.goods - 0.8, 0.4, 0], az: -3, el: 4, dist: 33 }, lit: 'public', look: {}, scene: 'goods',
    fig: "Rival y excluible, o no",
  },
  {
    kicker: '6.3', title: "El problema del polizón", sub: "por qué los mercados proveen poco los bienes públicos",
    body: `
      <p class="lede">Un <b>polizón</b> disfruta de un bien sin pagar por él. Cuando un bien es no excluible, todos tienen ese incentivo, así que los particulares suelen carecer del incentivo para producir bienes públicos.</p>
      <p>Una calle hipotética de tres casas podría instalar un alumbrado público por ${usd(F.cost)}. Valdría ${F.vals.map((v, i) => `${usd(v)} to ${F.who[i]}`).join(', ')}.</p>
      <ul>
        <li>La luz es no rival: las tres casas la disfrutan toda. Así que su valor para la calle es la <i>suma</i>: ${F.vals.map(v => usd(v)).join(' + ')} = ${usd(M.FREE_SUM)}, más que su costo. Debería construirse.</li>
        <li>Nadie la construirá solo: lo máximo que alguien gana es ${usd(Math.max(...F.vals))}, menos de ${usd(F.cost)}.</li>
        <li>Tampoco compartirán el costo con facilidad: la luz es no excluible, así que cada quien espera que los demás paguen y disfrutarla gratis. Cada uno subestima lo que le vale.</li>
      </ul>
      <p>Así que un mercado provee muy poco de un bien público, o nada: una falla de mercado. Eso deja al <b>gobierno</b> como productor habitual, que paga con impuestos que todos deben pagar, lo cual acaba con el polizón. La defensa nacional, las defensas contra inundaciones y la investigación básica se proveen así.</p>`,
    cam: { target: [ST.free + 0.2, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'together', look: {}, scene: 'free',
    fig: "Vale la pena en conjunto, para nadie por sí solo",
  },
  {
    kicker: '6.3', title: "Recursos comunes", sub: "la tragedia de los comunes",
    body: `
      <p class="lede">Un <b>recurso común</b> es rival pero no excluible. Cada usuario toma lo que quiere e ignora lo que eso deja a los demás, así que los particulares lo sobreexplotan: la <b>tragedia de los comunes</b>.</p>
      <p>En un lago hipotético, cada bote captura ${C.a} − <i>n</i> toneladas por semana cuando <i>n</i> botes pescan en él: cuantos más botes, menos peces para cada uno. Operar un bote una semana cuesta lo que valen ${C.cost} toneladas.</p>
      <ul>
        <li>Un bote nuevo compara <i>su propia</i> captura con su costo. Entra mientras la captura por bote esté por encima de ${C.cost} toneladas, así que siguen llegando botes hasta que hay ${M.N_OPEN}, cada uno capturando ${M.avgCatch(M.N_OPEN)} toneladas, justo su costo. El lago no rinde nada por encima de lo que cuestan los botes.</li>
        <li>Pero cada bote nuevo también reduce la captura de todos los demás: un costo externo. Lo que un bote más añade al total del lago (azul) es su propia captura menos lo que les quita a los demás. Eso es igual al costo con ${M.N_EFF} botes, el mejor número: ${M.N_EFF} botes capturan ${M.total(M.N_EFF)} toneladas con un costo de ${C.cost * M.N_EFF}, una ganancia de ${M.rent(M.N_EFF)} toneladas por semana.</li>
      </ul>
      <p>El acceso abierto trae el doble de botes, una ganancia neta menor (ninguna) y una población de peces agotada. La misma lógica sobrepastorea pastos compartidos, sobrebombea el agua subterránea y llena el aire de carbono.</p>
      <p>Las soluciones hacen que el recurso se comporte como si tuviera dueño: licencias de pesca o cuotas de captura, una tarifa por bote, o derechos de propiedad (una parte negociable de la captura).</p>`,
    cam: { target: [ST.commons + 1, 0, 0], az: -3, el: 3, dist: 35 }, lit: 'boats', look: {}, scene: 'commons',
    fig: "Los botes llegan hasta que no queda nada",
  },
  {
    kicker: '6.4', title: "Impuestos y subsidios por unidad", sub: "quién paga, quién pierde, qué se pierde",
    body: `
      <p class="lede">Un impuesto por unidad abre una cuña entre lo que pagan los compradores y lo que se quedan los vendedores. En un mercado competitivo sin externalidad, reduce la cantidad y crea pérdida de peso muerto.</p>
      <p>Un mercado competitivo hipotético, antes y después de un impuesto de ${usd(PT.t, 2)} por unidad a los vendedores (la oferta sube en el monto del impuesto):</p>
      ${ptTable}
      <p>El excedente del consumidor baja ${usd(PTS.cs - PTE.cs, 1)}k y el del productor ${usd(PTS.ps - PTE.ps, 1)}k: ${usd(PTS.cs - PTE.cs + PTS.ps - PTE.ps, 1)}k en total. El gobierno se queda con ${usd(PTE.rev, 1)}k de eso. El resto, ${usd(PTE.dwl, 1)}k, no va a nadie: es la pérdida de peso muerto, los intercambios entre ${PTE.Q} y ${P0.Q} mil unidades que el impuesto detiene.</p>
      <p>Quién carga con el impuesto depende de la <b>elasticidad precio</b>, no de quién envía el dinero. Aquí los compradores pagan ${usd(PTE.Pb - P0.P, 2)} más y los vendedores se quedan con ${usd(P0.P - PTE.Ps, 2)} menos: los compradores cargan con ${pc(M.PT_BUY)}, porque la demanda es el lado más inelástico (más empinado). Si se intercambian las pendientes, los compradores cargarían con ${pc(PT.ss / (PT.ss - PT.ds))}. El lado más inelástico carga con más del impuesto; y cuanto más elástica es la demanda o la oferta, más cae la cantidad y mayor es la pérdida de peso muerto.</p>
      <p>Un <b>subsidio</b> por unidad funciona al revés: la oferta baja en el monto del subsidio, la cantidad sube más allá de la eficiente, los compradores pagan menos y los vendedores reciben más, y el costo para el gobierno excede la ganancia de compradores y vendedores en una pérdida de peso muerto.</p>`,
    cam: { target: [ST.pertax, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ptdwl', look: {}, scene: 'pertax',
    fig: "La cuña de un impuesto",
  },
  {
    kicker: '6.4', title: "Gravar a un monopolio", sub: "de suma fija o por unidad",
    body: `
      <p class="lede">Un <b>impuesto de suma fija</b> (un monto fijo, se venda lo que se venda) solo cambia el costo fijo. Deja el costo marginal intacto, así que el precio y la cantidad de la empresa no cambian. Un <b>impuesto por unidad</b> eleva el costo marginal, así que la empresa produce menos y cobra más.</p>
      <p>Un fabricante hipotético de un medicamento con patente es un monopolio. Produce la cantidad donde MR = MC y cobra el precio de la curva de demanda por encima de ella:</p>
      ${monoTable}
      <ul>
        <li><b>Impuesto por unidad</b> de ${usd(MO.t)} por dosis: el MC y el ATC suben ambos ${usd(MO.t)}. MR = MC en una cantidad menor, ${MU.Q} mil, y el precio sube a ${usd(MU.P)}. Los consumidores pagan ${usd(MU.P - M0.P)} del impuesto de ${usd(MO.t)}; la pérdida de peso muerto del monopolio crece.</li>
        <li><b>Impuesto de suma fija</b> de ${usd(MO.T)}k: solo sube el ATC. El MC no cambia, así que MR = MC en las mismas ${ML.Q} mil dosis y ${usd(ML.P)}. La ganancia baja exactamente el monto del impuesto, de ${usd(M0.profit)}k a ${usd(ML.profit)}k; nada más cambia. Lo mismo vale para un subsidio de suma fija o una cuota de licencia.</li>
      </ul>
      <p>Así que un impuesto de suma fija le quita parte de la ganancia a un monopolio sin empeorar su ineficiencia; un impuesto por unidad la empeora. La regla es la misma para toda estructura de mercado: solo un cambio en el costo marginal o en el beneficio marginal cambia la cantidad.</p>`,
    cam: { target: [ST.mono, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'monotax', look: {}, scene: 'mono',
    fig: "Se mueve el MC, o solo el ATC",
  },
  {
    kicker: '6.4', title: "Regular un monopolio", sub: "precios máximos, el subsidio a un monopolio natural y la política antimonopolio",
    body: `
      <p class="lede">Un precio máximo a un monopolio puede <i>aumentar</i> su producción. Por debajo del precio de monopolio, el precio máximo se convierte en el ingreso marginal de la empresa, así que vende todas las unidades que los compradores quieren a ese precio.</p>
      <p>Una empresa de agua hipotética es un <b>monopolio natural</b>: sus tuberías cuestan ${usd(R.F)}k al mes sin importar cuántas viviendas atienda, y cada vivienda adicional cuesta ${usd(R.mc)}, así que el ATC baja a lo largo de todo el mercado. La figura baja un precio máximo desde el precio de monopolio:</p>
      ${regTable}
      <ul>
        <li><b>Sin regulación</b>, cobra ${usd(RM.P)}, atiende ${RM.Q} mil viviendas y gana ${usd(M.regProfit(RM.P))}k.</li>
        <li><b>Precio de rendimiento justo</b>, P = ATC = ${usd(RF.P)}: atiende ${RF.Q} mil viviendas y gana una ganancia normal. Más eficiente, pero queda algo de pérdida de peso muerto.</li>
        <li><b>Precio socialmente óptimo</b>, P = MC = ${usd(RE.P)}: atiende ${RE.Q} mil viviendas, la cantidad eficiente en la asignación, sin pérdida de peso muerto. Pero el ATC ahí es ${usd(M.rATC(RE.Q))}, así que pierde ${usd(-M.regProfit(RE.P))}k al mes, todo su costo fijo. Para seguir abierto en la cantidad eficiente, un monopolio natural necesita un <b>subsidio de suma fija</b> de ese tamaño.</li>
      </ul>
      <p>Los controles de precios actúan distinto según la estructura de mercado. En competencia perfecta un precio máximo vinculante reduce la cantidad y causa escasez; en un monopolio, un precio máximo entre el MC y el precio de monopolio aumenta la cantidad. Un precio máximo por debajo de donde el MC corta la demanda causa escasez en ambos. Asimismo, un salario mínimo fijado en un mercado laboral de monopsonio puede aumentar el empleo (Unidad 5), donde en uno competitivo lo reduce.</p>
      <p>La <b>política antimonopolio</b> busca hacer los mercados más competitivos: bloquea fusiones que crearían poder de mercado, desintegra monopolios y prohíbe la fijación de precios por empresas coludidas (en Estados Unidos, la Ley Sherman de 1890 y la Ley Clayton de 1914).</p>`,
    cam: { target: [ST.reg, 0.1, 0], az: -3, el: 3, dist: 29 }, lit: 'ceiling', look: {}, scene: 'reg',
    fig: "Un precio máximo hasta P = MC",
  },
  {
    kicker: '6.5', title: "Medir la desigualdad", sub: "la curva de Lorenz y el coeficiente de Gini",
    body: `
      <p class="lede">Una <b>curva de Lorenz</b> muestra qué parte del ingreso total va al 20%, 40%, 60% … más pobre de los hogares. Cuanto más se hunde por debajo de la línea de igualdad, más desigual es la distribución.</p>
      <p>Si todos los hogares tuvieran el mismo ingreso, el 40% más pobre recibiría el 40% de él: la <b>línea de igualdad</b> de 45°. Las curvas de Lorenz reales se arquean por debajo de ella. La de un país hipotético, por quintos de hogares:</p>
      ${lorTable}
      <p>El <b>coeficiente de Gini</b> la resume en un número: el área entre la línea de igualdad y la curva de Lorenz (<i>A</i>) como parte del triángulo completo bajo la línea (<i>A</i> + <i>B</i>). Va de 0 (igualdad perfecta) a 1 (un hogar recibe todo). Aquí baja de ${g(M.gini(M.LOR.k0))} para el ingreso de mercado a ${g(M.gini(M.LOR.k1))} después de impuestos y transferencias. Un Gini mayor significa más desigualdad.</p>
      <p>Las curvas de Lorenz y los coeficientes de Gini comparan distribuciones entre países, entre políticas (antes y después de impuestos, como aquí) y a lo largo del tiempo. Los niveles de ingreso y las tasas de pobreza también varían mucho dentro de un país, entre grupos por edad, género y raza. El examen AP te pide leer y comparar estas medidas, no dibujar una curva de Lorenz ni calcular un Gini.</p>
      <p>El ingreso es un flujo (lo ganado en un año); la <b>riqueza</b> es un acervo (lo que posee un hogar, menos lo que debe). La riqueza suele estar distribuida de forma mucho más desigual que el ingreso.</p>`,
    cam: { target: [ST.lorenz, 0.2, 0], az: -3, el: 3, dist: 27 }, lit: 'lorenz', look: {}, scene: 'lorenz',
    fig: "Arqueada por debajo de la línea de igualdad",
  },
  {
    kicker: '6.5', title: "Fuentes de la desigualdad", sub: "productos marginales y lo que los moldea",
    body: `
      <p class="lede">En los mercados de factores, cada factor de producción recibe el valor de su producto marginal. Personas distintas aportan cantidades y tipos de factores distintos, así que los mercados producen ingresos distintos.</p>
      <p>Tres trabajadores hipotéticos de la misma empresa, cuya producción se vende a ${usd(W.P)} la unidad. Una hora más de cada uno produce ${W.mp.join(', ')} unidades, así que la empresa pagará a cada uno el valor de esa hora: ${W.mp.map((m, i) => `${m} × ${usd(W.P)} = ${usd(M.WAGES[i])}`).join('; ')}. Sus ingresos difieren ${M.WAGES.at(-1) / M.WAGES[0]} veces porque difieren sus productos marginales.</p>
      <p>Entre las fuentes de la desigualdad del ingreso y la riqueza están:</p>
      <ul>
        <li><b>Capital humano</b>: la educación, la capacitación y la habilidad elevan el producto marginal.</li>
        <li><b>Capital social</b>: redes y conexiones que abren empleos y oportunidades.</li>
        <li><b>Herencia</b>: la riqueza heredada genera ingreso (renta, intereses, ganancias) sin trabajar.</li>
        <li><b>Discriminación</b>, que paga a algunos grupos menos que su producto marginal o les impide acceder a ciertos empleos.</li>
        <li><b>Acceso a los mercados financieros</b>: quienes pueden pedir prestado pueden invertir en educación o en un negocio.</li>
        <li><b>Movilidad</b>: si las personas pueden mudarse adonde su trabajo vale más.</li>
        <li><b>Poder de negociación</b> dentro de las empresas, los sindicatos y las familias.</li>
        <li><b>Estructuras fiscales</b>: impuestos progresivos y regresivos (siguiente página).</li>
      </ul>`,
    cam: { target: [ST.wages, 0, 0], az: -3, el: 3, dist: 26 }, lit: 'wage', look: {}, scene: 'wages',
    fig: "Se paga el valor del producto marginal",
  },
  {
    kicker: '6.5', title: "Impuestos y transferencias", sub: "progresivo, proporcional y regresivo",
    body: `
      <p class="lede">Un impuesto se juzga por su <b>tasa impositiva promedio</b>, el impuesto pagado como parte del ingreso, a lo largo de los ingresos. <b>Progresivo</b>: la tasa sube con el ingreso. <b>Proporcional</b> (impuesto plano): se mantiene igual. <b>Regresivo</b>: baja.</p>
      <p>Tres impuestos hipotéticos con cuatro ingresos (miles de dólares al año), impuesto pagado y tasa promedio:</p>
      ${taxTable}
      <p>Con el impuesto regresivo, el hogar de ${usd(T.inc[3])}k sigue pagando más dólares (${usd(T.kinds[2].paid[3], 1)}k contra ${usd(T.kinds[2].paid[0], 1)}k) pero una <i>parte</i> menor de su ingreso: ${pc(T.kinds[2].rates[3])} contra ${pc(T.kinds[2].rates[0])}. Juzga por la tasa, no por el monto.</p>
      <ul>
        <li>El impuesto federal sobre la renta de Estados Unidos es progresivo: los tramos de ingreso más altos se gravan con tasas marginales más altas.</li>
        <li>Los impuestos a las ventas suelen ser regresivos: los hogares más pobres gastan una parte mayor de su ingreso, así que pagan una parte mayor de él en impuestos a las ventas.</li>
        <li>Un impuesto sobre la nómina con un tope de ingresos, como el impuesto del Seguro Social de Estados Unidos, es regresivo por encima del tope.</li>
      </ul>
      <p>Las <b>transferencias</b> son pagos del gobierno por los que no se entrega ningún bien ni servicio a cambio: seguro de desempleo, apoyo alimentario, Seguro Social. Los impuestos progresivos y las transferencias acercan la curva de Lorenz a la línea de igualdad y reducen el coeficiente de Gini, como en la página anterior. Los impuestos regresivos amplían la desigualdad.</p>`,
    cam: { target: [ST.taxes, 0, 0], az: -3, el: 3, dist: 27 }, lit: 'rates', look: {}, scene: 'taxes',
    fig: "La tasa sube, se mantiene o baja",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const ne = s => { const e = M.negE(M.clk(s, 'neg')); return { e, o: N.eq(0, e) }; };
const po = s => { const e = M.posE(M.clk(s, 'pos')); return { e, o: P.eq(e, 0) }; };
const eq = s => M.effQ(M.clk(s, 'eff'));
const pg = s => M.pigAt(M.pigT(M.clk(s, 'pigou')));
const sb = s => M.subAt(M.subS(M.clk(s, 'subsidy')));
const pt = s => M.ptAt(M.ptT(M.clk(s, 'pertax')));
const mo = s => { const x = M.monoTax(M.clk(s, 'mono')); return { x, e: M.monoAt(x.t, x.T) }; };
const rp = s => M.regP(M.clk(s, 'reg'));
const goodPlate = G => ({ text: `${G.name}: ${G.rival ? 'rival' : 'non-rival'} y ${G.excl ? 'excludable' : 'non-excludable'}. ${G.key === 'public' ? "Los mercados los proveen poco por los polizones; los gobiernos suelen proveerlos." : G.key === 'common' ? "Abiertos a todos pero que se agotan con el uso, por lo que se sobreutilizan." : G.key === 'club' ? "Se venden a los miembros; un usuario más no cuesta nada hasta que se satura." : "Los mercados los proveen de forma eficiente."}`, facts: () => [['examples', G.eg]] });
export const PLATES = {
  market: { text: "El mercado del químico: la demanda es el beneficio marginal de los compradores, privado y social; la oferta es el costo privado marginal de las empresas.", facts: () => [['demand', `P = ${N.d0} − Q`], ["oferta (MPC)", `P = ${N.s0} + Q`]] },
  meq: { text: "Donde la demanda corta la oferta: lo que produce el mercado cuando compradores y vendedores pesan solo sus propios costos y beneficios.", facts: () => [["Qm", `${NM.Q} mil barriles`], ['price', usd(NM.P)]] },
  msc: { text: "Costo social marginal: el costo de las empresas por un barril más el costo externo de su humo para el pueblo. La flecha azul es el costo externo por barril.", facts: s => [['MEC', usd(ne(s).e)], ['MSC', "MPC + MEC"]] },
  opt: { text: "El óptimo social, donde el beneficio social marginal es igual al costo social marginal.", facts: s => [['Q*', `${ne(s).o.Q.toFixed(1)} mil barriles`], ['price', usd(ne(s).o.P, 1)]] },
  dwl: { text: "Pérdida de peso muerto: los barriles de Q* a Qm, cada uno de los cuales le cuesta a la sociedad más de lo que vale. Sobreproducción.", facts: s => { const { e, o } = ne(s); return [["unidades de más", (NM.Q - o.Q).toFixed(1)], ['area', `${usd((NM.Q - o.Q) * e / 2)}k por semana`], ["con el MEC completo", `½ × ${NM.Q - NO.Q} × ${usd(N.mec)} = ${usd(M.NEG_DWL)}k`]]; } },
  effmkt: { text: "Un mercado sin externalidad: la demanda es el beneficio social marginal y la oferta el costo social marginal, así que el equilibrio es la cantidad eficiente.", facts: () => [['Q*', `${NM.Q}`], ['P*', usd(NM.P)], ["mayor excedente total", `${usd(M.TS)}k`]] },
  surplus: { text: "Excedente total de las unidades producidas: lo que valen para los compradores menos lo que cuestan a los vendedores.", facts: s => [['quantity', eq(s).toFixed(1)], ["excedente total", `${usd(M.surplusAt(eq(s)))}k`]] },
  effdwl: { text: "Pérdida de peso muerto: el excedente que se pierde con una cantidad distinta de la eficiente, por producir muy poco o demasiado.", facts: s => [['quantity', eq(s).toFixed(1)], ["pérdida de peso muerto", `${usd(M.effDWL(eq(s)))}k`]] },
  qline: { text: "La cantidad producida, y el beneficio marginal y el costo marginal de la última unidad: MSB sobre la demanda, MSC sobre la oferta.", facts: s => { const q = eq(s); return [['MSB', usd(N.D(q), 1)], ['MSC', usd(N.S(q), 1)], ['', N.D(q) > N.S(q) + 0.5 ? "MSB > MSC: produce más" : N.S(q) > N.D(q) + 0.5 ? "MSC > MSB: produce menos" : "MSB = MSC"]]; } },
  posmkt: { text: "El mercado de vacunas contra la gripe: la demanda es el beneficio privado marginal de los compradores; la oferta es el costo marginal, privado y social.", facts: () => [["demanda (MPB)", `P = ${P.d0} − Q`], ['supply', `P = ${P.s0} + Q`], ['market', `${PM.Q} mil a ${usd(PM.P)}`]] },
  msb: { text: "Beneficio social marginal: el beneficio propio del comprador más la protección que la vacuna da a otros. La flecha azul es el beneficio externo por vacuna.", facts: s => [['MEB', usd(po(s).e)], ['MSB', "MPB + MEB"]] },
  posopt: { text: "El óptimo social, donde el beneficio social marginal es igual al costo social marginal.", facts: s => [['Q*', `${po(s).o.Q.toFixed(1)} mil vacunas`]] },
  posdwl: { text: "Pérdida de peso muerto: vacunas de Qm a Q* que valen más para la sociedad de lo que cuestan, y no se compran. Subproducción.", facts: s => { const { e, o } = po(s); return [["unidades de menos", (o.Q - PM.Q).toFixed(1)], ['area', `${usd((o.Q - PM.Q) * e / 2)}k`]]; } },
  pigmkt: { text: "El mercado del químico: la demanda, la oferta antes del impuesto (MPC) y el costo social marginal.", facts: () => [['MEC', usd(N.mec)], ['Q*', `${NO.Q}`]] },
  taxS: { text: "Oferta con un impuesto por unidad a los vendedores: su costo marginal más el impuesto. Con un impuesto igual al costo externo, queda sobre el MSC.", facts: s => [['tax', usd(pg(s).t)], ["impuesto pigouviano completo", usd(N.mec)]] },
  pigeq: { text: "El equilibrio con el impuesto. Los compradores pagan Pb; los vendedores se quedan con Ps = Pb − impuesto.", facts: s => { const a = pg(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 1)], ["Ps", usd(a.Ps, 1)]]; } },
  pigrev: { text: "Recaudación fiscal: el impuesto por barril por los barriles vendidos.", facts: s => [['revenue', `${usd(pg(s).rev)}k`]] },
  pigdwl: { text: "La pérdida de peso muerto que queda: barriles que aún se producen más allá de Q*. Desaparece cuando el impuesto iguala el costo externo.", facts: s => [["pérdida de peso muerto", `${usd(pg(s).dwl, 1)}k`]] },
  submkt: { text: "El mercado de vacunas contra la gripe: la demanda antes del subsidio (MPB), el beneficio social marginal y la oferta.", facts: () => [['MEB', usd(P.meb)], ['Q*', `${PO.Q}`]] },
  subD: { text: "Demanda con un subsidio por unidad a los compradores: su propio beneficio más el subsidio. Con un subsidio igual al beneficio externo, queda sobre el MSB.", facts: s => [['subsidy', usd(sb(s).s)], ["subsidio pigouviano completo", usd(P.meb)]] },
  subeq: { text: "El equilibrio con el subsidio. Los vendedores reciben Ps; los compradores pagan Pb = Ps − subsidio.", facts: s => { const a = sb(s); return [['Q', a.Q.toFixed(1)], ["Ps", usd(a.Ps, 1)], ["Pb", usd(a.Pb, 1)]]; } },
  subcost: { text: "El costo del subsidio para el gobierno: el subsidio por vacuna por las vacunas compradas.", facts: s => [['cost', `${usd(sb(s).cost)}k`]] },
  subdwl: { text: "La pérdida de peso muerto que queda: vacunas entre la cantidad comprada y Q*.", facts: s => [["pérdida de peso muerto", `${usd(sb(s).dwl, 1)}k`]] },
  ...Object.fromEntries(M.GOODS.map(G => [G.key, goodPlate(G)])),
  values: { text: "Lo que vale el alumbrado público para cada vecino por su cuenta. Cada valor es menor que su costo.", facts: () => F.vals.map((v, i) => [F.who[i], usd(v)]) },
  together: { text: "La luz es no rival, así que su valor para la calle es la suma de los tres beneficios.", facts: () => [['sum', `${usd(M.FREE_SUM)}`], ['cost', usd(F.cost)]] },
  cost: { text: "El costo del alumbrado público. Por encima de cualquier beneficio individual, por debajo de su suma: vale la pena construirlo, pero nadie lo compra solo.", facts: () => [['cost', usd(F.cost)]] },
  catch: { text: "Captura por bote: la captura semanal de cada bote, que baja a medida que más botes comparten el lago.", facts: () => [["con n botes", `${C.a} − n toneladas`]] },
  marg: { text: "Lo que un bote más añade a la captura total del lago: su propia captura menos lo que les quita a todos los demás.", facts: () => [["con n botes", `${C.a} − 2n toneladas`], ["es igual al costo con", `${M.N_EFF} boats`]] },
  boatcost: { text: "Lo que cuesta operar un bote durante una semana, en toneladas de pescado.", facts: () => [['cost', `${C.cost} tonnes`]] },
  boats: { text: "Los botes que pescan en el lago. Cada uno entra mientras su propia captura supere su costo, así que llegan hasta que la captura por bote iguala el costo.", facts: s => { const n = M.comN(M.clk(s, 'commons')); return [['boats', `${Math.round(n)}`], ["captura por bote", `${M.avgCatch(n).toFixed(1)} t`], ["ganancia neta", `${M.rent(n).toFixed(1)} t`], ["acceso abierto / óptimo", `${M.N_OPEN} / ${M.N_EFF}`]]; } },
  ptmkt: { text: "Un mercado competitivo sin externalidad, antes del impuesto.", facts: () => [['Q', `${P0.Q} thousand`], ['P', usd(P0.P, 2)]] },
  ptS: { text: "Oferta con un impuesto por unidad a los vendedores: elevada por el impuesto en cada cantidad.", facts: s => [['tax', usd(pt(s).t, 2)]] },
  pteq: { text: "El mercado con el impuesto: los compradores pagan Pb, los vendedores se quedan con Ps y la cantidad baja.", facts: s => { const a = pt(s); return [['Q', a.Q.toFixed(1)], ["Pb", usd(a.Pb, 2)], ["Ps", usd(a.Ps, 2)]]; } },
  ptrev: { text: "Recaudación fiscal: el impuesto por la cantidad vendida, tomada del excedente del consumidor y del productor.", facts: s => [['revenue', `${usd(pt(s).rev, 1)}k`]] },
  ptdwl: { text: "Pérdida de peso muerto: intercambios que valen más para los compradores de lo que cuestan a los vendedores y que el impuesto detiene.", facts: s => [["pérdida de peso muerto", `${usd(pt(s).dwl, 1)}k`], ["cargan los compradores", pc(M.PT_BUY)]] },
  monomkt: { text: "La demanda y el ingreso marginal del monopolio. El MR cae al doble de velocidad que la demanda.", facts: () => [['demand', `P = ${MO.a} − Q`], ['MR', `${MO.a} − 2Q`]] },
  monocost: { text: "Costo marginal y costo total promedio antes de cualquier impuesto.", facts: () => [['MC', `${MO.c} + Q`], ["costo fijo", `${usd(MO.F)}k`]] },
  monotax: { text: "Costos con el impuesto. Un impuesto por unidad eleva el MC y el ATC; un impuesto de suma fija eleva solo el ATC, así que MR = MC donde estaba.", facts: s => { const { x } = mo(s); return [['now', x.half ? `suma fija ${usd(x.T)}k` : `per-unit ${usd(x.t)}`]]; } },
  monoprofit: { text: "La ganancia del monopolio: (P − ATC) × Q.", facts: s => [['profit', `${usd(mo(s).e.profit)}k`]] },
  monopt: { text: "La cantidad donde MR = MC, y el precio leído hacia arriba en la curva de demanda.", facts: s => { const { e } = mo(s); return [['Q', e.Q.toFixed(1)], ['P', usd(e.P, 1)], ['ATC', usd(e.atc, 1)]]; } },
  regmkt: { text: "La empresa de agua: un monopolio natural. Los costos fijos son tan grandes que el ATC baja a lo largo de todo el mercado.", facts: () => [["costo fijo", `${usd(R.F)}k`], ['MC', usd(R.mc)]] },
  regpts: { text: "Tres precios: sin regulación (MR = MC), rendimiento justo (P = ATC) y socialmente óptimo (P = MC).", facts: () => [['unregulated', `${usd(RM.P)}, ${RM.Q}`], ["rendimiento justo", `${usd(RF.P)}, ${RF.Q}`], ["P = MC", `${usd(RE.P)}, ${RE.Q}`]] },
  ceiling: { text: "Un precio máximo. Por debajo del precio de monopolio es el ingreso marginal de la empresa hasta la curva de demanda, así que la empresa atiende a todas las viviendas que lo pagarán.", facts: s => [['ceiling', usd(rp(s), 1)], ['homes', `${M.rQ(rp(s)).toFixed(1)} thousand`]] },
  regprofit: { text: "Ganancia (por encima del ATC) o pérdida (por debajo): (P − ATC) × Q. Con P = MC la pérdida es todo el costo fijo.", facts: s => [['profit', `${usd(M.regProfit(rp(s)))}k`]] },
  regdwl: { text: "Pérdida de peso muerto: viviendas que valoran el agua por encima de su costo marginal y no son atendidas.", facts: s => [["pérdida de peso muerto", `${usd(M.regDWL(rp(s)))}k`]] },
  equality: { text: "La línea de igualdad: cada proporción de hogares recibe la misma proporción del ingreso.", facts: () => [["Gini", '0']] },
  lorenz0: { text: "La curva de Lorenz del ingreso de mercado, antes de impuestos y transferencias.", facts: () => [["Gini", g(M.gini(M.LOR.k0)).toString()]] },
  lorenz: { text: "La curva de Lorenz ahora: la parte del ingreso que recibe la parte más pobre de los hogares. Los impuestos y las transferencias la acercan a la línea de igualdad.", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniA: { text: "Área A, entre la línea de igualdad y la curva de Lorenz. El coeficiente de Gini es A ÷ (A + B).", facts: s => [["Gini", M.gini(M.lorK(M.clk(s, 'lorenz'))).toFixed(2)]] },
  giniB: { text: "Área B, bajo la curva de Lorenz. A + B es el triángulo completo bajo la línea de igualdad.", facts: () => [["A + B", "la mitad del cuadrado"]] },
  output: { text: "Lo que produce una hora más de cada trabajadora: su producto marginal.", facts: () => W.mp.map((m, i) => [W.who[i], `${m} units`]) },
  wage: { text: "Cada salario: el valor del producto marginal, el precio de la producción por el producto marginal.", facts: () => W.mp.map((m, i) => [W.who[i], `${usd(M.WAGES[i])} la hora`]) },
  rates: { text: "La tasa impositiva promedio con cada ingreso: impuesto pagado ÷ ingreso. Creciente: progresivo; plana: proporcional; decreciente: regresivo.", facts: s => { const x = M.taxAt(M.clk(s, 'taxes')); return [['now', T.kinds[x.k].name], ...T.inc.map((y, i) => [`${usd(y)}k`, `${(100 * x.rates[i]).toFixed(0)}%`])]; } },
};
