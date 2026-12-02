// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Italian (the report, the article, the essay and its sources) is written for
// Atlas, set inside lang="it" so translation leaves it alone, and voiced through listen() (site/js/speech.js). Every
// number comes from model.js; the CED's wording (effective Fall 2026) is quoted where quoted. The figures for Italian
// emigration (about 14 million departures between 1876 and 1915, the peak years of the great emigration) are ISTAT's
// historical series as the Fondazione Migrantes summarises them.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/id/js/speech.js';

const it = t => `<i lang="it">${t}</i>`;
const say = (lines, label, kind = 'report', lang = M.LANG, plays = 1) => listen(lines, { lang, label, kind, plays });
const passage = lines => `<ol class="passage" lang="it">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const commute = `<table class="data"><tr><th lang="it">quartiere</th><th lang="it">prima (min)</th><th lang="it">dopo (min)</th><th lang="it">stazione</th></tr>${M.COMMUTE.map(r => `<tr><td lang="it">${r.quarter}</td><td>${r.before}</td><td>${r.after}</td><td lang="it">${r.cable ? 'sì' : 'no'}</td></tr>`).join('')}</table>`;
const chart = `<table class="data"><tr><th lang="it">Valdora</th><th lang="it">prima della chiusura</th><th lang="it">due anni dopo</th></tr>${M.CHART.map(([k, a, b]) => `<tr><td lang="it">${k}</td><td>${a.toLocaleString('it-IT')}</td><td>${b.toLocaleString('it-IT')}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "alam, perubahan, dan esai argumentatif",
    body: `
      <p class="lede">Unit terakhir menanyakan bagaimana pertanyaan-pertanyaan besar dunia (iklim, transportasi, sejarah, kebijakan) sampai ke komunitas berbahasa Italia, dan apa yang dilakukan orang-orang terhadapnya.</p>
      <p>Pertanyaan esensialnya: ${it("In che modo i fenomeni globali incidono sulle comunità italofone?")} dan ${it("Qual è il ruolo degli individui nella comprensione e nella risposta ai fenomeni globali?")} (Bagaimana fenomena global memengaruhi komunitas berbahasa Italia, dan peran apa yang dimainkan individu dalam memahami dan menanggapinya?)</p>
      <p>Figur ini menandai enam tempat, masing-masing menyala bersama negara yang memilikinya. Tiga adalah alam Italia, satu dimiliki bersama dengan Swiss, dan dua ada di seberang samudra, karena sejarah Italia juga sejarah meninggalkan tanah air: pada emigrasi besar, dari 1870-an hingga Perang Dunia I, sekitar empat belas juta orang Italia berangkat, banyak yang ke Argentina, Brasil, dan Amerika Serikat.</p>
      <ul>${M.PLACES.map(p => `<li>${it(p.it)}: ${p.what}.</li>`).join('')}</ul>
      <p>Konteks yang direkomendasikan untuk unit ini adalah Komunikasi Global, Dunia Alam, Sejarah, Kebijakan dan Perencanaan, serta Transportasi. Unit ini juga puncak kursus: ia melatih setiap tujuan pembelajaran interpretatif, dan setiap keterampilan yang dinilai oleh <b>Argumentative Essay</b>. Paruh kedua bab ini menyusun satu esai dari sumber-sumbernya hingga draf akhir.</p>
`,
    cam: { target: [ST.map + 2.2, 0, 0.6], az: 0, el: 64, dist: 104 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Enam tempat, di dalam dan luar negeri",
  },
  {
    kicker: '6.1 · audio report', title: "Sebuah laporan audio, didengar dua kali", sub: "garis besar dulu, lalu rincian dan sikap",
    body: `
      <p class="lede">Audio Report is a listening task type: a short news piece with a narrator and the voices of the people it is about. On the essay the audio source plays twice; listen to each play for something different.</p>
      <p>A report written for Atlas on Venice and the ${it("acqua alta")}, the high tides that flood the city (the speaker is hypothetical; the MOSE flood barriers are real and were first raised in 2020):</p>
      ${say(M.REPORT, "Dengarkan laporannya", 'report', M.REPORT_LANG, 2)}
      <ul>${M.PASSES.map(p => `<li><b>${p.name}</b> (${p.name === 'first play' ? 'blue' : 'red'} pada gambar): ${p.listen}. Catatan seperti ${p.notes.map(it).join(', ')}.</li>`).join('')}</ul>
      <p>Questions ask for the speakers’ point of view, tone or attitude. Here the last line carries it: ${it("Non possiamo fermare il mare. Possiamo però imparare a convivere con lui.")} The tone is neither alarm nor denial but calm realism.</p>
      <p>Note-taking that works in Italian: abbreviate (${it('cmq')} for ${it('comunque')}, ${it('x')} for ${it('per')}, ${it('xché')} for ${it('perché')}), write numbers as digits, and mark each speaker’s attitude with one word.</p>`,
    cam: { target: [ST.report - 1.5, 0.6, 0], az: -8, el: 30, dist: 58 }, lit: 'plays', look: {}, scene: 'report',
    fig: "Dua kali mendengar, dua jenis catatan",
  },
  {
    kicker: '6.2 · article and chart', title: "Artikel dan bagan", sub: "sebuah kereta gantung, dalam kata dan angka",
    body: `
      <p class="lede">Article and Chart is a reading task type: two sources on one topic, and questions that connect them (connecting information within or across sources).</p>
      <p>Hillside cities climb by cable: Genoa’s funiculars and lifts are part of its public transport. This article is written for Atlas about a hypothetical city:</p>
      <p><b lang="it">${M.ARTICLE.title}</b></p>
      ${passage(M.ARTICLE.lines)}
      <p>The chart (hypothetical) gives minutes from four quarters to the centre:</p>
      ${commute}
      <p>The figure draws each quarter’s time before (paper) and after (blue), and the cabin climbing behind. One bar barely moves: ${M.COMMUTE.find(r => !r.cable).quarter} (red), the quarter without a station. The chart shows a gap the article only reports as a complaint in its last line.</p>`,
    cam: { target: [ST.cable, 2.8, -1], az: -10, el: 18, dist: 56 }, lit: 'left', look: {}, scene: 'cable',
    fig: "Kawasan yang terlewat kereta gantung",
  },
  {
    kicker: '6.3 · drawing conclusions', title: "Menghubungkan dua sumber", sub: "sebuah klaim dalam artikel, sebuah angka dalam bagan",
    body: `
      <p class="lede">Synthesize meaning to draw logical conclusions. The questions that do this ask about both sources at once: ${it("Secondo l’articolo e il grafico, …")}</p>
      <p>The figure ties each claim in the article to the chart row that bears it out:</p>
      <table class="data">${M.LINKS.map(l => `<tr><td lang="it">${l.claim}</td><td>${l.row}</td></tr>`).join('')}</table>
      <p>A conclusion that uses both sources is stronger than either alone. ${it("I quartieri con la stazione ci mettono circa la metà del tempo, ma La Valletta è quasi rimasta com’era: per questo i suoi abitanti si lamentano.")} The chart supplies the size of the change; the article supplies the people and the reason.</p>
      <p>Traps in these questions: a choice true of only one source when the question asks about both; a choice that goes beyond either (${it("la funivia ha ridotto l’inquinamento")}: neither source says so); and a choice that reverses a trend.</p>`,
    cam: { target: [ST.link, 1.6, 0], az: 0, el: 14, dist: 40 }, lit: 'ties', look: {}, scene: 'link',
    fig: "Setiap klaim dikaitkan dengan angkanya",
  },
  {
    kicker: '6.4 · words in context', title: "Sebuah kata yang tidak kamu kenal", sub: "membiarkan kalimat mendefinisikannya",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. Every set on the exam has a word you have never seen; the sentence around it usually defines it.</p>
      <p>${it(M.CONTEXT.words.join(' ').replace(' ,', ','))} The figure lights the clues (blue) around the unknown word (red): ${it("mesi di")} says it lasts a long time, and ${it("razionare l’acqua")} says what it causes. A long period that forces water rationing: <b>${M.CONTEXT.en}</b>.</p>
      <p>Clues to look for:</p>
      <ul>
        <li><b>Cause and effect</b>: ${it("perciò, quindi, così")} link the word to what it does.</li>
        <li><b>Contrast</b>: ${it("ma, bensì, invece")} tell you it means the opposite of something you know.</li>
        <li><b>Word parts</b>: ${it('s-')} or ${it('dis-')} (undo: ${it("scaricare, disfare")}), ${it('-aio')} (a trade: ${it("il fornaio")}), ${it('-tà')} (an abstract noun: ${it("città, libertà")}), ${it("a-, in-")} + adjective + ${it('-ire')} (to become: ${it("peggiorare, invecchiare")}).</li>
        <li><b>Cognates, with care</b>: ${it('l’inquinamento')} is pollution, but ${it('attuale')} means current and ${it("la fabbrica")} is a factory.</li>
      </ul>`,
    cam: { target: [ST.context, 0.6, 0.4], az: 0, el: 42, dist: 66 }, lit: 'ctx', look: {}, scene: 'context',
    fig: "Petunjuk di sekitar kata itu",
  },
  {
    kicker: '6.5 · real conditions', title: "Jika terjadi: se + kala kini", sub: "syarat yang mungkin terjadi",
    body: `
      <p class="lede">Argumen berjalan di atas syarat: jika ini dilakukan, itu akan menyusul. Bahasa Italia menandai seberapa mungkin syarat itu lewat kala setelah ${it('se')} (${it("il periodo ipotetico")}).</p>
      <p>Syarat yang <b>nyata</b>, yang mungkin terjadi, memakai kala kini (atau kala depan) setelah ${it('se')}, dan kala depan, perintah, atau kala kini pada akibatnya: ${it(M.REAL.words.join(' '))} (${M.REAL.en}) Di figur, syarat (biru) naik, dan akibatnya (merah) mengikutinya.</p>
      <ul>
        <li>${it("Se il governo investe nei treni, le emissioni diminuiranno.")} (kala depan)</li>
        <li>${it("Se vedi della plastica sulla spiaggia, raccoglila.")} (perintah)</li>
        <li>${it("Se piove, il fiume cresce.")} (kala kini: apa yang selalu terjadi)</li>
      </ul>
      <p>Bahasa Italia juga boleh menaruh kala depan di kedua sisi: ${it("Se pioverà, annulleremo la gita.")} Yang tidak pernah dilakukannya adalah menaruh kondisional setelah ${it('se')}: ${it("se pioverebbe")} adalah kesalahan klasik. Dalam esai, syarat nyata membuat prediksi yang dapat kamu pertahankan: ${it("Se le città chiudono il centro, l’aria migliorerà.")}</p>
`,
    cam: { target: [ST.real, 0.6, 0.4], az: 0, el: 42, dist: 36 }, lit: 'realsi', look: {}, scene: 'real',
    fig: "Syarat, lalu akibatnya",
  },
  {
    kicker: '6.6 · hypothetical conditions', title: "Seandainya demikian: se + subjungtif imperfetto", sub: "membayangkan, mengusulkan, menyesali",
    body: `
      <p class="lede">Syarat <b>hipotetis</b>, yang tidak benar sekarang atau kecil kemungkinannya, memakai subjungtif imperfetto (${it("congiuntivo imperfetto")}) setelah ${it('se')} dan kondisional pada akibatnya.</p>
      <p>Tuas pada figur membalik satu kalimat dari nyata menjadi hipotetis; syaratnya berubah lebih dulu, lalu akibatnya:</p>
      <table class="data">${M.HYPO.map(h => `<tr><td lang="it">${h.words.join(' ')}</td><td>${h.mood}</td><td>${h.en}</td></tr>`).join('')}</table>
      <p>Faktanya tidak berubah; pandangan pembicara tentangnya yang berubah. Kalimat pertama memperlakukan lebih banyak bus sebagai kemungkinan nyata, kalimat kedua sebagai sesuatu yang tidak dimiliki kota.</p>
      <p>Syarat tentang masa lalu yang tidak terjadi memakai subjungtif trapassato, dan kondisional (kini atau lampau) pada akibatnya: ${it(M.PAST.it)} (${M.PAST.en})</p>
      <p>Pada esai, hipotesis adalah cara yang wajar untuk mengusulkan: ${it("Se le città potenziassero i mezzi pubblici, nessuno avrebbe bisogno dell’auto.")} Ini juga struktur yang diperhatikan baris penguasaan bahasa.</p>
`,
    cam: { target: [ST.hypo - 1, 0.6, 0.4], az: 0, el: 40, dist: 66 }, lit: 'hyposi', look: {}, scene: 'hypo',
    fig: "Satu tuas: nyata atau hipotetis",
  },
  {
    kicker: '6.7 · the imperfect subjunctive', title: "Subjungtif imperfetto", sub: "satu aturan untuk hampir setiap kata kerja",
    body: `
      <p class="lede">Subjungtif imperfetto dibangun di atas imperfetto, sehingga hanya sedikit kata kerja tak beraturannya sendiri.</p>
      <p>Ambil batang ${it('imperfetto')} (${it("parla-vo, ave-vo, dormi-vo")}) dan tambahkan ${it("-ssi, -ssi, -sse, -ssimo, -ste, -ssero")}. Papan ini menyalakan satu orang sekali waktu:</p>
      <table class="data"><tr><th></th>${M.VERBS.map(v => `<th lang="it">${v.inf}</th>`).join('')}</tr>${M.PERSONS.map((p, r) => `<tr><td lang="it">${p}</td>${M.VERBS.map(v => `<td lang="it">${M.imperf(v, r)}</td>`).join('')}</tr>`).join('')}</table>
      <p>Kata kerja dengan batang imperfetto yang panjang mempertahankannya: ${it("fare → facevo → facessi")}, ${it("dire → dicevo → dicessi")}, ${it("bere → bevevo → bevessi")}. Yang benar-benar tak beraturan hanya sedikit: ${it("essere → fossi")}, ${it("dare → dessi")}, ${it("stare → stessi")}.</p>
      <p>Di mana lagi bentuk ini muncul selain ${it('se')}:</p>
      <ul>${M.TRIGGERS.map(([w, e]) => `<li>${w}: ${it(e)}</li>`).join('')}</ul>
`,
    cam: { target: [ST.imperf, 0, 0.4], az: 0, el: 56, dist: 32 }, lit: 'conj', look: {}, scene: 'imperf',
    fig: "Tiga kata kerja, satu orang sekali waktu",
  },
  {
    kicker: '6.8 · cohesive devices', title: "Penghubung", sub: "kata di antara dua gagasan",
    body: `
      <p class="lede">Use a variety of cohesive devices to convey and connect ideas. The essay’s organization row scores them directly.</p>
      <p>In the figure two clauses stay put and the connector between them (red) changes, and with it the relation:</p>
      <table class="data">${M.CONN.map(c => `<tr><td lang="it">${c.a} <b>${c.c}</b> ${c.b}</td><td>${c.rel}</td></tr>`).join('')}</table>
      <ul>
        <li>${it("Tuttavia")} and ${it('però')} turn against what came before; ${it('invece')} sets two things side by side.</li>
        <li>${it("Sebbene")}, ${it('benché')} and ${it('nonostante')} take the subjunctive (${it("sebbene costi di più")}); ${it("anche se")} takes the indicative (${it("anche se costa di più")}).</li>
        <li>For sequence: ${it("in primo luogo, in secondo luogo, infine")}; to conclude: ${it("in conclusione, insomma")}; to give an example: ${it("per esempio, cioè")}.</li>
      </ul>
      <p>Variety matters more than quantity: an essay that opens every sentence with ${it('inoltre')} reads as a list.</p>`,
    cam: { target: [ST.conn, 0.6, 0.4], az: 0, el: 42, dist: 54 }, lit: 'connector', look: {}, scene: 'conn',
    fig: "Klausa sama, hubungan berbeda",
  },
  {
    kicker: '6.9 · the essay and its sources', title: "Soal dan tiga sumber", sub: "sebuah audio, sebuah artikel, sebuah bagan",
    body: `
      <p class="lede">Argumentative Essay (15% dari ujian, 10 poin, 55 menit) memberikan sebuah pertanyaan dan tiga sumber dengan pandangan berbeda, salah satunya audio yang diputar dua kali. Kamu mengambil sebuah posisi dan membelanya dengan ketiganya.</p>
      <p>Sebuah prompt latihan lengkap, dalam rumusan ujian yang tetap (CED hlm. 100), ditulis untuk Atlas (kota dan angka-angkanya hipotetis). Menutup pusat kota bersejarah adalah pertanyaan Italia: kebanyakan kota Italia memiliki ${it('ZTL')}, ${it("zona a traffico limitato")}, tempat mobil pribadi memerlukan izin.</p>
      <p lang="it">${M.STABLE} <b>${M.PROMPT}</b></p>
      <p><b>Fonte 1</b>, ${M.SOURCES[0].name}:</p>
      ${say(M.ESSAY_AUDIO, "Dengarkan Fonte 1", 'report', M.LANG, 2)}
      <p><b>Fonte 2</b>, ${M.SOURCES[1].name}:</p>
      <blockquote lang="it">${M.ESSAY_ARTICLE}</blockquote>
      <p><b>Fonte 3</b>, ${M.SOURCES[2].name}:</p>
      ${chart}
      <p>Bacalah ketiganya sebelum memilih sisi, dan catat untuk apa masing-masing: audio memberi suara (seorang pemilik toko, dokter, warga lanjut usia), artikel memberi keberatan, bagan memberi angka yang menguji keduanya.</p>
`,
    cam: { target: [ST.sources - 1, 0.6, -0.5], az: -6, el: 46, dist: 44 }, lit: 'three', look: {}, scene: 'sources',
    fig: "Tiga sumber, dibagikan",
  },
  {
    kicker: '6.10 · claims and evidence', title: "Mengaitkan klaim dengan sumber", sub: "setiap sumber dipakai, setiap klaim didukung",
    body: `
      <p class="lede">Integrate information from multiple sources to develop and support a position. The source-use row gives 1 point for two sources and 2 for all three, understood.</p>
      <p>Plan three claims, each tied to evidence (the figure’s ties):</p>
      <table class="data">${M.CLAIMS.map((c, i) => `<tr><td>${i + 1}</td><td lang="it">${c.it}</td><td lang="it">${c.srcs.map(x => `Fonte ${x.slice(1)}`).join(' + ')}</td></tr>`).join('')}</table>
      <p>The third claim is a concession: it takes the opposing article seriously. Using the source you disagree with is still using it, and answering it is what the argumentation row rewards.</p>
      <p>Ways to cite in Italian: ${it("secondo la Fonte 3, …")}; ${it("come afferma l’autore dell’articolo, …")}; ${it("il servizio (Fonte 1) mostra che…")}; a short quotation in ${it('« »')} or a paraphrase. The prompt allows citing by number, title or author.</p>
      <p>Then turn the claims into a position: ${it(M.THESIS)}</p>`,
    cam: { target: [ST.claims, 1.6, 0], az: 0, el: 14, dist: 50 }, lit: 'claimties', look: {}, scene: 'claims',
    fig: "Setiap klaim dikaitkan dengan buktinya",
  },
  {
    kicker: '6.11 · organizing the essay', title: "Esai, paragraf demi paragraf", sub: "sebuah draf akhir yang dikerjakan",
    body: `
      <p class="lede">Apply an appropriate organizational structure. Five paragraphs is not a rule, but it fits 55 minutes and three sources well.</p>
      <p>The figure lays out the stack in order. The finished essay (written for Atlas):</p>
      ${M.PARAS.map(p => `<p><b>${p.name}.</b> <span lang="it">${p.it}</span></p>`).join('')}
      <p>What it does: the position is in the first paragraph and is qualified (${it("a patto che…")}, followed by the subjunctive), which the scoring allows; every body paragraph opens with its claim and names its sources; the numbers are interpreted, not just copied; the opposing source is conceded and answered (${it("è vero… tuttavia…")}); the conclusion ends on a hypothetical (${it("Se le città potenziassero…, nessuno dovrebbe…")}).</p>`,
    cam: { target: [ST.essay, 0.6, 0], az: 0, el: 50, dist: 38 }, lit: 'paras', look: {}, scene: 'essay',
    fig: "Lima paragraf, ditata",
  },
  {
    kicker: '6.12 · the scoring guidelines', title: "Cara esai dinilai", sub: `${M.TOTAL} poin dalam lima baris`,
    body: `
      <p class="lede">The Argumentative Essay is scored on five rows. The board raises each row to its points:</p>
      <table class="data">${M.RUBRIC.map(r => `<tr><td>${r.row}</td><td>${r.name}</td><td>${r.pts}</td><td>${r.need}</td></tr>`).join('')}</table>
      <p>Two scoring notes change how you write:</p>
      <ul>
        <li>A qualified or conditional position (‘it depends…’) can earn the position point, as long as it responds directly to the prompt.</li>
        <li>A response in English earns no position point and nothing for language.</li>
      </ul>
      <p>Language control (3 points) is where the conventions of written Italian, counts: final accents (${it("città, perché, più")}), ${it('è')} against ${it('e')}, apostrophes (${it("un’amica, po’, qual è")}), small letters for days, months, languages and nationalities (${it("il lunedì, a maggio, l’italiano, gli argentini")}). Keep the last six minutes to check them.</p>`,
    cam: { target: [ST.rubric, 0, 0.3], az: 0, el: 56, dist: 34 }, lit: 'rows', look: {}, scene: 'rubric',
    fig: "Lima baris, sepuluh poin",
  },
  {
    kicker: "Ujian · Esai Argumentatif", title: "55 menit", sub: "hitung mundur, dua kali mendengar, merencanakan, menulis, merevisi",
    body: `
      <p class="lede">Pada ujian, esai memiliki ${M.MINUTES} menit. Sebelum audio diputar, hitung mundur ${M.COUNTDOWN} menit muncul: bacalah prompt dan kedua sumber tertulis sambil menunggu.</p>
      <p>Figur ini menjalankan sebuah jam sepanjang rencana yang disarankan (pembagian dari Atlas; hanya hitung mundurnya yang berasal dari College Board):</p>
      <table class="data">${M.PLAN.map(p => `<tr><td>${p.min} menit</td><td>${p.name}</td></tr>`).join('')}</table>
      <ul>
        <li>Selama hitung mundur, garis bawahi pada setiap sumber tertulis satu fakta yang bisa kamu pakai dan satu yang harus kamu jawab.</li>
        <li>Pakai kedua pemutaran seperti pada halaman laporan: garis besar dulu, lalu rincian dan sikap para pembicara.</li>
        <li>Rencanakan di atas kertas sebelum menulis: posisi dalam satu kalimat, tiga klaim, satu sumber untuk masing-masing, satu konsesi.</li>
        <li>Tulislah dalam bahasa Italia sejak awal; menerjemahkan dari bahasa Inggris memakan waktu dan terlihat pada baris penguasaan bahasa.</li>
      </ul>
`,
    cam: { target: [ST.timing, 0.2, -1.6], az: 0, el: 34, dist: 50 }, lit: 'minutes', look: {}, scene: 'timing',
    fig: "Jam di sepanjang rencana",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Eropa dan Amerika dalam relief kertas: Italia, dan negara-negara tempat para emigran Italia menetap.", facts: () => [["tempat yang ditandai", `${M.PLACES.length}`]] },
  ...Object.fromEntries(M.PLACES.map((p, i) => [`p${i}`, { text: `${p.it} (${p.en}): ${p.what}.`, facts: () => [['country', p.has.join(' and ')]] }])),
  plays: { text: "Rekaman di sepanjang lajur waktu, diputar dua kali: pemutaran pertama (biru) untuk garis besar, yang kedua (merah) untuk rincian dan sikap.", facts: s => { const p = M.reportU(M.U(s, 'report')); return [['now', p.b > 0.02 && p.back < 0.5 ? "pemutaran kedua" : 'first play']]; } },
  radio: { text: "Laporan audio: Venesia, pasang tinggi, dan penghalang MOSE (ditulis untuk Atlas).", facts: () => [['lines', `${M.REPORT.length}`]] },
  times: { text: "Menit dari setiap kawasan ke pusat kota, sebelum (kertas) dan sesudah (biru) kereta gantung (hipotetis).", facts: () => M.COMMUTE.map(r => [r.quarter, `${r.before} → ${r.after}`]) },
  left: { text: "Kawasan tanpa stasiun: nyaris tidak berubah. Keluhan artikel itu, dalam sebuah angka.", facts: () => { const r = M.COMMUTE.find(x => !x.cable); return [[r.quarter, `${r.before} → ${r.after} menit`]]; } },
  cable: { text: "Kereta gantung: empat stasiun yang menghubungkan kawasan-kawasan lereng bukit dengan metro.", facts: () => [['stations', '4']] },
  ties: { text: "Setiap klaim dalam artikel dikaitkan dengan baris bagan yang membuktikannya.", facts: () => M.LINKS.map(l => [l.claim, l.row]) },
  ctx: { text: "Sebuah kata yang tidak dikenal (merah) dan petunjuknya (biru): berapa lama berlangsung, dan apa penyebabnya.", facts: s => { const p = M.contextU(M.U(s, 'context')); return [['guess', p.guess > 0.5 && p.back < 0.5 ? M.CONTEXT.en : '…']]; } },
  realsi: { text: "Syarat nyata: se + kala kini, lalu kala depan. Itu mungkin terjadi.", facts: () => [['', M.REAL.en]] },
  hyposi: { text: "Kalimat yang sama, nyata atau hipotetis: se + subjungtif imperfetto, lalu kondisional.", facts: s => { const p = M.hypoU(M.U(s, 'hypo')), h = M.HYPO[p.res > 0.5 && p.back < 0.5 ? 1 : 0]; return [['now', h.words.join(' ')], ['', h.mood]]; } },
  lever: { text: "Pilihan penutur: menganggap syarat itu mungkin, atau tidak demikian.", facts: () => [['real', "se + kala kini"], ['hypothetical', "se + congiuntivo imperfetto"]] },
  conj: { text: "Subjungtif imperfetto: batang imperfetto ditambah -ssi, -ssi, -sse, -ssimo, -ste, -ssero.", facts: s => { const k = M.turn(s, 'imperf', 6).k; return [[M.PERSONS[k], M.VERBS.map(v => M.imperf(v, k)).join(' · ')]]; } },
  connector: { text: "Kata penghubung di antara dua klausa: ubah, dan hubungannya berubah.", facts: s => { const c = M.CONN[M.turn(s, 'conn', M.CONN.length).k]; return [[c.c, c.rel]]; } },
  prompt: { text: "Pertanyaan esai: ambil sebuah posisi tentangnya.", facts: () => [['prompt', M.PROMPT]] },
  three: { text: "Tiga sumber: sebuah laporan audio (didengar dua kali), sebuah artikel opini, sebuah bagan.", facts: () => M.SOURCES.map(s => [s.it, s.name]) },
  claimties: { text: "Tiga klaim, masing-masing dikaitkan dengan sumber yang mendukungnya. Setiap sumber dipakai setidaknya sekali.", facts: () => M.CLAIMS.map(c => [c.it, c.srcs.join(' + ')]) },
  paras: { text: "Lima paragraf esai, secara berurutan.", facts: () => M.PARAS.map(p => [p.name, '']) },
  rows: { text: `Lima baris pedoman penilaian, ${M.TOTAL} poin seluruhnya.`, facts: s => { const r = M.RUBRIC[M.rubricAt(M.U(s, 'rubric')).k]; return [[`${r.row} · ${r.name}`, `${r.pts}`], ['needs', r.need]]; } },
  minutes: { text: `${M.MINUTES} menit: hitung mundur ${M.COUNTDOWN} menit, lalu rencana yang disarankan.`, facts: () => M.PLAN.map(p => [p.name, `${p.min} min`]) },
  now: { text: "Di mana jam berada.", facts: s => [['minute', `${Math.floor(M.timingAt(M.U(s, 'timing')))}`]] },
};
