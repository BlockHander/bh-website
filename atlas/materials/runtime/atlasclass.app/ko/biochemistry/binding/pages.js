// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const pc = x => `${Math.round(x * 100)}%`;
const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const f2 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(2);
const O = M.O2;
const hbL = M.thHb(O.lungs), hbT = M.thHb(O.tissue), hbE = M.thHb(O.exercise), mbL = M.thMb(O.lungs), mbT = M.thMb(O.tissue);
const p50low = M.p50pH(M.BOHR.pH1), hbTlow = M.thHb(O.tissue, p50low);
const fetT = M.thHb(O.tissue, M.FETAL), fetL = M.thHb(O.lungs, M.FETAL);
const K = M.KD.Kd, L4 = 4 * K;

export const PAGES = [
  {
    kicker: "2장", title: "단백질의 기능", sub: "소단위체 하나씩, 산소와 결합하다",
    body: `
      <p class="lede">단백질이 하는 일의 대부분은 결합에서 시작합니다. 분자가 자리에 들어맞으면, 단백질은 그것을 붙잡거나 옮기거나 바꿉니다. 산소 운반은 결합을 가장 뚜렷하게 보여 줍니다.</p>
      <p>그림은 산소 압력이 올라갈 때 산소 결합 단백질 두 가지가 얼마나 차 있는지를 나타냅니다. <b>미오글로빈</b>(파란색)은 근육에 산소를 저장하며, 사슬 하나에 헴이 하나입니다. <b>헤모글로빈</b>(빨간색)은 적혈구에서 산소를 운반하며, 사슬 네 개가 각각 헴을 가지고 있고 소단위체들이 서로 신호를 주고받습니다.</p>
      <p>그 신호 교환이 헤모글로빈에 S자 곡선을 만들어 주고, S자 모양 덕분에 폐에서 산소를 붙잡고 조직에서 상당 부분을 내려놓을 수 있습니다.</p>
      <p>이 단원은 이 아이디어를 차근차근 쌓아 갑니다. 결합 자리 하나와 그 해리 상수, 자리가 하나뿐인 단백질이 산소를 잘 전달하지 못하는 이유, 소단위체 네 개가 저친화도 상태와 고친화도 상태 사이를 오가는 방식, 협동성을 재는 방법, 그리고 산, CO<sub>2</sub>, BPG, 일산화 탄소와 아미노산 하나의 변화가 모두 이 스위치를 통해 작용하는 과정입니다.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'hb', look: {}, scene: 'curves',
    fig: "산소와 결합하는 두 가지 방식",
  },
  {
    kicker: '2.1', title: "결합 자리 하나", sub: "해리 상수와 쌍곡선",
    body: `
      <p class="lede">단백질 P는 리간드 L과 가역적으로 결합합니다. P + L ⇌ PL. 평형에서 해리 상수 <i>K</i><sub>d</sub>가 세 농도를 연결합니다.</p>
      <div class="eq">${tex(String.raw`K_d = \frac{[\mathrm{P}][\mathrm{L}]}{[\mathrm{PL}]}, \qquad \theta = \frac{[\mathrm{PL}]}{[\mathrm{P}]+[\mathrm{PL}]} = \frac{[\mathrm{L}]}{[\mathrm{L}] + K_d}`)}</div>
      <p><i>θ</i>(세타)는 결합 자리 중 채워진 것의 비율입니다. [L] = <i>K</i><sub>d</sub>이면 <i>θ</i> = ½입니다. <b><i>K</i><sub>d</sub>는 결합 자리의 절반을 채우는 리간드 농도</b>입니다. <i>K</i><sub>d</sub>가 작을수록 더 단단히 결합합니다(친화도가 높음).</p>
      <p>곡선은 <b>쌍곡선</b>입니다. 처음에는 가파르게 오르다가 자리가 모자라면서 평평해집니다. 절반이 찬 상태에서 90%가 찬 상태로 가려면 <i>K</i><sub>d</sub>의 9배가 필요하고, 마지막 몇 자리는 [L]이 아주 높아야만 채워집니다.</p>
      <p><b>풀이 예제.</b> 그림의 단백질(가상)은 <i>K</i><sub>d</sub> = ${K} µM입니다. [L] = ${L4} µM에서 <i>θ</i> = ${L4}/(${L4} + ${K}) = ${f2(M.theta(L4, K))}이며, 자리의 ${pc(M.theta(L4, K))}가 채워져 있습니다.</p>
      <p>O<sub>2</sub> 같은 기체는 농도를 부분 압력 <i>p</i>O<sub>2</sub>로 나타내며, 절반 포화 압력을 P<sub>50</sub>이라고 부릅니다.</p>`,
    cam: { target: [ST.kd, 0, 0], az: 0, el: 4, dist: 42 }, lit: 'kd', look: {}, scene: 'kd',
    fig: "자리 하나 채우기",
  },
  {
    kicker: '2.2', title: "산소를 저장하고 운반하기", sub: "쌍곡선으로는 전달할 수 없는 이유",
    body: `
      <p class="lede">운반체는 산소가 많은 곳에서 결합하고 산소가 부족한 곳에서 내놓아야 합니다. 쌍곡선 곡선을 가진 단일 자리는 둘 중 하나만 합니다.</p>
      <p>폐에서 <i>p</i>O<sub>2</sub>는 약 ${O.lungs} torr(${f1(O.lungs * M.TORR_KPA)} kPa)이고, 쉬고 있는 조직에서는 약 ${O.tissue} torr이며, 힘껏 일하는 근육에서는 ${O.exercise}까지 떨어질 수 있습니다.</p>
      <table class="data">
        <tr><th></th><th>P<sub>50</sub> (torr)</th><th>폐에서의 <i>θ</i></th><th>조직에서의 <i>θ</i></th><th>전달량</th></tr>
        <tr><td>미오글로빈</td><td>${O.mbP50}</td><td>${pc(mbL)}</td><td>${pc(mbT)}</td><td>${pc(mbL - mbT)}</td></tr>
        <tr><td>헤모글로빈</td><td>${O.hbP50}</td><td>${pc(hbL)}</td><td>${pc(hbT)}</td><td>${pc(hbL - hbT)}</td></tr>
      </table>
      <p>미오글로빈은 너무 단단히 결합해서 조직에서도 거의 가득 찬 채로 남고, 거의 아무것도 전달하지 못합니다. 이것은 미오글로빈의 역할에 맞습니다. 근육 세포 안에 산소를 비축해 두었다가 근육이 매우 부족해질 때만 내놓는 것입니다.</p>
      <p>헤모글로빈의 곡선은 <b>시그모이드</b>(S자형)이며, 조직과 폐 사이의 범위에서 가장 가파릅니다. 폐를 떠날 때는 ${pc(hbL)}가 차 있고, 쉬는 조직에서 산소의 ${pc(hbL - hbT)}를 내놓습니다. 일하는 근육에서는 ${O.exercise} torr에서 ${pc(hbE)}만 차 있어 ${pc(hbL - hbE)}를 전달합니다. 곡선의 가파른 부분이 요구에 자동으로 응답하는 것입니다.</p>`,
    cam: { target: [ST.curves, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'delivered', look: {}, scene: 'curves',
    fig: "미오글로빈과 헤모글로빈",
  },
  {
    kicker: '2.3', title: "협동성", sub: "소단위체 넷, 상태 둘",
    body: `
      <p class="lede">헤모글로빈의 네 소단위체는 두 가지 모양 사이를 함께 오갑니다. 한 헴에 산소가 결합하면 나머지 헴들이 더 쉽게 결합합니다. <b>양의 협동성</b>입니다.</p>
      <p>헤모글로빈은 α 사슬 두 개(잔기 ${M.HB.alpha}개)와 β 사슬 두 개(${M.HB.beta}개)로 이루어진 사량체이며, αβ 이량체 두 개로 배열되어 있습니다. 각 사슬은 미오글로빈처럼 접히고 헴을 가지고 있습니다. 헴은 포르피린 고리 속의 Fe<sup>2+</sup> 이온이며 O<sub>2</sub> 하나와 결합합니다.</p>
      <ul>
        <li><b>T 상태</b>(긴장형)는 친화도가 낮습니다. 소단위체 사이의 염다리로 안정화되며, 산소가 결합하지 않았을 때 우세합니다.</li>
        <li><b>R 상태</b>(이완형)는 친화도가 높습니다. O<sub>2</sub>가 결합하면 철이 고리 평면 안으로 움직이며 히스티딘과 그 나선을 함께 끌어당깁니다. 이것이 T 상태의 염다리를 비틀고, 한 αβ 이량체가 다른 이량체에 대해 약 15° 돌며, 사량체 전체가 R로 옮겨 갑니다.</li>
      </ul>
      <p>그림에서 첫 번째 O<sub>2</sub>는 T 상태 분자에 어렵게 결합합니다. 두 번째와 세 번째가 결합하면 이량체가 돌고, 이제 R 상태인 나머지 헴이 빠르게 채워집니다. 산소가 떠날 때는 반대로 일어납니다. 그 결과 곡선은 낮은 <i>p</i>O<sub>2</sub>에서는 평평하고, 중간에서는 가파르며, 거의 가득 차면 다시 평평해집니다.</p>
      <p>이를 설명하는 모형은 두 가지입니다. 네 소단위체가 한꺼번에 바뀐다는 <b>협동 모형</b>(MWC)과, 각 소단위체가 결합하면서 바뀌고 이웃을 건드린다는 <b>순차 모형</b>입니다. 헤모글로빈은 완벽하지는 않지만 대체로 협동 모형이 예측하는 대로 행동합니다.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'dimer1', look: {}, scene: 'tr',
    fig: "산소가 결합하며 T에서 R로",
  },
  {
    kicker: '2.4', title: "협동성 측정하기", sub: "힐 식",
    body: `
      <p class="lede">힐 식은 시그모이드 결합 곡선을 숫자 하나, 즉 힐 계수 <i>n</i><sub>H</sub>를 더해 맞추고, 이를 직선으로 바꿉니다.</p>
      <div class="eq">${tex(String.raw`\theta = \frac{p\mathrm{O_2}^{\,n_H}}{p\mathrm{O_2}^{\,n_H} + \mathrm{P_{50}}^{\,n_H}} \quad\Longrightarrow\quad \log\frac{\theta}{1-\theta} = n_H \log p\mathrm{O_2} - n_H \log \mathrm{P_{50}}`)}</div>
      <p>이렇게 그린 그래프(<b>힐 도표</b>)에서 결합은 기울기가 <i>n</i><sub>H</sub>인 직선이며, log P<sub>50</sub>에서 0을 지납니다.</p>
      <ul>
        <li><i>n</i><sub>H</sub> = 1: 협동성 없음, 쌍곡선. 미오글로빈.</li>
        <li><i>n</i><sub>H</sub> &gt; 1: 양의 협동성. 헤모글로빈은 약 ${O.n}입니다.</li>
        <li><i>n</i><sub>H</sub> &lt; 1: 음의 협동성. 리간드 하나가 결합하면 다음 결합이 더 어려워집니다.</li>
      </ul>
      <p><i>n</i><sub>H</sub>는 결합 자리의 수(헤모글로빈은 4)보다 클 수 없으며, 네 자리가 한꺼번에 결합할 때만 그 값에 이릅니다. ${O.n}는 강하지만 완전하지는 않은 협동성을 뜻합니다. 실제 측정한 헤모글로빈 도표는 단백질이 거의 전부 T 상태 또는 R 상태에 있는 양쪽 끝에서 기울기 1로 휘어집니다. 그림은 이상화된 힐 직선을 그립니다.</p>
      <p><b>풀이 예제.</b> <i>p</i>O<sub>2</sub>를 10배로 올리면 <i>θ</i>/(1 − <i>θ</i>)는 헤모글로빈에서는 10<sup>${O.n}</sup> ≈ ${Math.round(10 ** O.n)}배가 되지만, 미오글로빈에서는 10배밖에 되지 않습니다.</p>`,
    cam: { target: [ST.hill, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hillHb', look: {}, scene: 'hill',
    fig: "힐 도표",
  },
  {
    kicker: '2.5', title: "곡선 조절하기", sub: "H⁺, CO₂, BPG",
    body: `
      <p class="lede">헴이 아니라 헤모글로빈의 다른 곳에 결합하는 분자들이 곡선을 옮깁니다. 이들은 <b>알로스테릭</b> 조절자이며, 모두 T 상태를 선호합니다.</p>
      <p><b>보어 효과.</b> 일하는 조직은 CO<sub>2</sub>와 산을 만듭니다. H<sup>+</sup>가 히스티딘 몇 개에 양성자를 붙이면 이들이 T 상태의 염다리를 이루고, CO<sub>2</sub>는 사슬의 아미노 말단에 카밤산염으로 결합해 염다리를 더합니다. 둘 다 친화도를 낮추어, 산소가 필요한 바로 그곳에서 곡선을 오른쪽으로 옮깁니다. 전혈에서는 pH가 1 떨어질 때마다 log P<sub>50</sub>이 약 ${-M.BOHR.coef}씩 오릅니다.</p>
      <div class="eq">${tex(String.raw`\mathrm{P_{50}}(\mathrm{pH}\ ${M.BOHR.pH1}) = ${O.hbP50} \times 10^{${-M.BOHR.coef} \times ${f1(M.BOHR.pH0 - M.BOHR.pH1)}} = ${f1(p50low)}\ \text{torr}`)}</div>
      <p>${O.tissue} torr에서 이것은 헤모글로빈의 포화도를 ${pc(hbT)}에서 ${pc(hbTlow)}로 떨어뜨립니다. 산만으로 산소가 ${pc(hbT - hbTlow)} 더 방출되는 것입니다.</p>
      <p><b>BPG.</b> 2,3-비스포스포글리세르산은 T 상태 헤모글로빈의 가운데 공동, 즉 β 사슬 사이에 결합해 그 상태를 붙잡습니다. BPG가 없으면 헤모글로빈의 P<sub>50</sub>은 약 ${M.STRIPPED} torr로, 너무 단단히 결합해 아무것도 전달하지 못합니다. 적혈구는 고도가 높은 곳에서 BPG를 더 만들어 곡선을 더 오른쪽으로 옮깁니다.</p>
      <p><b>태아 헤모글로빈</b>은 β 사슬 대신 γ 사슬을 가집니다. 이 사슬은 BPG와 덜 잘 결합하므로 태아 혈액의 P<sub>50</sub>은 약 ${M.FETAL} torr로, 어머니의 ${O.hbP50} torr보다 낮습니다. ${O.tissue} torr에서 태아 헤모글로빈은 ${pc(fetT)}가 차 있는데 어머니의 것은 ${pc(hbT)}이며, 그래서 산소가 태반을 건너 어머니에게서 태아로 넘어갑니다.</p>`,
    cam: { target: [ST.bohr, 0, 0], az: 0, el: 4, dist: 44 }, lit: 'shifted', look: {}, scene: 'bohr',
    fig: "곡선이 오른쪽으로 옮겨 간다",
  },
  {
    kicker: '2.6', title: "결합이 잘못될 때", sub: "일산화 탄소와 겸상 적혈구병",
    body: `
      <p class="lede">헤모글로빈의 기능은 두 가지 상태와 헴에 달려 있으므로, 어느 쪽이든 작은 변화가 큰 해를 끼칩니다.</p>
      <p><b>일산화 탄소</b>는 헴의 철에 O<sub>2</sub>보다 약 ${M.CO_X}배 더 단단히 결합합니다. CO가 결합한 헴은 사량체의 나머지를 R 상태 쪽으로 밀어서, 남은 헴들이 산소를 놓지 않게 됩니다. CO를 실은 헤모글로빈은 산소를 덜 나를 뿐 아니라 나르는 산소도 덜 내놓습니다. 곡선은 왼쪽으로 옮겨 가고 S자 모양을 잃습니다.</p>
      <p><b>겸상 적혈구병</b>은 β 사슬의 한 가지 변화에서 비롯됩니다. 잔기 ${M.HB.sickle}번 글루탐산염(전하를 띰)이 발린(비극성)으로 바뀐 것입니다. 탈산소 헤모글로빈에서 이 발린은 이웃 분자의 주머니에 들어맞는 끈적한 소수성 부위를 이룹니다. 분자들이 긴 섬유로 이어지면서 적혈구를 단단한 낫 모양으로 휘게 하고, 이 적혈구는 작은 혈관을 막으며 일찍 파괴됩니다.</p>
      <p>대립유전자 하나만 가진 보인자(겸상 적혈구 형질)는 대체로 건강하고 심한 말라리아에 저항성이 있으며, 그래서 말라리아가 흔한 곳에서 이 대립유전자가 흔합니다.</p>
      <p>두 경우 모두 이 단원의 한 가지 주제를 보여 줍니다. 단백질의 기능은 그 모양에서, 그리고 그 모양이 바뀔 수 있는 방식에서 나옵니다.</p>`,
    cam: { target: [ST.tr, 0, 0], az: 20, el: 10, dist: 30 }, lit: 'dimer2', look: {}, scene: 'tr',
    fig: "헤모글로빈의 두 이량체",
  },
];

export const PLATES = {
  hyper: { text: "리간드 농도가 오를 때 채워지는 자리의 비율: 1에 결코 완전히 이르지 못하는 쌍곡선.", facts: s => { const L = M.kdL(s.c); return [['[L]', `${f1(L)} µM`], ['θ', f2(M.theta(L, K))]]; } },
  kd: { text: "Kd: 곡선이 절반 찬 지점을 지나는 곳. Kd가 작을수록 결합이 단단하다.", facts: () => [["Kd (가상)", `${K} µM`]] },
  proteins: { text: "단백질 분자 열 개. 어느 순간에나 그중 θ만큼의 자리에 리간드가 들어 있다.", facts: s => [['filled', `10명 중 ${Math.round(M.theta(M.kdL(s.c), K) * 10)}명`]] },
  ligand: { text: "오가는 리간드. 결합은 가역적이어서 같은 분자가 계속 붙어 있지 않는다.", facts: () => [] },
  mb: { text: "미오글로빈: 친화도 높음, 쌍곡선형. 몸속 어떤 산소 압력에서도 거의 가득 차 있다.", facts: () => [['P50', `${O.mbP50} torr`], ["30 torr에서의 θ", pc(mbT)]] },
  hb: { text: "헤모글로빈: 친화도 낮음, 시그모이드형. 폐에서는 가득 차고 조직에서는 약 절반이 차 있다.", facts: () => [['P50', `${O.hbP50} torr`], ['nH', `${O.n}`], ["30 torr에서의 θ", pc(hbT)]] },
  sites: { text: "중요한 두 압력: 산소가 풍부한 폐와 산소가 부족한 조직.", facts: () => [['lungs', `${O.lungs} torr`], ["쉬고 있는 조직", `${O.tissue} torr`], ["일하는 근육", `${O.exercise} torr`]] },
  delivered: { text: "헤모글로빈이 한 번 순환에서 내려놓는 산소: 폐에서의 θ에서 조직에서의 θ를 뺀 값.", facts: () => [['hemoglobin', pc(hbL - hbT)], ['myoglobin', pc(mbL - mbT)]] },
  dimer1: { text: "αβ 이량체 하나. T에서 R로 바뀔 때 다른 이량체에 대해 약 15° 돈다.", facts: s => [["결합한 O₂", `4개 중 ${M.bound(s.c)}개`], ['state', M.rState(s.c) > 0.5 ? 'R' : 'T']] },
  dimer2: { text: "다른 αβ 이량체. 겸상 적혈구 헤모글로빈에서는 각 β 사슬의 6번 위치에서 글루탐산염 대신 발린이 있다.", facts: () => [["α 사슬", `${M.HB.alpha} residues`], ["β 사슬", `${M.HB.beta} residues`]] },
  oxygen: { text: "O₂ 하나가 헴의 철 하나에 결합하며, 철은 Fe²⁺로 유지된다. 하나가 결합할 때마다 다음 결합이 쉬워진다.", facts: s => [["지금 결합함", `${M.bound(s.c)}`]] },
  hillMb: { text: "힐 도표의 미오글로빈: 기울기 1.", facts: () => [['nH', '1']] },
  hillHb: { text: "힐 도표의 헤모글로빈: 기울기 nH, log P50에서 0을 지난다.", facts: () => [['nH', `${O.n}`], ["log P50", Math.log10(O.hbP50).toFixed(2)]] },
  ph74: { text: "pH 7.4인 동맥혈의 헤모글로빈.", facts: () => [['P50', `${O.hbP50} torr`]] },
  shifted: { text: "pH가 떨어질 때의 같은 헤모글로빈. H⁺가 T 상태를 안정화하므로 곡선이 오른쪽으로 미끄러진다.", facts: s => { const pH = M.pHNow(s.c); return [['pH', f2(pH)], ['P50', `${f1(M.p50pH(pH))} torr`], ["30 torr에서의 θ", pc(M.thHb(O.tissue, M.p50pH(pH)))]]; } },
  fetal: { text: "태아 헤모글로빈(α₂γ₂): BPG와 약하게 결합하므로 어머니의 것보다 산소를 더 단단히 붙잡는다.", facts: () => [['P50', `약 ${M.FETAL} torr`]] },
  tissueLine: { text: "쉬고 있는 조직. 이동의 의미가 가장 큰 곳.", facts: () => [['pO₂', `${O.tissue} torr`]] },
};
