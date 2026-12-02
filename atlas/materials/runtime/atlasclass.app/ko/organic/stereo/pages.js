// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "4장", title: "입체화학", sub: "분자와 그 거울상",
    body: `
      <p class="lede">두 손은 서로의 거울상이며, 아무리 돌려도 왼손이 오른쪽 장갑에 맞지는 않습니다. 많은 분자가 그렇습니다. 원자도 같고 결합도 같은데 서로 다른 두 화합물입니다.</p>
      <p>그림은 브로모클로로플루오로메테인 CHFClBr와 그 거울에 비친 모습을 보여 줍니다. 오른쪽 것은 계속 회전하지만 어떤 각도에서도 왼쪽과 일치하지 않습니다.</p>
      <p>이런 쌍은 냄새와 맛이 다르고 약으로서도 다르게 작용하는데, 이들이 만나는 효소와 수용체 자체가 키랄하기 때문입니다. 이 단원에서는 키랄성과 입체 중심, 이를 R 또는 S로 이름 붙이는 법, 광학 활성, 입체 중심이 둘인 분자(부분 입체 이성질체와 메조 화합물), 그리고 알켄의 cis–trans 이성질체를 다룹니다.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr와 그 거울상",
  },
  {
    kicker: '4.1', title: "키랄성", sub: "겹쳐지지 않는 거울상",
    body: `
      <p class="lede">분자가 거울상과 겹쳐지지 않으면 <b>키랄</b>이라고 합니다. 두 거울 형태는 <b>거울상 이성질체</b>입니다.</p>
      <p>보통의 원인은 <b>입체 중심</b>(키랄 중심)입니다. 서로 다른 네 기와 결합한 sp³ 탄소입니다. CHFClBr의 탄소에는 H, F, Cl, Br이 붙어 있습니다. 두 기를 맞바꾸면 거울상 이성질체가 됩니다.</p>
      <p><b>거울면</b>(분자를 서로 거울상인 두 반쪽으로 자르는 평면)을 가진 분자는 <b>비키랄</b>이며 자기 거울상과 겹쳐집니다. CH<sub>2</sub>ClBr에는 같은 H가 두 개 있으므로 C, Cl, Br을 지나는 평면이 거울면입니다. 하나의 화합물이며 거울상 이성질체는 없습니다.</p>
      <p>거울상 이성질체는 끓는점, 녹는점, 밀도, 일반 용매에서의 용해도가 같습니다. 다른 키랄한 것과 상호작용하는 방식만 다릅니다. 평면 편광(4.3)과 효소 같은 키랄 분자가 그런 것입니다. (R)-카본은 스피어민트 향이 나고 (S)-카본은 캐러웨이 향이 납니다.</p>
      <p><b>입체 중심 찾기.</b> 서로 다른 네 기를 가진 sp³ 탄소를 찾으세요. CH<sub>2</sub>, CH<sub>3</sub>, sp² 탄소는 결코 입체 중심이 아닙니다. 첫 원자만이 아니라 기 전체를 비교하세요. 2-뷰탄올에서 C2에는 H, OH, CH<sub>3</sub>, CH<sub>2</sub>CH<sub>3</sub>의 서로 다른 네 기가 붙어 있습니다.</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "CHFClBr의 거울상 이성질체",
  },
  {
    kicker: '4.2', title: "입체 중심의 이름 짓기: R과 S", sub: "칸–인골드–프렐로그 규칙",
    body: `
      <p class="lede">각 입체 중심은 칸–인골드–프렐로그(CIP) 규칙에 따라 <b>R</b> 또는 <b>S</b>로 표시합니다.</p>
      <ol>
        <li><b>네 기의 순위를 매깁니다.</b> 입체 중심에 붙은 원자의 원자 번호가 클수록 우선순위가 높습니다. 2-뷰탄올에서는 O(${M.Z.O})가 첫째, H(${M.Z.H})가 마지막입니다.</li>
        <li><b>동점을 가립니다.</b> 한 원자씩 더 바깥으로 나갑니다. 에틸의 첫 탄소는 (C, H, H)를, 메틸은 (H, H, H)를 가집니다. 처음 달라지는 지점에서 C가 H를 이기므로 에틸이 메틸보다 높습니다.</li>
        <li><b>이중 결합은 두 번 셉니다.</b> C=O는 C가 O 두 개와 결합한 것으로 취급합니다.</li>
        <li><b>분자를 돌려</b> 가장 낮은 순위(4)가 자신에게서 먼 쪽을 향하게 하고 1 → 2 → 3을 따라갑니다. 시계 방향이면 <b>R</b>(<i>rectus</i>, 오른쪽), 시계 반대 방향이면 <b>S</b>(<i>sinister</i>, 왼쪽)입니다.</li>
      </ol>
      <p>그림에서 H(파랑)는 종이 안쪽을 향합니다. OH → 에틸 → 메틸은 시계 반대 방향으로 돌므로 <b>(${M.CIP.label})-2-뷰탄올</b>입니다.</p>
      <p><b>요령.</b> 가장 낮은 순위가 오히려 자신 쪽을 향하면, 평소처럼 따라간 뒤 답을 뒤집습니다. 쐐기-점선 그림에서는 두 기를 맞바꾸면 R과 S가 바뀝니다.</p>
      <p>R과 S는 이름 짓는 규칙에서 나온 것으로, 화합물이 빛을 어느 쪽으로 돌리는지와는 상관이 없습니다. (S)-2-뷰탄올은 (+)이지만, 다른 S 화합물은 (−)인 경우도 있습니다.</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "(S)-2-뷰탄올의 입체 배치 정하기",
  },
  {
    kicker: '4.3', title: "광학 활성", sub: "빛의 평면을 돌린다",
    body: `
      <p class="lede">키랄 화합물은 평면 편광의 평면을 회전시킵니다. 거울상 이성질체는 같은 양을 반대 방향으로 회전시킵니다. 시계 방향이면 (+), 우회전성이고, 시계 반대 방향이면 (−), 좌회전성입니다.</p>
      <p><b>편광계</b>는 관측된 회전각 α를 측정합니다. 이는 빛이 통과하는 시료의 양에 따라 달라지므로 <b>비회전도</b>로 나타냅니다.</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-2-뷰탄올의 순수한 상태에서 [α]는 약 +${M.ROT.spec}°입니다. 순수한 액체(밀도 ${M.ROT.d} g/mL)를 ${M.ROT.l} dm 관에 넣으면 α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°입니다. 그림은 보이도록 회전을 네 배로 크게 그렸습니다.</p>
      <p>거울상 이성질체의 50:50 혼합물, 곧 <b>라세미 혼합물</b>은 빛을 전혀 회전시키지 않습니다. 한쪽이 더 많은 혼합물은 <b>거울상 초과량</b>을 가집니다.</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S와 25% R은 50% ee이며, 같은 관에서 빛을 절반만큼 돌립니다. +${a50.toFixed(1)}°입니다.</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "편광계",
  },
  {
    kicker: '4.4', title: "부분 입체 이성질체와 메조 화합물", sub: "입체 중심 둘",
    body: `
      <p class="lede">입체 중심이 <i>n</i>개인 분자는 입체 이성질체가 최대 2<sup><i>n</i></sup>개입니다. 타타르산은 입체 중심이 둘이므로 최대 ${M.maxStereo(2)}개입니다. RR, SS, RS, SR입니다.</p>
      <ul>
        <li><b>(R,R)과 (S,S)</b>는 서로 거울상, 곧 거울상 이성질체입니다. 포도에서 얻는 천연 타타르산은 (R,R)입니다.</li>
        <li><b>(R,S)와 (S,R)</b>는 같은 화합물임이 드러납니다. 두 반쪽이 서로의 거울상이어서 분자 전체에 내부 거울면(빨강)이 있고, 입체 중심이 있는데도 비키랄입니다. 이것이 <b>메조 화합물</b>입니다. 타타르산의 입체 이성질체는 넷이 아니라 셋입니다.</li>
        <li>(R,R)과 메조는 거울상이 아닌 입체 이성질체, 곧 <b>부분 입체 이성질체</b>입니다.</li>
      </ul>
      <p>부분 입체 이성질체는 거울상 이성질체와 달리 녹는점, 용해도, NMR 스펙트럼 같은 물리적 성질이 다릅니다. 일반적인 방법으로 분리할 수 있습니다. 라세미 혼합물을 <b>분할</b>하는 방법이 이것입니다. 키랄 화합물의 거울상 이성질체 하나와 반응시켜 부분 입체 이성질체 둘을 만들고, 이를 분리한 뒤 키랄 짝을 다시 떼어 냅니다.</p>
      <p><b>판별법.</b> 두 입체 이성질체의 표지를 비교합니다. 모든 중심이 뒤집혔으면(RR 대 SS) 거울상 이성질체, 일부만 뒤집혔으면(RR 대 RS) 부분 입체 이성질체입니다.</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "세 가지 타타르산",
  },
  {
    kicker: '4.5', title: "알켄의 입체 이성질체: cis, trans, E, Z", sub: "이중 결합은 돌릴 수 없다",
    body: `
      <p class="lede">π 결합은 끊어지지 않고는 비틀 수 없으므로(1.2), C=C에 붙은 기는 한쪽 면이나 다른 쪽 면에 고정됩니다.</p>
      <p>2-뷰텐은 두 화합물로 존재합니다. <b>cis</b>: 메틸이 같은 쪽(끓는점 ${M.BUTENE[0].bp} °C). <b>trans</b>: 반대쪽(끓는점 ${M.BUTENE[1].bp} °C). 이들은 부분 입체 이성질체이며, 거울상이 아닌 입체 이성질체입니다.</p>
      <p>알켄은 이중 결합의 각 탄소에 서로 다른 두 기가 붙어 있을 때에만 cis–trans 이성질체를 가집니다. 프로펜(CH<sub>3</sub>CH=CH<sub>2</sub>)은 한 탄소에 H가 둘이므로 없습니다.</p>
      <p>서로 다른 기가 셋이나 넷인 알켄에서는 cis와 trans가 모호합니다. <b>E/Z</b> 체계는 대신 CIP 우선순위를 씁니다. 각 탄소에서 두 기의 순위를 매기고, 우선순위가 높은 두 기가 같은 쪽에 있으면 <b>Z</b>(<i>zusammen</i>, 함께), 반대쪽이면 <b>E</b>(<i>entgegen</i>, 반대)입니다. cis-2-뷰텐은 (Z)-2-뷰텐입니다.</p>
      <p>고리에도 cis–trans가 있습니다. cis-1,2-다이메틸사이클로헥세인은 두 메틸이 고리의 같은 면에 있습니다(3.5).</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis-2-뷰텐과 trans-2-뷰텐",
  },
];

