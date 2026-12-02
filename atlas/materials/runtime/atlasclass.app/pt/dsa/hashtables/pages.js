// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tabelas hash", sub: "achar uma chave sem procurar por ela",
    body: `
      <p class="lede">Uma <b>tabela hash</b> guarda chaves (e, em um mapa, um valor com cada uma) em um vetor de <b>m baldes</b>. Uma <b>função hash</b> h transforma uma chave em um índice de balde, então achar uma chave significa calcular h(chave) e olhar em um só lugar: tempo <b>O(1) esperado</b> para inserir, buscar e excluir.</p>
      <p>A figura insere ${list(M.CH_KEYS)} em ${M.CH_M} baldes com h(k) = k mod ${M.CH_M}. Chaves diferentes podem cair no mesmo balde, uma <b>colisão</b>: ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]} e ${M.CH_TABLE[1][2]} deixam todas resto 1. Aqui cada balde mantém uma <b>cadeia</b>, uma lista encadeada de suas chaves: ${chains}.</p>
      <p>O dict e o set do Python e o HashMap e o HashSet do Java são tabelas hash. Este capítulo trata das funções hash (3.1), das duas formas de tratar colisões, o encadeamento (3.2) e o endereçamento aberto (3.3–3.4), do redimensionamento (3.5), do que a carga decide (3.6) e de por que as colisões vêm mais cedo do que se imagina (3.7).</p>`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "Chaves mapeadas por hash em baldes encadeados",
  },
  {
    kicker: '3.1', title: "Funções de hash", sub: "qualquer chave para um índice de balde",
    body: `
      <p class="lede">Uma <b>função hash</b> leva cada chave a um índice em 0 … m − 1. Ela deve ser <b>determinística</b> (a mesma chave sempre dá o mesmo índice), rápida e <b>espalhar as chaves de modo uniforme</b> pelos baldes.</p>
      <p>Para inteiros, o <b>método da divisão</b> h(k) = k mod m funciona bem quando m é um primo não próximo de uma potência de 2. Com m uma potência de 2, k mod m guarda só os bits mais baixos de k, e chaves que diferem apenas nos bits altos colidem todas.</p>
      <p>Uma string é primeiro transformada em número. Um <b>hash polinomial</b> trata seus caracteres como dígitos na base 31, calculados pela regra de Horner:</p>
      ${pre(M.HASH)}
      <p>Para ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, e ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. O String.hashCode do Java usa a mesma base 31 (em aritmética de 32 bits que dá a volta).</p>
      <p>Somar os códigos daria a todo anagrama o mesmo hash: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} somam todos ${M.ANAGRAMS[0].sum}, balde ${sumMod}. O polinômio pesa cada posição de forma diferente; ele manda ${C('"cab"')} para o balde ${M.ANAGRAMS[0].bucket} e ${C('"abc"')} e ${C('"bca"')} para ${M.ANAGRAMS[1].bucket}. Esses dois ainda colidem: com mais chaves possíveis do que baldes, algumas colisões são inevitáveis.</p>
      <p>As funções hash <b>criptográficas</b> (SHA-256) acrescentam mais uma exigência: que seja inviável encontrar colisões de propósito. As tabelas hash não precisam disso e usam funções mais rápidas.</p>`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "Calculando o hash de uma string, um caractere por vez",
  },
  {
    kicker: '3.2', title: "Encadeamento separado", sub: "cada balde, uma lista",
    body: `
      <p class="lede">No <b>encadeamento separado</b>, o balde i guarda uma lista de toda chave com h(chave) = i. Inserir adiciona a essa lista; buscar e excluir a percorrem.</p>
      ${pre(M.SEARCH)}
      <p>Buscar ${M.CH_PROBES[0].k} leva ao balde ${M.CH_PROBES[0].bucket} e compara ${M.CH_PROBES[0].probes} chaves. Buscar ${M.CH_PROBES[1].k}, que está ausente, também cai no balde ${M.CH_PROBES[1].bucket} e precisa percorrer a cadeia inteira, ${M.CH_PROBES[1].probes} chaves, para ter certeza.</p>
      <p>O <b>fator de carga</b> é <b>α = n/m</b>, chaves por balde: aqui ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. Se a função hash espalha as chaves de forma uniforme e independente, a cadeia média tem comprimento α, então uma busca malsucedida custa Θ(1 + α) e uma bem-sucedida cerca de 1 + α/2 comparações. Mantenha α limitado por uma constante, e toda operação é <b>O(1) esperado</b>.</p>
      <p>O pior caso continua Θ(n): se toda chave cai em um só balde, a tabela é uma lista encadeada. O encadeamento tolera α acima de 1; só fica mais lento na mesma proporção.</p>`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "Percorrendo uma cadeia: um acerto, depois uma falha",
  },
  {
    kicker: '3.3', title: "Endereçamento aberto", sub: "sondagem linear e agrupamento",
    body: `
      <p class="lede">No <b>endereçamento aberto</b>, toda chave mora no próprio vetor, uma por posição. Numa colisão, a chave <b>sonda</b> outras posições em uma sequência fixa até achar uma vazia. A busca segue a mesma sequência e para na chave, ou em uma posição vazia.</p>
      ${pre(M.PROBE)}
      <p>A <b>sondagem linear</b> tenta h(k), h(k) + 1, h(k) + 2, … (mod m). Inserindo ${list(M.LP_KEYS)} com h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → posição ${p.at}${p.probes > 1 ? ` (${p.probes} sondagens)` : ''}`).join(', ')}.</p>
      <p>As chaves formaram uma sequência ininterrupta: 42, 12 e 32 caíram todas na posição 2 e se espalharam para 3 e 4; depois 15 e 25 caíram em 5 e a sequência cresceu até a posição ${M.LP_CLUSTER[1]}. Qualquer nova chave que caia de ${M.LP_CLUSTER[0]} a ${M.LP_CLUSTER[1]} agora sonda até a posição ${M.LP_CLUSTER[1] + 1}: até ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} sondagens. Sequências ocupadas como essa, os <b>agrupamentos primários</b>, têm mais chance de ser atingidas quanto maiores ficam, então crescem e se fundem, e sequências longas significam sondagens longas.</p>
      <p>A <b>sondagem quadrática</b> (h + 1², h + 2², …) e o <b>hash duplo</b> (h₁(k) + i·h₂(k)) dão saltos, o que desfaz os agrupamentos. Mesmo assim a sondagem linear continua popular: posições consecutivas são amigáveis ao cache e, com α baixo, é muito rápida. O endereçamento aberto exige α &lt; 1: a tabela não pode guardar mais chaves que posições.</p>`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "A sondagem linear forma um agrupamento",
  },
  {
    kicker: '3.4', title: "Excluindo com tombstones", sub: "uma posição vazia encerra a busca",
    body: `
      <p class="lede">Excluir de uma tabela com endereçamento aberto não pode simplesmente esvaziar a posição, porque uma posição vazia é o que diz a uma busca para parar.</p>
      <p>Na tabela de 3.3, ${M.DEL_FIND} foi colocado na posição ${M.WITH_TOMB.at} após sondar ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Exclua ${M.DEL_KEY} (posição ${M.LP.T.indexOf(M.DEL_KEY)}) esvaziando sua posição, e uma busca por ${M.DEL_FIND} verifica a posição ${M.WITHOUT.seen[0]}, encontra a posição ${M.LP.T.indexOf(M.DEL_KEY)} vazia e informa, erradamente, que ${M.DEL_FIND} está ausente.</p>
      <p>Em vez disso, a posição recebe um <b>tombstone</b>, um marcador que significa “excluído”. As buscas o tratam como ocupado e continuam sondando (achando ${M.DEL_FIND} após ${M.WITH_TOMB.probes} sondagens); as inserções podem reutilizá-lo.</p>
      <p>Os tombstones se acumulam e alongam as buscas, então as tabelas os contam na carga e os eliminam todos quando se reconstroem (3.5). A sondagem linear também permite excluir sem tombstones, movendo as chaves seguintes do agrupamento de volta para a lacuna; e o encadeamento evita o problema, já que excluir de uma cadeia é uma exclusão comum de lista.</p>`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "Um tombstone mantém intacto o caminho de sondagem",
  },
  {
    kicker: '3.5', title: "Redimensionamento", sub: "manter α limitado aumentando m",
    body: `
      <p class="lede">O custo esperado O(1) só vale enquanto α fica abaixo de uma constante. Conforme se adicionam chaves, a tabela é <b>redimensionada</b>: aloca cerca do dobro de baldes e <b>refaz o hash</b> de toda chave, já que h(k) depende de m.</p>
      <p>A figura insere ${list(M.RS_KEYS)} em ${M.RS_M} baldes, redimensionando antes que α passasse de ${M.RS_MAX}. A quarta chave faria α = 4/${M.RS_M} = 1, então a tabela primeiro dobra para ${M.RS.m}, e as chaves antigas se movem: ${M.RS_KEYS.slice(0, 3).map(k => `${k} do balde ${k % M.RS_M} para ${k % M.RS.m}`).join(', ')}.</p>
      <p>Um redimensionamento custa Θ(n), mas o dobro o torna raro, e o mesmo argumento dos vetores dinâmicos (1.7) dá <b>O(1) amortizado</b> por inserção. O HashMap do Java dobra ao passar de α = 0.75; o dict do CPython é redimensionado quando está com dois terços de ocupação. As tabelas também podem encolher quando muitas chaves são excluídas.</p>
      <p>Como as chaves se movem, uma tabela hash não tem uma ordem com significado: percorrê-la visita as chaves na ordem em que seus baldes calhem de estar. (O dict do Python mantém a ordem de inserção com um vetor separado.)</p>`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "Dobrando e refazendo o hash",
  },
  {
    kicker: '3.6', title: "Quão cheia é cheia demais", sub: "sondagens esperadas contra α",
    body: `
      <p class="lede">O custo esperado de uma operação depende do fator de carga α, não de n. Supondo uma função hash uniforme, o número esperado de sondagens é:</p>
      <table class="data"><tr><th></th><th>busca bem-sucedida</th><th>busca malsucedida, inserção</th></tr>
        <tr><td>encadeamento</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>sondagem linear</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(As fórmulas da sondagem linear são de Knuth, de 1963.) Em algumas cargas:</p>
      ${costTable}
      <p>O encadeamento se degrada de forma suave e linear. A sondagem linear é excelente com carga baixa e desmorona quando α se aproxima de 1: em α = ${M.COST_A[2]}, uma falha leva em média ${f2(M.COST[2].f(M.COST_A[2]))} sondagens. É por isso que as tabelas com endereçamento aberto são redimensionadas com um α menor que as encadeadas.</p>`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "Sondagens contra o fator de carga",
  },
  {
    kicker: '3.7', title: "As colisões vêm cedo", sub: "o problema do aniversário",
    body: `
      <p class="lede">Quantas chaves até duas colidirem? Com n chaves mapeadas uniformemente em m baldes, a chance de que todas caiam em baldes diferentes é</p>
      <p class="eq">P(sem colisão) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>Com m = ${M.BDAY_M} (os aniversários em um ano), uma colisão se torna mais provável que não em n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. Em n = 50 é ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. A primeira colisão vem, em média, após cerca de √(πm/2) chaves: ${M.meanFirst(M.BDAY_M).toFixed(1)} para m = ${M.BDAY_M}.</p>
      <p>Portanto, colisões não são sinal de uma função hash ruim; com √m chaves elas são esperadas. Uma tabela deve tratá-las, por encadeamento ou sondagem, desde o início.</p>
      <p>As tabelas hash são o padrão para <b>conjuntos</b> (x está presente?) e <b>mapas</b> (o valor guardado sob a chave x): contar a frequência de palavras, guardar resultados em cache, remover duplicatas, consultar registros por ID. O que elas não fazem de forma barata é qualquer coisa sobre <b>ordem</b>: a menor chave, a chave seguinte a x, todas as chaves em um intervalo. Esse é o trabalho das árvores de busca do Capítulo 4.</p>`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "O problema do aniversário",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} baldes. Uma chave vai para o balde k mod ${M.CH_M}; as chaves que colidem compartilham a cadeia do balde.`, facts: nowFacts('cover') },
  shChars: { text: "Os caracteres da string, cada um trocado pelo seu código.", facts: nowFacts('string') },
  shH: { text: "O hash em andamento: multiplique por 31, some o próximo código. No fim, mod m escolhe o balde.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} baldes, um número primo deles.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "Baldes encadeados. Uma busca calcula o balde e percorre apenas aquela cadeia.", facts: nowFacts('chain') },
  chQ: { text: "A chave sendo procurada.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `encontrado após ${q.probes} sondagens` : `ausente após ${q.probes} sondagens`]) },
  lpTable: { text: `Sondagem linear em ${M.LP_M} posições: uma chave que encontra sua posição ocupada tenta a seguinte.`, facts: nowFacts('probe') },
  tbTable: { text: "A posição da chave excluída guarda um tombstone, então as buscas cujo caminho passa por ela continuam.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: posição de origem ${M.DEL_FIND % M.LP_M}, guardada em ${M.WITH_TOMB.at}.`, facts: () => [["com um tombstone", `encontrada, ${M.WITH_TOMB.probes} sondagens`], ["com a posição esvaziada", `ausente por engano após ${M.WITHOUT.seen.length} sondagens`]] },
  rsOld: { text: `A tabela com m = ${M.RS_M}. Mais uma chave levaria α além de ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ["α máximo", M.RS_MAX]] },
  rsNew: { text: `A tabela com m = ${M.RS.m}: cada chave com o hash refeito usando o novo m.`, facts: nowFacts('resize') },
  cbBoard: { text: "Sondagens esperadas por busca, em função de α. Azul: encadeamento. Vermelho: sondagem linear. Grossa: malsucedida; fina: bem-sucedida.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "O fator de carga: chaves por posição.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `A chance de que n chaves em ${M.BDAY_M} baldes incluam pelo menos uma colisão. Ela passa de um meio em n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "O número de chaves mapeadas até agora.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
