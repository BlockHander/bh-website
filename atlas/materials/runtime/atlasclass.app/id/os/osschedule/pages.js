// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "pertama berjalan", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Penjadwalan CPU", sub: "siapa yang berjalan berikutnya, dan cara menilai pilihannya",
    body: `
      <p class="lede">Banyak proses siap; satu inti kosong. <b>Penjadwal</b> memilih mana yang berjalan. Setiap pilihan menguntungkan seseorang, jadi tentukan dulu apa arti “baik”.</p>
      <p>Dua ukuran, untuk sebuah pekerjaan (satu ledakan kerja suatu proses) yang tiba, menunggu, berjalan, dan selesai:</p>
      <ul>
        <li><b>Waktu turnaround</b> = waktu selesai − waktu tiba. Cocok untuk pekerjaan batch: berapa lama sampai hasilnya ada?</li>
        <li><b>Waktu respons</b> = waktu pertama berjalan − waktu tiba. Cocok untuk pekerjaan interaktif: berapa lama sampai sesuatu terjadi?</li>
      </ul>
      <p>Mulai dari kebijakan paling sederhana, <b>first in, first out</b> (FIFO, disebut juga first-come, first-served). Pada gambar tiga pekerjaan tiba pada waktu 0, berurutan A, B, C (waktu dalam ms, hipotetis):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Rata-rata turnaround: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B dan C hanya butuh ${M.CONVOY[1].len} ms masing-masing tetapi menunggu ${M.CONVOY[0].len} ms di belakang A. Itulah <b>efek konvoi</b>: pekerjaan pendek tertahan di belakang pekerjaan panjang, seperti mobil di belakang truk pada jalan satu lajur.</p>`,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO dan konvoi",
  },
  {
    kicker: "3.1 · SJF", title: "Shortest job first", sub: "pekerjaan yang sama, urutan yang lebih baik",
    body: `
      <p class="lede">Jika penjadwal tahu berapa lama tiap pekerjaan membutuhkan waktu, ia bisa menjalankan yang pendek lebih dulu.</p>
      <p><b>Shortest job first</b> (SJF) menjalankan, dari pekerjaan yang sudah tiba, yang membutuhkan waktu paling sedikit. Pada tiga pekerjaan yang sama, ia menjalankan B, C, lalu A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Rata-rata turnaround: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, dibanding ${f1(M.FIFO_T)} ms pada FIFO. A selesai pada waktu yang sama di kedua kasus; B dan C tidak lagi menunggunya.</p>
      <p>Saat semua pekerjaan tiba bersamaan, SJF memberi rata-rata turnaround serendah mungkin: memajukan pekerjaan pendek di depan yang panjang selalu menguntungkan yang pendek lebih banyak daripada merugikan yang panjang.</p>
      <p>Dua kendala. Penjadwal sungguhan tidak tahu berapa lama sebuah pekerjaan akan berjalan (ia hanya bisa menebak dari masa lalu). Dan pekerjaan tidak semuanya tiba sekaligus, yang ditunjukkan halaman berikutnya.</p>`,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO melawan SJF",
  },
  {
    kicker: "3.2 · STCF", title: "Preemption", sub: "shortest time-to-completion first",
    body: `
      <p class="lede">Sekarang A tiba pada 0, dan B serta C tiba pada ${M.LATE[1].arrive} ms, tepat setelah A mulai.</p>
      ${jobs(M.LATE)}
      <p>SJF tidak melakukan <b>preempt</b>: begitu A berjalan, ia berjalan sampai selesai, sehingga B dan C tetap menunggu.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Rata-rata turnaround ${f1(M.SJF_LATE_T)} ms: konvoi kembali.</p>
      <p><b>Shortest time-to-completion first</b> (STCF, disebut juga shortest remaining time first) memutuskan ulang setiap kali sebuah pekerjaan tiba. Pada ${M.LATE[1].arrive} ms A masih butuh ${M.LATE[0].len - M.LATE[1].arrive} ms; B dan C butuh ${M.LATE[1].len}. Jadi ia menghentikan A, menjalankan B dan C, lalu menyelesaikan A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Rata-rata turnaround ${f1(M.STCF_T)} ms. Preemption dimungkinkan oleh interupsi timer di bab 1: penjadwal dapat mengambil kembali CPU di tengah sebuah pekerjaan.</p>`,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF melawan STCF",
  },
  {
    kicker: "3.3 · Round robin", title: "Round robin", sub: "waktu respons, dan harganya",
    body: `
      <p class="lede">STCF sangat baik untuk turnaround dan buruk untuk respons: pekerjaan yang tiba di belakang yang pendek menunggu sampai semuanya selesai. Di depan keyboard, itu terasa rusak.</p>
      <p><b>Round robin</b> (RR) menjalankan tiap pekerjaan siap selama satu <b>jatah waktu</b> (disebut juga kuantum), lalu pindah ke berikutnya, berputar di antara mereka. Pada gambar tiga pekerjaan sama berdurasi ${M.EQUAL[0].len} ms tiba pada 0:</p>
      ${tbl(['', "rata-rata respons", "rata-rata turnaround"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, jatah ${M.RR_Q} ms`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>Round robin membuat setiap pekerjaan mulai hampir seketika (respons ${f1(M.RR_R)} ms dibanding ${f1(M.SJF_EQ_R)}). Tetapi dengan membagi CPU secara merata, ia memperpanjang setiap pekerjaan hingga hampir akhir, sehingga turnaround lebih buruk (${f1(M.RR_T)} ms dibanding ${f1(M.SJF_EQ_T)}).</p>
      <p>Pertukaran itu bersifat umum: kebijakan yang adil dalam periode pendek buruk untuk turnaround, dan yang bagus untuk turnaround tidak adil.</p>
      <p>Panjang jatah juga penting. Jatah lebih pendek berarti respons lebih baik tetapi lebih banyak context switch, yang masing-masing murni overhead (bab 2). Jatah sungguhan beberapa milidetik sampai puluhan milidetik, cukup panjang sehingga biaya switch hanya sebagian kecil dari waktu.</p>`,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF melawan round robin",
  },
  {
    kicker: "3.4 · MLFQ", title: "Belajar dari masa lalu", sub: "antrean umpan balik multi-level",
    body: `
      <p class="lede">Penjadwal menginginkan turnaround SJF dan respons round robin, tanpa tahu berapa lama apa pun berjalan. Ia dapat mengamati perilaku pekerjaan lalu menyesuaikan diri.</p>
      <p><b>Antrean umpan balik multi-level</b> (MLFQ), pertama kali dijelaskan oleh Corbató dan rekan-rekannya pada 1962 untuk sistem time-sharing CTSS, memiliki beberapa antrean, masing-masing satu tingkat prioritas. Aturannya:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Pada gambar (jatah hipotetis: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} dari tingkat teratas ke bawah) pekerjaan panjang yang terikat CPU memakai seluruh jatahnya pada tiap tingkat dan tenggelam ke dasar, tempat jatah terpanjang. Pekerjaan interaktif berjalan sebentar lalu menunggu masukan, sehingga tidak pernah menghabiskan jatahnya dan tetap di atas: ia segera berjalan setiap kali siap.</p>
      <p>Aturan 4 menghitung total waktu yang dipakai pada suatu tingkat, bukan apakah pekerjaan melepas CPU lebih awal. Kalau tidak, program bisa mengakali penjadwal dengan mengalah tepat sebelum jatahnya habis. Aturan 5, yaitu <b>boost</b> (di sini setiap ${M.BOOST} ms), mencegah pekerjaan panjang <b>kelaparan (starvation)</b> di bawah aliran pekerjaan interaktif, dan membiarkan pekerjaan yang perilakunya berubah naik kembali.</p>
      <p>Windows dan macOS menjadwalkan dengan desain antrean prioritas dari keluarga ini.</p>`,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "Antrean umpan balik multi-level",
  },
  {
    kicker: "3.5 · Pembagian adil", title: "Pembagian proporsional", sub: "tiket undian dan bobot Linux",
    body: `
      <p class="lede">Tujuan yang berbeda: bukan turnaround atau respons yang cepat, tetapi memberi tiap pekerjaan <b>bagian</b> CPU yang ditetapkan.</p>
      <p><b>Penjadwalan lotre</b> (Waldspurger dan Weihl, 1994) memberi tiap pekerjaan tiket. Pada setiap jatah waktu, penjadwal mengundi satu tiket acak, dan pemegangnya berjalan. Pada gambar A punya ${M.TICKETS.A} tiket dan B ${M.TICKETS.B}, jadi A seharusnya mendapat ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% dari jatah.</p>
      <p>Dari ${M.DRAWS} undian pada gambar, A menang ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), tidak persis ${M.TICKETS.A}%: keacakan hanya adil dalam jangka panjang. Namun ia sederhana: tak ada riwayat yang perlu disimpan, dan pekerjaan baru tinggal diberi tiket.</p>
      <p>Linux menghilangkan keacakan itu. Penjadwalnya untuk proses biasa (Completely Fair Scheduler sejak 2007, digantikan EEVDF di Linux 6.6 pada 2023) melacak berapa banyak waktu CPU yang sudah didapat tiap proses, diskalakan dengan sebuah <b>bobot</b>, dan menjalankan yang paling tertinggal. Bobot berasal dari nilai <b>nice</b> proses, dari −20 (CPU terbanyak) sampai 19 (paling sedikit):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Setiap langkah nice mengubah bobot sekitar 1.25×. Bagian sebuah proses adalah bobotnya dibagi total: dua proses sibuk pada nice 0 dan nice 5 mendapat ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} dan ${pct(1 - M.cpuShare(0, 5))} dari satu inti, dekat dengan 75 banding 25 pada lotre, tanpa keberuntungan.</p>`,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "Sebuah lotre",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO menjalankan pekerjaan sesuai urutan tiba. Pekerjaan panjang di depan membuat yang pendek menunggu.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["rata-rata turnaround", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "Turnaround: selesai − tiba. Respons: pertama berjalan − tiba.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "FIFO pada konvoi: B dan C menunggu di belakang A.", facts: () => [["rata-rata turnaround", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF menjalankan pekerjaan tiba terpendek lebih dulu: B, C, lalu A.", facts: () => [["rata-rata turnaround", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF tidak pernah melakukan preempt: A, yang sudah berjalan, selesai lebih dulu meskipun B dan C lebih pendek.", facts: () => [["rata-rata turnaround", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF memutuskan ulang pada setiap kedatangan dan mem-preempt A untuk pekerjaan yang lebih pendek.", facts: () => [["rata-rata turnaround", `${f1(M.STCF_T)} ms`], ["A di-preempt pada", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B dan C tiba saat A berjalan.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF pada pekerjaan yang sama: masing-masing berjalan sampai selesai bergiliran.", facts: () => [["rata-rata respons", `${f1(M.SJF_EQ_R)} ms`], ["rata-rata turnaround", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin dengan jatah ${M.RR_Q} ms: setiap pekerjaan mulai seketika, setiap pekerjaan selesai terlambat.`, facts: () => [["rata-rata respons", `${f1(M.RR_R)} ms`], ["rata-rata turnaround", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "Tingkat prioritas: tingkat lebih tinggi berjalan lebih dulu; tingkat lebih rendah mendapat jatah lebih panjang.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "Pekerjaan terikat CPU memakai seluruh jatahnya pada tiap tingkat dan turun.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "Pekerjaan interaktif melepas CPU untuk menunggu masukan sebelum jatahnya habis, sehingga tetap di atas.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "Priority boost: setiap pekerjaan kembali ke atas, sehingga tak ada yang kelaparan.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "Tiket: setiap jatah menjadi milik pemegang tiket yang diundi secara acak.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "Undian sejauh ini. Bagiannya mendekati 75% hanya dalam jangka panjang.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["kemenangan A", p.a]]; } },
};
