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
    kicker: "Bab 3", title: "Puisi dan bahasa kiasan", sub: "mengatakan satu hal dalam bentuk hal lain",
    body: `
      <p class="lede">Penyair memadatkan makna ke dalam sedikit kata. Mereka membandingkan, mengulang bunyi, dan memilih kata karena rasanya, bukan hanya artinya.</p>
      <p>Bahasa yang maknanya lebih dari kata-kata harfiahnya adalah <b>bahasa kiasan</b>. Saat Robert Burns menulis bahwa kekasihnya “like a red, red rose,” ia tidak bermaksud bahwa kekasihnya punya kelopak. Maksudnya ia cantik dan segar, seperti mawar. Gambar ini menunjukkan sifat-sifat itu berpindah dari mawar ke sang kekasih.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: 0, el: 6, dist: 52 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Sifat berpindah lewat perbandingan",
  },
  {
    kicker: "3.1 · Kelas 6", title: "Simile dan metafora", sub: "perbandingan, dengan dan tanpa “like”",
    body: `
      <p class="lede"><b>Simile</b> membandingkan dua hal yang berbeda memakai <i>like</i> atau <i>as</i> (seperti atau bagai). <b>Metafora</b> membuat perbandingan secara langsung, dengan menyatakan satu hal <i>adalah</i> hal lain.</p>
      ${poem(M.BURNS, "Robert Burns, “A Red, Red Rose” (1794), baris 1–4")}
      <p>Burns memakai dua simile. Kekasihnya seperti mawar (cantik, “newly sprung”) dan seperti melodi (manis, selaras).</p>
      ${poem(M.HOPE.slice(0, 1), "Emily Dickinson, 1891, baris 1")}
      <p>Perbandingan Dickinson tidak memakai <i>like</i>: harapan begitu saja adalah “the thing with feathers.” Itu metafora. Untuk menjelaskan sebuah perbandingan, sebutkan <b>pokok yang dibicarakan</b> (${simile.main}; ${metaphor.main}), <b>pembanding</b> (${simile.comp}; ${metaphor.comp}), dan sifat-sifat yang berpindah.</p>`,
    cam: { target: [ST.compare, 0.3, 0], az: -8, el: 8, dist: 46 }, lit: 'traits', look: {}, scene: 'compare',
    fig: "Simile di atas, metafora di bawah",
  },
  {
    kicker: "3.2 · Kelas 7", title: "Metafora yang diperluas dan personifikasi", sub: "perbandingan yang terus berlanjut, dan benda yang diberi sifat manusia",
    body: `
      <p class="lede"><b>Metafora yang diperluas</b> membawa satu perbandingan melewati banyak baris.</p>
      ${poem(M.HOPE, "Emily Dickinson, “Hope is the thing with feathers,” pertama kali terbit 1891, bait 1–2")}
      <p>Burung itu tidak pernah meninggalkan puisi. Ia punya ${M.BIRD_WORDS.slice(0, 1)}, ia ${M.BIRD_WORDS.slice(1, 3).join(' and ')}, ia ${M.BIRD_WORDS[3]}, ia “sweetest in the gale,” dan ia “kept so many warm.” Setiap detail mengatakan sesuatu tentang harapan: harapan hidup di dalam kita, terus berlanjut di masa sulit, dan menghibur orang lain.</p>
      <p><b>Personifikasi</b> memberi sifat manusia kepada sesuatu yang bukan manusia. Dalam puisi Robert Frost “Nothing Gold Can Stay,” alam diberi kata ganti perempuan: “${M.FROST[1]}”</p>`,
    cam: { target: [ST.hope + 0.6, -0.4, 0], az: 0, el: 6, dist: 44 }, lit: 'birdLines', look: {}, scene: 'hope',
    fig: "Burung itu, baris demi baris",
  },
  {
    kicker: "3.3 · Kelas 7", title: "Bunyi sebuah puisi", sub: "rima, pola rima, dan aliterasi",
    body: `
      <p class="lede">Puisi dibuat untuk didengar. Bunyi yang diulang mengikat baris-baris dan membuat kata-kata menonjol.</p>
      ${poem(M.FROST, "Robert Frost, “Nothing Gold Can Stay,” from <i>New Hampshire</i> (1923)")}
      <p><b>Rima akhir</b> mengulang bunyi akhir baris: ${M.END.filter((_, i) => i % 2 === 0).map((w, k) => `${w}/${M.END[2 * k + 1]}`).join(', ')}. <b>Pola rima</b> memberi huruf berikutnya pada tiap bunyi akhir yang baru: puisi ini berpola <i>${M.SCHEME}</i>, 4 pasang baris yang berima, atau <b>kuplet</b>.</p>
      <p><b>Aliterasi</b> mengulang bunyi konsonan awal pada kata-kata yang berdekatan: “${M.FROST[M.ALLIT[0].line]}” (${M.ALLIT[0].sound}) dan “${M.FROST[M.ALLIT[1].line]}” (${M.ALLIT[1].sound}). Bunyi yang berulang memperlambat baris dan membuatnya mudah diingat.</p>`,
    cam: { target: [ST.sound - 1.2, -0.2, 0], az: 0, el: 6, dist: 46 }, lit: 'rhymes', look: {}, scene: 'sound',
    fig: "Kuplet dan aliterasi",
  },
  {
    kicker: "3.4 · Kelas 6", title: "Konotasi dan nada", sub: "rasa yang dibawa sebuah kata",
    body: `
      <p class="lede"><b>Denotasi</b> sebuah kata adalah arti dalam kamus. <b>Konotasi</b>-nya adalah rasa atau gagasan yang menyertainya.</p>
      <p>Coba satu kalimat dalam tiga cara: “${M.TONE.frame[0]} ___ ${M.TONE.frame[1]}” ${M.TONE.words.map(t => `Dengan <i>${t.w}</i>, kesannya ${t.feel}.`).join(' ')}</p>
      <p>Ketiga kata kerja itu berarti udara bergerak. Hanya konotasinya yang berubah, dan bersamanya <b>nada</b>, yaitu sikap penulis yang dirasakan pembaca. Penyair memilih kata dengan mempertimbangkan hal ini: badai Dickinson “sore,” dan ia akan “abash” sang burung; kedua kata membuat badai terasa kejam, bukan hanya kuat.</p>`,
    cam: { target: [ST.tone, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'word', look: {}, scene: 'tone',
    fig: "Satu kalimat, tiga nada",
  },
  {
    kicker: "3.5 · Kelas 8", title: "Cara bentuk menciptakan makna", sub: "baris, bait, dan struktur",
    body: `
      <p class="lede"><b>Bentuk</b> sebuah puisi, yaitu baris, bait, dan polanya, adalah bagian dari apa yang dikatakannya.</p>
      <p>“Nothing Gold Can Stay” punya 8 baris pendek dalam 4 kuplet. Setiap kuplet turun satu langkah dari sesuatu yang keemasan: ${M.STEPS.map(s => s.fall).join('; ')}. Baris terakhir, “${M.FROST[7]}”, menyatakan pola yang ditunjukkan langkah-langkah itu.</p>
      <p>Bentuknya cocok dengan maknanya. Barisnya pendek, seperti saat-saat keemasan itu; puisi selesai hampir secepat ia dimulai. Puisi Dickinson bekerja berbeda: 3 bait dengan 4 baris (<b>kuatrain</b>). Bait pertama mengatakan apa itu harapan, bait kedua mengujinya dalam badai, dan bait ketiga mengatakan harapan tidak pernah meminta “a crumb” sebagai balasan.</p>
      <p>Untuk menganalisis bentuk, tanyakan: bagaimana puisi itu dibagi, apa yang berubah dari satu bagian ke bagian berikutnya, dan mengapa penyair mungkin menyusunnya begitu?</p>`,
    cam: { target: [ST.form - 0.4, 0.4, 0], az: -10, el: 10, dist: 46 }, lit: 'gold', look: {}, scene: 'form',
    fig: "Empat langkah turun",
  },
];

export const PLATES = {
  comp: { text: "Pembanding: apa yang dijadikan perbandingan oleh penyair.", facts: () => M.COMPARE.map(c => [c.kind, c.comp]) },
  main: { text: "Pokok yang dibicarakan: tentang apa perbandingan itu.", facts: () => M.COMPARE.map(c => [c.kind, c.main]) },
  traits: { text: "Sifat yang dibawa tiap perbandingan.", facts: () => M.COMPARE.map(c => [c.main, c.traits.join(', ')]) },
  hopeText: { text: "Puisi Dickinson: dua dari tiga bait empat barisnya yang pertama.", facts: () => [['lines', `${M.HOPE.filter(l => l).length}`]] },
  birdLines: { text: "Baris-baris yang menjaga burung tetap bernyanyi: metafora yang diperluas.", facts: s => [["sudah ditandai", `${M.birdAt(M.U(s, 'hope'))} of ${M.BIRD_LINES.length}`]] },
  frost: { text: "Puisi Frost: 8 baris, 4 kuplet.", facts: () => [["pola rima", M.SCHEME]] },
  rhymes: { text: "Rima akhir, dihubungkan berpasangan.", facts: s => { const k = M.pairAt(M.U(s, 'sound')); return [['now', `${M.END[2 * k]} / ${M.END[2 * k + 1]}`]]; } },
  allit: { text: "Aliterasi: bunyi awal yang berulang.", facts: () => M.ALLIT.map(a => [`${a.sound}-sound`, a.words.join(', ')]) },
  sentence: { text: "Satu kalimat, dengan tempat kosong untuk kata kerja.", facts: () => [] },
  word: { text: "Kata kerjanya: denotasinya sama setiap kali, konotasinya berbeda.", facts: s => { const t = M.TONE.words[M.toneAt(M.U(s, 'tone'))]; return [['word', t.w], ['feels', t.feel]]; } },
  dial: { text: "Nada yang dipancarkan kalimat itu, dari tenang sampai mengancam.", facts: () => [] },
  steps: { text: "Empat kuplet sebagai empat langkah turun.", facts: () => [['couplets', `${M.STEPS.length}`]] },
  gold: { text: "Sesuatu yang keemasan, kehilangan emasnya di setiap langkah.", facts: s => [['couplet', `${Math.min(4, Math.floor(M.stepAt(M.U(s, 'form'))) + 1)} of ${M.STEPS.length}`]] },
};
