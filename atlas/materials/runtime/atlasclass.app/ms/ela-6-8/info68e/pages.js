// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The article and every sentence quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const article = M.ARTICLE.map(p => q(p.join(' '))).join('');
const S = i => M.SENTENCES[i];

export const PAGES = [
  {
    kicker: "Bab 4", title: "Membaca teks maklumat", sub: "idea utama, bukti dan struktur",
    body: `
      <p class="lede">Teks maklumat menerangkan cara dunia berfungsi. Membacanya dengan baik bermaksud mencari perkara utama, fakta yang menyokongnya dan cara penulis menyusunnya.</p>
      <p>Bab ini membaca satu artikel pendek, “${M.TITLE}”:</p>
      ${article}`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -10, el: 12, dist: 50 }, lit: 'waggle', look: {}, scene: 'dance',
    fig: "The waggle dance, and the flight it points to",
  },
  {
    kicker: "4.1 · Gred 6", title: "Idea utama dan butiran sokongan", sub: "tentang apa teks itu sebenarnya",
    body: `
      <p class="lede"><b>Idea utama</b> ialah perkara terpenting dalam sesebuah teks. <b>Butiran sokongan</b> ialah fakta, contoh dan penerangan yang mengembangkannya.</p>
      <p>Idea utama artikel itu: “${M.CENTRAL}” Setiap perenggan seterusnya menyokongnya: ${M.DETAILS.map(d => d.text).join('; ')}.</p>
      <p>Untuk mencari idea utama, tanya apakah yang sama pada setiap perenggan. Perenggan pertama selalunya menunjuk kepadanya (“She has told them where to go with a dance”). Kemudian semak: adakah setiap butiran membantu menerangkannya? Jika tidak, butiran itu bukan sebahagian daripada idea utama.</p>`,
    cam: { target: [ST.central, 0.2, 0], az: -6, el: 8, dist: 40 }, lit: 'idea', look: {}, scene: 'central',
    fig: "Satu idea utama pada empat sokongan",
  },
  {
    kicker: "4.2 · Gred 7", title: "Memetik bukti teks", sub: "sokongan terkuat, dipetik",
    body: `
      <p class="lede">Satu dakwaan tentang teks memerlukan <b>bukti</b>: perkataan daripada teks yang menunjukkan ia benar. Sesetengah bukti lebih kuat daripada bukti lain.</p>
      <p>Dakwaan: “${M.CLAIM}” Dalam rajah, tiga ayat dicuba satu demi satu.</p>
      <p>“${S(M.EVIDENCE[0].s)}” ialah yang <b>paling kuat</b>: ${M.EVIDENCE[0].why}. “${S(M.EVIDENCE[1].s)}” memberi <b>sedikit</b> sokongan: ${M.EVIDENCE[1].why}. “${S(M.EVIDENCE[2].s)}” <b>tidak berkaitan</b>: ${M.EVIDENCE[2].why}.</p>
      <p>Petik bukti dengan menyalin perkataan yang tepat dalam tanda petikan dan terangkan bagaimana ia menyokong dakwaan anda. Gunakan beberapa bukti apabila satu tidak mencukupi.</p>`,
    cam: { target: [ST.cite + 1.6, -0.6, 0], az: 0, el: 6, dist: 50 }, lit: 'evidence', look: {}, scene: 'cite',
    fig: "Tiga ayat, satu dakwaan",
  },
  {
    kicker: "4.3 · Gred 6", title: "Struktur teks", sub: "cara penulis menyusun maklumat",
    body: `
      <p class="lede"><b>Struktur teks</b> ialah corak yang digunakan penulis untuk menyusun idea. Lima corak adalah biasa.</p>
      <table class="data"><tr><th>struktur</th><th>kata isyarat</th></tr>${M.STRUCTURES.map(s => `<tr><td>${s.name}</td><td><i>${s.signal}</i></td></tr>`).join('')}</table>
      <p>“${M.TITLE}” kebanyakannya berstruktur <b>huraian</b>: ia memerihalkan tarian itu dan maksud setiap bahagiannya. Di dalamnya, perenggan kedua menggunakan <b>urutan</b> (“Then she circles back”). Penulis sering mencampurkan struktur; namakan yang menyusun paling banyak.</p>
      <p>Mengetahui struktur membantu anda membuat nota: urutan menjadi senarai bernombor, perbandingan menjadi carta dua lajur.</p>`,
    cam: { target: [ST.structures, 0, 0], az: 0, el: 8, dist: 48 }, lit: 'pointer', look: {}, scene: 'structures',
    fig: "Lima struktur",
  },
  {
    kicker: "4.4 · Gred 8", title: "Cara perenggan membina satu idea", sub: "setiap ayat ada tugasnya",
    body: `
      <p class="lede">Dalam perenggan yang dibina dengan baik, setiap ayat berperanan mengembangkan satu idea utama.</p>
      ${q(M.ARTICLE[M.PARA].join(' '))}
      <p>${M.ARTICLE[M.PARA].map((t, i) => `${M.ROLES[i].role}, “${t}”, ${M.ROLES[i].does}.`).join(' ')}</p>
      <p>Apabila anda menganalisis perenggan, nyatakan apa yang ditambah oleh setiap ayat: adakah ia menyatakan idea, mentakrifkan istilah, memberi contoh atau menerangkan sebab? Buang satu ayat dan lihat apa yang hilang daripada perenggan itu.</p>`,
    cam: { target: [ST.para, 0.2, 0], az: 0, el: 8, dist: 44 }, lit: 'topic', look: {}, scene: 'para',
    fig: "Tiga ayat, bertindan",
  },
  {
    kicker: "4.5 · Gred 6", title: "Teks dan visual bersama", sub: "gambar rajah menyatakan apa yang perkataan tidak dapat",
    body: `
      <p class="lede">Teks maklumat sering menambah <b>ciri teks</b>: tajuk, foto, kapsyen, peta dan gambar rajah. Setiap satu menambah maklumat yang tidak ada dalam perkataan sahaja.</p>
      <p>Rajah ini ialah gambar rajah untuk artikel itu. Di sebelah kiri, sarang: larian bergoyang lebah condong ${M.ANGLE}° ke kanan daripada lurus ke atas. Di sebelah kanan, tanah dilihat dari atas: bunga terletak ${M.ANGLE}° ke kanan matahari. Perkataan menyatakan bahawa sudut itu sepadan; gambar rajah membolehkan anda melihatnya.</p>
      <p>Untuk menggunakan visual, baca bersama teks: apa yang diwakili setiap bahagian, dan ayat mana yang diterangkannya? Di sini gambar rajah menggambarkan satu ayat: “${S(8)}”</p>
      <p>Artikel itu berakhir dengan saintis yang menemui perkara ini, Karl von Frisch, yang berkongsi Hadiah Nobel ${M.NOBEL.year} pada ${M.NOBEL.prize} dengan ${M.NOBEL.with.join(' and ')}.</p>`,
    cam: { target: [ST.dance + 0.2, 0, 0], az: -18, el: 16, dist: 44 }, lit: 'flight', look: {}, scene: 'dance',
    fig: "Gambar rajah tarian itu",
  },
];

