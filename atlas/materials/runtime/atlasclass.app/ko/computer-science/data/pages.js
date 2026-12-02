// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>위치</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>자릿값</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>비트</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>자릿값</th><th>남은 값</th><th>들어가는가?</th><th>비트</th><th>뺀 뒤</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "2장", title: "데이터", sub: "비트, 압축, 정보",
    body: `
      <p class="lede">컴퓨터가 가진 모든 것, 곧 수, 이름, 사진, 노래는 근본적으로 비트의 패턴입니다.</p>
      <p><b>비트</b>(<b>binary digit</b>의 줄임말)는 0 또는 1입니다. 컴퓨팅 장치는 데이터를 <b>디지털</b>로 표현합니다. 어떤 값이든 가장 낮은 수준의 구성 요소는 비트입니다.</p>
      <p>그림은 이진수로 셉니다. 각 타일은 비트 하나이며, 종이 면은 0, 빨간 면은 1이고, 그 아래에 자릿값 ${M.PV(8).join(', ')}이 있습니다. 한 단계마다 1이 더해집니다. 가장 오른쪽 비트가 뒤집히고, 1이 0으로 뒤집히는 곳마다 올림이 한 자리 왼쪽으로 퍼집니다. ${M.toBin(7, 8)}(7)이 ${M.toBin(8, 8)}(8)이 될 때처럼 말입니다.</p>
      <p>프로그램은 데이터 값을 <b>변수</b>에, 항목들의 <b>리스트</b>에, 또는 독립된 <b>상수</b>로 보관하고, 프로시저에 입력으로 넘기고 출력으로 돌려받습니다. 형태가 무엇이든 값은 비트로 저장되며, 프로그램이 이를 사람이 읽을 수 있는 형태로 바꿔 줍니다.</p>
      <p>이 장은 AP Computer Science Principles의 빅 아이디어 2, 데이터로, 객관식 시험의 17–22%를 차지합니다. 이진수(2.1), 데이터 압축(2.2), 데이터에서 정보 추출하기(2.3), 데이터와 프로그램 사용하기(2.4)를 다룹니다.</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "이진수로 세기",
  },
  {
    kicker: '2.1', title: "하나의 패턴, 여러 가지 의미", sub: "비트를 묶어 만든 추상화",
    body: `
      <p class="lede"><b>바이트</b>는 8비트입니다. 바이트 하나만으로는 아무 의미도 없습니다. 그 의미는 그것을 읽는 프로그램이 무엇으로 받아들이느냐에 달려 있습니다.</p>
      <p><b>추상화</b>는 핵심 아이디어에 집중해 복잡성을 줄이는 과정입니다. 당면한 질문과 관계없는 세부 사항은 감추고 관련 있고 유용한 세부 사항은 한데 모아, 추상화는 비트가 아니라 아이디어 자체를 생각하게 해 줍니다.</p>
      <p>비트는 <b>수</b>, <b>문자</b>, <b>색</b> 등(이에 한정되지 않음)의 추상화를 나타내도록 묶입니다. 그림은 한 바이트 <code>${M.BYTE.bits}</code>을 세 가지로 읽습니다.</p>
      <table class="data"><tr><th>읽는 방식</th><th>의미</th></tr>
        <tr><td>이진수</td><td>${M.BYTE.v}</td></tr>
        <tr><td>문자(ASCII와 유니코드 코드 ${M.BYTE.v})</td><td>글자 ${M.BYTE.char}</td></tr>
        <tr><td>픽셀의 밝기, 0(검정)에서 255(흰색)</td><td>어두운 회색</td></tr></table>
      <p>이처럼 <b>같은 비트열이 맥락에 따라 서로 다른 종류의 데이터를 나타낼 수 있습니다</b>. 컬러 이미지는 보통 픽셀마다 이런 수를 세 개 저장하는데, 빨강, 초록, 파랑에 하나씩이며 3바이트, 곧 24비트입니다.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "한 바이트, 세 가지 해석",
  },
  {
    kicker: '2.1', title: "이진수에서 십진수로", sub: "자릿값, 오른쪽 끝을 0으로 번호 매김",
    body: `
      <p class="lede">이진수와 십진수를 비롯한 진법은 데이터를 나타내는 데 쓰입니다. <b>십진수</b>(10진법)는 숫자 0–9만 쓰고, <b>이진수</b>(2진법)는 0과 1만 씁니다.</p>
      <p>십진수에서처럼 숫자의 <b>위치</b>가 그 값을 정합니다. 수의 값은 숫자에 그 위치의 <b>자릿값</b>을 곱한 것입니다. 자릿값은 진법의 밑을 위치만큼 거듭제곱한 값이며, 위치는 <b>가장 오른쪽을 0</b>으로 하여 왼쪽으로 갈수록 1씩 늘어납니다. 십진수에서 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>입니다.</p>
      <p>이진수에서는 각 자리의 값이 오른쪽 자리의 두 배입니다. <code>${B.bits}</code>의 경우는 다음과 같습니다.</p>
      ${b2dTable}
      <p>비트가 1인 자리의 자릿값을 더합니다. ${B.terms.join(' + ')} = <b>${B.v}</b>입니다. 0인 비트는 아무것도 더하지 않습니다. 그림은 왼쪽에서 오른쪽으로 읽으며, 1마다 자릿값이 합계로 떨어집니다.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `십진수로 ${B.bits}`,
  },
  {
    kicker: '2.1', title: "십진수에서 이진수로", sub: "들어가는 가장 큰 자릿값부터 사용",
    body: `
      <p class="lede">양의 정수를 이진수로 쓰려면 가장 큰 자릿값부터 내려가며 구합니다. 자릿값이 남은 값에 들어가면 1을 쓰고 그만큼 빼며, 들어가지 않으면 0을 씁니다.</p>
      <p>${D.v}을 8비트로 나타내면 다음과 같습니다.</p>
      ${d2bTable}
      <p>따라서 ${D.v} = <code>${D.bits}</code>입니다. ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}입니다. 앞쪽의 0은 아무것도 바꾸지 않으므로 <code>${D.bits}</code>과 <code>${D.bits.replace(/^0+/, '')}</code>은 같은 수입니다.</p>
      <p>두 번째 방법은 2로 계속 나누고 나머지를 마지막 것부터 첫 번째 것까지 읽는 것입니다. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} 나머지 ${d.r}`).join('; ')}. 위로 읽으면 <code>${D.div.map(d => d.r).reverse().join('')}</code>입니다.</p>
      <p>그림에서 파란 막대는 ${D.v} 중에서 남은 값입니다. 1마다 막대에서 그 자릿값이 떨어져 나가고 타일이 빨간색이 됩니다.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `이진수로 ${D.v}`,
  },
  {
    kicker: '2.1', title: "n비트, 2ⁿ개의 값", sub: "이진수 비교하기",
    body: `
      <p class="lede">비트 1개로는 패턴이 2가지입니다. 비트가 하나 늘 때마다 개수가 두 배가 됩니다. 기존 패턴마다 앞에 0을 붙인 것과 1을 붙인 것이 생기기 때문입니다. 그래서 <b><i>n</i>비트로는 2<sup><i>n</i></sup>가지 패턴</b>을 만들 수 있습니다.</p>
      <p>그림이 패턴을 만들어 갑니다. ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 비트, ${M.VALUES(1)}`).join('; ')}. 1바이트에는 2<sup>8</sup> = ${M.VALUES(8)}가지 패턴이 있고, 0부터 ${M.VALUES(8) - 1}까지의 정수를 나타냅니다. <i>n</i>비트로 나타낼 수 있는 가장 큰 수는 모두 1인 수, 2<sup><i>n</i></sup> − 1입니다.</p>
      <p>글자 ${N26}개에 각각 고유한 패턴을 주려면 비트가 몇 개 필요할까요? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)}은 모자라고, 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))}은 충분합니다. 답은 <b>${M.bitsFor(N26)}비트</b>입니다.</p>
      <p><b>비교하고 순서 매기기.</b> 두 수의 비트 수를 같게 맞추고(앞에 0을 채움) 왼쪽부터 훑습니다. 처음으로 다른 위치가 결과를 정합니다. 그 위치에 1이 있는 수가 더 큽니다. 그 자릿값 하나가 오른쪽 모든 자리의 합보다 크기 때문입니다(2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code>과 <code>${M.CMP.b}</code>은 위치 ${cmpPos}, 곧 ${2 ** cmpPos}의 자리에서 처음으로 달라지며 첫 번째 수에 1이 있습니다. 그 뒤의 비트가 무엇이든 ${CA} &gt; ${CB}입니다.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "비트가 하나 늘 때마다 패턴이 두 배",
  },
  {
    kicker: '2.1', title: "고정된 비트 수의 한계", sub: "오버플로와 반올림 오차",
    body: `
      <p class="lede">많은 프로그래밍 언어에서 정수는 고정된 수의 비트로 표현됩니다. 이 때문에 정수 값의 범위와 그 값으로 하는 수학 계산이 제한되고, <b>오버플로</b> 같은 오류가 생길 수 있습니다.</p>
      <p>그림의 카운터(가상)는 ${M.REG.bits}비트이므로 0부터 ${M.REG.max}까지를 담습니다. ${M.REG.max}(<code>${M.toBin(M.REG.max, 4)}</code>)에 1을 더하려면 다섯 번째 비트가 필요합니다. 올림이 갈 곳이 없으므로 카운터는 0을 보여 줍니다. 이것이 오버플로입니다.</p>
      <p>다른 언어들은 정수의 크기가 컴퓨터 메모리의 크기로만 제한되는 추상화를 제공합니다. <b>시험 참고 자료에 쓰인 언어가 그중 하나입니다</b>. 그 언어의 정수는 오버플로가 일어나지 않습니다.</p>
      <p>실수(소수 부분이 있는 수)도 고정된 수의 비트로 저장되므로 범위와 그 값으로 하는 계산이 제한되고, <b>반올림 오차</b> 같은 오류가 생길 수 있습니다. <b>어떤 실수는 근삿값으로만 저장됩니다</b>. 소수 부분 비트가 ${M.FRAC.bits}개이면(그림, 가상) 1/${2 ** M.FRAC.bits} = ${M.FRAC.q}의 배수만 존재합니다. ${M.TENTH.x}은 ${M.TENTH.st}(으)로 저장되어 ${M.TENTH.err.toFixed(3)}만큼 차이가 납니다.</p>
      <p>실제 언어는 훨씬 많은 비트를 쓰므로 오차가 훨씬 작지만 없어지지는 않습니다. 많은 언어에서 <code>0.1 + 0.2</code>는 <code>${M.POINT3}</code>(으)로 계산됩니다. 실수의 구체적인 범위 한계는 이 과정과 시험의 범위를 벗어납니다.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "오버플로와 반올림 오차",
  },
  {
    kicker: '2.1', title: "아날로그 데이터의 표본화", sub: "디지털 근삿값",
    body: `
      <p class="lede"><b>아날로그 데이터</b>는 시간에 따라 띄엄띄엄이 아니라 매끄럽게 변하는 값을 가집니다. 음악의 음높이와 크기, 그림의 색, 달리기 선수의 경기 중 위치가 그 예입니다.</p>
      <p>컴퓨터는 비트를 저장하므로 아날로그 데이터를 근삿값으로만 나타낼 수 있습니다. 디지털 데이터로 현실 세계의 아날로그 데이터를 근사하는 것은 <b>추상화</b>의 한 예입니다.</p>
      <p>아날로그 데이터는 <b>표본화</b>로 디지털에서 아주 가깝게 근사할 수 있습니다. 표본화는 아날로그 신호의 값을 일정한 간격으로 측정하는 것이며, 측정한 값을 <b>표본</b>이라고 합니다. 각 표본은 저장에 필요한 정확한 비트를 알아내려고 측정합니다.</p>
      <p>그림은 같은 매끄러운 신호를 두 번 표본화합니다. 먼저 표본 ${PA.n}개를 각각 ${PA.levels}단계(${PA.b}비트) 중 하나로 반올림합니다. ${PA.n} × ${PA.b} = ${PA.total}비트이며, 거친 계단 모양이 됩니다. 다음으로 표본 ${PB.n}개를 ${PB.levels}단계(${PB.b}비트)로 합니다. ${PB.n} × ${PB.b} = ${PB.total}비트이며, 계단이 곡선에 더 가깝게 붙습니다(신호와의 평균 거리가 ${pc(1 - PB.err / PA.err)} 줄어듭니다).</p>
      <p>표본이 많고 표본당 비트가 많을수록 근사가 더 가까워지지만, 저장하거나 보내는 데 더 많은 비트가 듭니다. 아무리 유한한 개수의 표본으로도 정확해질 수는 없습니다.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "매끄러운 신호 표본화",
  },
  {
    kicker: '2.2', title: "무손실 압축", sub: "더 작아지고, 정확히 되돌아옴",
    body: `
      <p class="lede"><b>데이터 압축</b>은 전송하거나 저장하는 데이터의 크기(비트 수)를 줄일 수 있습니다. <b>무손실</b> 알고리즘은 대개 크기를 줄이면서도 원래 데이터를 완전히 복원할 수 있음을 보장합니다.</p>
      <p>그림의 행은 픽셀이 ${R.before}개이고 픽셀당 1바이트이므로 ${R.before}바이트입니다(가상). <b>런 렝스 부호화</b>는 한 색이 이어지는 구간을 개수와 색으로 저장합니다. <code>${R.code}</code>이며, ${R.runs.length}개 구간 × 2바이트 = ${R.after}바이트입니다.</p>
      <p>복호화하면 ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}이(가) 되어 원래 행과 픽셀 하나하나까지 똑같습니다. 잃은 것이 없으므로 <b>비트가 적다고 해서 정보가 적은 것은 아닙니다</b>.</p>
      <p>크기가 줄어드는 정도는 원래 데이터에 있는 <b>중복성의 양</b>과 적용한 <b>압축 알고리즘</b> 두 가지에 모두 달려 있습니다. 같은 색이 길게 이어지면 잘 압축됩니다. 픽셀마다 색이 번갈아 나오는 행(<code>${R.alt.slice(0, 6)}…</code>)은 길이 1인 구간이 ${R.alt.length}개이므로, 부호화하면 ${R.altAfter}바이트가 되어 처음의 ${R.alt.length}바이트보다 커집니다.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "런 렝스 부호화",
  },
  {
    kicker: '2.2', title: "손실 압축", sub: "훨씬 작아지지만 근삿값일 뿐",
    body: `
      <p class="lede"><b>손실</b> 알고리즘은 저장하거나 보내는 비트 수를 크게 줄일 수 있지만, 원래 데이터의 <b>근삿값</b>만 복원할 수 있습니다.</p>
      <p>그림의 픽셀 ${L.v.length}개(가상의 밝기, 픽셀당 1바이트)는 두 개씩 짝지어 평균만 남깁니다. ${L.kept.length}바이트로 크기가 절반입니다. 복호화하면 각 픽셀은 짝의 평균값을 받습니다. ${L.v.length}개 중 ${L.changed}개가 최대 ${L.maxErr}만큼 다르게 돌아옵니다. 회색 유령이 원래 값이며, ${L.kept.length}바이트 안에는 그것을 되돌릴 방법이 없습니다. ${L.v[0]}, ${L.v[1]}의 짝과 ${L.kept[0]}, ${L.kept[0]}의 짝은 둘 다 평균이 ${L.kept[0]}입니다.</p>
      <p>손실 알고리즘은 대개 무손실 알고리즘보다 비트를 <b>더 많이</b> 줄일 수 있습니다. 어느 쪽을 고를지는 상황에 달려 있습니다.</p>
      <table class="data"><tr><th>가장 중요한 것</th><th>보통 선택하는 방식</th></tr>
        <tr><td>품질, 또는 원본을 정확히 복원하는 능력(프로그램 파일, 텍스트 문서)</td><td>무손실</td></tr>
        <tr><td>데이터 크기나 전송 시간을 최소화하는 것(느린 연결에서의 동영상 스트리밍)</td><td>손실</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "픽셀 두 개씩 평균 내기",
  },
  {
    kicker: '2.3', title: "데이터에서 정보로", sub: "패턴과, 그것이 증명하지 못하는 것",
    body: `
      <p class="lede"><b>정보</b>는 데이터에서 뽑아낸 사실과 패턴의 모음입니다. 데이터는 추세를 찾고, 연결 고리를 만들고, 문제를 해결할 기회를 줍니다.</p>
      <p>그림은 해변 마을의 가상의 ${C.n}일을 그립니다. 아이스크림 판매량 대 햇볕에 심하게 탄 사례의 수입니다. 하나가 늘면 다른 하나도 늘어나는 강한 <b>상관관계</b>입니다(상관계수 <i>r</i> = ${C.r.toFixed(2)}, 1이면 완벽한 직선).</p>
      <p>아이스크림이 햇볕 화상을 일으키는 것은 아닙니다. 날들을 기온에 따라 색칠하면 이유가 드러납니다. 더운 날 ${C.hotN}일(빨간색, ${C.hot} °C 이상)에는 아이스크림도 더 많이 팔리고 햇볕도 더 강합니다. <b>데이터에서 발견한 상관관계가 반드시 인과관계가 있음을 뜻하지는 않으며</b>, 관계의 정확한 성질을 이해하려면 추가 연구가 필요합니다.</p>
      <p>여기서는 판매 기록만으로는 그것을 보일 수 없었습니다. 하나의 출처에 결론을 내리는 데 필요한 데이터가 없는 경우가 많으며, 여러 출처의 데이터(판매, 진료소 방문, 날씨 기록)를 <b>결합</b>해야 합니다.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "상관관계가 있다고 인과관계는 아님",
  },
  {
    kicker: '2.3', title: "메타데이터", sub: "데이터에 관한 데이터",
    body: `
      <p class="lede"><b>메타데이터</b>는 데이터에 관한 데이터입니다. 사진이 데이터이고, 그 메타데이터에는 만든 날짜, 파일 크기, 크기(가로세로), 태그가 있을 수 있습니다.</p>
      <p><b>메타데이터를 바꾸거나 지워도 원래 데이터는 바뀌지 않습니다.</b> 그림에서 태그 “노을”을 지워도 ${Mt.w * Mt.h}개의 픽셀 중 어느 것도 바뀌지 않습니다.</p>
      <p>메타데이터는 정보를 <b>찾고, 정리하고, 관리하는</b> 데 쓰입니다. 사진 라이브러리는 픽셀을 하나도 보지 않고 ${Mt.date}에 찍은 사진을 모두, 또는 “해변” 태그가 붙은 사진을 모두 나열할 수 있습니다. 메타데이터는 추가 정보를 제공해 데이터를 더 효과적으로 쓰게 하고, 데이터를 구조화하고 정리할 수 있게 합니다.</p>
      <p>시험에서는 상황이 수집된 데이터와 메타데이터를 주고 무엇을 알아낼 수 있는지 묻습니다. 각 필드가 무엇을 기록하는지 따져 보세요. 날짜와 태그만 있는 라이브러리는 “6월에 찍은 사진이 몇 장인가?”에는 답할 수 있지만 “이 사진은 어디서 찍었나?”에는 답할 수 없습니다. 장소를 기록한 필드가 없기 때문입니다.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "사진과 그 메타데이터",
  },
  {
    kicker: '2.3', title: "데이터 정제", sub: "의미는 바꾸지 않고 형식을 통일",
    body: `
      <p class="lede">데이터 집합은 크기와 관계없이 몇 가지 어려움이 있습니다. 데이터를 <b>정제</b>해야 하고, <b>불완전한</b> 데이터와 <b>유효하지 않은</b> 데이터가 있으며, 여러 데이터 출처를 <b>결합</b>해야 합니다. 데이터를 처리하는 능력은 사용자와 도구의 역량에 달려 있습니다.</p>
      <p>데이터를 어떻게 수집했느냐에 따라 형식이 통일되어 있지 않을 수 있습니다. 사용자가 자유 입력란에 입력하면 줄여 쓰는 방식, 철자, 대소문자가 사용자마다 다릅니다. 그림의 가입 양식(가상)에는 도시 ${Cl.after}곳에 대한 서로 다른 표기가 ${Cl.before}가지 있습니다.</p>
      <p><b>정제</b>는 같은 뜻의 약어, 철자, 대소문자를 모두 같은 단어로 바꿔서 의미는 바꾸지 않고 데이터를 통일합니다. ${Cl.changed}개의 항목이 다시 쓰이고, ${Cl.before}가지 표기가 ${Cl.after}(으)로 바뀝니다. 이제 도시별 가입자 수를 세는 프로그램이 올바르게 셉니다.</p>
      <p>정제로 빠진 것을 만들어 낼 수는 없습니다. 한 행에는 나이가 없고(불완전), 한 행은 ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]}(이)라고 되어 있습니다(유효하지 않음). 이런 행에는 표시를 하여 확인하거나 분석에서 제외하며, 짐작으로 채우지 않습니다.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "자유 입력란이 있는 양식 정제하기",
  },
  {
    kicker: '2.3', title: "편향과 규모", sub: "데이터가 많다고 좋은 데이터는 아님",
    body: `
      <p class="lede"><b>편향</b> 문제는 흔히 수집하는 데이터의 종류나 출처 때문에 생깁니다. <b>단순히 데이터를 더 많이 모은다고 편향이 없어지지는 않습니다.</b></p>
      <p>그림의 여론 조사(가상)는 모집단의 왼쪽 일부에만 닿습니다. 예를 들어 한 웹사이트의 독자입니다. 전체 모집단에서는 ${pc(Bi.pop)}이(가) 빨간색 의견을 가집니다. 응답 ${half}개 뒤에 조사는 ${pc(M.biasShare(half))}(이)라고 하고, ${Bi.max}개 뒤에는 ${pc(M.biasShare(Bi.max))}(이)라고 합니다. 응답이 두 배가 되어도 틀린 그림은 같습니다. 모든 응답이 대표성이 없는 같은 출처에서 오기 때문입니다.</p>
      <p>그래도 크기는 중요합니다. 데이터 집합의 크기는 거기서 뽑아낼 수 있는 정보의 양에 영향을 줍니다. 하지만 <b>큰 데이터 집합은 컴퓨터 한 대로 처리하기 어려워</b> <b>병렬 시스템</b>, 곧 여러 프로세서가 데이터의 일부를 동시에 처리하는 시스템이 필요할 수 있습니다.</p>
      <p>시스템의 <b>확장성</b>은 데이터 집합을 다룰 때 중요한 고려 사항입니다. 시스템의 계산 능력이 데이터 집합을 어떻게 처리하고 저장할 수 있는지에 영향을 주기 때문입니다.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "일부에게만 닿는 여론 조사",
  },
  {
    kicker: '2.4', title: "필터링과 변환", sub: "리스트를 처리하는 프로그램",
    body: `
      <p class="lede">프로그램으로 데이터를 처리해 정보를 얻을 수 있습니다. <b>검색 도구</b>는 정보를 효율적으로 찾는 데 유용하고, <b>데이터 필터링 시스템</b>은 정보를 찾고 데이터의 패턴을 알아보는 데 중요한 도구입니다.</p>
      <p><b>필터링</b>은 조건을 만족하는 요소만 남깁니다. 리스트에서 양수만 남기거나, 밴드에 가입한 학생만 남기는 것이 그 예입니다.</p>
      ${code(M.FILTER_CODE)}
      <p>그림은 이것을 실행하며 지금 실행 중인 줄을 빨간색으로 보여 줍니다. 각 <code>n</code>을 검사하고, <code>n &gt; 0</code>인 것만 추가합니다. <code>positives</code>는 마지막에 ${list(F.out)}이(가) 됩니다. 0은 남지 않습니다. <code>0 &gt; 0</code>이 거짓이기 때문입니다.</p>
      <p><b>변환</b>은 모든 요소를 바꿉니다. 리스트의 모든 요소를 두 배로 하거나, 모든 학생 기록에 학부모 이메일을 추가하는 것이 그 예입니다. 먼저 <code>doubled ← []</code>로 시작하면 다음과 같습니다.</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code>는 마지막에 ${list(F.doubled)}이(가) 됩니다. 통찰은 데이터를 옮기고 변환하는 데서 나올 수 있으며, 프로그램으로 데이터를 변환하면 <b>패턴이 드러날 수 있습니다</b>. 프로그래머는 프로그램으로 데이터를 필터링하고 정제하기도 합니다.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "리스트 필터링",
  },
  {
    kicker: '2.4', title: "결합과 시각화", sub: "여러 수에서 하나의 수, 그리고 차트",
    body: `
      <p class="lede"><b>결합 또는 비교</b>는 많은 값을 하나의 답으로 줄입니다. 수의 리스트를 모두 더하거나, 평점이 가장 높은 학생을 찾는 것이 그 예입니다. <b>시각화</b>는 데이터 집합을 차트, 그래프 같은 시각적 표현으로 보여 줍니다.</p>
      <p>한 동아리가 ${Ch.weeks.length}주 동안의 가입자 수를 기록합니다(가상). <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>출력은 <code>${Ch.total} ${Ch.most}</code>입니다. ${Ch.weeks.length}주 동안 가입자는 모두 ${Ch.total}명이고, 가장 많았던 주에는 ${Ch.most}명입니다. <code>most</code>는 0이 아니라 첫 번째 값인 <code>signups[1]</code>에서 시작하므로, 모든 값이 음수여도 올바르게 동작합니다. 실행되는 동안 그림은 각 주를 막대로 그립니다. 데이터를 읽는 대로 차트가 만들어집니다.</p>
      <p>표, 도표, 글, 그 밖의 시각 도구로 데이터에서 얻은 통찰과 지식을 전달할 수 있습니다. <b>스프레드시트</b> 같은 프로그램은 정보를 효율적으로 정리하고 추세를 찾는 데 도움이 됩니다.</p>
      <p>프로그램은 <b>반복적이고 대화형</b>으로 쓰입니다. 차트를 보고, 새로운 질문을 하고, 다시 필터링하거나 변환합니다. 데이터 출처를 결합하고, 데이터를 <b>군집화</b>(비슷한 항목을 묶기)하고, <b>분류</b>(항목을 범주로 나누기)하는 것은 프로그램으로 데이터에서 통찰과 지식을 얻는 과정의 일부입니다.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "합계, 최댓값, 차트",
  },
];

export const PLATES = {
  rail: { text: "이진수에서는 각 자리의 값이 오른쪽 자리의 두 배입니다. 오른쪽 끝은 2<sup>0</sup> = 1이고, 바이트의 왼쪽 끝은 2<sup>7</sup> = 128입니다.", facts: () => [['places', M.PV(8).join(', ')], ["여덟 개의 합", M.VALUES(8) - 1]] },
  tiles: { text: "비트 여덟 개, 곧 한 바이트입니다. 하나씩 세어 올라가면 가장 오른쪽 비트가 매 단계 뒤집히고, 1이 0으로 바뀌면 다음 자리로 올림이 일어나므로 올림이 왼쪽으로 퍼집니다.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["뒤집힌 비트", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "십진수 값은 비트가 1인 자리의 자릿값을 더한 것입니다. 같은 데이터를 사람이 읽을 수 있게 옮긴 것입니다.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "비트 여덟 개입니다. 패턴만으로는 수인지, 글자인지, 색인지 알 수 없습니다. 그것을 읽는 프로그램이 정합니다.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "이진수 자릿값으로 읽으면 이 바이트는 정수입니다.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "문자 코드는 문자마다 수를 하나씩 줍니다. ASCII와 이를 확장한 유니코드에서 대문자 A의 코드는 65입니다.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "0(검정)에서 255(흰색)까지의 밝기로 읽으면 이 바이트는 회색 픽셀 하나입니다. 컬러 픽셀은 보통 빨강, 초록, 파랑의 3바이트를 씁니다.", facts: () => [['brightness', `255 중 ${M.BYTE.v}`]] },
  b2dbits: { text: "변환하려는 이진수입니다. 위치는 오른쪽 끝을 0으로 하여 번호를 매깁니다.", facts: () => [['bits', B.bits], ["1인 비트", B.terms.length]] },
  reader: { text: "한 번에 한 위치씩, 비트에 자릿값을 곱합니다. 0은 아무것도 더하지 않습니다.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["자릿값", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "십진수 값은 1인 비트의 자릿값을 더한 것입니다.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["지금까지의 합", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "가장 큰 자릿값부터 내려가며 쓰는 비트입니다.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["지금까지 쓴 것", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "아직 쓰지 못한 나머지입니다. 들어가는 자릿값은 여기서 빼며, 0이 되면 남은 비트는 모두 0입니다.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["시작한 값", D.v]]; } },
  patterns: { text: "1, 2, 3, 4비트의 모든 패턴입니다. 각 열은 앞의 열을 두 번 쓴 것으로, 한 번은 앞에 0을 붙이고 한 번은 1을 붙이므로 개수가 두 배가 됩니다.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 비트", `${M.VALUES(n)} patterns`]) },
  reg: { text: `비트 수가 ${M.REG.bits}개로 고정된 가상의 카운터입니다. 값은 0부터 ${M.REG.max}까지이고 그 이상은 담지 못합니다.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1}은 다섯 번째 비트가 필요합니다. 그런 비트가 없으니 올림이 사라지고 카운터는 0을 가리킵니다. 이것이 오버플로입니다.`, facts: () => [[`${M.REG.max} + 1에 필요한 것`, `${M.toBin(M.REG.max + 1, 5)} (5비트)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `소수 부분 비트가 ${M.FRAC.bits}개이면 ${M.FRAC.q}의 배수만 저장할 수 있습니다. 눈금이 그 값들입니다.`, facts: () => [['step', M.FRAC.q], ["0부터 1까지의 값", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "저장하려던 실수입니다.", facts: s => [["참값", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "비트가 담을 수 있는 가장 가까운 값입니다. 둘 사이의 간격이 반올림 오차입니다.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["반올림 오차", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "아날로그 신호입니다. 값이 계단 없이 매끄럽게 변합니다.", facts: () => [['kind', 'analog']] },
  samples: { text: "표본은 일정한 간격으로 측정한 신호이며, 각각 비트가 허용하는 가장 가까운 단계로 반올림됩니다. 계단 모양이 디지털 근삿값입니다.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["표본당 비트 수", P.b], ['levels', P.levels], ["전체 비트 수", P.total]]; } },
  scanner: { text: "표본 추출기는 일정한 간격마다 한 번씩 측정합니다.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `신호의 1/${P.n}`]]; } },
  row: { text: `픽셀 ${R.before}개, 각각 1바이트입니다(가상). 한 색이 길게 이어지는 부분은 압축이 없앨 수 있는 중복성입니다.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "각 구간은 개수와 색으로 저장됩니다. 복호화는 각 색을 개수만큼 반복해서 원래 행과 정확히 같게 만듭니다.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "한 줄의 픽셀입니다. 막대의 높이는 픽셀의 밝기입니다.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "원래의 밝기이며, 비교하려고 회색 유령으로만 남겨 두었습니다. 압축된 데이터에는 더 이상 이 값이 없습니다.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "두 픽셀마다 평균 하나를 저장합니다. 복호화하면 짝의 두 픽셀이 모두 평균을 받습니다.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["바뀐 픽셀", L.changed], ["가장 큰 변화", L.maxErr]] },
  points: { text: `가상의 ${C.n}일입니다. 빨간 날은 ${C.hot} °C 이상으로 더웠고, 파란 날은 그보다 선선했습니다.`, facts: s => [["표시된 날", M.corrAt(M.U(s, 'corr')).k], ["더운 날", C.hotN]] },
  trend: { text: "추세는 아이스크림이 많이 팔릴수록 햇볕 화상도 많다는 것입니다. 상관관계이지 원인은 아닙니다. 더위가 둘 다 일으킵니다.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "원래 데이터인 사진의 픽셀입니다.", facts: () => [['pixels', Mt.w * Mt.h], ["픽셀 데이터", `${Mt.bytes}바이트 (픽셀당 3바이트)`]] },
  tag: { text: "사진에 관한 데이터로 이름, 날짜, 크기, 태그입니다. 이것을 고치거나 지워도 픽셀은 그대로입니다.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["바뀐 픽셀", 0]] },
  table: { text: "자유 입력란에 입력한 항목입니다. 같은 도시가 여러 방식으로 쓰이고, 줄여 쓰이고, 대소문자도 다릅니다.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["정제한 행", `${n} of ${Cl.rows.length}`], ["정제 전 표기", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "빠진 값(불완전)과 있을 수 없는 값(유효하지 않음)입니다. 정제는 이것에 표시를 할 뿐 값을 지어내지 않습니다.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `나이 “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "정제 과정은 같은 뜻의 표기를 모두 하나의 표준 단어로 바꿉니다. 의미는 바뀌지 않습니다.", facts: () => [["다시 쓴 항목", Cl.changed]] },
  pop: { text: "전체 모집단(가상)입니다. 점 하나가 한 사람이며, 빨강과 파랑은 두 가지 의견입니다.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "여론 조사가 닿을 수 있는 사람들뿐입니다. 그중 얼마나 많이 응답하든 표본은 같은 출처에서 오므로 편향이 그대로 남습니다.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["응답에서의 빨강", n ? pc(M.biasShare(n)) : '—'], ["모집단에서의 빨강", pc(Bi.pop)]]; } },
  data: { text: "필터링되는 리스트입니다. FOR EACH는 항목을 처음부터 끝까지 차례로 방문합니다.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "결과입니다. n > 0이 참이었던 항목만 원래 순서대로 들어 있습니다.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "반복 변수입니다. data의 각 항목을 차례로 받으며, 값의 복사본입니다.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "차트입니다. 프로그램이 값을 읽을 때마다 주마다 막대 하나씩 그려집니다.", facts: s => [["그려진 주", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "지금까지 본 가장 큰 값입니다. 새 값마다 이것과 비교하여 더 크면 이것을 대체합니다.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total은 모든 값을 더하고, most는 가장 큰 값을 유지합니다. 많은 값을 하나로 결합하는 두 가지 방법입니다.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
