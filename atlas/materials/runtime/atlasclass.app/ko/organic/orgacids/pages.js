// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const P = M.PKA, N = M.NAME;
const m = x => (x < 0 ? '−' : '') + Math.abs(x);
const ratio = (a, b) => { const x = 10 ** (P[a] - P[b]), e = 10 ** (Math.floor(Math.log10(x)) - 1); return (Math.round(x / e) * e).toLocaleString('en-US'); };   // two significant figures

export const PAGES = [
  {
    kicker: "2장", title: "산과 염기", sub: "양성자가 가는 곳, 그리고 그 이유",
    body: `
      <p class="lede">대부분의 유기 반응은 양성자가 이동하거나 전자쌍이 어떤 원자를 향해 뻗는 데서 시작합니다. 산-염기 화학은 이 둘의 가장 단순한 경우이며, 반응이 어느 쪽으로 가는지 예측하는 법을 배우는 자리입니다.</p>
      <p>그림은 아세트산이 수산화 이온에 양성자를 주는 모습을 보여 줍니다. 곡선 화살표 두 개가 모든 것을 말해 줍니다. 염기의 비공유 전자쌍이 H를 가져가고, O–H 결합의 전자는 음전하가 되어 산의 산소에 남습니다.</p>
      <p>이 단원에서는 곡선 화살표로 나타내는 브뢴스테드 산과 염기, p<i>K</i><sub>a</sub> 눈금과 그로부터 평형을 읽는 법, 산을 강하게 만드는 네 가지(원자, 공명, 유발 효과, 오비탈), 그리고 루이스 산과 염기를 다룹니다.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'arrows', look: {}, scene: 'transfer',
    fig: "산에서 염기로 넘어가는 양성자",
  },
  {
    kicker: '2.1', title: "브뢴스테드 산과 곡선 화살표", sub: "주는 쪽, 받는 쪽, 그리고 이동하는 전자쌍",
    body: `
      <p class="lede">브뢴스테드 산은 양성자 H<sup>+</sup>를 내놓고, 브뢴스테드 염기는 비공유 전자쌍으로 양성자를 받습니다.</p>
      <div class="eq">${tex(String.raw`\mathrm{CH_3COOH + OH^- \rightleftharpoons CH_3COO^- + H_2O}`)}</div>
      <p>산은 자신의 <b>짝염기</b>(아세트산 이온)가 되고, 염기는 자신의 <b>짝산</b>(물)이 됩니다. 모든 양성자 이동은 곡선 화살표 두 개로 그립니다.</p>
      <ol>
        <li>염기의 비공유 전자쌍에서, 가져가는 H로;</li>
        <li>H–A 결합에서 A로. A가 전자 두 개를 모두 가집니다.</li>
      </ol>
      <p>화살표의 꼬리는 언제나 전자, 곧 비공유 전자쌍이나 결합에 있으며 원자나 양성자에 있지 않습니다. 머리는 전자쌍이 가는 곳을 가리킵니다. 끝나고 나면 전하를 세어 보세요. 전자쌍을 가져간 산소는 이제 비공유 전자쌍 세 개와 결합 하나를 가지며 형식 전하는 −1입니다.</p>
      <p>유기 분자는 여러 부위에서 산과 염기가 됩니다. 카보닐 산소, 알켄의 π 결합, 카보닐 옆의 C–H조차도 알맞은 조건에서는 양성자를 받거나 줄 수 있습니다. 화살표는 매번 똑같이 작동합니다.</p>`,
    cam: { target: [ST.transfer - 3.5, 0, 0], az: 0, el: 8, dist: 27 }, lit: 'base', look: {}, scene: 'transfer',
    fig: "아세트산과 수산화 이온",
  },
  {
    kicker: '2.2', title: "pKa와 평형의 방향", sub: "더 약한 산 쪽으로 내리막",
    body: `
      <p class="lede">산이 강할수록 양성자를 더 많이 내놓으며 p<i>K</i><sub>a</sub>는 더 낮습니다.</p>
      <div class="eq">${tex(String.raw`K_a = \frac{[\mathrm{H_3O^+}][\mathrm{A^-}]}{[\mathrm{HA}]}, \qquad \mathrm{p}K_a = -\log K_a`)}</div>
      <p>p<i>K</i><sub>a</sub> 한 단위는 열 배의 차이입니다. 아세트산(${P.acetic})은 에탄올(${P.ethanol})보다 약 10<sup>${Math.round(P.ethanol - P.acetic)}</sup>배 강하며, 그림의 사다리는 HCl(${m(P.HCl)})에서 메테인(약 ${P.CH4})까지 이어집니다.</p>
      <p>모든 산-염기 반응은 양쪽에 산이 하나씩 있습니다. 평형은 <b>더 약한 산</b>(p<i>K</i><sub>a</sub>가 더 높은 쪽)이 있는 쪽으로 치우치며,</p>
      <div class="eq">${tex(String.raw`K_{eq} = 10^{\,\mathrm{p}K_a(\text{right}) - \mathrm{p}K_a(\text{left})}`)}</div>
      <p>아세트산과 수산화 이온의 경우 ${tex.inline(String.raw`K = 10^{${P.water} - ${P.acetic}} = 10^{${M.logK('acetic', 'water').toFixed(2)}}`)}로 사실상 완전히 진행됩니다. 아마이드 이온(NH<sub>3</sub>에서 생긴 NH<sub>2</sub><sup>−</sup>, ${P.NH3})은 에타인의 양성자(${P.ethyne})를 떼어 낼 수 있습니다. 수산화 이온은 그렇지 못한데, 물(${P.water})이 에타인보다 더 강한 산이기 때문입니다.</p>
      <p>같은 규칙에 따라 더 강한 염기는 더 강한 산이 있는 쪽에 놓입니다. 약한 산의 짝염기는 강한 염기입니다.</p>`,
    cam: { target: [ST.scale + 1.5, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'pair', look: {}, scene: 'scale',
    fig: "pKa 사다리",
  },
  {
    kicker: '2.3', title: "전하를 가진 원자", sub: "주기를 따라서는 전기 음성도, 족을 따라 내려가면 크기",
    body: `
      <p class="lede">산을 판단하려면 그 짝염기를 보세요. A<sup>−</sup>가 안정할수록 HA는 더 강합니다. 가장 먼저 볼 것은 음전하를 가진 원자입니다.</p>
      <p><b>같은 주기에서는</b> 전기 음성도가 결정합니다. 전기 음성도가 큰 원자일수록 음전하를 더 잘 붙잡습니다.</p>
      <table class="data"><tr><th></th>${M.ROW.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.ROW.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>원자의 전기 음성도</td>${M.ROW.map(r => `<td>${r.EN}</td>`).join('')}</tr></table>
      <p><b>같은 족에서 내려가면</b> 크기가 결정하며, 이것이 전기 음성도보다 우세합니다. 큰 이온은 전하를 더 넓은 부피에 퍼뜨립니다.</p>
      <table class="data"><tr><th></th>${M.GROUP.map(r => `<th>${N[r.k]}</th>`).join('')}</tr><tr><td>p<i>K</i><sub>a</sub></td>${M.GROUP.map(r => `<td>${m(P[r.k])}</td>`).join('')}</tr><tr><td>A<sup>−</sup>의 반지름 (pm)</td>${M.GROUP.map(r => `<td>${r.r}</td>`).join('')}</tr></table>
      <p>플루오린은 전기 음성도가 가장 큰 원자이지만 HF(${P.HF})는 할로젠화 수소 중 가장 약합니다. F<sup>−</sup>는 작아서 전하가 집중되기 때문입니다. O와 S도 마찬가지입니다. 싸이올(RSH, p<i>K</i><sub>a</sub> 약 10)은 알코올보다 강한 산입니다.</p>
      <p>네 가지 요인을 중요한 순서대로 외우는 방법: <b>A</b>tom(원자), <b>R</b>esonance(공명), <b>I</b>nduction(유발 효과), <b>O</b>rbital(오비탈) (ARIO).</p>`,
    cam: { target: [ST.ario + 0.3, 1.6, 0], az: 0, el: 4, dist: 36 }, lit: 'this', look: {}, scene: 'ario',
    fig: "2주기와 17족을 따른 pKa",
  },
  {
    kicker: '2.4', title: "공명", sub: "전하를 나누면 부담이 덜어진다",
    body: `
      <p class="lede">에탄올, 페놀, 아세트산은 모두 O–H에서 양성자를 잃습니다. 이들의 p<i>K</i><sub>a</sub>는 ${P.ethanol}, ${P.phenol}, ${P.acetic}로, 공명만으로 10의 거듭제곱 ${Math.floor(P.ethanol - P.acetic)}개가 넘는 차이가 납니다.</p>
      <ul>
        <li><b>에톡사이드</b> CH<sub>3</sub>CH<sub>2</sub>O<sup>−</sup>: 산소 옆에 π 계가 없습니다. 전하가 한 원자에 머뭅니다.</li>
        <li><b>페녹사이드</b> C<sub>6</sub>H<sub>5</sub>O<sup>−</sup>: 산소의 비공유 전자쌍이 고리 쪽으로 밀려 들어갑니다. 공명으로 전하가 산소와 두 오르쏘 탄소, 한 파라 탄소에 놓입니다.</li>
        <li><b>아세트산 이온</b>: 전하를 두 산소가 똑같이 나눠 가집니다(1.3). 산소는 탄소보다 음전하를 더 잘 붙잡으므로, 이렇게 나누는 것이 페녹사이드의 경우보다 가치가 더 큽니다.</li>
      </ul>
      <p>전하를 나누는 원자가 많을수록, 그리고 그 원자의 전기 음성도가 클수록 염기는 더 안정하고 산은 더 강합니다. 아세트산은 페놀보다 약 ${ratio('phenol', 'acetic')}배 강하고, 페놀은 에탄올보다 약 ${ratio('ethanol', 'phenol')}배 강합니다.</p>
      <p>공명은 카복실산이 유기화학의 산인 이유이며, 카보닐 옆의 C–H(아세톤에서 p<i>K</i><sub>a</sub> 약 ${P.acetone})가 산성을 띠는 이유이기도 합니다. 그 짝염기가 전하를 산소에 놓기 때문입니다(11단원).</p>`,
    cam: { target: [ST.reso, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'q2', look: {}, scene: 'reso',
    fig: "에톡사이드, 페녹사이드, 아세트산 이온",
  },
  {
    kicker: '2.5', title: "유발 효과와 오비탈", sub: "결합을 통해 끌어당김, 그리고 s 성질",
    body: `
      <p class="lede">근처의 전기 음성도가 큰 원자는 σ 결합을 통해 전자 밀도를 자기 쪽으로 끌어당깁니다. 이 끌어당김이 <b>유발 효과</b>이며, 짝염기의 음전하를 조금 더 멀리 퍼뜨립니다.</p>
      <table class="data"><tr><th>산</th><th>p<i>K</i><sub>a</sub></th></tr>${M.INDUCT.map(I => `<tr><td>${N[I.k]}</td><td>${P[I.k]}</td></tr>`).join('')}</table>
      <p>염소가 하나 늘 때마다 산이 더 강해집니다. 트라이클로로아세트산은 아세트산보다 약 ${ratio('acetic', 'cl3acetic')}배 강합니다. 유발 효과는 거리가 멀어지면 빠르게 줄어들어, 탄소 세 개나 네 개 떨어진 염소는 거의 영향을 주지 못합니다.</p>
      <p><b>오비탈.</b> 전하가 탄소에 있을 때는 비공유 전자쌍을 담고 있는 오비탈이 중요합니다. sp 오비탈은 s 성질이 50%로, sp²(33%)나 sp³(25%)보다 핵에 더 가깝게 붙잡힙니다.</p>
      <table class="data"><tr><th>산</th><th>음이온의 오비탈</th><th>p<i>K</i><sub>a</sub></th></tr>${M.ORBITAL.map(o => `<tr><td>${N[o.k]}</td><td>${o.hyb} (s 성질 ${o.s}%)</td><td>약 ${P[o.k]}</td></tr>`).join('')}</table>
      <p>그래서 말단 알카인의 H는 아마이드 이온 NH<sub>2</sub><sup>−</sup>로 떼어 낼 수 있지만 알켄의 H는 그렇지 못합니다(6단원).</p>`,
    cam: { target: [ST.induct, -0.4, 0], az: 0, el: 6, dist: 30 }, lit: 'pull', look: {}, scene: 'induct',
    fig: "아세트산을 끌어당기는 염소들",
  },
  {
    kicker: '2.6', title: "루이스 산과 염기", sub: "양성자가 전혀 없는 전자쌍",
    body: `
      <p class="lede"><b>루이스 염기</b>는 전자쌍을 내놓고, <b>루이스 산</b>은 전자쌍을 받습니다. 모든 브뢴스테드 염기는 루이스 염기이며, H<sup>+</sup>는 수많은 루이스 산 가운데 하나입니다.</p>
      <p>삼플루오린화 붕소 BF<sub>3</sub>는 붕소에 원자가 전자가 여섯 개뿐이고 비어 있는 p 오비탈이 있습니다. 암모니아의 비공유 전자쌍이 이를 채워 B–N 결합이 생깁니다. 붕소는 평면 삼각형에서 정사면체가 되고, 형식 전하는 B가 −1, N이 +1입니다.</p>
      <p>거듭 등장하는 루이스 산은 다음과 같습니다.</p>
      <ul>
        <li>BF<sub>3</sub>, AlCl<sub>3</sub>, FeBr<sub>3</sub>: 방향족 치환에서 할로젠과 염화 아실을 활성화합니다(8단원);</li>
        <li>그리냐르 시약 속의 Mg<sup>2+</sup>나 Li<sup>+</sup> 같은 금속 이온: 카보닐 산소에 배위합니다;</li>
        <li><b>탄소 양이온</b>: 결합이 세 개이고 비어 있는 p 오비탈을 가진 탄소(5단원과 6단원).</li>
      </ul>
      <p>메커니즘의 언어로는 루이스 염기가 <b>친핵체</b>(“핵을 좋아하는”, 전자가 풍부한)이고 루이스 산이 <b>친전자체</b>(전자가 부족한)입니다. 이 책의 거의 모든 극성 반응은 친핵체 하나가 친전자체 하나를 공격하는 것이며, 친핵체의 전자쌍에서 친전자체로 향하는 곡선 화살표로 그립니다.</p>`,
    cam: { target: [ST.lewis, 0.4, 0], az: 0, el: 8, dist: 20 }, lit: 'lp', look: {}, scene: 'lewis',
    fig: "암모니아의 비공유 전자쌍을 받는 BF₃",
  },
];

export const PLATES = {
  acid: { text: "아세트산, CH₃COOH. 산성을 띠는 것은 O–H의 수소입니다. 짝염기인 아세트산 이온은 전하를 두 산소가 나눠 가집니다.", facts: () => [['pKa', `${P.acetic}`]] },
  base: { text: "수산화 이온, HO⁻: 음전하를 띤 산소의 비공유 전자쌍이 양성자를 향해 뻗고 있음.", facts: () => [["그 짝산", `물, pKa ${P.water}`]] },
  charge: { text: "음전하: 이동 전에는 수산화 이온에, 이동 후에는 아세트산 이온의 산소에 있음.", facts: s => [['on', M.xferU(M.tOf(s, 'transfer')).hop > 0.5 ? "아세트산 이온의 O" : "수산화 이온의 O"]] },
  arrows: { text: "화살표 1: 수산화 이온의 비공유 전자쌍에서 H로. 화살표 2: O–H 결합에서 산의 산소로, 그 산소가 전자쌍을 가짐.", facts: () => [['arrows', '2'], ["형성되는 결합", "물의 O–H"], ["끊어지는 결합", "산의 O–H"]] },
  ladder: { text: "pKa로 나열한 산. 낮을수록 강함. 짝염기는 반대 방향: 사다리에서 높은 곳에 있는 산의 염기는 강하다.", facts: () => M.LADDER.map(k => [N[k], m(P[k])]) },
  pair: { text: "식의 양쪽에 있는 산. 화살표는 더 강한 산에서 더 약한 산을 향하며, 평형이 가는 방향이다.", facts: s => { const p = M.pairNow(M.tOf(s, 'scale')); return [["왼쪽 산", `${N[p.left]}, ${m(P[p.left])}`], ["오른쪽 산", `${N[p.right]}, ${m(P[p.right])}`], ["log K", m(+M.logK(p.left, p.right).toFixed(2))]]; } },
  bars: { text: "2주기(C, N, O, F)와 17족(F, Cl, Br, I)을 따른 단순 수소화물의 pKa.", facts: () => M.ARIO.map(a => [N[a.k], m(P[a.k])]) },
  this: { text: "강조된 산과, 크기에 맞게 그린 그 짝염기. 17족을 따라 내려가면 음이온이 커지고 전하가 퍼지며 산이 강해진다.", facts: s => { const a = M.arioNow(M.tOf(s, 'ario')); return [['acid', N[a.k]], ["짝염기", a.base], ['pKa', m(P[a.k])]]; } },
  ethoxide: { text: "에톡사이드: 전하가 산소 한 곳에 있고 갈 곳이 없음.", facts: () => [["에탄올의 pKa", `${P.ethanol}`]] },
  phenoxide: { text: "페녹사이드: 전하가 산소에서 고리의 오르쏘와 파라 탄소로 퍼짐.", facts: () => [["페놀의 pKa", `${P.phenol}`]] },
  acetate: { text: "아세트산 이온: 전하를 두 산소가 똑같이 나눠 가짐.", facts: () => [["아세트산의 pKa", `${P.acetic}`]] },
  q0: { text: "에톡사이드의 전하는 모두 산소 위에 있다.", facts: () => [["전하를 나눠 가진 원자", '1']] },
  q1: { text: "페녹사이드의 전하: 공명 구조에서 산소와 고리 탄소 셋(오르쏘, 오르쏘, 파라).", facts: () => [["전하를 나눠 가진 원자", '4']] },
  q2: { text: "아세트산 이온의 전하: 각 산소에 절반씩.", facts: () => [["전하를 나눠 가진 원자", "2, 두 O 모두"]] },
  chloro: { text: "카복실기 옆 탄소에 염소가 0개에서 3개 붙은 아세트산.", facts: s => { const I = M.indNow(M.tOf(s, 'induct')); return [['acid', N[I.k]], ['pKa', `${P[I.k]}`]]; } },
  pull: { text: "각 C–Cl 결합은 염소 쪽으로 분극되어 있다. 이 끌어당김이 σ 결합을 따라 전해져 카복실산 이온에서 전자 밀도를 끌어내며, 그 전하를 안정시킨다.", facts: s => [['chlorines', `${M.indNow(M.tOf(s, 'induct')).n}`]] },
  pka: { text: "염소가 0, 1, 2, 3개일 때의 pKa.", facts: () => M.INDUCT.map(I => [N[I.k], `${P[I.k]}`]) },
  adduct: { text: "B–N 결합이 생기기 전과 후의 삼플루오린화 붕소와 암모니아. 붕소가 평면에서 정사면체가 된다.", facts: () => [["반응 전의 B", "원자가 전자 6개, sp²"], ["반응 후의 B", "sp³, 형식 전하 −1"], ["반응 후의 N", "결합 네 개, 형식 전하 +1"]] },
  lp: { text: "질소의 비공유 전자쌍, 곧 루이스 염기의 전자. 곡선 화살표가 이를 붕소의 비어 있는 p 오비탈로 옮긴다.", facts: () => [['donor', "N (루이스 염기, 친핵체)"], ['acceptor', "B (루이스 산, 친전자체)"]] },
};
