// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Japanese (examples, the article, the conversation, the audio scripts) is
// written for Atlas, set inside lang="ja" so translation leaves it alone, with furigana on harder kanji, and voiced
// through listen() (site/js/speech.js). Every number comes from model.js; the CED (effective Fall 2026) is quoted where quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { listen } from '/ms/js/speech.js';

const ja = t => `<span lang="ja">${t}</span>`;
const rb = (w, r) => `<ruby>${w}<rt>${r}</rt></ruby>`;
const say = (lines, label, kind = 'conversation') => listen(lines, { lang: M.LANG, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const passage = lines => `<ol class="passage" lang="ja">${lines.map(l => `<li>${l}</li>`).join('')}</ol>`;
const row = cells => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const kr = w => M.READ[w] ? rb(w, M.READ[w]) : w;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Konteks global", sub: "alam semula jadi, sejarah, dan bagaimana masyarakat bertemu",
    body: `
      <p class="lede">Unit 6 asks how global phenomena reach families and communities, what individuals can do about them, and how complex issues can be addressed.</p>
      <p>The figure pins Japan’s natural World Heritage sites in the order UNESCO inscribed them, from the far north to the subtropical south:</p>
      <table class="data">${M.SITES.map(s => row([`${s.year}`, ja(rb(s.ja, s.read)), s.name, s.what])).join('')}</table>
      <p>Unit 6 is the course’s last unit and draws on every interpretive objective, from details to inference; for speaking and writing it adds citing sources and the three cultural objectives: describing, comparing and reflecting on significance. Its contexts: global communication, the natural world, history, policy and planning, and transportation.</p>
      <p>Its free-response tasks are the Project Presentation and the Project Q&A, where a cultural comparison is part of the score.</p>`,
    cam: { target: [ST.map, 0, 1], az: 0, el: 66, dist: 90 }, lit: 's2', look: {}, scene: 'map',
    fig: "Warisan Dunia semula jadi di Jepun",
  },
  {
    kicker: '6.1 · cultural products, practices, perspectives', title: "もったいない", sub: "kekesalan terhadap pembaziran, dan apa yang mendorong orang melakukannya",
    body: `
      <p class="lede">Isu global sampai kepada sesebuah masyarakat melalui nilainya sendiri. Perbincangan Jepun tentang pembaziran berpusat pada satu perkataan.</p>
      <ul>${M.PPP.map(p => `<li><b>${p.name}</b> (${ja(p.ja)}): ${p.eg}.</li>`).join('')}</ul>
      <p><b>Hasilnya</b> (biru) ialah ${ja(rb('風呂敷', 'ふろしき'))}: sehelai kain segi empat sama membungkus hadiah, kotak bekal atau dua botol, dan dilipat untuk digunakan semula. <b>Amalannya</b> ialah membungkus dan membawa dengan kain, serta kaum kerabat moden: membawa beg sendiri, membawa botol air. Di bawah kedua-duanya (merah) ialah <b>perspektif</b> yang dinamakan oleh ${ja('もったいない')}: sayang untuk membazirkan sesuatu yang masih ada gunanya.</p>
      <p>Dalam pembentangan, perkataan itu patut diterangkan, bukan sekadar disebut: ${ja('「もったいない」という言葉には、物を大切にする気持ちが表れています。')} (Perkataan itu menunjukkan perasaan melayan sesuatu dengan penuh teliti.) Ayat itu mengaitkan amalan dengan perspektif, itulah yang dinilai oleh baris pemahaman budaya.</p>
`,
    cam: { target: [ST.ppp, 1, 0], az: -22, el: 30, dist: 34 }, lit: 'perspective', look: {}, scene: 'ppp',
    fig: "Guna semula yang bertapak pada もったいない",
  },
  {
    kicker: '6.2 · audio and chart', title: "Audio dan carta", sub: "apa yang orang lakukan untuk alam sekitar",
    body: `
      <p class="lede">Identify data points, patterns and trends, and connect them with what the audio adds.</p>
      <p>The chart, a hypothetical survey of ${M.SURVEY.n.toLocaleString('en-US')} adults (more than one answer allowed, so the bars add to more than 100%):</p>
      <table class="data"><tr><th>${ja(M.SURVEY.title)}</th><th></th><th>%</th></tr>${M.SURVEY.rows.map(([j, en, v]) => row([ja(j), en, `${v}%`])).join('')}</table>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>The report turns the bars into words: ${M.SURVEY.rows[0][2]}% is ${ja('八割を超えました')} (over eight in ten), ${M.SURVEY.rows[1][2]}% is ${ja('約八割')}, and ${M.SURVEY.rows[4][2]}% is ${ja('四人に一人ほど')} (about one in four). It also gives the cause the chart can’t: the bag row (red) grew after plastic shopping bags began to cost money in ${M.BAG}, a national policy since July 1 of that year.</p>
      <p>A trend question asks what changed and why: ${ja('〜てから、大きく増えました')} (has risen sharply since …).</p>`,
    cam: { target: [ST.chart - 1.6, 2, 0], az: -12, el: 18, dist: 32 }, lit: 'key', look: {}, scene: 'chart',
    fig: "Bar yang diterangkan oleh laporan",
  },
  {
    kicker: '6.3 · point of view', title: "Sebuah perbualan", sub: "dua kawan, dua sudut pandangan",
    body: `
      <p class="lede">Determine point of view, perspective, tone or attitude. A Conversation set asks what each speaker thinks and how they feel.</p>
      <p>Two high-school friends, written for Atlas. Ken’s lines are red in the figure, Mai’s blue:</p>
      ${say(M.TALK.map(t => [t.who ? 'B' : 'A', t.ja]), "Dengar perbualan itu")}
      ${passage(M.TALK.map(t => `${M.SPEAKERS[t.who].ja}：${t.ja}`))}
      <ul>${M.SPEAKERS.map(s => `<li><b>${s.en}</b>: ${s.view}.</li>`).join('')}</ul>
      <p>Attitude lives in small words: ${ja('えっ、本当？')} is surprise; ${ja('ちょっと心配だな')}, gentle worry (${ja('ちょっと')} softens it); ${ja('確かに')} (that’s true) concedes a point before ${ja('でも')} turns back to his own view. The plain forms and ${ja('〜んだ')}, ${ja('〜よ')}, ${ja('〜な')} tell you they are friends.</p>`,
    cam: { target: [ST.talk, 1, -1], az: 0, el: 52, dist: 24 }, lit: 'lines', look: {}, scene: 'talk',
    fig: "Dua pandangan, baris demi baris",
  },
  {
    kicker: '6.4 · organizing structures', title: "Cara sesebuah artikel dibina", sub: "masalah, punca, usaha, pandangan penulis",
    body: `
      <p class="lede">Identify organizing and rhetorical structures. Most articles on global issues follow one shape.</p>
      <p>An article written for Atlas. ${ja(M.ARTICLE.title)}</p>
      ${passage(M.ARTICLE.lines)}
      <table class="data">${M.ARTICLE.parts.map(p => row([p.name, (p.lines.length > 1 ? `sentences ${p.lines.map(l => l + 1).join(', ')}` : `sentence ${p.lines[0] + 1}`)])).join('')}</table>
      <p>The figure lights the parts in order. The signals are worth knowing: ${ja('〜と言われている')} (it is said that) reports a cause from others; ${ja('しかし')} turns from what has been done to what the writer thinks; ${ja('〜だろう')} (probably) marks the writer’s own judgment.</p>
      <p>The question that follows is often ‘How is the article organized?’ or ‘What is the purpose of the last sentence?’ Here: it presents a problem, explains its cause, describes efforts, then argues they are not enough without individual action.</p>`,
    cam: { target: [ST.article, 2.6, 0], az: -6, el: 8, dist: 22 }, lit: 'article', look: {}, scene: 'article',
    fig: "Bahagian artikel, mengikut susunan",
  },
  {
    kicker: '6.5 · citing sources', title: "Menurut…", sub: "〜によると、〜そうです",
    body: `
      <p class="lede">Reference and cite sources appropriately. In Japanese one pattern does it, and it frames the whole sentence.</p>
      <p>Put the source first with ${ja('によると')} (according to) and end the claim with ${ja('そうです')} (I hear, it is reported), after the plain form. In the figure the source (blue) and the claim change; the frame (red) stays:</p>
      <table class="data">${M.CITE.map(c => row([ja(`${c.src}によると、${c.claim.join('')}そうです。`), `Menurut ${c.en}, ${c.cen}.`])).join('')}</table>
      <ul>
        <li>This ${ja('そうです')} (hearsay) follows the plain form: ${ja('降るそうです')}. Don’t confuse it with ${ja('降りそうです')} (it looks like rain), which follows the stem.</li>
        <li>For a source you are presenting from: ${ja('資料2によると')}, ${ja('この調査では')}, ${ja('〜の記事に書いてあったように')}.</li>
      </ul>
      <p>On the Project Presentation, citing your sources is part of task execution; the CED’s project asks you to draw on the source packet. One ${ja('によると')} per factor is a good habit.</p>`,
    cam: { target: [ST.cite, 0.6, 0.4], az: 0, el: 42, dist: 40 }, lit: 'cite', look: {}, scene: 'cite',
    fig: "Satu sumber, satu dakwaan, satu bingkai",
  },
  {
    kicker: '6.6 · register', title: "Tiga jarak", sub: "biasa, sopan, hormat",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. In Japanese the register is in the verb.</p>
      <p>The figure asks one question (“Are you going?”) at three distances; the gap between the two people (red) is the register:</p>
      <table class="data">${M.LEVELS.map(l => row([l.name, ja(l.ja), l.to])).join('')}</table>
      <p>${ja('です・ます')} is the safe default for the exam: the Project Presentation, the Project Q&A and a reply to a teacher or a stranger all take it. Plain forms are for friends and family (and for writing in an article’s neutral style). Keigo appears when you speak to or about someone you must show respect to: a host family’s guest, a customer, an interviewer.</p>
      <p>The rubric’s language-control row on the Email Response names register outright: a reply that shifts between plain and polite loses a point there.</p>`,
    cam: { target: [ST.reg, 1.4, 0], az: 0, el: 22, dist: 32 }, lit: 'register', look: {}, scene: 'reg',
    fig: "Soalan yang sama pada tiga jarak",
  },
  {
    kicker: '6.7 · honorific and humble verbs', title: "Sonkeigo dan kenjōgo", sub: "kata kerja khas untuk mereka, dan untuk anda",
    body: `
      <p class="lede">Keigo ada dua bahagian. ${ja(rb('尊敬語', 'そんけいご'))} (hormat) untuk perbuatan orang yang anda hormati; ${ja(rb('謙譲語', 'けんじょうご'))} (merendah diri) untuk perbuatan anda sendiri terhadap mereka.</p>
      <table class="data"><tr><th></th><th>biasa</th><th>hormat</th><th>merendah diri</th></tr>${M.KEIGO.map(k => row([k.en, ja(k.v), ja(kr(k.son)), ja(kr(k.ken))])).join('')}</table>
      <p>Papan menyalakan satu kata kerja pada satu masa, bentuk hormat dalam merah dan bentuk merendah diri dalam biru. Kebanyakan kata kerja tanpa bentuk khas mengikut dua corak: hormat ${ja('お＋stem＋になる')} (${ja('お待ちになる')}, menunggu), merendah diri ${ja('お＋stem＋する')} (${ja('お持ちする')}, saya akan membawakannya untuk anda).</p>
      <ul>
        <li>${ja('先生は何を召し上がりますか。')} Apa yang akan sensei ambil? (perbuatan mereka: hormat)</li>
        <li>${ja('私はコーヒーをいただきます。')} Saya akan ambil kopi. (perbuatan saya: merendah diri)</li>
      </ul>
      <p>Peperiksaan tidak akan meminta anda menghasilkan banyak keigo, tetapi membacanya diuji: pengumuman, surat daripada organisasi dan teks promosi menggunakannya, dan ${ja('いらっしゃる')} atau ${ja('申す')} boleh menyembunyikan kata kerja yang biasa.</p>
`,
    cam: { target: [ST.keigo, 0, 0.4], az: 0, el: 56, dist: 28 }, lit: 'keigo', look: {}, scene: 'keigo',
    fig: "Enam kata kerja, tiga cara",
  },
  {
    kicker: '6.8 · raising and lowering', title: "Naik dan turun", sub: "perbuatan siapa?",
    body: `
      <p class="lede">Pilihan antara bentuk hormat dan merendah diri bergantung pada satu soalan: perbuatan siapa?</p>
      <p>Dalam rajah, mimbar guru naik untuk ayat hormat, kemudian mimbar anda tenggelam untuk ayat merendah diri. Dalam kedua-dua keadaan jarak antara anda bertambah, dan jarak itulah rasa hormat:</p>
      <table class="data">${M.UPDOWN.map(u => row([ja(u.ja), u.en, u.form])).join('')}</table>
      <ul>
        <li>Jangan sekali-kali menggunakan kata kerja hormat untuk diri sendiri: ${ja('私がいらっしゃいます')} ialah kesilapan klasik.</li>
        <li>Keluarga anda sendiri dikira sebagai “anda” apabila anda bercakap dengan orang luar (garis uchi/soto dalam Bab 1): ${ja('父が申しておりました')}, kata ayah saya.</li>
        <li>Dalam e-mel perniagaan atau pengumuman kedai, bentuk merendah diri ada di mana-mana: ${ja('お待ちしております')} (kami menantikan kunjungan anda), ${ja('ご案内いたします')} (kami akan membimbing anda).</li>
      </ul>
`,
    cam: { target: [ST.updown, 1.6, 0], az: 0, el: 16, dist: 18 }, lit: 'updown', look: {}, scene: 'updown',
    fig: "Tinggikan orang lain, atau rendahkan diri sendiri",
  },
  {
    kicker: '6.9 · comparison', title: "Membandingkan", sub: "より, のほうが, 一番",
    body: `
      <p class="lede">Perbandingan membawa kebanyakan perbincangan budaya dan global: mana yang lebih besar, lebih tua, lebih baik, lebih biasa.</p>
      <p>Rajah menaikkan tiga gunung tertinggi Jepun mengikut skala:</p>
      <table class="data">${M.PEAKS.map(p => row([ja(rb(p.ja, p.read)), p.en, `${p.m.toLocaleString('en-US')} m`])).join('')}</table>
      <ul>
        <li>Dua perkara: ${ja('富士山は北岳より高いです。')} Gunung Fuji lebih tinggi daripada Kitadake. (${ja('より')} = daripada, selepas perkara yang dijadikan perbandingan.)</li>
        <li>Bertanya: ${ja('北岳と奥穂高岳と、どちらのほうが高いですか。')} — ${ja('北岳のほうが、少し高いです。')} (sebanyak ${M.PEAKS[1].m - M.PEAKS[2].m} m)</li>
        <li>Tiga atau lebih: ${ja('日本の山の中で、富士山が一番高いです。')} Antara gunung di Jepun, Fuji yang tertinggi (merah).</li>
        <li>Sama: ${ja('〜と同じぐらい')} (kira-kira sama … dengan); tidak sama: ${ja('〜ほど…ない')} (${ja('奥穂高岳は富士山ほど高くない')}).</li>
      </ul>
      <p>Ini ialah alat perbandingan budaya (halaman seterusnya) dan soalan perbandingan dalam Q&A.</p>
`,
    cam: { target: [ST.compare, 2.8, 0], az: -8, el: 16, dist: 34 }, lit: 'peaks', look: {}, scene: 'compare',
    fig: "Lebih tinggi, dan tertinggi",
  },
  {
    kicker: '6.10 · cultural comparison', title: "Membandingkan masyarakat", sub: "sekolah di Jepun dan di AS",
    body: `
      <p class="lede">Compare cultural products, practices and perspectives among distinct communities. The figure ties four points of school life across two columns.</p>
      <table class="data"><tr><th></th><th>Japan</th><th>US</th></tr>${M.COMPARE.map(c => row([c.topic, ja(c.jp), c.us])).join('')}</table>
      <p>A good comparison does three things: names the point, says how it is similar or different, and explains why. ${ja('日本の学校では、生徒が自分で教室を掃除します。アメリカでは、たいてい学校の職員が掃除します。日本では、自分たちが使う場所は自分たちできれいにするという考え方があるからだと思います。')}</p>
      <p>The words that build it: ${ja('〜では')} (in …), ${ja('一方')} (on the other hand), ${ja('〜と違って')} (unlike …), ${ja('〜と同じように')} (like …), ${ja('どちらも')} (both). A similarity counts as much as a difference: ${ja('どちらの国でも、放課後の部活動が人気です')}.</p>`,
    cam: { target: [ST.columns, 2, 0], az: 0, el: 22, dist: 40 }, lit: 'compare', look: {}, scene: 'columns',
    fig: "Dua sekolah, dikaitkan perkara demi perkara",
  },
  {
    kicker: '6.11 · organizing an opinion', title: "Pendapat yang berbentuk", sub: "pendirian, sebab, contoh, kesimpulan",
    body: `
      <p class="lede">Apply an appropriate organizational structure. For an opinion, four parts in a fixed order do the job in speech and in writing.</p>
      <table class="data">${M.OPINION.map(o => row([ja(o.key), ja(o.ja), o.en])).join('')}</table>
      <p>The figure slides out each part in turn. ${ja('〜と思います')} states the position politely; ${ja('なぜなら〜からです')} gives the reason (or a simple ${ja('〜ので')}); ${ja('たとえば')} brings the example the rubrics ask for; ${ja('だから')} or ${ja('このように')} closes.</p>
      ${one(M.OPINION.map(o => o.ja).join(''), "Dengar: keseluruhan pendapat")}
      <p>On the Project Q&A, 40 seconds holds exactly this: one sentence each, and you have answered fully.</p>`,
    cam: { target: [ST.opinion, 1, 0], az: -10, el: 40, dist: 22 }, lit: 'opinion', look: {}, scene: 'opinion',
    fig: "Empat bahagian, mengikut susunan",
  },
  {
    kicker: '6.12 · reflecting on significance', title: "Apa maknanya", sub: "empat detik Jepun dan dunia",
    body: `
      <p class="lede">Reflect on the significance of cultural products, practices and perspectives. Not what happened, but what it meant to the people it happened to.</p>
      <table class="data">${M.EVENTS.map(e => row([`${e.year}`, ja(rb(e.ja, e.read)), e.en])).join('')}</table>
      <p>The figure raises the dates on a strip. A reflection takes one and says why it mattered: ${ja('一九六四年の東京オリンピックは、戦争の後の日本が世界に戻ったことを示す大会だったと言われています。新幹線もこの年に開業しました。')} (The 1964 Tokyo Olympics are said to have shown Japan’s return to the world after the war; the Shinkansen opened the same year.)</p>
      <p>Reflection language: ${ja('〜にとって大切な意味があった')} (had important meaning for …), ${ja('〜をきっかけに')} (with … as the turning point), ${ja('今でも〜')} (even now …). Hedge a judgment that isn’t yours: ${ja('〜と言われています')}.</p>`,
    cam: { target: [ST.history, 1.4, 0], az: 0, el: 28, dist: 40 }, lit: 'e2', look: {}, scene: 'history',
    fig: "Empat tarikh, dan apa maknanya",
  },
  {
    kicker: '6.13 · the Project Q&A', title: "Soalan perbandingan", sub: "empat soalan, satu daripadanya perbandingan",
    body: `
      <p class="lede">Dalam Project Q&A, baris pemahaman budaya meminta ‘perbandingan budaya atau renungan tentang hubungan antara perspektif budaya dengan hasil/amalan budaya dalam sekurang-kurangnya satu respons’. Rancang untuknya.</p>
      <p>Satu set latihan tentang pembentangan mengenai alam sekitar, setiap soalan didengar ${M.QA.plays} kali dengan ${M.QA.seconds} saat untuk menjawab (${M.QA.weight}% daripada peperiksaan, ${M.QA.points} markah):</p>
      ${say(M.QA.intro, "Dengar: pengenalan", 'prompt')}
      <ol>${M.QA.qs.map((q, i) => `<li>${listen(q, { lang: M.LANG, label: `Soalan ${i + 1}`, kind: 'prompt', plays: M.QA.plays })} <i>${M.QA.en[i]}</i></li>`).join('')}</ol>
      <p>Soalan 3 meminta perbandingan secara terus; soalan 4 menjemput renungan. Satu perbandingan 40 saat: ${ja('私の町でもごみを分別しますが、日本ほど細かくありません。日本では「もったいない」という考え方があるので、リサイクルを大切にしていると思います。')}</p>
      <ul>
        <li>Namakan kedua-dua masyarakat, berikan satu persamaan atau perbezaan, dan terangkannya dengan satu perspektif.</li>
        <li>Kekalkan ${ja('です・ます')}; rakan bicara menggunakannya.</li>
        <li>Jika anda kehilangan benang cerita, mulakan semula dengan struktur: ${ja('私の意見は〜です。なぜなら〜')}.</li>
      </ul>
`,
    cam: { target: [ST.qa, 1.5, 0.8], az: -8, el: 22, dist: 30 }, lit: 'questions', look: {}, scene: 'qa',
    fig: "Soalan merentasi jurang",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Jepun, dari Shiretoko di utara hingga Iriomote di selatan.", facts: () => [["tapak Warisan Dunia semula jadi", `${M.SITES.length}`]] },
  ...Object.fromEntries(M.SITES.map((s, i) => [`s${i}`, { text: `${s.name} (${s.ja}): ${s.what}.`, facts: () => [['inscribed', `${s.year}`]] }])),
  ...Object.fromEntries(M.PPP.map(p => [p.key, { text: `${p.name.toLowerCase()} (${p.ja}).`, facts: () => [['here', p.eg]] }])),
  chart: { text: `Tinjauan terhadap ${M.SURVEY.n.toLocaleString('en-US')} orang dewasa (hipotetikal): apa yang mereka lakukan untuk alam sekitar. Lebih daripada satu jawapan dibenarkan.`, facts: () => M.SURVEY.rows.map(([, en, v]) => [en, `${v}%`]) },
  key: { text: `Baris yang diterangkan oleh laporan: beg sendiri, meningkat sejak beg beli-belah dikenakan bayaran pada ${M.BAG}.`, facts: () => [[M.SURVEY.rows[M.CHART_KEY][1], `${M.SURVEY.rows[M.CHART_KEY][2]}%`]] },
  radio: { text: "Sumber audio: seorang wartawan dan seorang pembeli, ditulis untuk Atlas.", facts: () => [['lines', `${M.REPORT.length}`]] },
  pair: { text: "Ken dan Mai, dua kawan: dekat antara satu sama lain, jadi pertuturan biasa.", facts: () => M.SPEAKERS.map(s => [s.en, s.view]) },
  lines: { text: "Perbualan itu, baris demi baris: baris Ken dalam merah, baris Mai dalam biru.", facts: s => { const k = M.turn(s, 'talk', M.TALK.length).k; return [[`line ${k + 1}`, M.TALK[k].ja]]; } },
  article: { text: "Sebuah artikel yang ditulis untuk Atlas: satu masalah, puncanya, usaha setakat ini, dan pandangan penulis.", facts: s => { const u = M.articleU(M.U(s, 'article')); return [['lit', M.ARTICLE.parts.filter((_, i) => u[i] > 0.5).map(p => p.name).join(', ') || "belum ada"]]; } },
  cite: { text: "Memetik: sumber dengan によると, dakwaan dalam bentuk biasa, kemudian そうです.", facts: s => { const c = M.CITE[M.citeU(M.U(s, 'cite')).k]; return [['source', c.src], ['claim', c.claim.join('')]]; } },
  register: { text: "Laras bahasa sebagai jarak: semakin jauh, semakin rasmi kata kerjanya.", facts: s => { const l = M.LEVELS[M.regU(M.U(s, 'reg')).k]; return [[l.name, l.ja], ['to', l.to]]; } },
  keigo: { text: "Kata kerja hormat menaikkan perbuatan orang lain; kata kerja merendah diri merendahkan perbuatan anda sendiri.", facts: s => { const k = M.KEIGO[M.turn(s, 'keigo', M.KEIGO.length).k]; return [[k.v, `${k.son} · ${k.ken}`]]; } },
  updown: { text: "Perbuatan siapa? Perbuatan mereka: hormat, menaikkan mereka. Perbuatan anda: merendah diri, merendahkan anda.", facts: s => { const d = M.UPDOWN[M.updownU(M.U(s, 'updown')).k]; return [['now', d.form]]; } },
  peaks: { text: "Tiga gunung tertinggi Jepun, dilukis mengikut skala.", facts: () => M.PEAKS.map(p => [p.en, `${p.m.toLocaleString('en-US')} m`]) },
  compare: { text: "Sekolah di Jepun (kiri) dan AS (kanan), dikaitkan perkara demi perkara.", facts: () => M.COMPARE.map(c => [c.topic, c.same ? 'similar' : 'different']) },
  opinion: { text: "Pendapat dalam empat bahagian: pendirian, sebab, contoh, kesimpulan.", facts: s => { const o = M.OPINION[M.opinionU(M.U(s, 'opinion')).k]; return [[o.key, o.en]]; } },
  years: { text: "Jepun dan dunia, 1840 hingga 2030.", facts: () => M.EVENTS.map(e => [`${e.year}`, e.ja]) },
  ...Object.fromEntries(M.EVENTS.map((e, i) => [`e${i}`, { text: `${e.year}: ${e.en}.`, facts: () => [["dalam bahasa Jepun", e.ja]] }])),
  people: { text: "Penemu bual (rakaman) dan anda. Setiap soalan didengar dua kali; anda menjawab dalam 40 saat.", facts: () => [['questions', `${M.QA.qs.length}`], ['points', `${M.QA.points}`]] },
  questions: { text: "Empat soalan, tidak pernah dilihat lebih awal. Soalan 3 meminta perbandingan.", facts: s => { const k = M.qaU(M.U(s, 'qa')).k; return [[`question ${k + 1}`, M.QA.en[k]]]; } },
};
