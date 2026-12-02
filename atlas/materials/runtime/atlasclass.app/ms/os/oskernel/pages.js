// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const per = 1000 / M.HZ_CHOICES[0], perMax = 1000 / M.HZ_CHOICES.at(-1);

export const PAGES = [
  {
    kicker: "Bab 1", title: "Apa yang dilakukan sistem pengendalian", sub: "satu mesin, banyak program, masing-masing yakin ia bersendirian",
    body: `
      <p class="lede">Komputer riba anda mempunyai segelintir teras pemproses, satu memori dan satu cakera. Sekarang ia sedang menjalankan ratusan program. Setiap satu ditulis seolah-olah ia memiliki seluruh mesin itu seorang diri.</p>
      <p><b>Sistem pengendalian</b> menjadikannya cukup benar. Dalam rajah (andaian) tiga program bergilir menggunakan satu CPU, satu hirisan pada satu masa, cukup pantas sehingga setiap satu kelihatan berjalan sepanjang masa. Memori dibahagikan kepada bingkai: kernel menyimpan ${M.MEM.kernel}, setiap program mendapat ${M.MEM.each} miliknya sendiri, dan ${M.FREE_FRAMES} bebas. Program yang sedang berjalan diterangi merah, begitu juga memorinya.</p>
      <p>Itulah tugas pertama daripada tiga tugas sistem pengendalian, dan tiga bahagian buku ini:</p>
      <ul>
        <li><b>Pemayaan.</b> Jadikan satu CPU banyak (proses dan penjadualan, bab 2 dan 3) dan satu memori banyak memori persendirian (memori maya, bab 4).</li>
        <li><b>Keselarasan.</b> Biarkan banyak perkara berlaku serentak tanpa merosakkan data kongsi: bebenang, kunci, kebuntuan (bab 5).</li>
        <li><b>Kegigihan.</b> Simpan data dengan selamat pada peranti yang bertahan lebih lama daripada kuasa: cakera, fail, pemulihan nahas (bab 6).</li>
      </ul>
      <p>Program yang melakukan semua ini ialah <b>kernel</b>: bahagian sistem pengendalian yang berjalan dengan kawalan penuh ke atas perkakasan. Bab ini tentang bagaimana ia mengekalkan kawalan itu sambil tidak menghalang.</p>
    `,
    cam: { target: [ST.share, 1.4, 0], az: -6, el: 30, dist: 38 }, lit: 'p_progs', look: {}, scene: 'sc_share',
    fig: "Tiga program, satu mesin",
  },
  {
    kicker: "1.1 · Perlindungan", title: "Mod pengguna dan mod kernel", sub: "satu bit dalam CPU menentukan apa yang boleh dilakukan kod",
    body: `
      <p class="lede">Jika mana-mana program boleh melakukan apa sahaja, satu program berpepijat boleh memadam cakera, membaca memori program lain atau tidak pernah memulangkan CPU. Jadi perkakasan itu sendiri menguatkuasakan satu garis.</p>
      <p>CPU berjalan dalam salah satu daripada dua <b>mod</b>. Dalam <b>mod kernel</b> sebarang arahan dibenarkan. Dalam <b>mod pengguna</b>, <b>arahan istimewa</b> tidak dibenarkan: ia akan</p>
      <ul>${M.PRIV.map(p => `<li>${p};</li>`).join('')}</ul>
      <p>Pemproses x86 mempunyai ${M.RINGS} aras keistimewaan, cincin 0 hingga ${M.RINGS - 1}; Linux, Windows dan macOS hanya menggunakan dua, cincin ${M.KRING} untuk kernel dan cincin ${M.URING} untuk program.</p>
      <p>Program dalam mod pengguna yang cuba arahan istimewa tidak dibenarkan menjalankannya. CPU <b>memerangkap</b> ke dalam kernel sebaliknya, dan kernel biasanya menamatkan program itu (pada Linux, dengan isyarat seperti <code>SIGSEGV</code> atau <code>SIGILL</code>). Itulah separuh pertama rajah.</p>
      <p>Separuh kedua ialah jalan turun yang sah: program <b>meminta</b> kernel dengan <b>panggilan sistem</b>. Ia memasuki kernel hanya melalui titik masuk yang dipilih kernel lebih awal, kernel menyemak permintaan dan melakukan kerja dalam mod kernel, kemudian turun semula ke mod pengguna. Program boleh meminta apa sahaja; ia tidak boleh melakukan apa-apa sendiri.</p>
    `,
    cam: { target: [ST.modes, 2.2, 0], az: -10, el: 18, dist: 43 }, lit: 'p_wall', look: {}, scene: 'sc_modes',
    fig: "Dua mod, satu get",
  },
  {
    kicker: "1.2 · Panggilan sistem", title: "Meminta kernel", sub: "read(), langkah demi langkah",
    body: `
      <p class="lede">Setiap kali program membuka fail, menghantar paket, memulakan program lain atau bertanya masa, ia membuat panggilan sistem. Ini satu, <code>read</code>, pada Linux pada CPU x86-64.</p>
      ${code(M.CODE.filter(Boolean))}
      <ol>${M.STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Program tidak pernah menyebut alamat dalam kernel. Ia menyebut satu <b>nombor</b>, dan <b>jadual perangkap</b> kernel (disediakan semasa but, dalam memori kernel) menyatakan ke mana nombor panggilan ${M.READ_NO} pergi. Beberapa nombor x86-64 Linux:</p>
      ${tbl(["nombor panggilan", 'call'] , M.SYSCALLS.map(([n, c]) => [n, `<code>${c}</code>`]))}
      <p>Perangkap menyimpan daftar program supaya pemulangan dapat memulihkannya dengan tepat. Pengendali <b>menyemak setiap argumen</b> (adakah <code>fd</code> fail terbuka proses ini? adakah <code>buf</code> memori yang dimiliki proses?), kerana pemanggil mungkin berpepijat atau berniat jahat. Hasilnya kembali dalam daftar: di sini <code>n</code>, bilangan bait yang dibaca, ${M.WANT} jika seluruh permintaan dipenuhi.</p>
      <p>Fungsi pustaka seperti <code>printf</code> atau <code>fopen</code> bukan panggilan sistem; ia kod biasa yang membuat panggilan sistem (<code>write</code>, <code>open</code>) apabila ia memerlukan kernel.</p>
    `,
    cam: { target: [ST.syscall - 1.4, 2.4, 0], az: -6, el: 16, dist: 46 }, lit: 'p_table', look: {}, scene: 'sc_syscall',
    fig: "Satu panggilan sistem",
  },
  {
    kicker: "1.3 · Gangguan", title: "Mengambil semula CPU", sub: "pemasa, dan peranti",
    body: `
      <p class="lede">Panggilan sistem ialah program memilih untuk memasuki kernel. Tetapi program yang tersekat dalam gelung tak terhingga tidak pernah memilih. Bagaimana kernel mendapat semula CPU?</p>
      <p>Dengan <b>gangguan pemasa</b>. Semasa but kernel memulakan pemasa perkakasan yang mengganggu CPU pada kadar tetap. Setiap gangguan menyimpan apa yang sedang berjalan dan melompat ke pengendali kernel, walau apa pun yang dilakukan program. Linux dibina dengan salah satu daripada ${M.HZ_CHOICES.join(', ').replace(/, (\d+)$/, ' or $1')} detik sesaat, jadi satu detik setiap ${per} ms hingga setiap ${perMax} ms.</p>
      <p>Dalam rajah pemasa berjalan pada ${M.HZ} sesaat, satu detik setiap ${M.TICK_MS} ms. Program A mempunyai hirisan masa ${M.QUANTUM_TICKS} detik, ${M.QUANTUM_MS} ms. Pada setiap detik kernel berjalan sebentar, melihat A masih ada masa, dan kembali kepadanya. Pada detik yang menamatkan hirisan itu kernel <b>bertukar</b> ke program B. Itulah <b>preemption</b> (pendahuluan): program kehilangan CPU tanpa menyerahkannya.</p>
      <p>Peranti juga mengganggu. Cakera yang selesai membaca, kad rangkaian yang menerima paket, kekunci yang ditekan: masing-masing menimbulkan gangguan, dan pengendali kernel membangunkan program yang sedang menunggu.</p>
      ${tbl(["jalan masuk", "disebabkan oleh", 'example'], [["panggilan sistem", "program, dengan sengaja", "<code>read</code>, <code>fork</code>"], ["pengecualian (fault)", "program, secara tidak sengaja", "bahagi dengan sifar, alamat yang salah"], ['interrupt', "perkakasan, pada bila-bila masa", "pemasa, cakera, papan kekunci"]])}
      <p>Ketiga-tiga ini ialah satu-satunya jalan masuk ke kernel. Di antaranya, kernel sentiasa mendapat semula kawalan.</p>
    `,
    cam: { target: [ST.timer, 1.8, 0], az: -2, el: 10, dist: 54 }, lit: 'p_ticks', look: {}, scene: 'sc_timer',
    fig: "Detik pemasa",
  },
  {
    kicker: "1.4 · Membut", title: "Daripada kuasa dihidupkan hingga shell", sub: "setiap peringkat memuatkan yang seterusnya",
    body: `
      <p class="lede">Apabila kuasa dihidupkan, memori kosong dan tiada kernel. Sesuatu mesti memuatkannya.</p>
      ${tbl(['stage', "apa yang dilakukannya"], M.BOOT)}
      <p><b>Perisian tegar</b> (firmware) berada dalam cip pada papan induk, jadi ia ada ketika kuasa dihidupkan. Pada PC moden ia ialah <b>UEFI</b> (PC lama menggunakan BIOS). Ia memeriksa perkakasan dan mencari <b>boot loader</b> pada cakera (GRUB pada banyak sistem Linux), yang memuatkan <b>kernel</b> ke dalam memori dan melompat kepadanya.</p>
      <p>Kernel bermula dalam mod kernel dan menyediakan segala yang diharapkan oleh halaman-halaman kemudian:</p>
      <ul>${M.KERNEL_DOES.map(k => `<li>${k};</li>`).join('')}</ul>
      <p>Proses pertama, <b>init</b>, mendapat ID proses 1 (pada kebanyakan sistem Linux hari ini ia ialah <code>systemd</code>). Ia kod pertama yang berjalan dalam mod pengguna, dan setiap proses lain diturunkan daripadanya.</p>
      <p>Susunan itu penting. Jadual perangkap dan pemasa dipasang <b>sebelum</b> mana-mana program berjalan, jadi apabila kod pengguna wujud, kernel sudah memiliki setiap jalan kembali masuk.</p>
    `,
    cam: { target: [ST.boot, 1.6, 0], az: -4, el: 20, dist: 62 }, lit: 'p_stages', look: {}, scene: 'sc_boot',
    fig: "Urutan but",
  },
  {
    kicker: "1.5 · Reka bentuk kernel", title: "Kernel monolitik dan mikrokernel", sub: "berapa banyak yang patut berada dalam mod kernel",
    body: `
      <p class="lede">Segala yang berjalan dalam mod kernel boleh merosakkan atau menjejaskan seluruh mesin. Jadi berapa banyak yang patut berada di situ?</p>
      <p><b>Kernel monolitik</b> meletakkan setiap perkhidmatan dalam ruang kernel: ${M.MONO.join(', ')}. Permintaan memasuki kernel sekali dan kembali sekali; di dalamnya, perkhidmatan memanggil satu sama lain sebagai fungsi biasa. Ia pantas, dan itulah yang dilakukan Linux (ia boleh memuatkan pemacu sebagai <b>modul</b> semasa berjalan, tetapi pemacu itu masih berjalan dalam mod kernel).</p>
      <p><b>Mikrokernel</b> hanya menyimpan yang minimum dalam mod kernel (${M.MICRO_K.join(', ')}) dan menjalankan selebihnya, seperti ${M.MICRO_U.join(', ')}, sebagai proses pengguna biasa yang berkomunikasi dengan menghantar mesej. Pemacu yang rosak hanyalah proses yang boleh dimulakan semula. MINIX 3 dan seL4 ialah mikrokernel; kernel seL4 mempunyai bukti yang disemak mesin bahawa kodnya sepadan dengan spesifikasinya.</p>
      <p>Kosnya ialah lintasan sempadan. Dalam rajah (laluan dipermudah) satu bacaan fail dalam kernel monolitik melintasi garis pengguna–kernel ${M.CROSS_MONO} kali. Dalam mikrokernel ia ${M.MESSAGES} mesej (aplikasi ke pelayan fail, pelayan fail ke pemacu dan kembali, pelayan fail ke aplikasi), masing-masing masuk dan keluar kernel: ${M.CROSS_MICRO} lintasan.</p>
      <p>Sistem sebenar mencampurkan kedua-duanya. Kernel macOS, XNU, menggabungkan mikrokernel Mach dengan kod BSD dalam satu ruang alamat kernel; Windows juga menjalankan kebanyakan perkhidmatan dalam mod kernel. Apa pun reka bentuknya, selebihnya buku ini ialah tiga tugas yang sama: virtualkan, selaraskan, kekalkan.</p>
    `,
    cam: { target: [ST.designs, 1.8, 0], az: -4, el: 16, dist: 64 }, lit: 'p_micro', look: {}, scene: 'sc_designs',
    fig: "Dua reka bentuk kernel",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_cpu: { text: "Satu teras CPU menjalankan satu aliran arahan pada satu masa. Kernel menukarnya antara program cukup pantas supaya semuanya kelihatan berjalan serentak.", facts: s => [['running', M.PROGS[M.shareAt(at(s, 'k_share')).run]]] },
  p_progs: { text: "Tiga program, masing-masing ditulis seolah-olah ia memiliki CPU dan semua memori. Sistem pengendalian memayakan kedua-duanya.", facts: s => [["sedang berjalan", M.PROGS[M.shareAt(at(s, 'k_share')).run]], ['waiting', M.PROGS.length - 1]] },
  p_memory: { text: "Memori dibahagikan kepada bingkai: bingkai kernel, kemudian kawasan persendirian setiap program. Program tidak boleh menyentuh bingkai program lain.", facts: () => [['frames', M.MEM.frames], ['kernel', M.MEM.kernel], ["setiap program", M.MEM.each], ['free', M.FREE_FRAMES]] },
  p_disk: { text: "Storan berterusan: ia menyimpan data apabila kuasa dimatikan. Program hanya sampai kepadanya melalui sistem fail kernel.", facts: () => [['job', 'persistence']] },
  p_userspace: { text: "Mod pengguna: arahan biasa sahaja. Program berjalan di sini.", facts: () => [["cincin x86", M.URING]] },
  p_kernelspace: { text: "Mod kernel: setiap arahan dibenarkan, setiap peranti dan semua memori boleh dicapai.", facts: () => [["cincin x86", M.KRING]] },
  p_gate: { text: "Panggilan sistem memasuki kernel hanya pada titik masuk yang dipilih kernel semasa but.", facts: () => [["arahan (x86-64)", 'syscall']] },
  p_wall: { text: "Arahan istimewa dalam mod pengguna tidak dijalankan: CPU memerangkap ke kernel, yang biasanya menamatkan program.", facts: () => M.PRIV.map((p, i) => [`${i + 1}`, p]) },
  p_prog: { text: "Program pengguna. Ia boleh meminta apa sahaja; ia tidak boleh melakukan apa-apa yang istimewa sendiri.", facts: s => [['mode', M.modesAt(at(s, 'k_modes')).half ? "meminta melalui panggilan sistem" : "mencubanya secara terus"]] },
  p_code: { text: "Panggilan read(). Pustaka C meletakkan nombor panggilan dalam rax dan argumen dalam rdi, rsi, rdx, kemudian melaksanakan syscall.", facts: () => [["nombor panggilan", M.READ_NO], ["bait diminta", M.WANT]] },
  p_table: { text: "Jadual perangkap, diisi semasa but: setiap nombor panggilan menunjuk ke pengendali dalam kernel.", facts: () => M.SYSCALLS.slice(0, 5).map(([n, c]) => [n, c]) },
  p_handler: { text: "Pengendali menyemak setiap argumen, melakukan kerja dalam mod kernel, dan meninggalkan hasil dalam rax untuk pemulangan.", facts: s => [['step', M.STEPS[M.syscallAt(at(s, 'k_syscall')).step]]] },
  p_rdisk: { text: "Peranti. Hanya kod kernel bercakap dengannya secara terus.", facts: () => [["dicapai melalui", "pengendali read"]] },
  p_timeline: { text: "Masa CPU: program A, kemudian program B, dengan kernel berjalan sebentar pada setiap detik.", facts: s => [['now', `${M.timerAt(at(s, 'k_timer')).ms.toFixed(1)} ms`]] },
  p_ticks: { text: `Gangguan pemasa, ${M.HZ} sesaat dalam rajah: satu setiap ${M.TICK_MS} ms, walau apa pun yang dilakukan program.`, facts: () => [['rate', `${M.HZ} Hz`], ['period', `${M.TICK_MS} ms`], ["Pilihan Linux", M.HZ_CHOICES.join(', ')]] },
  p_runA: { text: `Program A mengekalkan CPU selama ${M.QUANTUM_TICKS} detik, kemudian kernel mendahuluinya untuk B.`, facts: () => [["hirisan masa", `${M.QUANTUM_MS} ms`]] },
  p_kblips: { text: "Pengendali detik kernel: kira masa yang digunakan, dan tukar program jika hirisan sudah habis.", facts: s => [['decision', M.timerAt(at(s, 'k_timer')).ms < M.QUANTUM_MS ? "teruskan menjalankan A" : "bertukar ke B"]] },
  p_stages: { text: "Perisian tegar, boot loader, kernel, init: setiap peringkat dimuatkan oleh yang sebelumnya.", facts: s => [['stage', M.BOOT[M.bootAt(at(s, 'k_boot')).k][0]]] },
  p_kinit: { text: "Kernel memasang jalan kembali masuknya (jadual perangkap, pemasa) sebelum mana-mana kod pengguna berjalan.", facts: s => [['finished', `${M.bootAt(at(s, 'k_boot')).kern} of ${M.KERNEL_DOES.length}`]] },
  p_mono: { text: "Monolitik: setiap perkhidmatan dalam ruang kernel, memanggil satu sama lain secara terus. Pantas; pepijat di mana-mana boleh menjatuhkan sistem.", facts: () => [["lintasan untuk satu bacaan", M.CROSS_MONO], ['example', "Linux"]] },
  p_micro: { text: "Mikrokernel: perkhidmatan berjalan sebagai proses pengguna dan berkomunikasi melalui mesej kernel. Terasing; lebih banyak lintasan.", facts: () => [['messages', M.MESSAGES], ["lintasan untuk satu bacaan", M.CROSS_MICRO], ['examples', "MINIX 3, seL4"]] },
  p_apps: { text: "Aplikasi meminta untuk membaca fail, permintaan yang sama dalam kedua-dua reka bentuk.", facts: () => [['request', "baca fail"]] },
};
