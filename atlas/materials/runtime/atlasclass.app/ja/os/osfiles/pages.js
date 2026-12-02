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
    kicker: "第6章", title: "ファイルシステム", sub: "プログラムにも、マシンにも先立って残る記憶装置",
    body: `
      <p class="lede">電源を切ると、メモリはすべてを忘れます。<b>ファイルシステム</b>は、データをディスクに、フォルダ内の名前つきファイルとして整理して保存するので、クラッシュや再起動のあとも残ります。</p>
      <p>最大の問題は、ディスクが遅いことです。回転するハードディスクは、独特な形で遅くなります。ブロックを読むには、アームが正しいトラックへ<b>シーク</b>し、次にプラッタが回ってブロックがヘッドの下に来る<b>回転</b>を待ち、それから<b>転送</b>します。</p>
      <p>${n(M.RPM)} RPM では1回転に 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms かかるので、平均の待ち時間は半回転分の ${ms(M.HALF)} ms です。典型的なドライブ（シーク ${M.SEEK} ms、読み始めてからは ${M.RATE} MB/s）では次のようになります。</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`ランダムな ${M.BLOCK / M.KB} KB ブロック1個`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`連続領域での ${M.SEQ} MB`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>散らばった小さなブロックを読むのは、1本の長い連続領域を読むのに比べて約 ${Math.round(M.SEQ_RATE / M.RAND_RATE)} 倍遅くなります。この章の設計上の選択は、ほぼすべて、関連するデータを近くに置き、大きなまとまりで書くためのものです。</p>
      <p>SSD（ソリッドステートドライブ）には動く部品がないので、ランダム読み出しは数ミリ秒ではなく数十マイクロ秒で済みます。それでもシーケンシャルアクセスのほうが速く、以下のファイルシステムの設計は両方で使われています。</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: "ハードディスクの読み出し",
  },
  {
    kicker: "6.1 · ファイルとディレクトリ", title: "ファイル、ディレクトリ、パス", sub: "番号につけた名前",
    body: `
      <p class="lede">ファイルシステムの内部では、ファイルに名前はありません。ファイルは <b>inode</b>（インデックスノード）で、番号で識別されます。inode は、ファイルのサイズ、所有者、アクセス権、時刻、ブロックがディスクのどこにあるかを記録したものです。</p>
      <p><b>ディレクトリ</b>は、中身が（名前、inode 番号）の組の一覧であるファイルです。ディレクトリは入れ子になり、出発点は<b>ルート</b>の <code>/</code> で、Linux の ext 系ファイルシステムでは inode ${M.INUM[0]} です。そのうち3つを示します。</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(["ファイル名", 'inode'], d)}`).join('')}
      <p><code>/home/ana/notes.txt</code> を開くとき、カーネルはパスを名前1つずつたどります。ルートの inode を読んでそのデータの場所を知り、そのデータを読んで <code>home</code> を見つけ、というように進みます。ファイルの最初の1バイトに着くまでに、ディスク読み出しが ${M.READS.length} 回必要です。</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', "ディレクトリのデータ"][k]} ${num} (<code>${p}</code>)`]))}
      <p>だから <code>open()</code> は<b>ファイルディスクリプタ</b>を返します。これは、すでに見つけた inode を指す小さな番号で、あとの <code>read()</code> では探索を省けます。カーネルが最近使ったディレクトリエントリをキャッシュするのも同じ理由です。</p>
      <p>名前は単なるエントリなので、1つのファイルが複数の名前を持てます。<code>ln old new</code> は、同じ inode への2つ目の<b>ハードリンク</b>を追加します。inode はリンクの数を数えていて、その数が 0 になったときだけファイルが削除されます（名前を消すシステムコールが <code>unlink</code> という名前なのはそのためです）。</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: "パスの探索",
  },
  {
    kicker: "6.2 · inode", title: "ファイルのブロックはどこにあるか", sub: "直接ポインタと間接ポインタ",
    body: `
      <p class="lede">ファイルは固定サイズのブロックに保存され、ここでは ${M.BLOCK / M.KB} KB です。ブロックは空きのある場所に散らばります。inode は、数バイトからテラバイトまでのファイルについて、各ブロックの場所を示さなければなりません。</p>
      <p>ext2 ファイルシステム（と ext3）は、各 inode に15個のポインタを持ち、それぞれ ${M.PTR} バイトです。</p>
      <ul>
        <li><b>${M.DIRECT} 個の直接</b>ポインタ：ファイルの最初の ${M.DIRECT} ブロックを指す</li>
        <li>1個の<b>単一間接</b>ポインタ：ポインタだけが入ったブロックを指す。その数は ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} 個</li>
        <li>1個の<b>二重間接</b>ポインタ：ポインタのブロックを指すポインタのブロックを指す</li>
        <li>1個の<b>三重間接</b>ポインタ：さらにもう1段深い</li>
      </ul>
      ${tbl(["どのポインタ", "届くブロック数", 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ["一重間接", n(M.PER), size(M.REACH[1])], ["二重間接", `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ["三重間接", `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>（ここでは 1 KB = 1,024 バイトです。）ほとんどのファイルである小さなファイルは直接ポインタだけで足り、まれな巨大ファイルだけが余分な段のコストを払います。ポインタだけでおよそ ${size(M.REACH[3])} に届きますが、ext2 は別の理由でファイルを 2 TB までに制限しています。</p>
      <p>バイト <i>x</i> を見つけるには、ブロックサイズで割ってファイル内のブロック番号を求め、次のようにたどります。</p>
      ${tbl(['byte', "ファイルのブロック", "どのポインタ", 'index', "ディスク読み出し"], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>たとえば ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)}（切り捨て）です。直接ブロック ${M.DIRECT} 個と単一間接ブロック ${n(M.PER)} 個を除くと ${n(M.LOCS[2].block - M.DIRECT - M.PER)} になり、二重間接ブロックのエントリ ${M.LOCS[2].idx[0]}、続いてそれが指すブロックのエントリ ${M.LOCS[2].idx[1]} となります。（新しい ext4 は代わりに<b>エクステント</b>を記録します。「${M.BLOCK / M.KB} KB ブロックの 5,000 番から 5,999 番まで」のように、連続した領域全体を1つのエントリで表します。）</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: "inode のポインタ",
  },
  {
    kicker: "6.3 · ディスク上のレイアウト", title: "ディスク上のファイルシステム", sub: "スーパーブロック、ビットマップ、inode、データ",
    body: `
      <p class="lede">ここに、ファイルシステムが1つ丸ごと（小さなものですが）あります。${M.BLOCK / M.KB} KB のブロック ${M.NBLK} 個のディスクで、多くの Unix 系ファイルシステムと同じ配置です。</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: "ファイルシステムのサイズと、ほかのものすべての場所", 'inode bitmap': "inode ごとに1ビット：使用中か空きか", 'data bitmap': "データブロックごとに1ビット：使用中か空きか", 'inode table': `inode そのもの：${M.ISIZE} バイトの inode が、1ブロックに ${M.BLOCK / M.ISIZE} 個、全部で ${M.NINODES} 個`, 'data region': `ファイルとディレクトリの中身を入れる ${M.NDATA} 個のブロック` }[name]]))}
      <p>inode の番号から、その場所が分かります。inode <i>n</i> は、テーブルのバイト <i>n</i> × ${M.ISIZE} にあります。inode ${M.FILE_INUM} はバイト ${n(M.FILE_INUM * M.ISIZE)} から始まり、それはテーブルのブロック ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)}、ディスクのブロック ${M.inodeBlock(M.FILE_INUM)} にあたります。</p>
      <p>図では、そのファイルに1ブロックを追記します。これにはディスク上の3か所への3回の書き込みが必要です。</p>
      ${tbl(['write', "ブロックへ", 'why'], M.APPEND.map(([w, b], i) => [w, b, ["印をつけるデータブロック " + M.NEW_BLOCK + ' used', "新しいブロックへのポインタを追加し、サイズを増やす", "新しいデータそのもの"][i]]))}
      <p>実際のファイルシステムは、ディスクをこのようなグループに複数に分けます（ext4 の<b>ブロックグループ</b>）。各グループが自分のビットマップと inode を持ち、ファイルの inode とデータを同じグループの近くに置こうとするので、シークが短く済みます。</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: "小さなディスクのブロック",
  },
  {
    kicker: "6.4 · クラッシュ後の一貫性", title: "クラッシュとジャーナリング", sub: "先に書き、それから元の場所に書く",
    body: `
      <p class="lede">前のページの追記では、3つのブロックを書きます。ディスクはそれらを1つずつ書くので、どの2つの間でも電源が切れる可能性があります。</p>
      ${tbl(["ディスクに届いたのはこれだけ", "残るもの"], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>初期の Unix は、クラッシュのあとに <code>fsck</code> を実行しました。すべての inode、ビットマップ、ディレクトリを走査し、食い違いを修復します。これで動きますが、ディスク全体を読むので、大きなディスクでは何時間もかかります。</p>
      <p>現代のファイルシステム（ext3、ext4、NTFS、XFS）は、代わりに<b>ジャーナリング</b>を行います。これはデータベースの先行書き込みログと同じ考え方です。本物のブロックに触れる前に、これから何をするかのメモを、ジャーナルという予約領域に書きます。</p>
      <ol>
        <li><b>ジャーナル書き込み：</b>トランザクション開始ブロックに続いて、新しい inode、ビットマップ、データのコピー：${M.TX.slice(0, 4).join(', ')}。</li>
        <li><b>ジャーナルコミット：</b>それらが無事ディスクに書かれたら、トランザクション終了ブロック ${M.TX[4]} を書きます。これは1セクタなので、ディスクはすべて書くか、まったく書かないかのどちらかです。</li>
        <li><b>チェックポイント：</b>ブロックを本来の場所に書きます。</li>
        <li><b>解放：</b>トランザクションを完了と記録し、そのジャーナル領域を再利用できるようにします。</li>
      </ol>
      <p>クラッシュのあとの復旧では、ジャーナル内のコミット済みのトランザクションをすべて再生し（redo ログ）、${M.TX[4]} のないものは無視します。読むのはジャーナルの末尾だけなので、復旧は数秒で終わります。</p>
      <p>データブロックをすべて2回コピーするのは高くつくので、ext3 と ext4 は初期設定ではメタデータだけをジャーナルに書き、<b>ordered</b> モードで動きます。まずデータブロックを本来の場所に書き、それから inode とビットマップをジャーナルに書きます。こうすると、ポインタが、指す先のデータより先にコミットされることはありません。</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: "ジャーナルつきの書き込み",
  },
  {
    kicker: "6.5 · RAID", title: "RAID", sub: "たくさんのディスクを1つに、より速く、より安全に",
    body: `
      <p class="lede">ディスクは故障します。<b>RAID</b>（redundant array of inexpensive disks、Patterson、Gibson、Katz、1988年）は、複数のディスクを組み合わせて、1つのより大きく、より速く、より信頼できるディスクにします。${M.DISKTB} TB のディスク ${M.NDISK} 台の場合を考えます。</p>
      ${tbl(['level', 'how', 'usable', "失ってよいディスクの数"], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? "1（各ペアのうち1台）" : f]))}
      <ul>
        <li><b>RAID 0</b> は、連続したブロックをディスクにまたがって配置するので、大きな読み出しでは ${M.NDISK} 台すべてを同時に使います。コピーはなく、どれか1台を失うとアレイ全体を失います。</li>
        <li><b>RAID 1</b> は、すべてのブロックを2台のディスクに書きます。容量の半分がコピーに使われます。</li>
        <li><b>RAID 5</b> は、ストライプごとに1つの<b>パリティ</b>ブロックを持ちます。これはほかのブロックのビットごとの XOR です。ディスク1台分の容量で、どの1台の故障にも耐えられます。</li>
      </ul>
      <p>これを可能にするのが XOR です。データブロック3つの1ストライプを考えます（短くするため、各4ビット）。</p>
      ${tbl(['', "ディスク 0", "ディスク 1", "ディスク 2", 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>ディスク 1 が壊れたら、残りの XOR を取ります：${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}、これが失われたブロックです。パリティはストライプごとにディスクからディスクへ移る（図のとおり）ので、1台のディスクにパリティの書き込みが集中することはありません。</p>
      <p>代償は小さな書き込みです。1ブロックを変えるには、古い値と古いパリティを読み、両方を書くので、1回の書き込みにディスク操作が4回かかります。また、RAID はバックアップではありません。削除したファイルは、すべてのディスクで同時に削除されます。</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: "ディスクを1台失う RAID 5",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: "プラッタは一定の速さで回る。目的のセクタ（赤）がヘッドの下に回ってくるのを待たなければならない。", facts: () => [['speed', `${n(M.RPM)} RPM`], ["一回転", `${ms(M.ROT)} ms`], ["平均待ち時間", `${ms(M.HALF)} ms`]] },
  p_arm: { text: "ランダム読み出し1回：シーク、回転待ち、そして転送。転送は比べるとごくわずか。", facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ["標準的なシーク", `${M.SEEK} ms`]] },
  p_dirs: { text: "各ディレクトリは、名前と inode 番号の表。", facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: "inode：ファイルのサイズ、所有者、時刻、ブロックポインタ。ただし名前は持たない。", facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [["ここまでの読み出し", k], ["ファイルに着くまで", M.READS.length]]; } },
  p_ptrs: { text: "inode の15個のポインタ：直接が12個、続いて単一間接、二重間接、三重間接。", facts: () => [['direct', M.DIRECT], ["ブロックあたりのポインタ数", n(M.PER)]] },
  p_iblocks: { text: "間接ブロック：ポインタでいっぱいのブロック。", facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ["どのポインタ", l.label], ['reads', l.reads]]; } },
  p_regions: { text: "ディスクの64ブロック：スーパーブロック、2つのビットマップ、inode テーブル、そしてデータ。", facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: "追記は3か所に触れる：データビットマップ、inode、新しいデータブロック。", facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: "ジャーナル：トランザクションはまずここに書かれ、TxE でコミットされる。", facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: "ブロックの本来の場所。コミットのあとにだけ書かれる（チェックポイント）。", facts: s => [['checkpointed', `3のうち ${M.journalAt(at(s, 'k_journal')).cp}`]] },
  p_disks: { text: "RAID 5 の4台のディスク：データはディスクにまたがって配置され、ストライプごとに1つのパリティブロックがある。", facts: () => [['usable', `${M.NDISK * M.DISKTB} TB 中 ${(M.NDISK - 1) * M.DISKTB} TB`], ["失ってよい数", "1台"]] },
  p_parity: { text: "パリティ：ストライプのデータブロックの XOR。残りの XOR を取れば、失ったブロックを再構築できる。", facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
