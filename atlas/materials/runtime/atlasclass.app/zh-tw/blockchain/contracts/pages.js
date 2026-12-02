// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, fee and balance comes from model.js (the EVM trace and the drain are run there).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const esc = s => String(s).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, { r = [], b = [] } = {}) => `<pre class="code">${lines.map((l, i) => r.includes(i) ? `<span class="r">${esc(l)}</span>` : b.includes(i) ? `<span class="b">${esc(l)}</span>` : esc(l)).join('\n')}</pre>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const at = (s, k) => M.T(s, k);
const pct = (a, b) => `${((b / a - 1) * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "第 6 章", title: "智慧合約", sub: "存在區塊鏈上的程式",
    body: `
      <p class="lede">比特幣的腳本只決定誰能花費一枚幣。以太坊（2015）讓任何人都能部署<b>智慧合約</b>：一段有自己的位址、自己的餘額與自己的儲存空間的程式，由每個節點以完全相同的方式執行。</p>
      <p>合約本身不會自己做任何事。只有在交易呼叫它的某個函數時才會執行，而它的儲存空間會保留結果，供下一次呼叫使用。以下這個以 Solidity 寫成的合約，會計算呼叫者的次數：</p>
      ${pre(["contract Counter {", "    uint256 public count;", "    function increment() public {", "        count = count + 1;", '    }', '}'], { r: [3] })}
      <p>每個節點都會執行每一次呼叫，並且必須得到相同的新儲存內容，所以合約無法自行讀取時鐘、擲硬幣或抓取網頁：任何鏈外的資料，都必須透過交易帶進來。</p>
      <p>本章介紹執行合約的機器（6.1）、使用它的費用（6.2）、一個經典漏洞（6.3）、代幣（6.4），以及兩種處理超出基礎鏈容量的方式（6.5、6.6）。</p>`,
    cam: { target: [ST.counter - 3, 1.6, 0], az: -6, el: 26, dist: 52 }, lit: 'storage', look: {}, scene: 'counter',
    fig: "三次呼叫 increment()",
  },
  {
    kicker: '6.1', title: "EVM", sub: "堆疊機器，每一步都要付費",
    body: `
      <p class="lede">合約會編譯成<b>以太坊虛擬機</b>（EVM）的位元組碼：這是一台使用 256 位元字的堆疊機器，類似比特幣腳本，但有迴圈、儲存空間，並能呼叫其他合約。</p>
      <p>每個運算碼從堆疊彈出輸入，再推入結果。圖中執行的程式計算 (2 + 3) × 4：</p>
      ${tbl(['opcode', "之後的堆疊", "目前累計 gas"], M.TRACE.map(r => [r.op, r.stack.join(', '), r.gas]))}
      <p>每個運算碼都有固定的 <b>gas</b> 成本：${Object.entries(M.GAS).map(([k, v]) => `${k} ${v}`).join(', ')}。寫入儲存空間的成本高得多（數千 gas），因為每個節點都必須永遠保存它。</p>
      <p>程式允許迴圈，因此可能永遠不會停止。Gas 解決了這個問題：交易會設定 gas 上限，若程式用盡 gas 就會被中止，其變更被復原，而已用掉的 gas 仍須支付。</p>`,
    cam: { target: [ST.evm - 1, 2.4, 0], az: -4, el: 14, dist: 50 }, lit: 'stack', look: {}, scene: 'evm',
    fig: "位元組碼、堆疊與 gas",
  },
  {
    kicker: '6.2', title: "Gas 費用", sub: "被銷毀的基本費用",
    body: `
      <p class="lede">一筆交易的費用是所用 gas × 每單位 gas 的價格。一次普通的以太幣轉帳使用 ${n0(M.TRANSFER_GAS)} gas。自倫敦升級（2021 年八月，EIP-1559）起，價格由兩部分組成：</p>
      <div class="eq">${tex(String.raw`\text{fee} = \text{gas} \times (\text{base fee} + \text{tip})`)}</div>
      <p><b>基本費用</b>由協定設定並被<b>銷毀</b>，也就是毀掉而不付給任何人。<b>小費</b>則歸區塊的提出者。每個區塊有一個 gas 目標，為其上限的一半；當區塊比目標更滿時，下一個區塊的基本費用上升，比目標更空時則下降，每次最多 12.5%：</p>
      <div class="eq">${tex(String.raw`b_{n+1} = b_n\left(1 + \frac{1}{8}\cdot\frac{\text{used} - \text{target}}{\text{target}}\right)`)}</div>
      <p>圖中，四個滿載的區塊使 ${M.BASE0} gwei 升到 ${M.BASES[4].toFixed(2)} gwei（每次 ×1.125）；兩個空區塊則各使它下降 12.5%。在 ${n0(M.LIMIT)} gas 的上限下，一個區塊最多容納 ${n0(M.MAX_TRANSFERS)} 筆普通轉帳，約每秒 ${Math.round(M.MAX_TRANSFERS / M.BLOCK_S)} 筆。</p>`,
    cam: { target: [ST.fee - 2, 3.2, -1], az: -2, el: 6, dist: 50 }, lit: 'basefee', look: {}, scene: 'fee',
    fig: "基本費用隨需求變動",
  },
  {
    kicker: '6.3', title: "重入攻擊", sub: "讓以太坊分裂的漏洞",
    body: `
      <p class="lede">一個發送以太幣的合約會把控制權交給接收方，而接收方可能是另一個在收到款項時執行程式碼的合約。如果發送方還沒有完成更新自己的狀態，那段程式碼就能回頭再次呼叫它。</p>
      ${pre(["function withdraw() public {", "    uint256 amount = balance[msg.sender];", "    (bool ok, ) = msg.sender.call{value: amount}(\"\");", '    require(ok);', "    balance[msg.sender] = 0;", '}'], { r: [2], b: [4] })}
      <p>金庫先發送（紅色），之後才把餘額歸零（藍色）。攻擊者的合約在發送過程中再次呼叫 withdraw()；它的餘額每次仍然顯示 ${M.DEPOSIT} ETH，圖中 ${M.DRAIN.length} 次呼叫就取走全部 ${M.VAULT} ETH。</p>
      <p>修正方法：先更新狀態，再呼叫外部（「檢查、影響、互動」）。</p>
      <p>${M.DAO.date}，這個漏洞從 The DAO 抽走約 ${M.DAO.eth} ETH；The DAO 是一個由合約運作的群眾募資創投基金。${M.DAO.fork}，以太坊進行硬分叉以歸還資金。拒絕該分叉的人保留了原本的鏈，也就是現在的以太坊經典（Ethereum Classic）。</p>`,
    cam: { target: [ST.reenter - 1, 1.6, 0], az: -4, el: 22, dist: 48 }, lit: 'attacker', look: {}, scene: 'reenter',
    fig: "一次又一次提款",
  },
  {
    kicker: '6.4', title: "代幣", sub: "合約內的帳本",
    body: `
      <p class="lede"><b>代幣</b>不是區塊鏈本身的幣。它是一個合約，保存一張從位址到數量的表，並在被呼叫時修改這張表。</p>
      ${pre(["mapping(address => uint256) public balanceOf;", '', "function transfer(address to, uint256 amount) public {", "    require(balanceOf[msg.sender] >= amount);", "    balanceOf[msg.sender] -= amount;", "    balanceOf[to] += amount;", '}'], { r: [4, 5] })}
      <p><b>ERC-20</b> 標準（2015 年提出）規定了名稱、transfer、balanceOf、approve 等函數，使錢包與交易所能以同樣方式處理任何代幣。圖中 ${M.SENDS.length} 次轉帳在三位持有者之間移動代幣；總量始終維持 ${M.SUPPLY}。</p>
      <p><b>ERC-721</b> 代幣是非同質化的：每個代幣有自己的 id 和唯一的擁有者，因此這張表是把 id 對應到擁有者，而不是把擁有者對應到數量。</p>
      <p>因為代幣只是一張表，寫合約的人決定它的規則：有些可以增發，或凍結帳戶。閱讀程式碼才能知道代幣實際上是什麼。</p>`,
    cam: { target: [ST.token - 1, 3.6, -1], az: -2, el: 6, dist: 48 }, lit: 'changed', look: {}, scene: 'token',
    fig: "同一個合約中的餘額",
  },
  {
    kicker: '6.5', title: "Rollup", sub: "在別處執行，在此結算",
    body: `
      <p class="lede">每個節點都會執行每一筆交易，所以基礎鏈很慢，空間也很稀缺。<b>Rollup</b> 在另一條鏈上執行交易，再把它們壓縮成批次張貼到基礎鏈，並附上對最終狀態的承諾。</p>
      <p>因為資料就在基礎鏈上，任何人都能重建 Rollup 的狀態，使用者也永遠可以提款。問題是基礎鏈如何知道某個批次的新狀態是正確的：</p>
      ${tbl(['', "樂觀 Rollup", "ZK Rollup"], [['assumes', "未被質疑即視為有效", 'nothing'], ['proof', "有人提出異議時，提交詐欺證明", "每個批次都附有效性證明"], ['withdrawal', `等待質疑期（約 ${M.CHALLENGE_DAYS} 天）`, "證明驗證通過後立即確認"]])}
      <p>圖中，${M.BATCH * M.BATCHES} 筆 Rollup 交易變成 ${M.BATCHES} 次張貼。自 Dencun 升級（${M.BLOBS}，EIP-4844）起，Rollup 把資料以更便宜的 <b>blob</b> 張貼，節點約保留 18 天。</p>`,
    cam: { target: [ST.rollup + 1.5, 0.8, 0.5], az: -4, el: 40, dist: 64 }, lit: 'batch', look: {}, scene: 'rollup',
    fig: "許多交易，一個批次",
  },
  {
    kicker: '6.6', title: "支付通道", sub: "兩筆交易，多筆付款",
    body: `
      <p class="lede">經常互相付款的雙方可以把資金鎖進一條<b>通道</b>：一筆鏈上交易把幣放到一個需要雙方簽章的合約（或 2-of-2 多重簽章）之下。</p>
      <p>之後每筆付款都只是這筆資金的新分配方式，由雙方簽署並各自保存，但不廣播。圖中 Alice 付給 Bob ${M.PAY} ETH，共 ${M.NPAY} 次；分配從 ${M.CHAN[0].join(' | ')} 變成 ${M.CHAN[M.NPAY].join(' | ')}。只有最終的分配會在關閉交易中張貼出去。</p>
      <p>如果一方張貼對自己有利的舊分配，另一方有一段時間可以張貼較新的已簽署版本，而在比特幣的<b>閃電網路</b>中，作弊者會失去通道內的所有資金。所以雙方都必須監看區塊鏈，或付費請瞭望塔代勞。</p>
      <p>通道可以連成網路：Alice 不必與 Carol 之間有通道，就能經由 Bob 付款給 Carol，這種哈希鎖定付款要麼沿整條路徑全部完成，要麼完全不成立。</p>`,
    cam: { target: [ST.channel - 1, 1, 1.5], az: -4, el: 30, dist: 56 }, lit: 'split', look: {}, scene: 'channel',
    fig: "通道內的付款",
  },
];

export const PLATES = {
  contract: { text: "合約：位於某個位址的程式碼，每次被呼叫時由每個節點執行。", facts: () => [['functions', 'increment()']] },
  storage: { text: "合約的儲存空間：一個數字，在兩次呼叫之間保留在鏈上。", facts: s => [['count', M.counterAt(at(s, 'counter')).count]] },
  callers: { text: "三筆交易，各自呼叫 increment()。", facts: () => M.CALLS.map(c => [c, 'increment()']) },
  call: { text: "進行中的呼叫：count = count + 1。", facts: () => [['function', 'increment()']] },
  program: { text: "位元組碼，每一步一個運算碼。", facts: () => M.PROG.map(([op, a], i) => [`step ${i + 1}`, a === undefined ? op : `${op} ${a}`]) },
  stack: { text: "堆疊：最上面的字是紅色。", facts: s => { const r = M.TRACE[M.evmAt(at(s, 'evm')).k]; return [['after', r.op], ['stack', r.stack.join(', ')]]; } },
  gas: { text: "目前累計使用的 gas：每個運算碼都有固定成本。", facts: s => [['gas', M.TRACE[M.evmAt(at(s, 'evm')).k].gas], ["整個程式", M.GAS_TOTAL]] },
  basefee: { text: "每個區塊的基本費用，單位為每 gas 多少 gwei。它會被銷毀。", facts: () => M.BASES.slice(0, 6).map((b, i) => [`block ${i + 1}`, b.toFixed(2)]) },
  fullness: { text: "每個區塊所用 gas 佔其上限的比例；目標是 50%。", facts: () => M.FULL.slice(0, 6).map((f, i) => [`block ${i + 1}`, `${Math.round(f * 100)}%`]) },
  vault: { text: "金庫：先發送，之後才把餘額歸零。", facts: s => { const k = M.reenterAt(at(s, 'reenter')).k; return [['left', `${k ? M.DRAIN[k - 1] : M.VAULT} ETH`]]; } },
  attacker: { text: "攻擊者的合約：收到以太幣時，再次呼叫 withdraw()。", facts: s => [['taken', `${M.reenterAt(at(s, 'reenter')).k * M.DEPOSIT} ETH`], ['deposited', `${M.DEPOSIT} ETH`]] },
  coins: { text: "金庫裡的以太幣：一枚是攻擊者的存款，其餘屬於其他人。", facts: () => [['total', `${M.VAULT} ETH`]] },
  loop: { text: "withdraw → 發送 → 接收 → withdraw，餘額始終還沒被歸零。", facts: () => [["次呼叫即可清空", M.DRAIN.length]] },
  balances: { text: "balanceOf：代幣的持有者與數量表。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return M.HOLDERS.map(([h], i) => [h, M.BALS[k][i]]); } },
  changed: { text: "最後一次轉帳改變的兩個餘額。", facts: s => { const k = M.tokenAt(at(s, 'token')).k; return k ? [['from', M.HOLDERS[M.SENDS[k - 1][0]][0]], ['to', M.HOLDERS[M.SENDS[k - 1][1]][0]], ['amount', M.SENDS[k - 1][2]]] : [['transfers', 0]]; } },
  l2: { text: "Rollup：交易在其上執行的獨立鏈。", facts: () => [["批次大小", M.BATCH]] },
  txs: { text: "等待下一個批次的 Rollup 交易。", facts: s => [["至目前為止", Math.floor(M.rollupAt(at(s, 'rollup')).n)]] },
  l1: { text: "基礎鏈，保存每個批次的資料與狀態承諾。", facts: () => [["自 2024 年起的資料", 'blobs']] },
  batch: { text: "一個批次：許多 Rollup 交易合成一次基礎鏈張貼。", facts: s => [['posted', Math.floor(M.rollupAt(at(s, 'rollup')).n / M.BATCH)]] },
  parties: { text: "Alice 與 Bob：雙方都要簽署每一次新的分配。", facts: () => [['locked', `${M.CH.alice + M.CH.bob} ETH`]] },
  split: { text: "通道內的資金，分給 Alice（藍色）與 Bob（紅色）。", facts: s => { const k = M.channelAt(at(s, 'channel')).k; return [["Alice", M.CHAN[k][0]], ["擺錘", M.CHAN[k][1]], ['payments', k]]; } },
  onchain: { text: "區塊鏈看到的僅有兩筆交易：開啟與關閉。", facts: () => [["鏈上", 2], ['payments', M.NPAY]] },
};
