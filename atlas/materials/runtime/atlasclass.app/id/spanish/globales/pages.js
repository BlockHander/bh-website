// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Spanish (examples, the report, the article, the worked essay and its
// sources) is written for Atlas, set inside lang="es" so translation leaves it alone, and voiced through listen()
// (site/js/speech.js). Every number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const es = t => `<i lang="es">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="es">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="es">barrio</th><th lang="es">antes (min)</th><th lang="es">después (min)</th><th lang="es">estación</th></tr>${M.COMMUTE.map(r => `<tr><td lang="es">${r.barrio}</td><td>${r.before}</td><td>${r.after}</td><td lang="es">${r.cable ? 'sí' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="es">Almedina</th><th lang="es">antes del cierre</th><th lang="es">dos años después</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="es">${k}</td><td>${a.toLocaleString('es-ES')}</td><td>${b.toLocaleString('es-ES')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "alam, perubahan, dan esai argumentatif",
    body: `
      <p class="lede">Unit terakhir menanyakan bagaimana pertanyaan besar dunia (iklim, transportasi, sejarah, kebijakan) sampai ke komunitas berbahasa Spanyol, dan apa yang dilakukan orang menghadapinya.</p>
      <p>Pertanyaan esensialnya: ${es("¿Cómo afectan los fenómenos globales a las comunidades hispanohablantes?")} dan ${es("¿Qué papel desempeñan los individuos en la comprensión y respuesta a los fenómenos globales?")} (Bagaimana fenomena global memengaruhi komunitas berbahasa Spanyol, dan peran apa yang dimainkan individu dalam memahami dan menanggapinya?)</p>
      <p>Gambar menyematkan enam tempat dunia alam, masing-masing menyala bersama negara yang memilikinya:</p>
      <ul>${M.PLACES.map(p => `<li>${es(p.es)}: ${p.what}.</li>`).join('')}</ul>
      <p>Konteks yang direkomendasikan untuk unit ini adalah Komunikasi Global, Dunia Alam, Sejarah, Kebijakan dan Perencanaan, serta Transportasi. Unit ini juga puncak mata pelajaran: ia melatih setiap tujuan pembelajaran interpretatif, dan setiap keterampilan yang dinilai pada <b>Argumentative Essay</b>. Paruh kedua bab ini membangun satu esai dari sumbernya sampai draf akhir.</p>`,
    cam: { target: [ST.map - 2.5, 0, 4], az: 0, el: 64, dist: 96 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Enam tempat, enam negara",
  },
  {
    kicker: '6.1 · audio report', title: "Sebuah laporan audio, didengar dua kali", sub: "garis besar dulu, lalu rincian dan sikap",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas, in Bolivian voices (the village is hypothetical):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} pada gambar): ${p.listen}. Catatan seperti ${p.notes.map(es).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${es("No podemos devolver el hielo a la montaña. Pero sí podemos decidir cómo vivir sin él.")} The tone is not despair but resolve: loss accepted, action chosen.</p>
      <p>Note-taking that works in Spanish: abbreviate (${es('q')} for ${es('que')}, ${es('x')} for ${es('por')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dua kali mendengar, dua jenis catatan",
  },
  {
    kicker: '6.2 · article and chart', title: "Artikel dan bagan", sub: "sebuah kereta gantung, dalam kata dan angka",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Cable cars as mass transit are real in Spanish-speaking cities: Medellín’s Metrocable has carried commuters since 2004 and La Paz’s Mi Teleférico since 2014. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="es">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four barrios to the center:</p>
      ${commute}
      <p>The figure draws each barrio’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: La Quebrada (red), the barrio without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "Barrio yang terlewat kereta gantung",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Menghubungkan dua sumber", sub: "sebuah klaim dalam artikel, sebuah angka dalam bagan",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${es("Según el artículo y el gráfico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="es">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${es("Los barrios con estación tardan aproximadamente la mitad, pero La Quebrada casi no mejoró: por eso sus vecinos se quejan.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${es("el teleférico redujo la contaminación")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Setiap klaim dikaitkan dengan angkanya",
  },
  {
    kicker: '6.4 · words in context', title: "Sebuah kata yang tidak kamu kenal", sub: "membiarkan kalimat mendefinisikannya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${es(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${es("meses de")} says it lasts a long time, and ${es("racionar el agua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${es("por eso, por lo tanto, así que")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${es("pero, sino, en cambio")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${es('des-')} (undo: ${es('deshacer')}), ${es('-ero/-era')} (a person or container: ${es('panadero')}), ${es('-dad')} (an abstract noun: ${es("ciudad, libertad")}), ${es('em-/en-')} + adjective (to become: ${es('empeorar')}, to get worse).</li>
        <li><b>Cognates, with care</b>: ${es('contaminación')} is pollution, but ${es('éxito')} is success, ${es('embarazada')} is pregnant, and ${es('actual')} means current.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Petunjuk di sekitar kata itu",
  },
  {
    kicker: '6.5 · real conditions', title: "Jika terjadi: si + kala kini", sub: "syarat yang mungkin terjadi",
    body: `
      <p class="lede">Argumen berjalan di atas syarat: jika ini dilakukan, itu akan menyusul. Bahasa Spanyol menandai seberapa mungkin syarat itu lewat kala setelah ${es('si')}.</p>
      <p>Syarat <b>nyata</b>, yang mungkin terjadi, memakai kala kini setelah ${es('si')}, dan kala depan (atau perintah, atau kala kini) pada akibatnya: ${es(M.REAL.words.join(' '))} (${M.REAL.en}) Pada gambar syarat (biru) naik, dan akibat (merah) mengikutinya.</p>
      <ul>
        <li>${es("Si el gobierno invierte en trenes, bajarán las emisiones.")} (kala depan)</li>
        <li>${es("Si ves basura en la playa, recógela.")} (perintah)</li>
        <li>${es("Si llueve, el río crece.")} (kala kini: apa yang selalu terjadi)</li>
      </ul>
      <p>Jangan pernah kala depan atau subjungtif kini langsung setelah ${es('si')}: ${es("si lloverá")} dan ${es("si llueva")} sama-sama salah. Dalam esai, syarat nyata membuat prediksi yang bisa kamu pertahankan: ${es("Si las ciudades cierran el centro, el aire mejorará.")}</p>`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Syarat, lalu akibatnya",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Andai demikian: si + subjungtif imperfek", sub: "membayangkan, mengusulkan, menyesali",
    body: `
      <p class="lede">Syarat <b>hipotetis</b>, yang tidak benar sekarang atau kecil kemungkinannya, memakai subjungtif imperfek setelah ${es('si')} dan kondisional pada akibatnya.</p>
      <p>Tuas pada gambar membalik satu kalimat dari nyata menjadi hipotetis; syaratnya berubah lebih dulu, lalu akibatnya:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="es">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Faktanya tidak berubah; pandangan penutur terhadapnya yang berubah. Kalimat pertama memperlakukan lebih banyak bus sebagai kemungkinan nyata, kalimat kedua sebagai sesuatu yang tidak dimiliki kota.</p>
      <p>Syarat tentang masa lalu yang tidak terjadi memakai subjungtif pluperfek dan, biasanya, kondisional perfek: ${es(M.PAST.es)} (${M.PAST.en})</p>
      <p>Pada esai, hipotetis adalah cara alami untuk mengusulkan: ${es("Si las ciudades ampliaran el transporte público, nadie necesitaría el coche.")} Ini juga struktur yang diperhatikan baris penguasaan bahasa.</p>`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Satu tuas: nyata atau hipotetis",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "Subjungtif imperfetto", sub: "satu aturan untuk setiap kata kerja",
    body: `
      <p class="lede">Subjungtif imperfek tidak punya kata kerja tak beraturan sendiri: ia meminjam ketakberaturan preterit.</p>
      <p>Ambil bentuk ${es('ellos')} dari preterit, buang ${es('-ron')}, dan tambahkan ${es("-ra, -ras, -ra, -ramos, -rais, -ran")}. Bentuk ${es('nosotros')} memakai aksen tertulis. Papan menyalakan satu orang sekali:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="es">${v.inf} (${v.pret})</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="es">${p}</td>${M.VERBS.map(v => `<td lang="es">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Seperangkat akhiran kedua (${es("-se, -ses, -se, -semos, -seis, -sen")}: ${es("hablase, tuviese")}) bermakna sama dan umum di Spanyol dan dalam tulisan.</p>
      <p>Tempat ia muncul selain ${es('si')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${es(e)}</li>`).join('')}</ul>`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Tiga kata kerja, satu orang sekali waktu",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Penghubung", sub: "kata di antara dua gagasan",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="es">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${es("Sin embargo")} and ${es("no obstante")} turn against what came before; ${es("en cambio")} sets two things side by side.</li>
        <li>${es("Aunque")} takes the indicative for a fact (${es("aunque cuesta más")}: it does cost more) and the subjunctive for a possibility or a point conceded without accepting it (${es("aunque cueste más")}: even if it costs more).</li>
        <li>For sequence: ${es("en primer lugar, en segundo lugar, por último")}; to conclude: ${es("en conclusión, en resumen")}; to give an example: ${es("por ejemplo, es decir")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${es('además')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Klausa sama, hubungan berbeda",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Soal dan tiga sumber", sub: "sebuah audio, sebuah artikel, sebuah bagan",
    body: `
      <p class="lede">Argumentative Essay (15% dari ujian, 10 poin, 55 menit) memberikan sebuah pertanyaan dan tiga sumber yang berpandangan berbeda, salah satunya audio yang diputar dua kali. Kamu mengambil posisi dan mempertahankannya dengan ketiganya.</p>
      <p>Soal latihan lengkap, ditulis untuk Atlas (kota dan angkanya fiktif):</p>
      <p lang="es"><b>${M.PROMPT}</b></p>
      <p><b>Fuente 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Dengarkan Fuente 1", 'report', M.LANG, 2)}
      <p><b>Fuente 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="es">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fuente 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Bacalah ketiganya sebelum memilih sisi, dan catat untuk apa masing-masing: audio memberi suara (pemilik toko, dokter, warga lanjut usia), artikel memberi keberatan, grafik memberi angka yang menguji keduanya.</p>`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tiga sumber, dibagikan",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Mengaitkan klaim dengan sumber", sub: "setiap sumber dipakai, setiap klaim didukung",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="es">${c.es}</td><td>${c.srcs.map(x => `Fuente ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Spanish: ${es("según la Fuente 3, …")}; ${es("como afirma el autor del artículo, …")}; ${es("el reportaje (Fuente 1) muestra que…")}; a short quotation in ${es('« »')} or a paraphrase. The CED allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${es(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Setiap klaim dikaitkan dengan buktinya",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Esai, paragraf demi paragraf", sub: "sebuah draf akhir yang dikerjakan",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="es">${p.es}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${es("siempre que…")}), which the scoring notes allow; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${es("es cierto… no obstante…")}); the conclusion ends on a hypothetical (${es("Si las ciudades ampliaran…, nadie tendría…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Lima paragraf, ditata",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Cara esai dinilai", sub: `${M.TOTAL} poin dalam lima baris`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes from the CED change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>Responses mostly in English earn no points in language control, and a response in English earns no position point.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Spanish, counts: accents (${es("está, más, también")}), opening marks (${es('¿…? ¡…!')}), lower case for days, months, languages and nationalities (${es("el lunes, en mayo, el español, los mexicanos")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Lima baris, sepuluh poin",
  },
  {
    kicker: "Ujian · Esai Argumentatif", title: "55 menit", sub: "hitung mundur, dua kali mendengar, merencanakan, menulis, merevisi",
    body: `
      <p class="lede">Dalam ujian, esai berdurasi ${M.MINUTES} menit. Sebelum audio diputar, hitung mundur ${M.COUNTDOWN} menit muncul: bacalah soal dan kedua sumber tertulis selama menunggu.</p>
      <p>Gambar menjalankan jam di sepanjang rencana yang disarankan (pembagian Atlas; hanya hitung mundurnya milik College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} menit</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Selama hitung mundur, garis bawahi di setiap sumber tertulis satu fakta yang bisa kamu pakai dan satu yang harus kamu jawab.</li>
        <li>Pakailah dua kali pendengaran seperti pada halaman laporan: inti dulu, lalu detail dan sikap para penutur.</li>
        <li>Rencanakan di atas kertas sebelum menulis: posisi dalam satu kalimat, tiga klaim, satu sumber untuk masing-masing, satu konsesi.</li>
        <li>Menulislah dalam bahasa Spanyol sejak awal; menerjemahkan dari bahasa Inggris memakan waktu dan terlihat pada baris penguasaan bahasa.</li>
      </ul>`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Jam di sepanjang rencana",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Dunia Atlantik: Eropa, Afrika, dan Amerika, dalam relief kertas.", facts: () => [["tempat yang ditandai", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.es} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "Rekaman di sepanjang lajur waktu, diputar dua kali: pemutaran pertama (biru) untuk garis besar, yang kedua (merah) untuk rincian dan sikap.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "pemutaran kedua" : 'first play']]; } },
  radio: { text: "Laporan audio: sebuah desa yang airnya berasal dari gletser (ditulis untuk Atlas, suara-suara Bolivia).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Menit dari setiap barrio ke pusat kota, sebelum (kertas) dan sesudah (biru) kereta gantung (fiktif).", facts: () => M.COMMUTE.map(r => [r.barrio, `${r.before} → ${r.after}`]) },
  left: { text: "La Quebrada: tanpa stasiun, jadi nyaris tak ada perubahan. Keluhan artikel, dalam sebuah angka.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.barrio, `${r.before} → ${r.after} menit`]]; } },
  cable: { text: "Kereta gantung: empat stasiun yang menghubungkan barrio lereng bukit ke metro.", facts: () => [['stations', '4']] },
  ties: { text: "Setiap klaim dalam artikel dikaitkan dengan baris bagan yang membuktikannya.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Sebuah kata yang tidak dikenal (merah) dan petunjuknya (biru): berapa lama berlangsung, dan apa penyebabnya.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Syarat nyata: si + kala kini, lalu kala depan. Ia mungkin terjadi.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Kalimat yang sama, nyata atau hipotetis: si + subjungtif imperfek, lalu kondisional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Pilihan penutur: menganggap syarat itu mungkin, atau tidak demikian.", facts: () => [['real', "si + kala kini"], ['hypothetical', "si + subjungtif imperfek"]] },
  conj: { text: "Subjungtif imperfek: bentuk ellos preterit, tanpa -ron, ditambah -ra.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Kata penghubung di antara dua klausa: ubah, dan hubungannya berubah.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Pertanyaan esai: ambil sebuah posisi tentangnya.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Tiga sumber: sebuah laporan audio (didengar dua kali), sebuah artikel opini, sebuah bagan.", facts: () => M.SOURCES.map(s => [s.es, s.name]) },
  claimties: { text: "Tiga klaim, masing-masing dikaitkan dengan sumber yang mendukungnya. Setiap sumber dipakai setidaknya sekali.", facts: () => M.CLAIMS.map(c => [c.es, c.srcs.join(' + ')]) },
  paras: { text: "Lima paragraf esai, secara berurutan.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Lima baris pedoman penilaian, ${M.TOTAL} poin seluruhnya.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} menit: hitung mundur ${M.COUNTDOWN} menit, lalu rencana yang disarankan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Di mana jam berada.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
