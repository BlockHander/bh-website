// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every digest and count comes from model.js (SHA-256 computed in ../crypto.js).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const FC = M.FIRST_COLLISION;

export const PAGES = [
  {
    kicker: "第 1 章", title: "雜湊函數", sub: "任何資料的指紋",
    body: `
      <p class="lede"><b>密碼學雜湊函數</b>接受任意長度的輸入，回傳一個簡短、固定長度的輸出，稱為<b>摘要</b>。每一條區塊鏈都建立在它之上。</p>
      <p>比特幣使用 <b>SHA-256</b>，由美國國家標準與技術研究院（NIST）於 2001 年發布，並於 2002 年標準化為 FIPS 180-2。它的摘要永遠是 ${M.DIGEST_BITS} 位元，寫成 ${M.HEX_DIGITS} 個十六進位數字（每個數字 4 位元）。</p>
      ${pre(M.INPUTS.slice(0, 2).map((x, i) => `SHA-256("${x}") = ${M.DIGESTS[i]}`), { r: [0, 1] })}
      <p>這兩個輸入只差一個大寫字母，摘要卻看不出任何相似之處。一個五位元組的單字和一則 ${M.bytesOf(M.INPUTS[2])} 位元組的付款備註，輸出都是 ${M.DIGEST_BITS} 位元。</p>
      <p>本章談的是什麼讓雜湊函數有用：它必須讓什麼事變難（1.1）、難到什麼程度（1.2）、SHA-256 內部如何運作（1.3），以及每條區塊鏈用它建立的三種結構：<b>雜湊指標</b>（1.4）、<b>默克爾樹</b>（1.5）與<b>承諾</b>（1.6）。</p>`,
    cam: { target: [ST.hash, 2.0, 0], az: -4, el: 16, dist: 78 }, lit: 'sha', look: {}, scene: 'hash',
    fig: "訊息進入 SHA-256，輸出摘要",
  },
  {
    kicker: '1.1', title: "雜湊必須保證什麼", sub: "確定性、快速，且難以逆向",
    body: `
      <p class="lede">雜湊函數是<b>確定性的</b>（相同輸入永遠得到相同摘要），而且計算<b>很快</b>。密碼學雜湊函數再加上三件必須很難做到的事。</p>
      ${tbl(['property', "難以找出……"], [
        ["<b>原像抗性</b>", "任何摘要為給定值 <i>h</i> 的輸入"],
        ["<b>第二原像抗性</b>", "與給定輸入有相同摘要的另一個輸入"],
        ["<b>碰撞抗性</b>", "任意兩個摘要相同的不同輸入"]])}
      <p>碰撞一定存在：輸入有無限多種，而摘要只有 2<sup>${M.DIGEST_BITS}</sup> 個。我們得到的保證是，沒有人能<i>找出</i>一個。</p>
      <p>好的雜湊還有<b>雪崩效應</b>：改變輸入的一個位元，每個輸出位元都以二分之一的機率翻轉。圖中，「${esc(M.AV[0])}」與「${esc(M.AV[1])}」只差一個字元，而它們的摘要有 <b>${M.DIGEST_BITS} 位元中的 ${M.AV_FLIP} 位元</b>不同，接近預期的 ${M.DIGEST_BITS / 2}。</p>
      <p>這就是摘要能當作指紋的原因：它不會透露輸入的哪個部分改變，只會顯示有東西改變了。</p>`,
    cam: { target: [ST.aval, 1.6, -1.6], az: -6, el: 38, dist: 42 }, lit: 'bits', look: {}, scene: 'aval',
    fig: "改變一個字元，約一半位元翻轉",
  },
  {
    kicker: '1.2', title: "多難才算難？", sub: "暴力搜尋與生日界限",
    body: `
      <p class="lede">對於理想的 <i>n</i> 位元雜湊，最佳攻擊方式是隨機嘗試輸入。</p>
      <p>要命中某個給定摘要（原像），約需 2<sup><i>n</i></sup> 次嘗試：對 SHA-256 而言，2<sup>256</sup> ≈ 1.16 × 10<sup>77</sup>。要找到<i>任意</i>兩個發生碰撞的輸入，只需約 2<sup><i>n</i>/2</sup> 次，因為每個新摘要都可能與先前任何一個相同。這就是<b>生日界限</b>：</p>
      <div class="eq">${tex(String.raw`P(\text{collision among } k) \approx 1 - e^{-k(k-1)/2N}`)}</div>
      <p>當 <i>N</i> = 365 個生日時，${M.HALF_DAYS} 個人就有超過一半的機率讓其中兩人生日相同。圖中使用玩具雜湊，也就是 SHA-256 的前 ${M.TOY_BITS} 位元（<i>N</i> = ${n0(M.TOY_N)}）。機率在 <i>k</i> = ${M.HALF_TOY} 時超過二分之一，約為 1.18√<i>N</i>。對 “tx 0”、“tx 1”……逐一雜湊，在第 ${FC.tries} 次嘗試找到第一個真正的碰撞：“tx ${FC.a}” 與 “tx ${FC.b}” 都以 <code>${FC.h}</code> 開頭。</p>
      <p>對 SHA-256 而言，√<i>N</i> = 2<sup>128</sup> ≈ 3.4 × 10<sup>38</sup> 次嘗試，遠超任何電腦的能力。較弱的雜湊已被攻破：第一個 SHA-1 碰撞於 2017 年公布，SHA-1 已不再被信任用於簽章。</p>`,
    cam: { target: [ST.bday, 3.9, -1], az: -2, el: 6, dist: 58 }, lit: 'bcurve', look: {}, scene: 'bday',
    fig: "隨著輸出累積，碰撞的機率",
  },
  {
    kicker: '1.3', title: "SHA-256 內部", sub: "補位、區塊與鏈結值",
    body: `
      <p class="lede">SHA-256 以 <b>${M.BLOCK_BITS} 位元的區塊</b>讀取輸入。首先對訊息做<b>補位</b>：一個 1 位元，接著是零，再接上 64 位元數字表示的訊息長度，使總長度剛好是整數個區塊。</p>
      <p>圖中的訊息長 ${M.LONG_BYTES} 位元組。加上補位（${M.PAD_BYTES} 位元組）後，剛好填滿 ${M.LONG_BLOCKS} 個 64 位元組的區塊。</p>
      <p><b>鏈結值</b>由八個 32 位元的字組成，從固定常數 <i>H</i><sub>0</sub> 開始。<b>壓縮函數</b>經過 ${M.ROUNDS} 回合的加法、旋轉與位元邏輯運算，把一個區塊混入其中，再把結果傳下去。最後的鏈結值就是摘要。</p>
      ${pre(M.LONG_CHAIN.map((h, i) => `${i === 0 ? 'H0     ' : i === M.LONG_BLOCKS ? 'digest ' : `H${i}     `} ${h}`), { r: [M.LONG_BLOCKS], b: [0] })}
      <p>這種設計（Merkle–Damgård）意味著雜湊一個巨大的檔案，每次只需要一個區塊與一個鏈結值的記憶體。比特幣會雜湊兩次，也就是 SHA-256 的 SHA-256，用於區塊頭與交易 ID。</p>`,
    cam: { target: [ST.rounds, 2.4, 0], az: -4, el: 14, dist: 64 }, lit: 'chainval', look: {}, scene: 'rounds',
    fig: "區塊折入鏈結值",
  },
  {
    kicker: '1.4', title: "雜湊指標", sub: "任何修改都會被看出的鏈",
    body: `
      <p class="lede"><b>雜湊指標</b>是指向資料的引用，加上該資料的雜湊。跟著它走，你就能檢查資料自指標建立以來有沒有改變。</p>
      <p>用雜湊指標把紀錄連起來，就得到<b>雜湊鏈</b>：每筆紀錄儲存前一筆紀錄的雜湊，而它自己的雜湊也涵蓋這個儲存的值。圖中串連了 ${M.RECORDS.length} 筆紀錄。</p>
      ${pre(M.RECORDS.map((r, i) => `${String(i + 1)}  前一個 ${(i ? M.CHAIN[i - 1] : '0'.repeat(64)).slice(0, 8)}  ${r.padEnd(18)} 雜湊 ${M.CHAIN[i].slice(0, 8)}`))}
      <p>現在有人把紀錄 ${M.TAMPER.k + 1} 改成「${esc(M.TAMPER.to)}」。它的雜湊改變，所以紀錄 ${M.brokenLink + 1} 所儲存的指標不再吻合。要掩蓋這次修改，偽造者必須把之後每一筆紀錄也全部改寫，一路到最新的一筆。</p>
      <p>因此，只要記住<b>最新的雜湊</b>，就能偵測歷史中任何位置的改變。Stuart Haber 與 W. Scott Stornetta 在 1991 年用這個方法為文件加上時間戳記；區塊鏈就是由區塊組成的雜湊鏈。</p>`,
    cam: { target: [ST.chain, 0.6, 0], az: -4, el: 44, dist: 96 }, lit: 'pointers', look: {}, scene: 'chain',
    fig: "修改會使下一個指標斷裂",
  },
  {
    kicker: '1.5', title: "默克爾樹", sub: "許多交易共用一個雜湊，以及簡短的證明",
    body: `
      <p class="lede"><b>默克爾樹</b>（Ralph Merkle，1979）把許多項目雜湊成一個。先雜湊每個項目得到葉節點，再把葉節點兩兩雜湊，再把這些雜湊兩兩雜湊，一直到單一的<b>默克爾根</b>。</p>
      <p>圖中的樹有 ${M.TXS.length} 筆交易、${M.DEPTH} 層；根以 <code>${M.ROOT.slice(0, 12)}</code> 開頭。只要改動任何一筆交易，根就會改變。（當某一層的雜湊數量是奇數時，比特幣會把最後一個與自己配對。）</p>
      <p>要證明「${esc(M.TXS[M.PROVE])}」在這棵樹裡，你只需要送出<b>每一層的兄弟雜湊</b>：共 ${M.PROOF.length} 個雜湊。檢查者先雜湊該筆交易，依序與每個兄弟雜湊合併，再把結果與自己已信任的根比對。這裡兩者吻合。</p>
      ${tbl(['transactions', "證明中的雜湊數"], M.SCALE.map(([n, k]) => [n0(n), k]))}
      <p>證明的長度隨項目數的 log<sub>2</sub> 增長。輕量錢包只保留區塊頭（每個區塊頭含有其默克爾根），並請求這些簡短的證明：這就是比特幣白皮書中的<b>簡化付款驗證</b>。</p>`,
    cam: { target: [ST.merkle, 4.2, 0], az: -2, el: 10, dist: 70 }, lit: 'proof', look: {}, scene: 'merkle',
    fig: "默克爾樹與三個雜湊的證明",
  },
  {
    kicker: '1.6', title: "承諾", sub: "現在封存一個值，之後再打開",
    body: `
      <p class="lede"><b>承諾</b>讓你現在就固定一個值而不顯示它，之後再證明它是什麼。公布 <i>c</i> = H(salt ‖ value)；之後揭露鹽與值，任何人都能重新雜湊並比對。</p>
      <p>它必須具有<b>隱藏性</b>（<i>c</i> 不透露任何關於該值的資訊）與<b>綁定性</b>（你不能把它打開成另一個值）。綁定性來自碰撞抗性。隱藏性則需要<b>隨機鹽</b>：沒有它，任何人都可以雜湊「heads」與「tails」，看哪一個吻合。</p>
      ${pre([`H("heads")       = ${M.short(M.C_NOSALT[0], 16)}`, `H("tails")       = ${M.short(M.C_NOSALT[1], 16)}`, `H(salt+"heads")  = ${M.short(M.C_HASH, 16)}   已公布`, `H(salt+"tails")  = ${M.short(M.C_OTHER, 16)}`], { b: [2] })}
      <p>圖中，承諾者用鹽 <code>${M.COMMIT.salt}</code> 封存「${M.COMMIT.guess}」，公布雜湊，之後再揭露兩者；驗證者重新雜湊的結果吻合。</p>
      <p>一個相關的性質是<b>謎題友善性</b>：除了大量嘗試之外，沒有捷徑能找到雜湊落在目標範圍內的輸入，這正是工作量證明所依賴的（第 4 章）。</p>`,
    cam: { target: [ST.commit, 2.2, 0], az: -4, el: 14, dist: 80 }, lit: 'commitment', look: {}, scene: 'commit',
    fig: "加了鹽的承諾，先公布再打開",
  },
];

