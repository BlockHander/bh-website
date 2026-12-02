// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Contratos inteligentes", sub: "programas que vivem na cadeia",
    body: `
      <p class="lede">Os scripts do Bitcoin só decidem quem pode gastar uma moeda. O Ethereum (2015) permite que qualquer pessoa publique um <b>contrato inteligente</b>: um programa com endereço, saldo e armazenamento próprios, executado por todos os nós exatamente do mesmo modo.</p>
      <p>Um contrato não faz nada sozinho. Ele roda quando uma transação chama uma de suas funções, e o armazenamento guarda o resultado para a chamada seguinte. Este, em Solidity, conta quem o chama:</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>Todo nó executa toda chamada e precisa chegar ao mesmo novo armazenamento, então os contratos não podem ler o relógio, jogar uma moeda nem buscar uma página da web por conta própria: tudo o que está fora da cadeia precisa ser trazido por uma transação.</p>
      <p>Este capítulo trata da máquina que os executa (6.1), de como pagar por ela (6.2), de um bug clássico (6.3), dos tokens (6.4) e de duas formas de fazer mais do que a cadeia base comporta (6.5, 6.6).</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "Três chamadas a increment()",
  },
  {
    kicker: '6.1', title: "A EVM", sub: "uma máquina de pilha, com cada passo pago",
    body: `
      <p class="lede">Os contratos são compilados para bytecode da <b>Máquina Virtual do Ethereum</b> (EVM): uma máquina de pilha com palavras de 256 bits, como o Bitcoin Script, mas com laços, armazenamento e chamadas a outros contratos.</p>
      <p>Cada opcode retira seus operandos da pilha e empilha o resultado. A figura executa um programa que calcula (2 + 3) × 4:</p>
      ${tbl(['opcode', "pilha depois", "gas até agora"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>Cada opcode tem um custo fixo de <b>gas</b>: ${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}. Escrever no armazenamento custa muito mais (milhares de gas), porque todo nó precisa guardá-lo para sempre.</p>
      <p>Laços são permitidos, então um programa pode nunca parar. O gas resolve isso: uma transação define um limite de gas, e, se o programa o esgota, ele é interrompido, suas alterações são desfeitas e o gas usado continua sendo pago.</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "Bytecode, pilha e gas",
  },
  {
    kicker: '6.2', title: "Taxas de gas", sub: "uma taxa-base que é queimada",
    body: `
      <p class="lede">A taxa de uma transação é o gas usado × o preço por gas. Uma transferência simples de ether usa ${n0(M.TRANSFER_GAS)} de gas. Desde a atualização London (agosto de 2021, EIP-1559), o preço tem duas partes:</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p>A <b>taxa-base</b> é definida pelo protocolo e <b>queimada</b>: destruída, em vez de paga a alguém. A <b>gorjeta</b> vai para o proponente do bloco. Cada bloco tem um alvo de gas, metade do seu limite; a taxa-base do bloco seguinte sobe quando um bloco está mais cheio que o alvo e cai quando está mais vazio, em no máximo 12.5%:</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>Na figura, quatro blocos cheios elevam ${M.BASE0} gwei a ${M.BASES[4].toFixed(2)} gwei (×1.125 a cada um); dois blocos vazios a reduzem em 12.5% cada. Com um limite de ${n0(M.LIMIT)} de gas, um bloco comporta no máximo ${n0(M.MAX_TRANSFERS)} transferências simples, cerca de ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} por segundo.</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "A taxa-base seguindo a demanda",
  },
  {
    kicker: '6.3', title: "Reentrância", sub: "o bug que dividiu o Ethereum",
    body: `
      <p class="lede">Um contrato que envia ether passa o controle ao destinatário, que pode ser outro contrato e executar código ao receber. Se quem enviou ainda não terminou de atualizar o próprio estado, esse código pode chamá-lo de volta.</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>O cofre envia primeiro (vermelho) e zera o saldo depois (azul). O contrato do atacante chama withdraw() de novo de dentro do envio; o saldo dele ainda marca ${M.DEPOSIT} ETH a cada vez, e na figura ${M.DRAIN.length} chamadas levam todos os ${M.VAULT} ETH.</p>
      <p>A correção: atualizar o estado antes de chamar o exterior (“verificações, efeitos, interações”).</p>
      <p>Em ${M.DAO.date}, esse bug drenou cerca de ${M.DAO.eth} ETH do The DAO, um fundo de investimento coletivo gerido por um contrato. Em ${M.DAO.fork}, o Ethereum sofreu um hard fork para devolver os fundos. Quem rejeitou o fork manteve a cadeia original, hoje chamada Ethereum Classic.</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "Sacar, de novo e de novo",
  },
  {
    kicker: '6.4', title: "Tokens", sub: "um livro-razão dentro de um contrato",
    body: `
      <p class="lede">Um <b>token</b> não é uma moeda da cadeia. É um contrato que mantém uma tabela de endereços para valores e a altera quando é chamado.</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p>O padrão <b>ERC-20</b> (proposto em 2015) fixa os nomes transfer, balanceOf, approve e mais algumas funções, para que carteiras e corretoras tratem qualquer token do mesmo modo. Na figura, ${M.SENDS.length} transferências movem tokens entre três detentores; o total continua ${M.SUPPLY}.</p>
      <p>Os tokens <b>ERC-721</b> são não fungíveis: cada um tem seu próprio id e um único dono, então a tabela liga ids a donos, em vez de donos a valores.</p>
      <p>Como um token é apenas uma tabela, quem escreveu o contrato decide suas regras: alguns podem emitir mais ou congelar contas. Ler o código mostra o que um token realmente é.</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "Saldos em um só contrato",
  },
  {
    kicker: '6.5', title: "Rollups", sub: "executa em outro lugar, liquida aqui",
    body: `
      <p class="lede">Todo nó executa toda transação, então a cadeia base é lenta e seu espaço é escasso. Um <b>rollup</b> executa as transações em uma cadeia separada e as publica na cadeia base em lotes comprimidos, com um compromisso com o estado resultante.</p>
      <p>Como os dados estão na cadeia base, qualquer pessoa pode reconstruir o estado do rollup, e os usuários sempre podem sacar. A questão é como a cadeia base sabe que o novo estado de um lote está correto:</p>
      ${tbl(['', "rollup otimista", "rollup ZK"], [['assumes', "válido, a menos que contestado", 'nothing'], ['proof', "uma prova de fraude, se alguém objetar", "uma prova de validade a cada lote"], ['withdrawal', `espera uma janela de contestação (cerca de ${M.CHALLENGE_DAYS} dias)`, "assim que a prova é verificada"]])}
      <p>Na figura, ${M.BATCH * M.BATCHES} transações de rollup viram ${M.BATCHES} publicações. Desde a atualização Dencun (${M.BLOBS}, EIP-4844), os rollups publicam seus dados como <b>blobs</b> mais baratos, que os nós guardam por cerca de 18 dias.</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "Muitas transações, um só lote",
  },
  {
    kicker: '6.6', title: "Canais de pagamento", sub: "duas transações, muitos pagamentos",
    body: `
      <p class="lede">Duas partes que pagam uma à outra com frequência podem bloquear fundos em um <b>canal</b>: uma transação na cadeia coloca moedas sob um contrato (ou um multisig 2 de 2) que exige as assinaturas de ambas.</p>
      <p>Cada pagamento passa a ser apenas uma nova divisão desses fundos, assinada e guardada pelas duas, mas não transmitida. Na figura, Alice paga ${M.PAY} ETH a Bob ${M.NPAY} vezes; a divisão vai de ${M.CHAN[0].join(' | ')} para ${M.CHAN[M.NPAY].join(' | ')}. Só a divisão final é publicada, na transação de fechamento.</p>
      <p>Se uma parte publica uma divisão antiga que a favorece, a outra tem uma janela para publicar a mais nova assinada, e na <b>Lightning Network</b> do Bitcoin quem trapaceia perde tudo o que está no canal. Por isso cada lado precisa vigiar a cadeia ou pagar uma watchtower para fazê-lo.</p>
      <p>Os canais se ligam em redes: Alice pode pagar Carol por meio de Bob sem ter um canal com Carol, com pagamentos bloqueados por hash que se liquidam ao longo de todo o caminho ou não se liquidam.</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "Pagamentos dentro de um canal",
  },
];

export const PLATES = {
  contract: { text: "Um contrato: código em um endereço, executado por todos os nós sempre que é chamado.", facts: () => [['functions', 'increment()']] },
  storage: { text: "O armazenamento do contrato: um número, mantido na cadeia entre as chamadas.", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "Três transações, cada uma chamando increment().", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "Uma chamada em andamento: count = count + 1.", facts: () => [['function', 'increment()']] },
  program: { text: "O bytecode, um opcode por passo.", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "A pilha: a palavra do topo é vermelha.", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "Gas usado até agora: cada opcode tem um custo fixo.", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["programa inteiro", M.GAS_TOTAL]] },
  basefee: { text: "A taxa-base em cada bloco, em gwei por gas. Ela é queimada.", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "Gas usado por cada bloco como fração do seu limite; o alvo é 50%.", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "O cofre: envia antes de zerar o saldo.", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "O contrato do atacante: ao receber ether, chama withdraw() de novo.", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "O ether do cofre: uma moeda é o depósito do atacante, as demais são de outras pessoas.", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → send → receive → withdraw, antes de o saldo ser zerado.", facts: () => [["chamadas para esvaziá-lo", M.DRAIN.length]] },
  balances: { text: "balanceOf: a tabela de detentores e valores do token.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "Os dois saldos que a última transferência alterou.", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "O rollup: uma cadeia separada onde as transações são executadas.", facts: () => [["tamanho do lote", M.BATCH]] },
  txs: { text: "Transações de rollup esperando o próximo lote.", facts: s => [["até agora", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "A cadeia base, guardando os dados e o compromisso de estado de cada lote.", facts: () => [["dados desde 2024", 'blobs']] },
  batch: { text: "Um lote: muitas transações de rollup em uma só publicação na cadeia base.", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice e Bob: ambos assinam cada nova divisão.", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "Os fundos do canal, divididos entre Alice (azul) e Bob (vermelho).", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["Esfera", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "As únicas duas transações que a cadeia vê: abrir e fechar.", facts: () => [["na cadeia", 2], ['payments', M.NPAY]] },
};
