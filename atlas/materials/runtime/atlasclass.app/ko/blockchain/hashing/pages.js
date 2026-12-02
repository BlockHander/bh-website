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
    kicker: "1장", title: "해시 함수", sub: "모든 데이터의 지문",
    body: `
      <p class="lede"><b>암호학적 해시 함수</b>는 어떤 길이의 입력이든 받아 짧고 길이가 고정된 출력, 즉 <b>다이제스트</b>를 돌려준다. 모든 블록체인이 이것 위에 세워져 있다.</p>
      <p>비트코인은 미국 국립표준기술연구소(NIST)가 2001년에 발표하고 2002년에 FIPS 180-2로 표준화한 <b>SHA-256</b>을 쓴다. 다이제스트는 언제나 ${M.DIGEST_BITS}비트이며, 16진수 ${M.HEX_DIGITS}자리로 쓴다(한 자리가 4비트).</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>두 입력은 대문자 하나만 다른데, 다이제스트는 눈에 보이는 공통점이 없다. 5바이트짜리 단어와 ${M.bytesOf(M.INPUTS[2])}바이트짜리 결제 메모가 모두 ${M.DIGEST_BITS}비트로 나온다.</p>
      <p>이 장은 해시 함수를 쓸모 있게 만드는 것을 다룬다. 무엇을 어렵게 만들어야 하는지(1.1), 얼마나 어려워야 하는지(1.2), SHA-256이 내부에서 어떻게 작동하는지(1.3), 그리고 모든 블록체인이 이것으로 만드는 세 구조인 <b>해시 포인터</b>(1.4), <b>머클 트리</b>(1.5), <b>커밋먼트</b>(1.6)이다.</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "메시지가 SHA-256으로 들어가 다이제스트가 나온다",
  },
  {
    kicker: '1.1', title: "해시가 보장해야 하는 것", sub: "결정적이고, 빠르고, 거꾸로 돌리기 어렵다",
    body: `
      <p class="lede">해시 함수는 <b>결정적</b>이고(같은 입력은 항상 같은 다이제스트를 준다) 계산이 <b>빠르다</b>. 암호학적 해시 함수는 어려워야 하는 세 가지를 더한다.</p>
      ${tbl(['property', "찾기 어려운 것…"], [
        ["<b>원상 저항성</b>", "주어진 다이제스트 <i>h</i>를 갖는 아무 입력"],
        ["<b>제2 원상 저항성</b>", "주어진 입력과 같은 다이제스트를 갖는 다른 입력"],
        ["<b>충돌 저항성</b>", "같은 다이제스트를 갖는 서로 다른 두 입력"]])}
      <p>충돌은 반드시 존재한다. 입력은 무한히 많고 다이제스트는 2<sup>${M.DIGEST_BITS}</sup>개뿐이다. 보장되는 것은 아무도 충돌을 <i>찾을</i> 수 없다는 점이다.</p>
      <p>좋은 해시는 <b>눈사태 효과</b>도 보인다. 입력의 비트 하나를 바꾸면 출력의 각 비트가 2분의 1의 확률로 뒤집힌다. 그림에서 “${esc(M.AV[0])}”와 “${esc(M.AV[1])}”는 한 글자가 다르고, 다이제스트는 <b>${M.DIGEST_BITS}비트 중 ${M.AV_FLIP}비트</b>가 다르다. 기대되는 ${M.DIGEST_BITS / 2}에 가깝다.</p>
      <p>그래서 다이제스트는 지문으로 쓰인다. 입력의 어느 부분이 바뀌었는지는 드러내지 않고, 무언가 바뀌었다는 사실만 알려 준다.</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "한 글자가 바뀌고, 비트의 절반이 뒤집혔다",
  },
  {
    kicker: '1.2', title: "얼마나 어려워야 어려운 것인가?", sub: "무차별 대입과 생일 한계",
    body: `
      <p class="lede">이상적인 <i>n</i>비트 해시에 대한 최선의 공격은 입력을 무작위로 시도하는 것이다.</p>
      <p>주어진 다이제스트 하나(원상)를 맞히려면 약 2<sup><i>n</i></sup>번의 시도가 든다. SHA-256에서는 2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup>이다. 충돌하는 <i>아무</i> 두 입력을 찾는 데는 약 2<sup><i>n</i>/2</sup>이면 된다. 새 다이제스트가 앞의 어느 것과도 일치할 수 있기 때문이다. 이것이 <b>생일 한계</b>이다.</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p><i>N</i> = 365개의 생일에서는 ${M.HALF_DAYS}명이면 두 사람이 생일이 같을 확률이 2분의 1보다 높아진다. 그림은 장난감 해시, 즉 SHA-256의 처음 ${M.TOY_BITS}비트(<i>N</i> = ${n0(M.TOY_N)})를 쓴다. 확률은 <i>k</i> = ${M.HALF_TOY}에서 2분의 1을 넘고, 이는 약 1.18√<i>N</i>이다. “tx 0”, “tx 1”, …을 해시했더니 ${FC.tries}번째 시도에서 첫 실제 충돌이 나왔다. “tx ${FC.a}”와 “tx ${FC.b}”가 모두 <code>${FC.h}</code>로 시작한다.</p>
      <p>SHA-256에서는 √<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup>번의 시도가 필요하며, 어떤 컴퓨터로도 불가능하다. 더 약한 해시는 무너졌다. 첫 SHA-1 충돌은 2017년에 공개되었고, SHA-1은 이제 서명에 신뢰받지 못한다.</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "출력이 쌓일수록 충돌 확률",
  },
  {
    kicker: '1.3', title: "SHA-256 내부", sub: "패딩, 블록, 체이닝 값",
    body: `
      <p class="lede">SHA-256은 입력을 <b>${M.BLOCK_BITS}비트 블록</b>으로 읽는다. 먼저 메시지를 <b>패딩</b>한다. 1비트 하나, 그다음 0들, 그다음 64비트 수로 쓴 메시지 길이를 붙여, 전체가 블록의 정수배가 되게 한다.</p>
      <p>그림의 메시지는 ${M.LONG_BYTES}바이트이다. 패딩(${M.PAD_BYTES}바이트)을 더하면 64바이트 블록 ${M.LONG_BLOCKS}개를 채운다.</p>
      <p>32비트 워드 여덟 개로 된 <b>체이닝 값</b>이 고정 상수 <i>H</i><sub>0</sub>에서 시작한다. <b>압축 함수</b>가 덧셈, 회전, 비트 논리 연산으로 이루어진 ${M.ROUNDS}라운드에 걸쳐 블록 하나를 여기에 섞고, 결과를 다음으로 넘긴다. 마지막 체이닝 값이 다이제스트이다.</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>이 설계(머클–담고르)에서는 거대한 파일의 해시도 한 번에 블록 하나와 체이닝 값 하나만큼의 메모리면 된다. 비트코인은 블록 헤더와 트랜잭션 ID에 SHA-256의 SHA-256, 즉 두 번 해시한다.</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "체이닝 값으로 접히는 블록들",
  },
  {
    kicker: '1.4', title: "해시 포인터", sub: "어떤 수정이든 드러내는 체인",
    body: `
      <p class="lede"><b>해시 포인터</b>는 데이터에 대한 참조와 그 데이터의 해시를 함께 담은 것이다. 이를 따라가면 포인터가 만들어진 뒤 데이터가 바뀌지 않았는지 확인할 수 있다.</p>
      <p>기록들을 해시 포인터로 이으면 <b>해시 체인</b>이 된다. 각 기록은 앞 기록의 해시를 저장하고, 자기 해시는 그 저장된 값까지 포함해 계산된다. 그림은 기록 ${M.RECORDS.length}개를 체인으로 잇는다.</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  이전 ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} 해시 ${M.CHAIN[i].slice(0, 8)}`))}
      <p>이제 누군가 기록 ${M.TAMPER.k + 1}을 “${esc(M.TAMPER.to)}”로 고친다. 그 해시가 바뀌므로 기록 ${M.brokenLink + 1}에 저장된 포인터가 더는 맞지 않는다. 수정을 숨기려면 위조자는 이후의 모든 기록도 가장 최신 것까지 다시 써야 한다.</p>
      <p>그래서 <b>가장 최근의 해시</b>만 기억하는 사람도 기록 어디에서든 변경을 알아챌 수 있다. 스튜어트 하버와 W. 스콧 스토르네타는 1991년에 이것으로 문서에 타임스탬프를 찍었다. 블록체인은 블록의 해시 체인이다.</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "수정하면 다음 포인터가 끊어진다",
  },
  {
    kicker: '1.5', title: "머클 트리", sub: "많은 트랜잭션에 해시 하나, 그리고 짧은 증명",
    body: `
      <p class="lede"><b>머클 트리</b>(랄프 머클, 1979)는 많은 항목을 해시 하나로 만든다. 각 항목을 해시해 잎을 얻고, 잎을 둘씩 짝지어 해시하고, 그 해시들을 다시 둘씩 해시하며 올라가 하나의 <b>머클 루트</b>에 이른다.</p>
      <p>그림의 트리는 트랜잭션 ${M.TXS.length}개를 ${M.DEPTH}개 레벨에 담고 있으며, 루트는 <code>${M.ROOT.slice(0, 12)}</code>로 시작한다. 트랜잭션 하나라도 바꾸면 루트가 바뀐다. (한 레벨의 해시 수가 홀수이면 비트코인은 마지막 것을 자기 자신과 짝짓는다.)</p>
      <p>“${esc(M.TXS[M.PROVE])}”가 트리에 있음을 증명하려면 <b>각 레벨의 형제 해시</b>만 보내면 된다. 해시 ${M.PROOF.length}개이다. 검증자는 트랜잭션을 해시하고, 형제 해시와 차례로 결합한 뒤, 결과를 이미 신뢰하는 루트와 비교한다. 여기서는 일치한다.</p>
      ${tbl(['transactions', "증명에 든 해시"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>증명의 크기는 항목 수의 log<sub>2</sub>에 비례해 커진다. 라이트 지갑은 블록 헤더(각각 머클 루트를 담고 있다)만 보관하고 이런 짧은 증명을 요청한다. 비트코인 백서의 <b>간소화된 결제 검증</b>이다.</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "머클 트리와 해시 세 개짜리 증명",
  },
  {
    kicker: '1.6', title: "커밋먼트", sub: "지금 값을 봉인하고, 나중에 연다",
    body: `
      <p class="lede"><b>커밋먼트</b>를 쓰면 값을 보여 주지 않고 지금 확정해 두었다가, 나중에 그 값이 무엇이었는지 증명할 수 있다. <i>c</i> = H(솔트 ‖ 값)를 게시하고, 나중에 솔트와 값을 공개하면 누구나 다시 해시해 비교할 수 있다.</p>
      <p>커밋먼트는 <b>은닉성</b>(<i>c</i>가 값에 대해 아무것도 드러내지 않음)과 <b>구속성</b>(다른 값으로 열 수 없음)을 가져야 한다. 구속성은 충돌 저항성에서 나온다. 은닉성에는 <b>무작위 솔트</b>가 필요하다. 솔트가 없으면 누구나 “heads”와 “tails”를 해시해 어느 쪽이 일치하는지 볼 수 있다.</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   게시됨`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>그림에서 커밋하는 사람은 “${M.COMMIT.guess}”를 솔트 <code>${M.COMMIT.salt}</code>로 봉인해 해시를 게시하고, 나중에 둘 다 공개한다. 검증자가 다시 해시한 값이 일치한다.</p>
      <p>관련된 성질인 <b>퍼즐 친화성</b>은, 해시가 목표 범위에 들어가는 입력을 찾는 데 많이 시도해 보는 것 말고는 지름길이 없다는 뜻이다. 작업 증명이 바로 이것에 기대고 있다(4장).</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "솔트가 들어간 커밋먼트, 게시된 뒤 열린다",
  },
];

export const PLATES = {
  input: { text: "어떤 데이터든 된다. 텍스트, 파일, 트랜잭션. 해시 함수는 이를 바이트로 읽는다.", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256: 결정적이고 빠르며, 출력이 무작위처럼 보이도록 만들어졌다.", facts: () => [["블록 크기", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "다이제스트, 입력의 지문. 입력이 조금만 바뀌어도 완전히 달라진다.", facts: s => [["다이제스트 시작 부분", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "두 다이제스트의 256비트를 하나씩 비교한 것. 빨간 비트는 서로 다르다.", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["전체 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "한 글자만 다른 두 메시지.", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `${M.TOY_BITS}비트 해시의 출력 n개 중 적어도 둘이 같을 확률.`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "확률이 2분의 1을 넘는 지점: 가능한 출력 수의 제곱근의 약 1.18배.", facts: () => [['N', n0(M.TOY_N)], ["½이 되는 n", M.HALF_TOY]] },
  first: { text: "“tx 0”, “tx 1”, …을 해시하고 처음 16비트만 남겨서 찾은 실제 충돌.", facts: () => [['inputs', `tx ${FC.a}, tx ${FC.b}`], ["공유한 16비트", FC.h], ['tries', FC.tries]] },
  blocks: { text: "패딩된 메시지: 1비트, 0들, 64비트 수로 쓴 길이.", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `압축 함수: ${M.ROUNDS}라운드 동안 ${M.BLOCK_BITS}비트 블록 하나를 체이닝 값에 섞는다.`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "블록에서 블록으로 전달되는 32비트 워드 여덟 개. 고정 상수 H₀에서 시작하며, 마지막 것이 다이제스트이다.", facts: () => [["H₀ 시작 부분", M.LONG_CHAIN[0].slice(0, 16)], ["다이제스트 시작 부분", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "각 기록은 자기 데이터와 앞 기록의 해시를 담고, 자기 해시는 둘 다를 포함한다.", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "해시 포인터: 앞 기록이 어디에 있는지, 그 해시가 무엇이었는지.", facts: () => [["최신 해시", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "나중에 가한 수정. 이 기록의 해시가 바뀌므로 다음 기록의 포인터가 끊어진다.", facts: () => [["수정 후 값", esc(M.TAMPER.to)], ["새 해시 시작 부분", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "각각 해시된 트랜잭션들: 트리의 잎.", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "각 노드는 두 자식을 이어 붙인 것의 해시이다.", facts: () => [['levels', M.DEPTH]] },
  root: { text: "머클 루트: 트랜잭션 중 하나라도 바뀌면 달라지는 해시 하나. 비트코인은 이것을 블록 헤더에 넣는다.", facts: () => [["루트 시작 부분", M.ROOT.slice(0, 16)]] },
  proof: { text: "트랜잭션 하나의 증명: 레벨마다 형제 해시 하나. 위로 올라가며 다시 해시해 루트와 비교한다.", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["보낸 해시", M.PROOF.length], ['result', M.PROOF_OK ? "루트와 일치한다" : "일치하지 않는다"]] },
  committer: { text: "커밋하는 사람은 공개할 때까지 추측값과 무작위 솔트를 비밀로 한다.", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "커밋먼트: H(솔트 + 추측값). 은닉성(솔트 덕분)과 구속성(충돌 저항성 덕분)을 갖는다.", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "검증자는 커밋먼트를 쥐고 있다가, 공개 후 솔트 + 추측값을 다시 해시해 확인한다.", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "공개를 기다리는 중"]] },
};
