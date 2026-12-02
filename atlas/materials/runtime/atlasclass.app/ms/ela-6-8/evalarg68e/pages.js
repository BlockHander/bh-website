// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The argument, its facts and every example come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [r1, r2, r3] = M.REASONS;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Menilai hujah", sub: "adakah tuntutan itu disokong dengan baik?",
    body: `
      <p class="lede"><b>Hujah</b> cuba meyakinkan anda bahawa sesuatu tuntutan itu benar. Sebelum anda menerimanya, uji sejauh mana ia dibina dengan baik.</p>
      <p>Bab ini menimbang satu hujah, daripada surat seorang pelajar kepada lembaga sekolah: “${M.CLAIM}” Rajah ini membinanya seperti sebuah bangunan: tuntutan di atas, sebab-sebab menyokongnya, bukti di bawah.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: 0, el: 8, dist: 53 }, lit: 'claim', look: {}, scene: 'build',
    fig: "Hujah, dibina",
  },
  {
    kicker: "5.1 · Gred 6", title: "Tuntutan, sebab dan bukti", sub: "tiga bahagian sesebuah hujah",
    body: `
      <p class="lede"><b>Tuntutan</b> ialah apa yang penulis mahu anda percayai. <b>Sebab</b> menyatakan mengapa ia benar. <b>Bukti</b> (fakta, nombor, contoh, kenyataan pakar) menunjukkan bahawa setiap sebab itu benar.</p>
      <p>Surat itu memberi tiga sebab. “${r1.reason}”: buktinya ialah ${r1.evidence}. “${r2.reason}”: ${r2.evidence}.</p>
      <p>Sebab ketiga, “${r3.reason},” langsung tiada bukti, dan ia tidak benar bagi semua orang pun. Dalam rajah, tiada apa-apa di bawahnya dan ia condong. Apabila anda menjejaki sesebuah hujah, semak setiap sebab untuk bukti; sebab tanpa bukti tidak menyokong tuntutan itu.</p>`,
    cam: { target: [ST.build, -0.4, 0], az: -10, el: 10, dist: 48 }, lit: 'reasons', look: {}, scene: 'build',
    fig: "Satu sebab tanpa apa-apa di bawahnya",
  },
  {
    kicker: "5.2 · Gred 8", title: "Bukti yang relevan dan mencukupi", sub: "adakah ia sesuai, dan adakah cukup?",
    body: `
      <p class="lede">Bukti yang baik ialah <b>relevan</b>: ia tentang sebab yang disokongnya. Dan ia <b>mencukupi</b>: ada cukup banyak untuk meyakinkan.</p>
      <p>Untuk sebab “${r1.reason},” tiga bukti ditawarkan. ${M.OFFERED.map(o => `“${o.text}” ialah ${o.relevant ? 'relevant' : 'irrelevant'}.`).join(' ')}</p>
      <p>Satu fakta yang relevan membantu; dua daripada jenis sumber yang berbeza (dapatan pakar dan tinjauan tempatan) membuat hujah yang jauh lebih kukuh. Bukti yang tidak relevan, walaupun benar, tidak menambah apa-apa: dalam rajah ia gugur. Perhatikannya dalam hujah yang anda baca, kerana ia boleh membuat sesebuah hujah kelihatan lebih panjang dan lebih kukuh daripada sebenarnya.</p>`,
    cam: { target: [ST.relevant + 1.4, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'offered', look: {}, scene: 'relevant',
    fig: "Bukti yang sesuai, dan bukti yang gugur",
  },
  {
    kicker: "5.3 · Gred 6", title: "Fakta dan pendapat", sub: "apa yang boleh disemak, dan apa yang boleh dihujahkan",
    body: `
      <p class="lede"><b>Fakta</b> boleh disemak dan dibuktikan benar atau salah. <b>Pendapat</b> ialah kepercayaan atau pertimbangan yang orang boleh tidak bersetuju tentangnya.</p>
      <p>${M.STATEMENTS.map(s => `“${s.text}” ${s.fact ? "ialah fakta" : "ialah pendapat"}.`).join(' ')}</p>
      <p>Perkataan pendapat mendedahkannya: <i>best, worst, should, amazing</i>. Hujah memerlukan kedua-duanya: tuntutan biasanya ialah pendapat, dan buktinya harus berupa fakta. Hujah yang “buktinya” lebih banyak pendapat adalah lemah.</p>`,
    cam: { target: [ST.factop, 0, 0], az: 0, el: 8, dist: 53 }, lit: 'facts', look: {}, scene: 'factop',
    fig: "Mengasingkan fakta daripada pendapat",
  },
  {
    kicker: "5.4 · Gred 7", title: "Sudut pandangan dan bias", sub: "apa yang ditinggalkan oleh penulis",
    body: `
      <p class="lede">Setiap hujah mempunyai <b>sudut pandangan</b>. Ia <b>berat sebelah</b> apabila ia mengemukakan satu pihak secara tidak adil: meninggalkan pihak yang lain, atau menggunakan perkataan bermuatan emosi.</p>
      <p>Hujah untuk waktu mula yang lebih lewat: ${M.FOR.join('; ')}. Hujah menentang: ${M.AGAINST.join('; ')}. Penulis yang adil menimbang kedua-duanya dan masih berhujah untuk satu pihak. Penulis yang berat sebelah meninggalkan pihak yang lain, dan neraca itu condong.</p>
      <p><b>Bahasa bermuatan emosi</b> ialah perkataan yang dipilih kerana perasaannya yang kuat: ${M.LOADED.map(w => `“${w.loaded}” ganti “${w.plain}”`).join(', ')}. Tanyalah apakah tujuan penulis, apa yang tiada, dan sama ada perkataan itu adil.</p>`,
    cam: { target: [ST.bias, 0.6, 0], az: 0, el: 6, dist: 48 }, lit: 'kept', look: {}, scene: 'bias',
    fig: "Sebuah neraca, condong",
  },
  {
    kicker: "5.5 · Gred 8", title: "Kesesatan logik", sub: "penaakulan yang hanya kelihatan seperti sokongan",
    body: `
      <p class="lede"><b>Kesesatan logik</b> ialah kesilapan dalam penaakulan. Ia boleh kedengaran meyakinkan, tetapi tidak membuktikan tuntutan itu.</p>
      <table class="data"><tr><th>kesesatan logik</th><th>contoh</th><th>kelemahan</th></tr>${M.FALLACIES.map(f => `<tr><td>${f.name}</td><td>“${f.example}”</td><td>${f.flaw}</td></tr>`).join('')}</table>
      <p>Setiap satu kelihatan seperti tiang di bawah tuntutan, tetapi tiada yang dapat memikul beban. Apabila anda menemui satu, namakannya dan terangkan kelemahannya.</p>`,
    cam: { target: [ST.fallacy, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'tested', look: {}, scene: 'fallacy',
    fig: "Lima tiang yang roboh",
  },
];

export const PLATES = {
  evidence: { text: "Bukti: fakta di bawah setiap sebab.", facts: () => M.REASONS.filter(r => r.evidence).map(r => [r.reason, r.evidence]) },
  reasons: { text: "Sebab: mengapa tuntutan itu benar. Satu tiada bukti di bawahnya.", facts: () => M.REASONS.map((r, i) => [`reason ${i + 1}`, r.evidence ? 'supported' : "tiada bukti"]) },
  claim: { text: "Tuntutan: apa yang surat itu mahu lembaga percayai.", facts: () => [['claim', M.CLAIM]] },
  reason: { text: "Satu sebab, menunggu sokongan.", facts: () => [['reason', M.REASONS[0].reason]] },
  offered: { text: "Bukti yang ditawarkan untuk sebab itu, satu demi satu.", facts: s => { const o = M.OFFERED[M.offerAt(M.U(s, 'relevant'))]; return [["bahagian ini", o.relevant ? 'relevant' : 'irrelevant']]; } },
  facts: { text: "Fakta: pernyataan yang boleh disemak.", facts: () => [['facts', `${M.STATEMENTS.filter(s => s.fact).length}`]] },
  opinions: { text: "Pendapat: pertimbangan yang orang boleh tidak bersetuju.", facts: () => [['opinions', `${M.STATEMENTS.filter(s => !s.fact).length}`]] },
  statements: { text: "Pernyataan daripada surat tentang waktu mula.", facts: s => { const d = M.STATEMENTS[M.sortAt(M.U(s, 'factop'))]; return [["yang ini", d.fact ? 'fact' : 'opinion']]; } },
  stand: { text: "Pangsi neraca.", facts: () => [] },
  beam: { text: "Batang neraca: mendatar apabila kedua-dua pihak ditimbang.", facts: s => [['tipped', M.omitU(M.U(s, 'bias')) > 0.5 ? 'yes' : 'no']] },
  kept: { text: "Pihak yang dikekalkan oleh penulis.", facts: () => M.FOR.map((t, i) => [`point ${i + 1}`, t]) },
  omitted: { text: "Pihak yang ditinggalkan oleh penulis yang berat sebelah.", facts: () => M.AGAINST.map((t, i) => [`point ${i + 1}`, t]) },
  fclaim: { text: "Tuntutan itu, bertumpu pada apa yang kelihatan seperti sokongan.", facts: () => [] },
  fallacies: { text: "Lima kesesatan logik yang biasa.", facts: () => M.FALLACIES.map(f => [f.name, f.flaw]) },
  tested: { text: "Kesesatan logik yang diuji: ia roboh.", facts: s => { const f = M.FALLACIES[M.fallAt(M.U(s, 'fallacy'))]; return [['fallacy', f.name], ['flaw', f.flaw]]; } },
};
