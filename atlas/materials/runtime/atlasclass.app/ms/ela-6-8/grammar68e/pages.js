// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every example sentence comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const [dep, ind] = M.CLAUSES;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Tatabahasa dan ayat", sub: "bagaimana ayat dibina",
    body: `
      <p class="lede">Tatabahasa ialah set corak yang mengubah perkataan menjadi ayat. Mengetahui coraknya membolehkan anda membina ayat dengan sengaja dan bukannya secara kebetulan.</p>
      <p>Bab ini membongkar ayat: kepada klausa, kepada jenis, kepada tugas yang dilakukan oleh perkataannya. Rajah ini bermula dengan satu ayat:</p>
      ${q(M.SENTENCE)}`,
    cam: { target: [ST.clause, -0.4, 0], az: 0, el: 8, dist: 64 }, lit: 'independent', look: {}, scene: 'clause',
    fig: "Satu ayat, dua klausa",
  },
  {
    kicker: "8.1 · Gred 7", title: "Frasa dan klausa", sub: "kumpulan perkataan, dengan dan tanpa subjek dan kata kerja",
    body: `
      <p class="lede"><b>Klausa</b> ialah kumpulan perkataan yang mempunyai subjek dan kata kerja. <b>Frasa</b> ialah kumpulan perkataan tanpa pasangan itu.</p>
      <p>“${M.SENTENCE}” mempunyai dua klausa. “${ind.text}” ialah <b>klausa bebas</b>: ${ind.why}. “${dep.text}” ialah <b>klausa bergantung</b>: ${dep.why}. Perkataan seperti <i>when, because, although, if</i> dan <i>since</i> memulakan klausa bergantung.</p>
      <p>Frasa menambah butiran tetapi tidak dapat membentuk ayat: ${M.PHRASES.map(p => `“${p}”`).join(', ')}. Klausa bergantung yang berdiri sendiri ialah <b>serpihan ayat</b>: “When the bell rang.” Sambungkannya dengan klausa bebas.</p>`,
    cam: { target: [ST.clause, -0.4, 0], az: -6, el: 10, dist: 58 }, lit: 'pairs', look: {}, scene: 'clause',
    fig: "Subjek bercantum dengan kata kerja",
  },
  {
    kicker: "8.2 · Gred 7", title: "Empat jenis ayat", sub: "ayat tunggal, majmuk, kompleks, majmuk-kompleks",
    body: `
      <p class="lede">Ayat dinamakan mengikut klausa yang dikandunginya.</p>
      <table class="data"><tr><th>jenis</th><th>klausa</th><th>contoh</th></tr>${M.TYPES.map(t => `<tr><td>${t.name}</td><td>${t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')}</td><td>${t.ex}</td></tr>`).join('')}</table>
      <p>Sambungkan dua klausa bebas dengan koma dan konjungsi penyelaras (<i>${M.FANBOYS.join(', ')}</i>), atau dengan koma bertitik. Menyambungkannya hanya dengan koma menghasilkan <b>sambungan koma</b> (comma splice). Mencampurkan keempat-empat jenis menjadikan tulisan lebih mudah dibaca dan membolehkan anda menunjukkan bagaimana idea berkaitan.</p>`,
    cam: { target: [ST.types - 1.4, 0, 0], az: 0, el: 6, dist: 50 }, lit: 'typeshown', look: {}, scene: 'types',
    fig: "Ayat mengikut klausanya",
  },
  {
    kicker: "8.3 · Gred 8", title: "Verbal", sub: "gerund, participel dan infinitif",
    body: `
      <p class="lede"><b>Verbal</b> ialah bentuk kata kerja yang digunakan sebagai golongan kata yang lain.</p>
      ${M.VERBALS.map(v => `<p><b>${v.name}</b> (“${v.form}”) berfungsi sebagai ${v.job}: ${v.ex}</p>`).join('')}
      <p>Gerund dan participel kini kelihatan sama (kedua-duanya berakhir dengan <i>-ing</i>). Bezakannya mengikut tugasnya: gerund menamakan sesuatu (“Swimming is…”); participel memerihalkan kata nama (“the swimming dog”).</p>`,
    cam: { target: [ST.verbals, -0.4, 0], az: 0, el: 6, dist: 53 }, lit: 'verbal', look: {}, scene: 'verbals',
    fig: "Satu kata kerja, tiga tugas",
  },
  {
    kicker: "8.4 · Gred 8", title: "Ayat aktif dan pasif", sub: "siapa yang melakukan tindakan, dan siapa yang disebut dahulu",
    body: `
      <p class="lede">Dalam <b>ayat aktif</b>, subjek melakukan tindakan. Dalam <b>ayat pasif</b>, subjek menerimanya.</p>
      ${q(`Active: ${M.ACTIVE.join(' ')}`)}${q(`Passive: ${M.PASSIVE.join(' ')}`)}
      <p>Ayat pasif menggunakan satu bentuk <i>be</i> serta participel lampau (<i>was chased</i>), dan pelaku berpindah ke frasa “by”, atau hilang: “The window was broken.” Oleh siapa?</p>
      <p>Ayat aktif biasanya lebih jelas dan lebih kuat. Gunakan ayat pasif apabila pelaku tidak diketahui atau tidak penting (“The museum was built in 1902”) atau apabila anda mahu pembaca menumpukan perhatian pada perkara yang dikenakan tindakan.</p>`,
    cam: { target: [ST.voice, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'doer', look: {}, scene: 'voice',
    fig: "Pelaku berpindah",
  },
  {
    kicker: "8.5 · Gred 7", title: "Pengubah suai yang salah letak", sub: "perkataan penerang di tempat yang salah",
    body: `
      <p class="lede"><b>Pengubah suai</b> memerihalkan perkataan lain. Letakkannya bersebelahan dengan perkataan yang diperihalkannya, jika tidak ayat itu mengatakan sesuatu yang tidak anda maksudkan.</p>
      ${q(`${M.WRONG.join(' ')}`)}
      <p>Di sini, “driving to school” berada di sebelah “a deer,” jadi kelihatan seolah-olah rusa itu yang memandu. Alihkannya ke sebelah orang yang memandu:</p>
      ${q(`${M.RIGHT.join(' ')}`)}
      <p><b>Pengubah suai tergantung</b> langsung tiada apa-apa dalam ayat itu untuk diperihalkan: “Walking home, the rain started.” (Hujan itu tidak berjalan.) Betulkannya dengan menamakan siapa yang melakukannya: “Walking home, I got caught in the rain.”</p>`,
    cam: { target: [ST.modifier, 0.4, 0], az: 0, el: 10, dist: 42 }, lit: 'modifier', look: {}, scene: 'modifier',
    fig: "Mengalihkan pengubah suai",
  },
];

export const PLATES = {
  dependent: { text: "Klausa bergantung: ada subjek dan kata kerja, tetapi bukan fikiran yang lengkap.", facts: () => [['clause', dep.text]] },
  independent: { text: "Klausa bebas: satu fikiran yang lengkap.", facts: () => [['clause', ind.text]] },
  pairs: { text: "Subjek setiap klausa bercantum dengan kata kerjanya.", facts: () => [['dependent', "bell / rang"], ['independent', "students / left"]] },
  clauses: { text: "Blok klausa: yang tinggi ialah klausa bebas, yang pendek ialah klausa bergantung.", facts: () => M.TYPES.map(t => [t.name, t.parts.map(p => p === 'I' ? 'independent' : 'dependent').join(' + ')]) },
  typeshown: { text: "Jenis ayat yang ditunjukkan.", facts: s => { const t = M.TYPES[M.typeAt(M.U(s, 'types'))]; return [['type', t.name], ['example', t.ex]]; } },
  verb: { text: `Kata kerja “${M.VERB}”.`, facts: () => [] },
  jobs: { text: "Tiga tugas yang boleh dilakukan oleh verbal.", facts: () => M.VERBALS.map(v => [v.name, v.job]) },
  verbal: { text: "Kata kerja itu, dalam bentuk yang melakukan tugas itu.", facts: s => { const v = M.VERBALS[M.verbalAt(M.U(s, 'verbals'))]; return [['verbal', v.name], ['form', v.form]]; } },
  doer: { text: "Pelaku tindakan: the dog.", facts: s => [['voice', M.voiceU(M.U(s, 'voice')) > 0.5 ? 'passive' : 'active']] },
  receiver: { text: "Penerima tindakan: the ball.", facts: () => [] },
  verbpart: { text: "Kata kerja: “chased” dalam ayat aktif, “was chased” dalam ayat pasif.", facts: () => [] },
  words: { text: "Bahagian ayat yang selebihnya.", facts: () => [] },
  modifier: { text: "Pengubah suai “driving to school”.", facts: s => [['describes', M.fixU(M.U(s, 'modifier')) > 0.5 ? "I (betul)" : "a deer (salah)"]] },
  target: { text: "Perkataan yang dihubungkan dengan pengubah suai itu.", facts: () => [] },
};
