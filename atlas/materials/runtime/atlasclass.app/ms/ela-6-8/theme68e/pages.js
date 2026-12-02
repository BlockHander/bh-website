// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. The story and every line quoted come from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const q = l => `<p class="quote" style="font: 17px/1.5 var(--serif); color: var(--strong); margin: 4px 0 4px 14px">${l}</p>`;
const story = M.PARTS.map(p => q(p.lines.map(i => M.STORY[i]).join(' '))).join('');

export const PAGES = [
  {
    kicker: "Bab 2", title: "Tema dan sudut pandangan", sub: "apa maksud sesebuah cerita, dan siapa yang menceritakannya",
    body: `
      <p class="lede">Sebuah cerita bukan sekadar tentang apa yang berlaku. Di bawah peristiwa itu terdapat <b>tema</b>, dan setiap cerita diceritakan dari satu <b>sudut pandangan</b>.</p>
      <p>Bab ini membaca satu cerita yang sangat pendek, “The Seed Jars”:</p>
      ${story}`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: 0, el: 6, dist: 60 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Butiran naik menjadi tema",
  },
  {
    kicker: "2.1 · Gred 6", title: "Topik dan tema", sub: "satu perkataan, atau satu mesej",
    body: `
      <p class="lede"><b>Topik</b> ialah tentang apa sesebuah cerita, dalam satu atau dua perkataan. <b>Tema</b> ialah apa yang dikatakan cerita itu tentang topik tersebut, dalam satu ayat penuh.</p>
      <p>Topik “The Seed Jars” ialah ${M.TOPIC}. Temanya ialah pernyataan tentang kemurahan hati: “${M.THEME}”</p>
      <p>Cerita jarang menyatakan temanya. Anda membuat inferens daripada butiran, terutamanya daripada apa yang berubah dan bagaimana konflik berakhir. Di sini, ${M.DETAILS.filter(d => d.theme).map(d => d.text).join(', ')}. Hakikat bahawa butiran seperti “${M.DETAILS.find(d => !d.theme).text}” berada di bawah tema itulah intinya: bukan setiap butiran membawa tema.</p>
      <p>Tema bukan satu perkataan (“generosity”) dan bukan ringkasan plot (“a man lends seeds”). Ujinya: adakah ia terpakai pada kehidupan di luar cerita ini?</p>`,
    cam: { target: [ST.theme + 0.5, 0.6, 0], az: -8, el: 8, dist: 54 }, lit: 'theme', look: {}, scene: 'theme',
    fig: "Empat butiran membawa tema",
  },
  {
    kicker: "2.2 · Gred 7", title: "Cara tema berkembang", sub: "permulaan, pertengahan dan pengakhiran masing-masing menambahnya",
    body: `
      <p class="lede">Tema dibina sepanjang keseluruhan sesebuah teks. Setiap bahagian melakukan kerjanya sendiri.</p>
      <p>${M.DEVELOP.map(d => `<b>${d.part}</b> ${d.adds}.`).join(' ')}</p>
      <p>Untuk menganalisis cara tema berkembang, lihat di mana cerita bermula, apa yang menguji watak, dan bagaimana konflik diselesaikan. Pengakhiran sering mengesahkan atau menyangkal permulaan: jiran yang mentertawakannya ialah mereka yang membawa benih itu.</p>`,
    cam: { target: [ST.develop, 0.4, 0], az: 0, el: 6, dist: 52 }, lit: 'growth', look: {}, scene: 'develop',
    fig: "Tema, bahagian demi bahagian",
  },
  {
    kicker: "2.3 · Gred 6", title: "Ringkasan yang objektif", sub: "peristiwa penting, mengikut turutan, tanpa pendapat",
    body: `
      <p class="lede"><b>Ringkasan</b> menceritakan semula peristiwa utama secara ringkas, mengikut turutan dan dengan perkataan anda sendiri. Ringkasan yang <b>objektif</b> tidak menyertakan pendapat anda.</p>
      <p>Dalam rajah, setiap pernyataan disusun. Peristiwa penting dimasukkan: ${M.SORT.filter(d => d.keep).map(d => d.text).join('; ')}. Pendapat (“${M.SORT.filter(d => d.why === 'an opinion').map(d => d.text).join('”, “')}”) dan butiran kecil (“${M.SORT.find(d => d.why === 'a minor detail').text}”) dibuang.</p>
      <p>Ujian untuk pendapat: bolehkah seseorang tidak bersetuju dengannya secara munasabah? Ujian untuk butiran kecil: adakah cerita itu masih masuk akal tanpanya?</p>`,
    cam: { target: [ST.summary, 0.4, 0], az: 0, el: 8, dist: 52 }, lit: 'sumtray', look: {}, scene: 'summary',
    fig: "Menyusun ringkasan",
  },
  {
    kicker: "2.4 · Gred 6", title: "Sudut pandangan", sub: "siapa yang menceritakan cerita, dan berapa banyak yang dia tahu",
    body: `
      <p class="lede"><b>Sudut pandangan</b> ialah kedudukan tempat cerita diceritakan.</p>
      <p>Dalam <b>orang pertama</b>, seorang watak menceritakan cerita menggunakan “I”: ${M.SAMPLES.first} Kita hanya tahu apa yang diketahui dan difikirkan oleh watak itu.</p>
      <p>Dalam <b>orang ketiga terhad</b>, seorang pencerita di luar cerita menggunakan “he,” “she” dan “they,” tetapi mengikuti fikiran satu watak: ${M.SAMPLES.limited}</p>
      <p>Dalam <b>orang ketiga serba tahu</b>, pencerita tahu fikiran setiap watak, malah masa depan: ${M.SAMPLES.omni}</p>
      <p>Sudut pandangan menentukan apa yang boleh dipelajari oleh pembaca. Pencerita orang pertama mungkin silap tentang orang lain, kerana kita hanya melihat mereka dari luar.</p>`,
    cam: { target: [ST.pov - 1, 1.2, 0], az: 0, el: 10, dist: 50 }, lit: 'narrator', look: {}, scene: 'pov',
    fig: "Tiga sudut pandangan",
  },
  {
    kicker: "2.5 · Gred 8", title: "Ironi dramatik", sub: "apabila pembaca tahu lebih daripada watak",
    body: `
      <p class="lede"><b>Ironi dramatik</b> ialah jurang antara apa yang diketahui oleh watak dan apa yang diketahui oleh pembaca.</p>
      <p>Bayangkan “The Seed Jars” diceritakan dengan cara lain: pada musim luruh, pembaca ditunjukkan bahawa ${M.IRONY.secret}, sementara ${M.IRONY.thinks}. Setiap babak kerisauannya kini dibaca secara berbeza, kerana kita tahu apa yang tidak diketahuinya.</p>
      <p>Jurang itu boleh mencipta <b>suspens</b> (adakah dia akan tahu pada masanya?) atau <b>jenaka</b> (seorang watak dengan yakin tersilap). Apabila anda melihatnya, tanya apa yang diperoleh pengarang dengan membiarkan pembaca mengetahui rahsia itu.</p>`,
    cam: { target: [ST.irony, 0.6, 0], az: 24, el: 14, dist: 46 }, lit: 'secret', look: {}, scene: 'irony',
    fig: "Melepasi dinding",
  },
];

