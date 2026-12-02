// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every point, key and signature comes from model.js (computed on the toy curve by ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const at = (s, k) => M.T(s, k);
const pt = M.ptText;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Chaves e assinaturas", sub: "provar quem você é sem uma senha",
    body: `
      <p class="lede">Em uma blockchain, uma conta é controlada por quem guarda a sua <b>chave privada</b>. Não há banco para ligar nem redefinição de senha. Gastar significa produzir uma <b>assinatura digital</b> que só a chave privada poderia fazer.</p>
      <p>Cada chave privada <i>d</i> (um número aleatório de ${M.KEY_BYTES * 8} bits) tem uma <b>chave pública</b> correspondente <i>Q</i>, calculada a partir dela. Calcular <i>Q</i> a partir de <i>d</i> é fácil; recuperar <i>d</i> a partir de <i>Q</i> é inviável. Assim, <i>Q</i> pode ser publicada enquanto <i>d</i> continua secreta.</p>
      <p>Assinar combina uma mensagem com <i>d</i>. Qualquer pessoa com a mensagem, a assinatura e <i>Q</i> pode conferi-la, sem descobrir <i>d</i>. Mude a mensagem em um caractere e a assinatura antiga falha.</p>
      <p>Este capítulo constrói a aritmética por trás disso: curvas elípticas sobre os números reais (2.2) e sobre um corpo finito (2.3), a assinatura ECDSA (2.4), o erro que vaza uma chave (2.5), e como uma chave pública vira um endereço (2.6) e uma chave vira uma frase de recuperação (2.7). A seção 2.1 apresenta a ideia da criptografia de chave pública.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "Um par de chaves, uma assinatura, uma verificação",
  },
  {
    kicker: '2.1', title: "Criptografia de chave pública", sub: "duas chaves, um segredo",
    body: `
      <p class="lede">Na criptografia <b>simétrica</b>, os dois lados compartilham uma única chave secreta. Isso funciona para dois amigos, não para uma rede de desconhecidos. A criptografia de <b>chave pública</b> (assimétrica) dá a cada usuário duas chaves.</p>
      ${tbl(['', "usa a chave privada", "usa a chave pública"], [["<b>assinatura</b>", 'sign', 'verify'], ["<b>cifragem</b>", 'decrypt', 'encrypt']])}
      <p>Whitfield Diffie e Martin Hellman publicaram a ideia em 1976; o RSA (Rivest, Shamir, Adleman) veio em 1977. A criptografia de curvas elípticas, proposta de forma independente por Neal Koblitz e Victor Miller em 1985, obtém a mesma segurança com chaves muito menores.</p>
      <p>As blockchains usam chaves públicas para <b>assinaturas</b>, não para cifrar: as transações são públicas, e o que importa é provar que o dono as autorizou. Um esquema de assinatura precisa ser <b>infalsificável</b>: ver muitas mensagens assinadas não pode permitir que alguém assine uma nova.</p>
      <p>O Bitcoin e o Ethereum usam a curva <b>secp256k1</b>. O Bitcoin assina com ECDSA e, desde a atualização Taproot de novembro de 2021, também com assinaturas Schnorr (BIP 340).</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "Assine com a chave privada, confira com a pública",
  },
  {
    kicker: '2.2', title: "Somando pontos em uma curva", sub: "y² = x³ + 7 sobre os números reais",
    body: `
      <p class="lede">Uma <b>curva elíptica</b> aqui é o conjunto de pontos com <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>. A secp256k1 usa <i>a</i> = 0, <i>b</i> = ${M.B}. Seus pontos podem ser <b>somados</b> por uma regra de pura geometria.</p>
      <p>Trace a reta que passa por <i>P</i> e <i>Q</i>. Uma cúbica encontra uma reta em três pontos, então a reta toca a curva mais uma vez. Reflita esse terceiro ponto em relação ao eixo <i>x</i>: o resultado é <i>P</i> + <i>Q</i>.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>Para somar um ponto a ele mesmo, use a reta tangente (λ = 3<i>x</i>²/2<i>y</i>). Uma reta vertical não encontra a curva em nenhum terceiro ponto; sua soma é um <b>ponto no infinito</b> especial, <i>O</i>, que faz o papel de zero.</p>
      <p>Com essa regra, os pontos formam um <b>grupo</b>: a soma é associativa, <i>O</i> é o elemento neutro e cada ponto (<i>x</i>, <i>y</i>) tem um inverso (<i>x</i>, −<i>y</i>). Somar um ponto a ele mesmo <i>k</i> vezes dá <b><i>k</i>·<i>P</i></b>.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "A regra da corda: P + Q",
  },
  {
    kicker: '2.3', title: "Curvas sobre um corpo finito", sub: "a mesma regra, mod p",
    body: `
      <p class="lede">A criptografia precisa de aritmética exata, então a curva é tomada <b>módulo um primo</b> <i>p</i>: <i>x</i> e <i>y</i> são números inteiros de 0 a <i>p</i> − 1, e as mesmas fórmulas de soma são calculadas mod <i>p</i>.</p>
      <p>A figura usa <i>p</i> = ${M.FP}. A curva <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP}) tem ${M.NPTS} pontos, mais <i>O</i>: um grupo de ${M.ORDER}. Como ${M.ORDER} é primo, qualquer ponto diferente de <i>O</i> gera o grupo inteiro. Tome <i>G</i> = ${pt(M.G)}; então <i>G</i>, 2<i>G</i>, 3<i>G</i>, … passam por todos os pontos e voltam a <i>O</i> em ${M.GORD}<i>G</i>.</p>
      <p>Uma <b>chave privada</b> é um número <i>d</i>; a <b>chave pública</b> é <i>Q</i> = <i>d</i>·<i>G</i>. Aqui <i>d</i> = ${M.PRIV} dá <i>Q</i> = ${pt(M.PUB)}. Os saltos parecem aleatórios, e recuperar <i>d</i> a partir de <i>Q</i> é o <b>problema do logaritmo discreto</b>.</p>
      <p>Com ${M.ORDER} pontos, bastaria tentar todos os <i>d</i>. Na secp256k1, <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977 e o grupo tem cerca de ${M.N256_SCI} pontos; os melhores ataques conhecidos precisam de cerca de 2<sup>128</sup> passos. Calcular <i>d</i>·<i>G</i> no sentido direto é rápido (por dobras e somas, algumas centenas de operações com pontos); voltar não é.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `k·G saltando entre os pontos mod ${M.FP}`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "assinar e verificar, passo a passo",
    body: `
      <p class="lede">O <b>Algoritmo de Assinatura Digital de Curva Elíptica</b> (ECDSA) assina o hash <i>z</i> de uma mensagem com a chave privada <i>d</i>, usando um número aleatório secreto novo, o <b>nonce</b> <i>k</i>. Toda a aritmética com números é mod <i>n</i>, o tamanho do grupo.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>A assinatura é o par (<i>r</i>, <i>s</i>). Para verificar com a chave pública <i>Q</i>, calcule</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>e aceite se <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>. Funciona porque <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>.</p>
      <p>Na figura (<i>n</i> = ${M.n}), “${esc(M.MSG)}” tem hash <i>z</i> = ${M.SIG.z}. Com <i>d</i> = ${M.PRIV} e <i>k</i> = ${M.NONCE}, a assinatura é (${M.SIG.r}, ${M.SIG.s}), e a verificação encontra <i>X</i> = ${pt(M.VER.X)} = <i>R</i>. A mesma assinatura em “${esc(M.FORGED)}” falha: o <i>z</i> dessa mensagem é ${M.VER_FORGED.z}, e <i>X</i> cai em outro lugar.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "Uma assinatura ECDSA, feita e conferida",
  },
  {
    kicker: '2.5', title: "Nunca reutilize um nonce", sub: "duas assinaturas, uma chave vazada",
    body: `
      <p class="lede">O ECDSA só é tão secreto quanto o seu nonce. Se o mesmo <i>k</i> assina duas mensagens diferentes, qualquer pessoa pode resolver o sistema e achar a chave privada.</p>
      <p>O mesmo <i>k</i> significa o mesmo <i>R</i>, então as duas assinaturas compartilham <i>r</i>, o que as denuncia. Subtrair as duas equações <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i> e <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i> elimina <i>d</i>:</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>Na figura, Alice assina “${esc(M.MSG)}” e “${esc(M.MSG2)}” ambas com <i>k</i> = ${M.NONCE}. A álgebra devolve <i>k</i> = ${M.K_REC} e <i>d</i> = ${M.D_REC}, a chave privada verdadeira dela.</p>
      <p>Isso não é hipotético: em 2010, pesquisadores mostraram que a Sony assinava o software do PlayStation 3 sempre com o mesmo nonce, e recuperaram sua chave de assinatura. As carteiras modernas derivam <i>k</i> de forma determinística a partir da chave e da mensagem (RFC 6979), de modo que ele nunca se repete para mensagens diferentes.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "O mesmo nonce duas vezes entrega a chave",
  },
  {
    kicker: '2.6', title: "Da chave pública ao endereço", sub: "calcule o hash, encurte, confira",
    body: `
      <p class="lede">Um <b>endereço</b> é um identificador curto derivado de uma chave pública por meio de um hash. As pessoas pagam a ele; só a chave privada correspondente pode gastar a partir dele.</p>
      ${tbl(["Bitcoin (P2PKH legado)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `até ${b} caracteres` : `${b} bytes`}`]))}
      <p>A chave pública comprimida tem ${M.PUB_COMPRESSED} bytes (o ponto completo tem ${M.PUB_FULL}). Aplicar SHA-256 e depois RIPEMD-160 dá um <b>hash da chave pública</b> de 20 bytes. Acrescentam-se um byte de versão e um <b>checksum</b> de 4 bytes, e o <b>Base58</b> (dígitos e letras sem 0, O, I e l, que se parecem) o escreve. Um endereço digitado errado falha no checksum em vez de enviar moedas para lugar nenhum.</p>
      ${tbl(["Ethereum", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>O Ethereum calcula o hash da chave pública de ${M.ETH_STEPS[0][1]} bytes com o Keccak-256 e guarda os últimos 20 bytes, escritos como <code>0x</code> e 40 dígitos hexadecimais.</p>
      <p>Aplicar o hash à chave traz um bônus: até o dono gastar pela primeira vez, a própria chave pública não está na cadeia, só o seu hash.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "Uma chave pública transformada em endereço por hash",
  },
  {
    kicker: '2.7', title: "Frases de recuperação", sub: "uma chave privada que você pode anotar",
    body: `
      <p class="lede">As carteiras transformam aleatoriedade em uma lista de palavras (BIP 39), de modo que uma pessoa possa fazer backup em papel de todas as chaves da carteira.</p>
      <p>Comece com ${M.ENT} bits aleatórios de <b>entropia</b>. Acrescente um checksum: os primeiros ${M.CS} bits (${M.ENT} ÷ 32) do SHA-256 da entropia. Os ${M.ENT + M.CS} bits são cortados em ${M.WORDS} grupos de ${M.WORD_BITS} bits, e cada grupo, um número de 0 a ${M.WORDLIST - 1}, escolhe uma palavra de uma lista fixa de ${M.WORDLIST}.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>O exemplo da figura (inventado, não é a carteira de ninguém) dá os índices de palavras acima. 256 bits de entropia mais 8 bits de checksum formam 24 palavras.</p>
      <p>A frase é transformada em uma semente (PBKDF2 com SHA-512, 2,048 rodadas), e a semente em tantas chaves privadas quantas a carteira precisar. Quem vê a frase controla todas elas, e por isso ela nunca é digitada em um site.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT} bits e um checksum, cortados em ${M.WORDS} palavras`,
  },
];

export const PLATES = {
  privkey: { text: `A chave privada: um número aleatório entre 1 e n − 1. Quem a conhece controla a conta.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["compartilhada com", 'nobody']] },
  pubkey: { text: "A chave pública: a chave privada vezes o ponto gerador. Pode ser publicada com segurança.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "Assinar: o hash da mensagem e a chave privada (e um nonce secreto) produzem a assinatura.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "Verificar: qualquer pessoa com a mensagem, a assinatura e a chave pública pode conferir.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `y² = x³ + ${M.B} sobre os números reais: a forma sobre a qual a versão em corpo finito é construída.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "Uma reta por dois pontos da curva a encontra em exatamente mais um ponto.", facts: s => [["inclinação λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "Os dois pontos sendo somados.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: o terceiro ponto da reta, refletido em relação ao eixo x.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `Todo (x, y) com y² ≡ x³ + 7 (mod ${M.FP}).`, facts: () => [['points', M.NPTS], ["tamanho do grupo", `${M.ORDER} (com O)`]] },
  gen: { text: "O gerador: todos usam o mesmo. Seus múltiplos percorrem o grupo inteiro.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G construído por somas repetidas. Cada salto cai em um lugar que parece não ter relação com o anterior.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "A chave pública Q = d·G. Achar d a partir de Q é o problema do logaritmo discreto.", facts: () => [["d (secreto)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "ECDSA na curva de brinquedo: todos os números abaixo são calculados, mod n.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "Os pontos envolvidos: G, a chave pública Q, o ponto do nonce R e o X do verificador, que deve ser igual a R.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "A assinatura que viaja com a transação.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "Duas assinaturas da mesma chave com o mesmo nonce: o r idêntico as denuncia.", facts: () => [["r, ambos", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "Duas equações lineares em k e d, resolvidas mod n.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "A chave privada, recuperada a partir de dados públicos. Todas as moedas que ela controla agora podem ser tomadas.", facts: () => [['d', M.D_REC]] },
  btc: { text: "Endereço legado do Bitcoin: SHA-256, depois RIPEMD-160, um byte de versão, um checksum, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "Endereço do Ethereum: os últimos 20 bytes do hash Keccak-256 da chave pública.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `${M.ENT} bits aleatórios: o segredo do qual todo o resto é derivado.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `Os primeiros ${M.CS} bits do SHA-256(entropia): uma palavra digitada errada costuma ser detectada.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORDS} grupos de ${M.WORD_BITS} bits, cada um o índice de uma palavra em uma lista de ${M.WORDLIST}.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
