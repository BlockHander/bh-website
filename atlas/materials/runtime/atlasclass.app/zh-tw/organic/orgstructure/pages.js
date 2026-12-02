// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const sgn = x => x > 0 ? `+${x}` : x < 0 ? `−${-x}` : '0';
const H = k => M.HYB.find(h => h.key === k);
const B = k => M.BP.find(b => b.key === k);

export const PAGES = [
  {
    kicker: "第 1 章", title: "結構與鍵結", sub: "碳的四種畫法",
    body: `
      <p class="lede">有機化學是碳化合物的化學。碳形成四個鍵,與自己鍵結就像與其他任何原子鍵結一樣容易,所以能建構出任意大小的鏈、支鏈與環。</p>
      <p>分子的大部分是由碳與氫組成的骨架,幾乎不參與反應。有反應性的部分是<b>官能基</b>:雙鍵、氧、氮、鹵素。有相同官能基的分子以相同的方式反應,所以這門課依官能基來編排。</p>
      <p>圖中依序展示 ${M.GROUPS.length} 個小分子,每個分子的官能基都在紅色的雲裡。</p>
      <p>本章涵蓋有機分子如何畫、碳的鍵為什麼指向那些方向、形式電荷與共振(彎箭頭的第一次使用)、官能基,以及決定沸點的分子間作用力。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: 12, el: 8, dist: 22 }, lit: 'group', look: {}, scene: 'groups',
    fig: "官能基,一次一個分子",
  },
  {
    kicker: '1.1', title: "畫有機分子", sub: "路易斯結構、縮寫式與鍵線式",
    body: `
      <p class="lede">有機分子太大,無法每次都把每個原子畫出來。化學家畫出碳骨架,讓讀者自己補上氫。</p>
      <p>這個分子是 1-戊醇,${M.PENTANOL.formula}。有三種畫法:</p>
      <ul>
        <li><b>路易斯結構</b>:每個原子、每個鍵、每對孤對電子。</li>
        <li><b>縮寫式(結構簡式)</b>:${M.PENTANOL.condensed}。每個碳連同它的氫,由左到右寫出來。</li>
        <li><b>鍵線式</b>:一條鋸齒線。每個轉角與每個線的末端都是碳。碳上的氫不畫;每個碳有足夠的氫使它形成四個鍵。C 與 H 以外的原子,以及它們上面的 H,一定要畫出來。</li>
      </ul>
      <p>鋸齒形不只是畫圖的慣例:它是真實的形狀。每個碳都是四面體,109.5°,所以伸展開來的鏈呈鋸齒形,圖中球漸漸淡出時就能看到。</p>
      <p><b>讀鍵線式。</b>有兩條線的轉角是 CH<sub>2</sub>,線的末端是 CH<sub>3</sub>,三條線交會處是 CH,四條線交會處是沒有氫的 C。</p>`,
    cam: { target: [ST.draw, 0.2, 0], az: 0, el: 12, dist: 28 }, lit: 'chain', look: {}, scene: 'draw',
    fig: "1-戊醇,球棍模型與鍵線式",
  },
  {
    kicker: '1.2', title: "混成與形狀", sub: "sp³、sp²、sp",
    body: `
      <p class="lede">碳有兩種價軌域,2s 與 2p,然而甲烷的四個鍵完全相同,並指向正四面體的頂點。這些軌域會混合:它們<b>混成</b>。</p>
      <p>周圍有四個基團的碳使用四個 <b>sp³</b> 軌域,彼此相隔 109.5°。有三個基團時,使用位於同一平面的三個 <b>sp²</b> 軌域,相隔 120°,並保留一個與平面垂直的 p 軌域。有兩個基團時,使用兩個 <b>sp</b> 軌域,相隔 180°,以及兩個 p 軌域。</p>
      <p>混成軌域以頭對頭的方式重疊,形成 <b>σ 鍵</b>。相鄰原子上剩下的 p 軌域以並排的方式重疊,形成 <b>π 鍵</b>(藍色與紅色的瓣)。雙鍵是一個 σ 與一個 π;三鍵是一個 σ 與兩個 π。</p>
      <table class="data">
        <tr><th>分子</th><th>碳</th><th>形狀、角度</th><th>C–C 鍵</th><th>鍵長(pm)</th><th>能量(kJ/mol)</th></tr>
        ${M.HYB.map(h => `<tr><td>${h.name}</td><td>${h.hyb}</td><td>${h.shape}, ${h.angle}</td><td>${h.bond}</td><td>${h.len}</td><td>${h.E}</td></tr>`).join('')}
      </table>
      <p>同樣兩個碳之間的鍵愈多:愈短、愈強。不過 π 鍵比 σ 鍵弱:${H('ethene').E} − ${H('ethane').E} = ${H('ethene').E - H('ethane').E} kJ/mol,比再多一個 σ 鍵所增加的少。暴露在外的 π 電子正是大多數烯類反應攻擊的目標。</p>
      <p>乙烷的碳可以繞它們的 σ 鍵自由轉動。轉動乙烯會破壞 π 重疊,所以它的雙鍵使它保持平面。</p>`,
    cam: { target: [ST.hyb, 0, 0], az: 14, el: 12, dist: 32 }, lit: 'pi1', look: {}, scene: 'hyb',
    fig: "單鍵、雙鍵與三鍵",
  },
  {
    kicker: '1.3', title: "形式電荷與共振", sub: "最初的彎箭頭",
    body: `
      <p class="lede">有些分子無法用單一的路易斯結構畫出來。乙酸根的兩個 C–O 鍵一樣長,都是 ${M.ACETATE_CO.real} pm,介於 C–O 單鍵(醇中為 ${M.ACETATE_CO.single} pm)與 C=O 雙鍵(酮中為 ${M.ACETATE_CO.double} pm)之間。</p>
      <p><b>形式電荷</b>為電子記帳:</p>
      <div class="eq">${tex(String.raw`\text{FC} = \text{valence electrons} - \text{lone-pair electrons} - \text{bonds}`)}</div>
      <p>乙酸根中以單鍵相連的氧:6 − 6 − 1 = ${sgn(M.FC.Osingle)}。以雙鍵相連的氧:6 − 4 − 2 = ${sgn(M.FC.Odouble)}。值得記住的規律:有三個鍵、沒有孤對電子的碳是 ${sgn(M.FC.Ccation)}(碳陽離子);有四個鍵的氮是 ${sgn(M.FC.Nammonium)};有一個鍵與三對孤對電子的氧是 ${sgn(M.FC.Osingle)}。</p>
      <p><b>共振結構</b>只有電子的位置不同;原子不會移動。<b>彎箭頭</b>表示一對電子的移動:它從孤對電子或鍵出發,指向這對電子最後的位置。圖中,下方氧上的孤對電子變成 π 鍵,而原來的 π 鍵變成上方氧上的孤對電子。</p>
      <p>真正的離子不是任何一個結構。它是<b>共振混成體</b>:每個 C–O 鍵是 1½ 個鍵,每個氧帶一半的電荷。把電荷分散到更多原子上會降低能量:共振使分子穩定,這是後面每一章的主題。</p>`,
    cam: { target: [ST.res, 0.3, 0], az: 0, el: 8, dist: 18 }, lit: 'arrows', look: {}, scene: 'res',
    fig: "乙酸根的兩個共振結構",
  },
  {
    kicker: '1.4', title: "官能基", sub: "分子的作為,以及它的名稱",
    body: `
      <p class="lede">官能基是一組原子,無論由哪種骨架帶著,行為都相同。學會這些官能基,你從沒見過的分子也大多是熟悉的。</p>
      <table class="data">
        <tr><th>官能基</th><th>原子</th><th>例子</th></tr>
        ${M.GROUPS.map(G => `<tr><td>${G.group}</td><td>${G.formula}</td><td>${G.name}</td></tr>`).join('')}
      </table>
      <p>要注意三件事:</p>
      <ul>
        <li><b>羰基</b> C=O 出現在其中五種:醛、酮、羧酸、酯與醯胺。羰基碳上還連著什麼,決定了是哪一種。</li>
        <li><b>醇</b>的 OH 在 sp³ 碳上。苯環上的 OH 是酚;羰基碳上的 OH 是羧酸。它們的表現各不相同。</li>
        <li>醇與鹵烷依所連的碳分類:<b>一級</b>(1°,與一個其他的碳鍵結)、<b>二級</b>(2°,兩個)或<b>三級</b>(3°,三個)。</li>
      </ul>
      <p>在 IUPAC 命名中,官能基決定字尾:-ol(醇)、-al(醛)、-one(酮)、-oic acid(酸)、-oate(酯)、-amide(醯胺)、-nitrile(腈)、-amine(胺)。例如 ethan<b>ol</b>、ethan<b>al</b>、propan<b>one</b>。</p>`,
    cam: { target: [ST.groups, 0.3, 0], az: -10, el: 10, dist: 20 }, lit: 'molecule', look: {}, scene: 'groups',
    fig: "十二種官能基",
  },
  {
    kicker: '1.5', title: "分子間作用力", sub: "為什麼醇的沸點這麼高",
    body: `
      <p class="lede">這五個分子的莫耳質量幾乎相同,為 ${B('pentane').M} 或 ${B('butanol').M} g/mol。它們的沸點相差超過 ${Math.floor((B('butanol').bp - B('neopentane').bp) / 10) * 10} °C。</p>
      <ul>
        <li><b>倫敦分散力</b>作用於所有分子之間,並隨接觸面積增加。戊烷(${B('pentane').bp} °C)很長,沿著長度與鄰居接觸;2,2-二甲基丙烷(${B('neopentane').bp} °C)化學式相同,卻是一個緊湊的球。</li>
        <li>在極性分子中,<b>偶極–偶極</b>力會加在這些力之上。乙醚的 C–O 鍵有極性,但它的沸點是 ${B('ether').bp} °C,接近戊烷:它無法與自己形成氫鍵。</li>
        <li><b>氫鍵</b>形成於 O、N 或 F 上的 H 與另一個 O、N 或 F 的孤對電子之間。1-丁醇是乙醚的異構物,沸點為 ${B('butanol').bp} °C:高出 ${(B('butanol').bp - B('ether').bp).toFixed(1)} °C,僅僅來自它的 O–H。</li>
      </ul>
      <p>同樣的作用力也決定溶解度:「相似者相溶」。小的醇與酸藉由氫鍵與水混溶;長的烴尾則不行。在直鏈中,每多一個 CH<sub>2</sub>,沸點大約升高 30 °C,水溶性則降低。</p>`,
    cam: { target: [ST.ims, 1.4, 0], az: 0, el: 6, dist: 34 }, lit: 'this', look: {}, scene: 'ims',
    fig: "五個異構物與近似異構物的沸點",
  },
];

export const PLATES = {
  molecule: { text: "帶有一個官能基的小分子。其餘部分是帶著氫的碳骨架,大多只是跟著走。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['molecule', G.name], ['group', G.group]]; } },
  group: { text: "官能基:其鍵有極性或較弱(π)的原子,所以反應就發生在那裡。", facts: s => { const G = M.groupNow(M.tOf(s, 'groups')); return [['group', G.group], ['atoms', G.formula]]; } },
  chain: { text: "1-戊醇先完整畫出,再畫成鍵線式:碳變成轉角,碳上的氫不再明說。", facts: () => [['formula', M.PENTANOL.formula], ['condensed', M.PENTANOL.condensed], ['carbons', `${M.PENTANOL.C}`]] },
  oh: { text: "羥基。雜原子(不是 C 或 H),以及它們上面的氫,一定要寫出來。", facts: () => [['group', "醇,−OH"], ["所連的碳", "一級(1°)"]] },
  ethane: { text: "乙烷:兩個 sp³ 碳以一個 σ 鍵相連。右邊的甲基繞它自由轉動。", facts: () => [['C–C', `${H('ethane').len} pm,${H('ethane').E} kJ/mol`], ['angle', H('ethane').angle]] },
  ethene: { text: "乙烯:兩個 sp² 碳,六個原子全在同一平面上。", facts: () => [['C=C', `${H('ethene').len} pm,${H('ethene').E} kJ/mol`], ['angle', H('ethene').angle]] },
  ethyne: { text: "乙炔:兩個 sp 碳在一條直線上。", facts: () => [['C≡C', `${H('ethyne').len} pm,${H('ethyne').E} kJ/mol`], ['angle', H('ethyne').angle]] },
  pi1: { text: "乙烯的 π 鍵:每個碳上一個 p 軌域,在分子平面的上方與下方並排重疊。扭轉分子會把它們拉開。", facts: () => [["σ 鍵", '5'], ["π 鍵", '1']] },
  pi2: { text: "乙炔的兩個 π 鍵,彼此成直角,把 C–C 軸包在一圈圓柱狀的電子密度裡。", facts: () => [["σ 鍵", '3'], ["π 鍵", '2']] },
  acetate: { text: "乙酸根離子,乙酸的共軛鹼。在真實的離子中,它的兩個氧是等價的。", facts: s => { const o = M.coOrders(M.tOf(s, 'res')); return [["C–O 鍵級", o.map(x => x.toFixed(2)).join(' and ')], ["實測的 C–O", `${M.ACETATE_CO.real} pm,兩個都是`]]; } },
  charge: { text: "−1 電荷。在每個共振結構中,它位於以單鍵相連的氧上;在混成體中,每個氧各一半。", facts: () => [["單鍵的 O", `6 − 6 − 1 = ${sgn(M.FC.Osingle)}`], ["雙鍵的 O", `6 − 4 − 2 = ${sgn(M.FC.Odouble)}`]] },
  arrows: { text: "兩條彎箭頭:帶電的氧上的孤對電子變成 C=O 的 π 鍵,而原來的 π 鍵變成另一個氧上的孤對電子。原子不動;只有電子移動。", facts: () => [['tail', "電子對的起點:孤對電子或鍵"], ['head', "電子對最後的位置"]] },
  bars: { text: "1 atm 下的正常沸點。三個 C₅H₁₂ 異構物只有形狀不同;最後兩個是異構物,C₄H₁₀O。", facts: () => M.BP.map(b => [b.name, `${b.bp} °C`]) },
  this: { text: "圖上方顯示的分子,以及它的沸點。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['molecule', b.name], ["沸點", `${b.bp} °C`], ['why', b.why]]; } },
  mols: { text: "依序看每個分子:有支鏈、直鏈、有極性但沒有 O–H,以及有 O–H。", facts: s => { const b = M.bpNow(M.tOf(s, 'ims')); return [['formula', b.f], ["莫耳質量", `${b.M} g/mol`]]; } },
};
