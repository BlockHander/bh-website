// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, chance and amount comes from model.js (the toy blocks are mined there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);
const W = M.WINDOWS;

export const PAGES = [
  {
    kicker: "第 4 章", title: "工作量證明", sub: "以計算換來的共識",
    body: `
      <p class="lede">誰能加入下一個區塊？如果規則是「誰要求誰就能加」，攻擊者可以製造一百萬個假節點，把所有人都投票壓過去（這稱為<b>女巫攻擊</b>）。比特幣改為要求一種無法偽造的東西：<b>計算</b>。</p>
      <p>要製造一個區塊，<b>礦工</b>必須找到一個區塊頭，使它的雜湊低於<b>目標值</b>。因為雜湊看起來是隨機的（而且 SHA-256 具有謎題友善性，見 1.6），唯一的辦法就是嘗試：改變 <b>nonce</b>、雜湊、比較、重複。</p>
      <p>圖中每次嘗試都落在所有可能雜湊的長條上的某處。目標值只接受以 ${M.ZEROS} 個十六進位的零開頭的雜湊，每次嘗試的機率是 1 比 16<sup>${M.ZEROS}</sup> = ${n0(M.EXPECT)}。這個玩具區塊在第 ${n0(M.MINED[0].tries)} 次嘗試時找到：</p>
      ${pre([`${M.MINED[0].data}${M.MINED[0].nonce}`, `→ ${M.MINED[0].hash}`], { r: [1] })}
      <p>找出 nonce 花了 ${n0(M.MINED[0].tries)} 次雜湊；檢查它只需要一次。這種不對稱正是關鍵：區塊製造起來昂貴，驗證起來便宜。本章涵蓋難度（4.1）、時間（4.2）、重新調整（4.3）、分叉（4.4）、攻擊（4.5），以及為這一切付費的獎勵（4.6）。</p>`,
    cam: { target: [ST.pow - 4, 1.6, 0], az: -4, el: 22, dist: 90 }, lit: 'target', look: {}, scene: 'pow',
    fig: "嘗試落在所有雜湊的長條上",
  },
  {
    kicker: '4.1', title: "目標值與難度", sub: "一個區塊需要多少次嘗試",
    body: `
      <p class="lede">如果雜湊是 0 到 2<sup>256</sup> − 1 之間的隨機數，一次嘗試落在目標值 <i>T</i> 以下的機率約為 <i>T</i>/2<sup>256</sup>。所以一個區塊平均需要</p>
      <div class="eq">${tex(String.raw`\text{expected tries} = \frac{2^{256}}{T}`)}</div>
      <p>每多要求一個十六進位的零，<i>T</i> 就除以 16，工作量則乘以 16。圖中以 ${M.ZEROS} 個零挖了 ${M.NBLK} 個玩具區塊：嘗試次數為 ${M.MINED.map(m => n0(m.tries)).join(', ')}，平均 ${n0(Math.round(M.MEAN_TRIES))}，預期為 ${n0(M.EXPECT)}。每次嘗試都是全新的擲硬幣，所以有些區塊很快，有些則需要平均值的許多倍。</p>
      <p>比特幣把目標值寫在區塊頭 4 位元組的 <b>bits</b> 欄位中。<b>難度</b> <i>D</i> 把它與允許的最容易目標值（難度 1，bits 0x1d00ffff）相比，後者約需 2<sup>32</sup> ≈ ${n0(Math.round(M.D1_TRIES / 1e6) * 1e6)} 次嘗試。在難度 <i>D</i> 下，一個區塊約需 <i>D</i> × 2<sup>32</sup> 次雜湊。</p>
      <p>如今挖礦由專用晶片（ASIC）完成，它們只計算雙重 SHA-256，並組織成<b>礦池</b>，依每位成員展示的工作量分配獎勵。</p>`,
    cam: { target: [ST.tries, 3.8, -1], az: -2, el: 6, dist: 52 }, lit: 'triebars', look: {}, scene: 'tries',
    fig: "六個玩具區塊的挖礦：每個區塊的嘗試次數",
  },
  {
    kicker: '4.2', title: "區塊時間是隨機的", sub: "指數分布的等待",
    body: `
      <p class="lede">每秒數百萬次獨立嘗試，每次機率都極小，構成<b>泊松過程</b>：區塊以平均速率隨機出現。等待下一個區塊的時間呈<b>指數分布</b>。</p>
      <div class="eq">${tex(String.raw`P(\text{wait} > t) = e^{-t/${M.MEAN}}`)}</div>
      <p>平均為 ${M.MEAN} 分鐘時，等待超過 30 分鐘的機率是 e<sup>−3</sup> ≈ ${pc(M.P30)}，所以一天會發生好幾次。在上一個區塊之後一分鐘內出現區塊的機率是 1 − e<sup>−0.1</sup> ≈ ${pc(M.P1)}。一半的等待時間短於 ${M.MEDIAN.toFixed(1)} 分鐘（${M.MEAN} ln 2），也就是中位數。</p>
      <p>這個過程沒有記憶：如果已經 20 分鐘沒有區塊，從現在起預期的等待仍然是 ${M.MEAN} 分鐘。礦工並不「接近」一個區塊；每次嘗試都是重新開始。</p>
      <p>這種隨機性使抽籤公平：擁有 5% 算力的礦工大約挖到 5% 的區塊，不需要任何人協調輪到誰。</p>`,
    cam: { target: [ST.expo, 3.4, -1], az: -2, el: 6, dist: 50 }, lit: 'tail', look: {}, scene: 'expo',
    fig: "到下一個區塊的分鐘數",
  },
  {
    kicker: '4.3', title: "重新調整", sub: "讓區塊間隔保持十分鐘",
    body: `
      <p class="lede">更多礦工意味著每秒更多雜湊，區塊就會更快出現。每 ${n0(M.WINDOW)} 個區塊，每個節點會重新計算目標值，使接下來的 ${n0(M.WINDOW)} 個區塊應該花兩週（${n0(M.WINDOW)} × ${M.MEAN} 分鐘 = ${n0(M.WINDOW_MIN)} 分鐘）。</p>
      <div class="eq">${tex(String.raw`D_\text{new} = D_\text{old} \times \frac{${M.WINDOW_MIN.toLocaleString('en-US').replace(',', '{,}')}\ \text{min}}{\text{actual minutes}}`)}</div>
      <p>實際分鐘數是最近 ${n0(M.WINDOW)} 個區塊所花的時間。調整幅度被限制在任一方向 ${M.CLAMP} 倍以內。圖中，在第 3 個區間算力增加了四分之一：區塊每 ${W[2].interval.toFixed(0)} 分鐘出現一次。重新調整把難度提高到 ${W[3].d.toFixed(2)}，間隔又回到 ${W[3].interval.toFixed(0)}。當算力在第 6 個區間降到起始的 ${M.POWER[5]} 時，區塊變慢為 ${W[5].interval.toFixed(1)} 分鐘，直到下一次重新調整。</p>
      ${tbl(['window', "算力", 'difficulty', "每個區塊的分鐘數"], W.map((w, i) => [i + 1, `×${w.h}`, w.d.toFixed(2), w.interval.toFixed(1)]))}
      <p>每個節點都根據鏈中的時間戳記算出相同的新目標值，所以不需要任何人宣布。</p>`,
    cam: { target: [ST.retarget, 3.4, -1], az: -2, el: 6, dist: 52 }, lit: 'interval', look: {}, scene: 'retarget',
    fig: "難度追上算力",
  },
  {
    kicker: '4.4', title: "分叉與最重的鏈", sub: "同時出現兩個區塊",
    body: `
      <p class="lede">有時兩位礦工在幾秒之內於同一高度各找到一個區塊。每個區塊傳遍網路的一部分，節點對最新的區塊產生分歧：這是<b>分叉</b>。</p>
      <p>解決的規則是：跟隨<b>累積工作量最多</b>的鏈（口語上說是最長的鏈）。礦工繼續在自己先看到的區塊上挖。當下一個區塊在 A 之上被找到時，A 的分支工作量較多，每個節點都會切換過去。</p>
      <p>區塊 B 變成<b>過時</b>區塊（常被稱為孤塊）。它的礦工失去獎勵，它的交易回到記憶池；其中大多數也在 A 裡，已經確認。</p>
      <p>所以最新的區塊還不是最終的。每在其上多蓋一個區塊，切換的可能性就更小；一個區塊的深度就是它的<b>確認數</b>。</p>
      <p>舊節點仍然接受的規則變更是<b>軟分叉</b>（SegWit，2017）；它們會拒絕的則是<b>硬分叉</b>，可能使鏈分裂。</p>`,
    cam: { target: [ST.fork + 3, 0.6, 0], az: -4, el: 44, dist: 76 }, lit: 'blockB', look: {}, scene: 'fork',
    fig: "由下一個區塊解決的分叉",
  },
  {
    kicker: '4.5', title: "確認數與 51% 攻擊", sub: "多深才安全？",
    body: `
      <p class="lede">要逆轉一筆付款，攻擊者必須從它之前開始，私下建立一條略過它的更長的鏈，並超越誠實的鏈。設攻擊者擁有算力比例 <i>q</i>，誠實方為 <i>p</i> = 1 − <i>q</i>，這場競賽是一個隨機漫步。</p>
      <p>若 <i>q</i> &lt; <i>p</i>，從落後 <i>z</i> 個區塊追上的機率是 (<i>q</i>/<i>p</i>)<sup><i>z</i></sup>；比特幣白皮書再加入商家等待期間攻擊者的進展，並在 <i>q</i> = 0.1 時得到這張表：</p>
      ${tbl(['z', 'P(attacker catches up)'], M.QTABLE.map(([z, p]) => [z, p.toFixed(7)]))}
      <p>機率隨每個確認數呈指數下降。要低於 0.1%，商家面對 10% 的算力需要 <i>z</i> = ${M.Z01[0][1]}，面對 30% 則需要 <i>z</i> = ${M.Z01[1][1]}。常用的經驗法則是 6 個確認，約一小時。</p>
      <p>若 <i>q</i> ≥ ½，攻擊者最終總能追上：這就是 <b>51% 攻擊</b>。即使如此，它也只能逆轉或審查自己與他人近期的交易；它無法偽造簽章去花費別人的幣。</p>`,
    cam: { target: [ST.race, 3.8, -1], az: -2, el: 6, dist: 50 }, lit: 'odds', look: {}, scene: 'race',
    fig: "攻擊者依深度的成功機率",
  },
  {
    kicker: '4.6', title: "獎勵與供給量", sub: "為什麼有人挖礦",
    body: `
      <p class="lede">每個區塊的第一筆交易稱為 <b>coinbase</b>，沒有輸入：它付給礦工<b>區塊補貼</b>（新幣）加上區塊內所有的手續費。</p>
      <p>補貼從 50 枚幣開始，每 ${n0(M.HALVING)} 個區塊減半，約每 ${M.YEARS_PER_ERA.toFixed(0)} 年一次：減為 ${M.HALVINGS.map(([y, s]) => `${s} in ${y}`).join(', ')}。把每個時期以整數聰加總（每次減半都向下取整），就得到最終存在的總量：</p>
      ${pre([`${M.supplyStr} coins`], { b: [0] })}
      <p>略低於 21 百萬。補貼在 ${M.ERAS.length - 1} 次減半後降到零，約在 2140 年；之後礦工只靠手續費獲得報酬。</p>
      <p>獎勵使誠實挖礦成為最佳策略：擁有多數算力的礦工，延伸鏈比攻擊鏈賺得更多，因為攻擊會損害自己獎勵的價值。新幣要再過 100 個區塊才能花費，所以最終成為過時區塊的獎勵永遠不會被花掉。</p>`,
    cam: { target: [ST.supply - 0.5, 3.6, -1], az: -2, el: 6, dist: 70 }, lit: 'subsidy', look: {}, scene: 'supply',
    fig: "補貼減半，供給量趨於平緩",
  },
];

