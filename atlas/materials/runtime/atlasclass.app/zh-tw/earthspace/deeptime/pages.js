// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "第 4 章", title: "地球的歷史", sub: "解讀岩石的年齡，與 4.5 十億年的變遷",
    body: `
      <p class="lede">地球約有 ${M.EARTH_AGE} 十億年的歷史。沒有人在場目睹它形成，那我們怎麼知道？岩石會記錄時間：鎖在其中的一些原子以穩定而已知的速率衰變，就像沙子流過沙漏。</p>
      <p>圖中顯示的就是這個時鐘。一個盤子裡有 100 個放射性的「母」原子（紅色）。每一個會在隨機的時刻衰變成「子」原子（藍色），但平均而言，經過一個<b>半衰期</b>後有一半不見了，再過一個半衰期，剩下的又少一半，依此類推。數一數岩石中母原子與子原子的數量，就能讀出它是多久以前形成的。</p>
      <p>本章用這個時鐘為地球與太陽系定年，說明海底很年輕而部分大陸卻很古老，排出地質年代表，並追溯生命與地球如何彼此改變。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "原子衰變中",
  },
  {
    kicker: '4.1', title: "放射性定年", sub: "把放射性衰變當作時鐘",
    body: `
      <p class="lede">放射性的<b>母</b>同位素會衰變成穩定的<b>子</b>同位素。沒有人能說出單一原子何時會衰變，但大量原子會以穩定而可預測的速率衰變，這個速率由<b>半衰期</b>決定：母原子衰變掉一半所需的時間。熱、壓力與化學作用都不會改變它。</p>
      <table class="data">
        <tr><th>母</th><th>子</th><th>半衰期</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>經過 <i>n</i> 個半衰期後，剩下的母原子比例是 ${tex.inline(String.raw`(1/2)^n`)}：一半、四分之一、八分之一。<b>圖</b>讓 ${M.DECAY.n} 個原子經歷 ${M.DECAY.halves} 個半衰期；計數會在平滑曲線附近上下擺動，因為每個原子都是隨機衰變的。</p>
      <p><b>讀取時鐘。</b>礦物結晶時會困住母原子，但（對合適的礦物而言）不含子原子。從那時起，其中每一個子原子都曾是母原子。如果一塊岩石中每 1 個母原子對應 3 個子原子，就表示原來的母原子剩下四分之一：${tex.inline(String.raw`(1/2)^2`)}，所以已經過了 ${EX1n()} 個半衰期。一般而言</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>例題</b>（假設）。一顆鋯石中，每 7 個鈾-238 原子有 1 個鉛-206 原子：${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} 十億年。</p>
      <p>每種同位素適合一段範圍的年齡：鈾用於最古老的岩石，鉀–氬用於火山岩層，碳-14 用於曾經是活的生物，最多約 50,000 年。地質學家把一種方法與另一種方法互相比對，也與岩層的先後順序比對。</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "半衰期",
  },
  {
    kicker: '4.2', title: "地球的年齡", sub: "由隕石、月球與古老晶體定年",
    body: `
      <p class="lede">地球表面不斷被重塑，所以沒有任何岩石從它誕生時留存下來。它的年齡來自同時形成的太陽系其他部分，以及地球上殘留的最古老碎片。</p>
      <p><b>圖</b>顯示每個地方最古老的已定年物體（十億年）：</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>隕石</b>是太陽系誕生時留下的碎石，從未熔化或循環過。它們最古老的顆粒有 ${A.cai.age} 十億年，而隕石與地球岩石中的鉛同位素給出地球的年齡：${M.EARTH_AGE} ± ${M.EARTH_ERR} 十億年。克萊爾·帕特森在 1956 年首次得到這個數字。</p>
      <p><b>月球與火星</b>沒有板塊構造，月球也沒有天氣，所以它們的表面保存著早期太陽系的古老岩石與隕石坑，那時撞擊要常見得多。阿波羅樣本可追溯到 ${A.moon.age} 十億年。</p>
      <p><b>在地球上</b>，最古老的岩石阿卡斯塔片麻岩有 ${A.acasta.age} 十億年，但澳洲較年輕岩石中的微小鋯石晶體有 ${A.zircon.age} 十億年。它們的化學成分暗示，當時就已經有液態水。</p>
      <p><b>為什麼地球上這麼少東西那麼老：</b>板塊構造把海底帶入地函，風化與侵蝕把岩石磨碎並重建，所以地球表面大部分都比行星本身年輕得多。海底從不會超過約 ${M.OLDEST_FLOOR} 百萬年（第 4.3 頁）。</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "最古老的東西，已定年",
  },
  {
    kicker: '4.3', title: "年輕的海底，古老的大陸", sub: "以岩石年齡作為板塊構造的證據",
    body: `
      <p class="lede">在全球各地為岩石定年，會顯示一種模式。海底在洋中脊最年輕，並朝大陸逐漸變老，兩側情形相同。任何地方都不會超過約 ${M.OLDEST_FLOOR} 百萬年。然而大陸上有年齡達 4 十億年的岩石。</p>
      <p><b>圖。</b>新的地殼在洋脊（紅色）形成，並向兩側被帶開，就像兩條輸送帶。鑽探岩芯的年齡隨它與洋脊的距離增加。若兩側的擴張速率各為每年 ${M.FLOOR.halfRate} cm（假設），</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>對於距洋脊 ${k(M.EDGE_KM)} km 的地殼。年齡隨距離均勻增加，表示海底以穩定的速率擴張。</p>
      <p><b>為什麼有這種差異？</b>洋殼是緻密的玄武岩。當它遇到另一個板塊時，會在隱沒帶沉回地函，所以古老的海底總是不斷被消滅。大陸地殼較厚也較輕，浮力太大而無法下沉，因此得以留存，非常古老的地殼碎片（克拉通）就位在大陸的核心。</p>
      <p>連同洋脊兩側鏡像對稱的磁性條帶，以及離洋脊越遠越厚的沉積物，這些年齡是 1960 年代板塊構造的關鍵證據（第 5 章）。</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "從洋脊向外變老的海底",
  },
  {
    kicker: '4.4', title: "深時", sub: "以 24 小時時鐘表示的地質年代表",
    body: `
      <p class="lede">地質學家把地球的歷史分成<b>宙</b>，再分成代、紀與世，主要依據岩石與其中化石的變化來劃分，並以放射性方法定年。</p>
      <table class="data">
        <tr><th>宙</th><th>多少十億年前</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>圖</b>把全部 ${M.EARTH_AGE} 十億年壓縮成一天，因此每小時約等於 ${k(M.MYR_PER_HOUR)} 百萬年：</p>
      <table class="data">
        <tr><th>事件</th><th>時鐘上的時間</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>在一天的大部分時間裡，生命都只是單細胞。動物要到晚上 9 點左右才出現，恐龍在午夜前約 ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} 分鐘滅絕，而我們的物種在最後 ${F(M.HUMAN_S)} 秒才登場。</p>
      <p>顯生宙（「可見的生命」）被大滅絕事件分隔，例如 ${EV['end-Permian extinction'] * 1000} 百萬年前的二疊紀末大滅絕，當時海中大部分物種消失，以及 ${EV['dinosaurs die out'] * 1000} 百萬年前終結恐龍的小行星撞擊。</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "一天中的地球歷史",
  },
  {
    kicker: '4.5', title: "生命與地球一起改變", sub: "生物如何重塑空氣、海洋與陸地",
    body: `
      <p class="lede">生命不只是適應地球；它也改變了地球，而這些改變又塑造了後來發生的事。地質學家把地球各系統與生命的這種關係稱為<b>共同演化</b>。</p>
      <p><b>氧氣。</b>早期地球的空氣幾乎沒有游離氧。藍綠菌是行光合作用的單細胞生物，至少在 ${M.GOE[0]} 十億年前就開始釋放氧氣，它們分層的菌蓆留下了稱為<b>疊層石</b>的化石，有些約有 ${M.STROMATOLITE} 十億年。起初，氧氣都被用來使溶解的鐵生鏽，這些鐵沉積成<b>條帶狀鐵層</b>。在約 ${M.GOE[0]} 到 ${M.GOE[1]} 十億年前，氧氣開始在空氣中累積：這就是<b>大氧化事件</b>。<b>圖</b>描繪了這個上升過程（示意：確切的濃度仍有爭議）；今日空氣中有 ${M.O2_NOW}% 是氧。</p>
      <p><b>後來的發展。</b>氧氣讓臭氧在大氣高處形成，保護地表不受紫外線傷害；它也使耗能的動物細胞成為可能，動物在約 ${EV['Cambrian explosion'] * 1000} 百萬年前的寒武紀大爆發中迅速多樣化。</p>
      <p><b>陸地上的植物</b>從約 ${EV['plants on land'] * 1000} 百萬年前開始，改變了陸地本身：根把岩石破碎成<b>土壤</b>，減緩侵蝕，改變河流的流動，而森林的擴張把二氧化碳從空氣中抽走，使氣候變冷。它們被掩埋的遺體成為煤。</p>
      <p>這種回饋至今仍雙向運作：珊瑚建造的石灰岩礁、儲存在土壤中的碳，以及我們呼吸的氧氣，全都由生命造成，而氣候與海洋化學的變化又反過來決定哪些生物能夠興盛。</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "空氣中氧氣隨時間的變化",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "一百個放射性同位素的原子。圖會經歷四個半衰期，然後重新開始。", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["剩下的母原子", `${M.parentsAt(n)}`]]; } },
  parent: { text: "母原子：將會衰變的不穩定原子核。每一個在任何時刻衰變的機率都相同。", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "子原子：穩定的產物。在封閉的岩石中，隨著母原子消失，它們不斷累積。", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "剩下的母原子比例每個半衰期減半：(1/2)ⁿ。", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} 十億年`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "洋殼，從洋脊向兩側被帶開。條紋表示相等的年齡間隔。", facts: () => [['spreading', `每側 ${M.FLOOR.halfRate} cm/yr`]] },
  ridge: { text: "洋中脊，新地殼形成之處：最年輕的海底。", facts: () => [['age', '0']] },
  sea: { text: "上方的海洋。較老的地殼已冷卻收縮，所以上方的海較深。", facts: () => [] },
  cont: { text: "大陸地殼：厚而輕的花崗岩，浮在高處，不易隱沒。", facts: () => [["最古老的岩石", `${A.acasta.age} 十億年`]] },
  drill: { text: "取自海底的鑽探岩芯。底部的玄武岩顯示地殼的年齡。", facts: s => { const km = M.probeKm(s.c); return [["距洋脊", `${k(km)} km`], ['age', `${F(M.ageAt(km))} 百萬年`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `${e.name} 宙。`, facts: () => [['from', `${e.from} 十億年前`], ['to', `${e.to || 'today'}${e.to ? " 十億年前" : ''}`], ["時鐘上", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "地球歷史的里程碑，依年齡排列。", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "指針從午夜的地球形成，掃到下一個午夜的今天。", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["十億年前", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "大氣中的氧氣，以今日 20.95% 的比例表示。這是示意圖：已發表的重建結果並不一致，尤其是在 2 到 0.6 十億年前之間。", facts: s => { const g = M.oxyGa(s.c); return [["十億年前", F(g, 2)], ['oxygen', `今日的 ${Math.round(100 * M.o2At(g))}%`]]; } },
  goe: { text: "大氧化事件：藍綠菌製造的氧氣終於超過岩石與溶解的鐵所能吸收的量。", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} 十億年前`]] },
  life: { text: "改變了地球的生命史里程碑。", facts: () => [['stromatolites', `${M.STROMATOLITE} 十億年前`], ['plants on land', `${EV['plants on land'] * 1000} 百萬年前`]] },
};