export const PLATES = {
  comb: { text: "Sarang madu: dinding tegak di dalam sarang yang gelap. Di atasnya, lurus ke atas mewakili matahari.", facts: () => [] },
  waggle: { text: "Larian bergoyang: sudutnya daripada lurus ke atas ialah sudut penerbangan daripada matahari.", facts: () => [['angle', `${M.ANGLE}° ke kanan daripada atas`]] },
  bee: { text: "Lebah yang menari, bergoyang pada larian lurus dan berpusing kembali.", facts: s => { const b = M.bee(M.U(s, 'dance')); return [['now', b.run ? "larian bergoyang" : `pusingan kembali, ${b.side < 0 ? 'left' : 'right'}`]]; } },
  field: { text: "Di luar, dilihat dari atas: sarang, arah matahari dan bunga.", facts: () => [['flowers', `${M.ANGLE}° ke kanan matahari`]] },
  flight: { text: "Penerbangan yang digambarkan oleh tarian itu.", facts: () => [['direction', `${M.ANGLE}° ke kanan matahari`], ['distance', "ditunjukkan oleh panjang larian"]] },
  pillars: { text: "Butiran sokongan, satu daripada setiap perenggan seterusnya.", facts: () => M.DETAILS.map(d => [`paragraph ${d.para + 1}`, d.text]) },
  idea: { text: "Idea utama seluruh artikel.", facts: () => [['idea', M.CENTRAL]] },
  article: { text: "Artikel itu, satu palang bagi setiap ayat.", facts: () => [['sentences', `${M.SENTENCES.length}`], ['paragraphs', `${M.ARTICLE.length}`]] },
  claim: { text: "Satu dakwaan tentang artikel yang memerlukan bukti.", facts: () => [['claim', M.CLAIM]] },
  evidence: { text: "Ayat yang dikemukakan sebagai bukti, daripada yang terkuat hingga yang tidak berkaitan.", facts: s => { const e = M.EVIDENCE[M.citeAt(M.U(s, 'cite'))]; return [["yang ini", e.strength]]; } },
  shapes: { text: "Lima struktur teks, masing-masing dilukis sebagai bentuk bahagiannya.", facts: () => [] },
  pointer: { text: "Struktur yang ditunjukkan.", facts: s => { const st = M.STRUCTURES[M.structAt(M.U(s, 'structures'))]; return [['structure', st.name], ["kata isyarat", st.signal]]; } },
  paragraph: { text: "Perenggan ketiga, ayatnya bertindan mengikut urutan.", facts: () => [['sentences', `${M.ARTICLE[M.PARA].length}`]] },
  topic: { text: "Ayat topik: idea yang dikembangkan oleh perenggan itu.", facts: () => [['sentence', M.ARTICLE[M.PARA][0]]] },
};
