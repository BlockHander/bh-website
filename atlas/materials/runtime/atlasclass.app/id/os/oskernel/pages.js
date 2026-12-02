// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Apa yang dilakukan sistem operasi", sub: "satu mesin, banyak program, masing-masing yakin sendirian",
    body: `
      <p class="lede">Laptopmu punya beberapa inti prosesor, satu memori, dan satu disk. Saat ini ia menjalankan ratusan program. Masing-masing ditulis seolah memiliki seluruh mesin untuk dirinya sendiri.</p>
      <p><b>Sistem operasi</b> membuat hal itu cukup menjadi kenyataan. Pada gambar (hipotetis) tiga program bergiliran memakai satu CPU, sepotong waktu demi sepotong, cukup cepat sehingga masing-masing tampak berjalan terus. Memori dibagi menjadi frame: kernel menyimpan ${M.MEM.kernel}, setiap program mendapat ${M.MEM.each} miliknya sendiri, dan ${M.FREE_FRAMES} masih kosong. Program yang sedang berjalan menyala merah, begitu pula memorinya.</p>
      <p>Itulah tugas pertama dari tiga tugas sistem operasi, sekaligus tiga bagian buku ini:</p>
      <ul>
        <li><b>Virtualisasi.</b> Mengubah satu CPU menjadi banyak (proses dan penjadwalan, bab 2 dan 3) dan satu memori menjadi banyak memori pribadi (memori virtual, bab 4).</li>
        <li><b>Konkurensi.</b> Membiarkan banyak hal terjadi bersamaan tanpa merusak data bersama: thread, kunci, deadlock (bab 5).</li>
        <li><b>Persistensi.</b> Menyimpan data dengan aman pada perangkat yang bertahan lebih lama dari daya: disk, berkas, pemulihan crash (bab 6).</li>
      </ul>
      <p>Program yang melakukan semua ini adalah <b>kernel</b>: bagian sistem operasi yang berjalan dengan kendali penuh atas perangkat keras. Bab ini membahas bagaimana kernel mempertahankan kendali itu sambil tetap tidak menghalangi.</p>`,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "Tiga program, satu mesin",
  },
  {
    kicker: "1.1 · Proteksi", title: "Mode pengguna dan mode kernel", sub: "satu bit di CPU menentukan apa yang boleh dilakukan kode",
    body: `
      <p class="lede">Jika program mana pun boleh melakukan apa saja, satu program yang bermasalah bisa menghapus disk, membaca memori program lain, atau tidak pernah mengembalikan CPU. Karena itu perangkat keras sendiri yang menegakkan sebuah batas.</p>
      <p>CPU berjalan dalam salah satu dari dua <b>mode</b>. Dalam <b>mode kernel</b> instruksi apa pun diizinkan. Dalam <b>mode pengguna</b>, <b>instruksi istimewa</b> tidak diizinkan: instruksi itu akan</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>Prosesor x86 punya ${M.RINGS} tingkat hak istimewa, ring 0 sampai ${M.RINGS - 1}; Linux, Windows, dan macOS hanya memakai dua, ring ${M.KRING} untuk kernel dan ring ${M.URING} untuk program.</p>
      <p>Program dalam mode pengguna yang mencoba instruksi istimewa tidak boleh menjalankannya. CPU malah melakukan <b>trap</b> ke kernel, dan kernel biasanya mengakhiri program itu (di Linux, dengan sinyal seperti <code>SIGSEGV</code> atau <code>SIGILL</code>). Itulah paruh pertama gambar.</p>
      <p>Paruh kedua adalah jalan turun yang sah: program <b>meminta</b> kepada kernel dengan sebuah <b>panggilan sistem</b>. Ia masuk ke kernel hanya melalui titik masuk yang dipilih kernel sebelumnya, kernel memeriksa permintaan dan mengerjakannya dalam mode kernel, lalu kembali ke mode pengguna. Program boleh meminta apa saja; ia tidak bisa melakukan apa pun sendirian.</p>`,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "Dua mode, satu gerbang",
  },
  {
    kicker: "1.2 · Panggilan sistem", title: "Meminta kepada kernel", sub: "read(), langkah demi langkah",
    body: `
      <p class="lede">Setiap kali program membuka berkas, mengirim paket, menjalankan program lain, atau menanyakan waktu, ia membuat panggilan sistem. Berikut satu contoh, <code>read</code>, di Linux pada CPU x86-64.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Program tidak pernah menyebut alamat di dalam kernel. Ia menyebut sebuah <b>nomor</b>, dan <b>tabel trap</b> kernel (disiapkan saat boot, di memori kernel) menyatakan ke mana panggilan nomor ${M.READ_NO} pergi. Beberapa nomor Linux x86-64:</p>
      ${tbl(["nomor panggilan", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>Trap menyimpan register program agar saat kembali semuanya dapat dipulihkan persis. Handler <b>memeriksa setiap argumen</b> (apakah <code>fd</code> berkas terbuka milik proses ini? apakah <code>buf</code> memori milik proses?), karena pemanggil bisa saja bermasalah atau jahat. Hasilnya kembali dalam sebuah register: di sini <code>n</code>, jumlah byte yang terbaca, ${M.WANT} jika seluruh permintaan terpenuhi.</p>
      <p>Fungsi pustaka seperti <code>printf</code> atau <code>fopen</code> bukan panggilan sistem; keduanya kode biasa yang membuat panggilan sistem (<code>write</code>, <code>open</code>) saat membutuhkan kernel.</p>`,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "Sebuah panggilan sistem",
  },
  {
    kicker: "1.3 · Interupsi", title: "Mengambil kembali CPU", sub: "timer, dan perangkat",
    body: `
      <p class="lede">Panggilan sistem adalah program yang memilih masuk ke kernel. Tetapi program yang terjebak dalam loop tak berhingga tidak pernah memilih. Bagaimana kernel bisa mendapatkan CPU kembali?</p>
      <p>Dengan <b>interupsi timer</b>. Saat boot kernel menjalankan timer perangkat keras yang menginterupsi CPU pada laju tetap. Setiap interupsi menyimpan apa yang sedang berjalan dan melompat ke handler kernel, apa pun yang sedang dikerjakan program. Linux dibangun dengan salah satu dari ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} tick per detik, jadi satu tick setiap ${per} ms hingga setiap ${perMax} ms.</p>
      <p>Pada gambar, timer berjalan pada ${M.HZ} per detik, satu tick tiap ${M.TICK_MS} ms. Program A punya jatah waktu ${M.QUANTUM_TICKS} tick, ${M.QUANTUM_MS} ms. Pada setiap tick kernel berjalan sebentar, melihat A masih punya waktu, lalu kembali ke A. Pada tick yang mengakhiri jatah itu kernel <b>beralih</b> ke program B. Itulah <b>preemption</b>: program kehilangan CPU tanpa menyerahkannya.</p>
      <p>Perangkat juga menginterupsi. Disk yang selesai membaca, kartu jaringan yang menerima paket, tombol yang ditekan: masing-masing memicu interupsi, dan handler kernel membangunkan program yang sedang menunggu.</p>
      ${tbl(["jalan masuk", "disebabkan oleh", 'example'], [["panggilan sistem", "program, dengan sengaja", "<code>read</code>, <code>fork</code>"], ["eksepsi (fault)", "program, tanpa sengaja", "pembagian dengan nol, alamat yang salah"], ['interrupt', "perangkat keras, kapan saja", "timer, disk, keyboard"]])}
      <p>Ketiganya adalah satu-satunya jalan masuk ke kernel. Di antara ketiganya, kernel selalu mendapatkan kendali kembali.</p>`,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "Tick timer",
  },
  {
    kicker: "1.4 · Booting", title: "Dari daya menyala sampai shell", sub: "setiap tahap memuat tahap berikutnya",
    body: `
      <p class="lede">Saat daya menyala, memori kosong dan belum ada kernel. Sesuatu harus memuatnya.</p>
      ${tbl(['stage', "fungsinya"], M.BOOT)}
      <p><b>Firmware</b> berada di sebuah chip pada motherboard, jadi ia sudah ada saat daya menyala. Pada PC modern firmware itu adalah <b>UEFI</b> (PC lama memakai BIOS). Ia memeriksa perangkat keras dan menemukan <b>boot loader</b> di disk (GRUB pada banyak sistem Linux), yang memuat <b>kernel</b> ke memori lalu melompat ke sana.</p>
      <p>Kernel mulai dalam mode kernel dan menyiapkan semua yang diandalkan halaman-halaman berikutnya:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>Proses pertama, <b>init</b>, mendapat ID proses 1 (di kebanyakan sistem Linux sekarang berupa <code>systemd</code>). Ia kode pertama yang berjalan dalam mode pengguna, dan setiap proses lain berasal dari keturunannya.</p>
      <p>Urutan itu penting. Tabel trap dan timer dipasang <b>sebelum</b> program mana pun berjalan, sehingga saat kode pengguna ada, kernel sudah memegang setiap jalan kembali masuk.</p>`,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "Urutan boot",
  },
  {
    kicker: "1.5 · Desain kernel", title: "Kernel monolitik dan mikrokernel", sub: "seberapa banyak yang berada dalam mode kernel",
    body: `
      <p class="lede">Semua yang berjalan dalam mode kernel dapat membuat seluruh mesin crash atau terganggu keamanannya. Jadi seberapa banyak yang sebaiknya ada di sana?</p>
      <p><b>Kernel monolitik</b> menaruh semua layanan di ruang kernel: ${M.MONO.join(', ')}. Satu permintaan masuk ke kernel sekali dan keluar sekali; di dalam, layanan saling memanggil sebagai fungsi biasa. Ini cepat, dan inilah yang dilakukan Linux (ia dapat memuat driver sebagai <b>modul</b> saat berjalan, tetapi driver itu tetap berjalan dalam mode kernel).</p>
      <p><b>Mikrokernel</b> hanya menyimpan yang minimum dalam mode kernel (${M.MICRO_K.join(', ')}) dan menjalankan sisanya, seperti ${M.MICRO_U.join(', ')}, sebagai proses pengguna biasa yang berkomunikasi dengan saling mengirim pesan. Driver yang crash hanyalah proses yang bisa dijalankan ulang. MINIX 3 dan seL4 adalah mikrokernel; kernel seL4 punya bukti yang diperiksa mesin bahwa kodenya sesuai dengan spesifikasinya.</p>
      <p>Harganya adalah perlintasan batas. Pada gambar (jalur yang disederhanakan) satu pembacaan berkas pada kernel monolitik melintasi garis pengguna–kernel ${M.CROSS_MONO} kali. Pada mikrokernel ada ${M.MESSAGES} pesan (aplikasi ke file server, file server ke driver dan kembali, file server ke aplikasi), masing-masing masuk dan keluar kernel: ${M.CROSS_MICRO} perlintasan.</p>
      <p>Sistem nyata mencampur keduanya. Kernel macOS, XNU, menggabungkan mikrokernel Mach dengan kode BSD dalam satu ruang alamat kernel; Windows juga menjalankan sebagian besar layanan dalam mode kernel. Apa pun desainnya, sisa buku ini tetap tiga tugas yang sama: virtualisasi, koordinasi, persistensi.</p>`,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "Dua desain kernel",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "Satu inti CPU menjalankan satu aliran instruksi pada satu waktu. Kernel mengalihkannya antarprogram cukup cepat sehingga semuanya tampak berjalan bersamaan.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "Tiga program, masing-masing ditulis seolah memiliki CPU dan seluruh memori. Sistem operasi memvirtualisasikan keduanya.", facts: s => [["sedang berjalan", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "Memori dibagi menjadi frame: milik kernel, lalu wilayah pribadi tiap program. Program tidak bisa menyentuh frame milik program lain.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["tiap program", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "Penyimpanan persisten: data tetap ada saat daya mati. Program hanya mengaksesnya lewat sistem berkas kernel.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "Mode pengguna: hanya instruksi biasa. Program berjalan di sini.", facts: () => [["ring x86", M.URING]] },
  p_kernelspace: { text: "Mode kernel: semua instruksi diizinkan, setiap perangkat dan seluruh memori dapat dijangkau.", facts: () => [["ring x86", M.KRING]] },
  p_gate: { text: "Panggilan sistem memasuki kernel hanya pada titik masuk yang dipilih kernel saat boot.", facts: () => [["instruksi (x86-64)", 'syscall']] },
  p_wall: { text: "Instruksi istimewa dalam mode pengguna tidak dijalankan: CPU melakukan trap ke kernel, yang biasanya mengakhiri program.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "Sebuah program pengguna. Ia boleh meminta apa saja; ia tidak bisa melakukan hal istimewa sendirian.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "meminta lewat panggilan sistem" : "mencobanya langsung"]] },
  p_code: { text: "Panggilan read(). Pustaka C menaruh nomor panggilan di rax dan argumen di rdi, rsi, rdx, lalu menjalankan syscall.", facts: () => [["nomor panggilan", M.READ_NO], ["byte diminta", M.WANT]] },
  p_table: { text: "Tabel trap, diisi saat boot: setiap nomor panggilan menunjuk ke sebuah handler di kernel.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "Handler memeriksa setiap argumen, mengerjakan tugas dalam mode kernel, dan meninggalkan hasil di rax untuk dikembalikan.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "Perangkatnya. Hanya kode kernel yang berbicara langsung dengannya.", facts: () => [["dicapai lewat", "handler read"]] },
  p_timeline: { text: "Waktu CPU: program A, lalu program B, dengan kernel berjalan sebentar pada setiap tick.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Interupsi timer, ${M.HZ} per detik pada gambar: satu tiap ${M.TICK_MS} ms, apa pun yang sedang dikerjakan program.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Pilihan Linux", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `Program A mempertahankan CPU selama ${M.QUANTUM_TICKS} tick, lalu kernel mem-preempt-nya untuk B.`, facts: () => [["jatah waktu", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "Handler tick kernel: catat waktu yang terpakai, dan ganti program jika jatahnya habis.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "terus jalankan A" : "beralih ke B"]] },
  p_stages: { text: "Firmware, boot loader, kernel, init: tiap tahap dimuat oleh tahap sebelumnya.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "Kernel memasang jalan kembali masuknya (tabel trap, timer) sebelum kode pengguna mana pun berjalan.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "Monolitik: semua layanan di ruang kernel, saling memanggil langsung. Cepat; bug di mana saja bisa menjatuhkan sistem.", facts: () => [["perlintasan untuk satu pembacaan", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "Mikrokernel: layanan berjalan sebagai proses pengguna dan berkomunikasi lewat pesan kernel. Terisolasi; lebih banyak perlintasan.", facts: () => [['messages', M.MESSAGES], ["perlintasan untuk satu pembacaan", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "Aplikasi meminta membaca sebuah berkas, permintaan yang sama pada kedua desain.", facts: () => [['request', "membaca berkas"]] },
};
