// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every amount, hash and count comes from model.js; the genesis header is rebuilt and hashed there.
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const U = M.UTXO, G = M.GENESIS;

export const PAGES = [
  {
    kicker: "第 3 章", title: "交易與區塊", sub: "人人保存的帳本",
    body: `
      <p class="lede">銀行保存一本帳本，大家都信任它。區塊鏈沒有銀行：<b>每個節點各自保存完整的副本</b>，而且它們必須對內容達成一致。</p>
      <p>困難之處在於<b>雙重花費</b>。數位貨幣只是資料，而資料可以複製。是什麼阻止 Alice 把同一枚幣同時寄給 Bob 和 Carol？有一位帳本保管者時，保管者會拒絕第二筆付款。沒有保管者時，每個節點都必須對哪一筆付款先發生達成共識。</p>
      <p>答案分成兩半。本章是第一半：付款如何被記錄（<b>交易</b>，3.1–3.3）與打包（<b>區塊</b>，3.4–3.5），以及節點如何保存尚未進入區塊的付款（3.6）。第 4 章與第 5 章是後半：節點如何對哪些區塊算數達成共識。</p>
      <p>圖中，一筆付款從一個節點出發，以點對點方式被轉發，直到全部 ${M.NODES} 個節點都收到。</p>`,
    cam: { target: [ST.ledger, 0.8, 0], az: -4, el: 40, dist: 58 }, lit: 'payment', look: {}, scene: 'ledger',
    fig: "一筆付款被轉發給每個節點",
  },
  {
    kicker: '3.1', title: "未花費輸出", sub: "比特幣的幣就是輸出",
    body: `
      <p class="lede">比特幣沒有帳戶餘額。一筆交易<b>花費</b>先前交易的輸出，並<b>建立新的輸出</b>。你擁有的幣，就是鎖定在你金鑰上的<b>未花費交易輸出</b>（UTXO）。</p>
      <p>一個輸出必須<b>整個</b>花掉，就像一張鈔票。為了付給 Bob ${M.coins(U.outs[0][1])}，Alice 花費她面額 ${U.ins.map(([, v]) => M.coins(v)).join(' and ')} 的輸出（共 ${M.coins(M.IN_SUM)}），為 Bob 建立一個 ${M.coins(U.outs[0][1])} 的輸出，再建立一個 ${M.coins(U.outs[1][1])} 的輸出回到自己手上，作為<b>找零</b>。</p>
      ${pre([...U.ins.map(([w, v]) => `in    ${M.coins(v).padStart(6)}  ${w}`), ...U.outs.map(([w, v]) => `out   ${M.coins(v).padStart(6)}  ${w}`), `手續費   ${M.coins(M.FEE).padStart(6)}  輸入 − 輸出`], { r: [0, 1], b: [2, 3] })}
      <p>輸入減去輸出，這裡是 ${M.coins(M.FEE)}，就是給收錄這筆交易者的<b>手續費</b>。金額都是整數的<b>聰</b>（1 枚幣 = ${n0(M.SAT)}）。</p>
      <p>節點會對照未花費輸出的集合來檢查交易：每個輸入都必須在其中，花費後就把它移除，所以第二次花費是無效的。</p>`,
    cam: { target: [ST.utxo, 1.2, 0.4], az: -4, el: 30, dist: 58 }, lit: 'tx', look: {}, scene: 'utxo',
    fig: "花費兩個輸出，建立兩個輸出",
  },
  {
    kicker: '3.2', title: "鎖定腳本", sub: "誰可以花費一個輸出",
    body: `
      <p class="lede">每個輸出都帶有一小段程式，也就是它的<b>鎖定腳本</b>。要花費它，花費者必須提供<b>解鎖腳本</b>。節點把兩者一起在堆疊上執行；只有執行結果以 TRUE 結束，這個輸出才可被花費。</p>
      <p>常見的「支付到公鑰雜湊」（P2PKH）鎖定條件是：<i>出示一把雜湊後等於這個值的公鑰，以及用它做出的有效簽章</i>。</p>
      ${pre(M.RUN_OK.trace.map(([op, st]) => `${op.padEnd(15)} [${st.join(', ')}]`), { b: [0, 1], r: [M.SCRIPT.length - 1] })}
      <p>OP_DUP 複製公鑰；OP_HASH160 雜湊它（先 SHA-256 再 RIPEMD-160）；OP_EQUALVERIFY 在它與鎖定條件中的雜湊不同時中止腳本；OP_CHECKSIG 檢查簽章，留下 TRUE。</p>
      <p>若換成另一把金鑰，雜湊會不同，腳本會在 OP_EQUALVERIFY 中止（此處執行結果：${M.RUN_BAD.ok ? 'passes' : 'fails'}）。腳本沒有迴圈，所以每個腳本都很快就會結束。</p>`,
    cam: { target: [ST.script - 1.4, 2.6, -1], az: 0, el: 10, dist: 46 }, lit: 'stack', look: {}, scene: 'script',
    fig: "在堆疊上執行 P2PKH 腳本",
  },
  {
    kicker: '3.3', title: "帳戶與 nonce", sub: "以太坊保存餘額",
    body: `
      <p class="lede">以太坊改用<b>帳戶模型</b>：狀態是一張帳戶表，每個帳戶有<b>餘額</b>與 <b>nonce</b>，後者是它已送出的交易數。</p>
      <p>一筆交易寫著「把 ${M.coins(M.ACCT.send)} 從 Alice 移到 Bob」，附上 Alice 的 nonce（${M.ACCT.nonce}），並經過簽署。只有當 Alice 的餘額足夠，且交易的 nonce 等於她目前的 nonce 時，它才有效。之後 Alice 有 ${M.coins(M.AFTER.alice)}，nonce 為 ${M.AFTER.nonce}；Bob 有 ${M.coins(M.AFTER.bob)}。</p>
      ${tbl(['', "UTXO（比特幣）", "帳戶（以太坊）"], [['state', "未花費輸出的集合", "每個帳戶一個餘額與 nonce"], ["一筆付款", "花費整個輸出，產生找零", "扣減並增加餘額"], ["阻止重播", "一個輸出只能花費一次", "每個 nonce 只能用一次"]])}
      <p>nonce 的作用是阻止<b>重播</b>：任何人都可以重新廣播 Alice 已簽署的交易，但它的 nonce 已被用過，所以會被拒絕。</p>`,
    cam: { target: [ST.account, 1.4, 0], az: -4, el: 20, dist: 54 }, lit: 'acctx', look: {}, scene: 'account',
    fig: "一次轉帳，以及被拒絕的重播",
  },
  {
    kicker: '3.4', title: "區塊頭", sub: "承諾了一切的 80 位元組",
    body: `
      <p class="lede"><b>區塊</b>是一批交易加上一個<b>區塊頭</b>。比特幣的區塊頭是 ${M.HEADER_BYTES} 位元組，有六個欄位。</p>
      ${tbl(['field', 'bytes', "它包含什麼"], M.FIELDS.map(([f, b], i) => [f, b, ["規則版本", "前一個區塊頭的雜湊", "交易的默克爾根", "自 1970 年起的秒數", "目標值（第 4 章）", "礦工變動的欄位"][i]]))}
      <p>透過<b>默克爾根</b>，雜湊區塊頭就承諾了每一筆交易；透過前一個雜湊，則承諾了之前的全部歷史。</p>
      <p>圖中重建了比特幣的第一個區塊頭，也就是<b>創世區塊</b>（${M.GENESIS_DATE}），並用 SHA-256 雜湊兩次：</p>
      ${pre([M.GENESIS_HASH], { r: [0] })}
      <p>它${G.ok ? 'matches' : "不吻合"}已公布的雜湊，並以 ${M.ZEROS} 個十六進位的零開頭（第 4 章）。</p>`,
    cam: { target: [ST.header, 1.6, -0.8], az: -4, el: 26, dist: 76 }, lit: 'header', look: {}, scene: 'header',
    fig: "創世區塊頭，逐欄檢視",
  },
  {
    kicker: '3.5', title: "區塊鏈", sub: "改一筆付款，其後每個區塊都會斷裂",
    body: `
      <p class="lede">每個區塊頭都保存前一個區塊頭的雜湊。第 1 章的雜湊指標與默克爾樹現在結合起來：交易由所屬區塊的默克爾根涵蓋，默克爾根由區塊頭的雜湊涵蓋，而該雜湊又由下一個區塊頭涵蓋。</p>
      <p>圖中，有人把區塊 ${M.EDIT.b + 1} 裡的「${esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])}」改成「${esc(M.EDIT.to)}」。這個區塊的默克爾根改變，所以它的區塊頭雜湊改變，於是區塊 ${M.EDIT.b + 2} 的前一區塊指標不再吻合。修正它又會改變區塊 ${M.EDIT.b + 2} 的雜湊，依此類推直到最新的區塊。</p>
      ${pre(M.HDR.map((h, i) => `區塊 ${i + 1}  根 ${h.root.slice(0, 8)} → ${M.HDR_T[i].root.slice(0, 8)}   雜湊 ${h.hash.slice(0, 8)} → ${M.HDR_T[i].hash.slice(0, 8)}`), { r: M.HDR.map((_, i) => i).filter(i => i >= M.EDIT.b) })}
      <p>因此，只知道<b>最新區塊雜湊</b>的節點就能檢查整段歷史。改寫歷史意味著要重做之後的每一個區塊，而第 4 章會讓每個區塊都難以重做。</p>`,
    cam: { target: [ST.blocks, 0.6, 0], az: -4, el: 52, dist: 100 }, lit: 'edited', look: {}, scene: 'blocks',
    fig: "被修改的付款使下一個指標斷裂",
  },
  {
    kicker: '3.6', title: "記憶池與雙重花費", sub: "等待區塊",
    body: `
      <p class="lede">新交易會被每個節點檢查，並保存在它的<b>記憶池</b>中，也就是尚未進入區塊的有效交易池。區塊空間有限，所以礦工挑選<b>每單位大小手續費</b>最高的交易。</p>
      <p>圖中，區塊有 ${M.CAP} vB（虛擬位元組）的空間。礦工從手續費率最高的開始取，放進 ${M.BLOCK.inBlock.length}：${M.BLOCK.inBlock.map(t => t[0]).join(', ')}，賺得 ${n0(M.BLOCK.fees)} 聰的手續費。自 2017 年的 SegWit 升級以來，真實的比特幣區塊上限為 ${n0(M.MAX_WEIGHT)} 個權重單位（約一百萬 vB）。</p>
      <p>${M.CONFLICT[0]} 與 ${M.CONFLICT[1]} 花費同一個輸出：這是<b>雙重花費</b>。兩者單獨來看都有效，但鏈中只能有一個。礦工選擇付得較多的 ${M.WINNER}；區塊一旦被接受，${M.LOSER} 就變成無效，並從每個記憶池中被丟棄。</p>
      <p>所以商家不該信任仍在記憶池中的付款：付款人可以用手續費更高的衝突交易與它競跑。多深才安全，是第 4 章的內容。</p>`,
    cam: { target: [ST.mempool, 0.6, 0], az: -4, el: 50, dist: 62 }, lit: 'double', look: {}, scene: 'mempool',
    fig: "手續費率最高的填滿區塊",
  },
];

