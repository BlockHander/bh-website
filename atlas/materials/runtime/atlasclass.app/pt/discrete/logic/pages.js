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
    kicker: "Capítulo 1", title: "Lógica", sub: "proposições que são verdadeiras ou falsas, e como se combinam",
    body: `
      <p class="lede">Toda demonstração, todo <code>if</code> de um programa, toda consulta a um banco de dados se apoia na mesma pequena máquina: proposições que são verdadeiras ou falsas, ligadas por <i>e</i>, <i>ou</i> e <i>não</i>.</p>
      <p>Na figura, <i>p</i> e <i>q</i> são duas proposições. Cada uma pode ser verdadeira (T) ou falsa (F), então há 2 × 2 = ${M.ROWS2.length} casos. A lâmpada de cima mostra <i>p</i> ∧ <i>q</i> (“<i>p</i> e <i>q</i>”), acesa somente quando as duas são verdadeiras. A lâmpada de baixo mostra <i>p</i> ∨ <i>q</i> (“<i>p</i> ou <i>q</i>”), acesa quando pelo menos uma é.</p>
      <p>Essa é a mesma aritmética que os circuitos de um computador fazem: dois interruptores em série se comportam como o <i>e</i>, dois em paralelo como o <i>ou</i>. George Boole a escreveu como álgebra em 1854, e Claude Shannon mostrou, em sua dissertação de mestrado de 1937, que os circuitos de relés a obedecem.</p>
      <p>Este capítulo constrói a linguagem da matemática discreta: proposições e conectivos (1.1), a condicional (1.2), proposições equivalentes (1.3), predicados e quantificadores (1.4) e as regras que tornam um argumento válido (1.5). O Capítulo 2 as usa para escrever demonstrações.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "E e ou",
  },
  {
    kicker: '1.1', title: "Proposições e conectivos", sub: "não, e, ou, ou exclusivo",
    body: `
      <p class="lede">Uma <b>proposição</b> é uma sentença declarativa que é verdadeira ou falsa, mas não ambas.</p>
      ${tbl(['sentence', "é uma proposição?"], M.STATEMENTS)}
      <p>Os <b>conectivos</b> constroem proposições compostas a partir de proposições mais simples. Cada um é definido por sua <b>tabela-verdade</b>, com uma linha para cada combinação de valores lógicos:</p>
      <ul>
        <li><b>negação</b> ¬<i>p</i>, “não <i>p</i>”: verdadeira exatamente quando <i>p</i> é falsa;</li>
        <li><b>conjunção</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> e <i>q</i>”: verdadeira somente quando as duas são verdadeiras;</li>
        <li><b>disjunção</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> ou <i>q</i>”: verdadeira quando pelo menos uma é verdadeira (o “ou” <i>inclusivo</i>);</li>
        <li><b>disjunção exclusiva</b> <i>p</i> ⊕ <i>q</i>: verdadeira quando exatamente uma é verdadeira.</li>
      </ul>
      ${truth(M.COLS)}
      <p>No dia a dia, o “ou” costuma ser exclusivo (“sopa ou salada”). Na matemática e no código (<code>||</code>), o “ou” é inclusivo, a menos que se diga o contrário.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "Uma tabela-verdade, linha por linha",
  },
  {
    kicker: '1.2', title: "A condicional", sub: "se p, então q",
    body: `
      <p class="lede">A <b>condicional</b> <i>p</i> → <i>q</i> (“se <i>p</i>, então <i>q</i>”) é uma promessa. Ela só é quebrada quando <i>p</i> é verdadeira e <i>q</i> é falsa.</p>
      <p>Tome “Se chover, então o chão fica molhado.” Chuva e chão seco quebram a promessa. Se não chover, a promessa nunca foi testada, então a condicional conta como verdadeira, aconteça o que acontecer com o chão: ela é <b>vacuamente verdadeira</b>. <i>p</i> é a <b>hipótese</b>, <i>q</i> a <b>conclusão</b>.</p>
      ${truth(M.COND)}
      <p>Três parentes vêm de trocar e negar:</p>
      <ul>
        <li><b>recíproca</b> <i>q</i> → <i>p</i>: “se o chão está molhado, choveu”;</li>
        <li><b>inversa</b> ¬<i>p</i> → ¬<i>q</i>: “se não chover, o chão não fica molhado”;</li>
        <li><b>contrapositiva</b> ¬<i>q</i> → ¬<i>p</i>: “se o chão não está molhado, não choveu.”</li>
      </ul>
      <p>A tabela mostra que a contrapositiva tem a mesma coluna que a condicional, então as duas sempre concordam. A recíproca não: um irrigador pode molhar o chão. (A recíproca e a inversa concordam entre si, pois cada uma é a contrapositiva da outra.)</p>
      <p>A <b>bicondicional</b> <i>p</i> ↔ <i>q</i>, “<i>p</i> se e somente se <i>q</i>”, é (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>): verdadeira exatamente quando <i>p</i> e <i>q</i> têm o mesmo valor lógico.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "Condicional e contrapositiva",
  },
  {
    kicker: '1.3', title: "Equivalência lógica", sub: "palavras diferentes, mesma tabela-verdade",
    body: `
      <p class="lede">Duas proposições compostas são <b>logicamente equivalentes</b>, o que se escreve ≡, quando têm o mesmo valor lógico em todas as linhas da tabela-verdade.</p>
      <p>As <b>leis de De Morgan</b> dizem como a negação atravessa o <i>e</i> e o <i>ou</i>: ela troca um pelo outro.</p>
      ${truth(M.DEM)}
      <p>Assim, ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>, e ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>. “Não (com fome e cansado)” significa “sem fome, ou não cansado.” No código, <code>!(a &amp;&amp; b)</code> é <code>!a || !b</code>.</p>
      <p>Uma proposição composta que é verdadeira em todas as linhas é uma <b>tautologia</b>; falsa em todas as linhas, uma <b>contradição</b>; caso contrário, uma <b>contingência</b>:</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>Uma tabela-verdade com <i>n</i> variáveis tem 2<sup><i>n</i></sup> linhas, porque cada variável dobra os casos:</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>Esse dobrar é o motivo de as tabelas deixarem de ser práticas rapidamente, e de usarmos equivalências para reescrever proposições passo a passo (como a álgebra reescreve expressões). Mais duas: a <b>lei distributiva</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>), e a condicional escrita como um <i>ou</i>, <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "Leis de De Morgan",
  },
  {
    kicker: '1.4', title: "Predicados e quantificadores", sub: "para todo, existe",
    body: `
      <p class="lede">“<i>x</i> é primo” não é uma proposição: sua veracidade depende de <i>x</i>. É um <b>predicado</b> <i>Q</i>(<i>x</i>), que vira uma proposição quando <i>x</i> é escolhido em um <b>domínio</b>.</p>
      <p>Os quantificadores transformam um predicado em uma proposição sobre o domínio inteiro:</p>
      <ul>
        <li>o <b>quantificador universal</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “para todo <i>x</i>, <i>P</i>(<i>x</i>)”: verdadeiro quando todo elemento satisfaz <i>P</i>;</li>
        <li>o <b>quantificador existencial</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “existe um <i>x</i> tal que <i>P</i>(<i>x</i>)”: verdadeiro quando pelo menos um satisfaz.</li>
      </ul>
      <p>Na figura, o domínio é {${M.DOMAIN.join(', ')}}. Todo elemento satisfaz <i>x</i>² ≥ <i>x</i>, então ∀<i>x</i> <i>P</i>(<i>x</i>) é verdadeira. Os primos do domínio são ${M.PRIMES_IN.join(', ')}, então ∃<i>x</i> <i>Q</i>(<i>x</i>) é verdadeira, com <b>testemunha</b> ${M.witness(M.PREDS[1][1])}. Mas ∀<i>x</i> <i>Q</i>(<i>x</i>) é falsa: ${M.counter(M.PREDS[1][1])} não é primo, um <b>contraexemplo</b>.</p>
      <p>Um contraexemplo refuta uma afirmação universal. Uma testemunha prova uma existencial. Para provar uma afirmação universal em um domínio infinito, é preciso um argumento, não exemplos: isso é o Capítulo 2.</p>
      <p><b>Negar um quantificador</b> o troca pelo outro e leva a negação para dentro (as leis de De Morgan para quantificadores):</p>
      ${tbl(['statement', "sua negação"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“Nem todo aluno passou” significa “algum aluno não passou.” A <b>ordem importa</b> com dois quantificadores: nos inteiros, ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>) é verdadeira (todo número tem um maior), mas ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>) é falsa (nenhum número é maior que todos eles).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "Testando um predicado em um domínio",
  },
  {
    kicker: '1.5', title: "Regras de inferência", sub: "argumentos válidos e uma falácia famosa",
    body: `
      <p class="lede">Um <b>argumento</b> é uma lista de premissas e uma conclusão. Ele é <b>válido</b> quando a conclusão tem de ser verdadeira sempre que todas as premissas o são, isto é, quando nenhuma linha da tabela-verdade torna todas as premissas verdadeiras e a conclusão falsa.</p>
      <p>Os padrões válidos são chamados de <b>regras de inferência</b>. A figura verifica cada uma delas com sua tabela-verdade:</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>não</b>"]))}
      <p><b>Modus ponens</b>: “Se chove, o chão fica molhado. Está chovendo. Logo, o chão está molhado.” <b>Modus tollens</b>: “O chão não está molhado, logo não choveu.” <b>Silogismo disjuntivo</b>: “Vale <i>p</i> ou <i>q</i>, e não vale <i>p</i>, logo vale <i>q</i>.” Encadear condicionais também é válido (<b>silogismo hipotético</b>): de <i>p</i> → <i>q</i> e <i>q</i> → <i>r</i>, conclui-se <i>p</i> → <i>r</i>; as 8 linhas de sua tabela concordam.</p>
      <p>A <b>afirmação do consequente</b> é a falácia clássica: “Se chove, o chão fica molhado. O chão está molhado. Logo, choveu.” A linha <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])} (um irrigador, sem chuva) torna as duas premissas verdadeiras e a conclusão falsa. Sua gêmea, a <b>negação do antecedente</b> (de <i>p</i> → <i>q</i> e ¬<i>p</i>, concluir ¬<i>q</i>), falha na mesma linha.</p>
      <p>A validade diz respeito à forma, não ao conteúdo. Um argumento válido com uma premissa falsa pode chegar a uma conclusão falsa; um argumento que é válido <i>e</i> tem premissas verdadeiras é <b>correto</b>.</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "Verificando um argumento",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "Duas proposições, p e q. Cada uma é verdadeira ou falsa, então juntas têm quatro casos.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "A conjunção (∧) só é verdadeira quando as duas entradas o são; a disjunção (∨), quando pelo menos uma é. Em circuitos: interruptores em série e em paralelo.", facts: () => [["∧ verdadeira em", "1 linha de 4"], ["∨ verdadeira em", "3 linhas de 4"]] },
  lamps: { text: "As proposições compostas p ∧ q e p ∨ q, acesas em vermelho quando verdadeiras.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "Uma tabela-verdade: uma linha para cada combinação de valores lógicos de p e q, uma coluna para cada proposição composta.", facts: () => [['rows', M.ROWS2.length], ["⊕ verdadeira quando", "exatamente uma é verdadeira"]] },
  tableRow: { text: "A linha em leitura: uma atribuição de valores lógicos a p e q.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "A condicional p → q só é falsa quando p é verdadeira e q é falsa. Sua contrapositiva ¬q → ¬p tem a mesma coluna; sua recíproca não.", facts: () => [["linha falsa", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ contrapositiva", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ recíproca", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "A linha em leitura.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "Leis de De Morgan: a negação troca o e pelo ou, e o ou pelo e. Colunas iguais significam proposições equivalentes.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "A linha em leitura.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `O domínio {${M.DOMAIN.join(', ')}}, testado com dois predicados. Em azul, o que satisfaz o predicado; em vermelho, o primeiro contraexemplo.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "Cada elemento testado na sua vez. Uma afirmação universal precisa de todos eles; uma única falha a refuta.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "Premissas acima da linha, a conclusão abaixo. Azul: a regra é válida. Vermelho: uma falácia.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "A verificação de validade: olhe cada linha em que todas as premissas são verdadeiras. Se a conclusão é verdadeira em todas elas, o argumento é válido.", facts: () => [["regras verificadas", M.RULES.length]] },
};
