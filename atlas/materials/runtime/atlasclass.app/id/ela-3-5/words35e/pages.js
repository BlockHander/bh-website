// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every word comes from model.js. Kickers name the Common Core standards each page teaches.
import * as M from './model.js';
import { SPOT } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 4 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 3 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const B = M.BUILD, R = M.ROOT;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Mempelajari kata", sub: "awalan, akhiran, akar kata, dan kata-kata panjang",
    body: `
      <p class="lede">Banyak kata panjang dibangun dari bagian-bagian yang lebih kecil. Kalau kamu tahu bagian-bagiannya, sering kali kamu bisa menebak artinya.</p>
      <p>Pada gambar, awalan <b>${B.pre}</b> dan akhiran <b>${B.suf}</b> meluncur ke kata dasar <b>${B.root}</b>. Bersama-sama mereka membentuk <b>${B.word}</b>: ${B.means}.</p>
      <p>Bab ini menunjukkan bagian-bagian kata, cara memecah kata panjang menjadi suku kata, dan bagaimana kata-kata di sekitar kata baru membantumu memahaminya.</p>`,
    cam: cam('build', 8, { az: -8, el: 6, dy: 0.4 }), lit: 'bdWord', look: {}, scene: 'build',
    fig: "Sebuah kata yang dibangun dari tiga bagian",
  },
  {
    kicker: "1.1 · Kelas 3", title: "Awalan", sub: "bagian yang ditambahkan di depan kata",
    body: `
      <p class="lede"><b>Awalan</b> (prefix) adalah bagian kata yang ditambahkan di awal kata dasar. Awalan mengubah arti kata.</p>
      <p>Kata dasar adalah kata yang berdiri sendiri, seperti <b>heat</b>. Tambahkan <b>pre</b>, yang berarti “sebelum,” dan kamu mendapat <b>preheat</b>: memanaskan sebelumnya.</p>
      ${rows(['prefix', 'meaning', 'example'], M.PREFIX.map(p => [p.pre, p.means, `${p.base} → <b>${p.word}</b>`]))}
      <p>Untuk membaca kata baru yang berawalan, tutup awalannya, baca kata dasarnya, lalu taruh arti awalan itu di depannya.</p>`,
    cam: cam('prefix', 10, { az: 8, el: 5, dx: 0.6, dy: -0.2 }), lit: 'pfRows', look: {}, scene: 'prefix',
    fig: "Awalan bergabung dengan kata dasar",
  },
  {
    kicker: "1.2 · Kelas 3", title: "Akhiran", sub: "bagian yang ditambahkan di belakang kata",
    body: `
      <p class="lede"><b>Akhiran</b> (suffix) adalah bagian kata yang ditambahkan di akhir kata dasar. Akhiran mengubah arti, dan sering juga jenis katanya.</p>
      ${rows(['suffix', 'meaning', 'example', "jenis kata"], M.SUFFIX.map(s => [s.suf, s.means, `${s.base} → <b>${s.word}</b>`, s.kind]))}
      <p><b>Careful</b> dan <b>careless</b> punya kata dasar yang sama tetapi artinya berlawanan. Akhirannyalah yang membuat perbedaan.</p>
      <p>Awalan dan akhiran bisa dipasang pada kata yang sama: <b>agree</b>, <b>agreeable</b>, <b>disagreeable</b>.</p>`,
    cam: cam('suffix', 10, { az: -8, el: 5, dx: 1.6, dy: -0.2 }), lit: 'sfRows', look: {}, scene: 'suffix',
    fig: "Akhiran bergabung dengan kata dasar",
  },
  {
    kicker: "1.3 · Kelas 4–5", title: "Akar kata Yunani dan Latin", sub: "satu akar, banyak kata",
    body: `
      <p class="lede"><b>Akar kata</b> adalah bagian utama sebuah kata, tetapi biasanya tidak bisa berdiri sendiri. Banyak akar kata dalam bahasa Inggris berasal dari bahasa Yunani dan Latin.</p>
      <p>Akar ${R.from} <b>${R.root}</b> berarti “${R.means}.” Akar itu ada di setiap kata di sekeliling pusat:</p>
      ${rows(['word', 'parts', 'meaning'], M.GRAPH.map(w => [`<b>${w.word}</b>`, `${w.part} (${w.partMeans}) + graph`, w.means]))}
      <p>Akar-akar lain yang perlu diketahui:</p>
      ${rows(['root', 'meaning', 'words'], M.MORE_ROOTS)}
      <p>Ketika bertemu kata baru, carilah akar yang kamu kenal. <b>Company</b> dan <b>companion</b> punya akar yang sama, jadi mengetahui yang satu membantu memahami yang lain.</p>`,
    cam: cam('roots', 11, { az: 6, el: 6, dy: -0.4 }), lit: 'rtWords', look: {}, scene: 'roots',
    fig: "Akar graph dan kata-katanya",
  },
  {
    kicker: "1.4 · Kelas 3–4", title: "Suku kata dalam kata panjang", sub: "pecah menjadi bagian-bagian yang bisa kamu ucapkan",
    body: `
      <p class="lede"><b>Suku kata</b> adalah bagian kata dengan satu bunyi vokal. Pecahlah kata panjang menjadi suku kata dan bacalah satu bagian demi satu bagian.</p>
      <p>Pada gambar, setiap kata terpecah, dan satu titik merah naik di atas setiap suku kata untuk bunyi vokalnya: ${M.SYLL.map(s => `<b>${s.join('·')}</b>`).join(', ')}.</p>
      <ul class="rules">
        <li>Tepuklah kata itu, atau taruh tangan di bawah dagu: setiap ketukan adalah satu suku kata.</li>
        <li>Dua konsonan di antara vokal biasanya dipisah: <b>rab·bit</b>, <b>fan·tas·tic</b>.</li>
        <li>Suku kata <b>tertutup</b> berakhir dengan konsonan dan punya vokal pendek: <b>${M.TYPES4.closed[0]}</b>. Suku kata <b>terbuka</b> berakhir dengan vokalnya dan punya vokal panjang: <b>${M.TYPES4.open[0]}</b>, seperti pada <b>ro·bot</b>.</li>
        <li>Awalan dan akhiran sering menjadi suku kata sendiri: <b>re·fill</b>, <b>care·ful</b>.</li>
      </ul>`,
    cam: cam('syll', 11, { az: -6, el: 5, dx: 0.4, dy: 0 }), lit: 'syWords', look: {}, scene: 'syll',
    fig: "Kata dipecah menjadi suku kata",
  },
  {
    kicker: "1.5 · Kelas 4–5", title: "Petunjuk konteks", sub: "kata-kata di sekitar kata yang tidak kamu kenal",
    body: `
      <p class="lede"><b>Konteks</b> adalah kata dan kalimat di sekitar sebuah kata. Konteks sering memberi petunjuk tentang arti kata baru.</p>
      <p>“${M.CTX.words.join(' ')}” Apa arti <b>treacherous</b>? Kata-kata petunjuk mengarah ke artinya: loose rocks dan slippery ice. Jadi <b>treacherous</b> berarti <b>${M.CTX.means}</b>.</p>
      <p>Petunjuk ada beberapa jenis:</p>
      ${rows(['clue', 'sentence'], M.CTX_KINDS)}
      <p>Periksa tebakanmu: taruh artimu di tempat kata itu dan baca ulang kalimatnya. Kalau masuk akal, kemungkinan besar kamu benar.</p>`,
    cam: cam('context', 17, { az: 6, el: 6, dy: 0.6 }), lit: 'cxClues', look: {}, scene: 'context',
    fig: "Kata-kata petunjuk yang menunjuk ke kata baru",
  },
  {
    kicker: "1.6 · Kelas 3–5", title: "Nuansa makna", sub: "kata-kata yang mirip tetapi tidak sama",
    body: `
      <p class="lede">Beberapa kata hampir sama artinya. Memilih di antara kata-kata itu mengubah apa yang dikatakan sebuah kalimat.</p>
      <p>Keempat kata ini menunjukkan seberapa yakin seseorang. Urutannya naik dari yang paling kurang yakin sampai yang paling yakin: <b>${M.SURE.join('</b>, <b>')}</b>.</p>
      <p>“Sam <b>wondered</b> if the dog took the sock” berarti dia sama sekali tidak yakin. “Sam <b>knew</b> the dog took the sock” berarti dia pasti.</p>
      <ul class="rules">
        <li><b>Sinonim</b> adalah kata-kata dengan arti yang mirip: <i>${M.SIZE6[0]}</i> dan <i>${M.SIZE6[1]}</i>. Jarang ada yang persis sama: tiny lebih kecil daripada small.</li>
        <li><b>Antonim</b> adalah kata-kata dengan arti yang berlawanan: <i>careful</i> dan <i>careless</i>.</li>
        <li><b>Homograf</b> adalah kata-kata yang ejaannya sama tetapi artinya berbeda: <i>bat</i> yang bisa terbang dan <i>bat</i> untuk bisbol.</li>
      </ul>`,
    cam: cam('shades', 11, { az: -8, el: 8, dy: 0.2 }), lit: 'shToken', look: {}, scene: 'shades',
    fig: "Dari wondered sampai knew",
  },
];