export const PLATES = {
  input: { text: "任何資料都可以：文字、檔案、交易。雜湊函數把它當成位元組來讀。", facts: s => [['now', `${M.bytesOf(M.INPUTS[M.hashAt(at(s, 'hash')).k])} bytes`]] },
  sha: { text: "SHA-256：確定性、快速，而且設計成輸出看起來像隨機。", facts: () => [["區塊大小", `${M.BLOCK_BITS} bits`], ['rounds', M.ROUNDS], ['output', `${M.DIGEST_BITS} bits`]] },
  digest: { text: "摘要，輸入的指紋。輸入的任何改變都會讓它完全不同。", facts: s => [["摘要開頭", M.DIGESTS[M.hashAt(at(s, 'hash')).k].slice(0, 16)]] },
  bits: { text: "兩個摘要的 256 個位元，逐一比較。紅色位元表示不同。", facts: s => { const r = M.avAt(at(s, 'aval')).rows; return [['compared', `${r * M.AV_GRID} bits`], ['differ', M.flippedIn(r)], ["全部 256", `${M.AV_FLIP} differ`]]; } },
  pair: { text: "兩則只差一個字元的訊息。", facts: () => [['first', esc(M.AV[0])], ['second', esc(M.AV[1])]] },
  bcurve: { text: `${M.TOY_BITS} 位元雜湊的 n 個輸出中，至少有兩個相同的機率。`, facts: s => { const n = M.bdayAt(at(s, 'bday')).n; return [['n', n], ['chance', `${(100 * M.pApprox(n)).toFixed(1)}%`]]; } },
  half: { text: "機率超過二分之一之處：約為可能輸出數平方根的 1.18 倍。", facts: () => [['N', n0(M.TOY_N)], ["½ 時的 n", M.HALF_TOY]] },
  first: { text: "一個真正的碰撞，由雜湊 “tx 0”、“tx 1”……並只保留前 16 位元找到。", facts: () => [['inputs', `tx ${FC.a}、tx ${FC.b}`], ["共有的 16 位元", FC.h], ['tries', FC.tries]] },
  blocks: { text: "補位後的訊息：一個 1 位元、零，以及以 64 位元數字表示的長度。", facts: () => [['message', `${M.LONG_BYTES} bytes`], ['padding', `${M.PAD_BYTES} bytes`], ['blocks', M.LONG_BLOCKS]] },
  compress: { text: `壓縮函數：${M.ROUNDS} 回合，把一個 ${M.BLOCK_BITS} 位元的區塊混入鏈結值。`, facts: s => [['round', M.roundsAt(at(s, 'rounds')).round]] },
  chainval: { text: "八個 32 位元的字，從一個區塊帶到下一個區塊。它從固定常數 H₀ 開始；最後一個就是摘要。", facts: () => [["H₀ 開頭", M.LONG_CHAIN[0].slice(0, 16)], ["摘要開頭", M.LONG_CHAIN.at(-1).slice(0, 16)]] },
  records: { text: "每筆紀錄保存自己的資料與前一筆紀錄的雜湊；它自己的雜湊涵蓋這兩者。", facts: () => [['records', M.RECORDS.length]] },
  pointers: { text: "雜湊指標：前一筆紀錄在哪裡，以及它的雜湊原本是什麼。", facts: () => [["最新雜湊", M.CHAIN.at(-1).slice(0, 16)]] },
  tamper: { text: "事後的修改。它改變這筆紀錄的雜湊，因此使下一筆紀錄的指標斷裂。", facts: () => [["改為", esc(M.TAMPER.to)], ["新雜湊開頭", M.CHAIN_T[M.TAMPER.k].slice(0, 8)]] },
  leaves: { text: "各筆交易，各自雜湊：樹的葉節點。", facts: () => [['leaves', M.TXS.length]] },
  nodes: { text: "每個節點是其兩個子節點串接後的雜湊。", facts: () => [['levels', M.DEPTH]] },
  root: { text: "默克爾根：只要任何一筆交易改變它就會改變的單一雜湊。比特幣把它放在區塊頭裡。", facts: () => [["根開頭", M.ROOT.slice(0, 16)]] },
  proof: { text: "單一交易的證明：每層一個兄弟雜湊。向上重新雜湊，並與根比對。", facts: () => [['proving', esc(M.TXS[M.PROVE])], ["送出的雜湊", M.PROOF.length], ['result', M.PROOF_OK ? "與根吻合" : "不吻合"]] },
  committer: { text: "承諾者在揭露之前，保密自己的猜測與一個隨機鹽。", facts: () => [['guess', M.COMMIT.guess], ['salt', M.COMMIT.salt]] },
  commitment: { text: "承諾：H(salt + guess)。具有隱藏性（靠鹽）與綁定性（靠碰撞抗性）。", facts: () => [['published', M.C_HASH.slice(0, 16)]] },
  verifier: { text: "驗證者持有承諾，揭露之後重新雜湊 salt + guess 來檢查。", facts: s => [['status', M.commitAt(at(s, 'commit')).check >= 1 ? 'matches' : "等待揭露"]] },
};