export const PLATES = {
  story: { text: "“The Seed Jars,” baris demi baris. Butiran datang dari sini.", facts: () => [['lines', `${M.STORY.length}`]] },
  theme: { text: "Tema: apa yang dikatakan cerita tentang topiknya, sebagai satu ayat.", facts: () => [['topic', M.TOPIC], ['theme', M.THEME]] },
  details: { text: "Butiran daripada cerita. Empat membawa tema; satu tidak.", facts: () => [["membawanya", `${M.DETAILS.filter(d => d.theme).length} of ${M.DETAILS.length}`]] },
  parts: { text: "Permulaan, pertengahan dan pengakhiran cerita.", facts: () => [['parts', M.PARTS.map(p => p.name).join(', ')]] },
  growth: { text: "Betapa sempurnanya tema dibentuk selepas setiap bahagian (satu pembacaan).", facts: s => { const p = M.developAt(M.U(s, 'develop')); const d = M.DEVELOP[Math.min(2, Math.floor(p))]; return [['part', d.part], ['adds', d.adds]]; } },
  sumtray: { text: "Ringkasan: peristiwa penting sahaja, mengikut turutan.", facts: () => [['kept', `${M.SORT.filter(d => d.keep).length}`]] },
  cutbin: { text: "Apa yang ditinggalkan oleh ringkasan yang objektif.", facts: () => [['cut', `${M.SORT.filter(d => !d.keep).length}`]] },
  items: { text: "Pernyataan tentang cerita, disusun satu demi satu.", facts: s => { const d = M.SORT[M.sortAt(M.U(s, 'summary'))]; return [["yang ini", d.text], ['is', d.why]]; } },
  cast: { text: "Watak-watak dalam cerita.", facts: () => [['characters', M.CAST.join(', ')]] },
  narrator: { text: "Pencerita: suara yang menceritakan cerita.", facts: s => [["sudut pandangan", M.POVS[M.povAt(M.U(s, 'pov'))].name]] },
  view: { text: "Apa yang dapat dilihat oleh pencerita: fikiran yang boleh dimasuki oleh penceritaan.", facts: s => { const P = M.POVS[M.povAt(M.U(s, 'pov'))]; return [["fikiran yang dimasuki", P.sees.map(i => M.CAST[i]).join(', ')]]; } },
  wall: { text: "Apa yang berada di antara watak dan kebenaran.", facts: () => [] },
  secret: { text: "Apa yang diketahui oleh pembaca tetapi tidak diketahui oleh watak.", facts: () => [['secret', M.IRONY.secret]] },
  character: { text: "Mr. Abara, di sebelah dinding yang dekat.", facts: () => [['thinks', M.IRONY.thinks.replace('Mr. Abara thinks ', '')]] },
  reader: { text: "Pembaca, yang dapat melihat melepasi dinding.", facts: () => [] },
};
