// File systems: every number the pages quote and the figure draws. The disk's seek time and transfer rate, the
// inode numbers, the tiny file system's sizes and the RAID disks are the figure's own (hypothetical, typical
// values); the 7200 RPM rotation, ext2's pointer layout (12 direct, then single, double and triple indirect), root's
// inode number 2, and the journal protocol (ext3/ext4) are real. Each scene reads one clock (seconds) through
// T(s, key); with reduced motion each holds its still (STILL).

export const frac = x => x - Math.floor(x);
export const smooth = u => (u = Math.min(Math.max(u, 0), 1), u * u * (3 - 2 * u));
export const ss = (a, b, u) => smooth((u - a) / (b - a));
export const gb = (u, a, b, c, d) => ss(a, b, u) - ss(c, d, u);

export const RUN = { k_disk: 16, k_path: 21, k_inode: 24, k_layout: 20, k_journal: 24, k_raid: 22 };
export const STILL = { k_disk: 6, k_path: 15, k_inode: 18, k_layout: 15, k_journal: 13, k_raid: 15 };
export const T = (s, key) => (s.reduced ? STILL[key] : frac(s.c / RUN[key]) * RUN[key]);
export const KB = 1024, MB = KB * KB, GB = MB * KB, TB = GB * KB;

// ---------- opener: a hard disk ----------
export const RPM = 7200, SEEK = 4, RATE = 200, BLOCK = 4096;      // ms, MB/s (1 MB = 10^6 bytes here), bytes
export const ROT = 60000 / RPM, HALF = ROT / 2;                   // one turn, and the average wait for the sector
export const XFER = BLOCK / (RATE * 1e6) * 1000;                  // ms to read one block once under the head
export const RAND = SEEK + HALF + XFER;                           // one random 4 KB read
export const RAND_RATE = BLOCK / (RAND / 1000) / 1e6;             // MB/s doing only random 4 KB reads
export const SEQ = 100;                                           // MB read in one sequential run
export const SEQ_MS = SEEK + HALF + SEQ / RATE * 1000, SEQ_RATE = SEQ / (SEQ_MS / 1000);
// the figure: the arm swings out (seek), the wanted sector comes round (rotation), passes under the head (transfer)
export const diskAt = t => { const u = t / RUN.k_disk, w = frac(u * 2), out = Math.floor(u * 2) % 2;
  const seek = ss(0.05, 0.3, w), r = out ? 1 - 0.75 * seek : 0.25 + 0.75 * seek;
  const ph = w < 0.3 ? 0 : w < 0.78 ? 1 : w < 0.88 ? 2 : 3, phase = ['seek', 'rotate', 'transfer', "읽기 완료"][ph];
  return { r, w, ph, phase, spin: u * 2 * Math.PI * 9 }; };

// ---------- 6.1 a path, looked up one component at a time ----------
export const PATH = ['/', 'home', 'ana', 'notes.txt'];
export const INUM = [2, 13, 41, 87];                               // root is inode 2 on ext2/3/4; the rest hypothetical
export const DIRS = [[['.', 2], ['..', 2], ['home', 13], ['etc', 9]], [['.', 13], ['..', 2], ['ana', 41], ['ben', 44]], [['.', 41], ['..', 13], ['notes.txt', 87], ['photo.jpg', 90]]];
// the reads to reach the file's first data block: each directory's inode then its data, then the file's inode
export const READS = PATH.flatMap((p, i) => i < PATH.length - 1 ? [[0, INUM[i], p], [1, INUM[i], p]] : [[0, INUM[i], p]]);
export const pathAt = t => { const u = t / RUN.k_path, k = Math.min(READS.length, Math.floor(ss(0.04, 0.84, u) * (READS.length + 0.999))); return { k, fade: gb(u, 0, 0.03, 0.95, 1) }; };

// ---------- 6.2 the inode's block pointers ----------
export const DIRECT = 12, PTR = 4, PER = BLOCK / PTR;              // 1024 pointers fit in one 4 KB block
export const REACH = [DIRECT * BLOCK, PER * BLOCK, PER ** 2 * BLOCK, PER ** 3 * BLOCK];   // bytes each kind adds
export const MAXFILE = REACH.reduce((a, b) => a + b, 0);
// where byte `off` of a file lives: which pointer, the index in each indirect block, and the disk reads it costs
export function locate(off) {
  let b = Math.floor(off / BLOCK);
  if (b < DIRECT) return { block: Math.floor(off / BLOCK), lv: 0, label: "직접", idx: [b], reads: 1 };
  b -= DIRECT; if (b < PER) return { block: b + DIRECT, lv: 1, label: "단일 간접", idx: [b], reads: 2 };
  b -= PER; if (b < PER ** 2) return { block: b + DIRECT + PER, lv: 2, label: "이중 간접", idx: [Math.floor(b / PER), b % PER], reads: 3 };
  b -= PER ** 2; return { block: b + DIRECT + PER + PER ** 2, lv: 3, label: "삼중 간접", idx: [Math.floor(b / PER ** 2), Math.floor(b / PER) % PER, b % PER], reads: 4 };
}
export const OFFS = [20000, 100000, 5000000];                      // the three byte offsets the figure looks up
export const LOCS = OFFS.map(locate);
export const inodeAt = t => { const u = t / RUN.k_inode, i = Math.min(2, Math.floor(u * 3)), w = frac(u * 3); return { i, w, walk: ss(0.1, 0.7, w), fade: gb(w, 0, 0.06, 0.92, 1) }; };

