// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Tata bahasa dan kalimat", sub: "bagaimana kalimat dibangun",
    body: `
      <p class="lede">Tata bahasa adalah kumpulan pola yang mengubah kata menjadi kalimat. Dengan mengenal polanya, kamu bisa membangun kalimat dengan sengaja, bukan secara kebetulan.</p>
      <p>Bab ini membongkar kalimat: menjadi klausa, menjadi jenis-jenisnya, dan menjadi tugas yang dilakukan kata-katanya. Gambar dimulai dengan satu kalimat:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "Satu kalimat, dua klausa",
  },
  {
    kicker: "8.1 · Kelas 7", title: "Frasa dan klausa", sub: "kelompok kata, dengan dan tanpa subjek dan predikat",
    body: `
      <p class="lede"><b>Klausa</b> adalah kelompok kata dengan subjek dan predikat. <b>Frasa</b> adalah kelompok kata tanpa pasangan itu.</p>
      <p>“${M.SENTENCE}” punya dua klausa. “${ind.text}” adalah <b>klausa bebas</b>: ${ind.why}. “${dep.text}” adalah <b>klausa terikat</b>: ${dep.why}. Kata seperti <i>when, because, although, if</i> dan <i>since</i> mengawali klausa terikat.</p>
      <p>Frasa menambah detail tetapi tidak bisa membentuk kalimat: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. Klausa terikat yang berdiri sendiri adalah <b>fragmen</b>: “When the bell rang.” Sambungkan dengan klausa bebas.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "Subjek tersambung ke predikat",
  },
  {
    kicker: "8.2 · Kelas 7", title: "Empat jenis kalimat", sub: "tunggal, majemuk, kompleks, majemuk-kompleks",
    body: `
      <p class="lede">Kalimat dinamai menurut klausa yang dikandungnya.</p>
      <table class="data"><tr><th>jenis</th><th>klausa</th><th>contoh</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Sambungkan dua klausa bebas dengan koma dan konjungsi koordinatif (<i>${M.FANBOYS.join(', ')}</i>), atau dengan titik koma. Menyambungnya hanya dengan koma menghasilkan <b>comma splice</b>. Memadukan keempat jenis kalimat membuat tulisan lebih mudah dibaca dan memungkinkanmu menunjukkan hubungan antargagasan.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "Kalimat menurut klausanya",
  },
  {
    kicker: "8.3 · Kelas 8", title: "Verbal", sub: "gerund, partisip, dan infinitif",
    body: `
      <p class="lede"><b>Verbal</b> adalah bentuk kata kerja yang dipakai sebagai jenis kata lain.</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b> (“${v.form}”) berfungsi sebagai ${v.job}: ${v.ex}</p>`).join('')}
      <p>Gerund dan partisip present tampak sama (keduanya berakhiran <i>-ing</i>). Bedakan dari tugasnya: gerund menamai sesuatu (“Swimming is…”); partisip menerangkan kata benda (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "Satu kata kerja, tiga tugas",
  },
  {
    kicker: "8.4 · Kelas 8", title: "Kalimat aktif dan pasif", sub: "siapa yang melakukan tindakan, dan siapa yang di depan",
    body: `
      <p class="lede">Dalam <b>kalimat aktif</b> subjek melakukan tindakan. Dalam <b>kalimat pasif</b> subjek menerima tindakan.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>Kalimat pasif memakai bentuk <i>be</i> ditambah past participle (<i>was chased</i>), dan pelakunya pindah ke frasa “by”, atau hilang: “The window was broken.” Oleh siapa?</p>
      <p>Kalimat aktif biasanya lebih jelas dan lebih kuat. Pakailah kalimat pasif ketika pelakunya tidak diketahui atau tidak penting (“The museum was built in 1902”) atau ketika kamu ingin pembaca memusatkan perhatian pada apa yang dikenai tindakan.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "Pelakunya berpindah",
  },
  {
    kicker: "8.5 · Kelas 7", title: "Pewatas yang salah tempat", sub: "kata penerang di tempat yang salah",
    body: `
      <p class="lede"><b>Pewatas</b> menerangkan kata lain. Taruh pewatas di samping kata yang diterangkannya, kalau tidak kalimatnya mengatakan sesuatu yang tidak kamu maksud.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Di sini, “driving to school” berada di samping “a deer,” sehingga tampak seolah-olah rusanya yang mengemudi. Pindahkan ke samping orang yang mengemudi:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>Pewatas menggantung</b> sama sekali tidak punya apa pun dalam kalimat untuk diterangkan: “Walking home, the rain started.” (Hujan tidak sedang berjalan.) Perbaiki dengan menyebut siapa pelakunya: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Memindahkan pewatas",
  },
];

export const PLATES = {
  dependent: { text: "Klausa terikat: ada subjek dan predikat, tetapi bukan pikiran yang lengkap.", facts: () => [['clause', dep.text]] },
  independent: { text: "Klausa bebas: pikiran yang lengkap.", facts: () => [['clause', ind.text]] },
  pairs: { text: "Subjek setiap klausa tersambung ke predikatnya.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "Balok klausa: yang tinggi klausa bebas, yang pendek klausa terikat.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "Jenis kalimat yang sedang ditunjukkan.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `Kata kerja “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "Tiga tugas yang bisa dilakukan sebuah verbal.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "Kata kerja, dalam bentuk yang melakukan tugas itu.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "Pelaku tindakan: the dog.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "Penerima tindakan: the ball.", facts: () => [] },
  verbpart: { text: "Kata kerja: “chased” dalam kalimat aktif, “was chased” dalam kalimat pasif.", facts: () => [] },
  words: { text: "Sisa kalimat.", facts: () => [] },
  modifier: { text: "Pewatas “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (benar)" : "a deer (salah)"]] },
  target: { text: "Kata yang dirujuk oleh pewatas.", facts: () => [] },
};
