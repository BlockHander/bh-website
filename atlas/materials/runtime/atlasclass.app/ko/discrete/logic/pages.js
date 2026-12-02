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
    kicker: "1장", title: "논리", sub: "참 또는 거짓인 명제들과 그것이 결합하는 방식",
    body: `
      <p class="lede">모든 증명, 모든 프로그램의 <code>if</code>, 모든 데이터베이스 질의는 같은 작은 장치에 바탕을 둡니다. 참이거나 거짓인 명제를 <i>그리고</i>, <i>또는</i>, <i>아니다</i>로 잇는 장치입니다.</p>
      <p>그림에서 <i>p</i>와 <i>q</i>는 두 명제입니다. 각각 참(T) 또는 거짓(F)이 될 수 있으므로 경우는 2 × 2 = ${M.ROWS2.length}가지입니다. 위쪽 램프는 <i>p</i> ∧ <i>q</i>(“<i>p</i> 그리고 <i>q</i>”)를 나타내며 둘 다 참일 때만 켜집니다. 아래쪽 램프는 <i>p</i> ∨ <i>q</i>(“<i>p</i> 또는 <i>q</i>”)를 나타내며 적어도 하나가 참이면 켜집니다.</p>
      <p>컴퓨터 회로가 하는 계산도 이와 같습니다. 직렬로 연결한 두 스위치는 <i>and</i>처럼, 병렬로 연결한 두 스위치는 <i>or</i>처럼 동작합니다. 조지 불은 1854년에 이를 대수로 적었고, 클로드 섀넌은 1937년 석사 학위 논문에서 계전기 회로가 이를 따른다는 것을 보였습니다.</p>
      <p>이 장에서는 이산수학의 언어를 쌓아 갑니다. 명제와 논리 연결사(1.1), 조건명제(1.2), 동치인 명제(1.3), 술어와 한정기호(1.4), 논증을 타당하게 만드는 규칙(1.5)입니다. 2장에서는 이것들로 증명을 씁니다.</p>`,
    cam: cam('open'), lit: 'lamps', look: {}, scene: 'open',
    fig: "논리곱과 논리합",
  },
  {
    kicker: '1.1', title: "명제와 논리 연결사", sub: "부정, 논리곱, 논리합, 배타적 논리합",
    body: `
      <p class="lede"><b>명제</b>는 참이거나 거짓이되, 둘 다는 아닌 평서문입니다.</p>
      ${tbl(['sentence', "명제일까?"], M.STATEMENTS)}
      <p><b>논리 연결사</b>는 더 단순한 명제로 합성명제를 만듭니다. 각각은 참과 거짓의 모든 조합마다 한 행씩 있는 <b>진리표</b>로 정의됩니다.</p>
      <ul>
        <li><b>부정</b> ¬<i>p</i>, “<i>p</i>가 아니다”: <i>p</i>가 거짓일 때만 참입니다.</li>
        <li><b>논리곱</b> <i>p</i> ∧ <i>q</i>, “<i>p</i> 그리고 <i>q</i>”: 둘 다 참일 때만 참입니다.</li>
        <li><b>논리합</b> <i>p</i> ∨ <i>q</i>, “<i>p</i> 또는 <i>q</i>”: 적어도 하나가 참이면 참입니다(<i>포괄적</i> 또는).</li>
        <li><b>배타적 논리합</b> <i>p</i> ⊕ <i>q</i>: 정확히 하나만 참일 때 참입니다.</li>
      </ul>
      ${truth(M.COLS)}
      <p>일상 언어에서 “또는”은 배타적인 경우가 많습니다(“수프 또는 샐러드”). 수학과 코드(<code>||</code>)에서는 달리 말하지 않으면 “또는”이 포괄적입니다.</p>`,
    cam: cam('table'), lit: 'tableTable', look: {}, scene: 'table',
    fig: "진리표를 한 행씩",
  },
  {
    kicker: '1.2', title: "조건명제", sub: "p이면 q이다",
    body: `
      <p class="lede"><b>조건명제</b> <i>p</i> → <i>q</i>(“<i>p</i>이면 <i>q</i>이다”)는 일종의 약속입니다. <i>p</i>가 참이고 <i>q</i>가 거짓일 때만 약속이 깨집니다.</p>
      <p>“비가 오면 땅이 젖는다”를 봅시다. 비가 오는데 땅이 마르면 약속이 깨집니다. 비가 오지 않으면 약속은 시험대에 오르지 않으므로, 땅이 어떻든 조건명제는 참으로 칩니다. 이를 <b>공허하게 참</b>이라고 합니다. <i>p</i>는 <b>가정</b>, <i>q</i>는 <b>결론</b>입니다.</p>
      ${truth(M.COND)}
      <p>자리를 바꾸거나 부정해서 세 가지 관련 명제가 나옵니다.</p>
      <ul>
        <li><b>역</b> <i>q</i> → <i>p</i>: “땅이 젖었으면 비가 왔다”</li>
        <li><b>이</b> ¬<i>p</i> → ¬<i>q</i>: “비가 오지 않으면 땅이 젖지 않는다”</li>
        <li><b>대우</b> ¬<i>q</i> → ¬<i>p</i>: “땅이 젖지 않았으면 비가 오지 않았다”</li>
      </ul>
      <p>표를 보면 대우의 열은 조건명제의 열과 같으므로 둘은 언제나 일치합니다. 역은 그렇지 않습니다. 스프링클러가 땅을 적실 수 있기 때문입니다. (역과 이는 서로의 대우이므로 서로 일치합니다.)</p>
      <p><b>쌍조건명제</b> <i>p</i> ↔ <i>q</i>, “<i>p</i>일 필요충분조건은 <i>q</i>이다”는 (<i>p</i> → <i>q</i>) ∧ (<i>q</i> → <i>p</i>)이며, <i>p</i>와 <i>q</i>의 진리값이 같을 때만 참입니다.</p>`,
    cam: cam('cond', { dy: -0.8 }), lit: 'condTable', look: {}, scene: 'cond',
    fig: "조건명제와 대우",
  },
  {
    kicker: '1.3', title: "논리적 동치", sub: "말은 달라도 진리표는 같다",
    body: `
      <p class="lede">두 합성명제의 진리표 모든 행에서 진리값이 같으면 두 명제는 <b>논리적으로 동치</b>이며 ≡로 씁니다.</p>
      <p><b>드모르간의 법칙</b>은 부정이 <i>그리고</i>와 <i>또는</i>을 지나는 방식을 알려 줍니다. 부정은 각각을 뒤집습니다.</p>
      ${truth(M.DEM)}
      <p>따라서 ¬(<i>p</i> ∧ <i>q</i>) ≡ ¬<i>p</i> ∨ ¬<i>q</i>이고, ¬(<i>p</i> ∨ <i>q</i>) ≡ ¬<i>p</i> ∧ ¬<i>q</i>입니다. “배고프고 피곤한 것은 아니다”는 “배고프지 않거나 피곤하지 않다”라는 뜻입니다. 코드에서 <code>!(a &amp;&amp; b)</code>는 <code>!a || !b</code>입니다.</p>
      <p>모든 행에서 참인 합성명제는 <b>항진명제</b>, 모든 행에서 거짓이면 <b>모순명제</b>, 그 밖의 것은 <b>우연명제</b>입니다.</p>
      ${tbl(['proposition', 'kind'], M.TAUT)}
      <p>변수가 <i>n</i>개인 진리표는 변수마다 경우가 두 배가 되므로 행이 2<sup><i>n</i></sup>개입니다.</p>
      ${tbl(['variables', ...M.ROWCOUNT.map(r => r[0])], [['rows', ...M.ROWCOUNT.map(r => r[1])]])}
      <p>이렇게 두 배씩 늘어나므로 표는 금방 쓰기 어려워집니다. 그래서 대신 동치를 이용해 명제를 단계적으로 바꿔 씁니다(대수에서 식을 바꿔 쓰는 것과 비슷합니다). 두 가지가 더 있습니다. <b>분배법칙</b> <i>p</i> ∧ (<i>q</i> ∨ <i>r</i>) ≡ (<i>p</i> ∧ <i>q</i>) ∨ (<i>p</i> ∧ <i>r</i>)와, 조건명제를 <i>또는</i>으로 나타낸 <i>p</i> → <i>q</i> ≡ ¬<i>p</i> ∨ <i>q</i>입니다.</p>`,
    cam: cam('equiv', { dy: -0.4 }), lit: 'equivTable', look: {}, scene: 'equiv',
    fig: "드모르간의 법칙",
  },
  {
    kicker: '1.4', title: "술어와 한정기호", sub: "모든, 존재한다",
    body: `
      <p class="lede">“<i>x</i>는 소수이다”는 명제가 아닙니다. 참인지가 <i>x</i>에 따라 달라지기 때문입니다. 이것은 <b>술어</b> <i>Q</i>(<i>x</i>)이며, <b>정의역</b>에서 <i>x</i>를 고르면 명제가 됩니다.</p>
      <p>한정기호는 술어를 정의역 전체에 대한 명제로 바꿉니다.</p>
      <ul>
        <li><b>전칭 한정기호</b> ∀<i>x</i> <i>P</i>(<i>x</i>), “모든 <i>x</i>에 대해 <i>P</i>(<i>x</i>)”: 모든 원소가 <i>P</i>를 만족하면 참입니다.</li>
        <li><b>존재 한정기호</b> ∃<i>x</i> <i>P</i>(<i>x</i>), “<i>P</i>(<i>x</i>)인 <i>x</i>가 존재한다”: 적어도 하나가 만족하면 참입니다.</li>
      </ul>
      <p>그림에서 정의역은 {${M.DOMAIN.join(', ')}}입니다. 모든 원소가 <i>x</i>² ≥ <i>x</i>를 만족하므로 ∀<i>x</i> <i>P</i>(<i>x</i>)는 참입니다. 정의역의 소수는 ${M.PRIMES_IN.join(', ')}이므로 ∃<i>x</i> <i>Q</i>(<i>x</i>)는 참이고, <b>증거 원소</b>는 ${M.witness(M.PREDS[1][1])}입니다. 그러나 ∀<i>x</i> <i>Q</i>(<i>x</i>)는 거짓입니다. ${M.counter(M.PREDS[1][1])}은 소수가 아니며, 이것이 <b>반례</b>입니다.</p>
      <p>반례 하나면 전칭 명제를 반증할 수 있습니다. 증거 원소 하나면 존재 명제를 증명할 수 있습니다. 무한한 정의역에서 전칭 명제를 증명하려면 예가 아니라 논증이 필요합니다. 그것이 2장입니다.</p>
      <p><b>한정기호의 부정</b>은 한정기호를 뒤집고 부정을 안으로 밀어 넣습니다(한정기호의 드모르간의 법칙).</p>
      ${tbl(['statement', "그 부정"], [["∀<i>x</i> <i>P</i>(<i>x</i>)", "∃<i>x</i> ¬<i>P</i>(<i>x</i>)"], ["∃<i>x</i> <i>P</i>(<i>x</i>)", "∀<i>x</i> ¬<i>P</i>(<i>x</i>)"]])}
      <p>“모든 학생이 합격한 것은 아니다”는 “불합격한 학생이 있다”라는 뜻입니다. 한정기호가 둘이면 <b>순서가 중요합니다</b>. 정수에서 ∀<i>x</i> ∃<i>y</i> (<i>y</i> &gt; <i>x</i>)는 참이지만(모든 수에는 더 큰 수가 있다), ∃<i>y</i> ∀<i>x</i> (<i>y</i> &gt; <i>x</i>)는 거짓입니다(모든 수보다 큰 수는 없다).</p>`,
    cam: cam('quant'), lit: 'domain', look: {}, scene: 'quant',
    fig: "정의역에서 술어 검사하기",
  },
  {
    kicker: '1.5', title: "추론 규칙", sub: "타당한 논증, 그리고 유명한 오류 하나",
    body: `
      <p class="lede"><b>논증</b>은 전제들의 목록과 결론으로 이루어집니다. 전제가 모두 참일 때마다 결론이 반드시 참이면, 즉 진리표에서 모든 전제를 참으로 하면서 결론을 거짓으로 하는 행이 없으면 그 논증은 <b>타당</b>합니다.</p>
      <p>타당한 형식을 <b>추론 규칙</b>이라고 합니다. 그림은 각 규칙을 진리표로 검사합니다.</p>
      ${tbl(['rule', 'premises', 'conclusion', 'valid?'], R.map(r => [r[0], r[1].map(x => x.replace(/([pq])/g, '<i>$1</i>')).join(', '), r[2].replace(/([pq])/g, '<i>$1</i>'), M.valid(r) ? 'yes' : "<b>아니요</b>"]))}
      <p><b>전건 긍정</b>: “비가 오면 땅이 젖는다. 비가 온다. 그러므로 땅이 젖는다.” <b>후건 부정</b>: “땅이 젖지 않았다. 그러므로 비가 오지 않았다.” <b>선언 삼단논법</b>: “<i>p</i> 또는 <i>q</i>이고 <i>p</i>가 아니다. 그러므로 <i>q</i>이다.” 조건명제를 잇는 것도 타당합니다(<b>가언 삼단논법</b>). <i>p</i> → <i>q</i>와 <i>q</i> → <i>r</i>에서 <i>p</i> → <i>r</i>을 결론으로 내며, 진리표의 8개 행이 모두 일치합니다.</p>
      <p><b>후건 긍정</b>은 대표적인 오류입니다. “비가 오면 땅이 젖는다. 땅이 젖었다. 그러므로 비가 왔다.” <i>p</i> = ${TV(M.breaker(R[3])[0])}, <i>q</i> = ${TV(M.breaker(R[3])[1])}인 행(스프링클러가 있고 비는 오지 않음)은 두 전제를 참으로, 결론을 거짓으로 만듭니다. 쌍둥이 오류인 <b>전건 부정</b>(<i>p</i> → <i>q</i>와 ¬<i>p</i>에서 ¬<i>q</i>를 결론으로 냄)도 같은 행에서 실패합니다.</p>
      <p>타당성은 내용이 아니라 형식에 관한 것입니다. 거짓인 전제가 있는 타당한 논증은 거짓인 결론에 이를 수 있습니다. 타당하고 <i>또한</i> 전제가 참인 논증을 <b>건전</b>하다고 합니다.</p>`,
    cam: cam('infer'), lit: 'argument', look: {}, scene: 'infer',
    fig: "논증 검사하기",
  },
];

