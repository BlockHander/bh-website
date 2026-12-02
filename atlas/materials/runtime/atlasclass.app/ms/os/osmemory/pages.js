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
    kicker: "Bab 4", title: "Memori maya", sub: "setiap proses mendapat alamatnya sendiri",
    body: `
      <p class="lede">Dua program kedua-duanya menyimpan sesuatu pada alamat 1000. Mereka tidak berlanggar, kerana kedua-dua alamat itu tidak sebenar: setiap satu diterjemahkan ke tempat berbeza dalam memori fizikal, pada setiap capaian.</p>
      <p>Alamat yang digunakan program ialah <b>alamat maya</b>. <b>Unit pengurusan memori</b> (MMU) perkakasan menukarnya kepada <b>alamat fizikal</b> semasa setiap arahan berjalan. Kernel menyediakan terjemahan itu; perkakasan yang melakukannya, kerana melakukannya dalam perisian pada setiap capaian akan terlalu perlahan.</p>
      <p>Terjemahan paling mudah ialah <b>asas dan had</b> (base and bounds): dua daftar bagi setiap proses. Dalam rajah (andaian) proses ${M.BOUNDS / M.KB} KB terletak pada ${M.BASE / M.KB} KB dalam memori ${M.PHYS_KB} KB:</p>
      ${tbl(["alamat maya", 'check', "alamat fizikal"], [[n(M.GOOD_VA), `${n(M.GOOD_VA)} &lt; ${n(M.BOUNDS)}`, `${n(M.GOOD_VA)} + ${n(M.BASE)} = ${n(M.GOOD.pa)}`], [n(M.BAD_VA), `${n(M.BAD_VA)} ≥ ${n(M.BOUNDS)}`, "tiada: ralat, kernel dipanggil"]])}
      <p>Itu memberikan tiga perkara yang menjadi tujuan memori maya: <b>pengasingan</b> (proses tidak boleh menyebut memori proses lain), <b>ketelusan</b> (program tidak perlu tahu di mana ia sebenarnya berada) dan <b>kecekapan</b> (perkakasan melakukan kerja).</p>
      <p>Tetapi asas dan had meletakkan seluruh ruang alamat dalam satu kepingan bersebelahan, termasuk ruang tidak digunakan antara heap dan tindanan. Selebihnya bab ini menggantikannya dengan halaman.</p>
    `,
    cam: { target: [ST.bounds - 0.4, 3.0, 0], az: -6, el: 12, dist: 36 }, lit: 'p_mmu', look: {}, scene: 'sc_bounds',
    fig: "Asas dan had",
  },
  {
    kicker: "4.1 · Penghalaman", title: "Penghalaman (paging)", sub: "halaman bersaiz tetap, jadual untuk mencarinya",
    body: `
      <p class="lede">Potong ruang alamat maya kepada <b>halaman</b> bersaiz tetap, dan memori fizikal kepada <b>bingkai</b> yang sama saiz. Mana-mana halaman boleh masuk ke mana-mana bingkai.</p>
      <p>Kemudian alamat maya mempunyai dua bahagian. Bit tinggi ialah <b>nombor halaman maya</b> (VPN); bit rendah ialah <b>ofset</b> dalam halaman. Hanya VPN diterjemahkan, melalui <b>jadual halaman</b> proses, kepada <b>nombor bingkai fizikal</b> (PFN); ofset dikekalkan.</p>
      <p>Mesin mainan dalam rajah: ruang alamat ${2 ** M.VA_BITS} bait (alamat ${M.VA_BITS} bit) dan halaman ${M.PAGE_B} bait, jadi ${M.OFF_BITS} bit ofset dan ${M.VPN_BITS} bit VPN.</p>
      ${tbl(['step', 'value'], [["alamat maya", `${M.VA} = <code>${M.bits(M.VA, M.VA_BITS)}</code>`], ["VPN (atas " + M.VPN_BITS + ' bits)', `<code>${M.bits(vpn, M.VPN_BITS)}</code> = ${vpn}`], ["ofset (bawah " + M.OFF_BITS + ' bits)', `<code>${M.bits(off, M.OFF_BITS)}</code> = ${off}`], ["jadual halaman: VPN " + vpn, `PFN ${pfn}`], ["alamat fizikal", `${pfn} × ${M.PAGE_B} + ${off} = ${M.pa(M.VA)}`]])}
      <p>Setiap entri jadual halaman juga membawa bit yang disemak perkakasan: <b>sah</b> (adakah halaman ini sebahagian daripada ruang alamat langsung?), <b>hadir</b> (adakah ia dalam memori sekarang?), <b>perlindungan</b> (bolehkah ia ditulis? dilaksanakan?), serta bit <b>dirujuk</b> dan <b>kotor</b> yang ditetapkan perkakasan apabila halaman digunakan atau ditulis.</p>
      <p>Halaman menamatkan pemecahan luaran: memori bebas ialah senarai bingkai yang sama, dan mana-mana bingkai bebas boleh digunakan.</p>
    `,
    cam: { target: [ST.paging - 1.4, 2.8, 0], az: -4, el: 10, dist: 40 }, lit: 'p_ptable', look: {}, scene: 'sc_paging',
    fig: "Menterjemah dengan jadual halaman",
  },
  {
    kicker: "4.2 · Jadual halaman", title: "Sebesar mana jadual halaman?", sub: "terlalu besar, sehingga ia menjadi pokok",
    body: `
      <p class="lede">Ruang alamat sebenar bukan 64 bait. Pada mesin 32 bit dengan halaman ${M.PAGE4K / M.KB} KB, ofset mengambil ${M.OFF32} bit, meninggalkan ${M.VPN32} bit VPN.</p>
      <p>Jadual halaman <b>linear</b> memerlukan satu entri bagi setiap halaman maya yang mungkin: 2<sup>${M.VPN32}</sup> = ${n(M.ENTRIES)} entri. Pada ${M.PTE} bait setiap satu itu ialah ${MB(M.LINEAR)} MB, bagi setiap proses. Dengan ${M.PROCS} proses, ${MB(M.LINEAR) * M.PROCS} MB memori hanya akan memuatkan jadual halaman, dan hampir semua entrinya akan berkata “tidak sah”: proses biasa menggunakan sedikit kod, heap dan tindanan, dengan jurang besar yang tidak digunakan di antaranya.</p>
      <p><b>Jadual halaman berbilang aras</b> melangkau bahagian yang kosong. Pecahkan VPN ${M.VPN32} bit kepada ${M.DIR_BITS} bit yang mengindeks <b>direktori halaman</b> dan ${M.VPN32 - M.DIR_BITS} bit yang mengindeks jadual halaman. Setiap jadual halaman kemudian meliputi ${MB(M.REGION)} MB ruang alamat, dan hanya dicipta jika sesuatu dalam kawasan itu digunakan.</p>
      <p>Dalam rajah proses kecil menggunakan ${M.USED_REGIONS} kawasan (kod, heap, tindanan): satu halaman direktori ditambah ${M.USED_REGIONS} halaman jadual, ${M.TWO_LEVEL / M.KB} KB dan bukannya ${MB(M.LINEAR)} MB.</p>
      <p>Harganya ialah masa: terjemahan kini membaca direktori, kemudian jadual. x86 64 bit pergi lebih jauh, dengan alamat maya ${M.X64.va} bit dipecahkan ${levelsBits} + ${M.X64.off}: ${M.X64.levels} aras jadual 2<sup>${M.X64.bits}</sup> = ${2 ** M.X64.bits} entri, jadi terjemahan penuh boleh mengambil ${M.X64.levels} bacaan memori. Halaman seterusnya ialah cara ia dielakkan hampir setiap kali.</p>
    `,
    cam: { target: [ST.size, 3.0, 0], az: -8, el: 12, dist: 34 }, lit: 'p_linear', look: {}, scene: 'sc_size',
    fig: "Jadual linear dan pokok",
  },
  {
    kicker: "4.3 · TLB", title: "TLB", sub: "mengingati terjemahan terkini",
    body: `
      <p class="lede">Jika setiap capaian mesti membaca jadual halaman dalam memori dahulu, setiap muatan dan simpanan akan menelan sekurang-kurangnya dua capaian memori. <b>Translation lookaside buffer</b> (TLB) mengelakkannya.</p>
      <p>TLB ialah cache kecil yang pantas dalam MMU yang menyimpan terjemahan VPN → PFN terkini. Pada setiap capaian perkakasan melihat di situ dahulu. <b>Kena</b> (hit) tidak memerlukan bacaan jadual halaman. <b>Luput</b> (miss) melalui jadual halaman (dalam perkakasan pada x86 dan Arm), kemudian menambah terjemahan itu ke TLB.</p>
      <p>Rajah melalui tatasusunan ${M.ARR.n} int empat bait bermula pada alamat ${M.ARR.at}, pada halaman ${M.PAGE_B} bait mesin mainan. Tatasusunan itu merentangi halaman ${M.PAGES_TOUCHED.join(', ')}:</p>
      ${tbl(['element', ...M.WALK.map(w => w.i)], [['address', ...M.WALK.map(w => w.va)], ['VPN', ...M.WALK.map(w => w.vpn)], ['TLB', ...M.WALK.map(w => (w.hit ? 'hit' : "<b>luput</b>"))]])}
      <p>${M.HITS} kena daripada ${M.ARR.n}, kadar kena ${M.HIT_RATE * 100}%: hanya sentuhan pertama bagi setiap halaman yang luput. Itulah <b>kelokalan ruang</b>. Lalui tatasusunan itu sekali lagi tidak lama kemudian dan setiap capaian kena: <b>kelokalan masa</b>. Halaman sebenar memuatkan 4,096 bait, jadi kadar kena bagi gelung seperti ini jauh lebih tinggi.</p>
      <p>Kos purata dengan jadual halaman satu aras, jika memori mengambil ${M.MEM_NS} ns dan ${M.TLB_HIT * 100}% capaian kena: ${M.TLB_HIT} × ${M.MEM_NS} + ${(1 - M.TLB_HIT).toFixed(2)} × ${2 * M.MEM_NS} = ${M.EAT} ns, hampir dengan ${M.MEM_NS} ns tanpa terjemahan langsung.</p>
      <p>Pada pertukaran konteks, terjemahan TLB kepunyaan proses lama. Sama ada ia dikosongkan, atau setiap entri ditandakan dengan pengecam ruang alamat supaya kedua-duanya boleh kekal.</p>
    `,
    cam: { target: [ST.tlb - 1.2, 2.2, 0], az: -4, el: 14, dist: 40 }, lit: 'p_tlb', look: {}, scene: 'sc_tlb',
    fig: "Melalui tatasusunan menerusi TLB",
  },
  {
    kicker: "4.4 · Ralat halaman", title: "Ralat halaman", sub: "memori disokong oleh cakera",
    body: `
      <p class="lede">Halaman tidak perlu berada dalam memori untuk menjadi sebahagian daripada ruang alamat. Entri jadual halamannya boleh berkata “tidak hadir”, dan halaman itu boleh menunggu pada cakera.</p>
      <p>Apabila program menyentuh halaman sedemikian:</p>
      <ol>${M.FAULT_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Program tidak pernah menyedarinya, kecuali dari segi masa. Jika memori penuh, langkah 3 mesti <b>menyingkirkan</b> (evict) sesuatu halaman dahulu untuk memberi ruang (menulisnya ke cakera dahulu jika ia kotor); yang mana satu ialah soalan halaman seterusnya.</p>
      <p>Beginilah program bermula sebelum semuanya dimuatkan (<b>penghalaman atas permintaan</b>: halaman masuk pada sentuhan pertama) dan beginilah mesin menjalankan program yang jumlah saiznya melebihi memori.</p>
      <p>Kosnya sangat besar. Ambil capaian memori ${M.MEM_NS} ns dan bacaan cakera ${M.DISK_NS / 1e6} ms (cakera keras; nombor bulat andaian). Jika pecahan <i>p</i> capaian menyebabkan ralat, capaian purata berharga (1 − <i>p</i>) × ${M.MEM_NS} + <i>p</i> × ${n(M.DISK_NS)} ns. Untuk kekal dalam 10% daripada ${M.MEM_NS} ns, <i>p</i> mesti di bawah kira-kira ${M.P10.toExponential(1).replace('e-', ' × 10^−').replace(/\^−(\d+)/, (_, d) => `<sup>−${d}</sup>`)}: satu ralat dalam sejuta capaian. Mesin yang menghadapi ralat lebih banyak daripada itu sedang <b>thrashing</b>: sibuk memindahkan halaman, hanya menyiapkan sedikit kerja.</p>
    `,
    cam: { target: [ST.fault + 0.2, 2.0, 0], az: -4, el: 16, dist: 42 }, lit: 'p_present', look: {}, scene: 'sc_fault',
    fig: "Ralat halaman",
  },
  {
    kicker: "4.5 · Penggantian", title: "Halaman mana yang disingkirkan", sub: "FIFO, LRU dan optimum",
    body: `
      <p class="lede">Memori penuh dan sebuah halaman mesti masuk. Singkirkan halaman yang akan diperlukan semula tidak lama lagi, dan ia menelan satu lagi ralat.</p>
      <p>Tiga dasar pada ${M.REFS.length} rujukan yang sama dengan ${M.NF} bingkai (rajah menunjukkan dua yang pertama; sel merah ialah luput):</p>
      <p><code>${M.REFS.join(' ')}</code></p>
      ${tbl(['policy', 'evicts', 'misses', 'hits'], [['FIFO', "halaman yang dimuatkan paling lama dahulu", M.RES.fifo.misses, M.REFS.length - M.RES.fifo.misses], ['LRU', "halaman yang digunakan paling lama dahulu", M.RES.lru.misses, M.REFS.length - M.RES.lru.misses], ["optimum (OPT)", "halaman yang diperlukan paling jauh pada masa depan", M.RES.opt.misses, M.REFS.length - M.RES.opt.misses]])}
      <p>${M.NF} luput pertama berlaku di bawah mana-mana dasar: memori bermula kosong (luput <b>permulaan sejuk</b>).</p>
      <p><b>OPT</b> (Bélády, 1966) ialah yang terbaik yang mungkin, tetapi ia memerlukan masa depan, jadi ia ukuran, bukan dasar. <b>LRU</b> menggunakan masa lalu sebagai tekaan masa depan, dan pada program yang berkelokalan tekaan itu baik: di sini ia sepadan dengan OPT. <b>FIFO</b> mengabaikan penggunaan; ia menyingkirkan halaman 0 pada rujukan keenam, sebelum halaman 0 diperlukan semula.</p>
      <p>FIFO mempunyai kelemahan yang lebih ganjil, <b>anomali Bélády</b>: lebih banyak memori boleh bermakna lebih banyak ralat. Pada <code>${M.BELADY.join(' ')}</code>, FIFO luput ${M.B3} kali dengan 3 bingkai dan ${M.B4} kali dengan 4. LRU tidak pernah berbuat begini: dengan lebih banyak bingkai memorinya sentiasa memuatkan segala yang dimuatkannya dengan lebih sedikit.</p>
      <p>LRU tepat bermakna mengemas kini cap masa pada setiap capaian, jadi kernel sebenar menganggarkannya dengan bit dirujuk perkakasan, contohnya <b>algoritma jam</b>: sapu bingkai secara membulat, kosongkan bit yang ditetapkan, dan singkirkan halaman pertama yang bitnya sudah kosong.</p>
    `,
    cam: { target: [ST.replace - 1.4, 3.0, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo', look: {}, scene: 'sc_replace',
    fig: "FIFO berbanding LRU",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_vspace: { text: "Pandangan proses: alamat dari 0 hingga saiznya. Ia tidak pernah melihat di mana ia sebenarnya berada.", facts: () => [['size', `${M.BOUNDS / M.KB} KB`]] },
  p_phys: { text: "Memori fizikal, dengan proses diletakkan pada alamat asas.", facts: () => [['size', `${M.PHYS_KB} KB`], ["proses pada", `${M.BASE / M.KB} KB`]] },
  p_mmu: { text: "Daftar asas dan had: perkakasan menyemak va < had, kemudian menambah asas. Hanya kernel boleh mengubahnya.", facts: () => [['base', n(M.BASE)], ['bounds', n(M.BOUNDS)]] },
  p_vabits: { text: "Alamat maya: bit tinggi menamakan halaman, bit rendah menamakan bait di dalamnya.", facts: () => [['address', `${M.VA} = ${M.bits(M.VA, M.VA_BITS)}`], ['VPN', vpn], ['offset', off]] },
  p_ptable: { text: "Jadual halaman: entri VPN memuatkan bingkai fizikal halaman itu, dengan bit sah, hadir dan perlindungan.", facts: () => M.PTABLE.map((p, i) => [`VPN ${i}`, `PFN ${p}`]) },
  p_frames: { text: "Bingkai fizikal, sama saiz dengan halaman. Mana-mana halaman boleh masuk ke mana-mana bingkai bebas.", facts: () => [['frames', M.FRAMES], ["saiz bingkai", `${M.PAGE_B} B`]] },
  p_linear: { text: "Jadual linear: entri bagi setiap halaman yang mungkin, digunakan atau tidak.", facts: () => [['entries', n(M.ENTRIES)], ['size', `${MB(M.LINEAR)} MB setiap proses`]] },
  p_twolevel: { text: "Dua aras: direktori, dan jadual halaman hanya untuk kawasan yang digunakan.", facts: () => [['directory', `${M.PAGE4K / M.KB} KB`], ['tables', `${M.USED_REGIONS} × ${M.PAGE4K / M.KB} KB`], ['total', `${M.TWO_LEVEL / M.KB} KB`]] },
  p_array: { text: "Tatasusunan dilalui mengikut tertib: jiran berkongsi halaman, jadi hanya sentuhan pertama setiap halaman yang luput.", facts: s => { const t = M.tlbAt(at(s, 'k_tlb')); const d = M.WALK.slice(0, t.done); return [['accesses', d.length], ['hits', d.filter(w => w.hit).length]]; } },
  p_pages: { text: "Halaman yang direntangi tatasusunan.", facts: () => [['VPNs', M.PAGES_TOUCHED.join(', ')]] },
  p_tlb: { text: "TLB menyimpan terjemahan terkini dalam cache. Kena melangkau jadual halaman sepenuhnya.", facts: () => [["kadar kena di sini", `${M.HIT_RATE * 100}%`], ["capaian purata", `${M.EAT} ns pada ${M.TLB_HIT * 100}% kena`]] },
  p_fmem: { text: "Memori fizikal. Bingkai bebas menerima halaman yang menyebabkan ralat.", facts: s => [['step', M.faultAt(at(s, 'k_fault')).k + 1]] },
  p_swap: { text: "Cakera menyimpan halaman yang tiada dalam memori.", facts: () => [["masa baca", `${M.DISK_NS / 1e6} ms (andaian)`]] },
  p_present: { text: "Bit hadir: 0 menghantar capaian ke kernel sebagai ralat halaman; selepas bacaan ia ialah 1.", facts: s => [['present', M.faultAt(at(s, 'k_fault')).k >= 3 ? 1 : 0]] },
  p_fifo: { text: "FIFO menyingkirkan halaman tertua, walau betapa baru ia digunakan.", facts: () => [['misses', M.RES.fifo.misses]] },
  p_lru: { text: "LRU menyingkirkan halaman yang tidak digunakan paling lama. Di sini ia sepadan dengan optimum.", facts: () => [['misses', M.RES.lru.misses], ['optimum', M.RES.opt.misses]] },
  p_refs: { text: "Rentetan rujukan: halaman yang disentuh program, mengikut tertib.", facts: () => [['references', M.REFS.length], ['frames', M.NF]] },
};
