// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every truth value comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const TV = M.TV;
// a truth table on p and q, its columns [heading, f]
const truth = cols => tbl(cols.map(c => c[0]), M.ROWS2.map(([p, q]) => cols.map(([, f]) => TV(f(p, q)))));
const cam = (k, { dx = 0, dy = 0, az = -3, el = 6, dist = 46 } = {}) => ({ target: [ST[k] + dx, 5 + dy, 0], az, el, dist });
const R = M.RULES;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Lógica", sub: "proposiciones verdaderas o falsas, y cómo se combinan",
    body: `
      <p class="lede">Toda demostración, todo <code>if</code> de un programa y toda consulta a una base de datos descansan en la misma máquina pequeña: proposiciones que son verdaderas o falsas, unidas con <i>y</i>, <i>o</i> y <i>no</i>.</p>
      <p>En la figura, <i>p</i> y <i>q</i> son dos proposiciones. Cada una puede ser verdadera (T) o falsa (F), así que hay 2 × 2 = ${M.ROWS2.length} casos. El foco de arriba muestra <i>p</i> ∧ <i>q</i> («<i>p</i> y <i>q</i>») y se enciende solo cuando ambas son verdaderas. El foco de abajo muestra <i>p</i> ∨ <i>q</i> («<i>p</i> o <i>q</i>») y se enciende cuando al menos una lo es.</p>
      <p>Es la misma aritmética que hacen los circuitos de una computadora: dos interruptores en serie se comportan como <i>y</i>, y dos en paralelo como <i>o</i>. George Boole la escribió como álgebra en 1854, y Claude Shannon demostró en su tesis de maestría de 1937 que los circuitos de relevadores la obedecen.</p>
      <p>Este capítulo construye el lenguaje de las matemáticas discretas: las proposiciones y los conectivos (1.1), el condicional (1.2), las proposiciones equivalentes (1.3), los predicados y cuantificadores (1.4) y las reglas que hacen válido un argumento (1.5). El capítulo 2 los usa para escribir demostraciones.</p>
    `,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "Y y O",
  },
  {
    kicker: '1.1', title: "Proposiciones y conectivos", sub: "no, y, o, o exclusivo",
    body: `
      <p class="lede">Una <b>proposición</b> es una oración declarativa que es verdadera o falsa, pero no ambas cosas.</p>
      ${tbl(['sentence', "¿una proposición?"], M.STATEMENTS)}
      <p>Los <b>conectivos</b> construyen proposiciones compuestas a partir de otras más simples. Cada uno se define por su <b>tabla de verdad</b>, con una fila para cada combinación de valores de verdad:</p>
      <ul>
        <li><b>negación</b> ¬<i>p</i>, «no <i>p</i>»: es verdadera exactamente cuando <i>p</i> es falsa;</li>
        <li><b>conjunción</b> <i>p</i> ∧ <i>q</i>, «<i>p</i> y <i>q</i>»: es verdadera solo cuando ambas son verdaderas;</li>
        <li><b>disyunción</b> <i>p</i> ∨ <i>q</i>, «<i>p</i> o <i>q</i>»: es verdadera cuando al menos una es verdadera (la <i>o</i> inclusiva);</li>
        <li><b>o exclusiva</b> <i>p</i> ⊕ <i>q</i>: es verdadera cuando exactamente una es verdadera.</li>
      </ul>
      ${truth(M.COLS)}
      <p>En el español cotidiano la «o» suele ser exclusiva («sopa o ensalada»). En las matemáticas y en el código (<code>||</code>), la «o» es inclusiva a menos que se diga otra cosa.</p>
    `,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "Una tabla de verdad, fila por fila",
  },
  {
    kicker: '1.2', title: "El condicional", sub: "si p, entonces q",
    body: `
      <p class="lede">El <b>condicional</b> <i>p</i> → <i>q</i> («si <i>p</i>, entonces <i>q</i>») es una promesa. Solo se rompe cuando <i>p</i> es verdadera y <i>q</i> es falsa.</p>
      <p>Toma «Si llueve, entonces el suelo está mojado». Que llueva y el suelo esté seco rompe la promesa. Si no llueve, la promesa nunca se puso a prueba, así que el condicional cuenta como verdadero sea lo que sea que pase con el suelo: es <b>verdadero por vacuidad</b>. <i>p</i> es la <b>hipótesis</b> y <i>q</i> la <b>conclusión</b>.</p>
      ${truth(M.COND)}
      <p>Tres parientes salen de intercambiar y negar:</p>
      <ul>
        <li>la <b>recíproca</b> <i>q</i> → <i>p</i>: «si el suelo está mojado, llovió»;</li>
        <li>la <b>inversa</b> ¬<i>p</i> → ¬<i>q</i>: «si no llueve, el suelo no está mojado»;</li>
        <li>la <b>contrapositiva</b> ¬<i>q</i> → ¬<i>p</i>: «si el suelo no está mojado, no llovió».</li>
      </ul>
      <p>La tabla muestra que la contrapositiva tiene la misma columna que el condicional, así que siempre coinciden. La recíproca no: un aspersor puede mojar el suelo. (La recíproca y la inversa coinciden entre sí, por ser cada una la contrapositiva de la otra.)</p>
      <p>El <b>bicondicional</b> <i>p</i> ↔ <i>q</i>, «<i>p</i> si y solo si <i>q</i>», es (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): es verdadero exactamente cuando <i>p</i> y <i>q</i> tienen el mismo valor de verdad.</p>
    `,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "Condicional y contrapositiva",
  },
  {
    kicker: '1.3', title: "Equivalencia lógica", sub: "palabras distintas, la misma tabla de verdad",
    body: `
      <p class="lede">Dos proposiciones compuestas son <b>lógicamente equivalentes</b>, y se escribe ≡, cuando tienen el mismo valor de verdad en cada fila de la tabla de verdad.</p>
      <p>Las <b>leyes de De Morgan</b> dicen cómo pasa la negación a través de <i>y</i> y <i>o</i>: cambia cada una por la otra.</p>
      ${truth(M.DEM)}
      <p>Así, ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, y ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. «No (hambriento y cansado)» significa «no hambriento, o no cansado». En código, <code>!(a &amp;&amp; b)</code> es <code>!a || !b</code>.</p>
      <p>Una proposición compuesta que es verdadera en todas las filas es una <b>tautología</b>; la que es falsa en todas las filas, una <b>contradicción</b>; y en otro caso, una <b>contingencia</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>Una tabla de verdad con <i>n</i> variables tiene 2<sup><i>n</i></sup> filas, porque cada variable duplica los casos:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>Esa duplicación es la razón por la que las tablas dejan de ser prácticas muy pronto, y por la que en su lugar se usan equivalencias para reescribir las proposiciones paso a paso (como el álgebra reescribe expresiones). Dos más: la <b>ley distributiva</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), y el condicional como una <i>o</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>
    `,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "Las leyes de De Morgan",
  },
  {
    kicker: '1.4', title: "Predicados y cuantificadores", sub: "para todo, existe",
    body: `
      <p class="lede">«<i>x</i> es primo» no es una proposición: su verdad depende de <i>x</i>. Es un <b>predicado</b> <i>Q</i>(<i>x</i>), que se vuelve proposición una vez que se elige <i>x</i> de un <b>dominio</b>.</p>
      <p>Los cuantificadores convierten un predicado en una proposición sobre todo el dominio:</p>
      <ul>
        <li>el <b>cuantificador universal</b> ∀<i>x</i> <i>P</i>(<i>x</i>), «para todo <i>x</i>, <i>P</i>(<i>x</i>)»: es verdadero cuando todos los elementos cumplen <i>P</i>;</li>
        <li>el <b>cuantificador existencial</b> ∃<i>x</i> <i>P</i>(<i>x</i>), «existe un <i>x</i> con <i>P</i>(<i>x</i>)»: es verdadero cuando al menos uno la cumple.</li>
      </ul>
      <p>En la figura el dominio es {${M.DOMAIN.join(', ')}}. Todos los elementos cumplen <i>x</i>² ≥ <i>x</i>, así que ∀<i>x</i> <i>P</i>(<i>x</i>) es verdadera. Los primos del dominio son ${M.PRIMES_IN.join(', ')}, así que ∃<i>x</i> <i>Q</i>(<i>x</i>) es verdadera, con <b>testigo</b> ${M.witness(M.PREDS[1][1])}. Pero ∀<i>x</i> <i>Q</i>(<i>x</i>) es falsa: ${M.counter(M.PREDS[1][1])} no es primo, un <b>contraejemplo</b>.</p>
      <p>Un contraejemplo refuta una afirmación universal. Un testigo demuestra una existencial. Para demostrar una afirmación universal sobre un dominio infinito se necesita un argumento, no ejemplos: eso es el capítulo 2.</p>
      <p><b>Negar un cuantificador</b> lo cambia por el otro y lleva la negación hacia adentro (las leyes de De Morgan para cuantificadores):</p>
      ${tbl(['statement', "su negación"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>«No todos los estudiantes aprobaron» significa «algún estudiante no aprobó». <b>El orden importa</b> con dos cuantificadores: sobre los enteros, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) es verdadera (todo número tiene uno mayor), pero ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) es falsa (ningún número es mayor que todos).</p>
    `,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "Evaluar un predicado en un dominio",
  },
  {
    kicker: '1.5', title: "Reglas de inferencia", sub: "argumentos válidos y una falacia famosa",
    body: `
      <p class="lede">Un <b>argumento</b> es una lista de premisas y una conclusión. Es <b>válido</b> cuando la conclusión debe ser verdadera siempre que todas las premisas lo sean, es decir, cuando ninguna fila de la tabla de verdad hace verdaderas todas las premisas y falsa la conclusión.</p>
      <p>Los patrones válidos se llaman <b>reglas de inferencia</b>. La figura comprueba cada una con su tabla de verdad:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>no</b>"]))}
      <p><b>Modus ponens</b>: «Si llueve, el suelo está mojado. Llueve. Por lo tanto, el suelo está mojado». <b>Modus tollens</b>: «El suelo no está mojado, así que no llovió». <b>Silogismo disyuntivo</b>: «Se cumple <i>p</i> o <i>q</i>, y no <i>p</i>, así que <i>q</i>». Encadenar condicionales también es válido (<b>silogismo hipotético</b>): de <i>p</i> → <i>q</i> y <i>q</i> → <i>r</i>, se concluye <i>p</i> → <i>r</i>; las 8 filas de su tabla coinciden.</p>
      <p><b>Afirmar el consecuente</b> es la falacia clásica: «Si llueve, el suelo está mojado. El suelo está mojado. Por lo tanto, llovió». La fila <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (un aspersor, sin lluvia) hace verdaderas ambas premisas y falsa la conclusión. Su gemela, <b>negar el antecedente</b> (de <i>p</i> → <i>q</i> y ¬<i>p</i>, concluir ¬<i>q</i>), falla en la misma fila.</p>
      <p>La validez tiene que ver con la forma, no con el contenido. Un argumento válido con una premisa falsa puede llegar a una conclusión falsa; un argumento que es válido <i>y</i> tiene premisas verdaderas es <b>sólido</b>.</p>
    `,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "Comprobar un argumento",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "Dos proposiciones, p y q. Cada una es verdadera o falsa, así que juntas tienen cuatro casos.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "La conjunción (∧) es verdadera solo cuando ambas entradas lo son; la disyunción (∨), cuando al menos una lo es. En los circuitos: interruptores en serie y en paralelo.", facts: () => [["∧ verdadera en", "1 fila de 4"], ["∨ verdadera en", "3 filas de 4"]] },
  lamps: { text: "Las proposiciones compuestas p ∧ q y p ∨ q, encendidas en rojo cuando son verdaderas.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "Una tabla de verdad: una fila para cada combinación de valores de verdad de p y q, una columna para cada proposición compuesta.", facts: () => [['rows', M.ROWS2.length], ["⊕ verdadera cuando", "exactamente una es verdadera"]] },
  tableRow: { text: "La fila que se lee: una asignación de valores de verdad a p y q.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "El condicional p → q es falso solo cuando p es verdadera y q es falsa. Su contrapositiva ¬q → ¬p tiene la misma columna; su recíproca no.", facts: () => [["fila falsa", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ contrapositiva", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ recíproca", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "La fila que se lee.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "Las leyes de De Morgan: la negación cambia la conjunción en disyunción y la disyunción en conjunción. Las columnas que coinciden indican proposiciones equivalentes.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "La fila que se lee.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `El dominio {${M.DOMAIN.join(', ')}}, evaluado con dos predicados. El azul cumple el predicado; el rojo es el primer contraejemplo.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "Cada elemento se evalúa por turno. Una afirmación universal los necesita a todos; un solo fallo la refuta.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "Las premisas arriba de la línea y la conclusión abajo. Azul: la regla es válida. Rojo: una falacia.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "La comprobación de validez: mira cada fila en la que todas las premisas son verdaderas. Si la conclusión es verdadera en todas ellas, el argumento es válido.", facts: () => [["reglas comprobadas", M.RULES.length]] },
};
