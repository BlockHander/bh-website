// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n = x => x.toLocaleString('en-US');
const MB = x => x / M.KB / M.KB;
const { vpn, off } = M.split(M.VA), pfn = M.PTABLE[M.split(M.VA).vpn];
const levelsBits = Array(M.X64.levels).fill(M.X64.bits).join(' + ');

export const PAGES = [
  {
    kicker: "Bab 4", title: "Memori virtual", sub: "setiap proses mendapat alamatnya sendiri",
    body: `
      <p class="lede">Dua program sama-sama menyimpan sesuatu di alamat 1000. Keduanya tidak bertabrakan, karena tidak ada alamat yang nyata: masing-masing diterjemahkan ke tempat berbeda di memori fisik, pada setiap akses.</p>
      <p>Alamat yang dipakai program adalah <b>alamat virtual</b>. <b>Memory management unit</b> (MMU) perangkat keras mengubahnya menjadi <b>alamat fisik</b> pada setiap instruksi yang berjalan. Kernel menyiapkan terjemahannya; perangkat keras yang melakukannya, karena melakukannya dengan perangkat lunak pada setiap akses akan jauh terlalu lambat.</p>
      <p>Terjemahan paling sederhana adalah <b>base dan bounds</b>: dua register per proses. Pada gambar (hipotetis) proses ${M.BOUNDS / M.KB} KB berada di ${M.BASE / M.KB} KB dalam memori ${M.PHYS_KB} KB:</p>
      ${tbl(["alamat virtual", 'check', "alamat fisik"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "tidak ada: fault, kernel dipanggil"]])}
      <p>Itu memberi tiga hal yang menjadi tujuan memori virtual: <b>isolasi</b> (proses tidak bisa menyebut memori proses lain), <b>transparansi</b> (program tidak perlu tahu di mana ia sebenarnya berada), dan <b>efisiensi</b> (perangkat keras yang bekerja).</p>
      <p>Tetapi base dan bounds menaruh seluruh ruang alamat dalam satu potongan yang berurutan, termasuk ruang kosong antara heap dan stack. Sisa bab ini menggantinya dengan halaman.</p>`,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "Base dan bounds",
  },
  {
    kicker: "4.1 · Paging", title: "Paging", sub: "halaman berukuran tetap, tabel untuk menemukannya",
    body: `
      <p class="lede">Potong ruang alamat virtual menjadi <b>halaman</b> berukuran tetap, dan memori fisik menjadi <b>frame</b> dengan ukuran yang sama. Halaman mana pun bisa ditaruh di frame mana pun.</p>
      <p>Maka alamat virtual punya dua bagian. Bit tinggi adalah <b>nomor halaman virtual</b> (VPN); bit rendah adalah <b>offset</b> di dalam halaman. Hanya VPN yang diterjemahkan, melalui <b>tabel halaman</b> proses, menjadi <b>nomor frame fisik</b> (PFN); offset dipertahankan.</p>
      <p>Mesin mainan pada gambar: ruang alamat ${2 ** M.VA_BITS} byte (alamat ${M.VA_BITS} bit) dan halaman ${M.PAGE_B} byte, sehingga ada ${M.OFF_BITS} bit offset dan ${M.VPN_BITS} bit VPN.</p>
      ${tbl(['step', 'value'], [["alamat virtual", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (atas " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["offset (bawah " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["tabel halaman: VPN " + vpn, `PFN ${pfn}`], ["alamat fisik", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Setiap entri tabel halaman juga membawa bit yang diperiksa perangkat keras: <b>valid</b> (apakah halaman ini bagian dari ruang alamat?), <b>present</b> (apakah sekarang ada di memori?), <b>proteksi</b> (boleh ditulis? boleh dieksekusi?), serta bit <b>referenced</b> dan <b>dirty</b> yang diatur perangkat keras saat halaman dipakai atau ditulis.</p>
      <p>Halaman mengakhiri fragmentasi eksternal: memori kosong adalah daftar frame yang sama ukuran, dan frame kosong mana pun cukup.</p>`,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "Menerjemahkan dengan tabel halaman",
  },
  {
    kicker: "4.2 · Tabel halaman", title: "Seberapa besar tabel halaman?", sub: "terlalu besar, sampai ia menjadi pohon",
    body: `
      <p class="lede">Ruang alamat sungguhan bukan 64 byte. Pada mesin 32 bit dengan halaman ${M.PAGE4K / M.KB} KB, offset memakai ${M.OFF32} bit, menyisakan ${M.VPN32} bit untuk VPN.</p>
      <p>Tabel halaman <b>linear</b> membutuhkan satu entri untuk setiap halaman virtual yang mungkin: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} entri. Pada ${M.PTE} byte per entri itu berarti ${MB(M.LINEAR)} MB, untuk setiap proses. Dengan ${M.PROCS} proses, ${MB(M.LINEAR) * M.PROCS} MB memori akan berisi tabel halaman saja, dan hampir semua entrinya bertuliskan “tidak valid”: proses biasa memakai sedikit kode, sebuah heap, dan sebuah stack, dengan celah luas yang tak terpakai di antaranya.</p>
      <p><b>Tabel halaman multi-tingkat</b> melewati bagian yang kosong. Bagi VPN ${M.VPN32} bit menjadi ${M.DIR_BITS} bit yang mengindeks sebuah <b>direktori halaman</b> dan ${M.VPN32 - M.DIR_BITS} bit yang mengindeks sebuah tabel halaman. Tiap tabel halaman lalu mencakup ${MB(M.REGION)} MB ruang alamat, dan hanya dibuat jika ada yang dipakai di wilayah itu.</p>
      <p>Pada gambar, proses kecil memakai ${M.USED_REGIONS} wilayah (kode, heap, stack): satu halaman direktori ditambah ${M.USED_REGIONS} halaman tabel, ${M.TWO_LEVEL / M.KB} KB, bukan ${MB(M.LINEAR)} MB.</p>
      <p>Harganya adalah waktu: sebuah terjemahan kini membaca direktori, lalu tabel. x86 64 bit melangkah lebih jauh, dengan alamat virtual ${M.X64.va} bit yang dibagi ${levelsBits} + ${M.X64.off}: ${M.X64.levels} tingkat tabel berisi 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} entri, sehingga satu terjemahan penuh dapat memakan ${M.X64.levels} pembacaan memori. Halaman berikutnya menjelaskan bagaimana hal itu hampir selalu dihindari.</p>`,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "Tabel linear dan sebuah pohon",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "mengingat terjemahan terbaru",
    body: `
      <p class="lede">Jika setiap akses harus lebih dulu membaca tabel halaman di memori, setiap load dan store akan memakan sedikitnya dua akses memori. <b>Translation lookaside buffer</b> (TLB) menghindarinya.</p>
      <p>TLB adalah cache kecil dan cepat di dalam MMU yang menyimpan terjemahan VPN → PFN terbaru. Pada setiap akses, perangkat keras melihat ke sana lebih dulu. Sebuah <b>hit</b> tidak perlu membaca tabel halaman. Sebuah <b>miss</b> menelusuri tabel halaman (oleh perangkat keras pada x86 dan Arm), lalu menambahkan terjemahannya ke TLB.</p>
      <p>Gambar menelusuri array berisi ${M.ARR.n} int empat byte yang dimulai di alamat ${M.ARR.at}, pada halaman ${M.PAGE_B} byte milik mesin mainan. Array itu membentang pada halaman ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>miss</b>"))]])}
      <p>${M.HITS} hit dari ${M.ARR.n}, tingkat hit ${M.HIT_RATE * 100}%: hanya sentuhan pertama pada tiap halaman yang miss. Itulah <b>lokalitas spasial</b>. Telusuri array itu lagi tak lama kemudian dan setiap akses hit: <b>lokalitas temporal</b>. Halaman sungguhan berisi 4,096 byte, jadi tingkat hit untuk loop seperti ini jauh lebih tinggi.</p>
      <p>Biaya rata-rata dengan tabel halaman satu tingkat, jika memori butuh ${M.MEM_NS} ns dan ${M.TLB_HIT * 100}% akses hit: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, dekat dengan ${M.MEM_NS} ns tanpa terjemahan sama sekali.</p>
      <p>Pada context switch, terjemahan di TLB milik proses lama. Entrinya dikosongkan (flush), atau setiap entri diberi tag pengenal ruang alamat sehingga keduanya bisa tetap ada.</p>`,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "Penelusuran array melalui TLB",
  },
  {
    kicker: "4.4 · Page fault", title: "Page fault", sub: "memori yang ditopang disk",
    body: `
      <p class="lede">Sebuah halaman tidak harus ada di memori untuk menjadi bagian dari ruang alamat. Entri tabel halamannya dapat bertuliskan “tidak present”, dan halaman itu dapat menunggu di disk.</p>
      <p>Saat program menyentuh halaman seperti itu:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Program tidak pernah menyadarinya, kecuali dari waktu. Jika memori penuh, langkah 3 harus lebih dulu <b>mengeluarkan (evict)</b> sebuah halaman untuk memberi ruang (menuliskannya ke disk dulu jika dirty); halaman mana yang dikeluarkan adalah pertanyaan halaman berikutnya.</p>
      <p>Beginilah program dapat mulai sebelum seluruhnya dimuat (<b>demand paging</b>: halaman masuk saat pertama kali disentuh) dan beginilah mesin menjalankan program yang total ukurannya melebihi memori.</p>
      <p>Biayanya sangat besar. Ambil akses memori ${M.MEM_NS} ns dan pembacaan disk ${M.DISK_NS / 1e6} ms (hard disk; angka bulat hipotetis). Jika sebagian kecil <i>p</i> akses mengalami fault, rata-rata biaya akses adalah (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. Agar tetap dalam 10% dari ${M.MEM_NS} ns, <i>p</i> harus di bawah sekitar ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: satu fault dalam sejuta akses. Mesin yang fault jauh lebih sering dari itu mengalami <b>thrashing</b>: sibuk memindahkan halaman, nyaris tak menyelesaikan pekerjaan.</p>`,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "Sebuah page fault",
  },
  {
    kicker: "4.5 · Penggantian", title: "Halaman mana yang dikeluarkan", sub: "FIFO, LRU, dan yang optimal",
    body: `
      <p class="lede">Memori penuh dan sebuah halaman harus masuk. Jika yang dikeluarkan adalah halaman yang segera dibutuhkan lagi, itu menyebabkan fault lagi.</p>
      <p>Tiga kebijakan pada ${M.REFS.length} rujukan yang sama dengan ${M.NF} frame (gambar menampilkan dua yang pertama; sel merah adalah miss):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "halaman yang dimuat paling lama", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "halaman yang terakhir dipakai paling lama", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["optimal (OPT)", "halaman yang dibutuhkan paling jauh di masa depan", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>${M.NF} miss pertama terjadi pada kebijakan mana pun: memori mulai dari kosong (miss <b>cold-start</b>).</p>
      <p><b>OPT</b> (Bélády, 1966) adalah yang terbaik, tetapi ia butuh masa depan, jadi ia sekadar tolok ukur, bukan kebijakan. <b>LRU</b> memakai masa lalu sebagai tebakan masa depan, dan pada program yang punya lokalitas tebakan itu bagus: di sini hasilnya sama dengan OPT. <b>FIFO</b> mengabaikan pemakaian; ia mengeluarkan halaman 0 pada rujukan keenam, tepat sebelum halaman 0 dibutuhkan lagi.</p>
      <p>FIFO punya cacat yang lebih aneh, <b>anomali Bélády</b>: memori lebih banyak bisa berarti fault lebih banyak. Pada <code>${M.BELADY.join(' ')}</code>, FIFO miss ${M.B3} kali dengan 3 frame dan ${M.B4} kali dengan 4. LRU tidak pernah begini: dengan frame lebih banyak, memorinya selalu menyimpan semua yang disimpannya dengan frame lebih sedikit.</p>
      <p>LRU yang tepat berarti memperbarui timestamp pada setiap akses, sehingga kernel sungguhan memperkirakannya dengan bit referenced dari perangkat keras, misalnya <b>algoritma clock</b>: sapu frame secara melingkar, hapus bit yang menyala, dan keluarkan halaman pertama yang bitnya sudah bersih.</p>`,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO melawan LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "Pandangan proses: alamat dari 0 sampai ukurannya. Ia tidak pernah melihat di mana ia sebenarnya berada.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "Memori fisik, dengan proses ditempatkan pada alamat base.", facts: () => [['size', `${M.PHYS_KB} KB`], ["proses di", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "Register base dan bounds: perangkat keras memeriksa va < bounds, lalu menambahkan base. Hanya kernel yang dapat mengubahnya.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "Alamat virtual: bit tinggi menyebut halaman, bit rendah menyebut byte di dalamnya.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "Tabel halaman: entri VPN memuat frame fisik halaman itu, dengan bit valid, present, dan proteksi.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "Frame fisik, berukuran sama dengan halaman. Halaman mana pun bisa ditaruh di frame kosong mana pun.", facts: () => [['frames', M.FRAMES], ["ukuran frame", `${M.PAGE_B} B`]] },
  p_linear: { text: "Tabel linear: satu entri untuk setiap halaman yang mungkin, terpakai atau tidak.", facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB per proses`]] },
  p_twolevel: { text: "Dua tingkat: sebuah direktori, dan tabel halaman hanya untuk wilayah yang dipakai.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "Array yang ditelusuri berurutan: tetangga berbagi halaman, jadi hanya sentuhan pertama pada tiap halaman yang miss.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "Halaman yang dicakup array.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB menyimpan terjemahan terbaru. Sebuah hit melewati tabel halaman sepenuhnya.", facts: () => [["tingkat hit di sini", `${M.HIT_RATE * 100}%`], ["akses rata-rata", `${M.EAT} ns pada ${M.TLB_HIT * 100}% hit`]] },
  p_fmem: { text: "Memori fisik. Frame kosong menerima halaman yang fault.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "Disk menyimpan halaman yang tidak ada di memori.", facts: () => [["waktu baca", `${M.DISK_NS / 1e6} ms (hipotetis)`]] },
  p_present: { text: "Bit present: 0 mengirim akses ke kernel sebagai page fault; setelah pembacaan nilainya 1.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO mengeluarkan halaman tertua, sebaru apa pun ia dipakai.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU mengeluarkan halaman yang paling lama tidak dipakai. Di sini hasilnya sama dengan yang optimal.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "String rujukan: halaman yang disentuh program, berurutan.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