export const PLATES = {
  nodes: { text: "每個全節點都保存整條鏈，並自己檢查每個區塊與每筆交易。", facts: () => [['nodes', M.NODES]] },
  payment: { text: "一筆付款，從節點到節點被轉發，直到所有節點都收到。", facts: s => [['spread', `${Math.round(100 * M.ledgerAt(at(s, 'ledger')).spread)}%`]] },
  inputs: { text: "Alice 擁有的未花費輸出，每個都整個花掉。", facts: () => U.ins.map(([w, v], i) => [`input ${i + 1}`, M.coins(v)]) },
  tx: { text: "交易：對它所花費輸出的引用、Alice 的簽章，以及新的輸出。", facts: () => [['in', M.coins(M.IN_SUM)], ['out', M.coins(M.OUT_SUM)], ['fee', M.coins(M.FEE)]] },
  outputs: { text: "新的輸出：付給 Bob 的一筆，以及回到 Alice 的找零。", facts: () => U.outs.map(([w, v]) => [esc(w), M.coins(v)]) },
  fee: { text: "手續費：輸入減輸出，由收錄這筆交易的礦工收取。", facts: () => [['fee', `${M.coins(M.FEE)}（${n0(M.FEE)} 聰）`]] },
  code: { text: "解鎖腳本（藍色：簽章與公鑰），後面接著鎖定腳本。", facts: () => [['items', M.SCRIPT.length]] },
  stack: { text: "堆疊。若腳本結束時頂端為 TRUE，就算成功。", facts: s => { const k = M.scriptAt(at(s, 'script')).step; return [['step', `${k} of ${M.SCRIPT.length}`], ['op', k ? esc(M.SCRIPT[k - 1]) : '—']]; } },
  accounts: { text: "兩個帳戶，各有一個餘額與一個 nonce。", facts: s => { const a = M.accountAt(at(s, 'account')).applied; return [["Alice", `${M.coins(a ? M.AFTER.alice : M.ACCT.alice)}，nonce ${a ? M.AFTER.nonce : M.ACCT.nonce}`], ["擺錘", M.coins(a ? M.AFTER.bob : M.ACCT.bob)]]; } },
  acctx: { text: "一筆已簽署的轉帳，帶有發送者的 nonce。", facts: () => [['amount', M.coins(M.ACCT.send)], ['nonce', M.ACCT.nonce]] },
  replay: { text: "同一筆已簽署的交易，被別人再次送出。它的 nonce 已被用過，所以被拒絕。", facts: () => [['nonce', `${M.ACCT.nonce}（已使用過）`]] },
  header: { text: "比特幣的區塊頭：六個欄位，80 位元組。", facts: () => M.FIELDS.map(([f, b]) => [f, `${b} bytes`]) },
  hdrhash: { text: "區塊的雜湊：對 80 個區塊頭位元組套用兩次 SHA-256。", facts: () => [["創世區塊雜湊", `${M.GENESIS_HASH.slice(0, 16)}…`], ["與已公布的相符", G.ok ? 'yes' : 'no']] },
  chain: { text: "四個區塊。每個區塊頭保存前一個區塊頭的雜湊，以及自己交易的默克爾根。", facts: () => [["最新雜湊", M.HDR.at(-1).hash.slice(0, 16)]] },
  prevs: { text: "前一區塊的雜湊：構成鏈的雜湊指標。", facts: () => M.HDR.slice(1).map((h, i) => [`block ${i + 2}`, h.prev.slice(0, 12)]) },
  edited: { text: "一筆交易在事後被改動：它所在區塊的根與雜湊改變，下一個指標斷裂。", facts: () => [['was', esc(M.BLOCKS[M.EDIT.b][M.EDIT.i])], ['now', esc(M.EDIT.to)]] },
  pool: { text: "記憶池：等待被收錄的有效交易，每筆付出以每 vB 多少聰計的手續費率。", facts: () => [['waiting', M.POOL.length]] },
  newblock: { text: `下一個區塊：依手續費率順序填入，直到放不下為止。`, facts: () => [['space', `${M.CAP} vB 中的 ${M.BLOCK.size}`], ['fees', `${n0(M.BLOCK.fees)} sat`]] },
  double: { text: "兩筆花費同一個輸出的交易。礦工留下手續費較高的；另一筆變成無效。", facts: () => [['kept', M.WINNER], ['dropped', M.LOSER]] },
};
