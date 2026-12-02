// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "第 5 章", title: "權益證明", sub: "以保證金換來的共識",
    body: `
      <p class="lede">工作量證明讓投票花費電力。<b>權益證明</b>讓投票花費被鎖住且可被沒收的金錢：驗證者存入幣（它的<b>質押</b>），並按質押比例被選為區塊提出者。</p>
      <p>圖中為 ${M.SLOTS} 個時槽各抽出一位提出者，做法是把時槽編號與共用的隨機種子一起雜湊，看結果落在誰的質押範圍內。驗證者 6 持有質押的 ${M.TOTAL} ETH 中的 ${M.STAKES[5]}（${pc(M.STAKES[5] / M.TOTAL, 2)}），所以它的合理份額是 ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} 個時槽；它實際被抽中 ${M.COUNTS[5]} 次。</p>
      <p>每個節點都能重複這次抽選，所以大家對下一位提出者是誰意見一致。以太坊每個時期（epoch）會混入新的隨機性（RANDAO），使順序無法提前很久得知。</p>
      <p>選出提出者是容易的部分。本章其餘部分談的是一組驗證者（其中一些可能不誠實）如何對一條鏈達成共識：容錯（5.1）、法定人數（5.2）、投票輪次（5.3）、以太坊的最終性（5.4）、罰沒（5.5）與合併（5.6）。</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "依質押抽出的提出者",
  },
  {
    kicker: '5.1', title: "拜占庭容錯", sub: "在部分節點說謊時仍能達成共識",
    body: `
      <p class="lede">當機的節點只是沉默。<b>拜占庭</b>節點則什麼都可能做：說謊、對不同節點送出不同的值，或串通。這個名稱來自 Lamport、Shostak 與 Pease 1982 年的論文，內容是一群將軍在其中有些人是叛徒的情況下，必須對作戰計畫達成一致。</p>
      <p>他們的結果是：有 <i>f</i> 個拜占庭節點時，只有節點總數至少為</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>才可能達成共識。圖中，${M.BFT_N} 個節點可容忍 ${M.BFT_F} 個說謊者。說謊者對一些節點送出 A，對另一些送出 B，但每個誠實節點會從其他誠實節點聽到 A，並跟隨多數。</p>
      ${tbl(["節點數 n", "可容忍的說謊者 f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p><b>法定人數</b>，也就是採取行動所需的相符投票數，是 2<i>f</i> + 1。權益證明鏈計算的是質押，而不是節點：只要拜占庭方持有不到三分之一，就是安全的。</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "四個節點中有一個說謊者",
  },
  {
    kicker: '5.2', title: "法定人數會重疊", sub: "為什麼三分之二是神奇數字",
    body: `
      <p class="lede">為什麼法定人數是 2<i>f</i> + 1？因為任何兩個法定人數必定共享一個誠實節點，所以它們永遠不可能核准兩個互相衝突的區塊。</p>
      <p>在 <i>n</i> 個中取兩個大小為 <i>q</i> 的法定人數，至少共享 2<i>q</i> − <i>n</i> 個成員。當 <i>n</i> = ${M.QN}、<i>q</i> = ${M.QQ} 時，那是 ${M.minOverlap(M.QN)} = <i>f</i> + 1。其中至多 <i>f</i> = ${M.QF} 個是拜占庭節點，所以至少有一位誠實的驗證者兩邊都簽了，而誠實的驗證者絕不會簽署兩個衝突的區塊。</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>如果法定人數更小，重疊的部分可能全是拜占庭節點，網路的兩半就可能各自最終確定不同的區塊。這種分裂是<b>安全性</b>的失敗。</p>
      <p>代價是<b>活性</b>：如果離線的驗證者超過 <i>f</i> 個，就湊不出法定人數，鏈會停止最終確定，直到他們回來。BFT 系統選擇停擺，而不是分叉。</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "兩個法定人數，一個重疊",
  },
  {
    kicker: '5.3', title: "投票輪次", sub: "提議、準備、提交",
    body: `
      <p class="lede">經典的 BFT 協定，例如 PBFT（Castro 與 Liskov，1999）和 Tendermint（2014），以多輪投票對每個區塊達成共識。</p>
      <p><b>領導者</b>提議一個區塊。在<b>準備</b>階段，每位驗證者告訴其他所有人它看到了那個區塊；收到一個法定人數的相符訊息後，它就知道誠實的驗證者看到的是同一個。在<b>提交</b>階段，每位驗證者告訴其他所有人它已準備好；收到一個法定人數的這類訊息後就提交。該區塊隨即<b>最終確定</b>：沒有任何分叉能推翻它。</p>
      <p>圖中計算了 ${M.RN} 位驗證者的訊息數：${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}，共 ${M.MSGS}。全員對全員的階段按 <i>n</i><sup>2</sup> 增長：100 位驗證者每個區塊需要 ${n0(M.msgs(100))} 則訊息。</p>
      <p>如果領導者故障或沉默，逾時會觸發<b>視圖變更</b>，換成下一位領導者。工作量證明沒有輪次，也沒有最終的時刻，只有不斷增加的確認數；BFT 的最終性是立即的，但限制了能對每個區塊投票的驗證者數量。</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "一輪中的訊息",
  },
  {
    kicker: '5.4', title: "以太坊的最終性", sub: "時槽、時期與檢查點",
    body: `
      <p class="lede">以太坊的驗證者太多，不可能全部對每個區塊投票。所以它把時間切開，並把投票分散開來。</p>
      <p>時間以 ${M.SLOT_S} 秒的<b>時槽</b>運行；每個時槽有一位隨機選出的提出者。${M.EPOCH_SLOTS} 個時槽組成一個 ${M.EPOCH_S} 秒（${M.EPOCH_MIN} 分鐘）的<b>時期</b>，每位活躍的驗證者每個時期投票一次。</p>
      <p>每個時期的第一個時槽是<b>檢查點</b>。當持有三分之二質押的驗證者為它投票時，它被<b>證成</b>；當下一個檢查點也被證成時，第一個就被<b>最終確定</b>。這大約需要 ${M.FINAL_EPOCHS} 個時期，${M.FINAL_MIN} 分鐘。</p>
      <p>在最終確定的檢查點之間，分叉選擇規則（LMD GHOST）根據最新的投票挑出鏈的頭部，所以每個時槽都持續有區塊產生。這種混合稱為 Gasper，兼具最長鏈協定穩定的出塊與 BFT 的最終性。</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "每個時期 32 個時槽，檢查點被最終確定",
  },
  {
    kicker: '5.5', title: "罰沒", sub: "可被沒收的質押",
    body: `
      <p class="lede">在工作量證明中，拜占庭節點只是浪費電力。在權益證明中，簽署兩個衝突訊息的驗證者會被<b>罰沒</b>：它的一部分保證金被銷毀，並被強制退出。</p>
      <p>有兩種行為可被罰沒：為同一個時槽提議兩個不同的區塊，以及以與先前投票相矛盾的方式作證（雙重投票，或包夾另一票的投票）。兩者都由驗證者自己的簽章證明，所以任何人都能提交證據。</p>
      <p>圖中，衝突的檢查點 A 與 B 各有 ${M.SN} 票中的 ${M.SQ} 票。它們在 ${M.SBOTH.length} 位驗證者上重疊，也就是三分之一，而且其中每一位都兩邊都簽了。這就是<b>可問責的安全性</b>：兩個衝突的最終確定檢查點，至少需要三分之一的質押可證明地違反規則。</p>
      <p>被罰沒的驗證者要等 ${n0(M.SLASH_EPOCHS)} 個時期（約 ${M.SLASH_DAYS.toFixed(0)} 天）才能退出，它的罰款隨同期間被罰沒的其他人數增加：${M.MULT} × 他們佔全部質押的比例。如果三分之一的人一起被罰沒，他們幾乎會失去一切。啟用一位驗證者需要 ${M.MIN_DEPOSIT} ETH；自 2025 年起，一位驗證者最多可持有 ${n0(M.MAX_EFFECTIVE)}。</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "三分之一的質押兩邊都簽了",
  },
  {
    kicker: '5.6', title: "合併", sub: "從工作量證明到權益證明",
    body: `
      <p class="lede">以太坊於 2015 年以工作量證明啟動。在 ${M.MERGE}，它不停機地切換到權益證明：切換之後的區塊延續同一條鏈，帳戶與歷史都相同。</p>
      <p>一條權益證明的信標鏈自 2020 年十二月起就與它並行運作。在合併時，舊鏈的區塊不再被挖出，改由信標鏈的驗證者提議，每個 ${M.SLOT_S} 秒的時槽一個。</p>
      <p>以太坊基金會估計，這次切換使網路的能源使用量減少約 ${M.ENERGY_CUT}%：驗證只需要一台普通電腦，而不是一整倉庫的挖礦硬體。</p>
      <p>權益證明也有自己的問題。不再質押的舊金鑰被濫用不需要任何成本，所以離線好幾個月的節點，應該從它信任的最近一個檢查點開始（<b>弱主觀性</b>）。而且質押往往集中在大型質押服務中，這引發了驗證到底有多去中心化的疑問。</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "先是被挖出的區塊，之後是被驗證的時槽",
  },
];

export const PLATES = {
  validators: { text: "驗證者：各自鎖定了一筆保證金。這裡每枚幣是 32 ETH。", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "每位驗證者被抽中提出區塊的時槽數。", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "合理份額：時槽數 × 質押 ÷ 總質押。", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "此時槽的提出者：種子與時槽編號的 SHA-256，對總質押取模。", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "誠實的節點對所有人送出相同的值，並跟隨所聽到內容的多數。", facts: () => [['nodes', M.BFT_N], ["可容忍的說謊者", M.BFT_F]] },
  traitor: { text: "拜占庭節點：這裡它對一些節點說 A，對另一些說 B。", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "每個節點把自己的值送給其他三個。", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} 位驗證者，其中至多 ${M.QF} 位是拜占庭節點。`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "簽署區塊 A 的法定人數。", facts: () => [['size', M.QQ]] },
  quorumB: { text: "簽署衝突區塊 B 的法定人數。", facts: () => [['size', M.QQ]] },
  both: { text: "兩個法定人數中都有的驗證者：至少 f + 1，所以至少有一位誠實。", facts: () => [['overlap', M.QBOTH.length], ["拜占庭節點至多", M.QF]] },
  lines: { text: "每行一位驗證者；時間由左向右。驗證者 1 在這一輪擔任領導者。", facts: () => [['validators', M.RN]] },
  propose: { text: "領導者把它的區塊送給所有人。", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "每個人告訴所有人它看到哪個區塊。", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "每個人告訴所有人它已準備好提交。收到一個法定人數的這類訊息，區塊就最終確定。", facts: () => [['messages', M.PHASES[2][1]], ["本輪總數", M.MSGS]] },
  slots: { text: `每個時槽 ${M.SLOT_S} 秒，每個時期 ${M.EPOCH_SLOTS} 個。`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "檢查點：獲得三分之二質押即被證成，下一個被證成時即最終確定。", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "質押相等的驗證者。", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "檢查點 A，獲得三分之二的票。", facts: () => [['votes', M.SQ]] },
  checkB: { text: "檢查點 B，與 A 衝突，同樣獲得三分之二。", facts: () => [['votes', M.SQ]] },
  slashed: { text: "兩邊都簽署的驗證者：可證明不誠實，被罰沒。", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["關聯罰款", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "以工作量證明挖出的區塊，如同以太坊自 2015 年起的運作方式。", facts: () => [['until', M.MERGE]] },
  poschain: { text: "由驗證者提議的區塊，每個時槽一個。", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `合併，${M.MERGE}：同一條鏈，現在由質押達成共識。`, facts: () => [["節省的能源", `約 ${M.ENERGY_CUT}%`]] },
};
