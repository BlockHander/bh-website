// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the College Board's own words (AP Art and Design
// Course and Exam Description, effective Fall 2026). Students, works, questions and viewers are hypothetical.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const P = M.PATH, Q = M.QS, T = M.QS[M.TOP];
const rankTable = `<table class="data"><tr><th>peringkat</th><th>pertanyaan</th><th>penilaian</th><th>total</th></tr>${M.ORDER.map((i, r) => `<tr><td>${r + 1}</td><td>${Q[i].q}</td><td>${Q[i].r.join(' + ')}</td><td>${Q[i].pot}</td></tr>`).join('')}</table>`;
const pathTable = `<table class="data"><tr><th>karya</th><th>bukaan</th><th>pertanyaan yang muncul</th></tr>${P.map((w, k) => `<tr><td>${k + 1}</td><td>${pc(M.removed(w.v))}</td><td>${w.q}</td></tr>`).join('')}</table>`;
const tradTable = `<table class="data"><tr><th>tradisi</th><th>cara pembuatan</th><th>karya siswa</th></tr>${M.TRAD.map(d => `<tr><td>${d.name}</td><td>${d.how}</td><td>${d.rel}: ${d.why}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Penyelidikan dan investigasi", sub: "pertanyaan, dokumentasi, konteks, dan tradisi",
    body: `
      <p class="lede">Setiap portofolio AP 3-D bermula dari sesuatu yang membuat siswa bertanya-tanya. College Board menyebut rasa ingin tahu itu <b>inquiry</b> (penyelidikan), dan karya yang digerakkannya <b>sustained investigation</b>.</p>
      ${q(`Inquiry: ${M.TERMS.inquiry}`, "CED, AP Art and Design Rubric Terminology")}
      <p>Gambar menunjukkan satu alur penyelidikan seorang siswa rekaan. Karya pertama adalah balok padat dan sebuah pertanyaan: bagaimana jika ia dibuka? Setiap jawaban memunculkan pertanyaan baru, dan setiap karya baru membuka balok lebih lebar, dari ${pc(M.removed(P[0].v))} hingga ${pc(M.removed(P[P.length - 1].v))} dari mukanya. Benang merah adalah penyelidikan: ia menembus setiap karya dan mengikatnya menjadi satu investigasi.</p>
      <p>Bab ini adalah Big Idea 1, <b>Investigate materials, processes, and ideas</b>, beserta awal Big Idea 2: bagaimana pengalaman menjadi pertanyaan yang didokumentasikan; mengapa tema bukan penyelidikan; cara menyusun dan memeringkat pertanyaan; bagaimana penyelidikan memandu latihan, eksperimen, dan revisi; bagaimana konteks membentuk tafsir; cara mengaitkan karya dengan tradisi seni dan desain; cara memilih bahan, proses, dan gagasan; serta cara menilai karya dengan umpan balik.</p>
      <p>Semua ini bukan ujian tulis. Inilah cara Sustained Investigation (${M.SI.images} gambar) dibuat, dan baris A rubriknya, Inquiry, menilainya.</p>`,
    cam: { target: [ST.path, 1.6, 0], az: -50, el: 16, dist: 54 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Satu penyelidikan melalui enam karya",
  },
  {
    kicker: '4.1', title: "Pengalaman memicu pertanyaan", sub: "apa yang melandasi mengapa, bagaimana, dan apa yang dibuat seniman",
    body: `
      <p class="lede">Penyelidikan dimulai sebelum membuat apa pun: dengan sesuatu yang kamu alami, yang diperhatikan cukup dekat untuk ditanyakan.</p>
      ${q("An experience is an event or occurrence. Experiences include interacting with actual surroundings; imagining abstract and fictional concepts; communication; and research. Reflecting on experiences often sparks questions and inspires investigation.", 'CED')}
      <p>Dalam gambar, bentuk merah adalah pengalamannya: ${M.EXPERIENCE}. Memegangnya memunculkan pertanyaan yang bisa dikerjakan seorang pematung: mengapa lubang membuat batu berat tampak lebih ringan? Bagaimana jika balok sengaja dikikis hingga terbuka? Pertanyaan semacam inilah awal alur penyelidikan di pembuka bab.</p>
      <ul>
        <li><b>Lingkungan nyata</b>: sebuah perjalanan, bangunan yang kamu lewati tiap hari, alat dapur, cara nenekmu melipat kain.</li>
        <li><b>Imajinasi</b>: makhluk, tempat yang tak mungkin ada, gagasan abstrak seperti berat atau ketiadaan.</li>
        <li><b>Komunikasi</b>: percakapan, cerita, pesan, kritik.</li>
        <li><b>Riset</b>: membaca, mengunjungi museum, berbincang dengan pakar bidang lain.</li>
      </ul>
      <p>CED jelas soal sumbernya: siswa ‘should formulate their inquiry based on their own experiences and ideas.’ Penyelidikan yang dipinjam dari daftar tugas tidak punya pengalaman di baliknya, dan biasanya terlihat.</p>`,
    cam: { target: [ST.doc, 1.8, 0.4], az: -10, el: 16, dist: 38 }, lit: 'experience', look: {}, scene: 'doc',
    fig: "Sebuah pengalaman",
  },
  {
    kicker: '4.2', title: "Dokumentasi", sub: "mencatat informasi, sehingga menjadi sumber",
    body: `
      <p class="lede">Pengalaman yang tidak dicatat akan memudar. Mendokumentasikannya mengubahnya menjadi bahan yang bisa kamu kunjungi kembali, bandingkan, dan kembangkan.</p>
      ${q("Documentation is recording information. Documentation takes many formats, including images (e.g., drawings, photos, diagrams, videos), samples of materials, models, verbal description, and sound.", 'CED')}
      <p>Dalam gambar, batu didokumentasikan dengan ${M.FORMATS.length} cara, satu per satu (biru): ${M.FORMATS.join(', ')}. Lalu catatan-catatan itu menumpuk menjadi satu. CED mengulang satu kalimat untuk setiap jenis dokumentasi: ia ‘becomes a resource for the artist/designer’, dan ‘can be shared with viewers; it can be presented as a work and/or as part of a sustained investigation.’</p>
      <p>Bagi siswa 3-D ini praktis: model tanah liat cepat mencatat bentuk lebih baik daripada sketsa; foto batu dari tiga sisi mencatat kedalamannya; sampel permukaan yang aus mencatat teksturnya. Dokumentasi proses bisa termasuk di antara ${M.SI.images} gambar Sustained Investigation.</p>
      <p>Tiga istilah lagi dari tujuan pembelajaran yang sama:</p>
      ${q("Viewers are people who look at a work of art or design (the artist or designer who made the work is also a viewer).", 'CED')}
      ${q("Interpretation is understanding based on personal experiences and perspectives.", 'CED')}
      ${q("Feedback is information about how someone responds to a work of art or design.", 'CED')}`,
    cam: { target: [ST.doc, 1.4, 0], az: 12, el: 24, dist: 46 }, lit: 'docs', look: {}, scene: 'doc',
    fig: "Enam cara mencatatnya",
  },
  {
    kicker: "SI", title: "Penyelidikan, bukan tema", sub: "aturan keputusan pertama baris A",
    body: `
      <p class="lede">Cara paling umum kehilangan nilai baris A adalah menyebut pokok bahasan alih-alih mengajukan pertanyaan yang mendorong penemuan.</p>
      ${q(`Does the written evidence identify an inquiry by describing discovery and exploration? (${M.NOT_INQUIRY})`, "Rubrik Sustained Investigation, baris A, aturan keputusan")}
      <p>Jika jawabannya tidak, baris A bernilai 1 poin, seperti apa pun rupa karyanya. Istilah rubrik membuat batasnya jelas: <b>tema (theme)</b> adalah ‘${M.TERMS.theme}’; <b>eksplorasi (exploration)</b> adalah ‘${M.TERMS.exploration}’.</p>
      <p>Dalam gambar (kedua deret rekaan), deret biru adalah tema, ‘${M.THEME.name}’: ${M.THEME.works.join(', ')}. Masing-masing tentang keseimbangan, tetapi tak satu pun berasal dari yang sebelumnya; urutannya bisa diacak. Deret merah adalah penyelidikan: ‘${M.INQ.q}’ Setiap karya menjawabnya dengan bertumpu pada yang lebih sedikit, dari ${pc(M.INQ.contact[0])} alasnya hingga ${pc(M.INQ.contact[M.INQ.contact.length - 1])}, dan masing-masing condong lebih jauh dari sebelumnya. Urutannya penting, karena tiap karya adalah hasil belajar siswa dari karya sebelumnya.</p>
      <ul>
        <li>Tema: ‘Penyelidikan saya tentang alam.’ Penyelidikan: ‘Bagaimana bentuk yang dibangun dari daun bisa mempertahankan bentuknya saat daun mengering?’</li>
        <li>Tema: ‘Identitas.’ Penyelidikan: ‘Bagaimana jika potret dibuat hanya dari benda yang dibawa seseorang setiap hari?’</li>
      </ul>
      <p>Prompt pertama baris A, kata demi kata (maksimum ${M.SI.prompt} karakter, termasuk spasi):</p>
      ${q(M.PROMPT1, "Sustained Investigation, writing prompt 1")}`,
    cam: { target: [ST.theme, 1.6, 0], az: -6, el: 30, dist: 56 }, lit: 'inquiryrow', look: {}, scene: 'theme',
    fig: "Tema, dan penyelidikan",
  },
  {
    kicker: '4.4', title: "Menyusun dan memeringkat pertanyaan", sub: "bagaimana jika, bagaimana, mengapa: dan mana yang paling banyak menyimpan penemuan",
    body: `
      <p class="lede">A good inquiry is usually chosen, not found: write many questions, sort them, and keep the one with the most room to grow.</p>
      <p>The CED lists ways to identify an inquiry. Among them:</p>
      <ul>
        <li>‘Open-ended queries that begin with what if, how, why’</li>
        <li>‘Organizing questions by grouping similar ones together’</li>
        <li>‘Evaluating and ranking questions according to their potential for discovery’</li>
        <li>‘Exchanging constructive feedback about clarity and the potential for each other’s questions to inspire in-depth investigation over time’</li>
      </ul>
      <p>In the figure, a hypothetical student writes ${Q.length} questions about shelter. They are grouped by how they open (${M.STEMS.map(s => `‘${s}’`).join(', ')}), then three classmates rate each one’s potential, 1 to 5, and the totals rank them:</p>
      ${rankTable}
      <p>‘${T.q}’ ranks first with ${T.pot} of ${3 * 5}: it can be answered many ways, in many materials, and each answer suggests the next. ‘${Q[3].q}’ ranks last: it has one answer, a technique, and when it is solved the investigation is over.</p>`,
    cam: { target: [ST.rank, 2.2, 0], az: -4, el: 14, dist: 46 }, lit: 'chosen', look: {}, scene: 'rank',
    fig: "Pertanyaan, dikelompokkan dan diperingkat",
  },
  {
    kicker: '4.5', title: "Bagaimana penyelidikan memandu investigasi", sub: "bertanya, berlatih, bereksperimen, merevisi, belajar",
    body: `
      <p class="lede">An inquiry earns its place by steering the work: deciding what you try next, what you change, and what you ask after.</p>
      ${q("A sustained investigation through art and design is an inquiry-based, in-depth study of materials, processes, and ideas done over time. … A question is words used to find information. Questions can be as simple as asking who, what, when, where, why, how, what if, and why not.", 'CED')}
      ${q("Sustained investigation is guided by questions or inquiry. It involves research: discovering or verifying information.", 'CED')}
      <p>In the figure, the inquiry (red) travels round the stations: ${M.STATIONS.join(', ')}. Each time round the center work gains a course, and each station leaves a record (blue). The CED names what to record: ‘questions, lines of inquiry, investigative processes (e.g., practice, experimentation, revision), and outcomes (e.g., learning about materials, processes, and ideas and asking more questions).’</p>
      <p>Row A’s top score turns on exactly this: ‘The inquiry guides the development of the sustained investigation.’ The rubric defines <b>guides</b>: ‘${M.TERMS.guides}.’ Visible change is the test: a reader should see each work answer something.</p>
      <p>Research counts too, and it need not be about art. Research can be indirect (‘examining how a designer’s work shows evidence of inquiry’) or direct, ‘for example, talking with a physicist about questions they asked and how they investigated those questions.’</p>`,
    cam: { target: [ST.cycle, 1.4, 0], az: -8, el: 30, dist: 46 }, lit: 'token', look: {}, scene: 'cycle',
    fig: "Penyelidikan memimpin, putaran demi putaran",
  },
  {
    kicker: '4.6', title: "Pertanyaan disempurnakan", sub: "setiap karya menjawab satu pertanyaan dan mengajukan yang berikutnya",
    body: `
      <p class="lede">Penyelidikan dirumuskan di awal, tetapi tidak tetap: investigasi mengubahnya.</p>
      ${q("Questions are continually formulated, documented (visually and with writing), developed, and evaluated throughout a sustained investigation. Investigation and making often inspire more questions. Learning and discovery during the investigation can lead to refinement of questions.", 'CED')}
      <p>Halaman portofolio CED mengatakan hal yang sama: penyelidikan ‘is typically formulated at the beginning of portfolio development’ dan harus ‘further developed by students throughout the sustained investigation.’</p>
      <p>Enam karya di pembuka bab (rekaan), dengan bagian muka tiap balok yang terbuka dan pertanyaan yang ditinggalkan masing-masing:</p>
      ${pathTable}
      <p>Bacalah kolom terakhir dari atas ke bawah: pertanyaan pertama tentang sebuah objek (balok), yang terakhir tentang sebuah hubungan (rangka dan rongga). Pergeseran itulah penemuan investigasi, dan itulah yang diminta prompt 1 untuk kamu jelaskan: bagaimana kamu mengembangkan dan menyempurnakan penyelidikan. Dalam gambar, pertanyaan di atas karya berubah saat tiap karya naik.</p>`,
    cam: { target: [ST.path + 1.0, 1.6, 0], az: 48, el: 14, dist: 54 }, lit: 'works', look: {}, scene: 'path',
    fig: "Pertanyaan disempurnakan, karya demi karya",
  },
  {
    kicker: '4.7', title: "Konteks", sub: "kapan, di mana, bagaimana, mengapa, dan oleh siapa",
    body: `
      <p class="lede">Patung tidak pernah dilihat sendirian. Di mana ia berdiri, seberapa besar, dan siapa yang membuatnya untuk siapa, semuanya mengubah maknanya.</p>
      ${q("Konteks adalah informasi tentang kapan, di mana, bagaimana, mengapa, dan oleh siapa sebuah karya dibuat dan dilihat. Konteks memengaruhi cara karya ditafsirkan oleh pembuatnya dan oleh penonton.", 'CED')}
      <p>Dalam gambar (rekaan), lengkung yang sama (merah) dilihat dua kali. Di atas alas di galeri, berukuran kecil, ia terbaca sebagai ‘${M.CTX[0].reads[0]}’ atau ‘${M.CTX[0].reads[1]}’. Di luar ruangan dengan ukuran ${M.CTX[1].scale} kali lipat, ${M.CTX[1].where.replace(/^outdoors in a park, /, '')}, ia menjadi ‘${M.CTX[1].reads[0]}’: penonton berjalan melaluinya. Tidak ada yang berubah pada bentuknya; konteksnya (biru) yang berubah.</p>
      <ul>
        <li><b>Kapan</b> dan <b>di mana</b>: tahun, tempat dibuat, dan tempat dipamerkan.</li>
        <li><b>Bagaimana</b>: bahan dan proses, serta skala dan latar yang dihasilkannya.</li>
        <li><b>Mengapa</b> dan <b>oleh siapa</b>: tujuan pembuat, dan untuk siapa karya dibuat.</li>
      </ul>
      <p>Untuk karya 3-D, konteks mencakup ruang di sekelilingnya: alas memisahkan karya untuk dipandang; lantai atau tanah menempatkannya di antara para penonton.</p>`,
    cam: { target: [ST.context, 2.4, 0], az: -14, el: 14, dist: 50 }, lit: 'work', look: {}, scene: 'context',
    fig: "Satu karya, dua konteks",
  },
  {
    kicker: '4.8', title: "Penonton dan tafsir", sub: "apa yang dibawa orang ke sebuah karya, dan cara mengetahuinya",
    body: `
      <p class="lede">Viewers do not read a work the way its maker intended. They read it through themselves.</p>
      ${q("The materials, processes, and ideas used to make a work of art or design influence the artist or designer making the work, and these components influence viewer interpretations. People associate what they perceive in a work with their own experiences, affecting their interpretation.", 'CED')}
      <p>In the figure, each viewer (blue) brings a reading. None of them is wrong; each is evidence of what the work does.</p>
      ${q("By investigating how viewers interpret art and design based on materials, processes, and ideas, artists and designers can develop understanding of how people respond to work, including work that they make.", 'CED')}
      <p>So ask. The CED’s example is a sculptor’s: ‘talking with viewers to learn how they interpret a specific material used in a sculpture’. Say a hypothetical student builds a nest of rusted wire and hears ‘abandoned’ from three viewers out of four, though she meant ‘protected’. She can keep the wire and change the form, or keep the form and change the material: either way the next work is guided by what she learned, and the conversation is documentation.</p>
      <p>Remember: the maker is a viewer too. Coming back to your own work after a week is one of the simplest ways to see it as others do.</p>`,
    cam: { target: [ST.context, 1.4, 1.2], az: 18, el: 20, dist: 40 }, lit: 'viewers', look: {}, scene: 'context',
    fig: "Apa yang dibawa penonton",
  },
  {
    kicker: '4.9', title: "Tradisi seni dan desain", sub: "membandingkan, lalu menyelaraskan atau menantang",
    body: `
      <p class="lede">Every way of making form has a history. Knowing it lets you choose your place in it.</p>
      ${q("Artists and designers make work in the context of art and design traditions established throughout history by diverse cultures around the world.", 'CED')}
      <p>Artists connect their work with traditions ‘by comparing materials, processes, and ideas they use with those used by artists and designers who work in different contexts, from the artist or designer working next to them to prehistoric cave painters.’</p>
      <p>In the figure, a hypothetical student’s open coils (red) are compared with four generic traditions, one at a time:</p>
      ${tradTable}
      ${q("When artists and designers relate their work to art and design traditions, they can decide whether to align with or challenge those traditions. Documenting influences of art and design traditions on work can demonstrate integrity by acknowledging references and influences.", 'CED')}
      <p>The comparison is not a history report. Its use is decisions: the student keeps the coil’s ring-on-ring building, and rejects the vessel’s closed wall, because her inquiry is about the space inside.</p>`,
    cam: { target: [ST.trad, 1.6, 0.4], az: -6, el: 28, dist: 56 }, lit: 'compare', look: {}, scene: 'trad',
    fig: "Menyelaraskan, atau menantang",
  },
  {
    kicker: '4.10', title: "Memilih bahan, proses, dan gagasan", sub: "bawaan dan tafsiran; satu pilihan mengarah ke pilihan berikutnya",
    body: `
      <p class="lede">Choosing a material is never only a practical choice: what it is, and what it means, come with it.</p>
      ${q("Selection can be spontaneous, open to experimentation and discovery, or strategic, focused on a question, hypothesis, or goal. Artists and designers consider inherent (observable, physical) and interpreted (determined by context, including personal and cultural perspectives of the artist/designer and viewers) attributes.", 'CED')}
      <p>In the figure, a material is picked (red) and its attributes appear: wire is <b>inherently</b> ${M.PICKS[0].inherent}; it is <b>interpreted</b> as ${M.PICKS[0].interpreted}. Then it raises questions about the other two rows (blue), as the CED describes: ‘selecting a material to investigate can lead to questions about processes: how can the material be used? and ideas: what concepts and connotations are associated with the material?’</p>
      <p>Even this small table of ${M.SEL.materials.length} materials, ${M.SEL.processes.length} processes and ${M.SEL.ideas.length} ideas gives ${M.SEL.materials.length} × ${M.SEL.processes.length} × ${M.SEL.ideas.length} = ${M.COMBOS} combinations. An inquiry is what narrows them: wire, bent, about tension; paper, folded, about shelter.</p>
      ${q("Investigating materials, processes, and ideas beyond those traditionally used to make art and design can expand possibilities for thinking and making.", 'CED')}
      <p>Record the choices and the reasons: they are the raw material of the Materials (${M.SI.materials} characters) and Processes (${M.SI.processes} characters) fields for each Sustained Investigation image.</p>`,
    cam: { target: [ST.select, 0.8, 0], az: -4, el: 38, dist: 46 }, lit: 'pick', look: {}, scene: 'select',
    fig: "Sebuah pilihan, dan pertanyaan yang dimunculkannya",
  },
  {
    kicker: '4.11', title: "Evaluasi, kritik, dan umpan balik", sub: "komponen, hubungan, dan bukti visual",
    body: `
      <p class="lede">Evaluation is not ‘do I like it’. It is comparing the work with criteria, using what can be seen in it.</p>
      ${q("Works of art and design can be interpreted through the process of evaluation: using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work.", 'CED')}
      <p>The figure runs the CED’s method on a hypothetical work: ${M.EVAL.join(' → ')}.</p>
      <ul>
        <li>Identify the <b>${M.COMP.join(', ')}</b> individually (red), pointing to visual evidence for each.</li>
        <li>Look at their connections: ${M.COMP.length} components make ${M.LINKS} pairs. Are the relationships clear and strong? ‘Do additional viewers interpret the relationships similarly?’</li>
        <li>Consider ‘how connections among the components could be strengthened to show synthesis: integration or coalescence of materials, processes, and ideas.’</li>
      </ul>
      <p>In the critique, ${M.VIEWERS} classmates point to the same weak connection (blue): the ring floats apart from the rest. The revision brings it to rest on the upright, and the connection is strengthened.</p>
      ${q("Evaluative decisions about relationships of materials, processes, and ideas of a work, whether made by the artist/designer or a viewer, should be supported by visual evidence within the work.", 'CED')}
      <p>Evaluation can be informal, as you work, or formal, ‘with feedback from peer reviews, group critique, a teacher, mentor, or client’. The portfolio rubric scores the same relationships: row C asks whether visual relationships among materials, processes and ideas are evident and demonstrate synthesis.</p>`,
    cam: { target: [ST.evaluate, 2.4, 0], az: -10, el: 18, dist: 40 }, lit: 'links', look: {}, scene: 'evaluate',
    fig: "Mengevaluasi hubungan-hubungannya",
  },
  {
    kicker: '4.12', title: "Penyelidikan dan investigasi, ringkasannya", sub: "studi mendalam berbasis penyelidikan sepanjang waktu",
    body: `
      <p class="lede">An investigation is a chain: experience, question, work, what you learned, the next question.</p>
      <ul>
        <li><b>Experiences</b>: events, surroundings, imagination, communication, research. Reflecting on them sparks questions.</li>
        <li><b>Documentation</b>: images, samples, models, verbal description, sound. It becomes a resource and can be part of the investigation.</li>
        <li><b>Inquiry, not theme</b> (row A): ‘${M.NOT_INQUIRY}’ An inquiry describes discovery and exploration.</li>
        <li><b>Questions</b>: open-ended (what if, how, why), grouped, ranked by potential for discovery, refined as you learn.</li>
        <li><b>Guiding</b> (row A at 3 points): the inquiry leads making and results in visible change.</li>
        <li><b>Context and interpretation</b>: when, where, how, why, by whom; viewers read through their own experiences, so ask them.</li>
        <li><b>Traditions</b>: compare materials, processes and ideas; align or challenge; acknowledge influences.</li>
        <li><b>Selection</b>: inherent and interpreted attributes; one choice raises questions about the others.</li>
        <li><b>Evaluation</b>: components, connections, synthesis, all supported by visual evidence.</li>
      </ul>
      <p>The figure returns to the opener’s six works. Next chapter: how the ${M.SI.images} images and two ${M.SI.prompt}-character prompts of the Sustained Investigation are scored.</p>`,
    cam: { target: [ST.path, 1.4, 0], az: -32, el: 28, dist: 60 }, lit: 'thread', look: {}, scene: 'path',
    fig: "Seluruh investigasi",
  },
];

