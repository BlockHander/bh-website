// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Proses", sub: "sebuah program yang sedang berjalan",
    body: `
      <p class="lede">Program adalah berkas berisi instruksi yang tersimpan di disk. <b>Proses</b> adalah program itu saat berjalan: dimuat ke memori, dengan satu set status CPU dan dicatat oleh kernel.</p>
      <p>Jalankan program yang sama dua kali dan kamu mendapat dua proses dari satu program, masing-masing dengan memori sendiri dan posisinya sendiri dalam kode.</p>
      <p>Sebuah proses terdiri dari:</p>
      <ul>
        <li><b>ruang alamat</b>-nya, memori yang dapat dilihatnya. Pada gambar (ruang mainan ${M.SPACE_KB} KB) <b>kode</b> berada di bawah, lalu <b>data</b> (variabel global), lalu <b>heap</b>, yang tumbuh ke atas saat program memanggil <code>malloc</code>. <b>Stack</b> mulai dari atas dan tumbuh ke bawah, satu frame per pemanggilan fungsi. Ruang di antaranya kosong;</li>
        <li><b>register</b>-nya, terutama <b>program counter</b> (PC: instruksi berikutnya) dan <b>stack pointer</b> (SP: puncak stack);</li>
        <li><b>berkas terbuka</b>-nya, diberi nomor dengan bilangan bulat kecil. Setiap proses dimulai dengan 0 (standard input), 1 (standard output), dan 2 (standard error).</li>
      </ul>
      <p>Heap dan stack tumbuh saling mendekat. Pada gambar masing-masing tumbuh ${M.HEAP_GROW} KB lalu kembali; saat diam, celah kosongnya ${M.FREE_KB(s0).toFixed(0)} KB. Ruang alamat 64 bit sungguhan begitu besar sehingga keduanya nyaris tidak pernah bertemu; kehabisan memori fisik terjadi lebih dulu.</p>`,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "Sebuah ruang alamat",
  },
  {
    kicker: "2.1 · Status", title: "Berjalan, siap, terblokir", sub: "di mana sebuah proses bisa berada",
    body: `
      <p class="lede">Pada satu inti CPU hanya satu proses yang berjalan pada satu waktu. Yang lain menunggu, dan penting untuk diketahui menunggu apa.</p>
      <ul>
        <li><b>Berjalan (running):</b> di CPU, mengeksekusi instruksi.</li>
        <li><b>Siap (ready):</b> bisa berjalan sekarang juga, tetapi proses lain memegang CPU.</li>
        <li><b>Terblokir (blocked)</b> (atau menunggu): tidak bisa berjalan sampai sesuatu terjadi, biasanya permintaan I/O selesai.</li>
      </ul>
      <p>Gambar mengikuti satu proses melalui perpindahannya:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Hanya penjadwal yang memindahkan proses dari siap ke berjalan. Terblokir bukan waktu yang terbuang bagi mesin: selagi proses ini menunggu disk, yang memakan milidetik, penjadwal menjalankan proses yang siap. Proses tidak pernah langsung dari terblokir ke berjalan; saat I/O-nya selesai, ia bergabung kembali dengan proses yang siap dan menunggu gilirannya.</p>
      <p>Dua status lagi mengapit kehidupan proses: sedang dibuat, dan sudah selesai tetapi belum dibersihkan (<b>zombie</b>, halaman 2.4).</p>`,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "Status-status sebuah proses",
  },
  {
    kicker: "2.2 · Context switch", title: "PCB dan context switch", sub: "bagaimana proses dijeda dan dilanjutkan",
    body: `
      <p class="lede">Agar sebuah proses bisa berhenti di tengah apa pun dan kemudian melanjutkan seolah tak terjadi apa-apa, kernel harus menyimpan dengan tepat posisinya.</p>
      <p>Kernel menyimpan sebuah <b>process control block</b> (PCB) untuk setiap proses. Di Linux namanya <code>task_struct</code>. Isinya:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p><b>Context switch</b> dari proses A ke proses B terjadi di dalam kernel, setelah interupsi timer atau panggilan sistem yang memblokir:</p>
      <ol>
        <li>simpan register A (termasuk PC dan SP) ke PCB milik A;</li>
        <li>tandai A siap (atau terblokir);</li>
        <li>muat register B yang tersimpan dari PCB B ke CPU, dan beralih ke tabel halaman B;</li>
        <li>kembali dari kernel: CPU melanjutkan pada PC B yang tersimpan.</li>
      </ol>
      <p>Pada gambar (nilai register hipotetis), ${M.REGS.join(', ')} milik A masuk ke PCB-nya, dan milik B keluar dari PCB-nya sendiri. B melanjutkan pada <code>pc = ${M.PCB_B.regs[0]}</code>, instruksi tempat ia dihentikan.</p>
      <p>Satu switch memakan mikrodetik, tetapi itu murni overhead: tidak ada program yang maju selama itu, dan sesudahnya B mendapati cache CPU penuh dengan data A. Itu salah satu alasan jatah waktu berukuran milidetik, bukan mikrodetik.</p>`,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "Sebuah context switch",
  },
  {
    kicker: "2.3 · fork()", title: "Membuat sebuah proses", sub: "fork() dipanggil sekali dan kembali dua kali",
    body: `
      <p class="lede">Pada sistem mirip Unix (Linux, macOS), setiap proses baru dibuat dengan menyalin proses yang sudah ada.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> membuat sebuah <b>anak</b> yang merupakan salinan dari <b>induk</b>: kode yang sama, salinan memorinya (variabel, heap, stack), berkas terbuka yang sama, dan posisi yang sama dalam program. Lalu keduanya melanjutkan dari kembalinya <code>fork()</code>. Satu-satunya perbedaan adalah nilai yang dikembalikannya:</p>
      <ul>
        <li>pada induk, ID proses anak (di sini ${M.CHILD});</li>
        <li>pada anak, 0;</li>
        <li>jika anak tidak bisa dibuat, −1 pada induk.</li>
      </ul>
      <p>Jadi <code>if</code> mengarahkan tiap proses ke jalannya sendiri. Anak menambah 1 pada <b>salinannya</b> dari <code>x</code> dan mencetak ${M.X0 + 1}; <code>x</code> milik induk tetap ${M.X0}. Setelah fork, keduanya tidak berbagi memori.</p>
      <p>Baris mana yang tercetak lebih dulu ditentukan penjadwal: urutan mana pun adalah keluaran yang benar.</p>
      <p>Setiap fork menggandakan proses yang menjalankan kode sesudahnya. Tiga panggilan <code>fork()</code> berturut-turut, yang masing-masing dilakukan oleh setiap proses yang ada saat itu, menyisakan ${M.forks(3)} proses. (Penyalinannya tidak semahal kedengarannya: kernel berbagi memori dan baru menyalin sebuah halaman saat salah satu pihak menulis padanya, yang disebut <b>copy-on-write</b>.)</p>`,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() dan wait()", title: "Menjalankan program baru", sub: "bagaimana shell menjalankan perintah",
    body: `
      <p class="lede"><code>fork()</code> membuat salinan dari program yang sama. Untuk menjalankan program yang <b>berbeda</b>, salinan itu menggantikan dirinya sendiri.</p>
      <p><code>exec()</code> (di Linux panggilan sistem <code>execve</code>, di balik fungsi pustaka seperti <code>execvp</code>) memuat program baru ke dalam proses pemanggil: kode baru, data baru, heap dan stack yang segar. ID proses tetap sama dan berkas terbuka tetap terbuka. Jika berhasil, ia <b>tidak pernah kembali</b>: kode yang memanggilnya sudah hilang.</p>
      <p><code>wait()</code> (atau <code>waitpid</code>) memblokir induk sampai anak selesai, dan mengambil <b>status keluar</b>-nya. Shell menjalankan setiap perintah dengan cara ini:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Anak yang sudah keluar tetapi belum ditunggu adalah <b>zombie</b>: memorinya dibebaskan, tetapi PCB-nya tetap ada agar induk bisa membaca status keluarnya. Jika induk keluar lebih dulu, anak yatim itu diadopsi (oleh init, PID 1, atau “subreaper” yang ditunjuk), yang menunggunya.</p>
      <p>Memisahkan fork dan exec memungkinkan shell menyiapkan anak di antara keduanya, misalnya mengarahkan standard output-nya ke berkas (<code>ls &gt; out.txt</code>) atau ke sebuah pipe.</p>`,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · Pipe", title: "Proses saling berbicara", sub: "ls | wc -l",
    body: `
      <p class="lede">Proses tidak berbagi memori, jadi untuk bekerja sama mereka meminta kernel membawa data di antara mereka. Cara paling sederhana adalah <b>pipe</b>.</p>
      <p>Pipe adalah buffer di dalam kernel dengan ujung tulis dan ujung baca. Shell menjalankan <code>ls | wc -l</code> dengan membuat pipe, melakukan fork dua kali, mengarahkan standard output <code>ls</code> ke ujung tulis dan standard input <code>wc</code> ke ujung baca, lalu men-exec masing-masing program. Tidak ada program yang tahu; masing-masing menulis atau membaca seperti biasa.</p>
      <ul>
        <li>Jika pipe <b>penuh</b>, penulis terblokir sampai pembaca mengambil sebagian.</li>
        <li>Jika pipe <b>kosong</b>, pembaca terblokir sampai penulis memasukkan sebagian.</li>
        <li>Saat setiap ujung tulis ditutup, pembacaan pipe kosong mengembalikan 0: akhir berkas. Begitulah <code>wc</code> tahu harus mencetak hitungannya.</li>
      </ul>
      <p>Di Linux pipe menampung ${M.PIPE_BYTES.toLocaleString('en-US')} byte secara bawaan (${M.PIPE_PAGES} halaman @ ${M.PAGE.toLocaleString('en-US')} byte). Pada gambar (${M.SLOTS} slot) <code>ls</code> menulis lebih cepat daripada <code>wc</code> membaca, sehingga pipe terisi dan <code>ls</code> terblokir; lalu pipe terkuras, dan <code>wc</code> menunggu pada pipe kosong.</p>
      <p>Pemblokiran melakukan koordinasi secara gratis: proses yang lebih cepat dijeda, bukan berputar-putar, dan penjadwal menjalankan hal lain. Bab 5 membangun bounded buffer semacam ini dari kunci dan variabel kondisi.</p>`,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "Sebuah pipe",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "Ruang alamat proses: setiap alamat yang dapat dipakainya. Kode dan data berukuran tetap; heap dan stack berubah.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (mainan)`], ["celah kosong", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "Heap: memori yang diminta program saat berjalan (malloc, new). Tumbuh ke alamat yang lebih tinggi.", facts: s => [["puncak heap", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "Stack: satu frame per pemanggilan fungsi (variabel lokal, alamat kembali). Tumbuh ke alamat yang lebih rendah.", facts: s => [["puncak stack", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "Register CPU milik proses mana pun yang sedang berjalan. PC menunjuk instruksi berikutnya, SP menunjuk puncak stack.", facts: () => [['PC', "ke dalam kode"], ['SP', "ke dalam stack"]] },
  p_files: { text: "Berkas terbuka, diberi nomor dari 0. Setiap proses dimulai dengan standard input, output, dan error.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "Tiga status. Satu proses per inti sedang berjalan; yang siap menunggu CPU; yang terblokir menunggu suatu kejadian.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "Dijadwalkan dan di-preempt adalah langkah penjadwal; terblokir dan I/O selesai mengikuti permintaan program dan interupsi perangkat.", facts: () => [["terblokir → berjalan", "tidak pernah langsung"]] },
  p_proc: { text: "Satu proses dalam perjalanannya melalui status-status.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["statusnya", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "Register CPU: saat switch, register itu disimpan ke satu PCB dan dimuat dari PCB lain.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "tersimpan, sedang dimuat" : 'saving']]; } },
  p_pcbA: { text: "Process control block: semua yang dibutuhkan kernel untuk menjeda proses ini dan melanjutkannya nanti.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "PCB proses B menyimpan register yang disimpan saat B terakhir dihentikan.", facts: () => [['pid', M.PCB_B.pid], ["pc tersimpan", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "Satu panggilan fork(), dua nilai kembali: if mengarahkan induk dan anak ke jalannya masing-masing.", facts: () => [["pada induk", `fork() = ${M.CHILD}`], ["pada anak", "fork() = 0"]] },
  p_parent: { text: "Induk melanjutkan setelah fork() dengan PID anak.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "Anak: salinan memori, berkas, dan posisi induk, dengan PID-nya sendiri. Perubahannya tidak sampai ke induk.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "Sebuah shell: baca perintah, fork, exec di anak, tunggu, ulangi.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "Anak: PID yang sama sebelum dan sesudah exec, tetapi programnya berbeda.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell (salinan)"]] },
  p_zombie: { text: "Zombie hanya menyimpan status keluarnya sampai induknya menunggu.", facts: () => [["dituai oleh", "wait / waitpid"], ["yatim diadopsi oleh", "init (PID 1) atau subreaper"]] },
  p_writer: { text: "ls menulis daftar berkasnya ke standard output, yang dihubungkan shell ke pipe.", facts: s => [["statusnya", M.pipeAt(at(s, 'k_pipe')).full ? "terblokir: pipe penuh" : 'writing']] },
  p_reader: { text: "wc -l membaca standard input, yang terhubung ke pipe, dan menghitung baris sampai akhir berkas.", facts: s => [["statusnya", M.pipeAt(at(s, 'k_pipe')).empty ? "terblokir: pipe kosong" : 'reading']] },
  p_pipebuf: { text: "Pipe: bounded buffer di kernel. Penuh memblokir penulis; kosong memblokir pembaca.", facts: s => [["bawaan Linux", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} dari ${M.SLOTS} slot`]] },
};
