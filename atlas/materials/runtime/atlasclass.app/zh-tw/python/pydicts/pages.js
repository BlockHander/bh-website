// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and everything it prints come from programs.js, run in real Python (traces.js).
import * as M from './model.js';
import { ST } from './world.js';
import { code, pre, outPre, tbl, outLines, memPlates, valueOf } from '../run.js';

const cam = (scene, dx = 0, dy = 0.5, dist = 29, az = -8, el = 6) => ({ target: [ST[scene] + dx, dy, 0], az, el, dist });
const T = M.T;
const val = (t, n) => valueOf(t.steps.at(-1), n);
// counts after each pass of the word loop
const countRows = T.count.steps.filter(s => s.line === 3).map(s => [code(valueOf(s, 'w')), code(valueOf(s, 'counts'))]);
const [h12, h20, hm3] = outLines(T.hashes)[0].split(' '), mods = outLines(T.hashes)[1].split(' ');
const opsAfter = i => valueOf(T.ops.steps[i], 'ages');
const [fileTotal] = outLines(T.files);
const totals = [...new Set(T.files.steps.map(s => valueOf(s, 'total')))];
const so = outLines(T.setops);
const [, recAvg] = outLines(T.records)[0].split(' ');

export const PAGES = [
  {
    kicker: "第 5 章", title: "字典、集合與檔案", sub: "用鍵來查找",
    body: `
      <p class="lede"><b>字典</b>（<code>dict</code>）儲存<b>鍵值對</b>（key–value pair）：給它一個鍵，它就回傳對應的值。串列是用位置來索引，字典則可以用任何能當作鍵的東西來索引，例如一個單字。</p>
      ${pre(T.count.code)}
      ${outPre(T.count)}
      <p>計算單字出現次數是經典用法。<code>counts.get(w, 0)</code> 查找 <code>w</code>，如果它還不在裡面就得到 0，而 <code>counts[w] = … + 1</code> 把新的次數存在該鍵底下。圖形一趟一趟地讓字典長大：</p>
      ${tbl(['w', "之後的 counts"], countRows)}
      <p>第二個 <code>"the"</code> 發現它的鍵已經在裡面了，所以它的次數增加為 2，而不是新增一組鍵值對。字典的鍵是唯一的。</p>
      <p>不論字典裡有多少組鍵值對，它找一個鍵所花的時間都差不多，而在串列中搜尋則會隨串列變長而變慢。下一頁會說明原因。</p>`,
    cam: cam('count'), lit: 'countH', look: {}, scene: 'count',
    fig: "計算單字",
  },
  {
    kicker: '5.1', title: "雜湊", sub: "字典如何找到一個鍵",
    body: `
      <p class="lede">字典把它的鍵值對存放在<b>雜湊表</b>（hash table）中，那是一排格子。要儲存或尋找一個鍵時，Python 會計算該鍵的<b>雜湊值</b>（hash，一個數字），並用它挑出一個格子，這樣就能直接到那裡，而不必搜尋。</p>
      ${pre(T.hashtab.code)}
      ${outPre(T.hashtab)}
      <p>圖形使用一張有 ${M.SLOTS} 個格子的表，以及最簡單的規則：格子 = hash % ${M.SLOTS}。小整數的雜湊值就是整數本身（<code>hash(12)</code> 是 ${h12}，<code>hash(-3)</code> 是 ${hm3}），所以 12 放進格子 ${mods[0]}。但 20 % ${M.SLOTS} 也是 ${mods[1]}：這是<b>碰撞</b>（collision）。圖形把 20 移到下一個空格 ${M.PLACED[1].slot}，接著 5 發現它的格子 ${mods[2]} 已被佔用，於是移到 ${M.PLACED[2].slot}。</p>
      <p>查找 <code>colors[${M.LOOK}]</code> 會重走同一條路：計算雜湊值，前往格子 ${M.PLACED[2].home}，發現那裡是另一個鍵，往下走，然後找到 ${M.LOOK}。碰撞很少時，不論表有多大，都只需要一兩步。</p>
      <p>這是簡化過的圖像。Python 真正的表會跳到一串打亂的格子，而不是下一格，而且在填滿三分之二時會擴大（重新雜湊每個鍵），所以碰撞仍然很少。字串也有雜湊值，是由它的字元算出來的。</p>`,
    cam: cam('hash', -0.4, 0.8), lit: 'table', look: {}, scene: 'hash',
    fig: "鍵找到它們的格子",
  },
  {
    kicker: '5.2', title: "使用字典", sub: "查找、新增、修改、移除",
    body: `
      <p class="lede"><code>d[key]</code> 取得一個值；<code>d[key] = value</code> 新增一組鍵值對，如果鍵已經存在就取代它的值；<code>del d[key]</code> 移除一組。</p>
      ${pre(T.ops.code)}
      ${outPre(T.ops)}
      ${tbl(['line', "之後的 ages"], T.ops.code.slice(1, 4).map((l, i) => [code(l), code(opsAfter(i + 1))]))}
      <p><code>ages["Bo"] = 17</code> 改變 Bo 的值；它不會再新增第二個 <code>"Bo"</code>。用方括號索取不存在的鍵會引發 <code>KeyError</code>，最後一行就是如此。</p>
      ${pre(T.keyerr.code)}
      ${outPre(T.keyerr)}
      <p><code>get(key, default)</code> 會回傳預設值而不是錯誤，單純的 <code>get(key)</code> 則回傳 None。<code>setdefault</code> 只有在鍵不存在時才新增該組鍵值對。<code>key in d</code> 測試的是鍵，不是值。</p>`,
    cam: cam('ops'), lit: 'opsH', look: {}, scene: 'ops',
    fig: "新增、修改、移除的鍵值對",
  },
  {
    kicker: '5.3', title: "走訪字典", sub: "鍵、值與項目",
    body: `
      <p class="lede">對字典做 <code>for</code> 迴圈得到的是它的鍵。<code>d.values()</code> 得到值，<code>d.items()</code> 則把每組鍵值對當作 tuple 給出，迴圈可以把它拆開。</p>
      ${pre(T.items.code)}
      ${outPre(T.items)}
      <p>迴圈把每組鍵值對拆成 <code>item</code> 和 <code>n</code>，並收集沒有剩餘數量的項目。<code>sum(stock.values())</code> 把值加起來：${outLines(T.items)[0].split(' ').at(-1)}。</p>
      ${pre(T.order.code)}
      ${outPre(T.order)}
      <p>從 Python 3.7 起，字典會依照鍵被加入的順序保存，所以 “b” 排在 “a” 前面。<code>sorted(d)</code> 會給出排序後的鍵。走訪字典時不要新增或移除鍵：Python 會引發 <code>RuntimeError</code>。請改為走訪 <code>list(d)</code>。</p>`,
    cam: cam('items'), lit: 'itemsF', look: {}, scene: 'items',
    fig: "每組鍵值對，被拆開",
  },
  {
    kicker: '5.4', title: "題組", sub: "不重複的項目，沒有順序",
    body: `
      <p class="lede"><b>集合</b>（set）存放不重複、也沒有順序的項目：可以想成只有鍵、沒有值的字典。測試 <code>x in s</code> 很快，和字典的鍵一樣是靠雜湊。</p>
      ${pre(T.sets.code)}
      ${outPre(T.sets)}
      ${tbl(['operation', 'gives'], [["<code>a &amp; b</code>", "兩者都有的項目（交集）"], ["<code>a | b</code>", "任一者有的項目（聯集）"], ["<code>a - b</code>", "在 a 但不在 b 的項目（差集）"], ["<code>a &lt;= b</code>", "如果 a 的每個項目都在 b 中則為 True（子集）"]])}
      <p><code>set([3, 1, 3, 2])</code> 會丟掉重複的 3。圖形把每個集合畫成一排沒有索引編號的項目，因為集合沒有位置：<code>a[0]</code> 是 <code>TypeError</code>。</p>
      ${pre(T.setops.code)}
      ${outPre(T.setops)}
      <p>集合是找出不同項目的快速方法：“banana” 有 ${so[0].split(' ')[0]} 個不同的字母。空集合是 <code>set()</code>，因為 <code>{}</code> 是空字典。</p>`,
    cam: cam('sets'), lit: 'setsH', look: {}, scene: 'sets',
    fig: "兩者皆有、任一者有、只有一方有",
  },
  {
    kicker: '5.5', title: "什麼可以當作鍵", sub: "可雜湊的值",
    body: `
      <p class="lede">鍵必須是<b>可雜湊的</b>（hashable）：它的雜湊值絕不能改變，否則字典會去看錯的格子。不能改變的值，例如整數、字串，以及由它們組成的 tuple，都是可雜湊的。串列、字典和集合則不是。</p>
      ${pre(T.keys.code)}
      ${outPre(T.keys)}
      <p>座標的 tuple 很適合當作網格方格的鍵。換成串列就會引發 <code>TypeError</code>：串列在存入之後可能改變，它的雜湊值也會跟著改變。</p>
      ${pre(T.unhash.code)}
      ${outPre(T.unhash)}
      <p>相等的值有相等的雜湊值，所以可以用任何與鍵相等的值來查找，而不必是同一個物件。值沒有這樣的規定：字典的值可以是任何東西，包括串列。</p>`,
    cam: cam('keys'), lit: 'keysH', look: {}, scene: 'keys',
    fig: "以 tuple 當作鍵",
  },
  {
    kicker: '5.6', title: "巢狀資料", sub: "字典組成的串列",
    body: `
      <p class="lede">真實的資料是巢狀的：一個記錄的串列，每筆記錄是一個由欄位組成的字典。從外到內，一步一步地索引。</p>
      ${pre(T.records.code)}
      ${outPre(T.records)}
      <p><code>ada</code> 和 <code>people[0]</code> 參照同一個字典，也就是第一筆記錄，<code>people[0]["name"]</code> 是它的名字。迴圈依序取出每筆記錄，加上它的 <code>"born"</code> 欄位，而 <code>//</code> 給出整數的平均值，${recAvg}。</p>
      <p>圖形畫出這個串列，它參照 ${val(T.records, 'people').split('{').length - 1} 個字典，每個字典又參照它的值：還是同樣的框架與箭頭圖像，只是多了一層。JSON 是大多數網路資料所使用的格式，可以直接對應到像這樣的串列和字典（Python 的 <code>json</code> 模組可以讀寫它）。</p>`,
    cam: cam('records', 0, 0.6, 30), lit: 'recordsH', look: {}, scene: 'records',
    fig: "一個記錄的串列",
  },
  {
    kicker: '5.7', title: "讀取與寫入檔案", sub: "with open",
    body: `
      <p class="lede"><code>open(name)</code> 開啟一個文字檔，對檔案做 <code>for</code> 迴圈會一次給出一行，每行都以換行符號結尾。<code>with</code> 會在它的區塊結束時關閉檔案，即使發生錯誤也一樣。</p>
      ${pre(T.files.code)}
      ${outPre(T.files)}
      <p>檔案 <code>scores.txt</code> 有 ${M.FILE.length} 行，每行是一個名字和一個分數。每行先去掉換行符號，在逗號處分割，再拆開；<code>int</code> 把分數文字轉成數字。總和變化如下：${totals.join(', ')}。</p>
      ${pre(T.write.code)}
      ${outPre(T.write)}
      <p>模式 <code>"w"</code> 開啟檔案來寫入，並取代裡面原有的內容（<code>"a"</code> 則是加在結尾）。<code>write</code> 不會自動加上換行，所以要自己寫 <code>\\n</code>。<code>read()</code> 把整個檔案當作一個字串給出。</p>
      ${pre(T.missing.code)}
      ${outPre(T.missing)}
      <p>開啟不存在的檔案會引發 <code>FileNotFoundError</code>（第 6 章會說明如何攔截它）。像 <code>"scores.txt"</code> 這樣的相對名稱，會在程式執行所在的資料夾中尋找。</p>`,
    cam: cam('files', 0.4, 0.4, 30), lit: 'file', look: {}, scene: 'files',
    fig: "逐行讀取的檔案",
  },
];