// the breakdown for each assembly: what it is, and live facts
const rk = s => M.rankStep(M.U(s, 'rank')), pk = s => M.PICKS[M.turn(s, 'select', M.PICKS.length).k], tr = s => M.TRAD[M.turn(s, 'trad', M.TRAD.length).k];
export const PLATES = {
  floor: { text: "Enam alas berderet: urutan karya adalah urutan investigasi.", facts: () => [['works', `${P.length}`]] },
  works: { text: "Enam karya rekaan, masing-masing sebuah balok dengan bukaan persegi; setiap bukaan lebih lebar daripada sebelumnya.", facts: s => { const k = M.pathK(M.U(s, 'path')); return [['work', `${k + 1} of ${P.length}`], ['opened', pc(M.removed(P[k].v))], ["pertanyaannya", P[k].q]]; } },
  thread: { text: "Penyelidikan: proses bertanya yang disengaja yang memandu eksplorasi dan penemuan sepanjang waktu. Ia melintasi setiap karya.", facts: s => [["sedang ditanya", P[M.pathK(M.U(s, 'path'))].q]] },
  table: { text: "Meja kerja: tempat catatan sebuah pengalaman disimpan dan dikunjungi kembali.", facts: () => [['records', `${M.FORMATS.length}`]] },
  experience: { text: 'An experience: an event or occurrence. Here, a stone worn through by water, found on a walk; hypothetical.', facts: () => [['kinds', "lingkungan, imajinasi, komunikasi, riset"]] },
  docs: { text: 'Documentation: recording information. It becomes a resource and can be shared with viewers.', facts: s => { const n = Math.min(Math.floor(M.docAt(M.U(s, 'doc')).n), M.FORMATS.length); return [['recorded', `${n} of ${M.FORMATS.length}`], ['formats', M.FORMATS.join(', ')]]; } },
  plinths: { text: "Dua deret berisi empat alas: tema di belakang, penyelidikan di depan.", facts: () => [["karya per deret", '4']] },
  themerow: { text: `Sebuah tema: ‘${M.THEME.name}’. Empat karya tentang satu pokok, tanpa urutan yang perlu. Tema saja bukan penyelidikan.`, facts: () => [['works', M.THEME.works.join(', ')], ["baris A", "1 poin jika tidak ada penyelidikan yang teridentifikasi"]] },
  inquiryrow: { text: `Sebuah penyelidikan: ‘${M.INQ.q}’ Setiap karya menjawabnya dengan dasar yang makin sedikit bersentuhan, dan condong lebih jauh.`, facts: () => [["dasar yang bersentuhan", M.INQ.contact.map(pc).join(' → ')]] },
  rankfloor: { text: "Tempat pertanyaan dipilah.", facts: () => [['questions', `${Q.length}`]] },
  cards: { text: 'Six questions from a hypothetical student, about shelter, each beginning with what if, how or why.', facts: s => [['now', rk(s)]] },
  chosen: { text: "Pertanyaan dengan peringkat tertinggi menurut potensi penemuannya: ia memandu investigasi.", facts: () => [['question', T.q], ['ratings', `${T.r.join(' + ')} = ${T.pot}`]] },
  ranks: { text: "Setiap kolom adalah penilaian tiga teman sekelas yang dijumlahkan: potensi penemuan pertanyaan itu.", facts: () => M.ORDER.map((i, r) => [`${r + 1}`, `${Q[i].pot}: ${Q[i].short}`]) },
  ring: { text: 'The stations of an investigation: questions, practice, experimentation, revision, and outcomes that raise more questions.', facts: s => { const c = M.cycleAt(s); return [['station', M.STATIONS[c.k]], ["putaran", `${c.lap + 1} of ${M.LAPS}`]]; } },
  growing: { text: "Karya, berubah setiap putaran: perubahan yang terlihat adalah cara rubrik melihat penyelidikan yang memandu.", facts: s => { const c = M.cycleAt(s); return [['courses', `${Math.min(c.lap + (c.x >= 3.6 ? 1 : 0), M.LAPS)}`]]; } },
  token: { text: "Penyelidikan, memimpin investigasi dari stasiun ke stasiun.", facts: s => [['at', M.STATIONS[M.cycleAt(s).k]]] },
  record: { text: "Catatan yang ditinggalkan di setiap stasiun: dokumentasi menjadi sumber bagi seniman.", facts: () => [["per putaran", `${M.STATIONS.length}`]] },
  context: { text: "Konteks: kapan, di mana, bagaimana, mengapa, dan oleh siapa sebuah karya dibuat dan dilihat.", facts: s => [['now', M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1].where]] },
  work: { text: "Satu lengkung rekaan, tidak berubah: hanya latar dan ukurannya yang berbeda.", facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['scale', `×${c.scale}`], ['viewed', c.where]]; } },
  viewers: { text: 'Viewers associate what they perceive with their own experiences. Their readings are evidence of what the work does.', facts: s => { const c = M.CTX[M.ctxW(M.U(s, 'context')) < 0.5 ? 0 : 1]; return [['readings', c.reads.map(r => `‘${r}’`).join(', ')]]; } },
  traditions: { text: "Empat tradisi umum dalam membentuk wujud, masing-masing dipraktikkan banyak budaya dan zaman.", facts: () => M.TRAD.map(d => [d.name, d.how]) },
  mine: { text: "Karya seorang siswa rekaan: lilitan terbuka yang ditahan terpisah pada tiga batang, sehingga ruang di dalam menjadi bagian dari wujud.", facts: () => [['built', "cincin demi cincin, tidak ada yang dibuang"]] },
  compare: { text: 'A comparison of materials, processes and ideas, which lets the student decide to align with or challenge a tradition.', facts: s => { const d = tr(s); return [['with', d.name], ['decision', d.rel], ['why', d.why]]; } },
  studiotable: { text: "Meja studio yang ditata dalam tiga baris: bahan, proses, dan gagasan.", facts: () => [['combinations', `${M.COMBOS}`]] },
  samples: { text: "Sampel bahan. Masing-masing punya sifat bawaan (teramati, fisik) dan sifat tafsiran (ditentukan konteks).", facts: () => [['materials', M.SEL.materials.join(', ')]] },
  processes: { text: "Proses: tindakan dan keputusan yang dipakai untuk membuat karya.", facts: () => [['processes', M.SEL.processes.join(', ')]] },
  ideas: { text: "Gagasan: konsep yang dipakai untuk membuat karya, terlihat secara visual atau dalam tulisan.", facts: () => [['ideas', M.SEL.ideas.join(', ')]] },
  pick: { text: 'A selection. Choosing one component leads to questions about the others.', facts: s => { const p = pk(s); return [['material', M.SEL.materials[p.m]], ['inherent', p.inherent], ['interpreted', p.interpreted]]; } },
  asks: { text: "Pertanyaan yang dimunculkan sebuah bahan: bagaimana ia dipakai (sebuah proses)? apa konotasinya (sebuah gagasan)?", facts: s => { const p = pk(s); return [['process', M.SEL.processes[p.p]], ['idea', M.SEL.ideas[p.i]]]; } },
  critique: { text: `A group critique: ${M.VIEWERS} classmates give feedback, one formal kind of evaluation.`, facts: s => [['step', M.evalStep(M.U(s, 'evaluate'))]] },
  piece: { text: "Karya rekaan: sebuah lempeng, sebuah tegakan, dan cincin yang mula-mula melayang terpisah dari keduanya.", facts: s => [['ring', M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? "bertumpu pada tegakan" : "melayang terpisah"]] },
  parts3: { text: 'Components, identified individually with visual evidence for each.', facts: () => [['components', M.COMP.join(', ')]] },
  links: { text: "Hubungan antarkomponen. Memperkuat yang lemah membawa karya ke arah sintesis.", facts: s => [['pairs', `${M.LINKS}`], ["yang lemah", M.evalAt(M.U(s, 'evaluate')).rev > 0.5 ? 'strengthened' : "gagasan dan bahan"]] },
};
