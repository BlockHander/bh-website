// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Menilai argumen", sub: "apakah klaimnya didukung dengan baik?",
    body: `
      <p class="lede"><b>Argumen</b> berusaha meyakinkanmu bahwa sebuah klaim itu benar. Sebelum menerimanya, ujilah seberapa baik argumen itu disusun.</p>
      <p>Bab ini menimbang satu argumen, dari surat seorang siswa kepada dewan sekolah: “${M.CLAIM}” Gambar menyusunnya seperti sebuah bangunan: klaim di atas, alasan yang menopangnya, bukti di bawahnya.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "Sebuah argumen, dibangun",
  },
  {
    kicker: "5.1 · Kelas 6", title: "Klaim, alasan, dan bukti", sub: "tiga bagian sebuah argumen",
    body: `
      <p class="lede"><b>Klaim</b> adalah apa yang ingin penulis agar kamu percayai. <b>Alasan</b> menjelaskan mengapa klaim itu benar. <b>Bukti</b> (fakta, angka, contoh, pernyataan pakar) menunjukkan bahwa setiap alasan itu benar.</p>
      <p>Surat itu memberikan tiga alasan. “${r1.reason}”: buktinya adalah bahwa ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>Alasan ketiga, “${r3.reason},” sama sekali tidak punya bukti, dan bahkan tidak benar untuk semua orang. Pada gambar, alasan itu tidak punya apa-apa di bawahnya dan miring. Ketika menelusuri sebuah argumen, periksa apakah setiap alasan punya bukti; alasan tanpa bukti tidak menopang klaim.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "Sebuah alasan tanpa apa-apa di bawahnya",
  },
  {
    kicker: "5.2 · Kelas 8", title: "Bukti yang relevan dan memadai", sub: "apakah cocok, dan apakah cukup?",
    body: `
      <p class="lede">Bukti yang baik itu <b>relevan</b>: bukti itu tentang alasan yang didukungnya. Dan <b>memadai</b>: jumlahnya cukup untuk meyakinkan.</p>
      <p>Untuk alasan “${r1.reason},” ditawarkan tiga bukti. ${M.OFFERED.map(o => `“${o.text}” adalah ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>Satu fakta yang relevan membantu; dua fakta dari jenis sumber yang berbeda (temuan seorang pakar dan survei setempat) membuat dasar yang jauh lebih kuat. Bukti yang tidak relevan, seberapa pun benarnya, tidak menambah apa-apa: pada gambar, bukti itu jatuh. Waspadailah bukti semacam itu dalam argumen yang kamu baca, karena bukti itu bisa membuat argumen tampak lebih panjang dan lebih kuat daripada sebenarnya.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "Bukti yang cocok, dan bukti yang jatuh",
  },
  {
    kicker: "5.3 · Kelas 6", title: "Fakta dan opini", sub: "apa yang bisa dicek, dan apa yang bisa diperdebatkan",
    body: `
      <p class="lede"><b>Fakta</b> bisa dicek dan dibuktikan benar atau salah. <b>Opini</b> adalah keyakinan atau penilaian yang bisa diperselisihkan orang.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "adalah fakta" : "adalah opini"}.`).join(' ')}</p>
      <p>Kata-kata opini membocorkannya: <i>best, worst, should, amazing</i>. Argumen membutuhkan keduanya: klaimnya biasanya opini, dan buktinya seharusnya fakta. Argumen yang “buktinya” justru opini lagi itu lemah.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "Memilah fakta dari opini",
  },
  {
    kicker: "5.4 · Kelas 7", title: "Sudut pandang dan bias", sub: "apa yang dihilangkan penulis",
    body: `
      <p class="lede">Setiap argumen punya <b>sudut pandang</b>. Argumen itu <b>bias</b> ketika menyajikan satu sisi secara tidak adil: menghilangkan sisi lain, atau memakai kata-kata bermuatan.</p>
      <p>Argumen yang mendukung masuk lebih siang: ${M.FOR.join('; ')}. Argumen yang menentang: ${M.AGAINST.join('; ')}. Penulis yang adil menimbang keduanya dan tetap membela satu sisi. Penulis yang bias menghilangkan sisi lain, dan timbangannya miring.</p>
      <p><b>Bahasa bermuatan</b> adalah kata-kata yang dipilih karena perasaan kuatnya: ${M.LOADED.map(w => `“${w.loaded}” sebagai ganti “${w.plain}”`).join(', ')}. Tanyakan apa tujuan penulis, apa yang tidak ada, dan apakah kata-katanya adil.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "Sebuah timbangan, miring",
  },
  {
    kicker: "5.5 · Kelas 8", title: "Kekeliruan nalar", sub: "penalaran yang hanya tampak seperti dukungan",
    body: `
      <p class="lede"><b>Kekeliruan nalar</b> (fallacy) adalah kesalahan dalam bernalar. Kekeliruan itu bisa terdengar meyakinkan, tetapi tidak membuktikan klaimnya.</p>
      <table class="data"><tr><th>kekeliruan</th><th>contoh</th><th>kesalahannya</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Masing-masing tampak seperti tiang di bawah klaim, tetapi tidak ada yang sanggup menahan beban. Kalau kamu menemukannya, sebutkan namanya dan jelaskan kesalahannya.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "Lima tiang yang roboh",
  },
];

export const PLATES = {
  evidence: { text: "Bukti: fakta di bawah setiap alasan.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "Alasan: mengapa klaimnya benar. Satu alasan tidak punya bukti di bawahnya.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "tanpa bukti"]) },
  claim: { text: "Klaim: apa yang ingin surat itu agar dewan percayai.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "Satu alasan, menunggu dukungan.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "Bukti yang diajukan untuk alasan itu, satu per satu.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["bagian ini", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "Fakta: pernyataan yang bisa dicek.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "Opini: penilaian yang bisa diperselisihkan orang.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "Pernyataan dari surat-surat tentang jam masuk sekolah.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["yang ini", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "Titik tumpu timbangan.", facts: () => [] },
  beam: { text: "Balok timbangan: datar ketika kedua sisi ditimbang.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "Sisi yang dipertahankan penulis.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "Sisi yang dihilangkan penulis yang bias.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "Klaim, bertumpu pada sesuatu yang tampak seperti dukungan.", facts: () => [] },
  fallacies: { text: "Lima kekeliruan nalar yang umum.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "Kekeliruan yang sedang diuji: ia roboh.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
