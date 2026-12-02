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
const prompt = `${q(`${M.BACKGROUND} ${M.TASK}`, "satu gesaan Soalan 2 yang ditulis untuk Atlas")}<p>In your response you should do the following:</p>${tasks}`;
const range = m => `${m.a}–${m.b}`;
const pts = n => `${n} ${n === 1 ? 'point' : 'points'}`;
const B = k => BANDS[k];
const pace = M.PACE.reduce((a, p) => a + p[1], 0);

export const PAGES = [
  {
    kicker: "Bab 6", title: "Esei analisis retorik", sub: "Soalan 2: apa yang dilakukan penulis, dan mengapa",
    body: `
      <p class="lede">Question 2 hands you a passage of nonfiction, ${EXAM.words[0]} to ${EXAM.words[1]} words long, and asks what choices its writer made and why those choices work on the people the writer was addressing.</p>
      <p>The figure lays a whole passage on the table: the opening of Franklin D. Roosevelt’s first inaugural address, ${M.WORDS} words in ${SENT.length} sentences, one grey bar for each stretch of a line. A reader’s highlighter lights one choice at a time in red. Then two blue threads run from it, one to the writer’s purpose and one to the audience.</p>
      <p>A <b>rhetorical analysis</b> is an essay about those threads. Highlighting is only where it starts. The points come from explaining how each choice serves the writer’s purpose with that audience.</p>
      ${tbl(['row', 'scores', 'points'], ROWS.map(r => [r.key, r.name.toLowerCase(), `0–${r.max}`]))}
      <p>The essay is worth ${EXAM.points} points. The three essays of Section II share ${EXAM.section}, including a ${EXAM.reading}-minute reading period, and make up ${EXAM.weight}% of the exam score. About ${EXAM.minutes} minutes per essay is the recommended pace.</p>
      <p>This chapter follows the essay in the order you write it: the prompt, the situation, the choices, a thesis, a plan, evidence and commentary, each rubric row, and a full sample essay on the Roosevelt passage, scored row by row. It puts to work the skills of Chapters 1 to 4: the rhetorical situation, introductions and conclusions, claims and theses, the line of reasoning and commentary, and style.</p>`,
    cam: { target: [ST.strip + 3.2, 0.6, 0.4], az: -12, el: 44, dist: 64 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Satu pilihan, dan untuk apa ia",
  },
  {
    kicker: "S2 · gesaan", title: "Gesaan", sub: "perkataan tetap, dan baris sebelumnya",
    body: `
      <p class="lede">Setiap gesaan Soalan 2 menggunakan perkataan yang sama. Hanya bahagian dalam tanda kurung yang berubah dari tahun ke tahun.</p>
      ${q(`<i>[Background on the rhetorical situation].</i> ${stable}`, "perkataan gesaan tetap, CED AP English Language")}
      <p>Di bawahnya terdapat lima tugasan, sama setiap tahun:</p>
      ${tasks}
      <p>Baris sebelum “Read the passage carefully” ialah <b>latar belakang</b>: satu atau dua ayat tentang siapa yang menulis petikan itu, bila, untuk siapa, dan pada majlis apa. Anggap ia sebagai bukti. Ia memberikan anda situasi retorik sebelum anda membaca sepatah pun petikan itu, dan anda dijangka menggunakannya. Berikut ialah gesaan untuk petikan bab ini:</p>
      ${q(`${M.BACKGROUND} ${M.TASK}`, "satu gesaan Soalan 2 yang ditulis untuk Atlas")}
      ${tbl(["daripada latar belakang", ''], M.FACTS.map(f => [f.name, f.val]))}
      <p>Baca juga hujung ayat tugasan dengan teliti. “To convey his message about the crisis” memberitahu anda kepada apa setiap pilihan mesti dikaitkan. Sesetengah gesaan menamakan mesej itu secara terang-terangan, seperti contoh CED: “to convey her message that perseverance can make a difference.” Tesis yang hanya mengulang frasa itu mengulang gesaan. Tesis anda mesti menyatakan bagaimana penulis sampai ke situ.</p>
      <p>Satu cara menggunakan ${pace} minit itu:</p>
      ${tbl(['step', 'minutes'], M.PACE.map(p => [p[0], p[1]]))}
      <p>Rajah menyalakan baris latar belakang dengan warna merah. Empat faktanya terangkat daripada kad satu demi satu dan mendarat di papan situasi retorik.</p>`,
    cam: { target: [ST.prompt + 1.2, 0.4, 0.2], az: -6, el: 50, dist: 46 }, lit: 'background', look: {}, scene: 'prompt',
    fig: "Baris latar belakang, dibaca sebagai bukti",
  },
  {
    kicker: "S2 · situasi retorik", title: "Membaca untuk situasi", sub: "exigence, khalayak, tujuan, konteks",
    body: `
      <p class="lede">Sebelum anda mencari pilihan, baca petikan sekali untuk situasinya. Sesuatu pilihan hanya boleh diterangkan berdasarkannya.</p>
      <p><b>Situasi retorik</b> sesebuah teks ialah exigence, tujuan, khalayak, penulis, konteks dan mesejnya, dilihat bersama.</p>
      <ul>
        <li><b>Exigence</b> (desakan keadaan) ialah apa yang mendorong penulis menulis, dan menulis sekarang.</li>
        <li><b>Tujuan</b> ialah apa yang penulis harap capai. Sesebuah teks mungkin mempunyai lebih daripada satu.</li>
        <li><b>Khalayak</b> mempunyai kepercayaan, nilai, keperluan dan latar belakang, yang dikongsi dan yang peribadi.</li>
        <li><b>Konteks</b> ialah masa, tempat dan majlis.</li>
      </ul>
      ${tbl(['', "Roosevelt, 1933"], [['writer', M.SITUATION.writer], ['audience', M.SITUATION.audience], ['exigence', M.SITUATION.exigence], ['purpose', M.SITUATION.purpose], ['context', M.SITUATION.context]])}
      <p>Cari tujuan dalam petikan itu sendiri, bukan hanya dalam gesaan. Roosevelt menyatakannya dua kali. Beliau menyatakan beliau “convinced that you will again give that support to leadership” (ayat 7), dan beliau menamatkan dengan: “This Nation asks for action, and action now” (ayat ${SENT.length}). Segala-galanya di antaranya boleh dibaca sebagai persediaan untuk permintaan itu.</p>
      <p>Kemudian tanya apa yang dipercayai, ditakuti dan diperlukan oleh khalayak ini. Penulis memilih dengan gambaran itu dalam fikiran. Pendengar Roosevelt telah kehilangan simpanan dan pekerjaan, tidak mempercayai bank, dan pernah mendengar pemimpin berjanji tentang pemulihan. Mereka memerlukan kejujuran sebelum dapat menerima harapan. Satu ayat tentang khalayak itu akan menerangkan hampir setiap pilihan dalam petikan.</p>
      <p>Dalam rajah, exigence naik dengan warna merah daripada tanah konteks. Penulis menjawab dengan satu mesej, dan apabila ia sampai kepada khalayak, tujuan muncul di atas mereka dengan warna biru.</p>`,
    cam: { target: [ST.situation, 1.2, 0.2], az: -10, el: 26, dist: 44 }, lit: 'exigence', look: {}, scene: 'situation',
    fig: "Siapa, kepada siapa, mengapa sekarang",
  },
  {
    kicker: "S2 · pilihan", title: "Pilihan, bukan peranti", sub: "namakan apa yang dilakukan penulis, dan mengapa",
    body: `
      <p class="lede">Satu <b>pilihan retorik</b> ialah sebarang keputusan yang dibuat penulis untuk mencapai khalayak: apa yang dimasukkan, dalam urutan apa, dengan perkataan apa, dan dalam jenis ayat apa. Esei anda menyatakan apa yang dilakukan penulis, dan mengapa.</p>
      <ul>
        <li><b>Bukti dan contoh</b>: fakta, anekdot, senarai butiran, alusi kepada teks yang diketahui khalayak.</li>
        <li><b>Perbandingan</b>: simile, metafora, analogi dan anekdot, yang berkesan hanya jika khalayak berkongsi dan memahaminya.</li>
        <li><b>Diksi dan sintaksis</b>: pilihan perkataan dan struktur ayat, yang membentuk cara khalayak melihat penulis.</li>
        <li><b>Kaedah pengembangan</b>: naratif, sebab dan akibat, perbandingan dan pembezaan, takrifan, huraian.</li>
        <li><b>Susunan</b>: apa yang datang dahulu, apa yang ditahan, di mana petikan itu berpusing.</li>
      </ul>
      <p>Kesilapan lazim ialah memburu peranti: “Roosevelt uses anaphora, metaphor and pathos.” Satu label tidak menerangkan apa-apa dengan sendirinya. Huraian rubrik bagi esei 1 markah ialah esei yang menyebut “rhetorical choices with little or no explanation.” Namakan peranti jika anda tahu namanya, tetapi bina ayat anda pada kata kerja yang menyatakan apa yang dilakukan penulis.</p>
      ${tbl(['sentence', 'Roosevelt…', "satu label, jika anda mahu", "mengapa ia berkesan"], CHOICES.map(c => [c.n, c.name, c.device, c.why]))}
      <p>Kata kerja yang menghuraikan pilihan: concedes, catalogs, contrasts, redefines, blames, alludes, delays, repeats, praises, mocks, warns, invites. Setiap satu membawa terus kepada “mengapa”.</p>
      <p>Rajah menjalankan lima pilihan itu secara bergilir. Setiap sorotan mengangkat tag merah yang menamakan apa yang dilakukan Roosevelt, dan benang biru mengikatnya kepada tujuan dan pendengarnya.</p>`,
    cam: { target: [ST.strip + 1.6, 0.4, -0.6], az: -6, el: 52, dist: 50 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Lima pilihan, satu demi satu",
  },
  {
    kicker: "S2 · baris rubrik A", title: "Tesis yang menganalisis pilihan", sub: "Baris A: satu markah, dan apa yang memperolehnya",
    body: `
      <p class="lede">Baris A bernilai satu markah, bagi respons yang “responds to the prompt with a defensible thesis that analyzes the writer’s rhetorical choices.”</p>
      <p>Peraturan keputusan rubrik menyatakan bahawa tesis tidak memperoleh markah itu jika ia:</p>
      <ul>
        <li>hanya mengulang gesaan;</li>
        <li>tidak membincangkan pilihan retorik yang dibuat penulis;</li>
        <li>menghuraikan atau mengulang petikan dan bukannya membuat dakwaan yang memerlukan pembelaan.</li>
      </ul>
      <p>Dan rubrik itu bermurah hati tentang yang lain. Tesis boleh lebih daripada satu ayat, jika ayat-ayat itu berdekatan. Ia boleh muncul di mana-mana dalam esei. Ia perlu boleh dipertahankan: petikan mesti mengandungi sekurang-kurangnya sedikit bukti yang boleh menyokongnya. Ia tidak perlu menunjukkan struktur esei atau menyenaraikan isinya, dan ia memperoleh markah itu walaupun bahagian esei yang lain tidak menyokongnya dengan baik.</p>
      ${tbl(["tesis (ditulis untuk Atlas)", "Baris A"], [...THESES.map(t => [t.text, t.ok ? `1: ${t.why}` : `0: ${t.why}`]), ["Roosevelt uses ethos, pathos, and logos to convey his message.", "0: menamakan kategori, tetapi bukan apa yang dilakukan Roosevelt atau mengapa"]])}
      <p>Tesis yang memperoleh markah melakukan tiga perkara: ia menamakan apa yang dilakukan penulis (mengakui kerugian, kemudian mengalihkan kesalahan), ia menamakan tujuan yang dilayani oleh pilihan itu (kepercayaan, kemudian sokongan), dan ia menamakan khalayak (sebuah negara yang ketakutan). Satu bentuk praktikal: <i>Dengan [melakukan apa], [penulis] [mencapai apa] dengan [siapa].</i></p>
      <p>Dalam rajah, tesis mesti bertumpu pada dua tiang, satu pilihan dan satu tujuan. Pengulangan gesaan tidak bertumpu pada kedua-duanya lalu jatuh. Ringkasan hanya sampai kepada tujuan lalu condong. Tesis analitik merentangi kedua-duanya dan tegak.</p>`,
    cam: { target: [ST.thesis, 2.8, 0], az: -6, el: 14, dist: 40 }, lit: 'thesisplank', look: {}, scene: 'thesis',
    fig: "Tesis bertumpu pada satu pilihan dan satu tujuan",
  },
  {
    kicker: "S2 · organisasi", title: "Menyusun esei", sub: "mengikut pergerakan petikan, atau mengikut pilihan",
    body: `
      <p class="lede">Dua rancangan berkesan. Pilih satu sebelum anda menulis perenggan isi pertama.</p>
      <p><b>Mengikut pergerakan petikan.</b> Ikut petikan mengikut urutan, satu perenggan isi bagi setiap peringkat, dan terangkan mengapa setiap langkah menyediakan yang seterusnya. Petikan Roosevelt bergerak dalam lima peringkat:</p>
      ${tbl(['sentences', "Roosevelt"], MOVES.map(m => [range(m), m.name]))}
      <p>Rancangan ini menjadikan rangkaian penaakulan kelihatan, kerana urutan esei mencerminkan urutan petikan itu sendiri. Peralihan hampir menulis dirinya sendiri: “Having admitted the losses, Roosevelt next explains who caused them.”</p>
      <p><b>Mengikut pilihan.</b> Beri setiap perenggan satu pilihan dan kumpulkan contohnya dari seluruh petikan: ${BODIES.choice.map(b => `${b.name} (ayat ${b.s.join(', ')})`).join('; ')}. Rubrik membenarkannya; respons boleh menjejaki “multiple instances of the same rhetorical choice if each instance further contributes to the argument, purpose, or message.” Risikonya ialah senarai peranti tanpa rangkaian penaakulan di antaranya. Akhiri setiap perenggan dengan mengaitkan pilihannya dengan yang seterusnya.</p>
      <p>Dengan cara mana pun, setiap perenggan isi membuat dakwaan tentang satu pilihan, menyokongnya dengan bukti, dan menerangkannya dengan ulasan. Gunakan peralihan untuk menunjukkan bagaimana satu dakwaan membawa kepada yang seterusnya, bukan sekadar bahawa ia datang kemudian: “Having shown…”, “Only then…”, “That trust lets him…”, dan bukan “Secondly.”</p>
      <p>Rajah mengikat tiga perenggan isi pada ayat yang dipetiknya. Disusun mengikut pergerakan, benang-benang berjalan berurutan. Disusun mengikut pilihan, ia mengembang merentasi petikan.</p>`,
    cam: { target: [ST.organize + 0.8, 0.6, 0], az: -4, el: 52, dist: 56 }, lit: 'bodies', look: {}, scene: 'organize',
    fig: "Dua rancangan untuk tiga perenggan",
  },
  {
    kicker: "S2 · bukti", title: "Bukti: petikan pendek yang tersemat", sub: "satu dakwaan, dan perkataan yang membuktikannya",
    body: `
      <p class="lede">Dalam Soalan 2, bukti anda ialah perkataan petikan itu sendiri. Petik secara ringkas dan bina setiap petikan ke dalam ayat anda sendiri.</p>
      <ul>
        <li><b>Petik perkataan yang membawa pilihan itu</b>: beberapa patah perkataan, satu frasa, paling banyak satu klausa. Petikan panjang menyesakkan ulasan, dan ulasan ialah tempat markah berada.</li>
        <li><b>Semat</b> petikan itu supaya menjadi sebahagian daripada tatabahasa ayat anda, seperti yang dilakukan penulis apabila mengolah bahan sumber ke dalam idea mereka sendiri.</li>
        <li><b>Petik dengan tepat.</b> Tandakan perkataan yang anda tinggalkan dengan elipsis ( … ) dan perkataan yang anda ubah dengan kurungan [ ].</li>
        <li><b>Nyatakan di mana</b> jika ia membantu pembaca anda: “in sentence 10,” “in the second paragraph.”</li>
      </ul>
      ${draft("Roosevelt says this: “We are stricken by no plague of locusts.” This is a metaphor.", "petikan yang dijatuhkan (ditulis untuk Atlas)")}
      ${draft("By insisting that the nation is “stricken by no plague of locusts,” Roosevelt rules out the idea that the Depression is a natural disaster, one his listeners could only wait out.", "petikan yang tersemat (ditulis untuk Atlas)")}
      <p>Ayat pertama berhenti pada petikan dan menambah label. Ayat kedua memilih ${M.EMBED_WORDS} patah perkataan, mengekalkan ayat itu miliknya sendiri, dan sudah separuh jalan menjadi ulasan.</p>
      <p>Bukti yang khusus ialah bukti yang perkataannya penting. Esei 3 dan 4 markah dalam rubrik “focus on the importance of specific words and details from the passage.” Petik “withered leaves” atau “money changers,” bukan seluruh perenggan, kemudian terangkan mengapa perkataan itu.</p>
      <p>Dalam rajah, petikan merah yang pendek jatuh ke dalam ruang dalam ayat anda dan perkataan menutup di sekelilingnya. Petikan yang panjang mendarat di sebelah ayat itu dan menghentikannya.</p>`,
    cam: { target: [ST.evidence, 0.8, -0.6], az: -8, el: 34, dist: 36 }, lit: 'embed', look: {}, scene: 'evidence',
    fig: "Petikan di dalam ayat anda",
  },
  {
    kicker: "S2 · ulasan", title: "Ulasan", sub: "pilihan, kesan, tujuan, khalayak",
    body: `
      <p class="lede"><b>Ulasan</b> ialah penaakulan anda: ia menerangkan bagaimana sekeping bukti menyokong dakwaan anda, dan mengapa ia penting kepada rangkaian penaakulan anda. Dalam analisis retorik, penaakulan itu berjalan melalui empat pautan.</p>
      ${tbl(['link', 'ask', "Roosevelt"], CHAIN.map(c => [c.name, c.ask, c.ex]))}
      <p>Digabungkan, pautan-pautan itu membentuk satu ayat analisis (ditulis untuk Atlas):</p>
      ${draft("When Roosevelt insists that the nation is “stricken by no plague of locusts,” he rules out a disaster sent by nature, so that the crisis becomes a human failure that human action can repair: a hope his frightened, angry listeners can act on.")}
      <p>Ulasan yang lemah berhenti pada pautan pertama:</p>
      <ul>
        <li>“This shows that things were bad.” Ia mengulang petikan dengan perkataan lain.</li>
        <li>“This appeals to pathos.” Ia melabel kesannya tanpa menyatakan perasaan apa, pada siapa, untuk tujuan apa.</li>
        <li>“This makes the reader want to keep reading.” Ia sesuai dengan mana-mana teks yang pernah ditulis.</li>
      </ul>
      <p>Perkataan yang membawa penaakulan: <i>so that, because, which lets him, by …ing, in order to, only after</i>. Jika ayat anda boleh dipindahkan ke esei tentang petikan lain, ia belum lagi ulasan tentang petikan ini.</p>
      <p>Dalam rajah, benang biru ditarik daripada pilihan kepada kesannya, kepada tujuan, dan kepada pendengar. Setiap stesen bertanya soalannya apabila benang tiba.</p>`,
    cam: { target: [ST.chain, 1.4, 0], az: -4, el: 22, dist: 46 }, lit: 'cpurpose', look: {}, scene: 'chain',
    fig: "Empat pautan ulasan",
  },
  {
    kicker: "S2 · baris rubrik B", title: "Baris B: bukti dan ulasan", sub: "empat markah, satu perenggan dipertingkatkan jalur demi jalur",
    body: `
      <p class="lede">Baris B bernilai sehingga ${ROWS[1].max} markah, yang paling banyak dalam rubrik. Ia menskor keseluruhan esei; di sini satu perenggan mewakilinya, ditulis semula menaik melalui jalur (semuanya ditulis untuk Atlas).</p>
      ${tbl(['', 'evidence', 'commentary'], [['0', "menyatakan semula tesis, mengulang maklumat yang diberi, atau tidak relevan", ''], ['1', "kebanyakannya umum", "meringkaskan bukti; tidak menerangkan bagaimana ia menyokong hujah"], ['2', "sebahagian bukti yang khusus dan relevan", "menerangkan sebahagiannya, tetapi tiada rangkaian penaakulan, atau rangkaian yang cacat"], ['3', "bukti khusus bagi semua tuntutan dalam rangkaian hujah", "menerangkan sebahagiannya; menerangkan bagaimana sekurang-kurangnya satu pilihan menyumbang kepada tujuan"], ['4', "bukti khusus bagi semua tuntutan dalam rangkaian hujah", "menerangkannya secara konsisten; menerangkan bagaimana beberapa pilihan menyumbang kepada tujuan"]])}
      ${draft(B(0).text, `${pts(B(0).pts)}: tiada bukti, tiada pilihan`)}
      ${draft(B(1).text, `${pts(B(1).pts)}: ringkasan dan satu label; buktinya umum`)}
      ${draft(B(2).text, `${pts(B(2).pts)}: petikan khusus, tetapi “pathos” dan “emotional” menerangkan sedikit`)}
      ${draft(B(3).text, `${pts(B(3).pts)}: satu pilihan dikaitkan dengan tujuan, dalam rangkaian penaakulan`)}
      ${draft(B(4).text, `${pts(B(4).pts)}: pilihan diterangkan melalui butiran dan urutannya, dan dipautkan kepada dakwaan seterusnya`)}
      <p>Dua catatan daripada rubrik. Tulisan dengan kesilapan tatabahasa atau mekanikal yang mengganggu komunikasi tidak boleh memperoleh markah keempat. Dan markah keempat memerlukan beberapa pilihan, tetapi ia boleh jadi beberapa contoh pilihan yang sama, jika setiap satu menambah kepada tujuan.</p>
      <p>Rajah membina perenggan itu blok demi blok: ulangan kelabu, ringkasan, petikan merah, penjelasan, ikatan biru kepada tujuan, pautan biru ke hadapan. Lajur merah mengira markah.</p>`,
    cam: { target: [ST.bands - 0.4, 1.4, 0], az: -8, el: 26, dist: 40 }, lit: 'para', look: {}, scene: 'bands',
    fig: "Satu perenggan, lima jalur",
  },
  {
    kicker: "S2 · baris rubrik C", title: "Baris C: kecanggihan", sub: "kerumitan, konteks, dan gaya yang jelas",
    body: `
      <p class="lede">Baris C ialah satu markah, bagi respons yang “demonstrates sophistication of thought and/or a complex understanding of the rhetorical situation.”</p>
      <p>Rubrik menamakan tiga cara untuk memperolehnya:</p>
      <ol>
        <li>menerangkan kepentingan atau kerelevanan pilihan retorik penulis, memandangkan situasi retorik;</li>
        <li>menerangkan tujuan atau fungsi kerumitan atau ketegangan dalam petikan;</li>
        <li>menggunakan gaya yang konsisten jelas dan meyakinkan.</li>
      </ol>
      <p>Ia tidak diberikan kepada esei yang hanya membuat isyarat. Pembukaan yang meluas (“Since the beginning of time…”) tidak dikira. Begitu juga sindiran kepada pandangan lain (“While some may argue…”), pilihan yang diperiksa satu demi satu tanpa hubungannya, kerumitan yang dipermudah secara berlebihan, atau bahasa berbelit yang tidak membantu analisis. Kecanggihan itu mesti menjadi sebahagian daripada hujah, bukan sekadar frasa atau rujukan.</p>
      <p>Petikan Roosevelt mempunyai <b>ketegangan</b> yang sebenar. Beliau mesti mengakui “${M.TENSION.candor}” tanpa menyuburkan ketakutan yang disebutnya musuh sebenar negara. Beliau menyelesaikannya dengan satu dakwaan, bahawa kesusahan itu “comes from ${M.TENSION.hinge}”: berita buruk itu juga berita baik, kerana kegagalan manusia boleh dibaiki oleh manusia. Esei yang menerangkan bagaimana pilihan-pilihan itu bersama-sama mengekalkan keseimbangan itu telah melakukan dua perkara pertama dalam senarai.</p>
      <p>Konteks yang lebih luas membantu apabila ia menerangkan sesuatu pilihan. Petikan itu menyediakan permintaan yang dibuat Roosevelt menjelang akhir ucapan, untuk “${M.LATER.power}”. Pendengar yang telah menerima bahawa krisis itu satu kecemasan yang disebabkan oleh manusia bersedia untuk memberikan kuasa itu.</p>
      <p>Gaya ialah laluan yang paling sukar dirancang. Kata kerja yang tepat dan ayat yang jelas yang membawa analisis lebih bernilai daripada perbendaharaan kata pinjaman.</p>
      <p>Dalam rajah, keterusterangan dan keyakinan tergantung pada satu alang. Ia bergoyang, kemudian menjadi mendatar pada engselnya, bercahaya merah: “${M.TENSION.hinge}.”</p>`,
    cam: { target: [ST.tension, 2.4, 0], az: -6, el: 14, dist: 36 }, lit: 'fulcrum', look: {}, scene: 'tension',
    fig: "Satu ketegangan, dipegang",
  },
  {
    kicker: "S2 · pengenalan dan kesimpulan", title: "Pengenalan dan kesimpulan", sub: "membingkai analisis, kemudian meluaskannya",
    body: `
      <p class="lede">Pengenalan meletakkan petikan dalam situasinya dan menyatakan tesis. Kesimpulan menyatakan mengapa pilihan itu penting.</p>
      <p>Satu <b>pengenalan</b> memperkenalkan subjek dan penulis kepada khalayak, boleh mengemukakan tesis, dan boleh mengorientasikan pembaca dengan konteks. Dalam Soalan 2 itu bermaksud dua atau tiga ayat, bukan satu perenggan sejarah:</p>
      <ol>
        <li>situasi, daripada latar belakang dan petikan: siapa, bila, kepada siapa, di bawah tekanan apa;</li>
        <li>apa yang menjadikan tugasan itu sukar (di sini: khalayak pernah mendengar janji sebelum ini);</li>
        <li>tesis.</li>
      </ol>
      <p>Elakkan pembukaan yang boleh memulakan mana-mana esei: takrifan kamus, “Throughout history…”, “In this essay I will…”.</p>
      <p>Satu <b>kesimpulan</b> membawa hujah ke penghujung yang padu. Ia boleh menerangkan kepentingan hujah dalam konteks yang lebih luas, membuat kaitan, atau menerangkan implikasi. Ringkasan perenggan isi anda tidak menambah apa-apa yang belum dibaca pembaca. Gunakan kesimpulan untuk berundur: apakah yang dicapai oleh pilihan itu bersama-sama, dan mengapa situasi ini memerlukannya? Di situlah selalunya idea Baris C disempurnakan.</p>
      ${draft(ESSAY[0].text, "pengenalan esei contoh (ditulis untuk Atlas)")}
      <p>Pengenalan contoh itu memberikan tarikh, keadaan khalayak dan kesukaran dalam dua ayat, kemudian tesisnya. Kesimpulannya, pada halaman seterusnya, menerangkan ketegangan yang diselesaikan oleh pilihan itu.</p>
      <p>Rajah mengangkat perenggan esei contoh satu demi satu. Pengenalan dan kesimpulan membingkai isi, dan benang-benangnya juga sampai kembali ke petikan.</p>`,
    cam: { target: [ST.essay + 1.4, 0.4, 0], az: -8, el: 48, dist: 58 }, lit: 'frame', look: {}, scene: 'essay',
    fig: "Bingkai di sekeliling isi",
  },
  {
    kicker: "S2 · petikan", title: "Petikan", sub: "Roosevelt, 1933: satu gesaan, dan teksnya",
    body: `
      <p class="lede">Here is a full Question 2 task for this chapter. The prompt is written for Atlas; the passage is the opening of Roosevelt’s first inaugural address, ${M.WORDS} words in ${M.PARAS} paragraphs, numbered by sentence.</p>
      ${prompt}
      ${passage}
      <p style="font: 12px var(--mono); color: var(--muted)">Franklin D. Roosevelt, First Inaugural Address, March 4, 1933, from Inaugural Addresses of the Presidents of the United States (Senate Document 101-10), via the Avalon Project, Yale Law School.</p>
      <p>Before you read the sample essay, try it yourself: read the passage twice, mark three choices, and write a thesis.</p>`,
    cam: { target: [ST.strip + 1.8, 0.2, 0], az: 0, el: 62, dist: 66 }, lit: 'choice', look: {}, scene: 'strip',
    fig: "Petikan, baris demi baris",
  },
  {
    kicker: "S2 · esei contoh", title: "Satu esei contoh", sub: "petikan Roosevelt, dianalisis",
    body: `
      <p class="lede">A full response to the prompt on the previous page, written for Atlas: ${M.ESSAY_WORDS} words, an introduction, three body paragraphs that follow the passage’s movement, and a conclusion.</p>
      ${ESSAY.map(p => `<p style="font: 17px/1.5 var(--serif); color: var(--strong)">${p.text}</p>`).join('')}
      <p style="font: 11px var(--mono); color: var(--muted)">sample essay written for Atlas</p>
      <p>Notice what each body paragraph does first: it states a claim about what Roosevelt does (“begins by promising candor,” “turns to its cause,” “widens the blame into a moral lesson”). The quotations are short and inside the essay’s own sentences. Every paragraph ends by saying what the choice does for his purpose with his audience.</p>
      <p>In the figure each paragraph in turn lifts off the stack, and its threads run back to the sentences it quotes.</p>`,
    cam: { target: [ST.essay + 0.2, 0.4, 0], az: -4, el: 52, dist: 60 }, lit: 'body', look: {}, scene: 'essay',
    fig: "Setiap petikan mempunyai benang",
  },
  {
    kicker: "S2 · contoh dimarkahkan", title: "Contoh itu, dimarkahkan", sub: `baris demi baris: ${SCORE.map(r => r.pts).join(' + ')} = ${M.TOTAL}`,
    body: `
      <p class="lede">Contoh itu memperoleh ${M.TOTAL} daripada ${EXAM.points} markah. Inilah sebabnya, baris demi baris, dalam istilah rubrik.</p>
      ${tbl(['row', 'points', 'why'], SCORE.map(r => [r.row, `${r.pts} of ${ROWS.find(x => x.key === r.row).max}`, r.why]))}
      <p><b>Baris A.</b> Ayat terakhir pengenalan menamakan dua pilihan (mengakui kerugian, mengalihkan puncanya daripada alam kepada ahli perbankan), tujuannya (krisis yang “can correct” oleh khalayak) dan respons yang dicarinya (sokongan untuk “action, and action now”). Ia boleh dipertahankan daripada petikan dan tidak mengulang gesaan.</p>
      <p><b>Baris B.</b> Setiap dakwaan mempunyai bukti khusus: senarai kerugian sebanyak ${M.LOSSES} klausa, “plague of locusts,” “money changers.” Ulasannya konsisten: setiap petikan diikuti oleh apa yang dilakukannya (“rules out” bencana alam, “separates himself from the optimists”) dan mengapa itu penting kepada khalayak ini. Perenggan isi membentuk rangkaian penaakulan, kerana setiap satu bermula daripada yang sebelumnya (“Having admitted the damage…”, “Roosevelt then widens the blame…”). Beberapa pilihan diterangkan, jadi markah keempat diperoleh.</p>
      <p><b>Baris C.</b> Kesimpulan menerangkan ketegangan dalam petikan, kejujuran berbanding jaminan, dan bagaimana pilihan itu menyelesaikannya. Idea itu bukan hiasan penutup: perenggan isi membinanya, daripada keterusterangan kepada kesalahan kepada pemulihan.</p>
      <p>Apakah yang akan menurunkannya? Gantikan ulasan dengan label (“This is a metaphor”) dan Baris B jatuh kepada 1 atau 2. Buang ketegangan dalam kesimpulan dan Baris C mungkin hilang, walaupun Baris A dan B masih memperoleh markah.</p>
      <p>Rajah menjatuhkan enam markah ke dalam barisnya.</p>`,
    cam: { target: [ST.score + 0.4, 0.4, 0], az: -6, el: 46, dist: 42 }, lit: 'rowB', look: {}, scene: 'score',
    fig: "Enam markah, baris demi baris",
  },
  {
    kicker: "S2 · perangkap", title: "Perangkap lazim", sub: "dan pembetulan bagi setiap satu",
    body: `
      <p class="lede">Kebanyakan markah rendah dalam Soalan 2 berpunca daripada beberapa tabiat. Setiap satu kelihatan seperti analisis tetapi bukan.</p>
      ${tbl(['trap', 'fix'], TRAPS.map(t => [t.name, t.fix]))}
      <ul>
        <li><b>Hanyut ke ringkasan</b>: perenggan yang menceritakan semula petikan mengikut urutan (“Then he says…”) tanpa menyatakan apa yang dilakukan oleh bahagian yang diceritakan itu. Mulakan setiap perenggan isi dengan kata kerja bagi pilihan penulis.</li>
        <li><b>Memburu peranti</b>: tiga perenggan tentang tiga istilah. Pemeriksa memberi ganjaran kepada fungsi sesuatu pilihan, bukan namanya.</li>
        <li><b>Kesan yang generik</b>: “makes the reader think,” “grabs attention,” “creates an emotional appeal.” Namakan khalayak dan apa yang pilihan itu buat mereka percaya atau lakukan.</li>
        <li><b>Petikan yang dijatuhkan</b>: satu ayat petikan diletakkan tanpa apa-apa daripada anda di sekelilingnya. Semat beberapa patah perkataan.</li>
        <li><b>Esei daya tarik</b>: satu perenggan bagi setiap ethos, pathos dan logos. Daya tarik ialah kesan pilihan, bukan rancangan untuk esei.</li>
        <li>Juga: berhujah sama ada penulis betul (Soalan 2 bertanya bagaimana petikan berfungsi, bukan sama ada anda bersetuju); mengabaikan baris latar belakang; dan kehabisan masa sebelum perenggan terakhir. Esei yang siap dengan tiga perenggan isi yang pendek lebih baik daripada esei tidak siap dengan perenggan pertama yang panjang.</li>
      </ul>
      <p>Rajah menyusun rangkaian penaakulan sebagai batu lompatan dari petikan ke tesis. Satu demi satu, batu perangkap bertukar merah dan tenggelam.</p>`,
    cam: { target: [ST.traps, 0.6, 0], az: -6, el: 26, dist: 42 }, lit: 'trap', look: {}, scene: 'traps',
    fig: "Batu yang kelihatan seperti langkah",
  },
];

// live state for plates: the beat each scene is on
const ch = s => CHOICES[M.beat(s, 'strip', CHOICES.length).k];
const band = s => BANDS[M.beat(s, 'bands', BANDS.length).k];
const th = s => THESES[M.beat(s, 'thesis', 3).k];
const ep = s => ESSAY[M.beat(s, 'essay', ESSAY.length).k];
const tr = s => TRAPS[M.beat(s, 'traps', TRAPS.length).k];

export const PLATES = {
  passage: { text: `Permulaan ucapan perasmian pertama Roosevelt: ${M.WORDS} patah perkataan dalam ${SENT.length} ayat dan ${M.PARAS} perenggan, dibentangkan baris demi baris. Setiap palang kelabu ialah bahagian satu baris teks.`, facts: () => [['delivered', "4 Mac 1933"], ['length', `${M.WORDS} words`], ["Petikan Soalan 2", `${EXAM.words[0]}–${EXAM.words[1]} patah perkataan`]] },
  choice: { text: "Pilihan yang kini diserlahkan: apa yang dilakukan Roosevelt, dan perkataan yang melakukannya.", facts: s => { const c = ch(s); return [['sentence', `${c.n}`], ["Roosevelt", c.name], ["perkataan", `“${c.quote}”`], ['why', c.why]]; } },
  purpose: { text: "Tujuan: apa yang penulis harap capai. Setiap pilihan dalam esei anda dikaitkan dengannya.", facts: () => [['Roosevelt’s', M.SITUATION.purpose]] },
  audience: { text: "Khalayak: pendengar yang kepercayaan, ketakutan dan keperluannya difikirkan oleh penulis.", facts: () => [['Roosevelt’s', M.SITUATION.audience]] },
  promptcard: { text: "Kad gesaan. Ayat tugasan dan lima titik peluru sama setiap tahun; slot dalam kurungan, penulis dan mesej, berubah.", facts: () => [['task', "analyze the rhetorical choices"], ['changes', "latar belakang, penulis, mesej"]] },
  background: { text: "Baris latar belakang: siapa, bila, kepada siapa dan pada majlis apa. Ia ialah situasi retorik, diberikan kepada anda sebelum petikan.", facts: s => { const k = Math.min(M.FACTS.length - 1, Math.floor((M.U(s, 'prompt') - 0.06) / 0.16)); return M.FACTS.map((f, i) => [f.name, i <= k ? f.val : '…']); } },
  situationboard: { text: "Situasi retorik, diisi daripada latar belakang sebelum anda membaca petikan.", facts: () => M.FACTS.map(f => [f.name, f.val]) },
  context: { text: "Konteks: masa, tempat dan majlis teks itu ditulis atau disampaikan.", facts: () => [["Roosevelt", M.SITUATION.context]] },
  writer: { text: "Penulis: siapa yang bercakap, dan dari kedudukan apa. Roosevelt bercakap sebagai presiden baharu, pada hari beliau memegang jawatan.", facts: () => [["Roosevelt", M.SITUATION.writer]] },
  exigence: { text: "Exigence: apa yang mendorong penulis menulis, dan menulis sekarang.", facts: () => [["Roosevelt", M.SITUATION.exigence]] },
  crowd: { text: "Khalayak: kepercayaan, nilai, keperluan dan latar belakang, yang dikongsi dan yang peribadi, yang dijawab oleh pilihan penulis.", facts: () => [["Roosevelt", M.SITUATION.audience]] },
  message: { text: "Mesej: apa yang dikatakan teks kepada khalayaknya.", facts: () => [["Roosevelt", "krisis itu nyata, dibuat manusia, dan boleh dipulihkan melalui tindakan"]] },
  aim: { text: "Tujuan: apa yang penulis harap teks itu capai. Sesebuah teks mungkin mempunyai lebih daripada satu.", facts: () => [["Roosevelt", M.SITUATION.purpose]] },
  posts: { text: "Perkara yang menjadi sandaran tesis Baris A: sekurang-kurangnya satu pilihan retorik yang dibuat penulis, dan tujuan atau kesan yang dilayaninya.", facts: () => [["memperoleh markah", "a defensible thesis that analyzes the writer’s rhetorical choices"]] },
  thesisplank: { text: "Tesis yang kini diuji terhadap rubrik.", facts: s => { const t = th(s); return [['thesis', t.text], ["Baris A", t.ok ? "1 markah" : "0 markah"], ["kerana ia", t.why]]; } },
  movements: { text: "Pergerakan petikan: lima peringkat, mengikut urutan. Esei boleh mengikutinya, satu perenggan bagi setiap peringkat.", facts: () => MOVES.map(m => [`sentences ${range(m)}`, m.name]) },
  bodies: { text: "Tiga perenggan isi dan ayat yang dipetik oleh setiap satu.", facts: s => { const w = M.orgW(M.U(s, 'organize')), o = w < 0.5 ? BODIES.movement : BODIES.choice; return [['organized', w < 0.5 ? "mengikut pergerakan" : "mengikut pilihan"], ...o.map((b, i) => [`paragraph ${i + 1}`, `${b.name}: ayat ${b.s.join(', ')}`])]; } },
  sentence: { text: "Ayat anda. Perkataan anda membuat dakwaan dan ulasan; petikan berada di dalamnya.", facts: () => [["perkataan anda", "dakwaan dan ulasan"], ["milik penulis", "beberapa patah, dipetik dengan tepat"]] },
  embed: { text: "Petikan pendek yang tersemat dalam ayat anda: hanya perkataan yang pilihannya akan anda terangkan.", facts: () => [['quoted', `“${M.EMBED.quote}”`], ['from', `sentence ${M.EMBED.n}`], ['length', `${M.EMBED_WORDS} words`]] },
  blockquote: { text: "Petikan yang dijatuhkan: bahagian panjang petikan tanpa apa-apa daripada anda di sekelilingnya. Ia mengambil ruang yang diperlukan ulasan.", facts: () => [['instead', "petik beberapa patah perkataan, dan terangkannya"]] },
  cchoice: { text: `${CHAIN[0].name}: ${CHAIN[0].ask}`, facts: () => [["Roosevelt", CHAIN[0].ex]] },
  ceffect: { text: `${CHAIN[1].name}: ${CHAIN[1].ask}`, facts: () => [["Roosevelt", CHAIN[1].ex]] },
  cpurpose: { text: `${CHAIN[2].name}: ${CHAIN[2].ask}`, facts: () => [["Roosevelt", CHAIN[2].ex]] },
  caudience: { text: `${CHAIN[3].name}: ${CHAIN[3].ask}`, facts: () => [["Roosevelt", CHAIN[3].ex]] },
  gauge: { text: "Baris B: bukti dan ulasan, dimarkahkan 0 hingga 4 untuk keseluruhan esei.", facts: s => [["perenggan ini", pts(band(s).pts)]] },
  para: { text: "Perenggan pada jalur yang kini ditunjukkan, dibina daripada apa yang dikandunginya.", facts: s => { const b = band(s); return [['band', pts(b.pts)], ['text', b.text]]; } },
  fulcrum: { text: `Engsel petikan itu: kesusahan datang daripada “${M.TENSION.hinge}.” Krisis yang disebabkan manusia boleh dipulihkan oleh manusia.`, facts: () => [['sentence', '13'], ['resolves', "keterusterangan berbanding keyakinan"]] },
  beam: { text: "Ketegangan yang mesti dipegang Roosevelt: jujur tentang krisis, tanpa menyuburkan ketakutan.", facts: () => [["Baris C", "menerangkan tujuan atau fungsi kerumitan atau ketegangan dalam petikan"]] },
  candor: { text: `Keterusterangan: “Only a foolish optimist can deny ${M.TENSION.candor}.”`, facts: () => [['sentence', '12'], ['also', "senarai kerugian, ayat 10"]] },
  confidence: { text: `Keyakinan: “${M.TENSION.hope}.”`, facts: () => [['sentence', '5'], ['also', "“This great Nation will endure,” ayat 4"]] },
  essaystrip: { text: "Petikan, kecil: setiap benang daripada esei berakhir pada ayat yang dipetiknya.", facts: s => [["kini dipetik", `sentences ${ep(s).s.join(', ')}`]] },
  frame: { text: "Pengenalan dan kesimpulan: situasi dan tesis di satu hujung, kepentingan di hujung yang lain.", facts: () => [['introduction', "situasi, kesukaran, tesis"], ['conclusion', "ketegangan yang diselesaikan oleh pilihan itu"]] },
  body: { text: "Perenggan isi: satu dakwaan tentang satu peringkat petikan bagi setiap satu, dengan bukti dan ulasannya.", facts: s => { const p = ep(s); return [['paragraph', p.key], ["memetik ayat", p.s.join(', ')]]; } },
  rowA: { text: "Baris A, tesis: 0 atau 1.", facts: () => [["contoh itu", `${SCORE[0].pts}: ${SCORE[0].why}`]] },
  rowB: { text: "Baris B, bukti dan ulasan: 0 hingga 4.", facts: () => [["contoh itu", `${SCORE[1].pts}: ${SCORE[1].why}`]] },
  rowC: { text: "Baris C, kecanggihan: 0 atau 1.", facts: () => [["contoh itu", `${SCORE[2].pts}: ${SCORE[2].why}`]] },
  path: { text: "Rangkaian penaakulan: dakwaan yang membawa, satu demi satu, dari petikan ke tesis.", facts: () => [["setiap langkah", "satu dakwaan, buktinya, ulasannya"]] },
  trap: { text: "Satu perangkap: langkah yang kelihatan seperti analisis tetapi bukan.", facts: s => { const t = tr(s); return [['trap', t.name], ['fix', t.fix]]; } },
};