export const PLATES = {
  miner: { text: "礦工：建立區塊頭，然後以一個又一個 nonce 雜湊它。", facts: s => [['nonce', M.TRIES[M.powAt(at(s, 'pow')).k].nonce]] },
  hashes: { text: "所有可能的雜湊，由小到大。每次嘗試隨機落在某處。", facts: s => [["這次嘗試", `${M.TRIES[M.powAt(at(s, 'pow')).k].hash.slice(0, 12)}…`]] },
  target: { text: `目標值：只有低於它的雜湊才算。這裡是 ${n0(M.EXPECT)} 次嘗試中的 1 次。`, facts: () => [["需要的零", M.ZEROS], ["每次嘗試的機率", `${n0(M.EXPECT)} 分之 1`]] },
  triebars: { text: "每個玩具區塊用了多少個 nonce。每次嘗試都獨立，所以次數差異很大。", facts: () => M.MINED.map((m, i) => [`block ${i + 1}`, n0(m.tries)]) },
  expect: { text: "預期的嘗試次數：每要求一個十六進位的零就是 16。", facts: () => [['expected', n0(M.EXPECT)], ["此處的平均", n0(Math.round(M.MEAN_TRIES))]] },
  density: { text: `等待下一個區塊的指數密度，平均 ${M.MEAN} 分鐘。`, facts: () => [['median', `${M.MEDIAN.toFixed(1)} min`]] },
  tail: { text: "陰影區域：等待超過 t 的機率。", facts: s => { const x = M.expoAt(at(s, 'expo')).x; return [['t', `${x.toFixed(0)} min`], ['chance', pc(M.pLonger(x))]]; } },
  interval: { text: "每個 2016 個區塊的區間中，每個區塊的分鐘數。", facts: () => W.map((w, i) => [`window ${i + 1}`, `${w.interval.toFixed(1)} min`]) },
  power: { text: "總算力，相對於第一個區間。", facts: () => M.POWER.map((h, i) => [`window ${i + 1}`, `×${h}`]) },
  mainchain: { text: "分叉之前大家同意的鏈。", facts: () => [['height', M.FORK_H]] },
  blockA: { text: "區塊 A：得到下一個區塊的分支，因此勝出。", facts: () => [['status', "鏈中"]] },
  blockB: { text: "區塊 B：有效，但在工作量較少的分支上。它的交易回到記憶池。", facts: () => [['status', 'stale']] },
  next: { text: "建立在 A 之上的下一個區塊：A 的分支現在累積的工作量更多。", facts: () => [['height', M.FORK_H + 2]] },
  odds: { text: "中本聰的公式：擁有算力比例 q 的攻擊者，從落後 z 個區塊最終能超越的機率。", facts: s => { const z = Math.round(M.raceAt(at(s, 'race')).z); return M.QS.map(q => [`q = ${q}，z = ${z}`, M.catchUp(q, z).toFixed(6)]); } },
  zdot: { text: "商家選擇的深度：付款之上有多少個區塊。", facts: s => [['z', Math.round(M.raceAt(at(s, 'race')).z)]] },
  subsidy: { text: "每個區塊的新幣：50，每 210,000 個區塊減半。", facts: () => M.ERAS.slice(0, 6).map((e, i) => [`era ${i + 1}`, e.sub / M.SAT]) },
  total: { text: "所有曾經發行的幣，以整數聰加總。", facts: () => [['limit', M.supplyStr]] },
};
