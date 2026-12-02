// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => (x < 0 ? '−' : '') + Math.abs(x).toFixed(1);
const v3 = x => (x > 0 ? '+' : x < 0 ? '−' : '') + Math.abs(x).toFixed(3);
const CHN = { target: [ST.chain, 0, 0], az: 0, el: 6, dist: 42 };
const L = M.LADDER;

export const PAGES = [
  {
    kicker: "第 6 章", title: "氧化磷酸化", sub: "電子傳給氧,質子被泵到膜的另一側,ATP 因而生成",
    body: `
      <p class="lede">糖解作用與檸檬酸循環能把葡萄糖完全氧化,但這樣只產生 4 個 ATP。其餘絕大部分的能量,都在載到 NADH 和 FADH<sub>2</sub> 上的電子裡。氧化磷酸化就是把這些電子變成 ATP。</p>
      <p>它分成兩個相互耦合的半反應,都發生在粒線體內膜。<b>呼吸鏈</b>把電子從 NADH 傳給 O<sub>2</sub>,並利用能量把質子泵出基質。<b>ATP 合成酶</b>讓質子流回來,並利用質子的能量製造 ATP。</p>
      <p>連結兩者的不是某個化學中間產物,而是跨膜的質子梯度。彼得·米契爾(Peter Mitchell)在 1961 年提出這個<b>化學滲透</b>概念,當時遭到強烈反對,他卻因此獲得 1978 年諾貝爾獎。</p>
      <p>本章跟著電子走:沿氧化還原階梯而下,通過呼吸鏈,進入質子梯度,再穿過製造 ATP 的渦輪;接著算出每個葡萄糖產生的 ATP,並說明毒物如何作用。</p>`,
    cam: CHN, lit: 'electrons', look: { block: 0 }, scene: 'chain',
    fig: "呼吸鏈",
  },
  {
    kicker: '6.1', title: "電子往下坡落", sub: "還原電位與自由能",
    body: `
      <p class="lede">每個電子載體都有一個<b>標準還原電位</b> <i>E</i>°′,表示它抓住電子的力道。電子會自發地從 <i>E</i>°′ 較低的載體流向 <i>E</i>°′ 較高的載體,並釋放自由能。</p>
      <div class="eq">${tex(String.raw`\Delta G'^\circ = -nF\,\Delta E'^\circ`)}</div>
      <p>其中 <i>n</i> 是電子數,<i>F</i> = ${M.F} kJ/(V·mol),即法拉第常數。</p>
      <table class="data">
        <tr><th>氧化還原對</th><th><i>E</i>°′ (V)</th></tr>
        ${L.map(([cp, e]) => `<tr><td>${cp}</td><td>${v3(e)}</td></tr>`).join('')}
      </table>
      <p><b>範例。</b>兩個電子從 NADH 傳到氧:Δ<i>E</i>°′ = ${v3(L[3][1])} − (${v3(L[0][1])}) = ${(L[3][1] - L[0][1]).toFixed(3)} V。於是 Δ<i>G</i>′° = −2 × ${M.F} × ${(L[3][1] - L[0][1]).toFixed(3)} = ${f1(M.dGtotal)} kJ/mol,在細胞中每個 ATP 約需 50 kJ/mol,這些能量足以製造好幾個 ATP。</p>
      <p>呼吸鏈把這份能量分成許多小步驟釋放,而不是一次放完,這樣每一步的能量才能被捕捉。</p>`,
    cam: { target: [ST.ladder + 0.4, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'pair', look: { block: 0 }, scene: 'ladder',
    fig: "沿階梯而下",
  },
  {
    kicker: '6.2', title: "呼吸鏈", sub: "四個複合體與兩個可移動的載體",
    body: `
      <p class="lede">呼吸鏈由內膜中四個大型蛋白質複合體組成,中間由兩個會移動的小載體連接:膜內的泛醌(Q),以及位於膜外側的細胞色素 <i>c</i>。</p>
      <table class="data">
        <tr><th>複合體</th><th>功能</th><th>每 2 e<sup>−</sup> 泵出的 H<sup>+</sup></th></tr>
        <tr><td>I,NADH 脫氫酶</td><td>NADH → Q</td><td>${M.COMPLEX[0][1]}</td></tr>
        <tr><td>II,琥珀酸脫氫酶</td><td>琥珀酸 → Q(經由 FADH<sub>2</sub>)</td><td>${M.COMPLEX[1][1]}</td></tr>
        <tr><td>III,細胞色素 <i>bc</i><sub>1</sub></td><td>QH<sub>2</sub> → 細胞色素 <i>c</i></td><td>${M.COMPLEX[2][1]}</td></tr>
        <tr><td>IV,細胞色素氧化酶</td><td>細胞色素 <i>c</i> → O<sub>2</sub></td><td>${M.COMPLEX[3][1]}</td></tr>
      </table>
      <p>來自 NADH 的電子經過 I、III 和 IV:${M.COMPLEX[0][1]} + ${M.COMPLEX[2][1]} + ${M.COMPLEX[3][1]} = 泵出 <b>${M.H_NADH} H<sup>+</sup></b>。來自琥珀酸的電子從複合體 II 進入(也就是檸檬酸循環自己的琥珀酸脫氫酶),略過複合體 I:<b>${M.H_SUCC} H<sup>+</sup></b>。這就是 FADH<sub>2</sub> 的價值比 NADH 低的原因。</p>
      <p>複合體 IV 把四個電子交給一個 O<sub>2</sub>,生成兩個 H<sub>2</sub>O。氧是最終的電子接受者;沒有氧,整條呼吸鏈就會停止,NADH 也就無法在這裡再被氧化。</p>`,
    cam: CHN, lit: 'protons', look: { block: 0 }, scene: 'chain',
    fig: "電子通過,質子被泵出",
  },
  {
    kicker: '6.3', title: "質子動力", sub: "橫跨膜的一顆電池",
    body: `
      <p class="lede">把質子泵出基質,同時建立了兩種梯度:濃度梯度(基質變得較鹼)和電的梯度(外側變成正電)。</p>
      <div class="eq">${tex(String.raw`\Delta G = 2.303\,RT\,\Delta\mathrm{pH} + F\,\Delta\psi`)}</div>
      <p><b>範例。</b>在進行呼吸作用的粒線體中,ΔpH 約為 ${M.PMF.dpH},Δψ 約為 ${M.PMF.dpsi} V。在 37 °C 時,化學部分為 2.303 × ${M.RT.toFixed(3)} × ${M.PMF.dpH} = ${M.dGchem.toFixed(1)} kJ/mol,電的部分為 ${M.F} × ${M.PMF.dpsi} = ${M.dGelec.toFixed(1)} kJ/mol。每泵出一個質子,約儲存 <b>${M.dGH.toFixed(0)} kJ/mol</b>,其中大部分是以電壓的形式儲存。</p>
      <p>對一個 NADH 而言,${M.H_NADH} 個質子儲存了約 ${M.H_NADH} × ${M.dGH.toFixed(1)} = ${M.captured.toFixed(0)} kJ/mol,電子釋放的能量則是 ${Math.abs(M.dGtotal).toFixed(0)}。</p>
      <p>內膜幾乎不讓質子通透,所以梯度會一直維持,直到質子經由 ATP 合成酶回流。實測的 Δψ 約為 0.15 到 0.20 V;膜只有約 5 nm 厚,這相當於每公分數十萬伏特的電場。</p>`,
    cam: { target: [ST.pmf + 0.4, 0.2, 0], az: 0, el: 4, dist: 30 }, lit: 'pmfparts', look: { block: 0 }, scene: 'pmf',
    fig: "膜兩側的電荷與 pH",
  },
  {
    kicker: '6.4', title: "ATP 合成酶", sub: "倒過來運轉的旋轉馬達",
    body: `
      <p class="lede">ATP 合成酶是一個渦輪。質子經由它的膜內部分 F<sub>o</sub> 流回基質,帶動一圈 c 次單位和與之相連的 γ 軸轉動。這根軸在 F<sub>1</sub> 內轉動,ATP 就在那裡製成。</p>
      <p><b>結合變化機制</b>(保羅·博耶,Paul Boyer)。F<sub>1</sub> 有三個具催化作用的 β 次單位。不對稱的 γ 軸使它們在任一時刻各處於不同的形狀:</p>
      <ul>
        <li><b>鬆</b>(L):結合 ADP 和 P<sub>i</sub>;</li>
        <li><b>緊</b>(T):製造 ATP,在這個位點內,ATP 與 ADP + P<sub>i</sub> 幾乎處於平衡;</li>
        <li><b>開</b>(O):放出做好的 ATP。</li>
      </ul>
      <p>γ 每轉 120°,每個位點就往下一個狀態前進一步,所以<b>每整圈產生 ${M.SYN.perTurn} 個 ATP</b>。能量不是用在形成鍵,而是用在釋放緊密結合的 ATP。1997 年,野地(Noji)等人把一條螢光肌動蛋白絲黏在 γ 上,並在顯微鏡下看著它轉動。</p>
      <p><b>每個 ATP 需要的質子數。</b>哺乳動物的 c 環有 ${M.SYN.c} 個次單位,所以轉一整圈需要 ${M.SYN.c} 個質子,產生 ${M.SYN.perTurn} 個 ATP:每個 ATP 需要 ${(M.SYN.c / M.SYN.perTurn).toFixed(2)} 個。把 P<sub>i</sub> 運進基質還要多花一個,所以約為 ${M.hPerATP.toFixed(1)},通常四捨五入為 <b>4</b>。</p>`,
    cam: { target: [ST.synthase, -0.6, 0], az: 0.35, el: 24, dist: 30 }, lit: 'rotor', look: { block: 0 }, scene: 'synthase',
    fig: "渦輪轉動",
  },
  {
    kicker: '6.5', title: "ATP 總計", sub: "一個葡萄糖能產生多少 ATP",
    body: `
      <p class="lede">以每個 ATP 約需 4 個質子計算,NADH(${M.H_NADH} 個質子)值 ${M.PO.nadh} 個 ATP,FADH<sub>2</sub>(${M.H_SUCC})值 ${M.PO.fadh2} 個。這就是 <b>P/O 比</b>,即每一對電子傳給氧所產生的 ATP。</p>
      <table class="data">
        <tr><th>來源(每個葡萄糖)</th><th>ATP</th></tr>
        ${M.TALLY.map(r => `<tr><td>${r[0].replace('FADH₂', 'FADH<sub>2</sub>')}</td><td>${r[1] === r[2] ? r[1] : `${r[1]} or ${r[2]}`}</td></tr>`).join('')}
        <tr><th>總計</th><th>${M.total(1)} 或 ${M.total(2)}</th></tr>
      </table>
      <p>糖解作用產生的 NADH 在細胞質基質中,而內膜上沒有它的載體,所以電子要靠穿梭機制進入。<b>蘋果酸–天冬胺酸穿梭</b>(肝、心)把電子交給基質中的 NAD<sup>+</sup>,每個值 ${M.PO.nadh} 個 ATP。<b>甘油 3-磷酸穿梭</b>(骨骼肌、腦)把電子交給 FAD,再傳給 Q,只值 ${M.PO.fadh2} 個。</p>
      <p>在這 ${M.total(1)} 個之中,只有 4 個來自受質層次磷酸化(糖解作用 2 個,循環中的 2 個 GTP)。其餘 ${M.total(1) - 4} 個,將近 90%,是由 ATP 合成酶製造的。</p>`,
    cam: { target: [ST.tally, -0.2, 0], az: 0, el: 3, dist: 34 }, lit: 'sources', look: { block: 0 }, scene: 'tally',
    fig: "每個葡萄糖的 ATP",
  },
  {
    kicker: '6.6', title: "毒物與解偶聯劑", sub: "阻斷電子流,或使它短路",
    body: `
      <p class="lede">因為呼吸鏈與 ATP 合成酶相互耦合,阻斷其中任何一個都會使兩者一起停止;而切斷耦合,則會讓呼吸鏈照樣運轉,卻不產生 ATP。</p>
      <p><b>呼吸鏈抑制劑</b>在某一個複合體阻斷電子流。其上游的載體全都維持還原態,不再泵出任何質子,ATP 合成也隨之停止:</p>
      <table class="data">
        <tr><th>阻斷對象</th><th>抑制劑</th></tr>
        ${M.COMPLEX.map(([n, , inh]) => `<tr><td>${n}</td><td>${inh}</td></tr>`).join('')}
        <tr><td>ATP 合成酶(F<sub>o</sub>)</td><td>寡黴素</td></tr>
      </table>
      <p>氰化物結合在複合體 IV 的血基質 <i>a</i><sub>3</sub> 的鐵上,也就是氧原本該結合的位置,所以它在幾分鐘內就能致命。寡黴素阻斷 ATP 合成酶的質子通道;質子無路可回,梯度便不斷增大,直到幫浦推不動,電子流也隨之停止。</p>
      <p><b>解偶聯劑</b>讓質子不經過 ATP 合成酶就能穿過膜回來。2,4-二硝基苯酚(DNP)是一種能溶於膜的弱酸,負責把質子帶過去;它在 1930 年代曾被當作減肥藥販售,卻因使人體過熱而致死。棕色脂肪則是刻意這麼做:<b>UCP1</b>(產熱素)開啟質子漏洞,能量以熱的形式放出,讓新生兒和冬眠的動物保持溫暖。</p>`,
    cam: CHN, lit: 'poison', look: { block: 1 }, scene: 'chain',
    fig: "氰化物使呼吸鏈停擺",
  },
];

export const PLATES = {
  rungs: { text: "依標準還原電位排序的載體。電子從上方(低 E°′)落到下方(高 E°′)。", facts: () => L.map(([cp, e]) => [cp, `${v3(e)} V`]) },
  pair: { text: "一個 NADH 的兩個電子,在前往氧的途中一步步釋放能量。", facts: () => [["NADH → O₂", `${f1(M.dGtotal)} kJ/mol`]] },
  membrane: { text: "粒線體內膜,在真實的粒線體中摺成嵴,且幾乎不讓質子通透。", facts: () => [] },
  complexes: { text: "複合體 I 到 IV。I、III、IV 是質子幫浦;II 把琥珀酸的電子送入 Q。", facts: () => M.COMPLEX.map(([n, h]) => [n, `${h} H⁺`]) },
  carriers: { text: "泛醌在膜內把電子從 I 和 II 運送到 III;細胞色素 c 在外側把電子從 III 運送到 IV。", facts: () => [] },
  electrons: { text: "一個 NADH 的電子對,從一個載體傳到下一個載體。", facts: s => [['stage', ['NADH', "複合體 I", 'Q', "複合體 III", "cyt c", "複合體 IV", 'O₂'][Math.min(Math.round(Math.min(M.chainAt(s.c) / 4, 1) * 6), 6)]]] },
  protons: { text: "電子對經過時,每個複合體從基質泵到膜間腔的質子。", facts: () => [["每個 NADH", `${M.H_NADH}`], ["每個琥珀酸", `${M.H_SUCC}`]] },
  poison: { text: "氰化物卡住複合體 IV。電子停在細胞色素 c 上,任何地方都不再泵出質子。", facts: () => [] },
  gradient: { text: "外側的質子比內側多,且外側帶正電:兩者都把質子推回基質。", facts: () => [['ΔpH', `${M.PMF.dpH}`], ["Δψ", `${M.PMF.dpsi} V`]] },
  pmfparts: { text: "一個質子回到內側的自由能,分成濃度與電壓兩個部分。", facts: () => [["ΔpH 部分", `${M.dGchem.toFixed(1)} kJ/mol`], ["Δψ 部分", `${M.dGelec.toFixed(1)} kJ/mol`], ['total', `${M.dGH.toFixed(1)} kJ/mol`]] },
  synmembrane: { text: "內膜,以及嵌在其中的質子通道 Fo。", facts: () => [] },
  rotor: { text: "c 環與 γ 軸一起轉動。γ 的彎曲把每個 β 位點推向下一種形狀。", facts: () => [["c 次單位", `${M.SYN.c}`], ["每圈 H⁺", `${M.SYN.c}`]] },
  f1: { text: "F₁ 頭部:三個 α 與三個 β 次單位。淺色:開;淺藍:鬆,結合 ADP + Pᵢ;深藍:緊,製造 ATP。", facts: () => [["每轉一圈的 ATP", `${M.SYN.perTurn}`]] },
  hplus: { text: "質子順著梯度流回,每個質子把環轉過一個 c 次單位。", facts: () => [["每個 ATP", `about ${M.hPerATP.toFixed(1)}`]] },
  atp: { text: "ATP 從開放的位點釋出。", facts: () => [] },
  sources: { text: "一個葡萄糖產生的每一個 ATP,依來源分類,採蘋果酸–天冬胺酸穿梭。", facts: () => [['total', `${M.total(1)}(經甘油 3-磷酸穿梭為 ${M.total(2)})`]] },
};
