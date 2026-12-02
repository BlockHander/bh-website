// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and what
// is shown. Explanations are in English; the Chinese (examples, the ad, the column, the scripts) is written for Atlas,
// set inside lang="zh-Hans" (and its traditional form, from ../hant.js, in lang="zh-Hant") so translation leaves it
// alone, and voiced through listen() (site/js/speech.js) in zh-CN. Every number comes from model.js; the CED's wording
// (effective Fall 2026) is quoted where it is quoted.
import * as M from './model.js';
import { ST } from './world.js';
import { pinyin, zh, passage } from '../hant.js';
import { listen } from '/ms/js/speech.js';

const say = (lines, label, kind = 'conversation', lang = M.LANG) => listen(lines, { lang, label, kind });
const one = (t, label = "Dengar") => say([['A', t]], label, 'prompt');
const row = (...cells) => `<tr>${cells.map(c => `<td>${c}</td>`).join('')}</tr>`;
const T = t => `<span lang="zh-Hant">${t}</span>`;
const H = t => `<span lang="zh-Hans">${t}</span>`;   // simplified alone, where the page sets the traditional beside it itself

export const PAGES = [
  {
    kicker: "Bab 2", title: "Bahasa dan budaya", sub: "satu bahasa, dua tulisan, dan budaya di dalam perkataan",
    body: `
      <p class="lede">Unit 2 asks how a language and the culture that speaks it shape each other, and how both change.</p>
      <p>The CED’s essential questions:</p>
      <ul>${M.ESSENTIAL.map(([z, en]) => `<li>${zh(z)} ${en}</li>`).join('')}</ul>
      <p>The figure starts with the most visible change of all. Mainland China simplified hundreds of characters in the 1950s and 1960s, and Malaysia’s Chinese schools and Singapore (too small for this map’s tiles) write the simplified forms (red): ${H('汉字')}. Taiwan and Hong Kong (blue), and Macau, kept the traditional ones: ${T('漢字')}. It is one language either way, read aloud the same: hànzì, Chinese characters.</p>
      <p>The unit’s reading and listening practice four task types: Audio Report, Conversation, Article and Promotional Material, with two learning objectives, the <b>audience</b> a text is for and its <b>point of view, tone or attitude</b>. Its writing builds toward the Email Response and the Story Narration: register, idioms, organization and the written conventions of Chinese, its characters and punctuation.</p>
      <p>Characters come first, because they are the convention every written answer is read in.</p>`,
    cam: { target: [ST.map, 0, 0], az: 0, el: 64, dist: 72 }, lit: 'p0', look: {}, scene: 'map',
    fig: "Di mana setiap tulisan digunakan",
  },
  {
    kicker: '2.1 · how characters are built', title: "Dua makna membentuk makna ketiga", sub: "ideograf majmuk",
    body: `
      <p class="lede">Use standard conventions of written language. In Chinese the first convention is the character itself, and characters are built from parts.</p>
      <p>A few characters put two meanings side by side to make a third. In the figure, two part tiles (red) slide together and the whole character (blue) rises:</p>
      <table class="data">${M.IDEO.map(c => row(zh(c.parts.join(' + ')), c.glosses.join(' + '), `= ${zh(c.ch)}`, pinyin(c.py), c.en)).join('')}</table>
      <p>A woman with a child is good; the sun and the moon together are bright; a person leaning on a tree is resting. These are the explanations the characters have been taught with for centuries, and they make good memory hooks, though they are not how most characters work (the next page).</p>
      <p>Parts change shape to fit: 人 (person) becomes ${zh('亻')} on the left of a character, 水 (water) becomes ${zh('氵')}, 心 (heart) becomes ${zh('忄')}. Knowing these left-hand forms lets you see the parts in a character you have never met.</p>`,
    cam: { target: [ST.build, 0.6, 0.6], az: 0, el: 48, dist: 18 }, lit: 'whole', look: {}, scene: 'build',
    fig: "Dua bahagian, satu aksara",
  },
  {
    kicker: '2.2 · meaning and sound', title: "Bahagian makna dan bahagian bunyi", sub: "majmuk semantik-fonetik",
    body: `
      <p class="lede">Kebanyakan aksara (lebih 80%, mengikut anggaran lazim) menggabungkan satu bahagian yang membayangkan makna, iaitu radikal, dengan satu bahagian yang membayangkan bunyi.</p>
      <ul>${M.PHONO.map(c => `<li>${zh(c.ch)} ${pinyin(c.py)} (${c.en}) = ${H(c.rad)} (${c.radEn}) + ${H(c.snd)} (${pinyin(c.sndPy)}).</li>`).join('')}</ul>
      <p>Dalam ${zh('妈')} bahagian bunyi masih berbunyi hampir sama (mǎ, mā). Dalam ${zh('河')} ia telah beralih (kě, hé): petunjuk itu sudah lama, dan bunyi telah berubah dalam berabad-abad sejak itu.</p>
      <p>Rajah ini menjajarkan empat aksara yang berkongsi satu bahagian bunyi, ${zh('青')} ${pinyin(M.QING.py)} (biru), dan menyerlahkan setiap radikal (merah) satu demi satu:</p>
      <table class="data">${M.QING.rows.map(r => row(`${H(r.rad)} + ${H('青')}`, r.radEn, `= ${zh(r.ch)}`, pinyin(r.py), r.en)).join('')}</table>
      <p>Kesemua empat dibaca qing, dalam nada yang berbeza, dan radikal memberitahu anda bidangnya: air untuk jernih, matahari untuk cerah, ucapan untuk menjemput, hati untuk perasaan. Kamus disusun mengikut radikal (Kamus Kangxi 1716 menggunakan ${M.COMMON.radicals}). Senarai aksara yang lazim digunakan pada 1988 menamakan ${M.COMMON.common.toLocaleString('en-US')} aksara lazim dan ${M.COMMON.less.toLocaleString('en-US')} yang kurang lazim.</p>
      <p>Dalam peperiksaan anda menaip, jadi anda memilih aksara dan bukan melukisnya, tetapi bahagian-bahagian itulah cara anda membezakan ${zh('请')} daripada ${zh('情')} dalam senarai tempat anda memilih.</p>`,
    cam: { target: [ST.sound + 0.6, 0.6, 0], az: 0, el: 56, dist: 34 }, lit: 'q2', look: {}, scene: 'sound',
    fig: "Satu bahagian bunyi, empat radikal",
  },
  {
    kicker: '2.3 · simplified and traditional', title: "Ringkas dan tradisional", sub: "ubah satu bahagian sekali, dan setiap aksara yang mengandunginya turut berubah",
    body: `
      <p class="lede">Peringkasan tidak melukis semula aksara satu demi satu. Sebahagian besarnya meringkaskan satu komponen, dan setiap aksara yang dibina dengan komponen itu turut berubah.</p>
      <p>Dalam rajah, setiap komponen tradisional (biru) berada di sebelah bentuk ringkas yang diperoleh daripadanya (merah):</p>
      <table class="data">${M.SIMP.map(r => row(`${T(r.trad)} → ${H(r.simp)}`, r.en, r.eg.map(e => `${T(e[0])} → ${H(e[1])} ${pinyin(e[2])}, ${e[3]}`).join('<br>'))).join('')}</table>
      <p>Jadi apabila anda tahu ${T('言')} → ${H('讠')}, anda boleh membaca ${T('說話')} sebagai ${H('说话')} dan ${T('請')} sebagai ${H('请')}. Banyak aksara lazim tidak berubah langsung: ${zh('人')}, ${zh('大')}, ${zh('中')}, ${zh('好')}, ${zh('家')}.</p>
      <p>Apa yang diminta oleh peperiksaan:</p>
      <ul>
        <li>Setiap skrip bacaan dan audio diberikan dalam kedua-dua bentuk; baca yang anda pelajari.</li>
        <li>Tulis dalam salah satu, tetapi kekal dalam satu: jawapan yang mencampurkan ${H('说')} dan ${T('話')} kelihatan seperti kawalan konvensyen tulisan yang cuai.</li>
        <li>Dalam buku ini, buka bentuk tradisional di bawah mana-mana bacaan untuk membandingkan.</li>
      </ul>`,
    cam: { target: [ST.simp + 1.4, 0.6, 0], az: 0, el: 56, dist: 28 }, lit: 's0', look: {}, scene: 'simp',
    fig: "Satu komponen, sebelum dan selepas",
  },
  {
    kicker: '2.4 · intended audience', title: "Untuk siapa?", sub: "bahan promosi dan khalayaknya",
    body: `
      <p class="lede">Determine the intended audience. Promotional Material (an ad, a flyer, a web page that invites or sells) usually says who it wants, if you read the small lines.</p>
      <p>This ad was written for Atlas (the camp is hypothetical):</p>
      ${passage(M.AD.lines)}
      <p>The audience lines are lit red: line 2, ${zh('你是在海外长大的华裔青少年吗？')} (Are you a teenager of Chinese descent who grew up abroad?), and line 4: students aged ${M.AD.ages[0]} to ${M.AD.ages[1]} who speak a little Chinese. ${zh('寻根', 'xun2gen1')}, ‘seeking roots’, in the title says the same thing in two characters.</p>
      <p>Audience questions on the exam read like this: ‘For whom is the advertisement intended?’ The wrong choices are people the ad mentions without addressing (the parents whose hometown it is) or people near the audience (any student of Chinese; adult travellers). Read the details as a reader would act on them: ${M.AD.fee.toLocaleString('en-US')} yuan, airfare not included, sign up by May 1.</p>
      <p>A cultural reference to explain, as the CED asks: ${zh('粽子', 'zong4zi5')} are sticky-rice parcels wrapped in leaves, made for the Dragon Boat Festival, ${zh('端午节')}. ${zh('欲报从速')} is a set phrase of ads: if you want to sign up, hurry.</p>`,
    cam: { target: [ST.read - 5, 2.6, 0], az: -6, el: 8, dist: 20 }, lit: 'ad', look: {}, scene: 'read',
    fig: "Baris yang menyebut pembaca",
  },
  {
    kicker: '2.5 · point of view and tone', title: "Apa yang difikirkan oleh penulis?", sub: "sebuah artikel: satu pandangan dinyatakan, satu lagi dijawab",
    body: `
      <p class="lede">Determine the point of view, perspective, tone or attitude. Opinion pieces often state someone else’s view first, then turn.</p>
      <p>This column was written for Atlas:</p>
      ${passage(M.COLUMN.lines, M.COLUMN.title)}
      <p>Sentence ${M.COLUMN.other[0] + 1} (blue) is the parents’ worry: that online language makes children’s essays careless. Sentence ${M.COLUMN.own[0] + 1}, ${zh('我却不这么看')} (but I don’t see it that way), is the turn, and everything after it (red) is the writer’s own view: language is alive, and online words can make Chinese livelier, as long as students know which words suit which occasion.</p>
      <p>Words that signal the turn: ${zh('却', 'que4')}, ${zh('但是', 'dan4shi4')}, ${zh('不过', 'bu2guo4')}, ${zh('其实', 'qi2shi2')} (actually). Words that set the tone: ${zh('担心')} (worried), ${zh('支持')} (support), ${zh('反对')} (oppose), ${zh('怀疑')} (doubtful), ${zh('乐观')} (optimistic).</p>
      <p>On the exam the question is in English (‘What is the writer’s attitude toward online language?’) and the choices are words like supportive, critical, worried, indifferent. The key is the writer’s view, not a view the writer reports.</p>`,
    cam: { target: [ST.read + 5, 2.6, 0], az: 6, el: 8, dist: 20 }, lit: 'column', look: {}, scene: 'read',
    fig: "Peralihan, dan pandangan selepasnya",
  },
  {
    kicker: '2.6 · conversation', title: "Sebuah perbualan", sub: "mendengar sikap: puisi kuplet dan 福 yang terbalik",
    body: `
      <p class="lede">Perbualan ialah jenis tugasan mendengar: dua orang bercakap, dan soalan bertanya tentang apa, apa yang dikatakan oleh setiap seorang, dan bagaimana perasaan mereka.</p>
      <p>Dengar dua pelajar seminggu sebelum Pesta Musim Bunga (ditulis untuk Atlas):</p>
      ${say(M.TALK, "Dengar perbualan itu")}
      <p>Rajah ini menunjukkan apa yang mereka bualkan. ${zh('春联', 'chun1lian2')} ialah puisi kuplet: dua baris sepadan yang mengandungi harapan baik ditulis pada kertas merah dan ditampal di kedua-dua belah pintu, dengan sepanduk, ${zh('横批', 'heng2pi1')}, di atasnya. Kemudian aksara tunggal ${zh('福', 'fu2')} (tuah baik), ditampal terbalik, untuk satu permainan kata yang diterangkan oleh si gadis: ${zh('倒', 'dao4')} (terbalik) berbunyi seperti ${zh('到', 'dao4')} (tiba), jadi ‘福 terbalik’ berbunyi seperti ‘tuah baik telah tiba’.</p>
      <p>Sikap terdapat dalam perkataan kecil: Mark merendah diri tentang kaligrafinya (${zh('写得不好看')}), lega dan bersemangat (${zh('太好了！')}), dan gembira belajar (${zh('原来是这样！')}: oh, sebab itulah!). Nasihat CED untuk perbualan: sebelum mendengar, ketahui apa yang ditanya oleh setiap soalan, supaya anda menangkap butiran itu semasa ia berlalu.</p>`,
    cam: { target: [ST.door, 3.2, 0], az: -10, el: 10, dist: 22 }, lit: 'fu', look: {}, scene: 'door',
    fig: "Puisi kuplet, dan 福 yang diterbalikkan",
  },
  {
    kicker: '2.7 · audio report', title: "Sebuah laporan audio", sub: "menaip pinyin, dan terlupa cara menulis",
    body: `
      <p class="lede">Audio Report is the other listening task type of this unit: a news-style report, often with a voice or two besides the reporter.</p>
      <p>Listen (written for Atlas; the survey is hypothetical):</p>
      ${say(M.REPORT, "Dengar laporan itu", 'report')}
      <p>The figure shows how most people now write Chinese: they type the pinyin (blue), without tones, and pick the character from a list of everything with that sound. Typing ${M.INPUT.py} offers ${M.INPUT.cands.map(c => zh(c)).join(' ')}; to write ${zh(M.INPUT.word)} you pick ${zh(M.INPUT.cands[M.INPUT.want])} (red).</p>
      <p>The report’s topic is a side effect: ${zh('提笔忘字', "ti2 bi3 wang4 zi4")}, picking up a pen and forgetting a character. The question ‘What does 提笔忘字 most likely mean?’ is answered from the report’s own explanation (working out words from context), which follows it at once: ${zh('拿起笔来，却想不起一个常用字怎么写')}.</p>
      <p>Points of view: the student admits it happens to him; the teacher is not too worried (${zh('不必太担心')}). For the exam, the same skill: you type your Story Narration and Email Response this way, so read the candidate list with care, and reread for the right character with the right sound.</p>`,
    cam: { target: [ST.input, 0.6, 0], az: 0, el: 50, dist: 18 }, lit: 'cands', look: {}, scene: 'input',
    fig: "qing ditaip, 请 dipilih",
  },
  {
    kicker: '2.8 · register', title: "Anda dan anda", sub: "你, 您, dan gelaran yang digunakan orang",
    body: `
      <p class="lede">Adopt an appropriate register for the intended audience and situation. Chinese marks respect in the pronoun and, even more, in how you name someone.</p>
      <p>The figure sets a distance for each person you speak to: close for an equal, wide (red) for someone older or in authority:</p>
      <table class="data">${M.REG.map(r => row(r.to, zh(r.zh), r.formal ? "您: hormat" : "你: biasa")).join('')}</table>
      <ul>
        <li>${zh('您', 'nin2')} is the respectful you: for teachers, a friend’s parents, older people, customers. ${zh('你', 'ni3')} is for friends, classmates and anyone younger.</li>
        <li>Address people by title, not by given name. A teacher is surname + ${zh('老师')}; a man you don’t know well, surname + ${zh('先生')}.</li>
        <li>Children call their parents’ friends ${zh('叔叔')} and ${zh('阿姨')}, as if family (Chapter 1).</li>
      </ul>
      <table class="data">${M.TITLES.map(([z, py, en]) => row(zh(z), pinyin(py), en)).join('')}</table>
      <p>On the Email Response, the writer sets the register: a reply to a principal takes ${zh('您')} and a formal closing; a reply to a friend takes ${zh('你')}. The rubric’s language-control row checks that you keep it the whole way through. ${one('王老师，您好！谢谢您的帮助。', "Dengar: kepada seorang guru")}</p>`,
    cam: { target: [ST.register, 1.6, 0], az: 0, el: 20, dist: 22 }, lit: 'register', look: {}, scene: 'register',
    fig: "Jarak dalam sebuah salam",
  },
  {
    kicker: '2.9 · idioms', title: "Idiom empat aksara", sub: "成语: satu kisah dalam empat aksara",
    body: `
      <p class="lede">Use idiomatic and culturally relevant expressions. Chinese has thousands of ${zh('成语', 'cheng2yu3')}, set phrases, mostly of four characters, many from classical stories.</p>
      <p>The figure glosses each character in turn (red), then gives the meaning of the whole (blue). The whole is rarely the sum:</p>
      <table class="data">${M.IDIOMS.map(i => row(zh(i.zh), pinyin(i.py), i.gl.join(' · '), i.en)).join('')}</table>
      <ul>${M.IDIOMS.filter(i => i.src).map(i => `<li>${zh(i.zh)}: daripada ${i.src}.</li>`).join('')}</ul>
      <p>The rubrics for the Story Narration and the Email Response list ‘culturally relevant expressions’ under language control: one well-placed idiom shows range. Use one you are sure of, in the right place: ${zh('我们去中国的时候要入乡随俗。')} (When we go to China we should follow local customs.) ${zh('骑自行车上学，又能锻炼身体，又能保护环境，真是一举两得。')} (Cycling to school is exercise and good for the environment: two gains in one.)</p>`,
    cam: { target: [ST.idiom, 0.4, 0.8], az: 0, el: 48, dist: 20 }, lit: 'idiom', look: {}, scene: 'idiom',
    fig: "Aksara demi aksara, kemudian keseluruhannya",
  },
  {
    kicker: '2.10 · punctuation', title: "Tanda baca bahasa Cina", sub: "tanda lebar penuh, dan dua yang tiada dalam halaman bahasa Inggeris",
    body: `
      <p class="lede">Punctuation counts among the written conventions. Chinese marks each take a full character’s space, and two have no English equal.</p>
      <p>${zh(M.PUNCT.tokens.join(''))} I like <i>Journey to the West</i>, <i>Dream of the Red Chamber</i> and <i>Water Margin</i> best. The figure raises its marks (red) one kind at a time:</p>
      <table class="data">${M.LIST.map(([m, z, en]) => row(zh(m), zh(z), en)).join('')}</table>
      <ul>
        <li>The <b>enumeration comma</b> ${zh('、')} separates items in a list; the ordinary comma ${zh('，')} separates clauses.</li>
        <li><b>Title marks</b> ${zh('《》')} go round the name of a book, film, song or newspaper, where English uses italics.</li>
        <li>The full stop is a small circle, ${zh('。')}, not a dot.</li>
      </ul>
      <p>When you type, the Chinese input method gives you these marks; switching to English mid-sentence gives you a narrow comma and a dot. Graders read a response with no punctuation, or with English marks throughout, as weaker control of written conventions.</p>`,
    cam: { target: [ST.punct, 0.4, 0.8], az: 0, el: 48, dist: 46 }, lit: 'punct', look: {}, scene: 'punct',
    fig: "Tanda baca, satu jenis pada satu masa",
  },
  {
    kicker: '2.11 · the email', title: "Bahagian-bahagian e-mel", sub: "salam, pembukaan, isi, penutup, tandatangan",
    body: `
      <p class="lede">The Email Response asks you to reply to an email from a friend or a member of the community. The parts of a Chinese email are fixed, and the rubric’s organization row looks for them: a top score includes ‘a greeting and closing’.</p>
      <p>The figure deals them out in order (red is the part being set):</p>
      <table class="data">${M.EMAIL.map(e => row(e.part, zh(e.zh), e.en)).join('')}</table>
      <p>Two registers, the same frame:</p>
      <ul>
        <li>To a teacher: ${zh('王老师：')} / ${zh('您好！')} … ${zh('此致')} on one line, ${zh('敬礼')} on the next, then ${zh("学生 马克")}. 此致敬礼 is the formal ‘respectfully yours’.</li>
        <li>To a friend: ${zh('小美：')} / ${zh('你好！')} … ${zh('祝好！')} or ${zh('祝你快乐！')}, then your name.</li>
      </ul>
      <p>Organization inside the body counts too: open by responding to the email (${zh('谢谢你的邮件')}, ${zh('收到你的邮件很高兴')}), answer each question in its own paragraph, and link them (${zh('另外')}, besides; ${zh('首先')}, first). Chapter 4 practises the whole task.</p>`,
    cam: { target: [ST.email, 0.6, 0], az: -10, el: 56, dist: 24 }, lit: 'email', look: {}, scene: 'email',
    fig: "Sebuah e-mel, bahagian demi bahagian",
  },
  {
    kicker: "Peperiksaan · bahagian penulisan", title: "Dua tugasan penulisan", sub: "Penceritaan Kisah dan Jawapan E-mel, 30 minit",
    body: `
      <p class="lede">Bahagian B jawapan bebas memberi anda ${M.WRITING.minutes} minit untuk dua tugasan menaip, masing-masing bernilai ${M.WRITING.story.weight}% daripada peperiksaan dan dimarkahkan daripada ${M.WRITING.story.points} mata.</p>
      <table class="data"><tr><th>tugasan</th><th>apa yang anda lakukan</th><th>baris rubrik</th></tr>
        ${row("Penceritaan Kisah", "ceritakan kisah yang ditunjukkan oleh empat gambar, mengikut turutannya, sebagai tugasan kelas", M.WRITING.story.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}
        ${row("Balasan E-mel", "balas sebuah e-mel, menjawab kedua-dua permintaannya", M.WRITING.email.rows.map(([n, p]) => `${n} ${p}`).join(' · '))}</table>
      <p>Apa yang ditambah oleh kemahiran unit ini pada setiap baris:</p>
      <ul>
        <li><b>Kawalan bahasa</b> (3 mata): pelbagai kosa kata dan struktur, ‘ungkapan yang releven dari segi budaya’ (idiom, frasa tetap), aksara yang betul, tanda baca bahasa Cina, dan untuk e-mel, daftar bahasa yang sesuai dengan penulisnya.</li>
        <li><b>Penyusunan</b> (2 mata): permulaan, pertengahan dan pengakhiran cerita, disambungkan (${zh('先')}, ${zh('然后')}, ${zh('后来')}, ${zh('最后')}); salam dan penutup e-mel, jawapannya mengikut turutan.</li>
        <li><b>Perkembangan</b> (3 mata): setiap gambar digunakan, dengan butiran atau dialog; kedua-dua permintaan dijawab, dengan butiran atau contoh.</li>
      </ul>
      <p>Bahagikan masa lebih kurang sama rata, dan sediakan dua minit untuk membaca semula bagi mencari aksara salah yang dipilih daripada senarai input.</p>`,
    cam: { target: [ST.write, 0.6, 0.4], az: -8, el: 46, dist: 34 }, lit: 'reply', look: {}, scene: 'write',
    fig: "Empat gambar dan sebuah e-mel",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  land: { text: "Asia Timur dan Asia Tenggara. Bahasa yang sama ditulis dalam aksara ringkas di tanah besar China, Singapura dan Malaysia, dan dalam aksara tradisional di Taiwan, Hong Kong dan Macau.", facts: () => [['simplified', "tanah besar China, Singapura, Malaysia"], ['traditional', "Taiwan, Hong Kong, Macau"]] },
  ...Object.fromEntries(M.SCRIPTS.map((p, i) => [`p${i}`, { text: `${p.name} (${p.zh}) menulis aksara ${p.script}.`, facts: () => [['characters', p.script === 'simplified' ? '汉字' : '漢字']] }])),
  parts: { text: "Dua bahagian itu: masing-masing satu aksara, atau satu bentuk aksara, dengan maknanya sendiri.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.parts.join(' + '), c.glosses.join(' + ')]]; } },
  whole: { text: "Aksara yang dibentuk oleh dua makna itu bersama-sama.", facts: s => { const c = M.IDEO[M.turn(s, 'build', M.IDEO.length).k]; return [[c.ch, `${pinyin(c.py)}: ${c.en}`]]; } },
  ...Object.fromEntries(M.QING.rows.map((r, i) => [`q${i}`, { text: `${r.ch} = ${r.rad} (${r.radEn}) + 青: radikal memberikan bidang, 青 memberikan bunyi.`, facts: () => [['reading', pinyin(r.py)], ['meaning', r.en]] }])),
  ...Object.fromEntries(M.SIMP.map((r, i) => [`s${i}`, { text: `Komponen ${r.trad} (${r.en}) diringkaskan menjadi ${r.simp}, dan setiap aksara yang dibina daripadanya turut berubah.`, facts: () => r.eg.map(e => [`${e[0]} → ${e[1]}`, e[3]]) }])),
  ad: { text: "Sebuah iklan yang ditulis untuk Atlas: bahan promosi. Khalayaknya disebut pada baris 2 dan 4.", facts: () => [['ages', `${M.AD.ages[0]}–${M.AD.ages[1]}`], ['fee', `${M.AD.fee.toLocaleString('en-US')} yuan`]] },
  column: { text: "Sebuah ruangan pendapat yang ditulis untuk Atlas: pandangan lain dahulu (biru), kemudian peralihan dan pandangan penulis sendiri (merah).", facts: () => [["pusingan", M.COLUMN.lines[M.COLUMN.own[0]]]] },
  door: { text: "Sebuah pintu depan pada Pesta Musim Bunga.", facts: () => [["baris dalam perbualan", `${M.TALK.length}`]] },
  couplets: { text: "Puisi kuplet Pesta Musim Bunga (春联): dua baris sepadan yang mengandungi harapan pada kertas merah di kedua-dua belah pintu, dan sepanduk (横批) di atasnya.", facts: () => [['pieces', '3']] },
  fu: { text: "福 (tuah baik), ditampal terbalik: 倒 (terbalik) dan 到 (tiba) kedua-duanya dào, jadi 福倒了 berbunyi seperti 福到了.", facts: s => [['now', M.doorU(M.U(s, 'door')).fu > 0.5 ? "terbalik" : 'upright']] },
  typed: { text: "Pinyin ditaip tanpa nada: kaedah input menawarkan setiap aksara dengan bunyi itu.", facts: () => [['typed', M.INPUT.py]] },
  cands: { text: "Calon untuk qing. Penulis memilih mengikut makna.", facts: () => [['wanted', `${M.INPUT.cands[M.INPUT.want]} in ${M.INPUT.word}`]] },
  register: { text: "Daftar bahasa sebagai jarak: dekat untuk 你, jauh untuk 您.", facts: s => { const r = M.REG[M.turn(s, 'register', M.REG.length).k]; return [['to', r.to], ['greeting', r.zh]]; } },
  idiom: { text: "Sebuah idiom empat aksara, ditafsirkan aksara demi aksara; makna keseluruhan jarang sekali hasil tambah.", facts: s => { const i = M.IDIOMS[M.turn(s, 'idiom', M.IDIOMS.length).k]; return [[i.zh, i.en]]; } },
  punct: { text: "Sebuah ayat dengan tanda lebar penuhnya.", facts: s => { const m = M.PUNCT.marks[M.PUNCT.order[M.turn(s, 'punct', M.PUNCT.order.length).k]]; return [[m[0], m[2]]]; } },
  email: { text: "Bahagian-bahagian e-mel bahasa Cina, mengikut turutan.", facts: s => { const g = M.emailU(M.U(s, 'email')); let k = -1; g.forEach((v, i) => { if (v > 0.5) k = i; }); return [['part', k < 0 ? "belum ada" : `${M.EMAIL[k].part}: ${M.EMAIL[k].zh}`]]; } },
  story: { text: "Penceritaan Kisah: empat gambar, diceritakan sebagai satu kisah mengikut turutannya.", facts: () => [['points', `${M.WRITING.story.points}`], ['weight', `${M.WRITING.story.weight}%`]] },
  reply: { text: "Jawapan E-mel: balasan yang menjawab kedua-dua permintaan, dalam daftar bahasa yang sesuai dengan penulisnya.", facts: () => [['points', `${M.WRITING.email.points}`], ['weight', `${M.WRITING.email.weight}%`]] },
};
