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
    kicker: "第 6 章", title: "文件系统", sub: "比程序和机器存活得更久的存储",
    body: `
      <p class="lede">断电后,内存会忘掉一切。<b>文件系统</b>把数据保存在磁盘上,组织成文件夹里有名字的文件,这样数据在崩溃和重启之后依然存在。</p>
      <p>它的主要难题是磁盘很慢,而旋转的硬盘慢得很特别。读一个块,磁臂要先<b>寻道</b>到正确的磁道,再等盘片<b>旋转</b>,把这个块转到磁头下方,然后才<b>传输</b>。</p>
      <p>在 ${n(M.RPM)} RPM 下,转一圈需要 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms,所以平均要等半圈,即 ${ms(M.HALF)} ms。以一块典型的硬盘为例(寻道 ${M.SEEK} ms,开始读取后 ${M.RATE} MB/s):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`一个随机的 ${M.BLOCK / M.KB} KB 块`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`一段连续的 ${M.SEQ} MB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>读取分散的小块,比读取一整段连续数据慢大约 ${Math.round(M.SEQ_RATE / M.RAND_RATE)} 倍。本章几乎每一个设计选择,都是为了让相关的数据靠得近,并且一次写入大块数据。</p>
      <p>固态硬盘(SSD)没有活动部件,所以一次随机读取只需几十微秒,而不是几毫秒。不过它的顺序访问也仍然更快,下面介绍的文件系统设计在这 2 种盘上都有使用。</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "一次硬盘读取",
  },
  {
    kicker: "6.1 · 文件和目录", title: "文件、目录和路径", sub: "名字对应数字",
    body: `
      <p class="lede">在文件系统内部,文件是没有名字的。它是一个 <b>inode</b>(索引节点),用编号来标识:这是一条记录,保存着文件的大小、所有者、权限、时间,以及它的块在磁盘上的位置。</p>
      <p><b>目录</b>是一种文件,它的内容是一串(名字,inode 编号)的对。目录可以嵌套,起点是<b>根目录</b> <code>/</code>,在 Linux 的 ext 文件系统上它是 inode ${M.INUM[0]}。下面是其中的 3 个目录:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code>(inode ${M.INUM[i]})</p>${tbl(["文件名", 'inode'], d)}`).join('')}
      <p>要打开 <code>/home/ana/notes.txt</code>,内核沿着路径一次走一个名字:读根目录的 inode 找到它的数据,读这些数据找到 <code>home</code>,依此类推。在读到文件的第一个字节之前,就要进行 ${M.READS.length} 次磁盘读取:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "目录数据"][k]} ${num} (<code>${p}</code>)`]))}
      <p>这就是 <code>open()</code> 返回<b>文件描述符</b>的原因:它是一个小整数,对应已经找到的 inode,之后的 <code>read()</code> 调用就能跳过查找。这也是内核要缓存最近用过的目录项的原因。</p>
      <p>名字只是一个目录项,所以一个文件可以有多个名字:<code>ln old new</code> 为同一个 inode 增加另一个<b>硬链接</b>。inode 会记录它的链接数,只有当链接数降到 0 时文件才会被删除(这就是删除一个名字的系统调用叫 <code>unlink</code> 的原因)。</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "查找一条路径",
  },
  {
    kicker: "6.2 · inode", title: "文件的块在哪里", sub: "直接指针和间接指针",
    body: `
      <p class="lede">文件被存放在固定大小的块里,这里每块 ${M.BLOCK / M.KB} KB,散落在任何有空位的地方。inode 必须说明每一块在哪里,不论文件是只有几个字节,还是大到 TB 级。</p>
      <p>ext2 文件系统(以及 ext3)在每个 inode 里使用 15 个指针,每个 ${M.PTR} 字节:</p>
      <ul>
        <li><b>${M.DIRECT} 个直接</b>指针,指向文件最前面的 ${M.DIRECT} 个块;</li>
        <li>一个<b>一级间接</b>指针,指向一个只装指针的块:它能装 ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} 个指针;</li>
        <li>一个<b>二级间接</b>指针,指向一个块,该块里的指针又指向装满指针的块;</li>
        <li>一个<b>三级间接</b>指针,再深一层。</li>
      </ul>
      ${tbl(["哪个指针", "能访问到的块数", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["一级间接", n(M.PER), size(M.REACH[1])], ["二级间接", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["三级间接", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(这里 1 KB = 1,024 字节。)小文件占大多数,只需要直接指针;少见的巨大文件才要为额外的层级付出代价。仅靠这些指针大约可以访问 ${size(M.REACH[3])};ext2 出于其他原因把文件限制在 2 TB。</p>
      <p>要找到第 <i>x</i> 个字节,先除以块大小,得到文件内的块号,然后顺着指针走:</p>
      ${tbl(['byte', "文件块", "哪个指针", 'index', "磁盘读取次数"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>例如 ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)}(向下取整)。减去 ${M.DIRECT} 个直接块和 ${n(M.PER)} 个一级间接块:${n(M.LOCS[2].block - M.DIRECT - M.PER)},是二级间接块的第 ${M.LOCS[2].idx[0]} 项,再取它所指向的那个块的第 ${M.LOCS[2].idx[1]} 项。(较新的 ext4 改为记录<b>区段</b>(extent):“${M.BLOCK / M.KB} KB 的块,从 5,000 到 5,999”,整段连续数据只用一条记录。)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "一个 inode 的指针",
  },
  {
    kicker: "6.3 · 磁盘上的布局", title: "磁盘上的文件系统", sub: "超级块、位图、inode、数据",
    body: `
      <p class="lede">下面是一个完整的(很小的)文件系统:一块磁盘有 ${M.NBLK} 个块,每块 ${M.BLOCK / M.KB} KB,布局和大多数 Unix 文件系统一样。</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "文件系统的大小,以及其他所有东西的位置", 'inode bitmap': "每个 inode 一位:已用或空闲", 'data bitmap': "每个数据块一位:已用或空闲", 'inode table': `inode 本身:每个 inode ${M.ISIZE} 字节,每块 ${M.BLOCK / M.ISIZE} 个,共 ${M.NINODES} 个`, 'data region': `${M.NDATA} 个块,存放文件和目录的内容` }[name]]))}
      <p>inode 的编号说明了它的位置:inode <i>n</i> 在 inode 表的第 <i>n</i> × ${M.ISIZE} 字节处。inode ${M.FILE_INUM} 从第 ${n(M.FILE_INUM * M.ISIZE)} 字节开始,位于 inode 表的第 ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)} 块,也就是磁盘的第 ${M.inodeBlock(M.FILE_INUM)} 块。</p>
      <p>图中给这个文件追加了一个块。这需要对磁盘上的 3 个位置各写一次,共 3 次写入:</p>
      ${tbl(['write', "到块", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["标记数据块 " + M.NEW_BLOCK + ' used', "添加一个指向新块的指针;增大文件大小", "新数据本身"][i]]))}
      <p>真实的文件系统会把磁盘分成若干个这样的组(ext4 的<b>块组</b>),每组有自己的位图和 inode,并尽量把一个文件的 inode 和它的数据放在同一组里、彼此靠近,这样寻道就短。</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "一块很小的磁盘",
  },
  {
    kicker: "6.4 · 崩溃一致性", title: "崩溃和日志", sub: "先写日志,再写到原位",
    body: `
      <p class="lede">上一页的追加操作要写 3 个块。磁盘一次只写一个块,断电可能发生在任意 2 次写入之间。</p>
      ${tbl(["只有这些到达了磁盘", "剩下的部分"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>早期的 Unix 在崩溃后运行 <code>fsck</code>:扫描每一个 inode、位图和目录,修复不一致的地方。这样做有效,但要读整块磁盘,大磁盘上要花好几个小时。</p>
      <p>现代文件系统(ext3、ext4、NTFS、XFS)改用<b>日志</b>,思路和数据库的预写日志一样。在改动真正的块之前,先在一块预留区域(也就是日志)里记下你要做什么:</p>
      <ol>
        <li><b>日志写入:</b>先写事务开始块,再写新 inode、位图和数据的副本:${M.TX.slice(0, 4).join(', ')}。</li>
        <li><b>日志提交:</b>这些内容安全落盘之后,再写事务结束块 ${M.TX[4]}。它只占一个扇区,所以磁盘要么全部写入,要么完全不写。</li>
        <li><b>检查点:</b>把这些块写到它们真正的位置。</li>
        <li><b>释放:</b>把事务标记为完成,这样它占用的日志空间就可以重复使用。</li>
      </ol>
      <p>崩溃之后,恢复程序会重放日志里每一个已提交的事务(重做日志),并忽略没有 ${M.TX[4]} 的事务。只需要读日志的末尾,所以恢复只要几秒钟。</p>
      <p>把每个数据块写两遍代价很高,所以 ext3 和 ext4 默认只对元数据记日志,采用<b>有序</b>模式:先把数据块写到它的位置,再对 inode 和位图记日志。这样,指针绝不会在它所指向的数据之前被提交。</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "一次带日志的写入",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "把许多磁盘当作一个,更快也更安全",
    body: `
      <p class="lede">磁盘会坏。<b>RAID</b>(廉价磁盘冗余阵列,Patterson、Gibson 和 Katz,1988)把多块磁盘组合成一块更大、更快或更可靠的磁盘。有 ${M.NDISK} 块磁盘,每块 ${M.DISKTB} TB:</p>
      ${tbl(['level', 'how', 'usable', "可以损失的磁盘数"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1(每对镜像中的一块)" : f]))}
      <ul>
        <li><b>RAID 0</b> 把连续的块分散到各个磁盘上,所以一次大的读取可以同时用上全部 ${M.NDISK} 块。没有副本:任何一块磁盘损坏,整个阵列就丢了。</li>
        <li><b>RAID 1</b> 把每个块写到 2 块磁盘上。一半的空间花在副本上。</li>
        <li><b>RAID 5</b> 每个条带保存一个<b>校验</b>块,它是其余各块按位异或的结果。多花一块磁盘的空间,就能防住任意一块磁盘的损坏。</li>
        </ul>
      <p>异或正是它起作用的关键。以一个条带的 3 个数据块为例(为了简短,每块 4 位):</p>
      ${tbl(['', "磁盘 0", "磁盘 1", "磁盘 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>如果磁盘 1 损坏,把幸存的块异或起来:${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)},就是丢失的那个块。校验块一个条带一个条带地在磁盘之间轮换位置(如图所示),这样就没有哪一块磁盘要承担全部的校验写入。</p>
      <p>代价是小写入变慢:修改一个块,要读出它的旧值和旧校验,再把两者都写回,为 1 次写入做了 4 次磁盘操作。而且 RAID 不是备份:删掉的文件会在所有磁盘上同时被删掉。</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "RAID 5 损失一块磁盘",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "盘片以恒定速度旋转;想要的扇区(红色)必须转到磁头下方。", facts: () => [['speed', `${n(M.RPM)} RPM`], ["转一圈", `${ms(M.ROT)} ms`], ["平均等待时间", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "一次随机读取:寻道、旋转等待,然后是传输,传输和前两者相比小得多。", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["典型寻道时间", `${M.SEEK} ms`]] },
  p_dirs: { text: "每个目录是一张名字和 inode 编号的表。", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "一个 inode:文件的大小、所有者、时间和块指针,但没有文件名。", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["到目前为止的读取次数", k], ["才能找到这个文件", M.READS.length]]; } },
  p_ptrs: { text: "inode 的 15 个指针:12 个直接指针,然后是一级、二级和三级间接指针。", facts: () => [['direct', M.DIRECT], ["每块的指针数", n(M.PER)]] },
  p_iblocks: { text: "间接块:装满指针的块。", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["哪个指针", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "磁盘的 64 个块:超级块、2 个位图、inode 表,然后是数据。", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "一次追加会涉及 3 个位置:数据位图、inode 和新的数据块。", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "日志:事务先写在这里,用 TxE 提交。", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "这些块真正的位置,只在提交(检查点)之后才写入。", facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} / 3`]] },
  p_disks: { text: "RAID 5 中的 4 块磁盘:数据条带化分布在其中,每个条带有一个校验块。", facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB / ${M.NDISK * M.DISKTB} TB`], ["可损失", "1 块磁盘"]] },
  p_parity: { text: "校验:该条带数据块的异或。把幸存的块异或起来,就能重建丢失的块。", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
