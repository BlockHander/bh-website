// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Funções de hash", sub: "uma impressão digital para qualquer dado",
    body: `
      <p class="lede">Uma <b>função hash criptográfica</b> recebe uma entrada de qualquer tamanho e devolve uma saída curta de tamanho fixo, o seu <b>resumo</b> (digest). Toda blockchain é construída sobre uma.</p>
      <p>O Bitcoin usa o <b>SHA-256</b>, publicado em 2001 pelo Instituto Nacional de Padrões e Tecnologia dos EUA (NIST) e padronizado na FIPS 180-2 em 2002. Seu resumo tem sempre ${M.DIGEST_BITS} bits, escritos como ${M.HEX_DIGITS} dígitos hexadecimais (cada dígito tem 4 bits).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>As duas entradas diferem apenas em uma letra maiúscula, e os resumos não têm nada visível em comum. Uma palavra de cinco bytes e uma nota de pagamento de ${M.bytesOf(M.INPUTS[2])} bytes resultam, ambas, em ${M.DIGEST_BITS} bits.</p>
      <p>Este capítulo trata do que torna uma função hash útil: o que ela precisa tornar difícil (1.1), quão difícil (1.2), como o SHA-256 funciona por dentro (1.3) e as três estruturas que toda blockchain constrói a partir dela: os <b>ponteiros de hash</b> (1.4), as <b>árvores de Merkle</b> (1.5) e os <b>compromissos</b> (1.6).</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "Uma mensagem entra no SHA-256, um resumo sai",
  },
  {
    kicker: '1.1', title: "O que um hash precisa garantir", sub: "determinístico, rápido e difícil de executar ao contrário",
    body: `
      <p class="lede">Uma função hash é <b>determinística</b> (a mesma entrada sempre dá o mesmo resumo) e <b>rápida</b> de calcular. Uma função criptográfica acrescenta três coisas que precisam ser difíceis.</p>
      ${tbl(['property', "difícil de encontrar…"], [
        ["<b>resistência à pré-imagem</b>", "qualquer entrada com um dado resumo <i>h</i>"],
        ["<b>resistência à segunda pré-imagem</b>", "uma entrada diferente com o mesmo resumo de uma entrada dada"],
        ["<b>resistência a colisões</b>", "quaisquer duas entradas diferentes com o mesmo resumo"]])}
      <p>As colisões precisam existir: há infinitas entradas e apenas 2<sup>${M.DIGEST_BITS}</sup> resumos. A garantia é que ninguém consegue <i>encontrar</i> uma.</p>
      <p>Um bom hash também mostra o <b>efeito avalanche</b>: mude um bit da entrada e cada bit da saída se inverte com probabilidade de um meio. Na figura, “${esc(M.AV[0])}” e “${esc(M.AV[1])}” diferem em um caractere, e <b>${M.AV_FLIP} dos ${M.DIGEST_BITS} bits</b> de seus resumos são diferentes, perto dos ${M.DIGEST_BITS / 2} que se esperam.</p>
      <p>Por isso um resumo funciona como impressão digital: ele não revela qual parte da entrada mudou, apenas que algo mudou.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "Um caractere alterado, metade dos bits invertidos",
  },
  {
    kicker: '1.2', title: "Quão difícil é difícil?", sub: "força bruta e o limite do aniversário",
    body: `
      <p class="lede">Para um hash ideal de <i>n</i> bits, o melhor ataque é tentar entradas ao acaso.</p>
      <p>Acertar um resumo dado (uma pré-imagem) leva cerca de 2<sup><i>n</i></sup> tentativas: 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup> para o SHA-256. Achar <i>quaisquer</i> duas entradas que colidam leva só cerca de 2<sup><i>n</i>/2</sup>, porque cada novo resumo pode coincidir com qualquer um dos anteriores. Esse é o <b>limite do aniversário</b>:</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>Com <i>N</i> = 365 aniversários, ${M.HALF_DAYS} pessoas dão uma chance maior que a metade de duas fazerem aniversário no mesmo dia. A figura usa um hash de brinquedo, os primeiros ${M.TOY_BITS} bits do SHA-256 (<i>N</i> = ${n0(M.TOY_N)}). A chance passa de um meio em <i>k</i> = ${M.HALF_TOY}, cerca de 1.18√<i>N</i>. Calculando o hash de “tx 0”, “tx 1”, … a primeira colisão real apareceu na tentativa ${FC.tries}: “tx ${FC.a}” e “tx ${FC.b}” começam ambos com <code>${FC.h}</code>.</p>
      <p>Para o SHA-256, √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> tentativas, muito além de qualquer computador. Hashes mais fracos já caíram: a primeira colisão do SHA-1 foi publicada em 2017, e o SHA-1 deixou de ser confiável para assinaturas.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "A chance de colisão conforme as saídas se acumulam",
  },
  {
    kicker: '1.3', title: "Por dentro do SHA-256", sub: "preenchimento, blocos e um valor de encadeamento",
    body: `
      <p class="lede">O SHA-256 lê a entrada em <b>blocos de ${M.BLOCK_BITS} bits</b>. Primeiro a mensagem recebe <b>preenchimento</b>: um único bit 1, depois zeros, depois o comprimento da mensagem como um número de 64 bits, de modo que o total seja um número inteiro de blocos.</p>
      <p>A mensagem da figura tem ${M.LONG_BYTES} bytes. Com o preenchimento (${M.PAD_BYTES} bytes), ela ocupa ${M.LONG_BLOCKS} blocos de 64 bytes.</p>
      <p>Um <b>valor de encadeamento</b> de oito palavras de 32 bits começa em constantes fixas <i>H</i><sub>0</sub>. A <b>função de compressão</b> mistura um bloco nele ao longo de ${M.ROUNDS} rodadas de adições, rotações e lógica bit a bit, e passa o resultado adiante. O último valor de encadeamento é o resumo.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>Esse projeto (Merkle–Damgård) faz com que o hash de um arquivo enorme precise de memória para apenas um bloco e um valor de encadeamento por vez. O Bitcoin aplica o hash duas vezes, SHA-256 do SHA-256, nos cabeçalhos de bloco e nos IDs de transação.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "Blocos dobrados em um valor de encadeamento",
  },
  {
    kicker: '1.4', title: "Ponteiros de hash", sub: "uma cadeia que revela qualquer edição",
    body: `
      <p class="lede">Um <b>ponteiro de hash</b> é uma referência a um dado junto com o hash desse dado. Seguindo-o, você pode conferir que o dado não mudou desde que o ponteiro foi criado.</p>
      <p>Ligue registros com ponteiros de hash e você obtém uma <b>cadeia de hashes</b>: cada registro guarda o hash do registro anterior, e o seu próprio hash cobre também esse valor guardado. A figura encadeia ${M.RECORDS.length} registros.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  prev ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} hash ${M.CHAIN[i].slice(0, 8)}`))}
      <p>Agora alguém edita o registro ${M.TAMPER.k + 1} para “${esc(M.TAMPER.to)}”. O hash dele muda, e então o ponteiro guardado no registro ${M.brokenLink + 1} deixa de conferir. Para esconder a edição, o falsificador precisa reescrever também todos os registros seguintes, até o mais recente.</p>
      <p>Assim, quem lembra apenas do <b>último hash</b> consegue detectar uma mudança em qualquer ponto do histórico. Stuart Haber e W. Scott Stornetta usaram isso para datar documentos em 1991; uma blockchain é uma cadeia de hashes de blocos.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "Uma edição quebra o ponteiro seguinte",
  },
  {
    kicker: '1.5', title: "Árvores de Merkle", sub: "um hash para muitas transações, e provas curtas",
    body: `
      <p class="lede">Uma <b>árvore de Merkle</b> (Ralph Merkle, 1979) resume muitos itens em um só hash. Calcule o hash de cada item para obter as folhas, depois o hash das folhas em pares, depois o hash desses hashes em pares, até chegar a uma única <b>raiz de Merkle</b>.</p>
      <p>A árvore da figura contém ${M.TXS.length} transações em ${M.DEPTH} níveis; sua raiz começa com <code>${M.ROOT.slice(0, 12)}</code>. Mude qualquer transação e a raiz muda. (Quando um nível tem um número ímpar de hashes, o Bitcoin emparelha o último com ele mesmo.)</p>
      <p>Para provar que “${esc(M.TXS[M.PROVE])}” está na árvore, você envia apenas o <b>hash irmão de cada nível</b>: ${M.PROOF.length} hashes. Quem verifica calcula o hash da transação, combina-o com cada irmão em sequência e compara o resultado com a raiz em que já confia. Aqui ela confere.</p>
      ${tbl(['transactions', "hashes em uma prova"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>Uma prova cresce com o log<sub>2</sub> do número de itens. Uma carteira leve guarda apenas os cabeçalhos de bloco (cada um com sua raiz de Merkle) e pede essas provas curtas: a <b>verificação simplificada de pagamento</b>, do white paper do Bitcoin.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "Uma árvore de Merkle e uma prova de três hashes",
  },
  {
    kicker: '1.6', title: "Compromissos", sub: "sele um valor agora, abra-o depois",
    body: `
      <p class="lede">Um <b>compromisso</b> (commitment) permite fixar um valor agora sem mostrá-lo e provar depois qual era. Publique <i>c</i> = H(sal ‖ valor); mais tarde, revele o sal e o valor, e qualquer pessoa pode refazer o hash e comparar.</p>
      <p>Ele precisa ser <b>ocultante</b> (<i>c</i> não revela nada sobre o valor) e <b>vinculante</b> (você não pode abri-lo para um valor diferente). A propriedade vinculante vem da resistência a colisões. Já a ocultação exige o <b>sal aleatório</b>: sem ele, qualquer pessoa poderia calcular o hash de “heads” e de “tails” e ver qual confere.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   publicado`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>Na figura, quem se compromete sela “${M.COMMIT.guess}” com o sal <code>${M.COMMIT.salt}</code>, publica o hash e depois revela ambos; o novo hash do verificador confere.</p>
      <p>Uma propriedade relacionada, a <b>adequação a quebra-cabeças</b> (puzzle-friendliness), diz que não há atalho para achar uma entrada cujo hash caia em uma faixa-alvo além de tentar muitas: exatamente o que a prova de trabalho usa (Capítulo 4).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "Um compromisso com sal, publicado e depois aberto",
  },
];

export const PLATES = {
  input: { text: "Qualquer dado: um texto, um arquivo, uma transação. A função hash o lê como bytes.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: determinístico, rápido e construído para que sua saída pareça aleatória.", facts: () => [["tamanho do bloco", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "O resumo, a impressão digital da entrada. Qualquer mudança na entrada o altera por completo.", facts: s => [["o resumo começa com", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "Os 256 bits dos dois resumos, comparados um a um. Os bits vermelhos diferem.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["todos os 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "Duas mensagens que diferem em um único caractere.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `A chance de que, entre n saídas de um hash de ${M.TOY_BITS} bits, pelo menos duas sejam iguais.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "Onde a chance passa de um meio: cerca de 1.18 vezes a raiz quadrada do número de saídas possíveis.", facts: () => [['N', n0(M.TOY_N)], ["n para ½", M.HALF_TOY]] },
  first: { text: "Uma colisão real, encontrada calculando o hash de “tx 0”, “tx 1”, … e mantendo os primeiros 16 bits.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["16 bits em comum", FC.h], ['tries', FC.tries]] },
  blocks: { text: "A mensagem depois do preenchimento: um bit 1, zeros e o comprimento como um número de 64 bits.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `A função de compressão: ${M.ROUNDS} rodadas misturando um bloco de ${M.BLOCK_BITS} bits ao valor de encadeamento.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "Oito palavras de 32 bits levadas de bloco em bloco. Começa em constantes fixas H₀; a última é o resumo.", facts: () => [["H₀ começa com", M.LONG_CHAIN[0].slice(0, 16)], ["o resumo começa com", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "Cada registro guarda seus dados e o hash do registro anterior; o seu próprio hash cobre os dois.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "Um ponteiro de hash: onde está o registro anterior e qual era o seu hash.", facts: () => [["último hash", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "Uma edição posterior. Ela muda o hash deste registro e, assim, quebra o ponteiro do registro seguinte.", facts: () => [["editado para", esc(M.TAMPER.to)], ["o novo hash começa com", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "As transações, cada uma com seu hash: as folhas da árvore.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "Cada nó é o hash de seus dois filhos, concatenados.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "A raiz de Merkle: um hash que muda se qualquer transação mudar. O Bitcoin a coloca no cabeçalho do bloco.", facts: () => [["a raiz começa com", M.ROOT.slice(0, 16)]] },
  proof: { text: "A prova de uma transação: um hash irmão por nível. Refaça os hashes subindo e compare com a raiz.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["hashes enviados", M.PROOF.length], ['result', M.PROOF_OK ? "confere com a raiz" : "não confere"]] },
  committer: { text: "Quem se compromete mantém o palpite e um sal aleatório em segredo até a revelação.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "O compromisso: H(sal + palpite). Ocultante (graças ao sal) e vinculante (graças à resistência a colisões).", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "O verificador guarda o compromisso e, depois da revelação, refaz o hash de sal + palpite para conferir.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "aguardando a revelação"]] },
};
