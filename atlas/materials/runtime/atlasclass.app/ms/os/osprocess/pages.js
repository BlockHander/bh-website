// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const s0 = M.spaceAt(0);

export const PAGES = [
  {
    kicker: "Bab 2", title: "Proses", sub: "program, sedang berjalan",
    body: `
      <p class="lede">Program ialah fail arahan yang terletak pada cakera. <b>Proses</b> ialah program itu sedang berjalan: dimuatkan ke dalam memori, dengan keadaan sebanyak satu CPU dan kernel menjejakinya.</p>
      <p>Jalankan program yang sama dua kali dan anda mendapat dua proses daripada satu program, masing-masing dengan memorinya sendiri dan tempatnya sendiri dalam kod.</p>
      <p>Proses terdiri daripada:</p>
      <ul>
        <li><b>ruang alamat</b>nya, memori yang boleh dilihatnya. Dalam rajah (ruang mainan ${M.SPACE_KB} KB) <b>kod</b> berada di bawah, kemudian <b>data</b> (pemboleh ubah global), kemudian <b>heap</b>, yang membesar ke atas apabila program memanggil <code>malloc</code>. <b>Tindanan</b> bermula di atas dan membesar ke bawah, satu bingkai bagi setiap panggilan fungsi. Ruang di antaranya bebas;</li>
        <li><b>daftar</b>nya, terutamanya <b>kaunter atur cara</b> (PC: arahan seterusnya) dan <b>penuding tindanan</b> (SP: bahagian atas tindanan);</li>
        <li><b>fail terbuka</b>nya, bernombor dengan integer kecil. Setiap proses bermula dengan 0 (input piawai), 1 (output piawai) dan 2 (ralat piawai).</li>
      </ul>
      <p>Heap dan tindanan membesar ke arah satu sama lain. Dalam rajah masing-masing membesar sebanyak ${M.HEAP_GROW} KB dan kembali; ketika rehat jurang bebas ialah ${M.FREE_KB(s0).toFixed(0)} KB. Ruang alamat 64 bit sebenar begitu besar sehingga kedua-duanya pada dasarnya tidak pernah bertemu; kehabisan memori fizikal berlaku dahulu.</p>
    `,
    cam: { target: [ST.space + 0.6, 2.6, 0], az: -14, el: 12, dist: 34 }, lit: 'p_heap', look: {}, scene: 'sc_space',
    fig: "Ruang alamat",
  },
  {
    kicker: "2.1 · Keadaan", title: "Berjalan, sedia, tersekat", sub: "di mana proses boleh berada",
    body: `
      <p class="lede">Pada satu teras CPU hanya satu proses berjalan pada satu masa. Yang lain sedang menunggu, dan apa yang ditunggu itu penting.</p>
      <ul>
        <li><b>Berjalan:</b> pada CPU, melaksanakan arahan.</li>
        <li><b>Sedia:</b> boleh berjalan sekarang juga, tetapi proses lain memegang CPU.</li>
        <li><b>Tersekat</b> (atau menunggu): tidak boleh berjalan sehingga sesuatu berlaku, biasanya permintaan I/O selesai.</li>
      </ul>
      <p>Rajah mengikuti satu proses melalui peralihannya:</p>
      ${tbl(['from', 'to', 'because'], M.TOUR.filter(([a, b]) => a !== b))}
      <p>Hanya penjadual yang memindahkan proses daripada sedia kepada berjalan. Tersekat bukan masa yang dibazirkan bagi mesin: ketika proses ini menunggu cakera, yang mengambil milisaat, penjadual menjalankan proses yang sedia sebaliknya. Proses tidak pernah pergi terus daripada tersekat kepada berjalan; apabila I/O-nya selesai ia menyertai semula proses yang sedia dan menunggu gilirannya.</p>
      <p>Dua lagi keadaan mengapit hayat proses: sedang dicipta, dan sudah selesai tetapi belum dibersihkan (<b>zombi</b>, halaman 2.4).</p>
    `,
    cam: { target: [ST.states, 0.8, 0], az: -4, el: 42, dist: 34 }, lit: 'p_proc', look: {}, scene: 'sc_states',
    fig: "Keadaan satu proses",
  },
  {
    kicker: "2.2 · Pertukaran konteks", title: "PCB dan pertukaran konteks", sub: "bagaimana proses dijeda dan disambung semula",
    body: `
      <p class="lede">Supaya proses boleh berhenti di tengah-tengah apa sahaja dan kemudian menyambung seolah-olah tiada apa berlaku, kernel mesti menyimpan dengan tepat di mana ia berada.</p>
      <p>Kernel menyimpan <b>blok kawalan proses</b> (PCB) bagi setiap proses. Dalam Linux ia dipanggil <code>task_struct</code>. Ia memuatkan:</p>
      <ul>${M.PCB_FIELDS.map(f => `<li>${f};</li>`).join('')}</ul>
      <p><b>Pertukaran konteks</b> daripada proses A ke proses B berlaku di dalam kernel, selepas gangguan pemasa atau panggilan sistem yang menyekat:</p>
      <ol>
        <li>simpan daftar A (termasuk PC dan SP) ke dalam PCB A;</li>
        <li>tandakan A sebagai sedia (atau tersekat);</li>
        <li>muatkan daftar B yang disimpan daripada PCB B ke dalam CPU, dan tukar ke jadual halaman B;</li>
        <li>kembali daripada kernel: CPU menyambung pada PC B yang disimpan.</li>
      </ol>
      <p>Dalam rajah (nilai daftar andaian), ${M.REGS.join(', ')} A masuk ke dalam PCB-nya, dan daftar B keluar daripada PCB-nya sendiri. B menyambung pada <code>pc = ${M.PCB_B.regs[0]}</code>, arahan di mana ia dihentikan.</p>
      <p>Pertukaran mengambil mikrosaat, tetapi ia murni overhed: tiada program membuat kemajuan semasa ia, dan selepasnya B mendapati cache CPU penuh dengan data A. Itulah satu sebab hirisan masa berukuran milisaat, bukan mikrosaat.</p>
    `,
    cam: { target: [ST.ctx, 2.6, 0], az: -4, el: 12, dist: 40 }, lit: 'p_cpuregs', look: {}, scene: 'sc_ctx',
    fig: "Pertukaran konteks",
  },
  {
    kicker: "2.3 · fork()", title: "Mencipta proses", sub: "fork() dipanggil sekali dan kembali dua kali",
    body: `
      <p class="lede">Pada sistem seperti Unix (Linux, macOS) setiap proses baharu dicipta dengan menyalin proses yang sedia ada.</p>
      ${code(M.FORK_CODE)}
      <p><code>fork()</code> mencipta <b>anak</b> yang merupakan salinan <b>ibu bapa</b>: kod yang sama, salinan memorinya (pemboleh ubah, heap, tindanan), fail terbuka yang sama, dan tempat yang sama dalam program. Kemudian kedua-duanya menyambung daripada pemulangan <code>fork()</code>. Satu-satunya perbezaan ialah apa yang dipulangkannya:</p>
      <ul>
        <li>dalam ibu bapa, ID proses anak (di sini ${M.CHILD});</li>
        <li>dalam anak, 0;</li>
        <li>jika tiada anak dapat dicipta, −1 dalam ibu bapa.</li>
      </ul>
      <p>Jadi <code>if</code> menghantar setiap proses ke jalannya sendiri. Anak menambah 1 pada <b>salinannya</b> bagi <code>x</code> dan mencetak ${M.X0 + 1}; <code>x</code> ibu bapa masih ${M.X0}. Selepas fork mereka tidak berkongsi memori.</p>
      <p>Baris mana yang tercetak dahulu bergantung pada penjadual: kedua-dua susunan ialah output yang betul.</p>
      <p>Setiap fork menggandakan proses yang menjalankan kod selepasnya. Tiga panggilan <code>fork()</code> berturut-turut, masing-masing dibuat oleh setiap proses yang wujud ketika itu, menyebabkan ${M.forks(3)} proses. (Salinan itu lebih murah daripada bunyinya: kernel berkongsi memori dan menyalin halaman hanya apabila satu pihak menulis kepadanya, dipanggil <b>copy-on-write</b>.)</p>
    `,
    cam: { target: [ST.fork - 1.4, 2.4, 0], az: -4, el: 12, dist: 46 }, lit: 'p_child', look: {}, scene: 'sc_fork',
    fig: 'fork()',
  },
  {
    kicker: "2.4 · exec() dan wait()", title: "Menjalankan program baharu", sub: "bagaimana shell menjalankan arahan",
    body: `
      <p class="lede"><code>fork()</code> membuat salinan program yang sama. Untuk menjalankan program yang <b>berbeza</b>, salinan itu menggantikan dirinya.</p>
      <p><code>exec()</code> (pada Linux panggilan sistem <code>execve</code>, di belakang fungsi pustaka seperti <code>execvp</code>) memuatkan program baharu ke dalam proses yang memanggil: kod baharu, data baharu, heap dan tindanan yang segar. ID proses kekal sama dan fail terbuka kekal terbuka. Jika berjaya, ia <b>tidak pernah kembali</b>: kod yang memanggilnya sudah tiada.</p>
      <p><code>wait()</code> (atau <code>waitpid</code>) menyekat ibu bapa sehingga anak selesai, dan mengutip <b>status keluar</b>nya. Shell menjalankan setiap arahan dengan cara ini:</p>
      ${code(M.SHELL)}
      <ol>${M.EXEC_STEPS.map(s => `<li>${s[0].toUpperCase() + s.slice(1)}.</li>`).join('')}</ol>
      <p>Anak yang telah keluar tetapi belum ditunggu ialah <b>zombi</b>: memorinya dibebaskan, tetapi PCB-nya kekal supaya ibu bapa boleh membaca status keluarnya. Jika ibu bapa keluar dahulu, anak yatim itu diambil (oleh init, PID 1, atau “subreaper” yang ditetapkan), yang menunggunya.</p>
      <p>Memisahkan fork dan exec membolehkan shell menyediakan anak di antara kedua-duanya, contohnya mengarahkan output piawainya ke fail (<code>ls &gt; out.txt</code>) atau ke paip.</p>
    `,
    cam: { target: [ST.exec - 1.4, 2.2, 0], az: -4, el: 12, dist: 46 }, lit: 'p_lschild', look: {}, scene: 'sc_exec',
    fig: "fork, exec, wait",
  },
  {
    kicker: "2.5 · Paip", title: "Proses berkomunikasi", sub: "ls | wc -l",
    body: `
      <p class="lede">Proses tidak berkongsi memori, jadi untuk bekerjasama mereka meminta kernel membawa data di antara mereka. Cara paling mudah ialah <b>paip</b> (pipe).</p>
      <p>Paip ialah penimbal dalam kernel dengan hujung tulis dan hujung baca. Shell menjalankan <code>ls | wc -l</code> dengan mencipta paip, melakukan fork dua kali, mengarahkan output piawai <code>ls</code> ke hujung tulis dan input piawai <code>wc</code> ke hujung baca, kemudian melakukan exec bagi setiap program. Tiada program yang tahu; setiap satu hanya menulis atau membaca seperti biasa.</p>
      <ul>
        <li>Jika paip <b>penuh</b>, penulis tersekat sehingga pembaca mengambil sebahagian keluar.</li>
        <li>Jika paip <b>kosong</b>, pembaca tersekat sehingga penulis memasukkan sebahagian.</li>
        <li>Apabila setiap hujung tulis ditutup, bacaan paip kosong memulangkan 0: hujung fail. Beginilah <code>wc</code> tahu untuk mencetak kiraannya.</li>
      </ul>
      <p>Pada Linux paip memuatkan ${M.PIPE_BYTES.toLocaleString('en-US')} bait secara lalai (${M.PIPE_PAGES} halaman ${M.PAGE.toLocaleString('en-US')} bait). Dalam rajah (${M.SLOTS} slot) <code>ls</code> menulis lebih pantas daripada <code>wc</code> membaca, jadi paip penuh dan <code>ls</code> tersekat; kemudian ia dikosongkan, dan <code>wc</code> menunggu pada paip kosong.</p>
      <p>Penyekatan melakukan penyelarasan secara percuma: proses yang lebih pantas dijeda, bukan berputar, dan penjadual menjalankan sesuatu yang lain. Bab 5 membina jenis penimbal terhad yang sama daripada kunci dan pemboleh ubah syarat.</p>
    `,
    cam: { target: [ST.pipe, 1.2, 0], az: -4, el: 22, dist: 44 }, lit: 'p_pipebuf', look: {}, scene: 'sc_pipe',
    fig: "Paip",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_space: { text: "Ruang alamat proses: setiap alamat yang boleh digunakannya. Kod dan data bersaiz tetap; heap dan tindanan berubah.", facts: s => { const p = M.spaceAt(at(s, 'k_space')); return [['size', `${M.SPACE_KB} KB (mainan)`], ["jurang bebas", `${(p.stack - p.heap).toFixed(1)} KB`]]; } },
  p_heap: { text: "Heap: memori yang diminta program semasa larian (malloc, new). Ia membesar ke arah alamat lebih tinggi.", facts: s => [["atas heap", `${M.spaceAt(at(s, 'k_space')).heap.toFixed(1)} KB`]] },
  p_stack: { text: "Tindanan: satu bingkai bagi setiap panggilan fungsi (pembolehubah setempat, alamat pulangan). Ia membesar ke arah alamat lebih rendah.", facts: s => [["atas tindanan", `${M.spaceAt(at(s, 'k_space')).stack.toFixed(1)} KB`]] },
  p_regs: { text: "Daftar CPU dimiliki oleh mana-mana proses yang berjalan. PC menunjuk ke arahan seterusnya, SP ke bahagian atas tindanan.", facts: () => [['PC', "ke dalam kod"], ['SP', "ke dalam tindanan"]] },
  p_files: { text: "Fail terbuka, dinomborkan dari 0. Setiap proses bermula dengan input piawai, output dan ralat.", facts: () => [['0', 'stdin'], ['1', 'stdout'], ['2', 'stderr']] },
  p_nodes: { text: "Tiga keadaan. Satu proses setiap teras sedang berjalan; yang sedia menunggu CPU; yang tersekat menunggu satu peristiwa.", facts: s => [['now', M.statesAt(at(s, 'k_states')).at]] },
  p_edges: { text: "Dijadualkan dan didahului ialah tindakan penjadual; tersekat dan I/O selesai mengikut permintaan program dan gangguan peranti.", facts: () => [["tersekat → berjalan", "tidak pernah terus"]] },
  p_proc: { text: "Satu proses dalam lawatannya melalui keadaan.", facts: s => { const p = M.statesAt(at(s, 'k_states')); return [["keadaannya", p.at], ['why', M.TOUR[p.k][2]]]; } },
  p_cpuregs: { text: "Daftar CPU: semasa pertukaran ia disimpan ke satu PCB dan dimuatkan daripada yang lain.", facts: s => { const c = M.ctxAt(at(s, 'k_ctx')); return [['phase', c.load > 0.5 ? 'loaded' : c.save > 0.5 ? "disimpan, dimuatkan" : 'saving']]; } },
  p_pcbA: { text: "Blok kawalan proses: segala yang diperlukan kernel untuk menjeda proses ini dan menyambungnya semula kemudian.", facts: () => M.PCB_FIELDS.slice(0, 4).map((f, i) => [i + 1, f]) },
  p_pcbB: { text: "PCB proses B memuatkan daftar yang disimpan apabila B dihentikan kali terakhir.", facts: () => [['pid', M.PCB_B.pid], ["pc tersimpan", M.PCB_B.regs[0]]] },
  p_forkcode: { text: "Satu panggilan fork(), dua pemulangan: if menghantar ibu bapa dan anak ke jalan masing-masing.", facts: () => [["dalam ibu bapa", `fork() = ${M.CHILD}`], ["dalam anak", "fork() = 0"]] },
  p_parent: { text: "Ibu bapa menyambung selepas fork() dengan PID anak.", facts: () => [['PID', M.PARENT], ['x', M.X0]] },
  p_child: { text: "Anak: salinan memori, fail dan kedudukan ibu bapa, dengan PID sendiri. Perubahannya tidak sampai kepada ibu bapa.", facts: s => [['PID', M.CHILD], ['x', M.forkAt(at(s, 'k_fork')).child > 0.5 ? M.X0 + 1 : M.X0]] },
  p_shell: { text: "Shell: baca arahan, fork, exec dalam anak, tunggu, ulang.", facts: s => [['step', M.EXEC_STEPS[M.execAt(at(s, 'k_exec')).k]]] },
  p_lschild: { text: "Anak: PID yang sama sebelum dan selepas exec, tetapi program yang berbeza.", facts: s => [['program', M.execAt(at(s, 'k_exec')).k >= 1 ? 'ls' : "shell (salinan)"]] },
  p_zombie: { text: "Zombi hanya menyimpan status keluarnya sehingga ibu bapanya menunggunya.", facts: () => [["dituai oleh", "wait / waitpid"], ["anak yatim diambil oleh", "init (PID 1) atau subreaper"]] },
  p_writer: { text: "ls menulis senarai failnya ke output piawai, yang disambungkan shell ke paip.", facts: s => [["keadaannya", M.pipeAt(at(s, 'k_pipe')).full ? "tersekat: paip penuh" : 'writing']] },
  p_reader: { text: "wc -l membaca input piawai, disambungkan ke paip, dan mengira baris sehingga hujung fail.", facts: s => [["keadaannya", M.pipeAt(at(s, 'k_pipe')).empty ? "tersekat: paip kosong" : 'reading']] },
  p_pipebuf: { text: "Paip: penimbal terhad dalam kernel. Penuh menyekat penulis; kosong menyekat pembaca.", facts: s => [["lalai Linux", `${M.PIPE_BYTES.toLocaleString('en-US')} bytes`], ['figure', `${Math.round(M.pipeAt(at(s, 'k_pipe')).fill)} daripada ${M.SLOTS} slot`]] },
};