const at = (s, k) => M.T(s, k);
const rowTxt = (s, k) => { const [p, q] = M.ROWS2[M.rowAt(at(s, k), k)]; return `p ${TV(p)}, q ${TV(q)}`; };
export const PLATES = {
  inputs: { text: "두 명제 p와 q. 각각 참이거나 거짓이므로 합쳐서 네 가지 경우가 있습니다.", facts: s => [['now', rowTxt(s, 'open')]] },
  gates: { text: "논리곱(∧)은 두 입력이 모두 참일 때만 참이고, 논리합(∨)은 적어도 하나가 참이면 참입니다. 회로에서는 직렬 스위치와 병렬 스위치입니다.", facts: () => [["∧가 참인 경우", "4행 중 1행"], ["∨가 참인 경우", "4행 중 3행"]] },
  lamps: { text: "합성명제 p ∧ q와 p ∨ q. 참이면 빨갛게 켜집니다.", facts: s => { const [p, q] = M.ROWS2[M.rowAt(at(s, 'open'), 'open')]; return [["p ∧ q", TV(M.AND(p, q))], ["p ∨ q", TV(M.OR(p, q))]]; } },
  tableTable: { text: "진리표: p와 q의 진리값 조합마다 한 행, 합성명제마다 한 열.", facts: () => [['rows', M.ROWS2.length], ["⊕가 참일 때", "정확히 하나만 참"]] },
  tableRow: { text: "읽고 있는 행: p와 q에 진리값을 하나씩 정한 경우.", facts: s => [['row', rowTxt(s, 'table')]] },
  condTable: { text: "조건명제 p → q는 p가 참이고 q가 거짓일 때만 거짓입니다. 그 대우 ¬q → ¬p는 열이 같고, 역은 같지 않습니다.", facts: () => [["거짓인 행", `p ${TV(M.ROWS2[M.FALSE_ROW][0])}, q ${TV(M.ROWS2[M.FALSE_ROW][1])}`], ["≡ 대우", M.same(M.COND[2][1], M.COND[5][1]) ? 'yes' : 'no'], ["≡ 역", M.same(M.COND[2][1], M.COND[3][1]) ? 'yes' : 'no']] },
  condRow: { text: "읽고 있는 행.", facts: s => [['row', rowTxt(s, 'cond')]] },
  equivTable: { text: "드모르간의 법칙: 부정은 논리곱을 논리합으로, 논리합을 논리곱으로 뒤집습니다. 열이 같으면 동치인 명제입니다.", facts: () => [["¬(p ∧ q)", "≡ ¬p ∨ ¬q"], ["¬(p ∨ q)", "≡ ¬p ∧ ¬q"]] },
  equivRow: { text: "읽고 있는 행.", facts: s => { const [p, q] = M.ROWS2[M.equivAt(at(s, 'equiv')).row]; return [['row', `p ${TV(p)}, q ${TV(q)}`]]; } },
  domain: { text: `두 술어로 검사한 정의역 {${M.DOMAIN.join(', ')}}. 파란색은 술어를 만족하고, 빨간색은 처음으로 나온 반례입니다.`, facts: () => [["∀x P(x)", TV(M.forall(M.PREDS[0][1]))], ["∃x Q(x)", TV(M.exists(M.PREDS[1][1]))], ["∀x Q(x)", TV(M.forall(M.PREDS[1][1]))]] },
  quantPtr: { text: "각 원소를 차례로 검사합니다. 전칭 명제는 모든 원소가 필요하고, 하나라도 실패하면 반증됩니다.", facts: s => { const q = M.quantAt(at(s, 'quant')); return [['testing', q.at >= 0 ? String(M.DOMAIN[q.at]) : '—']]; } },
  argument: { text: "선 위에 전제, 아래에 결론. 파란색: 타당한 규칙. 빨간색: 오류.", facts: s => { const r = M.RULES[M.inferAt(at(s, 'infer')).k]; return [['rule', r[0]], ['valid', M.valid(r) ? 'yes' : 'no']]; } },
  ruleTable: { text: "타당성 검사: 모든 전제가 참인 행을 모두 봅니다. 그 행마다 결론이 참이면 그 논증은 타당합니다.", facts: () => [["검사한 규칙", M.RULES.length]] },
};
