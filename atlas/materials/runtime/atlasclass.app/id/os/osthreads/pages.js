// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Konkurensi", sub: "thread: beberapa alur kendali dalam satu proses",
    body: `
      <p class="lede">Server web menangani ribuan permintaan sekaligus; game mensimulasikan fisika sambil menggambar. Satu cara melakukan beberapa hal sekaligus adalah memakai beberapa proses. Sering kali lebih baik memakai beberapa <b>thread</b> di dalam satu proses.</p>
      <p>Thread adalah satu alur kendali: program counter, register, dan stack miliknya sendiri. Thread-thread dalam satu proses berbagi segala hal lainnya:</p>
      ${tbl(["dibagi oleh semua thread", "milik masing-masing thread"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>Pembagian itulah intinya. Thread bertukar data hanya dengan membaca dan menulis variabel yang sama, tanpa kernel di antaranya, dan pada mesin dengan beberapa inti mereka benar-benar berjalan pada waktu yang sama (pada gambar, satu per inti).</p>
      <p>Itu juga bahayanya. Saat dua thread memakai data yang sama pada waktu yang sama, hasilnya dapat bergantung pada bagaimana persisnya instruksi mereka saling menyisip, sesuatu yang tidak dikendalikan programmer maupun program: penjadwal dapat berpindah thread setelah instruksi mana pun.</p>
      <p>Di Linux dan macOS, program membuat thread dengan POSIX threads (<code>pthread_create</code>); thread selesai dan diambil dengan <code>pthread_join</code>, mirip proses anak dengan <code>wait</code>.</p>`,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "Dua thread, satu ruang alamat",
  },
  {
    kicker: "5.1 · Race", title: "Kondisi balapan (race condition)", sub: "counter = counter + 1 adalah tiga instruksi",
    body: `
      <p class="lede">Dua thread masing-masing menambah 1 pada counter bersama. Awalnya ${M.START}. Seharusnya berakhir pada ${M.WANT}.</p>
      <p>Pada x86, compiler mengubah <code>counter = counter + 1</code> menjadi tiga instruksi: muat counter ke register, tambah 1, simpan kembali.</p>
      ${code(M.ASM)}
      <p>Gambar menjalankan satu penyisipan. Thread 1 dikeluarkan (interupsi timer) setelah add, sebelum store-nya:</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>Kedua thread membaca ${M.START}, keduanya menghitung ${M.START + 1}, keduanya menyimpan ${M.START + 1}. Counter berakhir di ${M.FINAL}: satu pembaruan hilang.</p>
      <p>Inilah <b>kondisi balapan (race condition)</b>: hasilnya bergantung pada waktu. Kode yang menyentuh counter bersama adalah <b>bagian kritis (critical section)</b>, dan ia membutuhkan <b>saling eksklusif (mutual exclusion)</b>: paling banyak satu thread di dalam pada satu waktu.</p>
      <p>Jalankan dua thread yang masing-masing menambah 1 sejuta kali dan totalnya sering jauh di bawah ${n(2 * M.LOOP)}, dan berbeda setiap kali dijalankan. Bug yang hanya muncul kadang-kadang, dan hilang di bawah debugger, adalah ciri khas race.</p>`,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "Pembaruan yang hilang",
  },
  {
    kicker: "5.2 · Kunci", title: "Kunci (lock)", sub: "satu thread di bagian kritis",
    body: `
      <p class="lede"><b>Kunci</b> (lock, atau mutex) adalah variabel yang bebas atau dipegang. Thread memanggil <code>lock()</code> sebelum bagian kritisnya dan <code>unlock()</code> sesudahnya; selagi satu thread memegangnya, thread lain yang memanggil <code>lock()</code> menunggu.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // bagian kritis", 'pthread_mutex_unlock(&m);'])}
      <p>Kunci tidak bisa dibangun hanya dari load dan store biasa: “periksa flag, lalu setel” itu sendiri adalah race, karena dua thread bisa sama-sama melihatnya bebas. Perangkat keras menyediakan instruksi <b>atomik</b> yang membaca dan menulis dalam satu langkah yang tak terbagi. <b>Test-and-set</b> (pertukaran atomik, <code>xchg</code> pada x86) menyimpan nilai baru dan mengembalikan nilai lama:</p>
      ${code(M.TAS)}
      <p>Jika <code>TestAndSet</code> mengembalikan 0, kunci bebas dan thread ini sekarang memegangnya. Jika mengembalikan 1, orang lain memegangnya, dan thread mencoba lagi. Pada gambar thread A memegang kunci; B tiba dan <b>berputar</b> (spin); saat A membuka kunci, test-and-set B berikutnya berhasil masuk.</p>
      <p>Spin lock benar tetapi dapat menyia-nyiakan seluruh jatah waktu untuk berputar, terutama pada satu inti, tempat pemegangnya bahkan tidak bisa berjalan untuk melepasnya. Mutex sungguhan berputar sebentar, lalu meminta kernel menidurkan thread sampai kunci bebas (di Linux dengan panggilan sistem <code>futex</code>).</p>
      <p>Kunci yang baik memberi saling eksklusif, <b>keadilan (fairness)</b> (tak ada thread yang menunggu selamanya), dan overhead rendah.</p>`,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "Sebuah spin lock",
  },
  {
    kicker: "5.3 · Variabel kondisi", title: "Menunggu sebuah kondisi", sub: "bounded buffer",
    body: `
      <p class="lede">Kunci mencegah thread berjalan pada saat yang sama. Sering kali thread juga perlu menunggu sampai sesuatu benar: buffer punya ruang, data sudah tiba.</p>
      <p>Kasus klasiknya adalah <b>bounded buffer</b>, masalah produsen–konsumen: satu thread memasukkan item ke buffer berukuran tetap (${M.SLOTS} slot pada gambar), thread lain mengambilnya. Pipe (bab 2) adalah salah satunya.</p>
      <p><b>Variabel kondisi</b> adalah antrean thread yang tidur. <code>wait(&amp;cv, &amp;m)</code> melepas kunci <code>m</code> dan tidur, secara atomik, lalu mengambil kunci lagi sebelum kembali; <code>signal(&amp;cv)</code> membangunkan satu thread yang tidur. Dengan dua variabel, <code>notFull</code> dan <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> adalah bayangan cerminnya: tunggu pada <code>notEmpty</code> selama <code>count == 0</code>, ambil satu item, signal <code>notFull</code>.</p>
      <p>Dua aturan yang diikuti setiap versi yang benar:</p>
      <ul>
        <li><b>Pegang kunci</b> saat memeriksa dan mengubah <code>count</code>; kondisinya juga data bersama.</li>
        <li><b>Periksa dalam <code>while</code>, bukan <code>if</code>.</b> Sebuah signal hanya menyatakan kondisi itu benar pada suatu saat. Ketika thread yang dibangunkan memegang kunci lagi, thread lain mungkin sudah mengambil slotnya, jadi ia harus memeriksa lagi.</li>
      </ul>
      <p>Pada gambar produsen mengisi buffer dan tidur pada <code>notFull</code>; konsumen menguras buffer, memberi signal sambil berjalan, dan tidur pada <code>notEmpty</code> saat buffer kosong. Thread yang tidur tidak memakai CPU, tidak seperti thread yang berputar.</p>`,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "Sebuah bounded buffer",
  },
  {
    kicker: "5.4 · Semafor", title: "Semafor", sub: "sebuah penghitung yang dapat membuat thread menunggu",
    body: `
      <p class="lede"><b>Semafor</b> Dijkstra (1960-an) mengemas kunci dan kondisi ke dalam satu bilangan bulat dengan dua operasi.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (P milik Dijkstra): kurangi <code>s</code>; jika sekarang negatif, tidur.</li>
        <li><code>sem_post(&amp;s)</code> (V): tambah <code>s</code>; jika ada thread yang tidur, bangunkan satu.</li>
      </ul>
      <p>Nilai awalnya menunjukkan kegunaannya:</p>
      ${tbl(["mulai dari", 'use', "artinya"], [['1', "sebuah kunci", "satu thread masuk pada satu waktu"], ['0', 'ordering', "menunggu sampai thread lain melakukan post: “B setelah A”"], ['N', "N sumber daya", "paling banyak N thread memakainya sekaligus"]])}
      <p>Pada gambar semafor mulai dari ${M.SEM0}, mewakili ${M.SEM0} koneksi basis data, dan ${M.WORKERS} thread tiba satu per langkah waktu, masing-masing memegang koneksi selama ${M.HOLD} langkah. ${M.SEM0} yang pertama langsung masuk. Thread ke-4 dan ke-5 terblokir di <code>sem_wait</code> sampai sebuah <code>sem_post</code> membebaskan koneksi:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["mendapat koneksi", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>Bounded buffer dapat ditulis dengan tiga semafor: <code>empty</code> (mulai ${M.SLOTS}, slot kosong), <code>full</code> (mulai 0, slot terisi), dan sebuah kunci (mulai 1).</p>`,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "Semafor bernilai tiga",
  },
  {
    kicker: "5.5 · Deadlock", title: "Deadlock", sub: "semua menunggu semua",
    body: `
      <p class="lede">Thread 1 memegang kunci L1 dan menginginkan L2. Thread 2 memegang L2 dan menginginkan L1. Tak satu pun bisa bergerak, selamanya.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>Ini hanya terjadi pada penyisipan yang tidak beruntung: jika thread 1 mengambil kedua kunci sebelum thread 2 mulai, semuanya baik-baik saja. Itu membuat deadlock jarang muncul saat pengujian dan nyata di produksi.</p>
      <p>Coffman, Elphick, dan Shoshani (1971) menunjukkan bahwa deadlock membutuhkan keempat hal ini sekaligus:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>Jadi menghilangkan salah satunya mencegahnya. Sasaran paling praktis adalah yang keempat: susun kunci dalam <b>urutan total</b> dan buat setiap thread mengambilnya menurut urutan itu. Pada paruh kedua gambar kedua thread mengunci L1 lebih dulu; thread 2 cukup menunggu L1, thread 1 mendapat keduanya, selesai dan melepasnya, dan tidak ada siklus yang terbentuk. (Program besar mengurutkan kunci dengan aturan, misalnya menurut alamat memorinya.)</p>
      <p>Obat lain: ambil semua kunci sekaligus di bawah satu kunci lagi (memutus hold-and-wait), atau pakai <code>trylock</code> dan mundur, melepas yang dipegang jika kunci berikutnya sibuk (memutus no-preemption, dengan risiko <b>livelock</b>: thread yang terus mundur serempak). Sebagian sistem malah mendeteksi siklus dan memulihkan diri, misalnya basis data yang membatalkan satu transaksi.</p>`,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "Sebuah deadlock, dan perbaikannya",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "Kode, variabel global, heap, dan berkas terbuka dibagi oleh setiap thread dalam proses.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "Setiap thread punya stack sendiri untuk panggilan dan variabel lokalnya.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "Dua thread, di sini pada dua inti, masing-masing dengan program counter dan register sendiri.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "Penambahan oleh thread 1: load, add, store.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "Penambahan oleh thread 2: tiga instruksi yang sama.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "Counter bersama. Setiap thread memuatnya sebelum yang lain menyimpan, sehingga satu penambahan hilang.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["seharusnya", M.WANT]]; } },
  p_csec: { text: "Bagian kritis: hanya pemegang kunci yang boleh berada di dalamnya.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "Flag kunci. Test-and-set membacanya dan menyetelnya ke 1 dalam satu langkah atomik.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "Spin lock: berputar pada test-and-set sampai mengembalikan 0.", facts: () => [["instruksi x86", 'xchg']] },
  p_buffer: { text: "Bounded buffer: count menyatakan berapa slot yang penuh.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "Produsen tidur pada notFull selama buffer penuh.", facts: s => [["statusnya", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "Konsumen tidur pada notEmpty selama buffer kosong.", facts: s => [["statusnya", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): wait berada dalam loop while, di bawah kunci.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "Nilai semafor: koneksi yang bebas. sem_wait mengambil satu atau terblokir; sem_post mengembalikan satu.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "Lima thread berbagi tiga koneksi: dua harus menunggu.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "Dua kunci, masing-masing dipegang paling banyak satu thread.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "Dua thread, masing-masing membutuhkan kedua kunci.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "keduanya L1 lebih dulu" : 'opposite']] },
  p_cycle: { text: "Memegang dan menunggu. Siklus di antaranya adalah deadlock.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