// ---------- 6.3 a very simple file system on 64 blocks ----------
export const NBLK = 64, ISIZE = 256, IBLK = 5;                     // OSTEP's vsfs: 64 blocks of 4 KB
export const REGIONS = [['S', 'superblock', 0, 1], ['i', "아이노드 비트맵", 1, 2], ['d', "데이터 비트맵", 2, 3], ['I', "아이노드 테이블", 3, 3 + IBLK], ['D', "데이터 영역", 3 + IBLK, NBLK]];
export const NINODES = IBLK * BLOCK / ISIZE;                       // 80
export const NDATA = NBLK - 3 - IBLK;                              // 56
export const FILE_INUM = 21, NEW_BLOCK = 40;                       // the file being appended to, and its new block
export const inodeBlock = n => 3 + Math.floor(n * ISIZE / BLOCK);  // inode 21 lives in block 4
export const APPEND = [["데이터 비트맵", 2], ['inode', inodeBlock(FILE_INUM)], ["데이터 블록", NEW_BLOCK]];
export const layoutAt = t => { const u = t / RUN.k_layout, regs = ss(0.03, 0.3, u) * REGIONS.length, k = Math.min(3, Math.floor(ss(0.38, 0.86, u) * 3.999)); return { regs, k, fade: gb(u, 0.34, 0.38, 0.95, 1) }; };

// ---------- 6.4 crash consistency: what each partial append leaves ----------
export const PARTIAL = [
  [["데이터 블록"], "일관됨: 데이터는 기록되었지만 가리키는 것이 없어, 쓰기가 일어나지 않은 것과 같습니다"],
  [['inode'], "아이노드가 오래된 쓰레기 블록을 가리키고, 비트맵은 그 블록이 비어 있다고 말합니다"],
  [["데이터 비트맵"], "아무도 가리키지 않는 블록이 사용 중으로 표시됨: 공간 누수"],
  [['inode', "데이터 비트맵"], "메타데이터는 서로 맞지만 블록에 쓰레기가 들어 있음: 사용자가 엉뚱한 값을 읽습니다"],
  [['inode', "데이터 블록"], "아이노드는 올바른 데이터를 가리키지만, 비트맵은 그 블록이 비어 있다고 말합니다"],
  [["데이터 비트맵", "데이터 블록"], "어떤 아이노드도 가리키지 않는 사용 중 블록: 공간 누수"],
];
// data journaling: write the transaction to the log, commit, then checkpoint into place, then free the log space
export const TX = ['TxB', 'I[v2]', 'B[v2]', "Db", 'TxE'];
export const journalAt = t => { const u = t / RUN.k_journal, log = Math.min(TX.length, Math.floor(ss(0.05, 0.45, u) * (TX.length + 0.999)));
  const cp = Math.min(3, Math.floor(ss(0.52, 0.78, u) * 3.999)), free = ss(0.84, 0.9, u);
  const si = log < TX.length - 1 ? 0 : log < TX.length ? 1 : cp < 3 ? 2 : free < 0.5 ? 3 : 4;
  return { log, cp, free, si, step: ["저널 쓰기", "저널 커밋", 'checkpoint', "체크포인트 완료", 'free'][si] }; };

// ---------- 6.5 RAID: four disks ----------
export const NDISK = 4, DISKTB = 4;
export const RAID = [["RAID 0", 'striping', NDISK * DISKTB, 0], ['RAID 1', "미러링된 쌍", NDISK * DISKTB / 2, 1], ["RAID 5", "회전하는 패리티를 쓰는 스트라이핑", (NDISK - 1) * DISKTB, 1]];
export const xor = a => a.reduce((x, y) => x ^ y, 0);
export const PBYTES = [0b0101, 0b0011, 0b1001], PARITY = xor(PBYTES);
export const bits = x => x.toString(2).padStart(4, '0');
// RAID 5 layout: stripe s puts its parity on disk (NDISK - 1 - s) mod NDISK (left-symmetric, as in Linux md)
export const parityDisk = s => (NDISK - 1 - s % NDISK + NDISK) % NDISK;
export const STRIPES = 4, FAILED = 1;
export const raidAt = t => { const u = t / RUN.k_raid, fill = ss(0.03, 0.3, u) * STRIPES, fail = gb(u, 0.36, 0.42, 0.92, 0.97), rebuild = Math.min(STRIPES, ss(0.5, 0.86, u) * STRIPES); return { fill, fail, rebuild }; };