const ha = s => M.hashAt(M.U(s, 'hash'));
export const PLATES = {
  ...M.MEM.reduce((o, k) => ({ ...o, ...memPlates(k, T[k], M.U) }), {}),
  table: { text: `一張有 ${M.SLOTS} 個格子的雜湊表。鍵會進入格子 hash(key) % ${M.SLOTS}；如果該格已放著另一個鍵，就往下走（這裡是下一格）。尋找鍵時會重走同一條路。`,
    facts: s => M.PLACED.filter((_, j) => j < ha(s).done).map(P => [`key ${P.key}`, `slot ${P.slot}${P.tried.length ? ` (格子 ${P.home} 已被佔用)` : ''}`]).concat([['slots', M.SLOTS]]).slice(0, 6) },
  key: { text: "正在儲存或查找的鍵。它的雜湊值是由它的值算出的數字，決定先看哪裡。", facts: s => [['key', ha(s).P.key], ["hash % 8", ha(s).P.home], ["落在", `slot ${ha(s).P.slot}`]] },
  file: { text: `正在讀取的檔案，共 ${M.FILE.length} 行文字。對已開啟的檔案做 for 迴圈，每一趟取一行。`, facts: () => M.FILE.map((l, i) => [`line ${i + 1}`, l]) },
};
