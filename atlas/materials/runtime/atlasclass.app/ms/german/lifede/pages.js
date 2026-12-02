// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the German (examples, the story, the guide, the audio scripts) is written for
// Atlas, set inside lang="de" so translation leaves it alone, and voiced through listen() (site/js/speech.js).
// Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const de = t => `<i lang="de">${t}</i>`;
const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="de">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const rows = (list, f) => `<table class="data">${list.map(f).join('')}</table>`;
const red = t => `<b style="color:var(--red)">${t}</b>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Kehidupan kontemporari", sub: "kehidupan harian, dan membandingkannya merentasi komuniti",
    body: `
      <p class="lede">Unit 5 tentang bagaimana orang hidup sekarang: sekolah dan kerja, makanan dan kesihatan, sukan, media, pelancongan. Ia juga tempat kursus meminta anda membandingkan.</p>
      <p>Soalan penting CED untuk unit ini:</p>
      <ul>${M.ESSENTIAL.map(([g, e]) => `<li>${de(g)} (${e})</li>`).join('')}</ul>
      <p>Rajah meletakkan dua hari bersebelahan di sebuah pekan Bavaria. Pada ${de("ein Werktag")} (biru) kedai boleh dibuka dari ${M.clock(M.DAYS.work.shops[0])} hingga ${M.clock(M.DAYS.work.shops[1])}; orang meninggalkan kerja untuk ${de("Feierabend")}, petang yang menjadi milik anda, dan ramai keluarga makan ${de("Abendbrot")}, makan malam sejuk roti, keju dan daging sejuk. Pada ${de("ein Sonntag")} (merah) kedai kekal tutup sepanjang hari: sebuah kedai roti mungkin dibuka beberapa jam pada waktu pagi, dan petangnya untuk ${de("Kaffee und Kuchen")} dan berjalan-jalan.</p>
      <p>Sejak 2006 setiap negeri Jerman (${de("Daratan")}) menetapkan waktu kedainya sendiri: Berlin membenarkan kedai dibuka sepanjang masa pada hari bekerja, manakala undang-undang Bavaria (dari Ogos 2025) masih menutupnya dari 20:00 hingga 6:00. Hari Ahad berbeza: Undang-Undang Asas mengekalkannya sebagai hari ‘rehat daripada kerja dan peningkatan rohani’ (${de("der Arbeitsruhe und der seelischen Erhebung")}), dan hampir setiap kedai di negara itu tutup.</p>
      <p>Konteks yang disyorkan termasuk ${M.CONTEXTS.join(', ')}. Tatabahasa yang diperlukan bab ini: klausa dengan kata kerja di hujung, kata kerja modal, preposisi dua hala dan kala depan.</p>
    `,
    cam: { target: [ST.day, 0.4, 0.8], az: 0, el: 50, dist: 62 }, lit: 'sonntag', look: {}, scene: 'day',
    fig: "Hari bekerja dan hari Ahad",
  },
  {
    kicker: '5.1 · inferring implied meaning', title: "Membaca yang tersirat", sub: "apa yang ditunjukkan cerita tetapi tidak pernah dikatakan",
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
    fig: "Baris yang menyiratkan, baris yang mengesahkan",
  },
  {
    kicker: '5.2 · drawing conclusions', title: "Membuat kesimpulan daripada dua sumber", sub: "carta menyatakan apa; audio menyatakan mengapa",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. On an Audio and Chart set, the best conclusions need both sources.</p>
      <p>The chart (${M.BIKE.place}): ${de(M.BIKE.title)}.</p>
      ${rows(M.BIKE.rows, ([y, v]) => `<tr><td>${y}</td><td>${v}%</td></tr>`)}
      <p>The report, with a reporter and a student from Graz (written for Atlas; Austrian voices):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report', M.REPORT_LANG)}
      <p>The chart alone supports one conclusion: the share has risen every time, from ${M.BIKE.rows[0][1]}% to ${M.BIKE.rows.at(-1)[1]}% (the red line). The audio adds the cause the chart cannot give, ${de("der neue Radweg am Fluss")}, and the next step, more bike lanes to schools. Together they support a stronger conclusion: safe routes bring more students onto bikes.</p>
      <p>Listen for how numbers are spoken: ${de("nicht einmal jeder Fünfte")} (not even one in five: under 20%), ${de("fast jeder Dritte")} (almost one in three). And notice the student’s speech: ${de("fahr ich")} for ${de("fahre ich")}, the final <i>-e</i> dropped, as it often is in spoken German.</p>`,
    cam: { target: [ST.chart - 1, 2, 0], az: -10, el: 18, dist: 40 }, lit: 'trend', look: {}, scene: 'chart',
    fig: "Aliran melalui bar",
  },
  {
    kicker: '5.3 · instructional guidance', title: "Panduan arahan", sub: "langkah, dan sebab sesuatu langkah ditinggalkan",
    body: `
      <p class="lede">Panduan Arahan ialah jenis tugasan mendengar: seseorang menerangkan cara melakukan sesuatu. Soalan bertanya apa yang perlu dilakukan, dalam urutan apa, dan mengapa.</p>
      <p>Sesiapa yang berpindah ke flat di Jerman mesti mendaftarkan alamat baru. Panduan ditulis untuk Atlas, mengenai peraturan sebenar (Bundesmeldegesetz: daftar dalam tempoh dua minggu, dengan pengesahan tuan tanah anda):</p>
      ${rows(M.STEPS, (st, i) => `<tr><td>${i + 1}</td><td lang="de">${st.de}</td><td>${st.en}</td></tr>`)}
      ${say(M.STEPS.map(st => ['A', st.de]), "Dengar panduan itu", 'announcement')}
      <p>Arahan itu ialah perintah formal dengan ${de("Sie")}: kata kerja dahulu, kemudian ${de("Sie")} (${de("Buchen Sie …")}, ${de("Bringen Sie … mit")}). Perhatikan kata kerja boleh pisah: ${de('mitbringen')} dan ${de('mitnehmen')} berpisah, dan awalan ${de('mit')} mendarat di hujung.</p>
      <p>Langkah ${M.STEP_INFER + 1} (merah) tidak memberi sebab. Anda dijangka membuat inferens: ${de("Meldebescheinigung")} ialah bukti alamat yang diminta oleh bank, majikan atau sekolah. Soalan seperti ${de("Warum soll man die Meldebescheinigung aufbewahren?")} menguji tepat hal itu.</p>
    `,
    cam: { target: [ST.guide + 3.2, 0.6, 0], az: -6, el: 50, dist: 60 }, lit: 'steps', look: {}, scene: 'guide',
    fig: "Lima langkah, satu untuk diinferens",
  },
  {
    kicker: '5.4 · word order with weil and denn', title: "Kata kerja di hujung", sub: "weil, dass, ob menghantarnya ke sana; denn tidak",
    body: `
      <p class="lede">Bahasa Jerman meletakkan kata kerjanya mengikut peraturan. Dalam klausa utama kata kerja yang dikonjugasi di tempat kedua; dalam klausa subordinat ia pergi ke hujung sekali.</p>
      <p>Perhatikan rajah. Kedua-dua klausa berkongsi perkataannya; hanya kata penghubung (biru) yang berubah, dan bersamanya tempat kata kerja (merah):</p>
      ${rows(M.JOIN, j => `<tr><td lang="de">${M.MAIN} ${j.w} ${j.end ? `${M.CLAUSE[0]} ${M.CLAUSE[2]} ${red(M.CLAUSE[1])}` : `${M.CLAUSE[0]} ${red(M.CLAUSE[1])} ${M.CLAUSE[2]}`}.</td><td>${j.kind}</td></tr>`)}
      <p>Kata hubung subordinat menghantar kata kerja ke hujung: ${M.SUBORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}. Yang koordinat membiarkan susunan: ${M.COORD.map(([a, b]) => `${de(a)} (${b})`).join(', ')}.</p>
      <ul>
        <li>${de("Ich glaube, dass sie morgen kommt.")} (Saya fikir dia datang esok.)</li>
        <li>${de("Weißt du, ob der Laden heute offen ist?")} (Adakah anda tahu sama ada kedai itu dibuka hari ini?)</li>
        <li>Dengan dua kata kerja, yang dikonjugasi berada paling akhir: ${de("…, weil ich heute arbeiten muss.")}</li>
        <li>Klausa subordinat di depan dikira satu kedudukan, jadi kata kerja utama datang seterusnya: ${de("Weil ich müde bin, bleibe ich zu Hause.")}</li>
      </ul>
      <p>Dalam pertuturan harian anda akan mendengar ${de('weil')} dengan kata kerja di tempat kedua (${de("weil ich bin müde")}); dalam peperiksaan, tulis dengan kata kerja di hujung.</p>
    `,
    cam: { target: [ST.clause, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'clause', look: {}, scene: 'clause',
    fig: "Selepas weil, kata kerja menggelongsor ke hujung",
  },
  {
    kicker: '5.5 · modal verbs', title: "Boleh, mesti, dibenarkan", sub: "modal di tempat kedua, infinitif di hujung",
    body: `
      <p class="lede">Kata kerja modal membawa kebenaran, kewajipan dan keupayaan, bahasa peraturan dan rancangan. Ia datang dengan bingkai: modal di tempat kedua, infinitif di hujung.</p>
      <p>Papan mengkonjugasi tiga daripadanya, seorang demi seorang. Bentuk tunggal mengubah vokalnya dan tiada akhiran pada ${de('ich')} dan ${de("er, sie, es")}:</p>
      <table class="data"><tr><th></th>${M.MODALS.map(m => `<th lang="de">${m.v}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="de">${p}</td>${M.MODALS.map(m => `<td lang="de">${m.f[r]}</td>`).join('')}</tr>`).join('')}</table>
      <p>Yang lain: ${[...M.MODALS, ...M.MORE_MODALS].map(m => `${de(m.v)} (${m.en})`).join(', ')}.</p>
      <p>Di bawah papan ialah peraturan hari Ahad Jerman: ${de(M.RULE.words.join(' ') + '.')} (${M.RULE.en}) Peraturan bunyi persekutuan melarang mesin pemotong rumput di kawasan kediaman sepanjang hari pada hari Ahad dan cuti umum, dan pada hari bekerja dari 20:00 hingga 7:00. Modal (merah) di tempat kedua; infinitif (biru) menunggu di hujung.</p>
      <p>Dua perangkap: ${de("müssen nicht")} bermaksud <i>tidak perlu</i> (${de("Am Sonntag muss man nicht arbeiten")}), manakala <i>tidak boleh</i> ialah ${de("nicht dürfen")}. Dan ${de('möchten')} (ingin) ialah cara sopan untuk mahu: ${de("Ich möchte einen Termin machen.")}</p>
    `,
    cam: { target: [ST.modal, 0, 1.2], az: 0, el: 56, dist: 34 }, lit: 'rule', look: {}, scene: 'modal',
    fig: "Modal, seorang demi seorang",
  },
  {
    kicker: '5.6 · two-way prepositions', title: "Ke mana, atau di mana", sub: "preposisi yang sama, dua kasus",
    body: `
      <p class="lede">Sembilan preposisi mengambil kedua-dua kasus: ${M.WECHSEL.map(de).join(', ')}. Soalan yang menentukan. ${de('Wohin?')} (ke mana: gerakan menuju sesuatu tempat) mengambil akusatif; ${de('Wo?')} (di mana: lokasi) mengambil datif.</p>
      <p>Dalam rajah buku terbang masuk ke dalam beg, dan jubin artikel (merah) berkata ${de('die')}: akusatif. Setelah ia terletak di situ, jubin bertukar biru dan berkata ${de('der')}: datif.</p>
      ${rows(M.PUT, p => `<tr><td lang="de">${p.q}</td><td lang="de">${p.words.map((w, i) => i === M.ART ? red(w) : w).join(' ')}</td><td>${p.kase}</td><td>${p.en}</td></tr>`)}
      <p>Kata kerja datang berpasangan, satu untuk meletakkan (akusatif), satu untuk berada di sana (datif):</p>
      ${rows(M.PAIRS, ([a, b, e]) => `<tr><td lang="de">${a}</td><td lang="de">${b}</td><td>${e}</td></tr>`)}
      <p>Singkatan menyembunyikan kasus: ${de("in dem")} → ${de('im')} (datif), ${de("in das")} → ${de('ins')} (akusatif), ${de("an dem")} → ${de('am')}. Jadi ${de("Ich gehe ins Kino")} tetapi ${de("Ich bin im Kino")}.</p>
    `,
    cam: { target: [ST.wechsel, 1.2, 1.8], az: -6, el: 34, dist: 44 }, lit: 'book', look: {}, scene: 'wechsel',
    fig: "Ke dalam beg, kemudian di dalamnya",
  },
  {
    kicker: '5.7 · the future', title: "Rancangan", sub: "kala kini dengan perkataan masa, atau werden",
    body: `
      <p class="lede">Bahasa Jerman bercakap tentang masa depan kebanyakannya dalam kala kini: perkataan masa melakukan kerjanya. ${de("Werden")} + infinitif ada untuk ramalan, niat dan masa depan yang lebih jauh.</p>
      <p>Rajah meletakkan tiga rancangan pada jalur masa; dua yang pertama (biru) dalam kala kini, yang ketiga (merah) menggunakan ${de('werden')}:</p>
      ${rows(M.PLANS, q => `<tr><td lang="de">${q.de}</td><td>${q.en}</td></tr>`)}
      <p>${de("Werden")} tidak sekata: ${M.PERSONS.map((p, i) => de(`${p.split(',')[0]} ${M.WERDEN[i]}`)).join(', ')}. Ia mengambil tempat kedua dan menghantar infinitif ke hujung, seperti modal: ${de("Ich werde nächstes Jahr in Wien studieren.")}</p>
      <p>Perkataan masa untuk disediakan: ${['morgen', 'übermorgen', "nächste Woche", "nächstes Jahr", "nach dem Abitur", "in zehn Jahren", 'bald'].map(de).join(', ')}. Dengan salah satunya di depan, kata kerja datang seterusnya: ${de("Nächstes Jahr mache ich …")}</p>
      <p>Dalam Soal Jawab Projek, soalan tentang masa depan (${de("Glaubst du, dass … in zwanzig Jahren …?")}) ialah jemputan untuk menunjukkan hal ini: ${de("Ich glaube, dass Vereine wichtig bleiben werden, weil …")}</p>
    `,
    cam: { target: [ST.future + 2.5, 1.8, 0], az: -6, el: 24, dist: 50 }, lit: 'plan2', look: {}, scene: 'future',
    fig: "Rancangan pada garisan",
  },
  {
    kicker: '5.8 · register in writing', title: "Anna yang dihormati, Tuan/Puan yang dihormati", sub: "pembukaan dan penutup menetapkan jarak",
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
    fig: "Lebih dekat, kemudian lebih jauh",
  },
  {
    kicker: '5.9 · self-correction', title: "Membetulkan kesilapan dengan kuat", sub: "sedari, nyatakan, sebut dengan betul, teruskan",
    body: `
      <p class="lede">Monitor language production; recognize errors and attempt self-correction. In a recorded answer, a repaired slip shows control.</p>
      <p>In the figure the slip (red) stays, because it was said, and the repair (blue) follows: ${de(M.FIX.words.join(' '))}. The speaker began with ${de('habe')}, heard it, and switched to ${de('bin')}, because ${de('fahren')}, a verb of motion, forms its perfect with ${de('sein')}.</p>
      <p>Phrases for the repair: ${["Entschuldigung, …", "ich meine …", "besser gesagt …", "nein, …"].map(de).join(', ')}. And to hold the floor while you think, German fillers rather than English ones: ${M.FILLERS.map(de).join(', ')}.</p>
      <ul>
        <li>Repair only what changes the meaning or what you are sure of. Stopping to fix every ending kills fluency, which is its own rubric row.</li>
        <li>Never go back to the start of the sentence: repair the word and carry on.</li>
        <li>Silence and ${de('ähm')} cost more than a slip does.</li>
      </ul>
      ${one("Letztes Jahr habe ich, äh, bin ich mit meiner Familie nach Wien gefahren, und wir haben dort Freunde besucht.", "Dengar: kesilapan dan pembetulannya")}`,
    cam: { target: [ST.fix, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'utterance', look: {}, scene: 'fix',
    fig: "Kesilapan, dan pembetulannya",
  },
  {
    kicker: '5.10 · citing sources aloud', title: "Memetik sumber semasa bercakap", sub: "namakan sumber, kemudian gunakannya",
    body: `
      <p class="lede">Dalam Pembentangan Projek dan Soal Jawab, penyelidikan yang anda namakan ialah penyelidikan yang boleh diberi kredit oleh penilai. Petikan yang disebut dengan lisan hanya memerlukan satu frasa.</p>
      <p>Dalam rajah setiap sumber terangkat dan seutas benang menjalar daripadanya kepada anda:</p>
      ${rows(M.CITES, ([g, e]) => `<tr><td lang="de">${g}</td><td>${e}</td></tr>`)}
      <p>Perhatikan susunan perkataan yang ditetapkan frasa itu. ${de("Laut")} mengambil datif dan memulakan ayat, jadi kata kerja menyusul: ${de("Laut Quelle 1 sind fast 30 Prozent …")}. Selepas ${de('dass')}, kata kerja pergi ke hujung: ${de("Die Grafik zeigt, dass immer mehr Jugendliche mit dem Rad fahren.")}</p>
      <p>Jadilah spesifik: ${de("ein Artikel aus der „Kleinen Zeitung“")} atau ${de("ein Interview mit einer Lehrerin aus Graz")} memberitahu pendengar lebih banyak daripada ${de("eine Quelle")}. Kemudian nyatakan apa yang ditunjukkannya dan mengapa ia penting kepada hujah anda.</p>
    `,
    cam: { target: [ST.cite, 1.4, 0], az: -8, el: 20, dist: 30 }, lit: 'thread', look: {}, scene: 'cite',
    fig: "Satu sumber, dinamakan semasa digunakan",
  },
  {
    kicker: '5.11 · cultural comparison', title: "Membuat perbandingan budaya", sub: "produk kepada produk, amalan kepada amalan, kemudian mengapa",
    body: `
      <p class="lede">Soal Jawab Projek memberi ganjaran kepada perbandingan budaya dalam sekurang-kurangnya satu jawapan. Perbandingan yang baik membandingkan yang setara, kemudian sampai kepada perspektif di bawahnya.</p>
      <p>Rajah mengikat ${M.COMPARE.left} dengan ${M.COMPARE.right}, baris demi baris:</p>
      <table class="data"><tr><th></th><th>${M.COMPARE.left}</th><th>${M.COMPARE.right}</th></tr>${M.COMPARE.rows.map(r => `<tr><td>${r.kind}</td><td>${r.a}</td><td>${r.b}</td></tr>`).join('')}</table>
      <p>Dalam bahasa Jerman, perbandingan memerlukan penghubungnya: ${["im Gegensatz zu", 'während', 'dagegen', "genauso wie", "ähnlich wie"].map(de).join(', ')}. ${de("Während")} ialah subordinat, jadi kata kerjanya pergi ke hujung: ${de("In Deutschland sind die Läden am Sonntag zu, während bei uns fast alles offen ist.")}</p>
      <p>Switzerland dekat dengan Jerman dalam hal ini. Seorang pelajar dari Zurich (suara Switzerland):</p>
      ${say(M.ZURICH, "Dengar: hari Ahad di Zurich", 'interview', M.ZURICH_LANG)}
      <p>Berlaku adil: ${de("in meiner Gemeinde")} atau ${de("in meiner Familie")}, bukan “di Amerika”. Perbandingan yang berakhir pada perspektif (${de("Das zeigt, dass …")}) memperoleh markah pemahaman budaya.</p>
    `,
    cam: { target: [ST.compare - 0.6, 1.8, 0], az: 0, el: 12, dist: 40 }, lit: 'columns', look: {}, scene: 'compare',
    fig: "Dua hari Ahad, diikat baris demi baris",
  },
  {
    kicker: '5.12 · the Project Q&A', title: "Soal Jawab Projek, secara mendalam", sub: "empat soalan, 40 saat setiap satu",
    body: `
      <p class="lede">Selepas Pembentangan Projek anda, seorang penyoal yang dirakam bertanya empat soalan yang belum anda lihat. Setiap satu dimainkan dua kali; anda menjawab selama ${M.QA.seconds} saat. Ia bernilai ${M.QA.points} markah dan 15% daripada peperiksaan.</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen([['A', q]], { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })}</li>`).join('')}</ol>
      <p>Bentuk yang mengisi 40 saat: ${M.QA.shape.join(' → ')}. Jawab dalam ayat pertama, beri sebab (${de("weil …")}, kata kerja di hujung), contoh daripada penyelidikan anda (${de("Laut …")}), dan hubungkannya dengan perspektif atau dengan komuniti anda sendiri.</p>
      <table class="data"><tr><th>baris rubrik</th><th>markah</th><th>apa yang memperolehnya</th></tr>${M.QA.rubric.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}</table>
      <p>Soalan 3 meminta perbandingan secara terang; soalan 4 bertanya tentang masa depan, yang memerlukan ${de('werden')} atau klausa ${de('dass')}. Padankan daftar bahasa penyoal: soalan ini menyebut ${de('du')}, jadi jawab seperti anda menjawab guru yang anda kenal, dengan sopan tetapi tanpa ${de("Sie")}.</p>
    `,
    cam: { target: [ST.qa, 1.5, 1.2], az: -8, el: 24, dist: 32 }, lit: 'qacards', look: {}, scene: 'qa',
    fig: "Satu soalan, kemudian 40 saat",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  werktag: { text: "Hari bekerja di sebuah pekan Bavaria: kedai boleh dibuka 6:00 hingga 20:00; Feierabend, kemudian Abendbrot. Waktu berbeza mengikut keluarga.", facts: () => M.DAYS.work.events.map(([n, h]) => [n, M.clock(h)]) },
  sonntag: { text: `Hari Ahad: kedai tutup mengikut undang-undang. Di bawah peraturan persekutuan lama, yang masih menjadi model bagi banyak negeri, sebuah kedai roti boleh dibuka hingga ${M.BAKERY_SUNDAY} jam.`, facts: () => M.DAYS.sun.events.map(([n, h]) => [n, M.clock(h)]) },
  story: { text: "Sebuah cerita ditulis untuk Atlas. Ia tidak pernah menyatakan Mia dan ayahnya telah berdamai: ia menunjukkannya.", facts: s => { const p = M.inferU(M.U(s, 'infer')); return [['lit', p.more > 0.5 && p.back < 0.5 ? "inferens dan petunjuknya" : p.clue > 0.5 && p.back < 0.5 ? "baris yang membayangkannya" : "belum ada"]]; } },
  chart: { text: `${M.BIKE.title}: ${M.BIKE.place}.`, facts: () => M.BIKE.rows.map(([a, b]) => [a, `${b}%`]) },
  trend: { text: "Kesimpulan yang disokong carta: bahagian itu meningkat setiap kali. Laporan membekalkan sebab.", facts: () => [['from', `${M.BIKE.rows[0][1]}%`], ['to', `${M.BIKE.rows.at(-1)[1]}%`]] },
  radio: { text: "Laporan audio: seorang wartawan dan seorang pelajar dari Graz, Austria (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  steps: { text: "Mendaftar alamat baru, sebagai lima perintah formal. Yang merah meninggalkan sebabnya untuk anda inferens.", facts: s => { const n = M.guideU(M.U(s, 'guide')).filter(v => v > 0.6).length; return [["langkah keluar", `${n} of ${M.STEPS.length}`], ['inferred', "bank dan majikan memintanya"]]; } },
  clause: { text: "Dua klausa. Selepas denn kata kerja kekal di tempat kedua; selepas weil ia pergi ke hujung klausanya.", facts: s => { const j = M.JOIN[M.turn(s, 'clause', M.JOIN.length).k]; return [[j.w, j.kind]]; } },
  modals: { text: "Können, müssen, dürfen dalam kala kini. Tiada akhiran pada ich dan er, sie, es; vokal baru dalam bentuk tunggal.", facts: s => { const k = M.turn(s, 'modal', 6).k; return [[M.PERSONS[k], M.MODALS.map(m => m.f[k]).join(' · ')]]; } },
  rule: { text: "Peraturan hari Ahad: modal di tempat kedua, infinitif di hujung.", facts: () => [['modal', M.RULE.words[M.RULE.modal]], ['infinitive', M.RULE.words[M.RULE.inf]]] },
  bag: { text: "Tempat. Wohin? in die Tasche (akusatif). Wo? in der Tasche (datif).", facts: () => [['prepositions', M.WECHSEL.join(', ')]] },
  book: { text: "Buku: bergerak masuk ke dalam beg, ia mengambil akusatif; terletak di dalamnya, datif.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')), q = M.PUT[p.rest > 0.5 ? 1 : 0]; return [[q.q, q.kase]]; } },
  psentence: { text: "Ayat: hanya artikel yang berubah kasus.", facts: s => { const p = M.wechselU(M.U(s, 'wechsel')); return [['now', M.PUT[p.rest > 0.5 ? 1 : 0].words.join(' ')]]; } },
  strip: { text: "Masa, dari sedikit sebelum sekarang hingga kemudian.", facts: () => [['present', "rancangan dengan perkataan masa"], ['werden', "ramalan, niat, masa depan yang jauh"]] },
  ...Object.fromEntries(M.PLANS.map((q, i) => [`plan${i}`, { text: q.kind === 'werden' ? "Satu rancangan dengan werden + infinitif." : "Satu rancangan dalam kala kini: perkataan masa menjadikannya masa depan.", facts: () => [[q.de, q.en]] }])),
  pair: { text: "Anda dan pembaca anda. Jurangnya ialah daftar bahasa: dekat untuk du, lebih jauh untuk Sie.", facts: s => { const t = M.SITUATIONS[M.turn(s, 'register', M.SITUATIONS.length).k]; return [[t.who, `${t.open} … ${t.close}`]]; } },
  utterance: { text: "Satu ayat lisan: kesilapan itu kekal (ia telah disebut), dan pembetulan mengikutinya.", facts: () => [['slip', M.FIX.words[M.FIX.slip]], ['repair', M.FIX.words[M.FIX.repair]]] },
  sources: { text: "Sumber anda: sebuah artikel, sebuah temu bual, sebuah carta.", facts: () => [['sources', '3']] },
  speaker: { text: "Anda, sedang membentang: setiap idea tiba bersama nama sumbernya.", facts: () => [['phrase', M.CITES[0][0]]] },
  thread: { text: "Satu petikan yang disebut dengan kuat.", facts: s => [['now', M.CITES[M.citeU(M.U(s, 'cite')).k][0]]] },
  columns: { text: `Perbandingan budaya: ${M.COMPARE.left} berbanding ${M.COMPARE.right}, dikaitkan baris demi baris.`, facts: () => M.COMPARE.rows.map(r => [r.kind, r.a]) },
  qapeople: { text: "Lawan bicara (dirakam) dan anda.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  qacards: { text: "Empat soalan, masing-masing didengar dua kali, tidak pernah dilihat lebih awal.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.qs[k]]]; } },
  clock: { text: "Empat puluh saat untuk setiap jawapan: kira-kira empat ayat.", facts: s => [['elapsed', `${Math.round(M.QA.seconds * M.qaU(M.U(s, 'qa')).sweep)} s`]] },
};
