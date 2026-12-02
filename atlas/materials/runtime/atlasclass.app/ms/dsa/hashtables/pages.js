// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every program and number comes from model.js (each listing there has a JS run of it).
import * as M from './model.js';
import { ST } from './world.js';

const esc = s => s.replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
const pre = (lines, note = () => '') => `<pre class="code">${lines.map((l, i) => esc(l) + (note(i) ? `   <span class="c"># ${esc(note(i))}</span>` : '')).join('\n')}</pre>`;
const C = s => `<code>${esc(String(s))}</code>`;
const cam = (target, dist, az = -6, el = 5) => ({ target, az, el, dist });
const list = a => `[${a.join(', ')}]`;
const f2 = x => x.toFixed(2);
const chains = M.CH_TABLE.map((c, b) => c.length ? `${b}: ${c.join(' → ')}` : '').filter(Boolean).join('; ');
const costTable = `<table class="data"><tr><th>α</th>${M.COST.map(c => `<th>${c.name}</th>`).join('')}</tr>${M.COST_A.map(a => `<tr><td>${a}</td>${M.COST.map(c => `<td>${f2(c.f(a))}</td>`).join('')}</tr>`).join('')}</table>`;
const sumMod = M.ANAGRAMS[0].sum % M.STR_M;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Jadual cincang", sub: "mencari kunci tanpa menyelidikinya",
    body: `
      <p class="lede"><b>Jadual cincang</b> menyimpan kunci (dan, dalam peta, satu nilai bersama setiap kunci) dalam tatasusunan <b>m baldi</b>. <b>Fungsi cincang</b> h menukarkan kunci kepada indeks baldi, jadi mencari kunci bermakna mengira h(key) dan melihat di satu tempat sahaja: masa <b>O(1) jangkaan</b> untuk sisip, cari dan padam.</p>
      <p>Rajah menyisip ${list(M.CH_KEYS)} ke dalam ${M.CH_M} baldi dengan h(k) = k mod ${M.CH_M}. Kunci yang berbeza boleh mendarat dalam baldi yang sama, satu <b>perlanggaran</b>: ${M.CH_KEYS[0]}, ${M.CH_TABLE[1][1]} dan ${M.CH_TABLE[1][2]} semuanya meninggalkan baki 1. Di sini setiap baldi menyimpan satu <b>rantai</b>, senarai terpaut bagi kuncinya: ${chains}.</p>
      <p>dict dan set dalam Python serta HashMap dan HashSet dalam Java ialah jadual cincang. Bab ini membincangkan fungsi cincang (3.1), dua cara mengendalikan perlanggaran, perantaian (3.2) dan pengalamatan terbuka (3.3–3.4), pengubahan saiz (3.5), apa yang ditentukan oleh beban (3.6), dan mengapa perlanggaran berlaku lebih awal daripada yang anda sangka (3.7).</p>
`,
    cam: cam([ST.cover + 0.2, 0.2, 0], 24), lit: 'hvTable', look: { p: 0 }, scene: 'cover',
    fig: "Kunci dicincang ke dalam baldi berantai",
  },
  {
    kicker: '3.1', title: "Fungsi cincangan", sub: "mana-mana kunci kepada indeks baldi",
    body: `
      <p class="lede"><b>Fungsi cincang</b> memetakan setiap kunci kepada indeks dalam 0 … m − 1. Ia mesti <b>deterministik</b> (kunci yang sama sentiasa memberikan indeks yang sama) dan hendaklah pantas serta <b>menyebarkan kunci secara sekata</b> ke seluruh baldi.</p>
      <p>Bagi integer, <b>kaedah pembahagian</b> h(k) = k mod m berfungsi dengan baik apabila m ialah nombor perdana yang tidak dekat dengan kuasa 2. Apabila m ialah kuasa 2, k mod m hanya mengekalkan bit terendah bagi k, dan kunci yang berbeza hanya pada bit tingginya semuanya berlanggar.</p>
      <p>Rentetan mula-mula ditukar kepada nombor. <b>Cincang polinomial</b> menganggap aksaranya sebagai digit dalam asas 31, dinilai mengikut petua Horner:</p>
      ${pre(M.HASH)}
      <p>Untuk ${C(`"${M.STR}"`)}: h = ${M.SH.steps.map(s => s.h).join(', then ')}, dan ${M.SH.h} mod ${M.STR_M} = ${M.SH.bucket}. String.hashCode dalam Java menggunakan asas 31 yang sama (dalam aritmetik 32-bit yang membalut).</p>
      <p>Menambah kod sebaliknya akan memberikan setiap anagram cincang yang sama: ${M.ANAGRAMS.map(a => C(`"${a.s}"`)).join(', ')} semuanya berjumlah ${M.ANAGRAMS[0].sum}, baldi ${sumMod}. Polinomial memberikan pemberat berbeza kepada setiap kedudukan; ia menghantar ${C('"cab"')} ke baldi ${M.ANAGRAMS[0].bucket} dan ${C('"abc"')} serta ${C('"bca"')} ke ${M.ANAGRAMS[1].bucket}. Kedua-dua itu masih berlanggar: dengan kunci yang mungkin lebih banyak daripada baldi, sesetengah perlanggaran tidak dapat dielakkan.</p>
      <p>Fungsi cincang <b>kriptografi</b> (SHA-256) menambah satu tuntutan lagi, iaitu perlanggaran mustahil dicari dengan sengaja. Jadual cincang tidak memerlukannya, dan menggunakan fungsi yang lebih pantas.</p>
`,
    cam: cam([ST.string + 0.4, -1.4, 0], 31), lit: 'shH', look: { p: 1 }, scene: 'string',
    fig: "Mencincang rentetan, satu aksara pada satu masa",
  },
  {
    kicker: '3.2', title: "Perantaian berasingan", sub: "setiap baldi ialah senarai",
    body: `
      <p class="lede">Di bawah <b>perantaian berasingan</b>, baldi i memegang senarai setiap kunci dengan h(key) = i. Sisip menambah pada senarai itu; cari dan padam menyusurinya.</p>
      ${pre(M.SEARCH)}
      <p>Mencari ${M.CH_PROBES[0].k} dicincang ke baldi ${M.CH_PROBES[0].bucket} dan membandingkan ${M.CH_PROBES[0].probes} kunci. Mencari ${M.CH_PROBES[1].k}, yang tiada, juga mendarat di baldi ${M.CH_PROBES[1].bucket} dan mesti menyusuri seluruh rantai, ${M.CH_PROBES[1].probes} kunci, untuk memastikannya.</p>
      <p><b>Faktor beban</b> ialah <b>α = n/m</b>, kunci bagi setiap baldi: di sini ${M.CH_KEYS.length}/${M.CH_M} = ${f2(M.CH_KEYS.length / M.CH_M)}. Jika fungsi cincang menyebarkan kunci secara seragam dan bebas, rantai purata mempunyai panjang α, jadi carian yang gagal berharga Θ(1 + α) dan yang berjaya kira-kira 1 + α/2 perbandingan. Pastikan α dihadkan oleh pemalar, dan setiap operasi ialah <b>O(1) jangkaan</b>.</p>
      <p>Kes terburuk masih Θ(n): jika setiap kunci dicincang ke satu baldi, jadual itu ialah senarai terpaut. Perantaian menerima α melebihi 1; ia hanya menjadi lebih perlahan secara berkadar.</p>
`,
    cam: cam([ST.chain - 0.2, -0.8, 0], 31), lit: 'chTable', look: { p: 2 }, scene: 'chain',
    fig: "Mencari dalam rantai: berjaya, kemudian gagal",
  },
  {
    kicker: '3.3', title: "Pengalamatan terbuka", sub: "penjejakan linear, dan pengelompokan",
    body: `
      <p class="lede">Di bawah <b>pengalamatan terbuka</b>, setiap kunci tinggal dalam tatasusunan itu sendiri, satu bagi setiap slot. Apabila berlaku perlanggaran, kunci itu <b>menjejak</b> slot lain mengikut jujukan tetap sehingga menemui slot kosong. Carian mengikut jujukan yang sama dan berhenti pada kunci itu, atau pada slot kosong.</p>
      ${pre(M.PROBE)}
      <p><b>Penjejakan linear</b> mencuba h(k), h(k) + 1, h(k) + 2, … (mod m). Menyisip ${list(M.LP_KEYS)} dengan h(k) = k mod ${M.LP_M}: ${M.LP.probes.map(p => `${p.k} → slot ${p.at}${p.probes > 1 ? ` (${p.probes} penjejakan)` : ''}`).join(', ')}.</p>
      <p>Kunci-kunci itu membentuk satu larian tanpa putus: 42, 12 dan 32 semuanya dicincang ke slot 2 dan tersebar ke 3 dan 4, kemudian 15 dan 25 dicincang ke 5 dan larian itu bertambah panjang hingga slot ${M.LP_CLUSTER[1]}. Mana-mana kunci baharu yang dicincang ke mana-mana tempat dari ${M.LP_CLUSTER[0]} hingga ${M.LP_CLUSTER[1]} kini menjejak ke slot ${M.LP_CLUSTER[1] + 1}: sehingga ${M.LP_CLUSTER[1] - M.LP_CLUSTER[0] + 2} penjejakan. Larian bersambung seperti ini, <b>kelompok primer</b>, lebih berkemungkinan terkena apabila semakin panjang, jadi ia bertambah dan bercantum, dan larian yang panjang bermakna jujukan penjejakan yang panjang.</p>
      <p><b>Penjejakan kuadratik</b> (h + 1², h + 2², …) dan <b>pencincangan dua kali</b> (h₁(k) + i·h₂(k)) melompat sebaliknya, yang memecahkan kelompok. Penjejakan linear tetap popular: slot berturutan mesra cache, dan dengan α yang dikekalkan rendah ia sangat pantas. Pengalamatan terbuka memerlukan α &lt; 1: jadual tidak boleh memuatkan lebih banyak kunci daripada slot.</p>
`,
    cam: cam([ST.probe, -0.6, 0], 27), lit: 'lpTable', look: { p: 3 }, scene: 'probe',
    fig: "Penjejakan linear membina satu kelompok",
  },
  {
    kicker: '3.4', title: "Memadam dengan batu nisan", sub: "slot kosong menamatkan carian",
    body: `
      <p class="lede">Memadam daripada jadual beralamat terbuka tidak boleh sekadar mengosongkan slot, kerana slot kosonglah yang memberitahu carian supaya berhenti.</p>
      <p>Dalam jadual daripada 3.3, ${M.DEL_FIND} diletakkan pada slot ${M.WITH_TOMB.at} selepas menjejak ${M.WITH_TOMB.seen.slice(0, -1).join(' and ')}. Padam ${M.DEL_KEY} (slot ${M.LP.T.indexOf(M.DEL_KEY)}) dengan mengosongkan slotnya, dan carian untuk ${M.DEL_FIND} menyemak slot ${M.WITHOUT.seen[0]}, mendapati slot ${M.LP.T.indexOf(M.DEL_KEY)} kosong, dan tersilap melaporkan ${M.DEL_FIND} tiada.</p>
      <p>Sebaliknya slot itu diberi <b>batu nisan</b>, penanda yang bermaksud “dipadam”. Carian menganggapnya terisi dan terus menjejak (menemui ${M.DEL_FIND} selepas ${M.WITH_TOMB.probes} penjejakan); sisipan boleh menggunakannya semula.</p>
      <p>Batu nisan terkumpul dan memanjangkan carian, jadi jadual mengira ia sebagai sebahagian beban dan membersihkan kesemuanya apabila ia dibina semula (3.5). Penjejakan linear juga membenarkan pemadaman tanpa batu nisan, dengan menggerakkan kunci kemudian dalam kelompok itu ke belakang untuk mengisi ruang kosong; dan perantaian mengelakkan masalah ini, kerana memadam daripada rantai ialah pemadaman senarai biasa.</p>
`,
    cam: cam([ST.tomb - 0.3, -0.2, 0], 31), lit: 'tbTable', look: { p: 4 }, scene: 'tomb',
    fig: "Batu nisan mengekalkan laluan penjejakan tetap utuh",
  },
  {
    kicker: '3.5', title: "Mengubah saiz", sub: "kekalkan α terhad dengan membesarkan m",
    body: `
      <p class="lede">Kos O(1) jangkaan hanya benar selagi α kekal di bawah suatu pemalar. Apabila kunci ditambah, jadual <b>mengubah saiz</b>: ia memperuntukkan kira-kira dua kali ganda baldi dan <b>mencincang semula</b> setiap kunci, kerana h(k) bergantung pada m.</p>
      <p>Rajah menyisip ${list(M.RS_KEYS)} ke dalam ${M.RS_M} baldi, mengubah saiz sebelum α melepasi ${M.RS_MAX}. Kunci keempat akan menjadikan α = 4/${M.RS_M} = 1, jadi jadual mula-mula berganda dua kepada ${M.RS.m}, dan kunci lama berpindah: ${M.RS_KEYS.slice(0, 3).map(k => `${k} dari baldi ${k % M.RS_M} ke ${k % M.RS.m}`).join(', ')}.</p>
      <p>Pengubahan saiz berharga Θ(n), tetapi pengandaan menjadikannya jarang berlaku, dan hujah yang sama seperti untuk tatasusunan dinamik (1.7) memberikan <b>O(1) teramortisasi</b> bagi setiap sisipan. HashMap Java berganda dua melepasi α = 0.75; dict CPython mengubah saiz apabila dua pertiga penuh. Jadual juga boleh mengecil apabila banyak kunci dipadam.</p>
      <p>Oleh sebab kunci berpindah, jadual cincang tidak mempunyai tertib yang bermakna: mengulanginya melawat kunci mengikut apa-apa tertib baldinya kebetulan jatuh. (dict Python mengekalkan tertib sisipan dengan tatasusunan berasingan.)</p>
`,
    cam: cam([ST.resize - 0.1, 0, 0], 28), lit: 'rsNew', look: { p: 5 }, scene: 'resize',
    fig: "Berganda dua dan mencincang semula",
  },
  {
    kicker: '3.6', title: "Sejauh mana penuh itu terlalu penuh", sub: "penjejakan jangkaan berbanding α",
    body: `
      <p class="lede">Kos jangkaan sesuatu operasi bergantung pada faktor beban α, bukan pada n. Dengan mengandaikan fungsi cincang yang seragam, bilangan penjejakan jangkaan ialah:</p>
      <table class="data"><tr><th></th><th>carian berjaya</th><th>carian gagal, sisip</th></tr>
        <tr><td>perantaian</td><td>1 + α/2</td><td>1 + α</td></tr>
        <tr><td>penjejakan linear</td><td>½(1 + 1/(1 − α))</td><td>½(1 + 1/(1 − α)²)</td></tr></table>
      <p>(Formula penjejakan linear ialah milik Knuth, dari 1963.) Pada beberapa beban:</p>
      ${costTable}
      <p>Perantaian merosot dengan perlahan dan secara linear. Penjejakan linear cemerlang pada beban rendah dan runtuh apabila α menghampiri 1: pada α = ${M.COST_A[2]} satu kegagalan purata ${f2(M.COST[2].f(M.COST_A[2]))} penjejakan. Itulah sebabnya jadual beralamat terbuka mengubah saiz pada α yang lebih rendah daripada jadual berantai.</p>
`,
    cam: cam([ST.cost + 0.4, 0.2, 0], 27), lit: 'cbBoard', look: { p: 6 }, scene: 'cost',
    fig: "Penjejakan berbanding faktor beban",
  },
  {
    kicker: '3.7', title: "Perlanggaran datang awal", sub: "masalah hari jadi",
    body: `
      <p class="lede">Berapa banyak kunci sehingga dua kunci berlanggar? Dengan n kunci dicincang secara seragam ke dalam m baldi, kebarangkalian kesemuanya mendarat dalam baldi yang berbeza ialah</p>
      <p class="eq">P(no collision) = (m/m) · ((m − 1)/m) · … · ((m − n + 1)/m)</p>
      <p>Dengan m = ${M.BDAY_M} (hari jadi dalam setahun), perlanggaran menjadi lebih berkemungkinan daripada tidak pada n = ${M.BDAY_HALF}: ${(100 * (1 - M.pNoCollision(M.BDAY_HALF))).toFixed(1)}%. Pada n = 50 ia ialah ${(100 * (1 - M.pNoCollision(50))).toFixed(1)}%. Perlanggaran pertama datang, secara purata, selepas kira-kira √(πm/2) kunci: ${M.meanFirst(M.BDAY_M).toFixed(1)} untuk m = ${M.BDAY_M}.</p>
      <p>Jadi perlanggaran bukan tanda fungsi cincang yang buruk; dengan √m kunci ia dijangka. Jadual mesti mengendalikannya, dengan perantaian atau penjejakan, sejak awal.</p>
      <p>Jadual cincang ialah pilihan lalai untuk <b>set</b> (adakah x hadir?) dan <b>peta</b> (nilai yang disimpan di bawah kunci x): mengira kekerapan perkataan, menyimpan cache keputusan, membuang pendua, mencari rekod mengikut ID. Apa yang tidak dapat dilakukan dengan murah ialah apa-apa tentang <b>tertib</b>: kunci terkecil, kunci seterusnya selepas x, setiap kunci dalam suatu julat. Itulah tugas pokok carian dalam Bab 4.</p>
`,
    cam: cam([ST.bday + 0.4, 0.2, 0], 22), lit: 'bdBoard', look: { p: 7 }, scene: 'bday',
    fig: "Masalah hari lahir",
  },
];

