// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every count, bound and duration comes from model.js (the proposers are drawn there for real).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const n0 = v => v.toLocaleString('en-US');
const pc = (v, d = 1) => `${(100 * v).toFixed(d)}%`;
const at = (s, k) => M.T(s, k);

export const PAGES = [
  {
    kicker: "Bab 5", title: "Bukti kepemilikan", sub: "kesepakatan yang dibeli dengan setoran",
    body: `
      <p class="lede">Proof of work membuat suara memakan biaya listrik. <b>Proof of stake</b> membuatnya memakan biaya uang yang dikunci dan bisa diambil: validator menyetor koin (<b>stake</b>-nya) dan dipilih untuk mengusulkan blok sebanding dengan setoran itu.</p>
      <p>Gambar ini memilih pengusul untuk masing-masing dari ${M.SLOTS} slot dengan meng-hash nomor slot bersama seed acak bersama, lalu melihat rentang stake milik siapa yang dijatuhi hasilnya. Validator 6 memegang ${M.STAKES[5]} dari ${M.TOTAL} ETH yang di-stake (${pc(M.STAKES[5] / M.TOTAL, 2)}), jadi bagian wajarnya adalah ${(M.SLOTS * M.STAKES[5] / M.TOTAL).toFixed(0)} slot; ia terpilih ${M.COUNTS[5]} kali.</p>
      <p>Setiap node dapat mengulang pengundian itu, sehingga semua sepakat siapa yang mengusulkan berikutnya. Ethereum mencampurkan keacakan baru di setiap epoch (RANDAO) sehingga urutannya tidak bisa diketahui jauh-jauh hari.</p>
      <p>Memilih pengusul adalah bagian yang mudah. Sisa bab ini membahas bagaimana sekumpulan validator, sebagian mungkin tidak jujur, sepakat pada satu rantai: toleransi kesalahan (5.1), kuorum (5.2), putaran suara (5.3), finalitas Ethereum (5.4), slashing (5.5) dan Merge (5.6).</p>`,
    cam: { target: [ST.select - 3, 3, 0], az: -4, el: 18, dist: 64 }, lit: 'counts', look: {}, scene: 'select',
    fig: "Pengusul dipilih menurut stake",
  },
  {
    kicker: '5.1', title: "Toleransi kesalahan Bizantium", sub: "bersepakat ketika sebagian node berbohong",
    body: `
      <p class="lede">Node yang crash hanya menjadi diam. Node <b>Bizantium</b> bisa melakukan apa saja: berbohong, mengirim nilai berbeda ke node berbeda, atau bersekongkol. Namanya berasal dari makalah Lamport, Shostak, dan Pease tahun 1982 tentang para jenderal yang harus sepakat pada satu rencana ketika sebagian dari mereka pengkhianat.</p>
      <p>Hasil mereka: dengan <i>f</i> node Bizantium, kesepakatan mungkin hanya jika ada setidaknya</p>
      <div class="eq">${tex(String.raw`n \ge 3f + 1`)}</div>
      <p>node seluruhnya. Pada gambar, ${M.BFT_N} node menoleransi ${M.BFT_F} pembohong. Pembohong mengirim A ke sebagian dan B ke yang lain, tetapi setiap node jujur mendengar A dari node jujur lainnya dan mengikuti suara terbanyak.</p>
      ${tbl(["simpul n", "pembohong yang ditoleransi f", 'quorum'], M.NTABLE.slice(0, 3).map(([n, f, q]) => [n, f, q]))}
      <p><b>Kuorum</b>, yaitu suara cocok yang dibutuhkan untuk bertindak, adalah 2<i>f</i> + 1. Rantai proof-of-stake menghitung stake, bukan node: aman selama kurang dari sepertiganya bersifat Bizantium.</p>`,
    cam: { target: [ST.bft - 2, 1.6, 0], az: -4, el: 40, dist: 50 }, lit: 'traitor', look: {}, scene: 'bft',
    fig: "Satu pembohong di antara empat",
  },
  {
    kicker: '5.2', title: "Kuorum saling beririsan", sub: "mengapa dua pertiga adalah angka ajaib",
    body: `
      <p class="lede">Mengapa kuorum 2<i>f</i> + 1? Karena dua kuorum mana pun harus berbagi sebuah node jujur, sehingga keduanya tidak pernah bisa menyetujui dua blok yang bertentangan.</p>
      <p>Dua kuorum berukuran <i>q</i> dari <i>n</i> berbagi setidaknya 2<i>q</i> − <i>n</i> anggota. Dengan <i>n</i> = ${M.QN} dan <i>q</i> = ${M.QQ}, hasilnya ${M.minOverlap(M.QN)} = <i>f</i> + 1. Paling banyak <i>f</i> = ${M.QF} di antaranya Bizantium, jadi setidaknya satu validator jujur menandatangani keduanya, dan validator jujur tidak pernah menandatangani dua blok yang bertentangan.</p>
      <div class="eq">${tex(String.raw`2(2f+1) - (3f+1) = f + 1`)}</div>
      <p>Dengan kuorum yang lebih kecil, irisannya bisa seluruhnya Bizantium, dan dua belahan jaringan dapat masing-masing memfinalisasi blok yang berbeda. Perpecahan itu adalah kegagalan <b>keamanan</b> (safety).</p>
      <p>Harganya adalah <b>kelangsungan hidup</b> (liveness): jika lebih dari <i>f</i> validator offline, tidak ada kuorum yang terbentuk dan rantai berhenti memfinalisasi sampai mereka kembali. Sistem BFT memilih berhenti daripada bercabang.</p>`,
    cam: { target: [ST.overlap - 1.5, 1, 1], az: -4, el: 52, dist: 56 }, lit: 'both', look: {}, scene: 'overlap',
    fig: "Dua kuorum, satu irisan",
  },
  {
    kicker: '5.3', title: "Putaran suara", sub: "propose, prepare, commit",
    body: `
      <p class="lede">Protokol BFT klasik seperti PBFT (Castro dan Liskov, 1999) dan Tendermint (2014) menyepakati setiap blok dalam putaran suara.</p>
      <p>Seorang <b>pemimpin</b> mengusulkan blok. Pada <b>prepare</b>, setiap validator memberi tahu semua yang lain bahwa ia melihat blok itu; dengan kuorum pesan yang cocok, ia tahu validator jujur melihat blok yang sama. Pada <b>commit</b>, masing-masing memberi tahu semua yang lain bahwa ia siap; dengan kuorum pesan itu ia melakukan commit. Blok itu lalu <b>final</b>: tidak ada fork yang bisa membatalkannya.</p>
      <p>Gambar ini menghitung pesan untuk ${M.RN} validator: ${M.PHASES.map(([p, k]) => `${k} to ${p}`).join(', ')}, total ${M.MSGS}. Fase semua-ke-semua tumbuh sebesar <i>n</i><sup>2</sup>: 100 validator akan membutuhkan ${n0(M.msgs(100))} pesan per blok.</p>
      <p>Jika pemimpin rusak atau diam, batas waktu memicu <b>pergantian tampilan</b> (view change) ke pemimpin berikutnya. Proof of work tidak punya putaran dan tidak punya saat final, hanya jumlah konfirmasi yang terus bertambah; finalitas BFT instan tetapi membatasi berapa banyak validator yang dapat memberi suara pada setiap blok.</p>`,
    cam: { target: [ST.rounds, 0.2, 0.4], az: 0, el: 62, dist: 60 }, lit: 'prepare', look: {}, scene: 'rounds',
    fig: "Pesan dalam satu putaran",
  },
  {
    kicker: '5.4', title: "Finalitas Ethereum", sub: "slot, epoch, dan checkpoint",
    body: `
      <p class="lede">Ethereum punya terlalu banyak validator untuk semuanya memberi suara pada setiap blok. Jadi waktu dibagi-bagi dan suara disebar.</p>
      <p>Waktu berjalan dalam <b>slot</b> berdurasi ${M.SLOT_S} detik; masing-masing punya satu pengusul yang dipilih acak. ${M.EPOCH_SLOTS} slot membentuk satu <b>epoch</b> selama ${M.EPOCH_S} detik (${M.EPOCH_MIN} menit), dan setiap validator aktif memberi suara sekali per epoch.</p>
      <p>Slot pertama setiap epoch adalah <b>checkpoint</b>. Ketika validator yang memegang dua pertiga stake memilihnya, ia <b>dijustifikasi</b>; ketika checkpoint berikutnya juga dijustifikasi, yang pertama <b>difinalisasi</b>. Itu memakan sekitar ${M.FINAL_EPOCHS} epoch, ${M.FINAL_MIN} menit.</p>
      <p>Di antara checkpoint yang difinalisasi, aturan pemilihan fork (LMD GHOST) memilih ujung rantai dari suara terbaru, sehingga blok terus datang setiap slot. Campuran ini, yang disebut Gasper, memiliki blok-blok yang stabil dari protokol rantai terpanjang dan finalitas dari BFT.</p>`,
    cam: { target: [ST.epochs + 1, 0.4, 0.4], az: 0, el: 54, dist: 70 }, lit: 'checkpoints', look: {}, scene: 'epochs',
    fig: "Epoch berisi 32 slot, checkpoint difinalisasi",
  },
  {
    kicker: '5.5', title: "Slashing", sub: "stake yang bisa diambil",
    body: `
      <p class="lede">Node Bizantium dalam proof of work membuang listrik. Dalam proof of stake, validator yang menandatangani dua pesan yang bertentangan akan <b>di-slash</b>: sebagian setorannya dimusnahkan dan ia dipaksa keluar.</p>
      <p>Dua pelanggaran dapat di-slash: mengusulkan dua blok berbeda untuk satu slot, dan memberikan atestasi yang bertentangan dengan suara sebelumnya (suara ganda, atau suara yang mengurung suara lain). Keduanya dibuktikan oleh tanda tangan validator itu sendiri, sehingga siapa pun dapat mengajukan buktinya.</p>
      <p>Pada gambar, checkpoint A dan B yang bertentangan masing-masing punya ${M.SQ} dari ${M.SN} suara. Keduanya beririsan pada ${M.SBOTH.length} validator, sepertiga, dan setiap dari mereka menandatangani keduanya. Ini adalah <b>keamanan yang dapat dipertanggungjawabkan</b>: dua checkpoint final yang bertentangan membutuhkan setidaknya sepertiga stake untuk melanggar aturan secara terbukti.</p>
      <p>Validator yang di-slash menunggu ${n0(M.SLASH_EPOCHS)} epoch (sekitar ${M.SLASH_DAYS.toFixed(0)} hari) untuk keluar, dan penaltinya bertambah menurut berapa banyak yang lain di-slash pada periode itu: ${M.MULT} × bagian mereka dari seluruh stake. Jika sepertiga di-slash bersamaan, mereka kehilangan hampir segalanya. Mengaktifkan validator membutuhkan ${M.MIN_DEPOSIT} ETH; sejak 2025 satu validator dapat memegang hingga ${n0(M.MAX_EFFECTIVE)}.</p>`,
    cam: { target: [ST.slash, 1, 0], az: -4, el: 40, dist: 58 }, lit: 'slashed', look: {}, scene: 'slash',
    fig: "Sepertiga stake menandatangani keduanya",
  },
  {
    kicker: '5.6', title: "The Merge", sub: "dari proof of work ke proof of stake",
    body: `
      <p class="lede">Ethereum diluncurkan pada 2015 dengan proof of work. Pada ${M.MERGE} ia beralih ke proof of stake tanpa berhenti: blok setelah peralihan melanjutkan rantai yang sama, dengan akun dan riwayat yang sama.</p>
      <p>Beacon chain berbasis proof of stake telah berjalan berdampingan sejak Desember 2020. Pada Merge, blok rantai lama berhenti ditambang dan mulai diusulkan oleh validator beacon chain, satu per slot ${M.SLOT_S} detik.</p>
      <p>Ethereum Foundation memperkirakan peralihan itu memangkas penggunaan energi jaringan sekitar ${M.ENERGY_CUT}%: validasi hanya membutuhkan komputer biasa, bukan gudang perangkat keras penambangan.</p>
      <p>Proof of stake punya masalahnya sendiri. Kunci lama yang tidak lagi di-stake tidak berbiaya untuk disalahgunakan, sehingga node yang offline berbulan-bulan sebaiknya mulai dari checkpoint terbaru yang dipercayanya (<b>subjektivitas lemah</b>). Dan stake cenderung terkumpul di layanan staking besar, yang menimbulkan pertanyaan tentang seberapa terdesentralisasi validasi sebenarnya.</p>`,
    cam: { target: [ST.merge + 4, 0.8, 0], az: -4, el: 30, dist: 84 }, lit: 'merge', look: {}, scene: 'merge',
    fig: "Blok yang ditambang, lalu slot yang divalidasi",
  },
];

