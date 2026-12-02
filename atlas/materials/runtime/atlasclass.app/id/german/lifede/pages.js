// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengarkan") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan masa kini", sub: "kehidupan sehari-hari, dan membandingkannya di antara komunitas",
    body: `
      <p class="lede">Unit 5 membahas bagaimana orang hidup sekarang: sekolah dan pekerjaan, makanan dan kesehatan, olahraga, media, perjalanan. Di sinilah kursus ini juga meminta kamu membandingkan.</p>
      <p>Pertanyaan esensial CED untuk unit ini:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>Gambar menyandingkan dua hari di sebuah kota Bavaria. Pada ${de("ein Werktag")} (biru) toko boleh buka dari ${M.clock(M.DAYS.work.shops[0])} sampai ${M.clock(M.DAYS.work.shops[1])}; orang pulang kerja untuk ${de("Feierabend")}, malam yang menjadi milikmu, dan banyak keluarga makan ${de("Abendbrot")}, makan malam dingin berupa roti, keju, dan daging dingin. Pada ${de("ein Sonntag")} (merah) toko tutup sepanjang hari: sebuah toko roti mungkin buka beberapa jam di pagi hari, dan sorenya untuk ${de("Kaffee und Kuchen")} dan berjalan-jalan.</p>
      <p>Sejak 2006 setiap negara bagian Jerman (${de("Daratan")}) menetapkan jam buka tokonya sendiri: Berlin mengizinkan toko buka sepanjang waktu pada hari kerja, sedangkan undang-undang Bavaria (sejak Agustus 2025) masih menutupnya dari pukul 20:00 sampai 6:00. Hari Minggu berbeda: Undang-Undang Dasar mempertahankannya sebagai hari ‘istirahat dari pekerjaan dan peningkatan rohani’ (${de("der Arbeitsruhe und der seelischen Erhebung")}), dan hampir setiap toko di negara itu tutup.</p>
      <p>Konteks yang dianjurkan mencakup ${M.CONTEXTS.join(', ')}. Tata bahasa yang dibutuhkan bab ini: klausa dengan kata kerja di akhir, kata kerja modal, preposisi dua arah, dan futur.</p>`,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "Hari kerja dan hari Minggu",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca di antara baris", sub: "apa yang ditunjukkan cerita tetapi tidak pernah dikatakannya",
    body: `
      <p class="lede">Infer implied meaning through context. Literary texts on the exam rarely name feelings; they show them.</p>
      <p>A story written for Atlas:</p>
      ${passage(M.STORY.lines)}
      <p>Nowhere does it say that Mia and her father have made peace. But sentence 1 (lit red) shows Mia choosing, on her own, to put the phone away, and sentence 3 tells you why that matters: months of arguments at supper. Then the clues (blue) confirm it: the last piece of cheese pushed across without a word, and a song he hasn’t hummed in years.</p>
      <p>How to answer an inference question (${de("Was kann man aus dem Text schließen?")}, ${de("Was deutet … an?")}):</p>
      <ul>
        <li>Find the line the question points to, then read the lines around it.</li>
        <li>The right choice is never stated word for word, but every part of it is supported.</li>
        <li>Reject choices that go further than the text (${de("Mia gibt ihr Handy für immer ab")}) or that contradict it.</li>
      </ul>`,
    cam: { target: [ST.infer + 0.6, 2.8, 0], az: -6, el: 8, dist: 28 }, lit: 'story', look: {}, scene: 'infer',
    fig: "Baris yang menyiratkan, baris yang menegaskan",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Menarik kesimpulan dari dua sumber", sub: "grafik mengatakan apa; audio mengatakan mengapa",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Tren yang melewati batang-batang",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan instruksional", sub: "langkah-langkah, dan alasan yang dilewatkan sebuah langkah",
    body: `
      <p class="lede">Panduan Instruksional adalah jenis tugas menyimak: seseorang menjelaskan cara melakukan sesuatu. Soal-soalnya menanyakan apa yang harus dilakukan, dalam urutan apa, dan mengapa.</p>
      <p>Siapa pun yang pindah ke sebuah flat di Jerman harus mendaftarkan alamat barunya. Sebuah panduan yang ditulis untuk Atlas, tentang aturan sebenarnya (Bundesmeldegesetz: mendaftar dalam dua minggu, dengan konfirmasi pemilik rumah):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "Dengarkan panduannya", 'announcement')}
      <p>Petunjuknya berupa perintah formal dengan ${de("Sie")}: kata kerja lebih dulu, lalu ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")}). Perhatikan kata kerja terpisah: ${de('mitbringen')} dan ${de('mitnehmen')} terbelah, dan awalan ${de('mit')} mendarat di akhir.</p>
      <p>Langkah ${M.STEP_INFER + 1} (merah) tidak memberi alasan. Kamu diharapkan menyimpulkannya: ${de("Meldebescheinigung")} adalah bukti alamat yang akan diminta bank, majikan, atau sekolah. Soal seperti ${de("Warum soll man die Meldebescheinigung aufbewahren?")} menguji persis hal itu.</p>`,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk disimpulkan",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "Kata kerja di akhir", sub: "weil, dass, ob mengirimnya ke sana; denn tidak",
    body: `
      <p class="lede">Bahasa Jerman menempatkan kata kerjanya menurut aturan. Dalam klausa utama kata kerja terkonjugasi berada di posisi kedua; dalam klausa subordinatif ia pergi ke posisi paling akhir.</p>
      <p>Perhatikan gambar. Kedua klausa memakai kata yang sama; hanya kata penghubungnya (biru) yang berubah, dan bersamanya tempat kata kerja (merah):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>Konjungsi subordinatif mengirim kata kerja ke akhir: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. Yang koordinatif tidak mengubah urutannya: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (Saya kira dia datang besok.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (Tahukah kamu apakah toko itu buka hari ini?)</li>
        <li>Dengan dua kata kerja, yang terkonjugasi berada paling akhir dari semuanya: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>Klausa subordinatif di awal dihitung sebagai satu posisi, sehingga kata kerja utama menyusul: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>Dalam percakapan sehari-hari kamu akan mendengar ${de('weil')} dengan kata kerja di posisi kedua (${de("weil ich bin müde")}); pada ujian, tulislah dengan kata kerja di akhir.</p>`,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "Setelah weil, kata kerja meluncur ke akhir",
  },
  {
    kicker: '5.5 · modal verbs', title: "Dapat, harus, boleh", sub: "modal di posisi kedua, infinitif di akhir",
    body: `
      <p class="lede">Kata kerja modal membawa izin, kewajiban, dan kemampuan, bahasa aturan dan rencana. Mereka datang dengan kerangka: modal di posisi kedua, infinitif di akhir.</p>
      <p>Papan mengonjugasikan tiga di antaranya, satu orang demi satu. Bentuk tunggalnya mengubah vokal dan tidak berakhiran pada ${de('ich')} dan ${de("er, sie, es")}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Yang lain: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Di bawah papan ada sebuah aturan hari Minggu di Jerman: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) Peraturan kebisingan federal melarang mesin pemotong rumput di kawasan permukiman sepanjang hari pada hari Minggu dan hari libur, dan pada hari kerja dari pukul 20:00 sampai 7:00. Modal (merah) berada di posisi kedua; infinitif (biru) menunggu di akhir.</p>
      <p>Dua jebakan: ${de("müssen nicht")} berarti <i>tidak perlu</i> (${de("Am Sonntag muss man nicht arbeiten")}), sedangkan <i>tidak boleh</i> adalah ${de("nicht dürfen")}. Dan ${de('möchten')} (ingin sekali) adalah cara sopan untuk menginginkan: ${de("Ich möchte einen Termin machen.")}</p>`,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "Modal, orang demi orang",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "Ke mana, atau di mana", sub: "preposisi yang sama, dua kasus",
    body: `
      <p class="lede">Sembilan preposisi dapat memakai salah satu dari kedua kasus: ${M.WECHSEL.map(de).join(', ')}. Pertanyaannya yang menentukan. ${de('Wohin?')} (ke mana: gerakan menuju suatu tempat) memakai akusatif; ${de('Wo?')} (di mana: sebuah lokasi) memakai datif.</p>
      <p>Di gambar buku terbang ke dalam tas, dan ubin artikel (merah) berbunyi ${de('die')}: akusatif. Begitu ia terbaring di sana, ubin berubah biru dan berbunyi ${de('der')}: datif.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>Kata kerjanya berpasangan, satu untuk meletakkan (akusatif), satu untuk berada di sana (datif):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>Kontraksi menyembunyikan kasusnya: ${de("in dem")} → ${de('im')} (datif), ${de("in das")} → ${de('ins')} (akusatif), ${de("an dem")} → ${de('am')}. Jadi ${de("Ich gehe ins Kino")} tetapi ${de("Ich bin im Kino")}.</p>`,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "Ke dalam tas, lalu di dalamnya",
  },
  {
    kicker: '5.7 · the future', title: "Rencana", sub: "presens dengan kata waktu, atau werden",
    body: `
      <p class="lede">Bahasa Jerman membicarakan masa depan kebanyakan dalam kala kini: kata waktulah yang bekerja. ${de("Werden")} + infinitif ada untuk prediksi, niat, dan masa depan yang lebih jauh.</p>
      <p>Gambar menempatkan tiga rencana pada garis waktu; dua yang pertama (biru) memakai presens, yang ketiga (merah) memakai ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} tidak beraturan: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. Ia mengambil posisi kedua dan mengirim infinitif ke akhir, seperti sebuah modal: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>Kata waktu yang perlu disiapkan: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. Dengan salah satunya di depan, kata kerja menyusul: ${de("Nächstes Jahr mache ich …")}</p>
      <p>Pada Tanya Jawab Proyek, pertanyaan tentang masa depan (${de("Glaubst du, dass … in zwanzig Jahren …?")}) adalah undangan untuk menunjukkan hal ini: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>`,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rencana pada garis waktu",
  },
  {
    kicker: '5.8 · register in writing', title: "Anna yang tersayang, Bapak/Ibu yang terhormat", sub: "pembuka dan penutup menentukan jarak",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience. In writing, the first and last lines show it.</p>
      <p>The figure stands writer and reader nearer or farther apart for each letter:</p>
      <table class="data"><tr><th>to</th><th>opening</th><th>closing</th><th>you</th></tr>${M.SITUATIONS.map(t => `<tr><td>${t.who}</td><td lang="de">${t.open}</td><td lang="de">${t.close}</td><td lang="de">${t.you}</td></tr>`).join('')}</table>
      <ul>
        <li>${de("Sehr geehrte Frau Krüger")}, ${de("Sehr geehrter Herr Krüger")}: the adjective agrees with the person.</li>
        <li>After the comma, the letter goes on with a small letter: ${de("Sehr geehrte Damen und Herren, ich interessiere mich für …")}</li>
        <li>${de("Sie")}, ${de("Ihnen")} and ${de("Ihr")} are capitalized; ${de('du')} and ${de('dich')} may be, in a letter, but need not be.</li>
        <li>No comma after the closing: ${de("Mit freundlichen Grüßen")}, then your name on the next line.</li>
      </ul>
      <p>Keep the register you started with. A formal email that slips into ${de('du')} halfway through, or signs off ${de("Tschüss")}, loses the point the register earned.</p>`,
    cam: { target: [ST.register, 1.6, 0], az: -6, el: 18, dist: 32 }, lit: 'pair', look: {}, scene: 'register',
    fig: "Lebih dekat, lalu lebih jauh",
  },
  {
    kicker: '5.9 · self-correction', title: "Memperbaiki kekeliruan dengan suara keras", sub: "sadari, katakan, ucapkan dengan benar, lanjutkan",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "Dengarkan: sebuah kekeliruan dan perbaikannya")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Sebuah kekeliruan, dan perbaikannya",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Menyebut sumber saat berbicara", sub: "sebut sumbernya, lalu gunakan",
    body: `
      <p class="lede">Dalam Presentasi Proyek dan Tanya Jawab, riset yang kamu sebut adalah riset yang dapat dinilai oleh penilai. Sebuah kutipan yang diucapkan hanya membutuhkan satu frasa.</p>
      <p>Di gambar setiap sumber terangkat dan seutas benang membentang darinya kepadamu:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Perhatikan urutan kata yang ditimbulkan frasa-frasa itu. ${de("Laut")} memakai datif dan membuka kalimat, sehingga kata kerja menyusul: ${de("Laut Quelle 1 sind fast 30 Prozent …")}. Setelah ${de('dass')}, kata kerja pergi ke akhir: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>Bersikaplah spesifik: ${de("ein Artikel aus der „Kleinen Zeitung“")} atau ${de("ein Interview mit einer Lehrerin aus Graz")} memberi tahu pendengar lebih banyak daripada ${de("eine Quelle")}. Lalu katakan apa yang ditunjukkannya dan mengapa itu penting bagi poinmu.</p>`,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Sebuah sumber, disebut saat dipakai",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "produk dengan produk, praktik dengan praktik, lalu mengapa",
    body: `
      <p class="lede">Tanya Jawab Proyek menghargai perbandingan budaya dalam setidaknya satu jawaban. Perbandingan yang baik membandingkan hal yang setara, lalu sampai pada perspektif di baliknya.</p>
      <p>Gambar mengaitkan ${M.COMPARE.left} dengan ${M.COMPARE.right}, baris demi baris:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>Dalam bahasa Jerman, perbandingan membutuhkan penghubungnya: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")} bersifat subordinatif, sehingga kata kerjanya di akhir: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>Di sini Swiss dekat dengan Jerman. Seorang siswa dari Zurich (suara Swiss):</p>
      ${say(M.ZURICH, "Dengarkan: hari Minggu di Zurich", 'interview', M.ZURICH_LANG)}
      <p>Bersikaplah adil: ${de("in meiner Gemeinde")} atau ${de("in meiner Familie")}, bukan “di Amerika”. Perbandingan yang berakhir pada sebuah perspektif (${de("Das zeigt, dass …")}) memperoleh poin pemahaman budaya.</p>`,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua hari Minggu, dihubungkan baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Tanya Jawab Proyek, secara mendalam", sub: "empat pertanyaan, masing-masing 40 detik",
    body: `
      <p class="lede">Setelah Presentasi Proyekmu, seorang lawan bicara rekaman mengajukan empat pertanyaan yang belum pernah kamu lihat. Masing-masing diputar dua kali; kamu menjawab selama ${M.QA.seconds} detik. Bobotnya ${M.QA.points} poin dan 15% dari ujian.</p>
      ${say(M.QA.intro, "Dengarkan: pengantarnya", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Pertanyaan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Bentuk yang mengisi 40 detik: ${M.QA.shape.join(' → ')}. Jawab di kalimat pertama, beri alasan (${de("weil …")}, kata kerja di akhir), sebuah contoh dari risetmu (${de("Laut …")}), dan hubungkan dengan sebuah perspektif atau dengan komunitasmu sendiri.</p>
      <table class="data"><tr><th>baris rubrik</th><th>poin</th><th>apa yang memperolehnya</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Pertanyaan 3 meminta perbandingan secara langsung; pertanyaan 4 menanyakan masa depan, yang menuntut ${de('werden')} atau klausa ${de('dass')}. Sesuaikan dengan register lawan bicara: pertanyaan-pertanyaan ini memakai ${de('du')}, jadi jawablah seperti kepada guru yang kamu kenal, dengan sopan tetapi tanpa ${de("Sie")}.</p>`,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Sebuah pertanyaan, lalu 40 detik",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "Hari kerja di sebuah kota Bavaria: toko boleh buka pukul 6:00 sampai 20:00; Feierabend, lalu Abendbrot. Waktunya berbeda-beda menurut keluarga.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `Hari Minggu: toko tutup menurut hukum. Di bawah aturan federal lama, yang masih menjadi contoh bagi banyak negara bagian, sebuah toko roti boleh buka hingga ${M.BAKERY_SUNDAY} jam.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita yang ditulis untuk Atlas. Cerita itu tidak pernah mengatakan Mia dan ayahnya sudah berdamai: ia menunjukkannya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferensi dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang menyiratkannya" : "belum ada"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kesimpulan yang didukung grafik: porsinya naik setiap kali. Laporan memberikan penyebabnya.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "Laporan audio: seorang reporter dan seorang siswa dari Graz, Austria (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Mendaftarkan alamat baru, sebagai lima perintah formal. Yang merah menyerahkan alasannya kepadamu untuk disimpulkan.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah-langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "bank dan majikan memintanya"]]; } },
  clause: { text: "Dua klausa. Setelah denn kata kerja tetap di posisi kedua; setelah weil ia pergi ke akhir klausanya.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen dalam presens. Tanpa akhiran pada ich dan er, sie, es; vokal baru pada bentuk tunggal.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "Aturan hari Minggu: modal di posisi kedua, infinitif di akhir.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "Tempatnya. Wohin? in die Tasche (akusatif). Wo? in der Tasche (datif).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "Buku: saat bergerak masuk ke dalam tas ia memakai akusatif; saat terbaring di dalamnya, datif.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "Kalimatnya: hanya artikel yang berubah kasus.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "Waktu, dari sedikit sebelum sekarang sampai nanti.", facts: () => [['present', "rencana dengan kata waktu"], ['werden', "prediksi, niat, masa depan yang jauh"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "Sebuah rencana dengan werden + infinitif." : "Sebuah rencana dalam kala kini: kata waktu membuatnya menjadi masa depan.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "Kamu dan pembacamu. Jaraknya adalah register: dekat untuk du, lebih jauh untuk Sie.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "Sebuah kalimat lisan: kekeliruan itu tetap ada (sudah diucapkan), dan perbaikan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumbermu: sebuah artikel, sebuah wawancara, sebuah bagan.", facts: () => [['sources', '3']] },
  speaker: { text: "Kamu, yang sedang presentasi: setiap gagasan datang dengan nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Sebuah kutipan yang diucapkan.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Sebuah perbandingan budaya: ${M.COMPARE.left} dibandingkan dengan ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (rekaman) dan kamu.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat pertanyaan, masing-masing didengar dua kali, tidak pernah dilihat sebelumnya.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh detik untuk setiap jawaban: sekitar empat kalimat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
