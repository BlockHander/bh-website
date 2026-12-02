// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "Capítulo 5", title: "Dicionários, conjuntos e arquivos", sub: "consultando coisas pela chave",
    body: `
      <p class="lede">Um <b>dicionário</b> (<code>dict</code>) guarda <b>pares chave–valor</b>: dê a ele uma chave e ele devolve o valor. Enquanto uma lista é indexada pela posição, um dicionário é indexado por qualquer coisa que possa ser uma chave, como uma palavra.</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>Contar palavras é o uso clássico. <code>counts.get(w, 0)</code> consulta <code>w</code>, dando 0 se ele ainda não está lá, e <code>counts[w] = … + 1</code> guarda a nova contagem sob essa chave. A figura faz o dicionário crescer passada a passada:</p>
      ${tbl(['w', "counts depois"], countRows)}
      <p>O segundo <code>"the"</code> encontra a sua chave já presente, então a contagem sobe para 2 em vez de criar um novo par. As chaves de um dicionário são únicas.</p>
      <p>Um dicionário encontra uma chave em mais ou menos o mesmo tempo, não importa quantos pares ele guarde, enquanto a busca em uma lista fica mais lenta conforme a lista cresce. A próxima página mostra como.</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "Contando palavras",
  },
  {
    kicker: '5.1', title: "Hashing", sub: "como um dicionário encontra uma chave",
    body: `
      <p class="lede">Um dicionário guarda seus pares em uma <b>tabela hash</b>, uma fileira de compartimentos. Para guardar ou encontrar uma chave, o Python calcula o <b>hash</b> da chave, um número, e o usa para escolher um compartimento, de modo que pode ir direto até ele em vez de procurar.</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>A figura usa uma tabela de ${M.SLOTS} compartimentos e a regra mais simples: compartimento = hash % ${M.SLOTS}. Para um int pequeno, o hash é o próprio int (<code>hash(12)</code> é ${h12}, <code>hash(-3)</code> é ${hm3}), então 12 vai para o compartimento ${mods[0]}. Mas 20 % ${M.SLOTS} também é ${mods[1]}: uma <b>colisão</b>. A figura move o 20 para o próximo compartimento livre, ${M.PLACED[1].slot}, e depois o 5 encontra o seu compartimento ${mods[2]} ocupado e segue para o ${M.PLACED[2].slot}.</p>
      <p>Consultar <code>colors[${M.LOOK}]</code> refaz o mesmo caminho: calcula o hash, vai ao compartimento ${M.PLACED[2].home}, encontra ali uma chave diferente, avança e encontra ${M.LOOK}. Com poucas colisões, isso leva um ou dois passos, qualquer que seja o tamanho da tabela.</p>
      <p>Este é um quadro simplificado. A tabela real do Python salta para uma sequência embaralhada de compartimentos em vez de ir ao próximo, e cresce (recalculando o hash de todas as chaves) quando está com dois terços ocupados, de modo que as colisões continuam raras. As strings também têm hashes, calculados a partir de seus caracteres.</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "Chaves encontrando seus compartimentos",
  },
  {
    kicker: '5.2', title: "Usando um dicionário", sub: "consultar, acrescentar, alterar, remover",
    body: `
      <p class="lede"><code>d[key]</code> obtém um valor; <code>d[key] = value</code> acrescenta um par, ou substitui o valor se a chave já existe; <code>del d[key]</code> remove um.</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "ages depois"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> muda o valor de Bo; não acrescenta um segundo <code>"Bo"</code>. Pedir com colchetes uma chave que não existe levanta um <code>KeyError</code>, como faz a última linha.</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> dá o valor padrão em vez de um erro, e um simples <code>get(key)</code> dá None. <code>setdefault</code> acrescenta o par só se a chave estiver faltando. <code>key in d</code> testa uma chave, não um valor.</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "Pares acrescentados, alterados, removidos",
  },
  {
    kicker: '5.3', title: "Percorrendo um dicionário", sub: "chaves, valores e itens",
    body: `
      <p class="lede">Um laço <code>for</code> sobre um dicionário dá as suas chaves. <code>d.values()</code> dá os valores, e <code>d.items()</code> dá cada par como uma tupla, que o laço pode desempacotar.</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>O laço desempacota cada par em <code>item</code> e <code>n</code>, e reúne os itens que não têm mais nenhum em estoque. <code>sum(stock.values())</code> soma os valores: ${outLines(T.items)[0].split(' ').at(-1)}.</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>Desde o Python 3.7, um dicionário mantém suas chaves na ordem em que foram acrescentadas, então “b” vem antes de “a”. <code>sorted(d)</code> dá as chaves ordenadas. Não acrescente nem remova chaves enquanto percorre um dicionário: o Python levanta um <code>RuntimeError</code>. Percorra <code>list(d)</code> em vez disso.</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "Cada par, desempacotado",
  },
  {
    kicker: '5.4', title: "Conjuntos", sub: "itens únicos, sem ordem",
    body: `
      <p class="lede">Um <b>conjunto</b> (set) guarda itens sem repetições e sem ordem: um dicionário de chaves sem valores. Testar <code>x in s</code> é rápido, por hashing, como nas chaves de um dicionário.</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "os itens que estão nos dois (interseção)"], ["<code>a | b</code>", "os itens que estão em um ou no outro (união)"], ["<code>a - b</code>", "os itens que estão em a mas não em b (diferença)"], ["<code>a &lt;= b</code>", "True se todo item de a está em b (subconjunto)"]])}
      <p><code>set([3, 1, 3, 2])</code> descarta o 3 repetido. A figura desenha cada conjunto como uma fileira de itens sem números de índice, já que um conjunto não tem posições: <code>a[0]</code> é um <code>TypeError</code>.</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>Um conjunto é o jeito rápido de encontrar os itens distintos: “banana” tem ${so[0].split(' ')[0]} letras diferentes. Um conjunto vazio é <code>set()</code>, porque <code>{}</code> é um dicionário vazio.</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "Nos dois, em um deles, só em um",
  },
  {
    kicker: '5.5', title: "O que pode ser uma chave", sub: "valores hashable",
    body: `
      <p class="lede">Uma chave deve ser <b>hashable</b> (com hash estável): o seu hash nunca pode mudar, ou o dicionário procuraria no compartimento errado. Valores que não podem mudar, como ints, strings e tuplas deles, são hashable. Listas, dicionários e conjuntos não são.</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>Uma tupla de coordenadas é uma boa chave para um quadrado de uma grade. Uma lista no lugar dela levanta um <code>TypeError</code>: a lista poderia mudar depois de guardada, e o seu hash junto.</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>Valores iguais têm hashes iguais, então uma chave pode ser consultada com qualquer valor igual a ela, não só com o mesmo objeto. Os valores não têm essa regra: os valores de um dicionário podem ser qualquer coisa, inclusive listas.</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "Tuplas como chaves",
  },
  {
    kicker: '5.6', title: "Dados aninhados", sub: "listas de dicionários",
    body: `
      <p class="lede">Dados reais se aninham: uma lista de registros, cada um um dicionário de campos. Indexe passo a passo, de fora para dentro.</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> e <code>people[0]</code> se referem ao mesmo dicionário, o primeiro registro, e <code>people[0]["name"]</code> é o seu nome. O laço pega cada registro em sequência e soma o seu campo <code>"born"</code>, e <code>//</code> dá a média inteira, ${recAvg}.</p>
      <p>A figura desenha a lista, que se refere a ${val(T.records, 'people').split('{').length - 1} dicionários, cada um dos quais se refere aos seus valores: o mesmo quadro de quadros e setas de sempre, um nível mais fundo. O JSON, o formato em que vem a maior parte dos dados da web, corresponde direto a listas e dicionários como estes (o módulo <code>json</code> do Python o lê e o escreve).</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "Uma lista de registros",
  },
  {
    kicker: '5.7', title: "Lendo e escrevendo arquivos", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> abre um arquivo de texto, e um laço <code>for</code> sobre o arquivo dá as suas linhas uma de cada vez, cada uma terminando em uma quebra de linha. O <code>with</code> fecha o arquivo quando o seu bloco termina, mesmo depois de um erro.</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>O arquivo <code>scores.txt</code> contém ${M.FILE.length} linhas, cada uma com um nome e uma nota. De cada linha se tira a quebra de linha, ela é dividida na vírgula e desempacotada; <code>int</code> transforma o texto da nota em um número. O total vai ${totals.join(', ')}.</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>O modo <code>"w"</code> abre um arquivo para escrita, substituindo o que havia nele (<code>"a"</code> acrescenta no fim). <code>write</code> não acrescenta uma quebra de linha, então escreva <code>\\n</code> você mesmo. <code>read()</code> dá o arquivo inteiro como uma única string.</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>Abrir um arquivo que não existe levanta um <code>FileNotFoundError</code> (o Capítulo 6 mostra como capturá-lo). Um nome relativo como <code>"scores.txt"</code> é procurado na pasta de onde o programa é executado.</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "Um arquivo, linha a linha",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `Uma tabela hash de ${M.SLOTS} compartimentos. Uma chave vai para o compartimento hash(key) % ${M.SLOTS}; se ele contém outra chave, ela segue adiante (aqui, para o próximo compartimento). Encontrar uma chave refaz o mesmo caminho.`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (o compartimento ${P.home} estava ocupado)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "A chave sendo guardada ou consultada. O seu hash, um número calculado a partir do seu valor, escolhe onde olhar primeiro.", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["cai em", `slot ${ha(s).P.slot}`]] },
  file: { text: `O arquivo que o programa lê, ${M.FILE.length} linhas de texto. Um laço for sobre um arquivo aberto pega uma linha por passada.`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