const nowFacts = key => s => M.at(s, key).cur.ro.split('\n').map((l, i) => [i ? '' : 'now', l]);
export const PLATES = {
  hvTable: { text: `${M.CH_M} baldi. Kunci pergi ke baldi k mod ${M.CH_M}; kunci yang berlanggar berkongsi rantai baldi itu.`, facts: nowFacts('cover') },
  shChars: { text: "Aksara rentetan, setiap satu digantikan dengan kodnya.", facts: nowFacts('string') },
  shH: { text: "Cincang semasa: darab dengan 31, tambah kod seterusnya. Pada akhirnya, mod m memilih baldi.", facts: () => [['h', M.SH.h], ['bucket', M.SH.bucket]] },
  shTable: { text: `${M.STR_M} baldi, bilangannya nombor perdana.`, facts: () => [['m', M.STR_M]] },
  chTable: { text: "Baldi berantai. Carian mengira baldi, kemudian hanya menyusuri rantai itu.", facts: nowFacts('chain') },
  chQ: { text: "Kunci yang sedang dicari.", facts: () => M.CH_PROBES.map(q => [`${q.k}`, q.found ? `ditemui selepas ${q.probes} penjejakan` : `tiada selepas ${q.probes} penjejakan`]) },
  lpTable: { text: `Penjejakan linear dalam ${M.LP_M} slot: kunci yang mendapati slotnya diambil mencuba yang seterusnya.`, facts: nowFacts('probe') },
  tbTable: { text: "Slot kunci yang dipadam memegang batu nisan, jadi carian yang laluannya melintasinya meneruskan perjalanan.", facts: nowFacts('tomb') },
  tbQ: { text: `${M.DEL_FIND}: slot asal ${M.DEL_FIND % M.LP_M}, disimpan pada ${M.WITH_TOMB.at}.`, facts: () => [["dengan batu nisan", `ditemui, ${M.WITH_TOMB.probes} penjejakan`], ["dengan slot dikosongkan", `tersilap dilaporkan tiada selepas ${M.WITHOUT.seen.length} penjejakan`]] },
  rsOld: { text: `Jadual pada m = ${M.RS_M}. Satu kunci lagi akan menolak α melepasi ${M.RS_MAX}.`, facts: () => [['m', M.RS_M], ["α maks", M.RS_MAX]] },
  rsNew: { text: `Jadual pada m = ${M.RS.m}: setiap kunci dicincang semula dengan m yang baharu.`, facts: nowFacts('resize') },
  cbBoard: { text: "Penjejakan jangkaan bagi setiap carian, sebagai fungsi α. Biru: perantaian. Merah: penjejakan linear. Tebal: gagal; nipis: berjaya.", facts: s => { const a = M.costAlpha(s); return [['α', f2(a)], ...M.COST.map(C => [C.name, f2(C.f(a))])]; } },
  cbA: { text: "Faktor beban: kunci bagi setiap slot.", facts: s => [['α', f2(M.costAlpha(s))]] },
  bdBoard: { text: `Kebarangkalian bahawa n kunci dalam ${M.BDAY_M} baldi mengandungi sekurang-kurangnya satu perlanggaran. Ia melepasi satu perdua pada n = ${M.BDAY_HALF}.`, facts: () => [[`n = ${M.BDAY_HALF}`, (1 - M.pNoCollision(M.BDAY_HALF)).toFixed(3)], ["n = 50", (1 - M.pNoCollision(50)).toFixed(3)]] },
  bdN: { text: "Bilangan kunci yang dicincang setakat ini.", facts: s => { const n = Math.round(M.bdayN(s)); return [['n', n], ['P(collision)', (1 - M.pNoCollision(n)).toFixed(3)]]; } },
};