export const PLATES = {
  bdWord: { text: `${B.pre} + ${B.root} + ${B.suf} = ${B.word}: ${B.means}.`, facts: () => [['prefix', B.pre], ["kata dasar", B.root], ['suffix', B.suf]] },
  pfRows: { text: "Setiap awalan meluncur ke kata dasarnya dan mengubah artinya.", facts: () => M.PREFIX.map(p => [p.pre, p.means]) },
  sfRows: { text: "Setiap akhiran meluncur ke ujung kata dasarnya.", facts: () => M.SUFFIX.map(s => [s.suf, s.means]) },
  rtRoot: { text: `${R.root}: ${R.from} untuk “${R.means}.”`, facts: () => [['root', R.root], ['means', R.means]] },
  rtWords: { text: "Setiap kata pada satu jari-jari punya akar yang sama.", facts: s => { const w = M.GRAPH[M.spoke(s.c)]; return [['word', w.word], ['parts', `${w.part} + graph`], ['means', w.means]]; } },
  syWords: { text: "Setiap suku kata punya satu bunyi vokal: satu titik merah.", facts: () => M.SYLL.map(p => [p.join(''), p.join('·')]) },
  cxSentence: { text: "Kata merah adalah kata baru; kata-kata biru adalah petunjuknya.", facts: () => [["kata baru", M.CTX.words[M.CTX.unknown].replace(',', '')], ['clues', M.CTX.clues.map(k => M.CTX.words[k].replace('.', '')).join(', ')]] },
  cxClues: { text: "Loose rocks and slippery ice: jalurnya berbahaya.", facts: () => [['meaning', M.CTX.means]] },
  shSteps: { text: "Setiap anak tangga menunjukkan pembicara makin yakin.", facts: () => M.SURE.map((w, i) => [`step ${i + 1}`, w]) },
  shToken: { text: "Kata yang dipilih memberi tahu pembaca seberapa yakin Sam.", facts: s => [['word', M.SURE[M.step6(s.c)]]] },
};