export const PLATES = {
  left: { text: "브로모클로로플루오로메테인. 탄소(빨강)에 서로 다른 네 원자가 붙어 있음: 입체 중심.", facts: () => [['groups', "H, F, Cl, Br"], ['label', 'R']] },
  right: { text: "회전하는 그 거울상. 어느 쪽을 향하든, 왼쪽 분자에서 원자가 있는 자리 중 적어도 두 곳에는 다른 원자가 있습니다.", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "거울. 오른쪽의 모든 원자는 왼쪽의 원자가 비친 모습입니다.", facts: () => [] },
  butanol: { text: "C–H(파랑)가 자신에게서 곧게 먼 쪽을 향하도록 돌린 (S)-2-뷰탄올.", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "화살표가 우선순위 1 → 2 → 3을 따라갑니다. 4를 뒤로 하고 시계 반대 방향: S.", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "규칙대로 가장 낮은 우선순위의 기인 H가 보는 사람에게서 먼 쪽을 향함.", facts: () => [["원자 번호", `${M.Z.H}`]] },
  tube: { text: "액체가 담긴 1 dm 관. 빛은 한 평면에서 편광된 채 들어갑니다.", facts: () => [['l', `${M.ROT.l} dm`], ["c (순수한 상태)", `${M.ROT.d} g/mL`]] },
  mols: { text: "시료의 분자: 이 시료의 비율대로 S(회색 중심)와 R(파란 중심).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "키랄 시료를 통과하면서 돌아간 편광면(보이도록 4배로 그림).", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["관측된 α", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "(2R,3R)-타타르산: 키랄. 천연 형태.", facts: () => [['stereocenters', "2 (빨강)"], ['labels', "R, R"]] },
  sstart: { text: "(2S,3S)-타타르산: (R,R)의 거울상 이성질체.", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "거울면이 보이도록 가려진 형태로 그린 메조-타타르산. 입체 중심은 둘이지만 비키랄.", facts: () => [['labels', "R, S"], ["광학 활성", 'no']] },
  mesoplane: { text: "내부 거울면: 위쪽 절반이 아래쪽 절반에 비칩니다.", facts: () => [] },
  cisbutene: { text: "cis-2-뷰텐, (Z): 두 메틸(빨강)이 이중 결합의 같은 쪽에 있음.", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-2-뷰텐, (E): 메틸이 반대쪽에 있음.", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
