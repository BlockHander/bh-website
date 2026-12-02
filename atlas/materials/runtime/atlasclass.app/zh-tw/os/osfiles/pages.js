// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');
const ms = (x, d = 2) => x.toFixed(d);
const size = b => (b >= M.TB ? `${b / M.TB} TB` : b >= M.GB ? `${b / M.GB} GB` : b >= M.MB ? `${b / M.MB} MB` : `${b / M.KB} KB`);

export const PAGES = [
  {
    kicker: "第 6 章", title: "檔案系統", sub: "比程式與機器活得更久的儲存",
    body: `
      <p class="lede">電源一關，記憶體就把一切忘光。<b>檔案系統</b>把資料存在磁碟上，整理成資料夾裡有名字的檔案，讓資料在當機與重新開機後仍然存在。</p>
      <p>它的主要難題是磁碟很慢，而旋轉的硬碟慢得很特別。要讀一個區塊，磁碟臂必須先<b>尋軌</b>到正確的磁軌，再等碟片<b>旋轉</b>把區塊轉到讀寫頭下，最後才<b>傳輸</b>。</p>
      <p>在 ${n(M.RPM)} RPM 下，轉一圈要 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms，所以平均要等半圈，也就是 ${ms(M.HALF)} ms。以一顆典型的磁碟為例（尋軌 ${M.SEEK} ms，開始讀取後 ${M.RATE} MB/s）：</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`一個隨機的 ${M.BLOCK / M.KB} KB 區塊`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`一次連續讀取 ${M.SEQ} MB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>讀取分散的小區塊，比讀取一整段連續資料慢約 ${Math.round(M.SEQ_RATE / M.RAND_RATE)} 倍。本章幾乎每個設計選擇，都是為了讓相關資料靠在一起，並以大塊寫入。</p>
      <p>固態硬碟（SSD）沒有活動零件，所以隨機讀取只要幾十微秒，而不是幾毫秒。循序存取在那裡仍然比較快，下面的檔案系統設計在兩種裝置上都用得到。</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "一次硬碟讀取",
  },
  {
    kicker: "6.1 · 檔案與目錄", title: "檔案、目錄與路徑", sub: "替數字取名字",
    body: `
      <p class="lede">在檔案系統內部，檔案沒有名字。它是一個 <b>inode</b>（索引節點），以編號辨認：一筆記錄，包含檔案的大小、擁有者、權限、時間，以及它的區塊在磁碟上的位置。</p>
      <p><b>目錄</b>是一種檔案，內容是一串（名稱、inode 編號）的配對。目錄可以巢狀，起點是<b>根目錄</b> <code>/</code>，在 Linux 的 ext 檔案系統上它是 inode ${M.INUM[0]}。以下是其中三個：</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code>（inode ${M.INUM[i]}）</p>${tbl(["檔案名稱", 'inode'], d)}`).join('')}
      <p>要開啟 <code>/home/ana/notes.txt</code>，核心會一次走一個名稱：讀根目錄的 inode 找到它的資料，再讀那份資料找到 <code>home</code>，依此類推。在讀到檔案的第一個位元組之前，就要 ${M.READS.length} 次磁碟讀取：</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "目錄資料"][k]} ${num} (<code>${p}</code>)`]))}
      <p>這就是 <code>open()</code> 會傳回<b>檔案描述子</b>的原因：它是一個小整數，代表已經找到的 inode，之後的 <code>read()</code> 就可以省掉查找；也是核心要快取最近用過的目錄項目的原因。</p>
      <p>名稱只是一個項目，所以一個檔案可以有好幾個名稱：<code>ln old new</code> 會替同一個 inode 加上第二個<b>硬連結</b>。inode 會計算連結數，連結數降到 0 時檔案才會被刪除（這也是移除名稱的系統呼叫叫做 <code>unlink</code> 的原因）。</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "查找一個路徑",
  },
  {
    kicker: "6.2 · inode", title: "檔案的區塊在哪裡", sub: "直接與間接指標",
    body: `
      <p class="lede">檔案存放在固定大小的區塊裡，這裡是 ${M.BLOCK / M.KB} KB，散落在有空間的地方。inode 必須說明每個區塊在哪裡，檔案可能小到幾個位元組，也可能大到好幾 TB。</p>
      <p>ext2 檔案系統（以及 ext3）在每個 inode 裡用 15 個指標，每個 ${M.PTR} 位元組：</p>
      <ul>
        <li><b>${M.DIRECT} 個直接</b>指標，指向檔案的前 ${M.DIRECT} 個區塊；</li>
        <li>一個<b>單層間接</b>指標，指向一個只裝指標的區塊：共 ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} 個；</li>
        <li>一個<b>雙層間接</b>指標，指向一個裝著指標的區塊，那些指標再指向裝指標的區塊；</li>
        <li>一個<b>三層間接</b>指標，再深一層。</li>
      </ul>
      ${tbl(["哪個指標", "可涵蓋的區塊數", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["單層間接", n(M.PER), size(M.REACH[1])], ["雙層間接", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["三層間接", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>（這裡 1 KB = 1,024 位元組。）小檔案占大多數，只需要直接指標；少見的巨大檔案才要多付幾層的代價。光靠這些指標大約能涵蓋 ${size(M.REACH[3])}；ext2 因其他原因把檔案限制在 2 TB。</p>
      <p>要找位元組 <i>x</i>，先除以區塊大小得到檔案的區塊編號，然後往下走：</p>
      ${tbl(['byte', "檔案區塊", "哪個指標", 'index', "磁碟讀取次數"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>例如 ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)}（無條件捨去）。減掉 ${M.DIRECT} 個直接區塊與 ${n(M.PER)} 個單層間接區塊：${n(M.LOCS[2].block - M.DIRECT - M.PER)}，是雙層間接區塊的第 ${M.LOCS[2].idx[0]} 項，再到它所指區塊的第 ${M.LOCS[2].idx[1]} 項。（較新的 ext4 改為記錄<b>範圍</b>（extent）：「${M.BLOCK / M.KB} KB 區塊 5,000 到 5,999」，一整段連續區塊只要一個項目。）</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "inode 的指標",
  },
  {
    kicker: "6.3 · 磁碟上的配置", title: "磁碟上的檔案系統", sub: "超級區塊、點陣圖、inode、資料",
    body: `
      <p class="lede">這是一個完整的（迷你）檔案系統：一顆有 ${M.NBLK} 個區塊的磁碟，每個區塊 ${M.BLOCK / M.KB} KB，配置方式和大多數 Unix 檔案系統一樣。</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "檔案系統的大小，以及其他東西在哪裡", 'inode bitmap': "每個 inode 一個位元：已使用或空閒", 'data bitmap': "每個資料區塊一個位元：已使用或空閒", 'inode table': `inode 本身：${M.ISIZE} 位元組的 inode，每區塊 ${M.BLOCK / M.ISIZE} 個，共 ${M.NINODES} 個`, 'data region': `${M.NDATA} 個區塊的檔案與目錄內容` }[name]]))}
      <p>inode 的編號就說明了它的位置：inode <i>n</i> 在表中第 <i>n</i> × ${M.ISIZE} 個位元組。inode ${M.FILE_INUM} 從位元組 ${n(M.FILE_INUM * M.ISIZE)} 開始，位在表的第 ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} 個區塊，也就是磁碟區塊 ${M.inodeBlock(M.FILE_INUM)}。</p>
      <p>圖中替那個檔案附加一個區塊，需要對磁碟上三個位置做三次寫入：</p>
      ${tbl(['write', "到區塊", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["標記資料區塊 " + M.NEW_BLOCK + ' used', "加入指向新區塊的指標；增加大小", "新資料本身"][i]]))}
      <p>真實的檔案系統會把磁碟分成好幾個這樣的群組（ext4 的<b>區塊群組</b>），各有自己的點陣圖與 inode，並盡量讓檔案的 inode 與資料放在同一群組、彼此靠近，讓尋軌距離保持短。</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "六十四個區塊",
  },
  {
    kicker: "6.4 · 當機一致性", title: "當機與日誌", sub: "先寫日誌，再寫到原位",
    body: `
      <p class="lede">上一頁的附加寫入要寫三個區塊。磁碟一次寫一個，而電源可能在任兩次寫入之間中斷。</p>
      ${tbl(["只有這些寫到了磁碟", "剩下的狀態"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>早期的 Unix 在當機後執行 <code>fsck</code>：掃描每個 inode、點陣圖與目錄，修復彼此不一致的地方。這樣行得通，但要讀整顆磁碟，大容量磁碟要花好幾個小時。</p>
      <p>現代檔案系統（ext3、ext4、NTFS、XFS）改用<b>日誌</b>，概念和資料庫的預寫日誌相同。在動到真正的區塊之前，先在一塊保留區域，也就是日誌裡，寫下你準備做什麼：</p>
      <ol>
        <li><b>日誌寫入：</b>先寫交易開始區塊，接著是新 inode、點陣圖與資料的副本：${M.TX.slice(0, 4).join(', ')}。</li>
        <li><b>日誌提交：</b>等這些都安全寫到磁碟後，再寫交易結束區塊 ${M.TX[4]}。它只占一個磁區，所以磁碟要嘛全部寫入，要嘛完全不寫。</li>
        <li><b>檢查點：</b>把區塊寫到它們真正的位置。</li>
        <li><b>釋放：</b>把交易標記為完成，讓它的日誌空間可以重複使用。</li>
      </ol>
      <p>當機後，復原程序會重播日誌中每個已提交的交易（重做日誌），並忽略沒有 ${M.TX[4]} 的交易。只要讀日誌的尾端，所以復原只要幾秒。</p>
      <p>每個資料區塊都寫兩次代價很高，所以 ext3 與 ext4 預設只對中繼資料做日誌，採<b>有序</b>模式：先把資料區塊寫到它的位置，再對 inode 與點陣圖做日誌。這樣指標就不會在它指向的資料之前被提交。</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "一次有日誌的寫入",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "把許多磁碟當成一顆，更快也更安全",
    body: `
      <p class="lede">磁碟會壞。<b>RAID</b>（廉價磁碟冗餘陣列，Patterson、Gibson 與 Katz，1988）把數顆磁碟合成一顆更大、更快或更可靠的磁碟。假設有 ${M.NDISK} 顆磁碟，每顆 ${M.DISKTB} TB：</p>
      ${tbl(['level', 'how', 'usable', "可以損失的磁碟數"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1（每對中的一顆）" : f]))}
      <ul>
        <li><b>RAID 0</b> 把連續的區塊分散到各顆磁碟，所以大量讀取可以同時動用全部 ${M.NDISK} 顆。沒有副本：任何一顆磁碟壞掉，整個陣列就沒了。</li>
        <li><b>RAID 1</b> 把每個區塊寫到兩顆磁碟。一半的空間花在副本上。</li>
        <li><b>RAID 5</b> 每個條帶保存一個<b>同位檢查</b>區塊，是其他區塊的逐位元 XOR。用一顆磁碟的空間，就能防範任何一顆磁碟故障。</li>
      </ul>
      <p>讓它行得通的就是 XOR。以一個有三個資料區塊的條帶為例（為簡短起見，每個 4 位元）：</p>
      ${tbl(['', "磁碟 0", "磁碟 1", "磁碟 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>如果磁碟 1 壞了，把存活的區塊做 XOR：${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}，就是遺失的區塊。同位檢查區塊會一個條帶接一個條帶地在磁碟間移動（如圖），讓沒有任何一顆磁碟承擔所有的同位檢查寫入。</p>
      <p>代價是小量寫入：改一個區塊，要讀它的舊值與舊的同位檢查，再把兩者寫回，1 次變更要 4 次磁碟操作。而且 RAID 不是備份：刪掉的檔案會同時在每顆磁碟上被刪掉。</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 損失一顆磁碟",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "碟片以固定速度旋轉；要讀的磁區（紅色）必須轉到讀寫頭下。", facts: () => [['speed', `${n(M.RPM)} RPM`], ["轉一圈", `${ms(M.ROT)} ms`], ["平均等待", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "一次隨機讀取：尋軌、旋轉等待，最後是傳輸，相比之下傳輸小得多。", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["典型尋軌", `${M.SEEK} ms`]] },
  p_dirs: { text: "每個目錄是一張名稱與 inode 編號的表。", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "inode：檔案的大小、擁有者、時間與區塊指標，但沒有它的名稱。", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["目前的讀取次數", k], ["到達該檔案", M.READS.length]]; } },
  p_ptrs: { text: "inode 的 15 個指標：12 個直接，接著是單層、雙層與三層間接。", facts: () => [['direct', M.DIRECT], ["每區塊的指標數", n(M.PER)]] },
  p_iblocks: { text: "間接區塊：裝滿指標的區塊。", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["哪個指標", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "磁碟的 64 個區塊：超級區塊、兩個點陣圖、inode 表，然後是資料。", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "一次附加會動到三個地方：資料點陣圖、inode 與新的資料區塊。", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "日誌：交易先寫在這裡，再用 TxE 提交。", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "區塊的真正位置，只在提交（檢查點）之後才寫入。", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} / 3`]] },
  p_disks: { text: "RAID 5 的四顆磁碟：資料分散在其中，每個條帶有一個同位檢查區塊。", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB / ${M.NDISK * M.DISKTB} TB`], ["可損失", "1 顆磁碟"]] },
  p_parity: { text: "同位檢查：條帶中各資料區塊的 XOR。把存活的區塊做 XOR，就能重建遺失的區塊。", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
