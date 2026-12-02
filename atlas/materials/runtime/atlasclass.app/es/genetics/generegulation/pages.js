// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every rule and number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const yes = b => b ? '+' : '−';

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Regulación génica", sub: "cómo se encienden y se apagan los genes",
    body: `
      <p class="lede">Todas las células de tu cuerpo tienen los mismos genes. Una célula del hígado y una neurona difieren porque usan genes distintos, y una bacteria sobrevive encendiendo genes cuando los necesita y apagándolos cuando no.</p>
      <p>La mayor parte de la regulación actúa sobre la transcripción: las proteínas unidas cerca de un gen deciden si la ARN polimerasa empieza ahí. Este capítulo comienza con el sistema donde eso se descubrió por primera vez, el operón <i>lac</i> de <i>E. coli</i>, y luego pasa a la atenuación, a los potenciadores eucariontes y a las marcas epigenéticas que una célula transmite a sus descendientes.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: -10, el: 8, dist: 26 }, lit: 'repressor', look: {}, scene: 'lac',
    fig: "El operón lac",
  },
  {
    kicker: '5.1', title: "El operón lac", sub: "control negativo por un represor",
    body: `
      <p class="lede"><i>E. coli</i> fabrica las enzimas para usar lactosa solo cuando hay lactosa. François Jacob y Jacques Monod explicaron cómo en 1961.</p>
      <p>Tres genes, <i>lacZ</i> (β-galactosidasa, que divide la lactosa), <i>lacY</i> (permeasa, que la introduce) y <i>lacA</i> (transacetilasa), están uno al lado de otro y se transcriben juntos, desde un promotor, en un solo ARNm. Los genes bajo un mismo control así forman un <b>operón</b>.</p>
      <p>Junto a ellos, <i>lacI</i> fabrica el <b>represor Lac</b> todo el tiempo. El represor se une al <b>operador</b>, una secuencia que se traslapa con el promotor, y bloquea la ARN polimerasa. El operón está apagado.</p>
      <p>Cuando entra lactosa, un poco se convierte en <b>alolactosa</b>, el <b>inductor</b>. Este se une al represor y cambia su forma para que suelte el operador. La ARN polimerasa transcribe <i>lacZYA</i>. Cuando se agota la lactosa, el represor se une de nuevo.</p>
      <table class="data">
        <tr><th>gen o sitio</th><th>qué es</th></tr>
        ${M.GENES.map(g => `<tr><td>${g.length > 1 ? `<i>${g}</i>` : g}</td><td>${M.PRODUCTS[g] ?? (g === 'P' ? 'promoter' : 'operator')}</td></tr>`).join('')}
      </table>
      <p>Este es un control <b>negativo</b>: el regulador apaga la transcripción, y el inductor apaga al regulador. En el laboratorio se usa a menudo IPTG, que induce el operón sin degradarse.</p>`,
    cam: { target: [ST.lac - 0.6, 0.4, 0], az: 0, el: 3, dist: 25 }, lit: 'lactose', look: {}, scene: 'lac',
    fig: "La lactosa separa al represor",
  },
  {
    kicker: '5.2', title: "Mutantes y diploides parciales", sub: "cis y trans",
    body: `
      <p class="lede">Jacob y Monod descubrieron las partes poniendo una segunda copia de la región <i>lac</i> en una célula, en un plásmido F′, con lo que formaron un diploide parcial, y preguntando qué mutación es dominante.</p>
      <p>Un producto que se difunde, como una proteína, puede actuar sobre cualquiera de las copias: actúa en <b>trans</b>. Un sitio del ADN actúa solo sobre los genes de su propia molécula: en <b>cis</b>.</p>
      <table class="data">
        <tr><th>genotipo</th><th>β-gal, sin inductor</th><th>con inductor</th></tr>
        ${M.MERO.map(g => { const k = M.parse(g); return `<tr><td>${M.pretty(g)}</td><td>${yes(M.betaGal(k, false))}</td><td>${yes(M.betaGal(k, true))}</td></tr>`; }).join('')}
      </table>
      <p><b><i>I</i><sup>−</sup></b> no fabrica represor, así que el operón está siempre encendido, es <b>constitutivo</b>. Con <i>I</i><sup>+</sup> en la otra copia vuelve a ser inducible: el represor bueno se difunde hasta allí. <i>I</i><sup>−</sup> es recesivo, y <i>lacI</i> actúa en trans.</p>
      <p><b><i>O</i><sup>c</sup></b> no puede unir el represor, así que su propio operón está siempre encendido. En la figura, el cromosoma lleva <i>O</i><sup>c</sup> con una <i>Z</i> dañada y el F′ un operón normal: sin inductor no se fabrica nada de β-galactosidasa. <i>O</i><sup>c</sup> libera solo los genes que tiene al lado. El operador actúa en cis, como debe hacerlo un sitio del ADN.</p>
      <p><b><i>I</i><sup>s</sup></b> fabrica un represor que no puede unir el inductor, así que nunca se suelta: el operón nunca se induce, aun con <i>I</i><sup>+</sup> presente. Una mutación dominante, de acción en trans, que apaga un gen para siempre es la señal de un represor.</p>`,
    cam: { target: [ST.mero - 0.6, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'chromo', look: {}, scene: 'mero',
    fig: "Oᶜ actúa solo sobre su propia copia",
  },
  {
    kicker: '5.3', title: "Represión catabólica", sub: "control positivo por CAP",
    body: `
      <p class="lede">Si hay glucosa y lactosa, <i>E. coli</i> usa primero la glucosa. El promotor <i>lac</i> es débil y necesita un activador para funcionar bien.</p>
      <p>El activador es <b>CAP</b> (proteína activadora del catabolito, también llamada CRP). Se une al ADN justo río arriba del promotor <i>lac</i> solo cuando lleva <b>AMP cíclico</b>, y ayuda a la ARN polimerasa a unirse. El transporte de glucosa mantiene bajo el cAMP; cuando la glucosa se agota, el cAMP sube.</p>
      <table class="data">
        <tr><th>glucosa</th><th>lactosa</th><th>cAMP</th><th>lacZYA</th></tr>
        ${M.CONDS.map(c => `<tr><td>${yes(c.glucose)}</td><td>${yes(c.lactose)}</td><td>${c.cAMP}</td><td>${c.say}</td></tr>`).join('')}
      </table>
      <p>Dos interruptores, dos señales. El represor responde “¿hay lactosa?” y CAP responde “¿hay algo mejor?”. El operón está del todo encendido solo con lactosa y sin glucosa. Este es un control <b>positivo</b>: el regulador, cuando está activo, enciende la transcripción.</p>
      <p>Al crecer en una mezcla, las células muestran dos fases de crecimiento, con una pausa entre ellas mientras cambian: la <b>diauxia</b> de Monod (1941), la observación que dio inicio a todo el estudio.</p>`,
    cam: { target: [ST.cap, 0, 0], az: 0, el: 3, dist: 23 }, lit: 'capBars', look: {}, scene: 'cap',
    fig: "Glucosa y lactosa, juntas",
  },
  {
    kicker: '5.4', title: "Atenuación", sub: "el operón trp lee su propio líder",
    body: `
      <p class="lede">El operón <i>trp</i> fabrica las enzimas del triptófano, y debe estar apagado cuando hay triptófano en abundancia. Un represor hace parte de esto: se une al operador solo cuando lleva triptófano. Charles Yanofsky descubrió un segundo control que funciona a través de la traducción.</p>
      <p>Antes del primer gen, <i>trpE</i>, el ARNm tiene un <b>líder</b> de ${M.TRP.leader} nucleótidos con cuatro regiones que pueden aparearse: 1 con 2, 2 con 3 o 3 con 4. La horquilla 3:4, seguida de U, es un <b>terminador</b>. La región 1 codifica un péptido líder de ${M.TRP.peptide.length} aminoácidos con dos triptófanos seguidos, en las posiciones ${M.TRP_W.join(' and ')}.</p>
      <p>En las bacterias, un ribosoma empieza a traducir el líder mientras todavía se está fabricando, justo detrás de la polimerasa:</p>
      <table class="data">
        <tr><th>triptófano</th><th>ribosoma</th><th>horquilla</th><th>resultado</th></tr>
        <tr><td>abundante</td><td>lee la región 1 de corrido, cubre la 2</td><td>3:4</td><td>la transcripción se detiene</td></tr>
        <tr><td>escaso</td><td>se detiene en los codones Trp de la región 1</td><td>2:3</td><td>sin terminador: se fabrica <i>trpEDCBA</i></td></tr>
      </table>
      <p>El ribosoma es el sensor: espera en los codones Trp solo si el ARNt<sup>Trp</sup> cargado es escaso. La represión y la atenuación juntas hacen variar la producción del operón cientos de veces. La atenuación requiere transcripción y traducción acopladas, así que es un recurso bacteriano.</p>`,
    cam: { target: [ST.trp, 0.3, 0], az: 0, el: 3, dist: 23 }, lit: 'leader', look: {}, scene: 'trp',
    fig: "Qué horquilla se forma",
  },
  {
    kicker: '5.5', title: "Regulación eucarionte", sub: "potenciadores y combinaciones",
    body: `
      <p class="lede">Los genes eucariontes están en su mayoría apagados a menos que se activen, y sus interruptores pueden estar muy lejos.</p>
      <p>Los <b>potenciadores</b> son sitios del ADN que unen activadores y aumentan la transcripción, desde río arriba, río abajo o dentro de un intrón, en cualquier orientación, a veces muy lejos: el potenciador de las extremidades del gen <i>Sonic hedgehog</i> está a un millón de pares de bases de él. El ADN intermedio forma un lazo, de modo que el activador sobre el potenciador toca el complejo <b>Mediador</b> y la ARN polimerasa II en el promotor.</p>
      <p>Los activadores tienen un dominio de unión al ADN y un dominio de activación, que pueden intercambiarse entre proteínas y seguir funcionando. Muchos reclutan enzimas que abren la cromatina. Los represores se unen a los <b>silenciadores</b>. Los <b>aisladores</b> evitan que un potenciador alcance el gen equivocado.</p>
      <p>El control es <b>combinatorio</b>: un gen está encendido en las células que tienen la combinación correcta de unos pocos factores, así que unos pocos miles de factores de transcripción pueden especificar cientos de tipos de células.</p>
      <p>Después de la transcripción, el control continúa: qué exones se empalman (4.3), cuánto dura un ARNm, si se traduce. Los ARN pequeños hacen gran parte de esto. Un <b>microARN</b> de unos 22 nucleótidos de largo guía a un complejo proteico (RISC) hacia los ARNm con los que coincide en parte y los reprime. Andrew Fire y Craig Mello mostraron en 1998 que el ARN de doble cadena silencia un gen que coincide con él (interferencia por ARN), y Victor Ambros y Gary Ruvkun encontraron el primer microARN, <i>lin-4</i>, en gusanos en 1993.</p>`,
    cam: { target: [ST.enh, 0.4, 0], az: 0, el: 3, dist: 26.5 }, lit: 'activator', look: {}, scene: 'enh',
    fig: "Un potenciador se curva hacia el promotor",
  },
  {
    kicker: '5.6', title: "Epigenética", sub: "marcas que una célula transmite",
    body: `
      <p class="lede">Algunos estados de un gen, encendido o apagado, se copian cuando una célula se divide aunque la secuencia del ADN no cambie. Estas marcas heredables son <b>epigenéticas</b>.</p>
      <p><b>Metilación del ADN:</b> grupos metilo en citosinas de pares CG, que por lo general silencian. Tras la replicación, una enzima lee los grupos metilo de la cadena vieja y metila la cadena nueva para igualarla, de modo que el patrón se hereda. <b>Marcas de histonas:</b> la acetilación afloja la cromatina y va con la actividad; algunas metilaciones la compactan.</p>
      <p><b>Inactivación del X.</b> Una hembra de mamífero tiene dos cromosomas X, un macho tiene uno. En 1961, Mary Lyon propuso que al principio del embrión cada célula apaga un X al azar, y todos sus descendientes mantienen apagado el mismo. El X silenciado se condensa como un <b>corpúsculo de Barr</b>: una célula con <i>n</i> cromosomas X tiene <i>n</i> − 1. Un ARN largo no codificante, <i>Xist</i>, recubre el X del que procede y lo silencia.</p>
      <p>La figura es una gata heterocigota para un gen del pelaje ligado al X, <i>X</i><sup>O</sup> (naranja) y <i>X</i><sup>o</sup> (negro). Cada mancha es el clon de una célula embrionaria; en la figura, ${Math.round(M.ORANGE_SHARE * 100)}% del pelaje resultó naranja. (Las calicó reales también tienen manchas blancas por otro gen.) Casi todas las calicó son hembras; los raros machos son XXY.</p>
      <p><b>Impronta genómica:</b> unos pocos genes se expresan solo desde la copia de uno de los progenitores, determinada por metilación en el óvulo o el espermatozoide. En ratones y humanos, <i>Igf2</i> se expresa desde el cromosoma del padre y <i>H19</i> desde el de la madre. Perder la copia paterna de una región del cromosoma 15 causa el síndrome de Prader–Willi; perder la copia materna causa el síndrome de Angelman.</p>`,
    cam: { target: [ST.xi, 0, 0], az: 0, el: 3, dist: 24 }, lit: 'coat', look: {}, scene: 'xi',
    fig: "Inactivación aleatoria del X",
  },
];

export const PLATES = {
  lacDNA: { text: "La región lac: lacI con su propio promotor, luego el promotor del operón, el operador y los tres genes.", facts: () => M.GENES.filter(g => M.PRODUCTS[g]).map(g => [g, M.PRODUCTS[g]]) },
  repressor: { text: "El represor Lac, un tetrámero. Sobre el operador bloquea la transcripción; con el inductor unido, lo suelta.", facts: s => [["sobre el operador", M.lacState(s.c).off > 0.5 ? 'no' : 'yes']] },
  lactose: { text: "La alolactosa, producida a partir de lactosa, se une al represor y cambia su forma.", facts: s => [['lactose', M.lacState(s.c).lactose > 0.5 ? 'present' : 'absent']] },
  rnapLac: { text: "La ARN polimerasa transcribe lacZ, lacY y lacA en un solo ARNm.", facts: s => [['transcribing', M.lacState(s.c).tx ? 'yes' : 'no']] },
  chromo: { text: "La región lac del cromosoma: I⁺ Oᶜ Z⁻. Su operador no puede unir el represor, así que su lacZ dañado se transcribe todo el tiempo.", facts: () => [['genotype', "I⁺ Oᶜ Z⁻"], ['makes', "proteína inactiva, siempre"]] },
  fprime: { text: "La región lac del plásmido F′: normal, así que está reprimida hasta que se añade inductor.", facts: s => [['genotype', "I⁺ O⁺ Z⁺"], ['inducer', M.induced(s.c) ? 'present' : 'absent']] },
  meroRep: { text: "Los represores de cualquiera de los dos genes lacI se difunden por la célula y pueden unirse a cualquier O⁺, pero no a Oᶜ.", facts: () => [['acts', "en trans"]] },
  enzyme: { text: "Lo que fabrican los dos genes lacZ: proteína inactiva gris de Z⁻, β-galactosidasa roja de Z⁺.", facts: s => [['β-galactosidase', M.betaGal(M.parse(M.FIG_MERO), M.induced(s.c)) ? 'made' : 'none']] },
  capBars: { text: "Transcripción de lacZYA en las cuatro condiciones: alta solo con lactosa y sin glucosa.", facts: () => M.CONDS.map(c => [`glucosa ${yes(c.glucose)}, lactosa ${yes(c.lactose)}`, c.say.split(':')[0]]) },
  signals: { text: "Glucosa (blanco), lactosa (gris) y CAP–cAMP (azul), que se une cerca del promotor solo cuando se acaba la glucosa.", facts: () => [["hay glucosa", "cAMP bajo"], ["no hay glucosa", "cAMP alto"]] },
  leader: { text: "El líder de trp: región 1 (tinta, con los dos codones Trp), 2 (azul), 3 (rojo) y 4 (gris). 3:4 es el terminador; 2:3 lo evita.", facts: s => { const S = M.trpState(s.c); return [['tryptophan', S.mode === 'high' ? 'plenty' : 'scarce'], ['hairpin', S.h34 > 0.5 ? '3:4' : S.h23 > 0.5 ? '2:3' : 'forming']]; } },
  trpRibo: { text: "El ribosoma traduce el péptido líder justo detrás de la polimerasa. El lugar donde se detiene decide qué horquilla se forma.", facts: () => [["péptido líder", M.TRP.peptide], ["Trp en", M.TRP_W.join(', ')]] },
  trpPol: { text: "La ARN polimerasa fabrica el líder. Una horquilla 3:4 hace que se suelte.", facts: s => [['outcome', M.trpState(s.c).end]] },
  enhDNA: { text: "ADN con un potenciador muy río arriba del promotor. El ADN intermedio forma un lazo.", facts: () => [["del potenciador al promotor", "puede ser ~10⁶ pb"]] },
  activator: { text: "Un activador sobre el potenciador. A través del lazo alcanza el Mediador y la polimerasa.", facts: s => [['bound', M.enhState(s.c).bind > 0.5 ? 'yes' : 'no']] },
  machinery: { text: "La ARN polimerasa II, los factores generales de transcripción y el Mediador en el promotor.", facts: s => [['transcribing', M.enhState(s.c).tx ? 'yes' : 'no']] },
  coat: { text: "El pelaje: naranja donde el X activo de las células lleva el alelo naranja, negro donde lleva el negro.", facts: () => [['cells', `${M.PATCH.cells.length}`], ['orange', `${Math.round(M.ORANGE_SHARE * 100)}%`], ["células fundadoras", `${M.XI.founders}`]] },
  nucleus: { text: "Un núcleo del pelaje: un X activo, el otro condensado como corpúsculo de Barr.", facts: () => [["Corpúsculos de Barr, XX", `${M.BARR(2)}`], ['XXX', `${M.BARR(3)}`], ['XY', `${M.BARR(1)}`]] },
};
