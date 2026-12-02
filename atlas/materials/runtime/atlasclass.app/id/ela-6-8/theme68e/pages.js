// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Tema dan sudut pandang", sub: "apa arti sebuah cerita, dan siapa yang menceritakannya",
    body: `
      <p class="lede">Sebuah cerita bukan hanya tentang apa yang terjadi. Di bawah peristiwa-peristiwanya ada <b>tema</b>, dan setiap cerita dituturkan dari suatu <b>sudut pandang</b>.</p>
      <p>Bab ini membaca satu cerita yang sangat pendek, “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Detail naik menjadi tema",
  },
  {
    kicker: "2.1 · Kelas 6", title: "Topik dan tema", sub: "satu kata, atau sebuah pesan",
    body: `
      <p class="lede"><b>Topik</b> adalah tentang apa sebuah cerita, dalam satu atau dua kata. <b>Tema</b> adalah apa yang dikatakan cerita itu tentang topik tersebut, dalam satu kalimat utuh.</p>
      <p>Topik “The Seed Jars” adalah ${M.TOPIC}. Temanya adalah pernyataan tentang kedermawanan: “${M.THEME}”</p>
      <p>Cerita jarang menyatakan temanya. Kamu menyimpulkannya dari detail, terutama dari apa yang berubah dan bagaimana konflik berakhir. Di sini, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. Bahwa detail seperti “${M.DETAILS.find(d => !d.theme).text}” tetap berada di bawah tema memang intinya: tidak setiap detail membawa tema.</p>
      <p>Tema bukan satu kata (“generosity”) dan bukan ringkasan alur (“a man lends seeds”). Ujilah: apakah tema itu berlaku untuk kehidupan di luar cerita ini?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Empat detail membawa tema",
  },
  {
    kicker: "2.2 · Kelas 7", title: "Cara tema berkembang", sub: "awal, tengah, dan akhir masing-masing menambahkannya",
    body: `
      <p class="lede">Tema dibangun sepanjang seluruh teks. Setiap bagian mengerjakan tugasnya sendiri.</p>
      <p>${M.DEVELOP.map(d => `Bagian <b>${d.part}</b> ${d.adds}.`).join(' ')}</p>
      <p>Untuk menganalisis bagaimana tema berkembang, lihat di mana cerita dimulai, apa yang menguji para tokoh, dan bagaimana konflik diselesaikan. Akhir cerita sering meneguhkan atau membalikkan awalnya: para tetangga yang tertawa adalah mereka yang membawakan benih.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "Tema, bagian demi bagian",
  },
  {
    kicker: "2.3 · Kelas 6", title: "Ringkasan yang objektif", sub: "peristiwa penting, berurutan, tanpa opini",
    body: `
      <p class="lede"><b>Ringkasan</b> menceritakan ulang peristiwa utama dengan singkat, berurutan, dan dengan kata-katamu sendiri. Ringkasan yang <b>objektif</b> tidak memuat opinimu.</p>
      <p>Pada gambar, setiap pernyataan dipilah. Peristiwa penting masuk: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. Opini (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) dan detail kecil (“${M.SORT.find(d => d.why === 'a minor detail').text}”) dibuang.</p>
      <p>Ujian untuk opini: apakah orang bisa wajar tidak setuju dengannya? Ujian untuk detail kecil: apakah cerita masih masuk akal tanpanya?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "Memilah sebuah ringkasan",
  },
  {
    kicker: "2.4 · Kelas 6", title: "Sudut pandang", sub: "siapa yang menceritakan kisah, dan seberapa banyak yang ia ketahui",
    body: `
      <p class="lede"><b>Sudut pandang</b> adalah posisi tempat cerita dituturkan.</p>
      <p>Pada <b>orang pertama</b>, seorang tokoh menceritakan kisah dengan memakai “I”: ${M.SAMPLES.first} Kita hanya tahu apa yang diketahui dan dipikirkan tokoh itu.</p>
      <p>Pada <b>orang ketiga terbatas</b>, narator di luar cerita memakai “he,” “she,” dan “they,” tetapi mengikuti pikiran satu tokoh: ${M.SAMPLES.limited}</p>
      <p>Pada <b>orang ketiga serbatahu</b>, narator mengetahui pikiran setiap tokoh, bahkan masa depan: ${M.SAMPLES.omni}</p>
      <p>Sudut pandang menentukan apa yang bisa dipelajari pembaca. Narator orang pertama bisa keliru tentang orang lain, karena kita hanya melihat mereka dari luar.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "Tiga sudut pandang",
  },
  {
    kicker: "2.5 · Kelas 8", title: "Ironi dramatik", sub: "saat pembaca tahu lebih banyak daripada tokoh",
    body: `
      <p class="lede"><b>Ironi dramatik</b> adalah jarak antara apa yang diketahui tokoh dan apa yang diketahui pembaca.</p>
      <p>Bayangkan “The Seed Jars” diceritakan dengan cara lain: pada musim gugur, pembaca diperlihatkan bahwa ${M.IRONY.secret}, sementara ${M.IRONY.thinks}. Setiap adegan kekhawatirannya kini terbaca berbeda, karena kita tahu apa yang tidak ia ketahui.</p>
      <p>Jarak itu dapat menciptakan <b>ketegangan</b> (akankah ia tahu tepat waktu?) atau <b>humor</b> (seorang tokoh dengan yakin keliru). Saat kamu melihatnya, tanyakan apa yang didapat pengarang dengan membiarkan pembaca mengetahui rahasia itu.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "Melewati dinding",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars,” baris demi baris. Detail-detailnya berasal dari sini.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "Tema: apa yang dikatakan cerita tentang topiknya, dalam satu kalimat.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "Detail dari cerita. Empat membawa tema; satu tidak.", facts: () => [["membawanya", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "Awal, tengah, dan akhir cerita.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "Seberapa utuh tema terbentuk setelah tiap bagian (sebuah penilaian).", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "Ringkasan: hanya peristiwa penting, berurutan.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "Apa yang dibuang dari ringkasan objektif.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "Pernyataan tentang cerita, dipilah satu per satu.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["yang ini", d.text], ['is', d.why]]; } },
  cast: { text: "Para tokoh cerita.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "Narator: suara yang menceritakan kisah.", facts: s => [["sudut pandang", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "Apa yang bisa dilihat narator: pikiran-pikiran yang bisa dimasuki penuturan.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["pikiran yang dimasuki", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "Apa yang berdiri di antara tokoh dan kebenaran.", facts: () => [] },
  secret: { text: "Apa yang diketahui pembaca dan tidak diketahui tokoh.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara, di sisi dinding yang dekat.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "Pembaca, yang bisa melihat melewati dinding.", facts: () => [] },
};
