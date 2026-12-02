// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const code = lines => `<pre class="code">${lines.map(l => l.replace(/&/g, '&amp;').replace(/</g, '&lt;')).join('\n')}</pre>`;
const n = x => x.toLocaleString('en-US');

export const PAGES = [
  {
    kicker: "Bab 5", title: "Keselarasan", sub: "bebenang: beberapa aliran kawalan dalam satu proses",
    body: `
      <p class="lede">Pelayan web mengendalikan beribu-ribu permintaan serentak; permainan mensimulasikan fizik semasa melukis. Satu cara melakukan beberapa perkara serentak ialah beberapa proses. Selalunya lebih baik mempunyai beberapa <b>bebenang</b> (thread) dalam satu proses.</p>
      <p>Bebenang ialah aliran kawalan: kaunter atur cara, daftar dan tindanannya sendiri. Bebenang sesebuah proses berkongsi segala yang lain:</p>
      ${tbl(["dikongsi oleh semua bebenang", "milik setiap bebenang sendiri"], [[M.SHARED.join(', '), M.OWN.join(', ')]])}
      <p>Perkongsian itulah intinya. Bebenang bertukar data hanya dengan membaca dan menulis pemboleh ubah yang sama, tanpa kernel di antaranya, dan pada mesin dengan beberapa teras mereka benar-benar berjalan pada masa yang sama (dalam rajah, satu setiap teras).</p>
      <p>Ia juga bahayanya. Apabila dua bebenang menggunakan data yang sama pada masa yang sama, hasilnya boleh bergantung pada bagaimana tepatnya arahan mereka berselang-seli, sesuatu yang tidak dikawal oleh pengaturcara mahupun program: penjadual boleh menukar bebenang selepas mana-mana arahan.</p>
      <p>Pada Linux dan macOS, program mencipta bebenang dengan POSIX threads (<code>pthread_create</code>); bebenang selesai dan dikutip dengan <code>pthread_join</code>, seperti proses anak dengan <code>wait</code>.</p>
    `,
    cam: { target: [ST.threads + 0.8, 2.4, 0], az: -18, el: 14, dist: 32 }, lit: 'p_stacks', look: {}, scene: 'sc_threads',
    fig: "Dua bebenang, satu ruang alamat",
  },
  {
    kicker: "5.1 · Keadaan perlumbaan", title: "Keadaan perlumbaan (race condition)", sub: "counter = counter + 1 ialah tiga arahan",
    body: `
      <p class="lede">Dua bebenang masing-masing menambah 1 pada kaunter kongsi. Ia bermula pada ${M.START}. Ia sepatutnya berakhir pada ${M.WANT}.</p>
      <p>Pada x86 pengkompil menukar <code>counter = counter + 1</code> kepada tiga arahan: muatkan kaunter ke dalam daftar, tambah 1, simpan semula.</p>
      ${code(M.ASM)}
      <p>Rajah menjalankan satu selang-seli. Bebenang 1 ditukar keluar (gangguan pemasa) selepas tambahannya, sebelum simpanannya:</p>
      ${tbl(['step', 'thread', 'instruction', "eax (1)", "eax (2)", 'counter'], M.STEPS.map((st, i) => [i + 1, st.th, `<code>${M.ASM[st.ins]}</code>`, st.eax1 ?? '—', st.eax2 ?? '—', st.mem]))}
      <p>Kedua-dua bebenang membaca ${M.START}, kedua-duanya mengira ${M.START + 1}, kedua-duanya menyimpan ${M.START + 1}. Kaunter berakhir pada ${M.FINAL}: satu kemas kini hilang.</p>
      <p>Ini ialah <b>keadaan perlumbaan</b>: hasilnya bergantung pada masa. Kod yang menyentuh kaunter kongsi ialah <b>bahagian kritikal</b>, dan ia memerlukan <b>pengecualian bersama</b>: paling banyak satu bebenang di dalam pada satu masa.</p>
      <p>Jalankan dua bebenang yang masing-masing menambah 1 sejuta kali dan jumlahnya selalunya jauh di bawah ${n(2 * M.LOOP)}, dan berbeza pada setiap larian. Pepijat yang muncul hanya kadangkala, dan hilang di bawah penyahpepijat, ialah ciri keadaan perlumbaan.</p>
    `,
    cam: { target: [ST.race - 2.0, 2.2, 0], az: -4, el: 10, dist: 42 }, lit: 'p_counter', look: {}, scene: 'sc_race',
    fig: "Kemas kini hilang",
  },
  {
    kicker: "5.2 · Kunci", title: "Kunci", sub: "satu bebenang dalam bahagian kritikal",
    body: `
      <p class="lede"><b>Kunci</b> (atau mutex) ialah pemboleh ubah yang sama ada bebas atau dipegang. Bebenang memanggil <code>lock()</code> sebelum bahagian kritikalnya dan <code>unlock()</code> selepasnya; semasa satu bebenang memegangnya, mana-mana yang lain yang memanggil <code>lock()</code> menunggu.</p>
      ${code(['pthread_mutex_lock(&m);', "counter = counter + 1;    // the critical section", 'pthread_mutex_unlock(&m);'])}
      <p>Kunci tidak boleh dibina daripada muatan dan simpanan biasa sahaja: “semak bendera, kemudian tetapkannya” itu sendiri ialah perlumbaan, kerana dua bebenang boleh melihatnya bebas. Perkakasan membekalkan arahan <b>atom</b> yang membaca dan menulis dalam satu langkah tidak boleh bahagi. <b>Test-and-set</b> (pertukaran atom, <code>xchg</code> pada x86) menyimpan nilai baharu dan memulangkan yang lama:</p>
      ${code(M.TAS)}
      <p>Jika <code>TestAndSet</code> memulangkan 0, kunci itu bebas dan bebenang ini kini memegangnya. Jika ia memulangkan 1, orang lain memegangnya, dan bebenang mencuba lagi. Dalam rajah bebenang A memegang kunci; B tiba dan <b>berputar</b>; apabila A membuka kunci, test-and-set B yang seterusnya masuk.</p>
      <p>Kunci putar betul tetapi boleh membazirkan seluruh hirisan masa berputar, terutamanya pada satu teras, di mana pemegang tidak dapat berjalan untuk melepaskannya. Mutex sebenar berputar sebentar, kemudian meminta kernel menidurkan bebenang sehingga kunci bebas (pada Linux dengan panggilan sistem <code>futex</code>).</p>
      <p>Kunci yang baik memberikan pengecualian bersama, <b>keadilan</b> (tiada bebenang menunggu selama-lamanya) dan overhed rendah.</p>
    `,
    cam: { target: [ST.lock - 1.8, 3.0, 0], az: -6, el: 8, dist: 42 }, lit: 'p_lockflag', look: {}, scene: 'sc_lock',
    fig: "Kunci putar",
  },
  {
    kicker: "5.3 · Pemboleh ubah syarat", title: "Menunggu satu syarat", sub: "penimbal terhad",
    body: `
      <p class="lede">Kunci menghalang bebenang daripada berjalan serentak. Selalunya bebenang juga perlu menunggu sehingga sesuatu benar: penimbal ada ruang, data telah tiba.</p>
      <p>Kes klasik ialah <b>penimbal terhad</b>, masalah penghasil–pengguna: satu bebenang meletakkan item ke dalam penimbal bersaiz tetap (${M.SLOTS} slot dalam rajah), satu lagi mengambilnya keluar. Paip (bab 2) ialah salah satunya.</p>
      <p><b>Pemboleh ubah syarat</b> (condition variable) ialah baris gilir bebenang yang tidur. <code>wait(&amp;cv, &amp;m)</code> melepaskan kunci <code>m</code> dan tidur, secara atom, dan memperoleh semula kunci sebelum ia kembali; <code>signal(&amp;cv)</code> membangunkan satu bebenang yang tidur. Dengan dua daripadanya, <code>notFull</code> dan <code>notEmpty</code>:</p>
      ${code(M.PC_CODE)}
      <p><code>get()</code> ialah imej cerminnya: tunggu pada <code>notEmpty</code> semasa <code>count == 0</code>, ambil item, isyaratkan <code>notFull</code>.</p>
      <p>Dua peraturan yang diikuti setiap versi yang betul:</p>
      <ul>
        <li><b>Pegang kunci</b> semasa menyemak dan mengubah <code>count</code>; syarat itu juga data kongsi.</li>
        <li><b>Semak dalam <code>while</code>, bukan <code>if</code>.</b> Isyarat hanya mengatakan syarat itu benar pada suatu ketika. Pada masa bebenang yang dibangunkan memperoleh kunci semula, bebenang lain mungkin telah mengambil slot itu, jadi ia mesti menyemak lagi.</li>
      </ul>
      <p>Dalam rajah penghasil memenuhi penimbal dan tidur pada <code>notFull</code>; pengguna mengosongkannya, memberi isyarat semasa berjalan, dan tidur pada <code>notEmpty</code> apabila ia kosong. Bebenang yang tidur tidak menggunakan CPU, tidak seperti yang berputar.</p>
    `,
    cam: { target: [ST.cv, 2.2, 0], az: -4, el: 12, dist: 36 }, lit: 'p_buffer', look: {}, scene: 'sc_cv',
    fig: "Penimbal terhad",
  },
  {
    kicker: "5.4 · Semafor", title: "Semafor", sub: "pembilang yang boleh membuat bebenang menunggu",
    body: `
      <p class="lede"><b>Semafor</b> Dijkstra (1960-an) memuatkan kunci dan syarat ke dalam satu integer dengan dua operasi.</p>
      <ul>
        <li><code>sem_wait(&amp;s)</code> (P Dijkstra): kurangkan <code>s</code>; jika ia kini negatif, tidur.</li>
        <li><code>sem_post(&amp;s)</code> (V): tambah <code>s</code>; jika ada bebenang yang tidur, bangunkan satu.</li>
      </ul>
      <p>Nilai permulaannya menyatakan kegunaannya:</p>
      ${tbl(["bermula pada", 'use', "bermakna"], [['1', "kunci", "satu bebenang pada satu masa"], ['0', 'ordering', "tunggu sehingga bebenang lain menghantar: “B selepas A”"], ['N', "N sumber", "paling banyak N bebenang menggunakannya serentak"]])}
      <p>Dalam rajah semafor bermula pada ${M.SEM0}, mewakili ${M.SEM0} sambungan pangkalan data, dan ${M.WORKERS} bebenang tiba satu setiap langkah masa, masing-masing memegang sambungan selama ${M.HOLD} langkah. ${M.SEM0} yang pertama masuk serta-merta. Yang ke-4 dan ke-5 tersekat dalam <code>sem_wait</code> sehingga <code>sem_post</code> membebaskan sambungan:</p>
      ${tbl(['thread', ...Array.from({ length: M.WORKERS }, (_, i) => i + 1)], [['arrives', ...M.SEMT.start.map((_, i) => i)], ["mendapat sambungan", ...M.SEMT.start], ['waits', ...M.SEMT.start.map((b, i) => b - i)]])}
      <p>Penimbal terhad boleh ditulis dengan tiga semafor: <code>empty</code> (mula ${M.SLOTS}, slot bebas), <code>full</code> (mula 0, slot terisi) dan kunci (mula 1).</p>
    `,
    cam: { target: [ST.sem - 1.6, 2.8, 0], az: -3, el: 8, dist: 44 }, lit: 'p_semval', look: {}, scene: 'sc_sem',
    fig: "Semafor tiga",
  },
  {
    kicker: "5.5 · Kebuntuan", title: "Kebuntuan (deadlock)", sub: "semua orang menunggu semua orang",
    body: `
      <p class="lede">Bebenang 1 memegang kunci L1 dan mahu L2. Bebenang 2 memegang L2 dan mahu L1. Kedua-duanya tidak boleh bergerak, selama-lamanya.</p>
      ${code(M.DEAD_CODE.flat())}
      <p>Ini hanya berlaku dengan selang-seli yang malang: jika bebenang 1 mengambil kedua-dua kunci sebelum bebenang 2 bermula, semuanya baik. Itu menjadikan kebuntuan jarang dalam ujian dan nyata dalam pengeluaran.</p>
      <p>Coffman, Elphick dan Shoshani (1971) menunjukkan bahawa kebuntuan memerlukan keempat-empat ini serentak:</p>
      ${tbl(['condition', 'meaning'], M.COFFMAN)}
      <p>Jadi membuang mana-mana satu mencegahnya. Sasaran paling praktikal ialah yang keempat: letakkan kunci dalam <b>susunan penuh</b> dan buat setiap bebenang mengambilnya mengikut susunan itu. Dalam separuh kedua rajah kedua-dua bebenang mengunci L1 dahulu; bebenang 2 hanya menunggu L1, bebenang 1 mendapat kedua-duanya, selesai dan melepaskannya, dan tiada kitaran boleh terbentuk. (Program besar menyusun kunci mengikut peraturan, contohnya mengikut alamat memorinya.)</p>
      <p>Penyelesaian lain: ambil semua kunci serentak di bawah satu lagi kunci (memecahkan pegang-dan-tunggu), atau gunakan <code>trylock</code> dan berundur, melepaskan apa yang dipegang jika kunci seterusnya sibuk (memecahkan tiada-pendahuluan, dengan risiko <b>livelock</b>: bebenang yang terus berundur serentak). Sesetengah sistem sebaliknya mengesan kitaran dan memulihkan, contohnya pangkalan data menggugurkan satu transaksi.</p>
    `,
    cam: { target: [ST.dead - 1.0, 1.6, 0], az: -4, el: 34, dist: 34 }, lit: 'p_cycle', look: {}, scene: 'sc_dead',
    fig: "Kebuntuan, dan pembetulannya",
  },
];

