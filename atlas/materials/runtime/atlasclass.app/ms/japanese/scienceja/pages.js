// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the email, the guidance, the audio scripts) is written
// for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced through
// listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Sains dan teknologi", sub: "bagaimana masyarakat membina, berhubung dan bersiap sedia",
    body: `
      <p class="lede">Unit 4 asks what drives innovation, how technology changes the ways people connect, and what it does to a society.</p>
      <p>The figure draws one answer across the map. On October 1, ${M.OPENED}, the Tokaido Shinkansen opened between ${M.STATIONS.map(s => ja(rb(s.ja, s.read))).filter((_, i) => i === 0 || i === 3).join(' and ')}, ${M.KM} km of new line through ${M.STATIONS.slice(1, 3).map(s => ja(s.ja)).join(' and ')}, nine days before the Tokyo Olympics. It was the world’s first high-speed railway, and the fastest trains now cover it in under two and a half hours.</p>
      <p>Unit 4’s learning objectives are the ones for reading and listening to technical material: the meaning of words from context (a kanji you know inside a word you don’t), and connecting information across sources (a chart and a report). For speaking and writing: culturally relevant expressions, register, explaining with examples and cohesive devices. Its free-response tasks are the Project Presentation and the Project Q&A.</p>
      <p>The CED’s recommended contexts for the unit: innovations and emerging technologies, personal technology and communication, science in everyday life, and the societal impacts of science and technology.</p>`,
    cam: { target: [ST.map + 1, 0, -2], az: 0, el: 60, dist: 46 }, lit: 'line', look: {}, scene: 'map',
    fig: "Tokyo ke Shin-Osaka",
  },
  {
    kicker: '4.1 · cultural products, practices, perspectives', title: "Bersiap sedia sebelum ia berlaku", sub: "amaran awal dan latihan",
    body: `
      <p class="lede">Jepun terletak di tempat bertemunya empat plat tektonik, dan teknologi serta tabiatnya tentang gempa bumi ialah contoh yang jelas bagi produk dan amalan yang berdiri di atas satu perspektif.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>Produk</b> (biru): sejak ${M.EEW}, Agensi Meteorologi Jepun menyiarkan ${ja(rb('緊急地震速報', 'きんきゅうじしんそくほう'))}, satu amaran yang sampai ke telefon, TV dan radio beberapa saat sebelum gegaran kuat. <b>Amalan</b>: ${ja(rb('防災訓練', 'ぼうさいくんれん'))}, latihan di sekolah dan kejiranan, kebanyakannya pada ${ja('9月1日')}, ${ja(rb('防災の日', 'ぼうさいのひ'))} (Hari Pencegahan Bencana), ulang tahun Gempa Bumi Besar Kantō pada ${M.BOUSAI.year}.</p>
      <p><b>Perspektif</b> (merah) ialah yang menjadikan kedua-duanya masuk akal: bersiap lebih awal, dan memikul tanggungjawab antara satu sama lain. Pembentangan yang menyebut amaran itu telah menerangkan satu produk; yang menjelaskan mengapa seluruh kejiranan berlatih bersama telah menunjukkan satu perspektif.</p>
      ${one('地震です。机の下に入ってください。', "Dengar: perkara pertama yang dikatakan oleh latihan")}`,
    cam: { target: [ST.ppp, 1.2, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Satu latihan yang berdiri di atas satu perspektif",
  },
  {
    kicker: '4.2 · counters', title: "Mengira benda", sub: "kata penjodoh bilangan bergantung pada bentuk",
    body: `
      <p class="lede">Bahasa Jepun mengira dengan kata penjodoh bilangan: nombor ditambah satu perkataan bagi jenis benda. Carta dan teks teknikal penuh dengannya.</p>
      <table class="data"><tr><th>kata penjodoh bilangan</th><th>untuk</th><th>1 · 2 · 3 · 4 · 5</th></tr>${M.COUNTERS.map(c => row([ja(rb(c.c, c.read)), c.for, ja(c.reads.join('・'))])).join('')}</table>
      <p>Dalam rajah, setiap baris menambah bendanya satu demi satu dan bacaannya mengikut; bacaan yang bunyinya berubah menjadi merah. Perubahan itu mengikut bunyi, bukan makna kata penjodoh bilangan: 1, 6, 8 dan 10 cenderung memendek menjadi ${ja('っ')} kecil sebelum <i>h</i>, <i>k</i>, <i>s</i> dan <i>t</i> (${ja('いっぽん')}, ${ja('いっこ')}), dan selepas 3 bunyi <i>h</i> selalunya menjadi bersuara (${ja('さんぼん')}).</p>
      <ul>
        <li>${ja('パソコンが三台あります。')} Ada tiga buah komputer.</li>
        <li>${ja('チケットを二枚ください。')} Dua keping tiket, tolong.</li>
        <li>Tanpa kata penjodoh bilangan khas, gunakan siri asli ${ja('ひとつ、ふたつ、みっつ、よっつ、いつつ')} (sehingga sepuluh), yang sesuai untuk hampir apa-apa.</li>
      </ul>
      <p>Susunannya ialah kata nama, partikel, nombor+kata penjodoh bilangan, kata kerja: ${ja('ペンを二本買いました')}, bukan “dua batang pen” di hadapan.</p>`,
    cam: { target: [ST.count, 0.6, 0], az: 0, el: 50, dist: 30 }, lit: 'c0', look: {}, scene: 'count',
    fig: "Benda yang dikira, mengikut kata penjodoh bilangan",
  },
  {
    kicker: '4.3 · numbers in charts', title: "Nombor besar", sub: "dikumpulkan empat-empat: 万 dan 億",
    body: `
      <p class="lede">Identify data points, patterns and trends. In Japanese the first trap is the size of the number.</p>
      <p>English groups digits in threes (thousand, million); Japanese in fours: ${ja(rb('万', 'まん'))} is ten thousand and ${ja(rb('億', 'おく'))} is a hundred million. The figure splits 123,456,789 at the Japanese breaks (red): ${ja(M.jaNum(123456789))}, said ${ja("いちおく にせんさんびゃくよんじゅうごまん ろくせんななひゃくはちじゅうきゅう")}.</p>
      <table class="data">${M.BIG.map(b => row([b.n.toLocaleString('en-US'), ja(rb(b.ja, b.read))])).join('')}</table>
      <p>So a million is ${ja('百万')} (a hundred ten-thousands), and Japan’s population, about ${M.POP.toLocaleString('en-US')}, is ${ja(M.jaNum(M.POP) + '人')}, said ${ja('一億二千四百万人')}.</p>
      <p>Two habits for charts: count the zeros in fours from the right before reading a large number aloud, and watch the unit in the chart’s heading, ${ja('（万人）')} or ${ja('（億円）')}, which multiplies every number below it.</p>`,
    cam: { target: [ST.num, 0.6, 0.4], az: 0, el: 40, dist: 26 }, lit: 'breaks', look: {}, scene: 'num',
    fig: "123,456,789 = 1億2345万6789",
  },
  {
    kicker: '4.4 · words in context', title: "Kanji yang anda kenal, dalam perkataan yang tidak anda kenal", sub: "makna daripada bahagian perkataan majmuk",
    body: `
      <p class="lede">Determine the meaning of words and phrases using textual cues. In Japanese the best cue is often inside the word.</p>
      <p>Most technical words are compounds of two kanji, and each kanji keeps its meaning. Know ${ja(rb(M.DEN.k, M.DEN.read))} (${M.DEN.en}), and a whole family of words opens. The figure lights them one at a time:</p>
      <table class="data">${M.COMPOUNDS.map(c => row([ja(rb(c.w, c.read)), `電 + ${ja(c.part)} (${c.pen})`, c.en])).join('')}</table>
      <p>The meaning of a compound is a guess you check against the sentence. ${ja('電池')} is “electricity pond”: a store of electricity, a battery. In ${ja('スマホの電池がなくなった')}, a phone’s battery running out is the only reading that fits.</p>
      <p>The exam asks exactly this. The CED’s sample set ends: ‘In paragraph 3, what does the kanji 寮 mean?’ (dormitory). Use the kanji’s parts, the kana around it and the sentence’s situation; you rarely need the dictionary meaning.</p>`,
    cam: { target: [ST.kanji, 0.6, 0.6], az: 0, el: 56, dist: 22 }, lit: 'den', look: {}, scene: 'kanji',
    fig: "Satu kanji, empat perkataan",
  },
  {
    kicker: '4.5 · connecting sources', title: "Audio dan carta", sub: "tinjauan tentang masa menggunakan telefon, dan laporan mengenainya",
    body: `
      <p class="lede">Connect information within or across sources. In an Audio and Chart set the last questions ask what the two sources say together.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} high-school students:</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>Connect them. The report’s ${ja('二時間以上')} (two hours or more) is the sum of the last three rows, ${M.OVER2}%: ${ja('七割を超える')}, over seven in ten. Its ${ja('五人に一人近く')} (close to one in five) is the red bar, ${M.SURVEY.rows[M.CHART_KEY][2]}%. What only the audio gives: the expert’s worry about sleep, and the student who studies on her phone but puts it outside her room at eleven.</p>
      <p>Words for ranges: ${ja('未満')} (under, not including), ${ja('以上')} (or more), ${ja('以下')} (or less), ${ja('〜を対象にした')} (aimed at, taken among).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang dibicarakan oleh laporan itu",
  },
  {
    kicker: '4.6 · instructional guidance', title: "Mengikut arahan", sub: "mesin tiket, langkah demi langkah",
    body: `
      <p class="lede">Instructional Guidance dalam bahagian mendengar memberi langkah mengikut turutan; soalannya bertanya satu langkah, turutannya, atau satu syarat.</p>
      <p>Panduan stesen tentang menambah nilai kad IC transit (ditulis untuk Atlas):</p>
      ${say(M.GUIDE, "Dengar panduan itu", 'announcement')}
      <table class="data">${M.STEPS.map((s, i) => row([`${i + 1}`, ja(s.ja), s.en])).join('')}</table>
      <p>Perkataan yang menyusun langkah-langkah ialah yang perlu didengar: ${ja('まず')} (pertama), ${ja('次に')} (seterusnya), ${ja('それから')} (kemudian), ${ja('最後に')} (akhir sekali). Bentuk permintaan ${ja('〜てください')} menandakan setiap perkara yang perlu dilakukan, dan ${ja('〜ないでください')} satu perkara yang tidak boleh dilakukan (${ja('忘れないでください')}, jangan lupa kad).</p>
      <p>Fakta tambahan di hujung ialah soalan kegemaran: ${ja('一万円札も使えます')}, wang kertas sepuluh ribu yen juga diterima. ${ja('も')} (juga) ialah perkataan yang membawanya.</p>`,
    cam: { target: [ST.steps, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'guide', look: {}, scene: 'steps',
    fig: "Lima langkah mengikut turutan",
  },
  {
    kicker: '4.7 · the potential form', title: "Apa yang dibolehkannya", sub: "boleh: 〜える, 〜られる, できる",
    body: `
      <p class="lede">Teknologi diterangkan melalui apa yang dimungkinkannya, dan bahasa Jepun mempunyai bentuk kata kerja untuk itu: potensi.</p>
      <table class="data"><tr><th>kumpulan</th><th>cara</th></tr>${Object.entries(M.GROUP).map(([k, v]) => row([k === 'irr' ? 'irregular' : `${k}-verbs`, ja(v)])).join('')}</table>
      <p>Papan itu menjadikan setiap kata kerja (biru) bentuk potensinya (merah), satu kata kerja pada satu masa:</p>
      <table class="data">${M.POT.map(p => row([ja(p.v), ja(p.p), p.en])).join('')}</table>
      <ul>
        <li>Benda yang boleh anda lakukan biasanya menggunakan ${ja('が')}: ${ja('このアプリで日本語の新聞が読めます')}. Dengan aplikasi ini anda boleh membaca akhbar bahasa Jepun.</li>
        <li>Bentuk potensi itu sendiri ialah kata kerja-ru: ${ja('読めない')} (tidak boleh baca), ${ja('読めました')} (dahulu boleh baca).</li>
        <li>Dalam pertuturan, ${ja('見られる')} sering dipendekkan kepada ${ja('見れる')}; tulis bentuk penuh dalam peperiksaan.</li>
      </ul>`,
    cam: { target: [ST.pot, 0, 0.4], az: 0, el: 56, dist: 26 }, lit: 'board', look: {}, scene: 'pot',
    fig: "Setiap kata kerja dan apa yang boleh dilakukannya",
  },
  {
    kicker: '4.8 · giving advice', title: "Lebih baik anda…", sub: "〜たほうがいい dan 〜ないほうがいい",
    body: `
      <p class="lede">Use examples to provide advice or information. The everyday pattern for advice is ${ja('ほうがいい')}, “it is the better side.”</p>
      <table class="data">${M.ADVICE.map(a => row([ja(a.words.join('')), a.en, a.form])).join('')}</table>
      <p>In the figure the form before ${ja('ほうがいい')} (blue) lights red. The trap is the tense: advice to do something takes the past ${ja('た')} form, though it is about the future (${ja('寝たほうがいい')}); advice not to takes the plain negative (${ja('見ないほうがいい')}).</p>
      <ul>
        <li>Soften it with ${ja('〜と思います')} or ${ja('〜ですよ')}: ${ja('早く寝たほうがいいと思いますよ')}.</li>
        <li>Give the example the objective asks for: ${ja('たとえば、私は夜十時からスマホを使わないようにしています。')}</li>
        <li>Stronger: ${ja('〜てはいけません')} (must not); suggestion: ${ja('〜たらどうですか')} (why not …?).</li>
      </ul>`,
    cam: { target: [ST.advice, 0.6, 0], az: 0, el: 46, dist: 30 }, lit: 'ad0', look: {}, scene: 'advice',
    fig: "Lakukan, dan jangan lakukan, sebelum ほうがいい",
  },
  {
    kicker: '4.9 · cohesive devices', title: "Menyambung ayat", sub: "まず, それに, しかし, だから",
    body: `
      <p class="lede">Use a variety of cohesive devices. The organization rows of every free-response rubric look for them.</p>
      <p>In the figure five sentences of a short talk lie as bars, and a connector (red) drops in front of each of the last four:</p>
      <table class="data">${M.CONNECT.map(c => row([ja(c.c), c.en, c.does])).join('')}</table>
      <p>${ja('まず、スマホは便利です。それに、勉強にも使えます。しかし、使いすぎると、よく眠れません。だから、夜は使わないほうがいいと思います。')}</p>
      <p>Other devices count too: ${ja('たとえば')} (for example), ${ja('一方')} (on the other hand), ${ja('つまり')} (in short), ${ja('その結果')} (as a result), and the conjunctions inside a sentence, ${ja('〜が')} (but), ${ja('〜ので')} (because). The rubric’s top score asks for ‘a variety’: the same ${ja('そして')} five times earns one point, not two.</p>`,
    cam: { target: [ST.connect + 1, 0.6, 0], az: 0, el: 58, dist: 26 }, lit: 'connectors', look: {}, scene: 'connect',
    fig: "Penghubung antara ayat",
  },
  {
    kicker: '4.10 · culturally relevant expressions', title: "Kata pinjaman, gaya Jepun", sub: "dipendekkan, digabungkan dan dibuat di Jepun",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. In technology most of them are loanwords that Japanese has made its own.</p>
      <p>Long loanwords are clipped, often to four kana: the figure keeps the red pieces and drops the rest. ${M.LOAN.map(l => `${ja(l.parts.join(''))} → ${ja(l.to)} (${l.from})`).join('; ')}.</p>
      <table class="data">${M.MORELOAN.map(([a, b]) => row([ja(a), b])).join('')}</table>
      <p>Some are made in Japan from English parts and mean nothing in English (${ja('コンセント')}), so say them in Japanese, not as English. In a presentation the natural word is the clipped one: ${ja('パソコン')}, not ${ja('パーソナルコンピューター')}; ${ja('スマホ')} in speech, ${ja('スマートフォン')} in a formal article.</p>`,
    cam: { target: [ST.loan, 0.6, 0], az: 0, el: 46, dist: 26 }, lit: 'l0', look: {}, scene: 'loan',
    fig: "Perkataan panjang, dipendekkan",
  },
  {
    kicker: '4.11 · correspondence', title: "E-mel daripada seorang kawan", sub: "kanji dalam konteks, dalam tulisan santai",
    body: `
      <p class="lede">Correspondence on the reading part can be casual, between friends, and a question will ask what a word means in it.</p>
      <p>An email written for Atlas (the people are hypothetical). ${ja(`件名：${M.MAIL.subject}`)}</p>
      ${passage(M.MAIL.lines)}
      <p>Line ${M.MAIL.target + 1} (red): ${ja(M.MAIL.word)} sits after ${ja('競技で')} (in the event) and before an exclamation mark, and the next line says the hard work paid off. So it is a result, and a good one: ${M.MAIL.en} (${ja(rb(M.MAIL.word, M.MAIL.read))}). Line ${M.MAIL.other + 1} (blue): ${ja(M.MAIL.word2)} is where they worked every evening; ${ja('部')} is the club of ${ja('部活')}, ${ja('室')} a room: ${M.MAIL.en2}.</p>
      <p>Notice the register: plain forms and ${ja('よ')}, ${ja('ね')}, ${ja('な')} at the ends of sentences. That is how friends write; a question on tone or relationship can turn on it.</p>`,
    cam: { target: [ST.mail, 2.4, 0], az: -6, el: 8, dist: 20 }, lit: 'mail', look: {}, scene: 'mail',
    fig: "Dua perkataan, dibaca daripada konteks",
  },
  {
    kicker: '4.12 · the Project Presentation', title: "Pembentangan Projek", sub: "tiga faktor, dan perspektif di bawahnya",
    body: `
      <p class="lede">Pada hari peperiksaan, anda membentangkan projek kursus yang anda kaji: ${M.PRES.prep} minit untuk bersedia dengan Personalized Project Reference anda, kemudian ${M.PRES.talk} minit dirakam. Ia bernilai ${M.PRES.weight}% daripada peperiksaan (${M.PRES.points} mata).</p>
      <p>CED meminta anda menerangkan ‘sekurang-kurangnya tiga faktor dengan butiran yang relevan’ dan menunjukkan ‘hubungan antara perspektif budaya dengan produk/amalan budaya’. Satu bentuk yang melakukan kedua-duanya, dikeluarkan bahagian demi bahagian dalam rajah:</p>
      <table class="data">${M.PRES.parts.map(p => row([ja(p.ja), p.en])).join('')}</table>
      <p>Petik sambil berjalan: ${ja('〜によると')} (menurut …), ${ja('資料1によると、…')}. Gunakan ${ja('です・ます')} sepanjang masa; ia ialah ucapan kepada hadirin. Baris rubrik, sebagai mata:</p>
      <table class="data">${M.PRES.rows.map(([r, n]) => row([r, `${n}`])).join('')}</table>`,
    cam: { target: [ST.pres + 0.6, 1, 0], az: -10, el: 40, dist: 24 }, lit: 'parts', look: {}, scene: 'pres',
    fig: "Pengenalan, tiga faktor, kesimpulan",
  },
  {
    kicker: '4.13 · delivery', title: "Enam minit", sub: "cara menggunakan masa persediaan dan ucapan",
    body: `
      <p class="lede">The task runs on a clock: the figure fills ${M.PRES.prep} minutes of preparation (blue), then ${M.PRES.talk} of talking (red).</p>
      <ul>
        <li><b>Preparing:</b> number your three factors on the reference, with one example and one source for each; write the opening sentence out.</li>
        <li><b>Talking:</b> about a minute for the introduction and the first factor, a minute for the other two, the last half minute for the perspective. Running short costs task-execution points; running out of time costs the conclusion.</li>
        <li><b>Delivery</b>: an even pace and natural intonation. Pausing between parts is fine; filling gaps with ${ja('えーと')} once or twice is natural, every sentence is not.</li>
      </ul>
      <p>Then the Project Q&A follows: four questions, 40 seconds each. Chapter 1 has a practice set.</p>
      ${one('私の発表のテーマは、日本の防災です。三つの点からお話しします。', "Dengarkan: satu pembukaan")}`,
    cam: { target: [ST.clock, 0.6, 0.4], az: 0, el: 34, dist: 24 }, lit: 'talk', look: {}, scene: 'clock',
    fig: "Tiga minit untuk bersedia, tiga untuk bercakap",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Honshu tengah, dari Tokyo ke Osaka: koridor yang dilayani oleh Shinkansen Tokaido.", facts: () => [['opened', `1 Oktober ${M.OPENED}`]] },
  line: { text: "Shinkansen Tokaido, kereta api berkelajuan tinggi yang pertama di dunia.", facts: s => [['line', `${M.KM} km`], ['drawn', `${Math.round(100 * M.mapU(M.U(s, 'map')).grow)}%`]] },
  stations: { text: "Empat daripada stesennya.", facts: () => M.STATIONS.map(s => [s.name, s.ja]) },
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  ...Object.fromEntries(M.COUNTERS.map((c, i) => [`c${i}`, { text: `${c.c} (${c.read}): ${c.for}.`, facts: s => { const n = M.countU(M.U(s, 'count')).n; return [['counted', n ? c.reads[n - 1] : "belum ada"]]; } }])),
  number: { text: "123,456,789, dikumpulkan empat-empat dari kanan seperti yang dibaca dalam bahasa Jepun.", facts: () => [["Bahasa Jepun", M.jaNum(123456789)]] },
  breaks: { text: "万 (sepuluh ribu) dan 億 (seratus juta): pemisah pada setiap empat digit.", facts: () => [['10,000', '一万'], ['100,000,000', '一億']] },
  den: { text: `${M.DEN.k} (${M.DEN.read}): ${M.DEN.en}. Ia mengekalkan makna itu di dalam setiap perkataan yang dimulakannya.`, facts: () => [['words', M.COMPOUNDS.map(c => c.w).join(' · ')]] },
  ...Object.fromEntries(M.COMPOUNDS.map((c, i) => [`k${i}`, { text: `${c.w} (${c.read}): ${c.en}.`, facts: () => [['parts', `電 + ${c.part} (${c.pen})`]] }])),
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n.toLocaleString('en-US')} pelajar (rekaan): masa harian menggunakan telefon pintar.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: "Baris yang diketengahkan oleh laporan: hampir satu daripada lima pelajar menggunakan telefon empat jam sehari atau lebih.", facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`], ["2 jam atau lebih", `${M.OVER2}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pelajar, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  guide: { text: "Menambah nilai kad IC transit: lima langkah, mengikut turutan.", facts: s => { const k = M.stepsU(M.U(s, 'steps')).findIndex(v => v > 0.5); return [['step', k < 0 ? "antara langkah" : `${k + 1}: ${M.STEPS[k].en}`]]; } },
  board: { text: "Bentuk potensi: kata kerja-u menukar u kepada e dan menambah る; kata kerja-ru menambah られる; する dan 来る tak sekata.", facts: s => { const v = M.POT[M.turn(s, 'pot', M.POT.length).k]; return [[v.v, v.p]]; } },
  ...Object.fromEntries(M.ADVICE.map((a, i) => [`ad${i}`, { text: `${a.words.join('')}: ${a.en}`, facts: () => [['form', a.form]] }])),
  sentences: { text: "Ucapan pendek lima ayat, dilukis sebagai bar mengikut panjangnya.", facts: () => [['sentences', `${M.SENTS.length}`]] },
  connectors: { text: "Penghubung yang menyambung ayat-ayat itu: setiap satu menyatakan bagaimana ayat seterusnya berkaitan dengan yang lepas.", facts: () => M.CONNECT.map(c => [c.c, c.en]) },
  ...Object.fromEntries(M.LOAN.map((l, i) => [`l${i}`, { text: `${l.to}, dipendekkan daripada ${l.parts.join('')} (${l.from}).`, facts: () => [['kept', l.keep.map(k => l.parts[k]).join(' + ')]] }])),
  mail: { text: "E-mel antara kawan, ditulis untuk Atlas: bentuk biasa yang santai.", facts: () => [[M.MAIL.word, M.MAIL.en], [M.MAIL.word2, M.MAIL.en2]] },
  parts: { text: "Pembentangan dalam lima bahagian: pengenalan, tiga faktor, kesimpulan yang menamakan perspektif itu.", facts: s => { const k = M.presU(M.U(s, 'pres')).findIndex(v => v > 0.5); return [['part', k < 0 ? '—' : M.PRES.parts[k].ja]]; } },
  clock: { text: "Enam minit tugasan itu.", facts: s => [['minute', M.clockU(M.U(s, 'clock')).toFixed(1)]] },
  prep: { text: "Persediaan: tiga minit, dengan Personalized Project Reference anda.", facts: () => [['minutes', `${M.PRES.prep}`]] },
  talk: { text: "Pembentangan: tiga minit, dirakam.", facts: () => [['minutes', `${M.PRES.talk}`], ['points', `${M.PRES.points}`]] },
};
