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
    kicker: "2장", title: "키와 서명", sub: "비밀번호 없이 나임을 증명하기",
    body: `
      <p class="lede">블록체인에서 계정은 <b>개인 키</b>를 가진 사람이 통제한다. 전화할 은행도, 비밀번호 재설정도 없다. 쓴다는 것은 개인 키만 만들 수 있는 <b>전자 서명</b>을 만들어 낸다는 뜻이다.</p>
      <p>각 개인 키 <i>d</i>(무작위 ${M.KEY_BYTES * 8}비트 수)에는 그것으로 계산한 짝이 되는 <b>공개 키</b> <i>Q</i>가 있다. <i>d</i>에서 <i>Q</i>를 계산하기는 쉽지만, <i>Q</i>에서 <i>d</i>를 되찾기는 불가능에 가깝다. 그래서 <i>Q</i>는 공개하고 <i>d</i>는 비밀로 둘 수 있다.</p>
      <p>서명은 메시지를 <i>d</i>와 결합한다. 메시지, 서명, <i>Q</i>를 가진 사람은 누구나 <i>d</i>를 알아내지 않고도 서명을 확인할 수 있다. 메시지를 한 글자만 바꿔도 예전 서명은 통하지 않는다.</p>
      <p>이 장은 그 뒤의 산술을 쌓아 간다. 실수 위의 타원 곡선(2.2)과 유한체 위의 타원 곡선(2.3), ECDSA 서명(2.4), 키가 새어 나가는 실수(2.5), 공개 키가 주소가 되는 과정(2.6), 키가 복구 구문이 되는 과정(2.7)이다. 2.1절은 공개 키 암호의 아이디어를 설명한다.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: -4, el: 30, dist: 60 }, lit: 'privkey', look: {}, scene: 'pair',
    fig: "키 쌍, 서명, 검증",
  },
  {
    kicker: '2.1', title: "공개 키 암호", sub: "키 두 개, 비밀 하나",
    body: `
      <p class="lede"><b>대칭</b> 암호에서는 양쪽이 비밀 키 하나를 공유한다. 두 친구 사이에서는 통하지만 낯선 사람들의 네트워크에서는 통하지 않는다. <b>공개 키</b>(비대칭) 암호는 사용자마다 키를 두 개 준다.</p>
      ${tbl(['', "개인 키를 사용", "공개 키를 사용"], [["<b>서명</b>", 'sign', 'verify'], ["<b>암호화</b>", 'decrypt', 'encrypt']])}
      <p>휫필드 디피와 마틴 헬먼이 1976년에 이 아이디어를 발표했고, 1977년에 RSA(리베스트, 샤미르, 애들먼)가 뒤따랐다. 1985년에 닐 코블리츠와 빅터 밀러가 각자 독립적으로 제안한 타원 곡선 암호는 훨씬 짧은 키로 같은 안전성을 얻는다.</p>
      <p>블록체인은 공개 키를 암호화가 아니라 <b>서명</b>에 쓴다. 트랜잭션은 공개되어 있고, 중요한 것은 소유자가 승인했음을 증명하는 일이다. 서명 방식은 <b>위조 불가능</b>해야 한다. 서명된 메시지를 많이 보았다고 해서 새 메시지에 서명할 수 있게 되어서는 안 된다.</p>
      <p>비트코인과 이더리움은 둘 다 곡선 <b>secp256k1</b>을 쓴다. 비트코인은 ECDSA로 서명하며, 2021년 11월의 탭루트 업그레이드 이후로는 슈노어 서명(BIP 340)도 쓴다.</p>`,
    cam: { target: [ST.pair, 1.0, 0], az: 18, el: 38, dist: 64 }, lit: 'verifier', look: {}, scene: 'pair',
    fig: "개인 키로 서명하고, 공개 키로 확인한다",
  },
  {
    kicker: '2.2', title: "곡선 위 점의 덧셈", sub: "실수 위의 y² = x³ + 7",
    body: `
      <p class="lede">여기서 <b>타원 곡선</b>은 <i>y</i>² = <i>x</i>³ + <i>ax</i> + <i>b</i>를 만족하는 점의 집합이다. secp256k1은 <i>a</i> = 0, <i>b</i> = ${M.B}을 쓴다. 이 곡선의 점들은 순수하게 기하학적인 규칙으로 <b>더할</b> 수 있다.</p>
      <p><i>P</i>와 <i>Q</i>를 지나는 직선을 긋는다. 삼차 곡선은 직선과 세 점에서 만나므로, 직선은 곡선과 한 번 더 만난다. 그 세 번째 점을 <i>x</i>축에 대해 대칭 이동하면 그 결과가 <i>P</i> + <i>Q</i>이다.</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{y_Q - y_P}{x_Q - x_P},\quad x_R = \lambda^2 - x_P - x_Q,\quad y_R = \lambda(x_P - x_R) - y_P`)}</div>
      <p>점을 자기 자신과 더할 때는 접선을 쓴다(λ = 3<i>x</i>²/2<i>y</i>). 수직선은 곡선과 세 번째 점에서 만나지 않으며, 그 합은 0의 역할을 하는 특별한 <b>무한원점</b> <i>O</i>이다.</p>
      <p>이 규칙으로 점들은 <b>군</b>을 이룬다. 덧셈은 결합법칙을 따르고, <i>O</i>는 항등원이며, 각 점 (<i>x</i>, <i>y</i>)에는 역원 (<i>x</i>, −<i>y</i>)가 있다. 점을 자기 자신과 <i>k</i>번 더하면 <b><i>k</i>·<i>P</i></b>가 된다.</p>`,
    cam: { target: [ST.real, 6.6, -1], az: 0, el: 4, dist: 44 }, lit: 'sum', look: {}, scene: 'real',
    fig: "현의 규칙: P + Q",
  },
  {
    kicker: '2.3', title: "유한체 위의 곡선", sub: "같은 규칙, mod p",
    body: `
      <p class="lede">암호에는 정확한 산술이 필요하므로, 곡선을 <b>소수를 법으로</b> 취한다. 소수 <i>p</i>에 대해 <i>x</i>와 <i>y</i>는 0부터 <i>p</i> − 1까지의 정수이고, 같은 덧셈 공식을 mod <i>p</i>로 계산한다.</p>
      <p>그림은 <i>p</i> = ${M.FP}을 쓴다. 곡선 <i>y</i>² ≡ <i>x</i>³ + 7 (mod ${M.FP})에는 점이 ${M.NPTS}개 있고 여기에 <i>O</i>를 더하면 크기 ${M.ORDER}의 군이다. ${M.ORDER}는 소수이므로 <i>O</i>가 아닌 어떤 점도 군 전체를 생성한다. <i>G</i> = ${pt(M.G)}로 잡으면 <i>G</i>, 2<i>G</i>, 3<i>G</i>, …가 모든 점을 방문하고 ${M.GORD}<i>G</i>에서 <i>O</i>로 돌아온다.</p>
      <p><b>개인 키</b>는 수 <i>d</i>이고, <b>공개 키</b>는 <i>Q</i> = <i>d</i>·<i>G</i>이다. 여기서 <i>d</i> = ${M.PRIV}이면 <i>Q</i> = ${pt(M.PUB)}이다. 점프는 무작위처럼 보이며, <i>Q</i>에서 <i>d</i>를 되찾는 것이 <b>이산 로그 문제</b>이다.</p>
      <p>점이 ${M.ORDER}개뿐이면 모든 <i>d</i>를 시도해 볼 수 있다. secp256k1에서는 <i>p</i> = 2<sup>256</sup> − 2<sup>32</sup> − 977이고 군에는 약 ${M.N256_SCI}개의 점이 있다. 알려진 가장 좋은 공격에도 약 2<sup>128</sup>단계가 필요하다. <i>d</i>·<i>G</i>를 앞으로 계산하기는 빠르지만(두 배 하기와 더하기로 점 연산 몇백 번), 거꾸로 가기는 그렇지 않다.</p>`,
    cam: { target: [ST.field, 6.9, -1], az: 0, el: 4, dist: 42 }, lit: 'hops', look: {}, scene: 'field',
    fig: `mod ${M.FP}의 점들 사이를 뛰어다니는 k·G`,
  },
  {
    kicker: '2.4', title: "ECDSA", sub: "서명과 검증, 단계별로",
    body: `
      <p class="lede"><b>타원 곡선 전자 서명 알고리즘</b>은 메시지의 해시 <i>z</i>에 개인 키 <i>d</i>로 서명하며, 매번 새로 만든 비밀 난수인 <b>논스</b> <i>k</i>를 쓴다. 수에 대한 모든 산술은 군의 크기인 <i>n</i>을 법으로 한다.</p>
      <div class="eq">${tex(String.raw`R = k\cdot G,\quad r = x_R \bmod n,\quad s = k^{-1}(z + r\,d) \bmod n`)}</div>
      <p>서명은 쌍 (<i>r</i>, <i>s</i>)이다. 공개 키 <i>Q</i>로 검증하려면 다음을 계산한다.</p>
      <div class="eq">${tex(String.raw`u_1 = z\,s^{-1},\quad u_2 = r\,s^{-1},\quad X = u_1 G + u_2 Q`)}</div>
      <p>그리고 <i>x</i><sub>X</sub> mod <i>n</i> = <i>r</i>이면 받아들인다. <i>u</i><sub>1</sub><i>G</i> + <i>u</i><sub>2</sub><i>dG</i> = <i>s</i><sup>−1</sup>(<i>z</i> + <i>rd</i>)<i>G</i> = <i>kG</i> = <i>R</i>이므로 성립한다.</p>
      <p>그림(<i>n</i> = ${M.n})에서 “${esc(M.MSG)}”의 해시는 <i>z</i> = ${M.SIG.z}이다. <i>d</i> = ${M.PRIV}, <i>k</i> = ${M.NONCE}이면 서명은 (${M.SIG.r}, ${M.SIG.s})이고, 검증하면 <i>X</i> = ${pt(M.VER.X)} = <i>R</i>이 나온다. 같은 서명을 “${esc(M.FORGED)}”에 붙이면 통하지 않는다. 그 <i>z</i>는 ${M.VER_FORGED.z}이고 <i>X</i>는 다른 곳에 떨어진다.</p>`,
    cam: { target: [ST.ecdsa, 3.2, -1], az: 0, el: 6, dist: 60 }, lit: 'working', look: {}, scene: 'ecdsa',
    fig: "ECDSA 서명을 만들고 확인하기",
  },
  {
    kicker: '2.5', title: "논스를 재사용하지 말 것", sub: "서명 두 개, 새어 나간 키 하나",
    body: `
      <p class="lede">ECDSA는 논스만큼만 비밀이 유지된다. 같은 <i>k</i>로 서로 다른 두 메시지에 서명하면 누구나 개인 키를 풀어낼 수 있다.</p>
      <p><i>k</i>가 같으면 <i>R</i>도 같으므로 두 서명이 <i>r</i>을 공유하며, 이것이 단서가 된다. 두 식 <i>s</i><sub>1</sub><i>k</i> = <i>z</i><sub>1</sub> + <i>rd</i>와 <i>s</i><sub>2</sub><i>k</i> = <i>z</i><sub>2</sub> + <i>rd</i>를 빼면 <i>d</i>가 사라진다.</p>
      <div class="eq">${tex(String.raw`k = \frac{z_1 - z_2}{s_1 - s_2},\qquad d = \frac{s_1 k - z_1}{r} \pmod n`)}</div>
      ${pre(M.REUSE_LINES.map(([a, b]) => `${a.padEnd(26)} ${b}`), { r: [M.REUSE_LINES.length - 1] })}
      <p>그림에서 앨리스는 “${esc(M.MSG)}”와 “${esc(M.MSG2)}”에 모두 <i>k</i> = ${M.NONCE}로 서명한다. 대수를 풀면 <i>k</i> = ${M.K_REC}와 <i>d</i> = ${M.D_REC}, 곧 그녀의 진짜 개인 키가 나온다.</p>
      <p>이것은 가정이 아니다. 2010년에 연구자들은 소니가 플레이스테이션 3 소프트웨어에 매번 같은 논스로 서명했음을 보이고 서명 키를 복구했다. 요즘 지갑은 <i>k</i>를 키와 메시지에서 결정적으로 유도하므로(RFC 6979), 서로 다른 메시지에 대해 반복되지 않는다.</p>`,
    cam: { target: [ST.reuse, 2.2, 0], az: 0, el: 16, dist: 52 }, lit: 'recover', look: {}, scene: 'reuse',
    fig: "같은 논스를 두 번 쓰면 키가 드러난다",
  },
  {
    kicker: '2.6', title: "공개 키에서 주소로", sub: "해시하고, 줄이고, 확인한다",
    body: `
      <p class="lede"><b>주소</b>는 공개 키를 해시해서 얻은 짧은 식별자이다. 사람들은 여기로 지불하고, 짝이 되는 개인 키만 여기서 쓸 수 있다.</p>
      ${tbl(["비트코인(레거시 P2PKH)", 'size'], M.BTC_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${i === M.BTC_STEPS.length - 1 ? `최대 ${b}자` : `${b} bytes`}`]))}
      <p>압축된 공개 키는 ${M.PUB_COMPRESSED}바이트이다(전체 점은 ${M.PUB_FULL}바이트). SHA-256 다음 RIPEMD-160으로 해시하면 20바이트의 <b>공개 키 해시</b>가 나온다. 여기에 버전 바이트와 4바이트 <b>체크섬</b>을 붙이고, <b>Base58</b>(모양이 비슷한 0, O, I, l을 뺀 숫자와 글자)로 적는다. 잘못 입력한 주소는 코인을 엉뚱한 곳으로 보내는 대신 체크섬 검사에서 걸린다.</p>
      ${tbl(["이더리움", 'size'], M.ETH_STEPS.map(([a, b, c], i) => [`${esc(a)}: ${esc(c)}`, `${b} ${i === M.ETH_STEPS.length - 1 ? 'characters' : 'bytes'}`]))}
      <p>이더리움은 ${M.ETH_STEPS[0][1]}바이트 공개 키를 Keccak-256으로 해시해 마지막 20바이트를 남기며, <code>0x</code>와 16진수 40자리로 쓴다.</p>
      <p>키를 해시하면 덤이 있다. 소유자가 처음 쓰기 전까지는 공개 키 자체가 체인에 없고 그 해시만 있다.</p>`,
    cam: { target: [ST.addr, 1.2, 1.0], az: -4, el: 50, dist: 84 }, lit: 'btc', look: {}, scene: 'addr',
    fig: "주소로 해시된 공개 키",
  },
  {
    kicker: '2.7', title: "복구 구문", sub: "적어 둘 수 있는 개인 키",
    body: `
      <p class="lede">지갑은 무작위성을 단어 목록으로 바꿔(BIP 39), 지갑 안의 모든 키를 종이에 백업할 수 있게 한다.</p>
      <p>무작위 <b>엔트로피</b> ${M.ENT}비트에서 시작한다. 체크섬을 붙인다. 엔트로피의 SHA-256 중 처음 ${M.CS}비트(${M.ENT} ÷ 32)이다. 이 ${M.ENT + M.CS}비트를 ${M.WORD_BITS}비트씩 ${M.WORDS}개 묶음으로 자르고, 각 묶음은 0부터 ${M.WORDLIST - 1}까지의 수로서 ${M.WORDLIST}개로 이루어진 고정된 목록에서 단어 하나를 고른다.</p>
      ${pre([`entropy   ${M.ENT_HEX}`, `checksum  ${M.CHECK_BITS}`, `indices   ${M.WORD_IDX.join(' ')}`], { r: [1] })}
      <p>그림의 예는(만들어 낸 것이며 누구의 지갑도 아니다) 위의 단어 인덱스를 준다. 엔트로피 256비트에 체크섬 8비트를 더하면 대신 24개 단어가 된다.</p>
      <p>구문은 시드로 바뀌고(SHA-512를 쓴 PBKDF2, 2,048라운드), 시드는 지갑에 필요한 만큼의 개인 키가 된다. 구문을 본 사람은 그 모든 키를 통제하므로, 구문은 웹사이트에 절대 입력하지 않는다.</p>`,
    cam: { target: [ST.seed, 0.4, -0.6], az: -4, el: 50, dist: 46 }, lit: 'checksum', look: {}, scene: 'seed',
    fig: `${M.ENT}비트와 체크섬, ${M.WORDS}개 단어로 잘림`,
  },
];

export const PLATES = {
  privkey: { text: `개인 키: 1과 n − 1 사이의 무작위 수. 이것을 아는 사람이 계정을 통제한다.`, facts: () => [['size', `${M.KEY_BYTES * 8} bits`], ["공유 대상", 'nobody']] },
  pubkey: { text: "공개 키: 개인 키에 생성점을 곱한 것. 공개해도 안전하다.", facts: () => [['compressed', `${M.PUB_COMPRESSED} bytes`], ['full', `${M.PUB_FULL} bytes`]] },
  signer: { text: "서명: 메시지의 해시와 개인 키(그리고 비밀 논스)가 서명을 만든다.", facts: () => [['message', esc(M.MSG)]] },
  verifier: { text: "검증: 메시지, 서명, 공개 키를 가진 누구나 확인할 수 있다.", facts: s => [['status', M.pairAt(at(s, 'pair')).check > 0.9 ? 'valid' : 'waiting']] },
  realcurve: { text: `실수 위의 y² = x³ + ${M.B}: 유한체 버전이 바탕으로 삼는 모양.`, facts: () => [['a', 0], ['b', M.B]] },
  chord: { text: "곡선 위 두 점을 지나는 직선은 곡선과 정확히 한 점 더 만난다.", facts: s => [["기울기 λ", M.realAt(at(s, 'real')).l.toFixed(3)]] },
  pq: { text: "더해지는 두 점.", facts: s => { const r = M.realAt(at(s, 'real')); return [['P', `(${r.P[0].toFixed(2)}, ${r.P[1].toFixed(2)})`], ['Q', `(${r.Q[0].toFixed(2)}, ${r.Q[1].toFixed(2)})`]]; } },
  sum: { text: "P + Q: 직선 위의 세 번째 점을 x축에 대해 대칭 이동한 것.", facts: s => { const r = M.realAt(at(s, 'real')); return [["P + Q", `(${r.sum[0].toFixed(2)}, ${r.sum[1].toFixed(2)})`]]; } },
  points: { text: `y² ≡ x³ + 7 (mod ${M.FP})을 만족하는 모든 (x, y).`, facts: () => [['points', M.NPTS], ["군의 크기", `${M.ORDER}(O 포함)`]] },
  gen: { text: "생성점: 모두가 같은 것을 쓴다. 그 배수들이 군 전체를 훑는다.", facts: () => [['G', pt(M.G)], ['order', M.GORD]] },
  hops: { text: "k·G를 반복 덧셈으로 만든다. 각 점프는 앞의 것과 무관해 보이는 곳에 떨어진다.", facts: s => { const k = M.fieldAt(at(s, 'field')).k; return [['k', k], ['k·G', pt(M.MULTS[k])]]; } },
  pubpt: { text: "공개 키 Q = d·G. Q에서 d를 찾는 것이 이산 로그 문제이다.", facts: () => [["d (비밀)", M.PRIV], ['Q', pt(M.PUB)]] },
  working: { text: "장난감 곡선 위의 ECDSA: 아래의 모든 수는 mod n으로 계산된다.", facts: () => [['n', M.n], ['z', M.SIG.z], ["(r, s)", `(${M.SIG.r}, ${M.SIG.s})`]] },
  sigpts: { text: "관련된 점들: G, 공개 키 Q, 논스 점 R, 그리고 R과 같아야 하는 검증자의 X.", facts: () => [['R', pt(M.SIG.R)], ['X', pt(M.VER.X)]] },
  sigtok: { text: "트랜잭션과 함께 가는 서명.", facts: () => [['r', M.SIG.r], ['s', M.SIG.s]] },
  twosigs: { text: "같은 키가 같은 논스로 한 두 서명: 똑같은 r이 단서가 된다.", facts: () => [["r, 둘 다", M.SIG.r], ["s₁, s₂", `${M.SIG.s}, ${M.SIG2.s}`]] },
  recover: { text: "k와 d에 대한 두 일차 방정식을 mod n으로 푼다.", facts: () => [['k', M.K_REC], ['d', M.D_REC]] },
  leaked: { text: "공개된 데이터에서 복구한 개인 키. 이 키가 통제하는 모든 코인을 이제 가져갈 수 있다.", facts: () => [['d', M.D_REC]] },
  btc: { text: "비트코인의 레거시 주소: SHA-256, RIPEMD-160, 버전 바이트, 체크섬, Base58.", facts: () => M.BTC_STEPS.map(([a, b]) => [esc(a), b]) },
  eth: { text: "이더리움의 주소: 공개 키의 Keccak-256 해시 중 마지막 20바이트.", facts: () => M.ETH_STEPS.map(([a, b]) => [esc(a), b]) },
  entropy: { text: `무작위 ${M.ENT}비트: 나머지 모든 것이 여기서 유도되는 비밀.`, facts: () => [['hex', M.ENT_HEX.slice(0, 16) + '…']] },
  checksum: { text: `SHA-256(엔트로피)의 처음 ${M.CS}비트: 잘못 입력한 단어는 대개 걸러진다.`, facts: () => [['bits', M.CHECK_BITS]] },
  words: { text: `${M.WORD_BITS}비트씩 ${M.WORDS}개 묶음, 각각 ${M.WORDLIST}개 목록에서 단어 하나를 가리키는 인덱스.`, facts: s => [['shown', `${M.seedAt(at(s, 'seed')).words} of ${M.WORDS}`]] },
};