const at = (s, k) => M.T(s, k);
export const PLATES = {
  p_shared: { text: "Kod, global, heap dan fail terbuka dikongsi oleh setiap bebenang proses.", facts: () => M.SHARED.map((x, i) => [i + 1, x]) },
  p_stacks: { text: "Setiap bebenang mempunyai tindanan sendiri untuk panggilan dan pemboleh ubah setempatnya.", facts: () => [['threads', 2], ['stacks', 2]] },
  p_twopcs: { text: "Dua bebenang, di sini pada dua teras, masing-masing dengan kaunter atur cara dan daftarnya sendiri.", facts: () => M.OWN.map((x, i) => [i + 1, x]) },
  p_t1: { text: "Penokokan bebenang 1: muat, tambah, simpan.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax1 ?? '—']]; } },
  p_t2: { text: "Penokokan bebenang 2: tiga arahan yang sama.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; const st = M.STEPS[k - 1]; return [['eax', st?.eax2 ?? '—']]; } },
  p_counter: { text: "Kaunter kongsi. Setiap bebenang memuatkannya sebelum yang lain menyimpan, jadi satu penokokan hilang.", facts: s => { const k = M.raceAt(at(s, 'k_race')).k; return [['value', k ? M.STEPS[k - 1].mem : M.START], ["sepatutnya", M.WANT]]; } },
  p_csec: { text: "Bahagian kritikal: hanya pemegang kunci boleh berada di dalam.", facts: s => [['inside', M.holder(M.lockAt(at(s, 'k_lock'))) ?? 'nobody']] },
  p_lockflag: { text: "Bendera kunci. Test-and-set membacanya dan menetapkannya kepada 1 dalam satu langkah atom.", facts: s => [['flag', M.holder(M.lockAt(at(s, 'k_lock'))) ? 1 : 0]] },
  p_tascode: { text: "Kunci putar: gelung pada test-and-set sehingga ia memulangkan 0.", facts: () => [["arahan x86", 'xchg']] },
  p_buffer: { text: "Penimbal terhad: count menyatakan berapa slot penuh.", facts: s => [['count', Math.round(M.cvAt(at(s, 'k_cv')).n)], ['slots', M.SLOTS]] },
  p_producer: { text: "Penghasil tidur pada notFull semasa penimbal penuh.", facts: s => [["keadaannya", M.cvAt(at(s, 'k_cv')).full ? 'asleep' : 'producing']] },
  p_consumer: { text: "Pengguna tidur pada notEmpty semasa penimbal kosong.", facts: s => [["keadaannya", M.cvAt(at(s, 'k_cv')).empty ? 'asleep' : 'consuming']] },
  p_putcode: { text: "put(): wait berada dalam gelung while, di bawah kunci.", facts: () => [['wakes', 'notEmpty']] },
  p_semval: { text: "Nilai semafor: sambungan bebas. sem_wait mengambil satu atau tersekat; sem_post memulangkan satu.", facts: s => [['value', M.semValue(M.semAt(at(s, 'k_sem')).beat)]] },
  p_workers: { text: "Lima bebenang berkongsi tiga sambungan: dua mesti menunggu.", facts: () => M.SEMT.start.map((b, i) => [`thread ${i + 1}`, `waits ${b - i}`]) },
  p_locks: { text: "Dua kunci, masing-masing dipegang oleh paling banyak satu bebenang.", facts: () => [['locks', 2]] },
  p_dthreads: { text: "Dua bebenang, masing-masing memerlukan kedua-dua kunci.", facts: s => [['order', M.deadAt(at(s, 'k_dead')).half ? "kedua-duanya L1 dahulu" : 'opposite']] },
  p_cycle: { text: "Memegang dan menunggu. Kitaran di antaranya ialah kebuntuan.", facts: s => [['cycle', M.deadAt(at(s, 'k_dead')).half ? 'none' : 'yes']] },
};