export const PLATES = {
  validators: { text: "Validator: masing-masing telah mengunci setoran. Setiap koin di sini adalah 32 ETH.", facts: () => M.STAKES.map((s, i) => [`validator ${i + 1}`, `${s} ETH`]) },
  counts: { text: "Berapa kali setiap validator terpilih mengusulkan slot.", facts: s => { const c = M.countTo(M.selectAt(at(s, 'select')).n); return c.map((k, i) => [`validator ${i + 1}`, k]); } },
  fair: { text: "Bagian wajar: slot × stake ÷ total stake.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return M.STAKES.map((sk, i) => [`validator ${i + 1}`, (n * sk / M.TOTAL).toFixed(1)]); } },
  proposer: { text: "Pengusul slot ini: SHA-256 dari seed dan nomor slot, modulo total stake.", facts: s => { const n = M.selectAt(at(s, 'select')).n; return [['slot', n], ['validator', M.PICKS[n - 1] + 1]]; } },
  honest: { text: "Node jujur mengirim nilai yang sama ke semua orang dan mengikuti mayoritas dari yang mereka dengar.", facts: () => [['nodes', M.BFT_N], ["pembohong yang ditoleransi", M.BFT_F]] },
  traitor: { text: "Node Bizantium: di sini ia memberi tahu sebagian node A dan yang lain B.", facts: () => [['bound', "n ≥ 3f + 1"]] },
  messages: { text: "Setiap node mengirim nilainya ke tiga node lainnya.", facts: () => [['messages', M.BFT_N * (M.BFT_N - 1)]] },
  ring: { text: `${M.QN} validator, paling banyak ${M.QF} di antaranya Bizantium.`, facts: () => [['n', M.QN], ['f', M.QF], ['quorum', M.QQ]] },
  quorumA: { text: "Sebuah kuorum menandatangani blok A.", facts: () => [['size', M.QQ]] },
  quorumB: { text: "Sebuah kuorum menandatangani blok B yang bertentangan.", facts: () => [['size', M.QQ]] },
  both: { text: "Validator di kedua kuorum: setidaknya f + 1, jadi setidaknya satu jujur.", facts: () => [['overlap', M.QBOTH.length], ["Bizantium paling banyak", M.QF]] },
  lines: { text: "Satu validator per garis; waktu berjalan dari kiri ke kanan. Validator 1 memimpin putaran ini.", facts: () => [['validators', M.RN]] },
  propose: { text: "Pemimpin mengirim bloknya ke semua orang.", facts: () => [['messages', M.PHASES[0][1]]] },
  prepare: { text: "Semua orang memberi tahu semua orang blok mana yang dilihatnya.", facts: () => [['messages', M.PHASES[1][1]]] },
  commit: { text: "Semua orang memberi tahu semua orang bahwa ia siap commit. Kuorum dari pesan ini membuat blok final.", facts: () => [['messages', M.PHASES[2][1]], ["total putaran", M.MSGS]] },
  slots: { text: `Slot berdurasi ${M.SLOT_S} detik, ${M.EPOCH_SLOTS} per epoch.`, facts: s => { const k = Math.floor(M.epochsAt(at(s, 'epochs')).slot); return [['slot', k], ['epoch', Math.floor(k / M.EPOCH_SLOTS) + 1]]; } },
  checkpoints: { text: "Checkpoint: dijustifikasi dengan dua pertiga stake, difinalisasi ketika yang berikutnya dijustifikasi.", facts: s => { const k = M.epochsAt(at(s, 'epochs')).slot; return Array.from({ length: M.NEP }, (_, e) => [`epoch ${e + 1}`, M.status(e, k)]); } },
  stakers: { text: "Validator dengan stake yang sama.", facts: () => [['validators', M.SN], ['two-thirds', M.SQ]] },
  checkA: { text: "Checkpoint A, dengan dua pertiga suara.", facts: () => [['votes', M.SQ]] },
  checkB: { text: "Checkpoint B, bertentangan dengan A, juga dengan dua pertiga.", facts: () => [['votes', M.SQ]] },
  slashed: { text: "Validator yang menandatangani keduanya: terbukti tidak jujur, di-slash.", facts: () => [['slashed', `${M.SBOTH.length} of ${M.SN}`], ["penalti korelasi", pc(M.corr(M.SBOTH.length / M.SN), 0)]] },
  powchain: { text: "Blok yang ditambang dengan proof of work, seperti Ethereum berjalan sejak 2015.", facts: () => [['until', M.MERGE]] },
  poschain: { text: "Blok yang diusulkan validator, satu per slot.", facts: () => [['slot', `${M.SLOT_S} s`]] },
  merge: { text: `The Merge, ${M.MERGE}: rantai yang sama, kini disepakati lewat stake.`, facts: () => [["energi dihemat", `sekitar ${M.ENERGY_CUT}%`]] },
};
