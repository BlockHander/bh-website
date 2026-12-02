// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Every poem and line quoted comes from model.js.
//   Burns, "A Red, Red Rose" (1794): https://www.gutenberg.org/ebooks/1279
//   Dickinson, "Hope is the thing with feathers" (Poems, Second Series, 1891): https://www.gutenberg.org/ebooks/12242
//   Frost, "Nothing Gold Can Stay" (New Hampshire, 1923): https://www.gutenberg.org/ebooks/58611
import * as M from './model.js';
import { ST } from './world.js';

const poem = (lines, src) => `<ol class="passage" style="font: 16px/1.5 var(--serif); color: var(--strong); padding-left: 2.6em; margin: 8px 0 6px">${lines.map((l, i) => l ? `<li${i && !lines[i - 1] ? ' style="margin-top: .9em"' : ''}>${l}</li>` : '').join('')}</ol><p style="font: 12px var(--mono); color: var(--muted)">${src}</p>`;
const [simile, metaphor] = M.COMPARE;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Puisi dan bahasa kiasan", sub: "mengatakan satu perkara dalam bentuk perkara lain",
    body: `
      <p class="lede">Penyair memadatkan makna dalam sedikit perkataan. Mereka membandingkan, mengulang bunyi, dan memilih perkataan kerana perasaannya serta maknanya.</p>
      <p>Bahasa yang bermaksud lebih daripada perkataan literalnya ialah <b>bahasa kiasan</b>. Apabila Robert Burns menulis bahawa kekasihnya “like a red, red rose,” dia tidak bermaksud gadis itu mempunyai kelopak. Dia bermaksud gadis itu cantik dan segar, seperti sekuntum mawar. Rajah ini menunjukkan sifat-sifat itu berpindah daripada mawar kepada kekasih.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Sifat berpindah merentasi satu perbandingan",
  },
  {
    kicker: "3.1 · Gred 6", title: "Simile dan metafora", sub: "perbandingan, dengan dan tanpa “like”",
    body: `
      <p class="lede"><b>Simile</b> membandingkan dua perkara yang tidak serupa menggunakan <i>like</i> atau <i>as</i>. <b>Metafora</b> membuat perbandingan secara langsung, dengan mengatakan satu perkara <i>ialah</i> perkara lain.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), baris 1–4")}
      <p>Burns menggunakan dua simile. Kekasihnya seperti mawar (cantik, “newly sprung”) dan seperti melodi (manis, seirama).</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, baris 1")}
      <p>Perbandingan Dickinson tiada <i>like</i>: harapan itu sendiri ialah “the thing with feathers.” Itulah metafora. Untuk menerangkan satu perbandingan, namakan <b>subjek utama</b> (${simile.main}; ${metaphor.main}), <b>subjek perbandingan</b> (${simile.comp}; ${metaphor.comp}), dan sifat yang dipindahkan.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Simile di atas, metafora di bawah",
  },
  {
    kicker: "3.2 · Gred 7", title: "Metafora lanjutan dan personifikasi", sub: "perbandingan yang berterusan, dan benda yang diberi sifat manusia",
    body: `
      <p class="lede"><b>Metafora lanjutan</b> membawa satu perbandingan melalui banyak baris.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” pertama kali diterbitkan pada 1891, rangkap 1–2")}
      <p>Burung itu tidak pernah meninggalkan puisi ini. Ia mempunyai ${M.BIRD_WORDS.slice(0, 1)}, ia ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, ia ${M.BIRD_WORDS[3]}, ia “sweetest in the gale,” dan ia “kept so many warm.” Setiap butiran mengatakan sesuatu tentang harapan: ia hidup dalam diri kita, ia terus berjalan pada masa susah, dan ia menghiburkan orang lain.</p>
      <p><b>Personifikasi</b> memberi sifat manusia kepada sesuatu yang bukan manusia. Dalam “Nothing Gold Can Stay” karya Robert Frost, alam diberi kata ganti nama perempuan: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "Burung itu, baris demi baris",
  },
  {
    kicker: "3.3 · Gred 7", title: "Bunyi sesebuah puisi", sub: "rima, skema rima dan aliterasi",
    body: `
      <p class="lede">Puisi dicipta untuk didengar. Bunyi yang berulang mengikat baris bersama dan menjadikan perkataan menonjol.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>Rima akhir</b> mengulang bunyi akhir baris: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. <b>Skema rima</b> melabel setiap bunyi akhir baharu dengan huruf seterusnya: puisi ini ialah <i>${M.SCHEME}</i>, empat pasang baris yang berima, atau <b>kuplet</b>.</p>
      <p><b>Aliterasi</b> mengulang bunyi konsonan pertama dalam perkataan yang berdekatan: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) dan “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). Bunyi yang berulang memperlahankan baris itu dan menjadikannya mudah diingat.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "Kuplet dan aliterasi",
  },
  {
    kicker: "3.4 · Gred 6", title: "Konotasi dan nada", sub: "perasaan yang dibawa oleh sesuatu perkataan",
    body: `
      <p class="lede"><b>Denotasi</b> sesuatu perkataan ialah makna kamusnya. <b>Konotasi</b>nya ialah perasaan atau idea yang menyertainya.</p>
      <p>Cuba satu ayat dalam tiga cara: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `Dengan <i>${t.w}</i>, ia terasa ${t.feel}.`).join(' ')}</p>
      <p>Ketiga-tiga kata kerja bermaksud udara bergerak. Hanya konotasi yang berubah, dan bersamanya <b>nada</b>, sikap penulis yang dirasai oleh pembaca. Penyair memilih perkataan dengan mengambil kira hal ini: ribut Dickinson ialah “sore,” dan ia akan “abash” burung itu; kedua-dua perkataan menjadikan ribut itu terasa kejam, bukan sekadar kuat.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "Satu ayat, tiga nada",
  },
  {
    kicker: "3.5 · Gred 8", title: "Cara bentuk mencipta makna", sub: "baris, rangkap dan struktur",
    body: `
      <p class="lede"><b>Bentuk</b> sesebuah puisi, iaitu baris, rangkap dan coraknya, ialah sebahagian daripada apa yang dikatakannya.</p>
      <p>“Nothing Gold Can Stay” mempunyai lapan baris pendek dalam empat kuplet. Setiap kuplet turun satu langkah daripada sesuatu yang keemasan: ${M.STEPS.map(s => s.fall).join('; ')}. Baris terakhir, “${M.FROST[7]}”, menyatakan corak yang ditunjukkan oleh langkah-langkah itu.</p>
      <p>Bentuk itu sesuai dengan maknanya. Baris-barisnya pendek, seperti saat-saat keemasan; puisi itu tamat hampir sebaik sahaja ia bermula. Puisi Dickinson berfungsi secara berbeza: tiga rangkap empat baris (<b>kuatrin</b>). Rangkap pertama mengatakan apa itu harapan, yang kedua mengujinya dalam ribut, dan yang ketiga mengatakan harapan tidak pernah meminta “a crumb” sebagai balasan.</p>
      <p>Untuk menganalisis bentuk, tanya: bagaimana puisi itu dibahagikan, apa yang berubah dari satu bahagian ke bahagian seterusnya, dan mengapa penyair mungkin membinanya dengan cara ini?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "Empat langkah ke bawah",
  },
];

export const PLATES = {
  comp: { text: "Subjek perbandingan: perkara yang dibandingkan oleh penyair.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "Subjek utama: perkara yang menjadi pokok perbandingan.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "Sifat yang dipindahkan oleh setiap perbandingan.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Puisi Dickinson: dua daripada tiga rangkap empat barisnya yang pertama.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "Baris yang mengekalkan burung itu: metafora lanjutan.", facts: s => [["ditandakan setakat ini", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Puisi Frost: lapan baris, empat kuplet.", facts: () => [["skema rima", M.SCHEME]] },
  rhymes: { text: "Rima akhir, dihubungkan berpasangan.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "Aliterasi: bunyi pertama yang berulang.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "Satu ayat, dengan ruang kosong untuk kata kerja.", facts: () => [] },
  word: { text: "Kata kerja: denotasi yang sama setiap kali, konotasi yang berbeza.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "Nada yang dipancarkan oleh ayat itu, daripada tenang hingga mengancam.", facts: () => [] },
  steps: { text: "Empat kuplet sebagai empat langkah ke bawah.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "Sesuatu yang keemasan, kehilangan keemasannya pada setiap langkah.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
