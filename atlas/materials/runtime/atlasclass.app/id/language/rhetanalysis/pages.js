// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The passage is Roosevelt's own words (source in model.js); the
// prompt, theses, paragraphs and the sample essay are written for Atlas and the pages say so. Rubric wording is the
// College Board's scoring rubric for Question 2 (effective Fall 2019) and the CED (effective Fall 2024).
import * as M from './model.js';
import { ST } from './world.js';

const { EXAM, ROWS, SENT, CHOICES, MOVES, BODIES, THESES, CHAIN, BANDS, ESSAY, SCORE, TRAPS } = M;
// a quotation set off like an equation, with its source
const q = (t, who) => `<blockquote style="border-left: 1px solid var(--mid); margin: 0 0 14px; padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}${who ? `<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span>` : ''}</blockquote>`;
// a student's (Atlas-written) writing, set as a draft
const draft = (t, who = "ditulis untuk Atlas") => `<div style="border: 1px dashed var(--faint); border-radius: 8px; padding: 10px 14px; margin: 0 0 14px; font: 16px/1.5 var(--serif); color: var(--strong)">${t}<br><span style="font: 11px var(--mono); color: var(--muted)">${who}</span></div>`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const stable = M.PROMPT_STABLE.replace(/\[[^\]]+\]/g, m => `<i>${m}</i>`);
const tasks = `<ul>${M.PROMPT_TASKS.map(t => `<li>${t}</li>`).join('')}</ul>`;
const passage = `<ol class="passage">${SENT.map((s, i) => `<li${i && s.p !== SENT[i - 1].p ? ' class="pp"' : ''}>${s.text}</li>`).join('')}</ol>`;
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "sebuah soal Question 2 yang ditulis untuk Atlas")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Esai analisis retoris", sub: "Question 2: apa yang dilakukan penulis, dan mengapa",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Sebuah pilihan, dan untuk apa ia dipakai",
  },
  {
    kicker: "Q2 · soalnya", title: "Prompt", sub: "redaksi yang tetap, dan baris sebelumnya",
    body: `
      <p class="lede">Setiap soal Question 2 memakai kata-kata yang sama. Hanya bagian dalam kurung siku yang berubah dari tahun ke tahun.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "redaksi soal yang tetap, CED AP English Language")}
      <p>Di bawahnya ada lima tugas, sama setiap tahun:</p>
      ${tasks}
      <p>Baris sebelum “Read the passage carefully” adalah <b>latar</b> (background): satu atau dua kalimat tentang siapa yang menulis bacaan itu, kapan, untuk siapa, dan pada kesempatan apa. Perlakukan sebagai bukti. Ia menyerahkan situasi retoris kepadamu sebelum kamu membaca sepatah kata pun dari bacaan, dan kamu diharapkan memakainya. Berikut soal untuk bacaan bab ini:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "sebuah soal Question 2 yang ditulis untuk Atlas")}
      ${tbl(["dari latar", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Baca juga akhir kalimat tugas dengan saksama. “To convey his message about the crisis” memberitahumu pada apa setiap pilihan harus dikaitkan. Beberapa soal menyebut pesannya secara langsung, seperti contoh di CED: “to convey her message that perseverance can make a difference.” Tesis yang hanya mengulang frasa itu berarti mengulang soal. Tesismu harus menyatakan bagaimana penulis sampai ke sana.</p>
      <p>Satu cara memakai ${pace} menit itu:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>Gambar menyorot baris latar dengan warna merah. Keempat faktanya terangkat dari kartu satu per satu dan mendarat di papan situasi retoris.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "Baris latar, dibaca sebagai bukti",
  },
  {
    kicker: "Q2 · situasi retoris", title: "Membaca untuk menangkap situasi", sub: "eksigensi (exigence), audiens, tujuan, konteks",
    body: `
      <p class="lede">Sebelum mencari pilihan, baca bacaan sekali untuk menangkap situasinya. Sebuah pilihan hanya bisa dijelaskan berdasarkan situasi itu.</p>
      <p><b>Situasi retoris</b> (rhetorical situation) sebuah teks adalah eksigensi, tujuan, audiens, penulis, konteks, dan pesannya, dipandang bersama.</p>
      <ul>
        <li><b>Eksigensi</b> (exigence) adalah hal yang mendorong penulis menulis, dan menulis sekarang.</li>
        <li><b>Tujuan</b> adalah apa yang ingin dicapai penulis. Sebuah teks bisa punya lebih dari satu.</li>
        <li><b>Audiens</b> memiliki keyakinan, nilai, kebutuhan, dan latar belakang yang dimiliki bersama maupun perseorangan.</li>
        <li><b>Konteks</b> adalah waktu, tempat, dan kesempatannya.</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Carilah tujuan di dalam bacaan itu sendiri, bukan hanya di soal. Roosevelt menyatakannya dua kali. Ia mengaku “convinced that you will again give that support to leadership” (kalimat 7), dan ia menutup dengan: “This Nation asks for action, and action now” (kalimat ${SENT.length}). Semua yang ada di antaranya bisa dibaca sebagai persiapan untuk permintaan itu.</p>
      <p>Lalu tanyakan apa yang diyakini, ditakuti, dan dibutuhkan audiens ini. Penulis memilih dengan gambaran itu di benaknya. Pendengar Roosevelt telah kehilangan tabungan dan pekerjaan, tidak memercayai bank, dan pernah mendengar para pemimpin menjanjikan pemulihan. Mereka butuh kejujuran sebelum bisa menerima harapan. Satu kalimat tentang audiens itu akan menjelaskan hampir setiap pilihan dalam bacaan.</p>
      <p>Pada gambar, eksigensi naik dengan warna merah dari tanah konteks. Penulis menjawab dengan sebuah pesan, dan ketika pesan itu sampai ke audiens, tujuan muncul di atas mereka dengan warna biru.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "Siapa, kepada siapa, mengapa sekarang",
  },
  {
    kicker: "Q2 · pilihan", title: "Pilihan, bukan perangkat", sub: "sebutkan apa yang dilakukan penulis, dan mengapa",
    body: `
      <p class="lede">Sebuah <b>pilihan retoris</b> (rhetorical choice) adalah keputusan apa pun yang dibuat penulis untuk menjangkau audiens: apa yang disertakan, dalam urutan apa, dengan kata apa, dan dalam jenis kalimat apa. Esaimu menyatakan apa yang dilakukan penulis, dan mengapa.</p>
      <ul>
        <li><b>Bukti dan contoh</b>: fakta, anekdot, katalog detail, alusi pada teks yang dikenal audiens.</li>
        <li><b>Perbandingan</b>: simile, metafora, analogi, dan anekdot, yang hanya berhasil jika audiens memiliki dan memahaminya bersama.</li>
        <li><b>Diksi dan sintaksis</b>: pilihan kata dan struktur kalimat, yang membentuk cara audiens memandang penulis.</li>
        <li><b>Metode pengembangan</b>: narasi, sebab dan akibat, perbandingan dan kontras, definisi, deskripsi.</li>
        <li><b>Penyusunan</b>: apa yang didahulukan, apa yang ditahan, di mana bacaan berbelok.</li>
      </ul>
      <p>Kesalahan umumnya adalah berburu perangkat retoris: “Roosevelt uses anaphora, metaphor and pathos.” Sebuah label tidak menjelaskan apa-apa dengan sendirinya. Rubrik menggambarkan esai bernilai 1 poin sebagai esai yang menyebut “rhetorical choices with little or no explanation.” Sebutlah nama perangkat jika kamu tahu, tetapi bangun kalimatmu pada kata kerja yang menyatakan apa yang dilakukan penulis.</p>
      ${tbl(['sentence', 'Roosevelt…', "sebuah label, kalau kamu mau", "mengapa ia berhasil"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Kata kerja yang menggambarkan pilihan: concedes, catalogs, contrasts, redefines, blames, alludes, delays, repeats, praises, mocks, warns, invites. Masing-masing langsung mengarah ke sebuah “mengapa”.</p>
      <p>Gambar menjalankan kelima pilihan secara bergiliran. Setiap sorotan mengangkat label merah yang menyebut apa yang dilakukan Roosevelt, dan benang-benang biru mengikatnya ke tujuan dan pendengarnya.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Lima pilihan, satu per satu",
  },
  {
    kicker: "Q2 · rubrik Baris A", title: "Tesis yang menganalisis pilihan", sub: "Baris A: satu poin, dan apa yang mendapatkannya",
    body: `
      <p class="lede">Baris A bernilai satu poin, untuk jawaban yang “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>Aturan penilaian rubrik menyatakan sebuah tesis tidak mendapat poin jika ia:</p>
      <ul>
        <li>hanya mengulang soal;</li>
        <li>tidak membahas pilihan retoris yang dibuat penulis;</li>
        <li>mendeskripsikan atau mengulang bacaan alih-alih membuat klaim yang perlu dipertahankan.</li>
      </ul>
      <p>Dan rubrik longgar tentang hal-hal lainnya. Tesis boleh lebih dari satu kalimat, asalkan kalimat-kalimatnya berdekatan. Ia boleh muncul di mana saja dalam esai. Ia harus dapat dipertahankan: bacaan harus memuat setidaknya sebagian bukti yang bisa mendukungnya. Ia tidak harus mempratinjau struktur esai atau mendaftar poin-poinnya, dan ia tetap mendapat poin meskipun bagian esai lainnya tidak mendukungnya dengan baik.</p>
      ${tbl(["tesis (ditulis untuk Atlas)", "Baris A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: menyebut kategori, tetapi bukan apa yang dilakukan Roosevelt atau mengapa"]])}
      <p>Tesis yang mendapat poin melakukan tiga hal: ia menyebut apa yang dilakukan penulis (mengakui kerugian, lalu memindahkan kesalahan), ia menyebut tujuan yang dilayani pilihan itu (kepercayaan, lalu dukungan), dan ia menyebut audiens (bangsa yang ketakutan). Bentuk praktisnya: <i>By [doing what], [the writer] [achieves what] with [whom].</i></p>
      <p>Pada gambar, sebuah tesis harus bertumpu pada dua tiang, sebuah pilihan dan sebuah tujuan. Pengulangan soal tidak bertumpu pada keduanya dan jatuh. Ringkasan hanya mencapai tujuan dan miring. Tesis analitis membentang di atas keduanya dan berdiri.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "Tesis bertumpu pada sebuah pilihan dan sebuah tujuan",
  },
  {
    kicker: "Q2 · pengorganisasian", title: "Mengorganisasi esai", sub: "menurut alur bacaan, atau menurut pilihan",
    body: `
      <p class="lede">Ada dua rencana yang berhasil. Pilih satu sebelum menulis paragraf isi pertamamu.</p>
      <p><b>Menurut alur bacaan.</b> Ikuti bacaan secara berurutan, satu paragraf isi untuk setiap tahap, dan jelaskan mengapa tiap langkah menyiapkan langkah berikutnya. Bacaan Roosevelt bergerak dalam lima tahap:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>Rencana ini membuat alur penalaran terlihat, karena urutan esai mencerminkan urutan bacaan itu sendiri. Transisi hampir menulis dirinya sendiri: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>Menurut pilihan.</b> Beri tiap paragraf satu pilihan dan kumpulkan contoh-contohnya dari seluruh bacaan: ${BODIES.choice.map(b => `${b.name} (kalimat ${b.s.join(', ')})`).join('; ')}. Rubrik membolehkannya; sebuah jawaban boleh menelusuri “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” Risikonya adalah daftar perangkat tanpa alur penalaran di antaranya. Akhiri tiap paragraf dengan menghubungkan pilihannya ke pilihan berikutnya.</p>
      <p>Dengan cara mana pun, tiap paragraf isi membuat klaim tentang sebuah pilihan, mendukungnya dengan bukti, dan menjelaskannya dengan komentar. Gunakan transisi untuk menunjukkan bagaimana satu klaim mengarah ke klaim berikutnya, bukan sekadar bahwa ia datang berikutnya: “Having shown…”, “Only then…”, “That trust lets him…”, bukan “Secondly.”</p>
      <p>Gambar mengikat tiga paragraf isi ke kalimat-kalimat yang dikutipnya. Jika diorganisasi menurut alur, benang-benangnya berjalan berurutan. Jika diorganisasi menurut pilihan, benang-benangnya menyebar ke seluruh bacaan.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "Dua rencana untuk tiga paragraf",
  },
  {
    kicker: "Q2 · bukti", title: "Bukti: kutipan pendek yang disisipkan", sub: "sebuah klaim, dan kata-kata yang membuktikannya",
    body: `
      <p class="lede">Di Question 2, buktimu adalah kata-kata bacaan itu sendiri. Kutip secara singkat dan bangun tiap kutipan ke dalam kalimatmu sendiri.</p>
      <ul>
        <li><b>Kutip kata-kata yang membawa pilihan itu</b>: beberapa kata, sebuah frasa, paling banyak satu klausa. Kutipan panjang mendesak komentar keluar, dan komentar adalah tempat poin berada.</li>
        <li><b>Sisipkan</b> (embed) kutipan itu sehingga menjadi bagian dari tata bahasa kalimatmu, seperti yang dilakukan penulis ketika memadukan bahan sumber ke dalam gagasannya sendiri.</li>
        <li><b>Kutip dengan tepat.</b> Tandai kata yang kamu lewati dengan elipsis ( … ) dan kata yang kamu ubah dengan kurung siku [ ].</li>
        <li><b>Sebutkan letaknya</b> bila membantu pembacamu: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "kutipan yang dijatuhkan begitu saja (ditulis untuk Atlas)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "kutipan yang disisipkan (ditulis untuk Atlas)")}
      <p>Kalimat pertama berhenti pada kutipan dan menambahkan label. Kalimat kedua memilih ${M.EMBED_WORDS} kata, menjaga kalimat tetap miliknya sendiri, dan sudah setengah jalan menuju komentar.</p>
      <p>Bukti yang spesifik adalah bukti yang kata-katanya penting. Esai bernilai 3 dan 4 poin dalam rubrik “focus on the importance of specific words and details from the passage.” Kutip “withered leaves” atau “money changers,” bukan seluruh paragraf, lalu katakan mengapa kata-kata itu.</p>
      <p>Pada gambar, kutipan merah yang pendek jatuh ke celah di kalimatmu dan kata-kata menutup di sekelilingnya. Kutipan yang panjang mendarat di samping kalimat dan menghentikannya.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "Kutipan di dalam kalimatmu",
  },
  {
    kicker: "Q2 · komentar", title: "Komentar", sub: "pilihan, dampak, tujuan, audiens",
    body: `
      <p class="lede"><b>Komentar</b> (commentary) adalah penalaranmu: ia menjelaskan bagaimana sepotong bukti mendukung klaimmu, dan mengapa itu penting bagi alur penalaranmu. Dalam analisis retoris, penalaran itu berjalan melalui empat mata rantai.</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Jika digabung, keempat mata rantai itu membentuk satu kalimat analisis (ditulis untuk Atlas):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>Komentar yang lemah berhenti di mata rantai pertama:</p>
      <ul>
        <li>“This shows that things were bad.” Ini mengulang kutipan dengan kata lain.</li>
        <li>“This appeals to pathos.” Ini memberi label pada dampak tanpa menyebut perasaan apa, pada siapa, untuk tujuan apa.</li>
        <li>“This makes the reader want to keep reading.” Ini cocok untuk teks apa pun yang pernah ditulis.</li>
      </ul>
      <p>Kata-kata yang membawa penalaran: <i>so that, because, which lets him, by …ing, in order to, only after</i>. Jika sebuah kalimatmu bisa dipindahkan ke esai tentang bacaan lain, berarti ia belum menjadi komentar atas bacaan ini.</p>
      <p>Pada gambar, benang biru ditarik dari pilihan ke dampaknya, ke tujuan, dan ke para pendengar. Setiap perhentian mengajukan pertanyaannya saat benang tiba.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "Empat mata rantai komentar",
  },
  {
    kicker: "Q2 · rubrik Baris B", title: "Baris B: bukti dan komentar", sub: "empat poin, satu paragraf diperbaiki pita demi pita",
    body: `
      <p class="lede">Baris B bernilai hingga ${ROWS[1].max} poin, yang terbanyak dalam rubrik. Baris ini menilai seluruh esai; di sini satu paragraf mewakilinya, ditulis ulang naik dari pita ke pita (semuanya ditulis untuk Atlas).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "mengulang tesis, mengulang informasi yang diberikan, atau tidak relevan", ''], ['1', "sebagian besar umum", "meringkas bukti; tidak menjelaskan bagaimana bukti mendukung argumen"], ['2', "sebagian bukti yang spesifik dan relevan", "menjelaskan sebagian, tetapi tanpa alur penalaran, atau dengan alur yang keliru"], ['3', "bukti spesifik untuk semua klaim dalam alur penalaran", "menjelaskan sebagian; menjelaskan bagaimana setidaknya satu pilihan berkontribusi pada tujuan"], ['4', "bukti spesifik untuk semua klaim dalam alur penalaran", "menjelaskan secara konsisten; menjelaskan bagaimana banyak pilihan berkontribusi pada tujuan"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: tanpa bukti, tanpa pilihan`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: ringkasan dan sebuah label; buktinya umum`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: kutipan spesifik, tetapi “pathos” dan “emotional” menjelaskan sedikit`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: satu pilihan dikaitkan dengan tujuan, dalam sebuah alur penalaran`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: pilihan dijelaskan lewat detail dan urutannya, dan dihubungkan ke klaim berikutnya`)}
      <p>Dua catatan dari rubrik. Tulisan dengan kesalahan tata bahasa atau mekanik yang mengganggu komunikasi tidak dapat meraih poin keempat. Dan poin keempat membutuhkan banyak pilihan, tetapi pilihan itu boleh berupa beberapa contoh dari pilihan yang sama, asalkan masing-masing menambah tujuan.</p>
      <p>Gambar membangun paragraf itu blok demi blok: pengulangan abu-abu, ringkasan, kutipan merah, penjelasan, ikatan biru ke tujuan, tautan biru ke depan. Kolom merah menghitung poinnya.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "Satu paragraf, lima pita",
  },
  {
    kicker: "Q2 · rubrik Baris C", title: "Baris C: kecanggihan berpikir (sophistication)", sub: "kompleksitas, konteks, dan gaya yang hidup",
    body: `
      <p class="lede">Baris C bernilai satu poin, untuk jawaban yang “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>Rubrik menyebut tiga cara untuk meraihnya:</p>
      <ol>
        <li>menjelaskan signifikansi atau relevansi pilihan retoris penulis, mengingat situasi retorisnya;</li>
        <li>menjelaskan tujuan atau fungsi dari kompleksitas atau ketegangan dalam bacaan;</li>
        <li>menggunakan gaya yang secara konsisten hidup dan meyakinkan.</li>
      </ol>
      <p>Poin ini tidak diberikan kepada esai yang hanya memberi isyarat. Pembukaan yang muluk (“Since the beginning of time…”) tidak dihitung. Begitu pula sindiran pada pandangan lain (“While some may argue…”), pilihan yang diperiksa satu per satu tanpa hubungannya, kompleksitas yang disederhanakan berlebihan, atau bahasa rumit yang tidak membantu analisis. Kecanggihan itu harus menjadi bagian dari argumen, bukan sebuah frasa atau rujukan.</p>
      <p>Bacaan Roosevelt memuat <b>ketegangan</b> yang nyata. Ia harus mengakui “${M.TENSION.candor}” tanpa memberi makan ketakutan yang ia sebut musuh sejati bangsa. Ia menyelesaikannya dengan satu klaim, bahwa kesulitan itu “comes from ${M.TENSION.hinge}”: kabar buruk itu sekaligus kabar baik, karena kegagalan manusia bisa diperbaiki oleh manusia. Esai yang menjelaskan bagaimana pilihan-pilihan itu bekerja bersama menjaga keseimbangan ini telah melakukan dua hal pertama dalam daftar.</p>
      <p>Konteks yang lebih luas membantu bila ia menjelaskan sebuah pilihan. Kutipan ini menyiapkan permintaan yang diajukan Roosevelt menjelang akhir pidato, untuk “${M.LATER.power}”. Pendengar yang sudah menerima bahwa krisis ini adalah keadaan darurat buatan manusia siap memberikan kekuasaan itu.</p>
      <p>Gaya adalah jalur yang paling sulit direncanakan. Kata kerja yang tepat dan kalimat jernih yang membawa analisis lebih berharga daripada kosakata pinjaman.</p>
      <p>Pada gambar, keterusterangan dan keyakinan menggantung dari satu balok. Balok itu bergoyang, lalu tenang mendatar pada engselnya, disorot merah: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "Sebuah ketegangan, ditahan",
  },
  {
    kicker: "Q2 · pendahuluan dan kesimpulan", title: "Pendahuluan dan kesimpulan", sub: "membingkai analisis, lalu memperluasnya",
    body: `
      <p class="lede">Pendahuluan menempatkan bacaan dalam situasinya dan menyatakan tesis. Kesimpulan menyatakan mengapa pilihan-pilihan itu penting.</p>
      <p>Sebuah <b>pendahuluan</b> memperkenalkan topik dan penulis kepada audiens, dapat menyajikan tesis, dan dapat mengarahkan pembaca dengan konteks. Di Question 2 itu berarti dua atau tiga kalimat, bukan satu paragraf sejarah:</p>
      <ol>
        <li>situasinya, dari latar dan bacaan: siapa, kapan, kepada siapa, di bawah tekanan apa;</li>
        <li>apa yang membuat tugasnya sulit (di sini: audiens pernah mendengar janji-janji sebelumnya);</li>
        <li>tesisnya.</li>
      </ol>
      <p>Lewati pembukaan yang bisa memulai esai apa pun: definisi kamus, “Throughout history…”, “In this essay I will…”.</p>
      <p>Sebuah <b>kesimpulan</b> membawa argumen ke akhir yang utuh. Ia dapat menjelaskan signifikansi argumen dalam konteks yang lebih luas, membuat hubungan, atau menjelaskan implikasi. Ringkasan paragraf isimu tidak menambahkan apa pun yang belum baru saja dibaca pembaca. Gunakan kesimpulan untuk melangkah mundur: apa yang dicapai pilihan-pilihan itu bersama-sama, dan mengapa situasi ini membutuhkannya? Di situlah sering kali gagasan Baris C diselesaikan.</p>
      ${draft(ESSAY[0].text, "pendahuluan esai contoh (ditulis untuk Atlas)")}
      <p>Pendahuluan contoh ini memberikan tanggal, keadaan audiens dan kesulitannya dalam dua kalimat, lalu tesisnya. Kesimpulannya, di halaman berikutnya, menjelaskan ketegangan yang diselesaikan oleh pilihan-pilihan itu.</p>
      <p>Gambar mengangkat paragraf-paragraf esai contoh satu per satu. Pendahuluan dan kesimpulan membingkai isi, dan benang-benangnya juga menjangkau kembali ke bacaan.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "Bingkai di sekeliling isi",
  },
  {
    kicker: "Q2 · bacaannya", title: "Bagian teks", sub: "Roosevelt, 1933: sebuah soal, dan teksnya",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Bacaan, baris demi baris",
  },
  {
    kicker: "Q2 · sebuah esai contoh", title: "Sebuah esai contoh", sub: "bacaan Roosevelt, dianalisis",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Setiap kutipan punya benang",
  },
  {
    kicker: "Q2 · contoh yang dinilai", title: "Contoh yang dinilai", sub: `baris demi baris: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">Esai contoh ini meraih ${M.TOTAL} dari ${EXAM.points} poin. Berikut alasannya, baris demi baris, dalam istilah rubrik.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Baris A.</b> Kalimat terakhir pendahuluan menyebut dua pilihan (mengakui kerugian, memindahkan penyebabnya dari alam ke para bankir), tujuannya (krisis yang “can correct” oleh audiens) dan tanggapan yang dicarinya (dukungan untuk “action, and action now”). Tesis itu dapat dipertahankan dari bacaan dan tidak mengulang soal.</p>
      <p><b>Baris B.</b> Setiap klaim punya bukti spesifik: katalog kerugian sebanyak ${M.LOSSES} klausa, “plague of locusts,” “money changers.” Komentarnya konsisten: tiap kutipan diikuti oleh apa yang dilakukannya (“rules out” bencana alam, “separates himself from the optimists”) dan mengapa itu penting bagi audiens ini. Paragraf-paragraf isi membentuk alur penalaran, karena masing-masing dibuka dari yang sebelumnya (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Banyak pilihan dijelaskan, sehingga poin keempat diraih.</p>
      <p><b>Baris C.</b> Kesimpulan menjelaskan sebuah ketegangan dalam bacaan, kejujuran melawan penghiburan, dan bagaimana pilihan-pilihan itu menyelesaikannya. Gagasan itu bukan hiasan penutup: paragraf-paragraf isi membangunnya, dari keterusterangan ke penyalahan ke pemulihan.</p>
      <p>Apa yang akan menurunkannya? Ganti komentar dengan label (“This is a metaphor”) dan Baris B turun ke 1 atau 2. Hapus ketegangan dalam kesimpulan dan Baris C kemungkinan hilang, meskipun Baris A dan B tetap mendapat poin.</p>
      <p>Gambar menjatuhkan keenam poin ke baris-barisnya.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Enam poin, baris demi baris",
  },
  {
    kicker: "Q2 · jebakan", title: "Jebakan yang umum", sub: "dan perbaikan untuk masing-masing",
    body: `
      <p class="lede">Sebagian besar nilai rendah pada Question 2 berasal dari segelintir kebiasaan. Masing-masing tampak seperti analisis, padahal bukan.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Melantur ke ringkasan</b>: paragraf yang menceritakan ulang bacaan secara berurutan (“Then he says…”) tanpa menyatakan apa yang dilakukan bagian yang diceritakan ulang itu. Mulailah setiap paragraf isi dengan kata kerja untuk pilihan penulis.</li>
        <li><b>Berburu perangkat retoris</b>: tiga paragraf tentang tiga istilah. Penilai menghargai fungsi sebuah pilihan, bukan namanya.</li>
        <li><b>Dampak yang generik</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Sebutkan audiensnya dan apa yang membuat mereka percaya atau lakukan karena pilihan itu.</li>
        <li><b>Kutipan yang dijatuhkan begitu saja</b>: sebuah kalimat bacaan diletakkan tanpa apa pun darimu di sekelilingnya. Sisipkan beberapa kata saja.</li>
        <li><b>Esai tentang daya tarik retoris</b>: satu paragraf untuk masing-masing ethos, pathos, dan logos. Daya tarik itu adalah dampak dari pilihan, bukan rencana untuk esai.</li>
        <li>Juga: memperdebatkan apakah penulis benar (Question 2 menanyakan bagaimana bacaan bekerja, bukan apakah kamu setuju); mengabaikan baris latar; dan kehabisan waktu sebelum paragraf terakhir. Esai selesai dengan tiga paragraf isi yang pendek lebih baik daripada esai yang belum selesai dengan paragraf pertama yang panjang.</li>
      </ul>
      <p>Gambar menata alur penalaran sebagai batu pijakan dari bacaan ke tesis. Satu per satu, batu jebakan berubah merah dan tenggelam.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "Batu yang tampak seperti pijakan",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `Pembuka pidato pelantikan pertama Roosevelt: ${M.WORDS} kata dalam ${SENT.length} kalimat dan ${M.PARAS} paragraf, dibentangkan baris demi baris. Setiap batang abu-abu adalah satu penggal baris teks.`, facts: () => [['delivered', "4 Maret 1933"], ['length', `${M.WORDS} words`], ["Bacaan Question 2", `${EXAM.words[0]}–${EXAM.words[1]} kata`]] },
  choice: { text: "Pilihan yang sedang disorot: apa yang dilakukan Roosevelt, dan kata-kata yang melakukannya.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["kata-kata", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "Tujuan: apa yang ingin dicapai penulis. Setiap pilihan dalam esaimu dikaitkan dengannya.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "Audiens: para pendengar yang keyakinan, ketakutan, dan kebutuhannya ada dalam benak penulis.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "Kartu soal. Kalimat tugas dan kelima butirnya sama setiap tahun; ruang dalam kurung siku, yaitu penulis dan pesan, yang berubah.", facts: () => [['task', "menganalisis pilihan retoris"], ['changes', "latar, penulis, pesan"]] },
  background: { text: "Baris latar: siapa, kapan, kepada siapa, dan pada kesempatan apa. Inilah situasi retoris, diberikan kepadamu sebelum bacaan.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "Situasi retoris, diisi dari latar sebelum kamu membaca bacaannya.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "Konteks: waktu, tempat, dan kesempatan ketika teks ditulis atau disampaikan.", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "Penulis: siapa yang berbicara, dan dari posisi apa. Roosevelt berbicara sebagai presiden baru, pada hari ia menjabat.", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "Eksigensi: apa yang mendorong penulis menulis, dan menulis sekarang.", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "Audiens: keyakinan, nilai, kebutuhan, dan latar belakang yang dimiliki bersama maupun perseorangan, yang dijawab oleh pilihan-pilihan penulis.", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "Pesan: apa yang dikatakan teks kepada audiensnya.", facts: () => [["Roosevelt", "krisis ini nyata, buatan manusia, dan bisa diatasi dengan tindakan"]] },
  aim: { text: "Tujuan: apa yang diharapkan penulis dicapai teksnya. Sebuah teks bisa punya lebih dari satu.", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "Hal yang menjadi tumpuan tesis Baris A: setidaknya satu pilihan retoris yang dibuat penulis, dan tujuan atau dampak yang dilayaninya.", facts: () => [["mendapat poin", "tesis yang dapat dipertahankan yang menganalisis pilihan retoris penulis"]] },
  thesisplank: { text: "Tesis yang sedang diuji dengan rubrik.", facts: s => { const t = th(s); return [['thesis', t.text], ["Baris A", t.ok ? "1 poin" : "0 poin"], ["karena ia", t.why]]; } },
  movements: { text: "Alur bacaan: lima tahap, berurutan. Esai bisa mengikutinya, satu paragraf per tahap.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "Tiga paragraf isi dan kalimat-kalimat yang dikutip masing-masing.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "menurut alur" : "menurut pilihan"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: kalimat ${b.s.join(', ')}`])]; } },
  sentence: { text: "Kalimatmu. Kata-katamu membuat klaim dan komentar; kutipan berada di dalamnya.", facts: () => [["kata-katamu", "klaim dan komentar"], ["milik penulis", "beberapa kata, dikutip dengan tepat"]] },
  embed: { text: "Kutipan pendek yang disisipkan dalam kalimatmu: hanya kata-kata yang pilihannya akan kamu jelaskan.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "Kutipan yang dijatuhkan begitu saja: penggal panjang bacaan tanpa apa pun darimu di sekelilingnya. Ia memakan ruang yang dibutuhkan komentar.", facts: () => [['instead', "kutip beberapa kata, lalu jelaskan"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "Baris B: bukti dan komentar, dinilai 0 sampai 4 untuk seluruh esai.", facts: s => [["paragraf ini", pts(band(s).pts)]] },
  para: { text: "Paragraf pada pita yang sedang ditampilkan, dibangun dari isinya.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `Engsel bacaan: kesulitan itu berasal dari “${M.TENSION.hinge}.” Krisis yang disebabkan manusia bisa diatasi oleh manusia.`, facts: () => [['sentence', '13'], ['resolves', "keterusterangan melawan keyakinan"]] },
  beam: { text: "Ketegangan yang harus dijaga Roosevelt: jujur tentang krisis, tanpa memberi makan ketakutan.", facts: () => [["Baris C", "menjelaskan tujuan atau fungsi dari kompleksitas atau ketegangan dalam bacaan"]] },
  candor: { text: `Keterusterangan: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "katalog kerugian, kalimat 10"]] },
  confidence: { text: `Keyakinan: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” kalimat 4"]] },
  essaystrip: { text: "Bacaan, diperkecil: setiap benang dari esai berakhir pada kalimat yang dikutipnya.", facts: s => [["kini dikutip", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "Pendahuluan dan kesimpulan: situasi dan tesis di satu ujung, signifikansi di ujung lainnya.", facts: () => [['introduction', "situasi, kesulitan, tesis"], ['conclusion', "ketegangan yang diselesaikan oleh pilihan-pilihan itu"]] },
  body: { text: "Paragraf isi: masing-masing satu klaim tentang satu tahap bacaan, dengan bukti dan komentarnya.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["mengutip kalimat", p.s.join(', ')]]; } },
  rowA: { text: "Baris A, tesis: 0 atau 1.", facts: () => [["contoh", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "Baris B, bukti dan komentar: 0 sampai 4.", facts: () => [["contoh", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "Baris C, kecanggihan berpikir: 0 atau 1.", facts: () => [["contoh", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "Alur penalaran: klaim-klaim yang menuntun, satu demi satu, dari bacaan ke tesis.", facts: () => [["setiap langkah", "sebuah klaim, buktinya, komentarnya"]] },
  trap: { text: "Jebakan: langkah yang tampak seperti analisis padahal bukan.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
