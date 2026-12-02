// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const a1 = M.observed(1), a50 = M.observed(0.5);

export const PAGES = [
  {
    kicker: "第 4 章", title: "立體化學", sub: "分子與它們的鏡像",
    body: `
      <p class="lede">你的雙手互為鏡像,不論怎麼轉,左手都套不進右手的手套。許多分子也是如此:原子相同、鍵相同,卻是兩種不同的化合物。</p>
      <p>圖中是溴氯氟甲烷 CHFClBr 與它的倒影。右邊那個持續轉動;沒有任何角度能與左邊的重合。</p>
      <p>這樣的一對分子,氣味與味道不同,當作藥物時作用也不同,因為它們遇到的酵素與受體本身就是有掌性的。本章涵蓋掌性與立體中心、以 R 或 S 命名、旋光性、有兩個立體中心的分子(非鏡像異構物與內消旋化合物),以及烯類的順反異構物。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'right', look: {}, scene: 'mirror',
    fig: "CHFClBr 與它的鏡像",
  },
  {
    kicker: '4.1', title: "掌性", sub: "不可重疊的鏡像",
    body: `
      <p class="lede">分子若不能與它的鏡像重合,就是<b>掌性</b>的。這兩種鏡像形式互為<b>鏡像異構物</b>。</p>
      <p>通常的原因是有<b>立體中心</b>(掌性中心):一個 sp³ 碳,連著四個不同的基團。CHFClBr 的碳連著 H、F、Cl 與 Br。把任意兩個基團對調,就得到鏡像異構物。</p>
      <p>有<b>鏡面</b>(一個把分子切成兩半、兩半互為倒影的平面)的分子是<b>非掌性</b>的,可以與它的鏡像重合。CH<sub>2</sub>ClBr 有兩個相同的 H,所以通過 C、Cl 與 Br 的平面是鏡面:只有一種化合物,沒有鏡像異構物。</p>
      <p>鏡像異構物的沸點、熔點、密度與在一般溶劑中的溶解度都相同。它們只在與其他掌性事物作用時不同:平面偏振光(4.3),以及酵素之類的掌性分子。(R)-香芹酮聞起來像綠薄荷,(S)-香芹酮則像葛縷子。</p>
      <p><b>找出立體中心。</b>找連著四個不同基團的 sp³ 碳。CH<sub>2</sub>、CH<sub>3</sub> 與 sp² 碳絕不是立體中心。要比較整個基團,而不只是第一個原子:在 2-丁醇中,C2 連著 H、OH、CH<sub>3</sub> 與 CH<sub>2</sub>CH<sub>3</sub>,是四個不同的基團。</p>`,
    cam: { target: [ST.mirror, 0, 0], az: 0, el: 10, dist: 28 }, lit: 'plane', look: {}, scene: 'mirror',
    fig: "CHFClBr 的鏡像異構物",
  },
  {
    kicker: '4.2', title: "為立體中心命名:R 與 S", sub: "康恩–英戈爾德–普雷洛格順序規則",
    body: `
      <p class="lede">每個立體中心依康恩–英戈爾德–普雷洛格(CIP)順序規則標為 <b>R</b> 或 <b>S</b>。</p>
      <ol>
        <li><b>為四個基團排序</b>:依連在立體中心上的原子的原子序,愈大優先順序愈高。以 2-丁醇來說:O(${M.Z.O})第一,H(${M.Z.H})最後。</li>
        <li><b>平手時</b>再往外看一個原子。乙基的第一個碳連著(C、H、H),甲基的連著(H、H、H):在第一個不同之處,C 勝過 H,所以乙基排在甲基之前。</li>
        <li><b>雙鍵算兩次</b>:C=O 視為 C 與兩個 O 鍵結。</li>
        <li><b>轉動分子</b>,使優先順序最低的(4)背向你,再依 1 → 2 → 3 描出方向。順時針是 <b>R</b>(<i>rectus</i>,右);逆時針是 <b>S</b>(<i>sinister</i>,左)。</li>
      </ol>
      <p>圖中 H(藍色)指向頁面裡面。OH → 乙基 → 甲基是逆時針:<b>(${M.CIP.label})-2-丁醇</b>。</p>
      <p><b>捷徑。</b>如果優先順序最低的反而朝向你,照常描出方向,再把答案反過來。在楔形與虛線的畫法中,對調任意兩個基團會使 R 與 S 互換。</p>
      <p>R 與 S 來自命名規則;它們與化合物把光往哪個方向旋轉毫無關係。(S)-2-丁醇是 (+);其他 S 化合物則是 (−)。</p>`,
    cam: { target: [ST.cip, 0, 0], az: 0, el: 0, dist: 26 }, lit: 'sweep', look: {}, scene: 'cip',
    fig: "判定 (S)-2-丁醇",
  },
  {
    kicker: '4.3', title: "旋光性", sub: "使光的偏振面旋轉",
    body: `
      <p class="lede">掌性化合物會旋轉平面偏振光的偏振面。鏡像異構物旋轉的量相等,方向相反:順時針是 (+),右旋;逆時針是 (−),左旋。</p>
      <p><b>旋光儀</b>測量觀測到的旋轉角 α。它取決於光通過的樣品有多少,所以要以<b>比旋光度</b>表示:</p>
      <div class="eq">${tex(String.raw`[\alpha] = \frac{\alpha}{l\,c} \qquad (l \text{ in dm},\ c \text{ in g/mL})`)}</div>
      <p>(S)-2-丁醇純液的 [α] 約為 +${M.ROT.spec}°。在 ${M.ROT.l} dm 長的管中裝純液體(密度 ${M.ROT.d} g/mL):α = ${M.ROT.spec} × ${M.ROT.l} × ${M.ROT.d} = +${a1.toFixed(1)}°。圖中把轉動的角度畫成四倍大,以便看得見。</p>
      <p>鏡像異構物 50:50 的混合物,即<b>外消旋混合物</b>,完全不使光旋轉。其中一種較多的混合物則有<b>鏡像超越值</b>:</p>
      <div class="eq">${tex(String.raw`ee = \frac{\alpha_\text{observed}}{\alpha_\text{pure}} \times 100\% = \%\,\text{major} - \%\,\text{minor}`)}</div>
      <p>75% S 與 25% R 是 50% ee,使光旋轉的角度只有一半:在同一支管中是 +${a50.toFixed(1)}°。</p>`,
    cam: { target: [ST.polar, 0, 0], az: 24, el: 16, dist: 26 }, lit: 'light', look: {}, scene: 'polar',
    fig: "旋光儀",
  },
  {
    kicker: '4.4', title: "非鏡像異構物與內消旋化合物", sub: "兩個立體中心",
    body: `
      <p class="lede">有 <i>n</i> 個立體中心的分子,最多有 2<sup><i>n</i></sup> 個立體異構物。酒石酸有兩個,所以最多 ${M.maxStereo(2)} 個:RR、SS、RS 與 SR。</p>
      <ul>
        <li><b>(R,R) 與 (S,S)</b> 互為鏡像:鏡像異構物。來自葡萄的天然酒石酸是 (R,R)。</li>
        <li><b>(R,S) 與 (S,R)</b> 其實是同一種化合物。它的兩半互為鏡像,所以整個分子有一個內部鏡面(紅色):它雖然有立體中心,卻是非掌性的。這就是<b>內消旋化合物</b>。酒石酸有三個立體異構物,不是四個。</li>
        <li>(R,R) 與內消旋型是不互為鏡像的立體異構物:<b>非鏡像異構物</b>。</li>
      </ul>
      <p>與鏡像異構物不同,非鏡像異構物有不同的物理性質:熔點、溶解度、核磁共振譜。它們可以用一般方法分離。這就是外消旋混合物的<b>解析</b>方法:讓它與掌性化合物的一種鏡像異構物反應,生成兩個非鏡像異構物,把它們分開,再把掌性的夥伴移除。</p>
      <p><b>判斷方法。</b>比較兩個立體異構物的標記:每個中心都反轉(RR 對 SS),是鏡像異構物;有些但不是全部反轉(RR 對 RS),是非鏡像異構物。</p>`,
    cam: { target: [ST.tart, 0, 0], az: 0, el: 10, dist: 32 }, lit: 'mesoplane', look: {}, scene: 'tart',
    fig: "三種酒石酸",
  },
  {
    kicker: '4.5', title: "烯類的立體異構物:cis、trans、E 與 Z", sub: "雙鍵不能轉動",
    body: `
      <p class="lede">π 鍵不扭斷就不能扭轉(1.2),所以 C=C 上的基團固定在一側或另一側。</p>
      <p>2-丁烯有兩種化合物。<b>cis</b>:甲基在同一側(沸點 ${M.BUTENE[0].bp} °C)。<b>trans</b>:在相反兩側(沸點 ${M.BUTENE[1].bp} °C)。它們是非鏡像異構物:是立體異構物,但不互為鏡像。</p>
      <p>只有當雙鍵的每個碳都連著兩個不同的基團時,烯才有順反異構物。丙烯(CH<sub>3</sub>CH=CH<sub>2</sub>)沒有:有一個碳上有兩個 H。</p>
      <p>對有三個或四個不同基團的烯,cis 與 trans 就含糊不清。<b>E/Z</b> 系統改用 CIP 優先順序:為每個碳上的兩個基團排序。如果兩個優先順序較高的基團在同一側,是 <b>Z</b>(<i>zusammen</i>,在一起);在相反兩側,是 <b>E</b>(<i>entgegen</i>,相反)。cis-2-丁烯就是 (Z)-2-丁烯。</p>
      <p>環也有順反異構:cis-1,2-二甲基環己烷的兩個甲基在環的同一面(3.5)。</p>`,
    cam: { target: [ST.ez, 0, 0], az: 0, el: 8, dist: 30 }, lit: 'cisbutene', look: {}, scene: 'ez',
    fig: "cis- 與 trans-2-丁烯",
  },
];

export const PLATES = {
  left: { text: "溴氯氟甲烷。碳(紅色)連著四種不同的原子:一個立體中心。", facts: () => [['groups', "H、F、Cl、Br"], ['label', 'R']] },
  right: { text: "它的鏡像,正在轉動。不論朝向哪個方向,它至少有兩個原子所在的位置,在左邊那個分子上是不同的原子。", facts: s => [['turned', `${((M.mirrorTurn(M.tOf(s, 'mirror')) * 180 / Math.PI) % 360).toFixed(0)}°`], ['label', 'S']] },
  plane: { text: "鏡子。右邊的每個原子都是左邊某個原子的倒影。", facts: () => [] },
  butanol: { text: "(S)-2-丁醇,轉到 C–H(藍色)筆直背向你。", facts: () => M.CIP.names.map((n, k) => [`priority ${k + 1}`, n]) },
  sweep: { text: "箭頭依序描出優先順序 1 → 2 → 3。4 在遠處,逆時針:S。", facts: () => [['direction', 'counterclockwise'], ['label', M.CIP.label]] },
  away: { text: "優先順序最低的基團 H,背向觀看者,如規則所要求。", facts: () => [["原子序", `${M.Z.H}`]] },
  tube: { text: "一支 1 dm 長、裝著液體的管。光進入時在一個平面上偏振。", facts: () => [['l', `${M.ROT.l} dm`], ["c(純液)", `${M.ROT.d} g/mL`]] },
  mols: { text: "樣品中的分子:S(灰色中心)與 R(藍色中心),比例與這個樣品相同。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')); return [['sample', x.name], ['ee', `${Math.abs(100 * x.ee).toFixed(0)}%`]]; } },
  light: { text: "偏振面,隨光通過掌性樣品而旋轉(為了看得見,畫成 4 倍)。", facts: s => { const x = M.sampleNow(M.tOf(s, 'polar')), a = M.observed(x.ee); return [["觀測到的 α", `${a < -0.01 ? '−' : '+'}${Math.abs(a).toFixed(1)}°`]]; } },
  rrtart: { text: "(2R,3R)-酒石酸:有掌性。天然的形式。", facts: () => [['stereocenters', "2(紅色)"], ['labels', "R, R"]] },
  sstart: { text: "(2S,3S)-酒石酸:(R,R) 的鏡像異構物。", facts: () => [['labels', "S, S"]] },
  mesotart: { text: "內消旋酒石酸,畫成重疊式,以顯示它的鏡面。兩個立體中心,但是非掌性。", facts: () => [['labels', "R, S"], ["具旋光性", 'no']] },
  mesoplane: { text: "內部鏡面:上半部反射到下半部。", facts: () => [] },
  cisbutene: { text: "cis-2-丁烯,(Z):兩個甲基(紅色)在雙鍵的同一側。", facts: () => [['bp', `${M.BUTENE[0].bp} °C`]] },
  transbutene: { text: "trans-2-丁烯,(E):甲基在相反兩側。", facts: () => [['bp', `${M.BUTENE[1].bp} °C`]] },
};
