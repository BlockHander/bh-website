// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Transações e blocos", sub: "um livro-razão que todos mantêm",
    body: `
      <p class="lede">Um banco mantém um único livro-razão e todos confiam nele. Uma blockchain não tem banco: <b>cada nó guarda a sua própria cópia completa</b>, e todos precisam concordar sobre o que ela diz.</p>
      <p>A parte difícil é o <b>gasto duplo</b>. O dinheiro digital é só dado, e dados podem ser copiados. O que impede Alice de enviar a mesma moeda a Bob e a Carol? Com um único guardião do livro-razão, ele recusa o segundo pagamento. Sem um, todos os nós precisam concordar sobre qual pagamento veio primeiro.</p>
      <p>A resposta tem duas metades. Este capítulo é a primeira: como os pagamentos são escritos (<b>transações</b>, 3.1–3.3) e reunidos (<b>blocos</b>, 3.4–3.5), e como os nós guardam os pagamentos que ainda não estão em um bloco (3.6). Os capítulos 4 e 5 são a segunda metade: como os nós concordam sobre quais blocos valem.</p>
      <p>Na figura, um pagamento sai de um nó e é retransmitido ponto a ponto até que todos os ${M.NODES} o tenham.</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "Um pagamento retransmitido a todos os nós",
  },
  {
    kicker: '3.1', title: "Saídas não gastas", sub: "As moedas do Bitcoin são saídas",
    body: `
      <p class="lede">O Bitcoin não tem saldos de conta. Uma transação <b>gasta saídas</b> de transações anteriores e <b>cria novas saídas</b>. As moedas que você possui são as <b>saídas de transação não gastas</b> (UTXOs) bloqueadas para as suas chaves.</p>
      <p>Uma saída é gasta <b>inteira</b>, como uma cédula. Para pagar ${M.coins(U.outs[0][1])} a Bob, Alice gasta suas saídas de ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} (${M.coins(M.IN_SUM)} no total), cria uma saída de ${M.coins(U.outs[0][1])} para Bob e uma de ${M.coins(U.outs[1][1])} de volta para si mesma como <b>troco</b>.</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `taxa   ${M.coins(M.FEE).padStart(6)}  entradas − saídas`], { r: [0, 1], b: [2, 3] })}
      <p>As entradas menos as saídas, aqui ${M.coins(M.FEE)}, são a <b>taxa</b> de quem incluir a transação. Os valores são <b>satoshis</b> inteiros (1 moeda = ${n0(M.SAT)}).</p>
      <p>Um nó confere uma transação com o conjunto de saídas não gastas: cada entrada precisa estar nele, e gastar a remove, então um segundo gasto é inválido.</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "Duas saídas gastas, duas criadas",
  },
  {
    kicker: '3.2', title: "Scripts de bloqueio", sub: "quem pode gastar uma saída",
    body: `
      <p class="lede">Cada saída carrega um pequeno programa, o seu <b>script de bloqueio</b>. Para gastá-la, quem gasta fornece um <b>script de desbloqueio</b>. Um nó executa os dois juntos em uma pilha; a saída só pode ser gasta se a execução terminar com TRUE.</p>
      <p>O bloqueio mais comum, “pagar para o hash da chave pública” (P2PKH), diz: <i>mostre uma chave pública cujo hash seja este, e uma assinatura válida feita com ela</i>.</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP copia a chave; OP_HASH160 calcula o seu hash (SHA-256 e depois RIPEMD-160); OP_EQUALVERIFY interrompe o script se o hash for diferente do hash do bloqueio; OP_CHECKSIG confere a assinatura, deixando TRUE.</p>
      <p>Com outra chave, os hashes seriam diferentes e o script pararia em OP_EQUALVERIFY (execução aqui: ${M.RUN_BAD.ok ? 'passes' : 'fails'}). O Script não tem laços, então todo script termina rapidamente.</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "Um script P2PKH executado em uma pilha",
  },
  {
    kicker: '3.3', title: "Contas e nonces", sub: "O Ethereum guarda saldos",
    body: `
      <p class="lede">O Ethereum usa um <b>modelo de contas</b>: o estado é uma tabela de contas, cada uma com um <b>saldo</b> e um <b>nonce</b>, o número de transações que ela já enviou.</p>
      <p>Uma transação diz “mova ${M.coins(M.ACCT.send)} de Alice para Bob”, carrega o nonce de Alice (${M.ACCT.nonce}) e é assinada. Ela só é válida se o saldo de Alice a cobrir e se o seu nonce for igual ao nonce atual de Alice. Depois, Alice tem ${M.coins(M.AFTER.alice)} e nonce ${M.AFTER.nonce}; Bob tem ${M.coins(M.AFTER.bob)}.</p>
      ${tbl(['', "UTXO (Bitcoin)", "contas (Ethereum)"], [['state', "o conjunto de saídas não gastas", "um saldo e um nonce por conta"], ["um pagamento", "gasta saídas inteiras, gera troco", "subtrai e soma saldos"], ["impede uma repetição", "uma saída só pode ser gasta uma vez", "cada nonce só pode ser usado uma vez"]])}
      <p>O nonce é o que impede uma <b>repetição</b> (replay): qualquer pessoa poderia retransmitir a transação assinada de Alice, mas o nonce dela já foi usado, então ela é rejeitada.</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "Uma transferência e uma repetição recusada",
  },
  {
    kicker: '3.4', title: "O cabeçalho do bloco", sub: "80 bytes que se comprometem com tudo",
    body: `
      <p class="lede">Um <b>bloco</b> é um lote de transações mais um <b>cabeçalho</b>. O cabeçalho do Bitcoin tem ${M.HEADER_BYTES} bytes e seis campos.</p>
      ${tbl(['field', 'bytes', "o que contém"], M.FIELDS.map(([f, b], i) => [f, b, ["versão das regras", "hash do cabeçalho anterior", "raiz de Merkle das transações", "segundos desde 1970", "o alvo (Capítulo 4)", "o que os mineradores variam"][i]]))}
      <p>Pela <b>raiz de Merkle</b>, o hash do cabeçalho se compromete com todas as transações; pelo hash anterior, com toda a história anterior a ele.</p>
      <p>A figura reconstrói o primeiro cabeçalho do Bitcoin, o <b>bloco gênese</b> (${M.GENESIS_DATE}), e calcula o seu hash duas vezes com SHA-256:</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>Ele ${G.ok ? 'matches' : "não confere"} o hash publicado e começa com ${M.ZEROS} dígitos hexadecimais zero (Capítulo 4).</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "O cabeçalho gênese, campo por campo",
  },
  {
    kicker: '3.5', title: "Uma cadeia de blocos", sub: "mude um pagamento e quebre todos os blocos seguintes",
    body: `
      <p class="lede">Cada cabeçalho contém o hash do cabeçalho anterior. Os ponteiros de hash e as árvores de Merkle do Capítulo 1 agora se combinam: uma transação é coberta pela raiz de Merkle do seu bloco, a raiz pelo hash do cabeçalho, e esse hash pelo cabeçalho seguinte.</p>
      <p>Na figura, alguém muda “${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}” no bloco ${M.EDIT.b + 1} para “${esc(M.EDIT.to)}”. A raiz de Merkle do bloco muda, então o hash do seu cabeçalho muda, então o ponteiro para o bloco anterior do bloco ${M.EDIT.b + 2} deixa de conferir. Corrigir isso muda o hash do bloco ${M.EDIT.b + 2}, e assim por diante até o bloco mais recente.</p>
      ${pre(M.HDR.map((h, i) => `bloco ${i + 1}  raiz ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   hash ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>Assim, um nó que conhece apenas o <b>hash do último bloco</b> consegue conferir toda a história. Reescrever a história significa refazer todos os blocos seguintes, e o Capítulo 4 torna cada bloco caro de refazer.</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "Um pagamento editado quebra o ponteiro seguinte",
  },
  {
    kicker: '3.6', title: "A mempool e os gastos duplos", sub: "esperando por um bloco",
    body: `
      <p class="lede">Uma nova transação é conferida por cada nó e mantida em sua <b>mempool</b>, o conjunto de transações válidas que ainda não estão em um bloco. O espaço em um bloco é limitado, então os mineradores escolhem as transações que pagam mais <b>taxa por unidade de tamanho</b>.</p>
      <p>Na figura, o bloco tem espaço para ${M.CAP} vB (bytes virtuais). Pegando as transações da maior taxa por tamanho para baixo, o minerador encaixa ${M.BLOCK.inBlock.length}: ${M.BLOCK.inBlock.map(t => t[0]).join(', ')}, ganhando ${n0(M.BLOCK.fees)} satoshis em taxas. Um bloco real do Bitcoin é limitado a ${n0(M.MAX_WEIGHT)} unidades de peso (cerca de um milhão de vB) desde a atualização SegWit de 2017.</p>
      <p>${M.CONFLICT[0]} e ${M.CONFLICT[1]} gastam a mesma saída: um <b>gasto duplo</b>. Cada uma é válida sozinha, mas só uma pode estar na cadeia. O minerador escolhe ${M.WINNER}, que paga mais; quando o bloco é aceito, ${M.LOSER} se torna inválida e é descartada de todas as mempools.</p>
      <p>Por isso um comerciante não deve confiar em um pagamento que ainda está na mempool: quem paga pode disputá-lo com um conflito de taxa maior. Qual profundidade é segura é assunto do Capítulo 4.</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "As maiores taxas por tamanho preenchem o bloco",
  },
];

export const PLATES = {
  nodes: { text: "Todo nó completo guarda a cadeia inteira e confere por conta própria cada bloco e cada transação.", facts: () => [['nodes', M.NODES]] },
  payment: { text: "Um pagamento, retransmitido de nó em nó até que todos o tenham.", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Saídas não gastas de Alice, cada uma gasta por inteiro.", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "A transação: referências às saídas que ela gasta, as assinaturas de Alice e as novas saídas.", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "As novas saídas: um pagamento a Bob e o troco de volta para Alice.", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "A taxa: entradas menos saídas, recolhida pelo minerador que inclui a transação.", facts: () => [['fee', `${M.coins(M.FEE)} (${n0(M.FEE)} satoshis)`]] },
  code: { text: "O script de desbloqueio (azul: assinatura e chave pública) seguido do script de bloqueio.", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "A pilha. O script tem sucesso se terminar com TRUE no topo.", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "Duas contas, cada uma com um saldo e um nonce.", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}, nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["Esfera", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "Uma transferência assinada, carregando o nonce de quem envia.", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "A mesma transação assinada, enviada de novo por outra pessoa. O nonce dela já foi usado, então ela é rejeitada.", facts: () => [['nonce', `${M.ACCT.nonce} (já usado)`]] },
  header: { text: "O cabeçalho de bloco do Bitcoin: seis campos, 80 bytes.", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "O hash do bloco: SHA-256 aplicado duas vezes aos 80 bytes do cabeçalho.", facts: () => [["hash do gênese", `${M.GENESIS_HASH.slice(0, 16)}…`], ["confere com o publicado", G.ok ? 'yes' : 'no']] },
  chain: { text: "Quatro blocos. Cada cabeçalho contém o hash do cabeçalho anterior e a raiz de Merkle das suas transações.", facts: () => [["último hash", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "Hashes do bloco anterior: os ponteiros de hash que formam a cadeia.", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "Uma transação alterada depois do fato: a raiz e o hash do seu bloco mudam, e o ponteiro seguinte se quebra.", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "A mempool: transações válidas esperando para serem incluídas, cada uma pagando uma taxa em satoshis por vB.", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `O próximo bloco: preenchido em ordem de taxa até que não caiba mais nada.`, facts: () => [['space', `${M.BLOCK.size} de ${M.CAP} vB`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "Duas transações gastando a mesma saída. O minerador fica com a de taxa maior; a outra se torna inválida.", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
