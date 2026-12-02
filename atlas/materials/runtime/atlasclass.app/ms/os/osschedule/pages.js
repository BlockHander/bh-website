// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js (simulate() computes every schedule).
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => (Math.round(x * 10) / 10).toString();
const jobs = js => tbl(['job', 'arrives', 'needs'], js.map(j => [j.name, `${j.arrive} ms`, `${j.len} ms`]));
const per = (js, r) => tbl(['job', "mula berjalan", 'finishes', 'response', 'turnaround'], js.map(j => [j.name, r.first[j.name], r.done[j.name], r.first[j.name] - j.arrive, r.done[j.name] - j.arrive]));
const pct = x => `${(x * 100).toFixed(1)}%`;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Penjadualan CPU", sub: "siapa berjalan seterusnya, dan cara menilai pilihan itu",
    body: `
      <p class="lede">Banyak proses sedia; satu teras bebas. <b>Penjadual</b> memilih yang mana berjalan. Setiap pilihan memihak kepada seseorang, jadi tentukan dahulu apa maksud “baik”.</p>
      <p>Dua ukuran, bagi kerja (ledakan kerja sesebuah proses) yang tiba, menunggu, berjalan dan selesai:</p>
      <ul>
        <li><b>Masa pusing balik</b> = masa ia selesai − masa ia tiba. Baik untuk kerja kelompok: berapa lama sehingga hasilnya?</li>
        <li><b>Masa respons</b> = masa ia mula berjalan − masa ia tiba. Baik untuk kerja interaktif: berapa lama sehingga sesuatu berlaku?</li>
      </ul>
      <p>Mulakan dengan dasar paling mudah, <b>masuk dahulu, keluar dahulu</b> (FIFO, juga dipanggil datang dahulu, dilayan dahulu). Dalam rajah tiga kerja tiba pada masa 0, mengikut susunan A, B, C (masa dalam ms, andaian):</p>
      ${jobs(M.CONVOY)}
      ${per(M.CONVOY, M.FIFO)}
      <p>Purata pusing balik: (${M.CONVOY.map(j => M.FIFO.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.FIFO_T)} ms. B dan C hanya memerlukan ${M.CONVOY[1].len} ms setiap satu tetapi menunggu ${M.CONVOY[0].len} ms di belakang A. Itulah <b>kesan konvoi</b>: kerja pendek tersangkut di belakang yang panjang, seperti kereta di belakang lori di jalan satu lorong.</p>
    `,
    cam: { target: [ST.metrics, 2.6, 0], az: -3, el: 8, dist: 44 }, lit: 'p_fifo0', look: {}, scene: 'sc_metrics',
    fig: "FIFO dan konvoi",
  },
  {
    kicker: "3.1 · SJF", title: "Kerja terpendek dahulu", sub: "kerja yang sama, susunan yang lebih baik",
    body: `
      <p class="lede">Jika penjadual tahu berapa lama setiap kerja memerlukan, ia boleh menjalankan yang pendek dahulu.</p>
      <p><b>Kerja terpendek dahulu</b> (SJF) menjalankan, daripada kerja yang telah tiba, yang memerlukan masa paling sedikit. Pada tiga kerja yang sama ia menjalankan B, C, kemudian A:</p>
      ${per(M.CONVOY, M.SJF)}
      <p>Purata pusing balik: (${M.CONVOY.map(j => M.SJF.done[j.name]).join(' + ')}) ÷ 3 = ${f1(M.SJF_T)} ms, berbanding ${f1(M.FIFO_T)} ms bagi FIFO. A selesai pada masa yang sama dalam kedua-dua cara; B dan C tidak lagi menunggunya.</p>
      <p>Apabila semua kerja tiba bersama, SJF memberikan purata pusing balik terendah yang mungkin: memindahkan kerja pendek ke hadapan kerja panjang sentiasa membantu kerja pendek lebih daripada ia merugikan kerja panjang.</p>
      <p>Dua kekangan. Penjadual sebenar tidak tahu berapa lama kerja akan berjalan (ia hanya boleh meneka daripada masa lalu). Dan kerja tidak semuanya tiba serentak, yang ditunjukkan oleh halaman seterusnya.</p>
    `,
    cam: { target: [ST.sjf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_sjf1', look: {}, scene: 'sc_sjf',
    fig: "FIFO berbanding SJF",
  },
  {
    kicker: "3.2 · STCF", title: "Pendahuluan (preemption)", sub: "masa-ke-selesai terpendek dahulu",
    body: `
      <p class="lede">Kini A tiba pada 0, dan B serta C tiba pada ${M.LATE[1].arrive} ms, sejurus selepas A bermula.</p>
      ${jobs(M.LATE)}
      <p>SJF tidak <b>mendahului</b>: sebaik sahaja A berjalan ia berjalan sehingga tamat, jadi B dan C menunggu juga.</p>
      ${per(M.LATE, M.SJF_LATE)}
      <p>Purata pusing balik ${f1(M.SJF_LATE_T)} ms: konvoi kembali.</p>
      <p><b>Masa-ke-selesai terpendek dahulu</b> (STCF, juga masa baki terpendek dahulu) membuat keputusan semula setiap kali kerja tiba. Pada ${M.LATE[1].arrive} ms A masih memerlukan ${M.LATE[0].len - M.LATE[1].arrive} ms; B dan C memerlukan ${M.LATE[1].len}. Jadi ia menghentikan A, menjalankan B dan C, kemudian menghabiskan A:</p>
      ${per(M.LATE, M.STCF)}
      <p>Purata pusing balik ${f1(M.STCF_T)} ms. Pendahuluan ialah apa yang dimungkinkan oleh gangguan pemasa bab 1: penjadual boleh mengambil semula CPU di tengah-tengah kerja.</p>
    `,
    cam: { target: [ST.stcf, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_stcf', look: {}, scene: 'sc_stcf',
    fig: "SJF berbanding STCF",
  },
  {
    kicker: "3.3 · Round robin", title: "Round robin", sub: "masa respons, dan harganya",
    body: `
      <p class="lede">STCF sangat baik untuk pusing balik dan lemah untuk respons: kerja yang tiba di belakang yang pendek menunggu sehingga semuanya selesai. Pada papan kekunci, itu terasa rosak.</p>
      <p><b>Round robin</b> (RR) menjalankan setiap kerja yang sedia selama satu <b>hirisan masa</b> (juga dipanggil kuantum), kemudian beralih ke yang seterusnya, berpusing melaluinya. Dalam rajah tiga kerja sama ${M.EQUAL[0].len} ms tiba pada 0:</p>
      ${tbl(['', "purata respons", "purata pusing balik"], [['SJF', `${f1(M.SJF_EQ_R)} ms`, `${f1(M.SJF_EQ_T)} ms`], [`RR, hirisan ${M.RR_Q} ms`, `${f1(M.RR_R)} ms`, `${f1(M.RR_T)} ms`]])}
      <p>Round robin membuat setiap kerja bermula hampir serta-merta (respons ${f1(M.RR_R)} ms berbanding ${f1(M.SJF_EQ_R)}). Tetapi dengan berkongsi CPU secara sama rata ia meregangkan setiap kerja hingga hampir ke penghujung, jadi pusing balik lebih teruk (${f1(M.RR_T)} ms berbanding ${f1(M.SJF_EQ_T)}).</p>
      <p>Pertukaran itu umum: dasar yang adil dalam tempoh pendek buruk untuk pusing balik, dan yang baik untuk pusing balik tidak adil.</p>
      <p>Panjang hirisan juga penting. Hirisan lebih pendek bermakna respons lebih baik tetapi lebih banyak pertukaran konteks, masing-masing murni overhed (bab 2). Hirisan sebenar ialah beberapa milisaat hingga puluhan milisaat, cukup panjang supaya pertukaran memakan pecahan kecil masa.</p>
    `,
    cam: { target: [ST.rr, 3.2, 0], az: -3, el: 8, dist: 46 }, lit: 'p_rr', look: {}, scene: 'sc_rr',
    fig: "SJF berbanding round robin",
  },
  {
    kicker: "3.4 · MLFQ", title: "Belajar daripada masa lalu", sub: "baris gilir maklum balas berbilang aras",
    body: `
      <p class="lede">Penjadual mahukan pusing balik SJF dan respons round robin, tanpa mengetahui berapa lama apa-apa berjalan. Ia boleh memerhati bagaimana kerja berkelakuan dan menyesuaikan diri.</p>
      <p><b>Baris gilir maklum balas berbilang aras</b> (MLFQ), mula-mula diperihalkan oleh Corbató dan rakan sekerja pada 1962 untuk sistem perkongsian masa CTSS, menyimpan beberapa baris gilir, masing-masing satu aras keutamaan. Peraturannya:</p>
      <ol>${M.RULES.map(r => `<li>${r}</li>`).join('')}</ol>
      <p>Dalam rajah (hirisan andaian: ${M.LEVELS.map(l => l.q + ' ms').join(', ')} dari aras teratas ke bawah) kerja panjang yang terikat CPU menggunakan seluruh peruntukannya pada setiap aras dan tenggelam ke bawah, di mana hirisan paling panjang. Kerja interaktif berjalan sebentar dan kemudian menunggu input, jadi ia tidak pernah menghabiskan peruntukannya dan kekal di atas: ia berjalan segera apabila sedia.</p>
      <p>Peraturan 4 mengira jumlah masa yang digunakan pada satu aras, bukan sama ada kerja melepaskan CPU lebih awal. Jika tidak, program boleh memperdaya penjadual dengan mengalah sejurus sebelum hirisannya tamat. Peraturan 5, <b>peningkatan</b> (di sini setiap ${M.BOOST} ms), menghalang kerja panjang daripada <b>kebuluran</b> di bawah aliran kerja interaktif, dan membolehkan kerja yang tingkah lakunya berubah naik semula.</p>
      <p>Windows dan macOS menjadualkan dengan reka bentuk baris gilir keutamaan daripada keluarga ini.</p>
    `,
    cam: { target: [ST.mlfq, 2.4, 0], az: -6, el: 16, dist: 38 }, lit: 'p_longjob', look: {}, scene: 'sc_mlfq',
    fig: "Baris gilir maklum balas berbilang aras",
  },
  {
    kicker: "3.5 · Bahagian saksama", title: "Bahagian berkadar", sub: "tiket loteri dan pemberat Linux",
    body: `
      <p class="lede">Matlamat berbeza: bukan pusing balik atau respons yang pantas, tetapi memberikan setiap kerja <b>bahagian</b> CPU yang ditetapkan.</p>
      <p><b>Penjadualan loteri</b> (Waldspurger dan Weihl, 1994) memberikan setiap kerja tiket. Pada setiap hirisan masa penjadual mengundi satu tiket rawak, dan pemegangnya berjalan. Dalam rajah A mempunyai ${M.TICKETS.A} tiket dan B ${M.TICKETS.B}, jadi A sepatutnya mendapat ${M.TICKETS.A} ÷ ${M.TOTAL} = ${M.TICKETS.A}% hirisan.</p>
      <p>Dalam ${M.DRAWS} undian rajah A menang ${M.winsA(M.DRAWS)} (${Math.round(M.winsA(M.DRAWS) / M.DRAWS * 100)}%), bukan tepat ${M.TICKETS.A}%: kerawakan hanya adil dalam jangka panjang. Namun ia mudah: tiada sejarah untuk disimpan, dan kerja baharu hanya mendapat tiket.</p>
      <p>Linux membuang kerawakan itu. Penjadualnya untuk proses biasa (Completely Fair Scheduler dari 2007, digantikan oleh EEVDF dalam Linux 6.6 pada 2023) menjejaki berapa banyak masa CPU yang diperoleh setiap proses, diskalakan oleh <b>pemberat</b>, dan menjalankan yang paling ketinggalan. Pemberat datang daripada nilai <b>nice</b> proses, dari −20 (paling banyak CPU) hingga 19 (paling sedikit):</p>
      ${tbl(['nice', '−10', '−5', '0', '1', '5', '10'], [['weight', ...['-10', '-5', 0, 1, 5, 10].map(k => M.WEIGHT[k].toLocaleString('en-US'))]])}
      <p>Setiap langkah nice mengubah pemberat sebanyak kira-kira 1.25×. Bahagian ialah pemberat proses ke atas jumlah: dua proses sibuk pada nice 0 dan nice 5 mendapat ${M.WEIGHT[0]} ÷ (${M.WEIGHT[0]} + ${M.WEIGHT[5]}) = ${pct(M.cpuShare(0, 5))} dan ${pct(1 - M.cpuShare(0, 5))} satu teras, hampir dengan 75 kepada 25 loteri, tanpa nasib terlibat.</p>
    `,
    cam: { target: [ST.share + 0.4, 2.0, 0], az: -3, el: 10, dist: 46 }, lit: 'p_tickets', look: {}, scene: 'sc_share',
    fig: "Loteri",
  },
];

const at = (s, k) => M.T(s, k);
const now = (s, k, end) => M.sweep(at(s, k), M.RUN[k], end).now.toFixed(0);
export const PLATES = {
  p_fifo0: { text: "FIFO menjalankan kerja mengikut susunan ketibaan. Kerja panjang dahulu membuat yang pendek menunggu.", facts: s => [['time', `${now(s, 'k_metrics', 120)} ms`], ["purata pusing balik", `${f1(M.FIFO_T)} ms`]] },
  p_metric0: { text: "Pusing balik: selesai − tiba. Respons: larian pertama − tiba.", facts: () => M.CONVOY.map(j => [j.name, `${M.FIFO.done[j.name] - j.arrive} ms`]) },
  p_fifo1: { text: "FIFO pada konvoi: B dan C menunggu di belakang A.", facts: () => [["purata pusing balik", `${f1(M.FIFO_T)} ms`]] },
  p_sjf1: { text: "SJF menjalankan kerja terpendek yang telah tiba dahulu: B, C, kemudian A.", facts: () => [["purata pusing balik", `${f1(M.SJF_T)} ms`]] },
  p_sjf2: { text: "SJF tidak pernah mendahului: A, yang sudah berjalan, selesai dahulu walaupun B dan C lebih pendek.", facts: () => [["purata pusing balik", `${f1(M.SJF_LATE_T)} ms`]] },
  p_stcf: { text: "STCF membuat keputusan semula pada setiap ketibaan dan mendahului A untuk kerja yang lebih pendek.", facts: () => [["purata pusing balik", `${f1(M.STCF_T)} ms`], ["A didahului pada", `${M.LATE[1].arrive} ms`]] },
  p_arrive: { text: "B dan C tiba semasa A berjalan.", facts: () => [['arrival', `${M.LATE[1].arrive} ms`]] },
  p_sjf3: { text: "SJF pada kerja sama: setiap satu berjalan hingga selesai bergilir-gilir.", facts: () => [["purata respons", `${f1(M.SJF_EQ_R)} ms`], ["purata pusing balik", `${f1(M.SJF_EQ_T)} ms`]] },
  p_rr: { text: `Round robin dengan hirisan ${M.RR_Q} ms: setiap kerja bermula serta-merta, setiap kerja selesai lewat.`, facts: () => [["purata respons", `${f1(M.RR_R)} ms`], ["purata pusing balik", `${f1(M.RR_T)} ms`]] },
  p_queues: { text: "Aras keutamaan: aras lebih tinggi berjalan dahulu; aras lebih rendah mendapat hirisan lebih panjang.", facts: () => M.LEVELS.map((l, i) => [`Q${M.LEVELS.length - 1 - i}`, `${l.q} ms`]) },
  p_longjob: { text: "Kerja terikat CPU menggunakan seluruh peruntukannya pada setiap aras dan turun.", facts: s => [['level', `Q${M.LEVELS.length - 1 - M.mlfqAt(at(s, 'k_mlfq')).long}`]] },
  p_interactive: { text: "Kerja interaktif melepaskan CPU untuk menunggu input sebelum peruntukannya habis, jadi ia kekal di atas.", facts: () => [['level', `Q${M.LEVELS.length - 1}`]] },
  p_boost: { text: "Peningkatan keutamaan: setiap kerja kembali ke atas, jadi tiada yang kebuluran.", facts: () => [['period', `${M.BOOST} ms`]] },
  p_tickets: { text: "Tiket: setiap hirisan pergi kepada pemegang tiket yang diundi secara rawak.", facts: () => [['A', M.TICKETS.A], ['B', M.TICKETS.B]] },
  p_tally: { text: "Undian setakat ini. Bahagian menghampiri 75% hanya dalam jangka panjang.", facts: s => { const p = M.shareAt(at(s, 'k_share')); return [['draws', p.n], ["kemenangan A", p.a]]; } },
};
