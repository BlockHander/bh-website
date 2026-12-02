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
    kicker: 'Chapter 6', title: 'File systems', sub: 'storage that outlives the program, and the machine',
    body: `
      <p class="lede">Memory forgets everything when the power goes off. A <b>file system</b> keeps data on a disk, organized as named files in folders, so that it survives crashes and reboots.</p>
      <p>Its main problem is that disks are slow, and a spinning hard disk is slow in a peculiar way. To read a block, the arm must <b>seek</b> to the right track, then wait for the platter to <b>rotate</b> the block under the head, then <b>transfer</b> it.</p>
      <p>At ${n(M.RPM)} RPM one turn takes 60,000 ÷ ${n(M.RPM)} = ${ms(M.ROT)} ms, so on average the wait is half a turn, ${ms(M.HALF)} ms. For a typical drive (seek ${M.SEEK} ms, ${M.RATE} MB/s once reading):</p>
      ${tbl(['', 'seek', 'rotation', 'transfer', 'total', 'rate'], [[`one random ${M.BLOCK / M.KB} KB block`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${ms(M.XFER, 3)} ms`, `${ms(M.RAND)} ms`, `${ms(M.RAND_RATE)} MB/s`], [`${M.SEQ} MB in one run`, `${M.SEEK} ms`, `${ms(M.HALF)} ms`, `${M.SEQ / M.RATE * 1000} ms`, `${ms(M.SEQ_MS, 1)} ms`, `${ms(M.SEQ_RATE, 0)} MB/s`]])}
      <p>Reading scattered small blocks is about ${Math.round(M.SEQ_RATE / M.RAND_RATE)} times slower than reading one long run. Nearly every design choice in this chapter is about keeping related data close together and writing it in big pieces.</p>
      <p>A solid-state drive (SSD) has no moving parts, so a random read takes tens of microseconds instead of milliseconds. Sequential access is still faster there too, and the file system designs below are used on both.</p>`,
    cam: { target: [ST.disk + 1.4, 1.2, 0], az: -14, el: 30, dist: 30 }, lit: 'p_platter', look: {}, scene: 'sc_disk',
    fig: 'A hard disk read',
  },
  {
    kicker: '6.1 · Files and directories', title: 'Files, directories and paths', sub: 'names for numbers',
    body: `
      <p class="lede">Inside the file system a file has no name. It is an <b>inode</b> (index node), known by its number: a record of the file’s size, owner, permissions, times, and where its blocks are on disk.</p>
      <p>A <b>directory</b> is a file whose contents are a list of (name, inode number) pairs. Directories nest, from the <b>root</b>, <code>/</code>, which is inode ${M.INUM[0]} on Linux’s ext file systems. Here are three of them:</p>
      ${M.DIRS.map((d, i) => `<p><code>${M.PATH.slice(0, i + 1).join('/').replace('//', '/')}</code> (inode ${M.INUM[i]})</p>${tbl(['file name', 'inode'], d)}`).join('')}
      <p>To open <code>/home/ana/notes.txt</code> the kernel walks the path one name at a time: read the root’s inode to find its data, read that data to find <code>home</code>, and so on. Before the first byte of the file, that is ${M.READS.length} disk reads:</p>
      ${tbl(['read', 'what'], M.READS.map(([k, num, p], i) => [i + 1, `${['inode', 'directory data'][k]} ${num} (<code>${p}</code>)`]))}
      <p>That is why <code>open()</code> returns a <b>file descriptor</b>, a small number for the inode already found, so that later <code>read()</code> calls skip the lookup, and why the kernel caches recently used directory entries.</p>
      <p>Since a name is just an entry, a file can have several: <code>ln old new</code> adds a second <b>hard link</b> to the same inode. The inode counts its links, and the file is deleted only when the count reaches 0 (which is why the system call that removes a name is <code>unlink</code>).</p>`,
    cam: { target: [ST.path - 0.4, 2.8, 0], az: -4, el: 12, dist: 50 }, lit: 'p_dirs', look: {}, scene: 'sc_path',
    fig: 'Looking up a path',
  },
  {
    kicker: '6.2 · Inodes', title: 'Where a file’s blocks are', sub: 'direct and indirect pointers',
    body: `
      <p class="lede">A file is stored in fixed-size blocks, ${M.BLOCK / M.KB} KB here, scattered wherever there was room. The inode must say where each one is, for files from a few bytes to terabytes.</p>
      <p>The ext2 file system (and ext3) uses 15 pointers in each inode, each ${M.PTR} bytes:</p>
      <ul>
        <li><b>${M.DIRECT} direct</b> pointers, to the file’s first ${M.DIRECT} blocks;</li>
        <li>a <b>single indirect</b> pointer, to a block that holds nothing but pointers: ${n(M.BLOCK)} ÷ ${M.PTR} = ${n(M.PER)} of them;</li>
        <li>a <b>double indirect</b> pointer, to a block of pointers to blocks of pointers;</li>
        <li>a <b>triple indirect</b> pointer, one level deeper again.</li>
      </ul>
      ${tbl(['which pointer', 'blocks it reaches', 'bytes'], [['direct', M.DIRECT, size(M.REACH[0])], ['single indirect', n(M.PER), size(M.REACH[1])], ['double indirect', `${n(M.PER)}² = ${n(M.PER ** 2)}`, size(M.REACH[2])], ['triple indirect', `${n(M.PER)}³`, size(M.REACH[3])]])}
      <p>(Here 1 KB = 1,024 bytes.) Small files, which are most files, need only the direct pointers; the rare huge file pays for extra levels. The pointers alone could reach about ${size(M.REACH[3])}; ext2 limits a file to 2 TB for other reasons.</p>
      <p>To find byte <i>x</i>, divide by the block size to get the file’s block number, then walk:</p>
      ${tbl(['byte', 'file block', 'which pointer', 'index', 'disk reads'], M.OFFS.map((o, i) => [n(o), n(M.LOCS[i].block), M.LOCS[i].label, M.LOCS[i].idx.join(', '), M.LOCS[i].reads]))}
      <p>For example ${n(M.OFFS[2])} ÷ ${n(M.BLOCK)} = ${n(M.LOCS[2].block)} (rounded down). Take away the ${M.DIRECT} direct and ${n(M.PER)} single-indirect blocks: ${n(M.LOCS[2].block - M.DIRECT - M.PER)}, entry ${M.LOCS[2].idx[0]} of the double-indirect block, then entry ${M.LOCS[2].idx[1]} of the block it points to. (Newer ext4 instead records <b>extents</b>: “${M.BLOCK / M.KB} KB blocks 5,000 to 5,999”, one entry for a whole contiguous run.)</p>`,
    cam: { target: [ST.inode + 0.4, 3.0, 0], az: -4, el: 12, dist: 48 }, lit: 'p_ptrs', look: {}, scene: 'sc_inode',
    fig: 'An inode’s pointers',
  },
  {
    kicker: '6.3 · On-disk layout', title: 'A file system on disk', sub: 'superblock, bitmaps, inodes, data',
    body: `
      <p class="lede">Here is a whole (tiny) file system: a disk of ${M.NBLK} blocks of ${M.BLOCK / M.KB} KB, laid out the way most Unix file systems are.</p>
      ${tbl(['blocks', 'region', 'holds'], M.REGIONS.map(([, name, a, b]) => [b - a > 1 ? `${a}–${b - 1}` : a, name, { superblock: 'the file system’s size and where everything else is', 'inode bitmap': 'one bit per inode: used or free', 'data bitmap': 'one bit per data block: used or free', 'inode table': `the inodes themselves: ${M.ISIZE}-byte inodes, ${M.BLOCK / M.ISIZE} per block, ${M.NINODES} in all`, 'data region': `${M.NDATA} blocks of file and directory contents` }[name]]))}
      <p>An inode’s number says where it is: inode <i>n</i> is at byte <i>n</i> × ${M.ISIZE} of the table. Inode ${M.FILE_INUM} starts at byte ${n(M.FILE_INUM * M.ISIZE)}, which is in the table’s block ${Math.floor(M.FILE_INUM * M.ISIZE / M.BLOCK)}, disk block ${M.inodeBlock(M.FILE_INUM)}.</p>
      <p>The figure appends one block to that file. It takes three writes to three places on disk:</p>
      ${tbl(['write', 'to block', 'why'], M.APPEND.map(([w, b], i) => [w, b, ['mark data block ' + M.NEW_BLOCK + ' used', 'add a pointer to the new block; grow the size', 'the new data itself'][i]]))}
      <p>Real file systems split the disk into several such groups (ext4’s <b>block groups</b>), each with its own bitmaps and inodes, and try to keep a file’s inode and its data in the same group, near each other, which keeps seeks short.</p>`,
    cam: { target: [ST.layout, 2.2, 0], az: -4, el: 14, dist: 50 }, lit: 'p_regions', look: {}, scene: 'sc_layout',
    fig: 'Sixty-four blocks',
  },
  {
    kicker: '6.4 · Crash consistency', title: 'Crashes and journaling', sub: 'write ahead, then in place',
    body: `
      <p class="lede">The append on the last page writes three blocks. The disk writes them one at a time, and the power can fail between any two.</p>
      ${tbl(['only these reached the disk', 'what is left'], M.PARTIAL.map(([w, r]) => [w.join(' + '), r]))}
      <p>Early Unix ran <code>fsck</code> after a crash: scan every inode, bitmap and directory and repair what disagrees. It works, but it reads the whole disk, which takes hours on a large one.</p>
      <p>Modern file systems (ext3, ext4, NTFS, XFS) <b>journal</b> instead, the same idea as a database’s write-ahead log. Before touching the real blocks, write a note of what you are about to do to a reserved area, the journal:</p>
      <ol>
        <li><b>Journal write:</b> a transaction-begin block, then copies of the new inode, bitmap and data: ${M.TX.slice(0, 4).join(', ')}.</li>
        <li><b>Journal commit:</b> once those are safely on disk, write the transaction-end block, ${M.TX[4]}. It is one sector, so the disk writes it all or not at all.</li>
        <li><b>Checkpoint:</b> write the blocks to their real places.</li>
        <li><b>Free:</b> mark the transaction done, so its journal space can be reused.</li>
      </ol>
      <p>After a crash, recovery replays every committed transaction in the journal (redo logging) and ignores any without its ${M.TX[4]}. Only the journal’s tail is read, so recovery takes seconds.</p>
      <p>Copying every data block twice is expensive, so ext3 and ext4 by default journal only metadata, in <b>ordered</b> mode: write the data block to its place first, then journal the inode and bitmap. A pointer is then never committed before the data it points to.</p>`,
    cam: { target: [ST.journal + 0.2, 2.4, 0], az: -4, el: 18, dist: 38 }, lit: 'p_journal', look: {}, scene: 'sc_journal',
    fig: 'A journaled write',
  },
  {
    kicker: '6.5 · RAID', title: 'RAID', sub: 'many disks as one, faster and safer',
    body: `
      <p class="lede">Disks fail. A <b>RAID</b> (redundant array of inexpensive disks, Patterson, Gibson and Katz, 1988) combines several into one bigger, faster or more reliable disk. With ${M.NDISK} disks of ${M.DISKTB} TB each:</p>
      ${tbl(['level', 'how', 'usable', 'disks it can lose'], M.RAID.map(([l, h, c, f]) => [l, h, `${c} TB`, f === 1 && l === 'RAID 1' ? '1 (one of each pair)' : f]))}
      <ul>
        <li><b>RAID 0</b> spreads consecutive blocks across the disks, so a big read uses all ${M.NDISK} at once. No copies: lose any disk and the array is lost.</li>
        <li><b>RAID 1</b> writes every block to two disks. Half the space is spent on copies.</li>
        <li><b>RAID 5</b> keeps one <b>parity</b> block per stripe, the bitwise XOR of the others. One disk’s worth of space buys protection against any one failure.</li>
      </ul>
      <p>XOR is what makes it work. For one stripe of three data blocks (4 bits each, for short):</p>
      ${tbl(['', 'disk 0', 'disk 1', 'disk 2', 'parity'], [['bits', ...M.PBYTES.map(M.bits), M.bits(M.PARITY)]])}
      <p>If disk 1 dies, XOR the survivors: ${M.bits(M.PBYTES[0])} ⊕ ${M.bits(M.PBYTES[2])} ⊕ ${M.bits(M.PARITY)} = ${M.bits(M.PBYTES[0] ^ M.PBYTES[2] ^ M.PARITY)}, the lost block. The parity moves from disk to disk stripe by stripe (in the figure) so that no single disk takes every parity write.</p>
      <p>The price is small writes: changing one block means reading its old value and the old parity, then writing both, 4 disk operations for 1. And RAID is not a backup: a deleted file is deleted on every disk at once.</p>`,
    cam: { target: [ST.raid + 0.4, 2.4, 0], az: -6, el: 16, dist: 34 }, lit: 'p_disks', look: {}, scene: 'sc_raid',
    fig: 'RAID 5 losing a disk',
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_platter: { text: 'The platter spins at a constant speed; the wanted sector (red) must come round under the head.', facts: () => [['speed', `${n(M.RPM)} RPM`], ['one turn', `${ms(M.ROT)} ms`], ['average wait', `${ms(M.HALF)} ms`]] },
  p_arm: { text: 'One random read: the seek, the rotational wait, then the transfer, which is tiny by comparison.', facts: s => [['now', M.diskAt(at(s, 'k_disk')).phase], ['typical seek', `${M.SEEK} ms`]] },
  p_dirs: { text: 'Each directory is a table of names and inode numbers.', facts: () => M.DIRS.map((d, i) => [M.PATH[i], `inode ${M.INUM[i]}`]) },
  p_inodes: { text: 'An inode: the file’s size, owner, times and block pointers, but not its name.', facts: s => { const k = M.pathAt(at(s, 'k_path')).k; return [['reads so far', k], ['to reach the file', M.READS.length]]; } },
  p_ptrs: { text: 'The inode’s 15 pointers: 12 direct, then single, double and triple indirect.', facts: () => [['direct', M.DIRECT], ['pointers per block', n(M.PER)]] },
  p_iblocks: { text: 'Indirect blocks: blocks full of pointers.', facts: s => { const l = M.LOCS[M.inodeAt(at(s, 'k_inode')).i]; return [['byte', n(M.OFFS[M.inodeAt(at(s, 'k_inode')).i])], ['which pointer', l.label], ['reads', l.reads]]; } },
  p_regions: { text: 'The disk’s 64 blocks: superblock, two bitmaps, the inode table, then data.', facts: () => M.REGIONS.map(([, nm, a, b]) => [nm, b - a]) },
  p_writes: { text: 'An append touches three places: the data bitmap, the inode and the new data block.', facts: () => M.APPEND.map(([w, b]) => [w, `block ${b}`]) },
  p_journal: { text: 'The journal: the transaction is written here first, and committed with TxE.', facts: s => [['step', M.journalAt(at(s, 'k_journal')).step]] },
  p_home: { text: 'The blocks’ real places, written only after the commit (the checkpoint).', facts: s => [['checkpointed', `${M.journalAt(at(s, 'k_journal')).cp} of 3`]] },
  p_disks: { text: 'Four disks in RAID 5: data striped across them, one parity block per stripe.', facts: () => [['usable', `${(M.NDISK - 1) * M.DISKTB} TB of ${M.NDISK * M.DISKTB} TB`], ['can lose', '1 disk']] },
  p_parity: { text: 'Parity: the XOR of the stripe’s data blocks. XOR the survivors to rebuild a lost block.', facts: () => [['data', M.PBYTES.map(M.bits).join(' ⊕ ')], ['parity', M.bits(M.PARITY)]] },
};
