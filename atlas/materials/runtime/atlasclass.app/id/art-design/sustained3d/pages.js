// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the AP Art and Design Course and Exam
// Description (effective Fall 2026) in its own words.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const [A, B, C, D] = M.ROWS, P1 = M.DRAFTS[0], P2 = M.DRAFTS[1], EX = M.PLAN[M.EX_I];
const rules = row => `<ul>${row.gates.map((g, i) => `<li>${g.q.replace(/ AND /g, ' <b>and</b> ')} Jika tidak, <b>${g.no}</b>.${i === row.gates.length - 1 ? " Jika ya, <b>3</b>." : ''}</li>`).join('')}</ul>`;
const fieldTable = `<table class="data"><tr><th>kolom, untuk tiap gambar</th><th>batas</th><th>gambar ${M.EX_I + 1} (rekaan)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} karakter</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Size (height × width × depth)</td><td>dalam inci</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>gambar (rekaan)</th><th>jenis</th><th>ukuran</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>baris</th><th>kriteria</th><th>keterampilan</th><th>bobot</th><th>skor</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Sustained Investigation", sub: "latihan, eksperimen, dan revisi, beserta penilaiannya",
    body: `
      <p class="lede">Separuh lebih besar dari skor AP 3-D Art and Design-mu adalah satu riset panjang yang dikerjakan dalam bahan: ${M.N_IMAGES} gambar, dipandu satu pertanyaan yang kamu pilih sendiri.</p>
      ${q("Sustained Investigation is work united by a single guiding inquiry. It involves practice, experimentation, and revision using materials, processes, and ideas.", "CED, Sustained Investigation section")}
      <p>Tidak ada ujian tulis. Portofolio punya dua bagian: <b>Sustained Investigation</b> bernilai ${pc(M.SHARE.si)} dari total skor dan <b>Selected Works</b> ${pc(M.SHARE.sw)} (Bab 6). Sustained Investigation meminta ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>Dalam gambar, ${M.N_IMAGES} gambar dari satu investigasi rekaan naik satu per satu, dan benang merah, yaitu penyelidikan, menembus semuanya. Sebagian adalah karya jadi, sebagian dokumentasi proses (kartu biru: uji coba, sketsa), dan dua adalah detail close-up.</p>
      <p>Bab ini membahas apa yang dikumpulkan dan apa yang ditulis untuk tiap gambar; apa arti <b>latihan</b>, <b>eksperimen</b>, dan <b>revisi</b>; cara mengurutkan gambar; kedua prompt tulisan; keempat baris rubrik beserta aturan keputusannya; serta aturan tentang kepenulisan dan AI.</p>
      <p>Karya bisa memakan waktu lebih dari satu tahun ajaran: CED mengatakan karya portofolio ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "Lima belas gambar, satu inkuiri",
  },
  {
    kicker: "SI", title: "Apa yang dikumpulkan, dan apa yang ditulis untuk tiap gambar", sub: "15 gambar; bahan, proses, alat digital, ukuran, kutipan",
    body: `
      <p class="lede">Untuk Sustained Investigation AP 3-D Art and Design, siswa harus mengumpulkan ${M.N_IMAGES} gambar digital yang menunjukkan:</p>
      <ul>
        <li>Sustained investigation through practice, experimentation, and revision</li>
        <li>Sustained investigation of materials, processes, and ideas</li>
        <li>Synthesis of materials, processes, and ideas</li>
        <li>3-D skills</li>
      </ul>
      <p>Untuk <b>setiap gambar</b> kamu mengisi lima kolom. Batas karakter termasuk spasi. Gambar mengisinya untuk gambar ${M.EX_I + 1} dari investigasi rekaan, dan mengukur karya dengan tiga batang merah:</p>
      ${fieldTable}
      <p>Processes mendapat ruang paling banyak: ${M.FIELDS[1][1]} karakter di sini, dibandingkan ${M.SW_PROCESSES} di Selected Works. Pakai untuk menyatakan apa yang kamu lakukan dan dalam urutan apa, dengan angka bila membantu (berapa unit, berapa sudut).</p>
      ${q("For images that document process or show detail, students should enter “N/A” for size … For digital and virtual work, students should enter the size of the intended visual display.", "CED, AP 3-D Art and Design Portfolio Exam")}
      <p>Jika kamu memakai bahan sumber yang sudah ada, kamu harus mengenali dan mengutip sumber itu dalam kolom tertulis yang sesuai. CED juga meminta bahwa ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "Lima kolom per gambar",
  },
  {
    kicker: '5.2', title: "Latihan", sub: "bahan, proses, atau gagasan yang sama, berulang-ulang",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Practice is repeatedly using a material, process, or idea over a period of time. Practice should support learning and development.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "Bejana yang sama, lima kali",
  },
  {
    kicker: '5.3', title: "Eksperimen", sub: "bagaimana jika …?",
    body: `
      <p class="lede">Latihan mengulang; eksperimen mengubah sesuatu untuk mencari tahu apa yang terjadi.</p>
      ${q("Experimentation is testing a material, process, or idea. An experiment can begin with a question as simple as <i>What if . . . ?</i> Experimenting involves trying something different. Results can be surprising, sparking new ways of thinking about and using components.", 'CED')}
      <p>Dalam gambar, wujud bertumpuk sederhana diuji tiga cara sementara salinan biru, kontrol, tetap seperti semula:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " Lapisan-lapisan merenggang dan wujud menjadi kumpulan bidang yang melayang." : t.key === 'void' ? " Sebuah sumbat meluncur keluar dan ruang kosong terbuka menembus massa." : ` Tiap lapisan berputar sedikit lebih jauh, hingga ${t.deg}° di puncak, dan balok menjadi pilinan.`}</li>`).join('')}</ul>
      <p>Ubah satu hal pada satu waktu bila bisa, agar kamu tahu apa penyebab hasilnya, dan simpan ujinya meski gagal: uji gagal yang membawa arah baru adalah bukti visual yang kuat. Dalam karya 3-D, eksperimen menguji bahan (wujud sama dalam tanah liat, kawat, karton), proses (dipahat, bukan dibangun), atau gagasan (wujud sama pada skala manusia).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "Bagaimana jika …?",
  },
  {
    kicker: '5.4', title: "Revisi", sub: "mempertemukan keadaan sebenarnya dan keadaan yang diinginkan",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Practice and experimentation often include revision to modify, clarify, or reimagine works and ideas. Revision can be spontaneous, quick changes made during the working process. Revision can be methodical, complex, substantial changes made after stopping to evaluate work. Revision is often based on bringing together actual and desired states of work. It can include consideration of relationships of materials, processes, and ideas.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "Sebenarnya, lalu yang diinginkan",
  },
  {
    kicker: '5.5', title: "Bagaimana investigasi berkembang melalui 15 gambar", sub: "urutan, dokumentasi proses, dan detail",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("There is no required order; images should be presented to best demonstrate sustained investigation through practice, experimentation, and revision using materials, processes, and ideas.", "CED, Additional information about the Sustained Investigation section")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "Investigasi, berurutan",
  },
  {
    kicker: '5.6', title: "Writing prompt 1: penyelidikan", sub: `${M.PROMPT_MAX} karakter, termasuk spasi`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "contoh investigasi (rekaan)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "Prompt 1, dipangkas agar pas",
  },
  {
    kicker: '5.7', title: "Writing prompt 2: bagaimana ia berkembang", sub: `${M.PROMPT_MAX} karakter, termasuk spasi`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Consider writing about what was done, how it was done (practice, experimentation, and revision in relation to questions), and why it was done (to conduct a sustained investigation through art and design)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "Prompt 2, dipangkas agar pas",
  },
  {
    kicker: "SI", title: "Baris A: Inkuiri", sub: `${pc(A.weight)} dari bagian ini; bukti tertulis dan visual`,
    body: `
      <p class="lede">Baris A menanyakan apakah ada penyelidikan yang sungguh-sungguh, dan apakah ia terlihat dalam karya.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>Aturan keputusan, dibaca berurutan setelah prompt 1:</p>
      ${rules(A)}
      ${q("Pertanyaan atau pernyataan yang hanya mengidentifikasi tema atau topik bukanlah inkuiri.", "CED, row A decision rules")}
      <p>Dalam gambar, tiap baris rubrik adalah jalur gerbang, satu gerbang per aturan keputusan. Portofolio rekaan (merah) berjalan di jalur itu; pada ‘tidak’ pertama sebuah palang jatuh melintasi gerbang dan portofolio menuju skor aturan itu. Tiga portofolio berjalan bergiliran, berakhir di 1, 2, dan 3.</p>
      <p>‘Guides’ punya definisi sendiri: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. Perubahan yang terlihat, di seluruh gambar, adalah yang menggeser 2 menjadi 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "Baris A: gerbang-gerbangnya",
  },
  {
    kicker: "SI", title: "Baris B: Practice, Experimentation, and Revision", sub: `${pc(B.weight)} dari bagian ini; bukti tertulis dan visual`,
    body: `
      <p class="lede">Baris B menilai perkembangan itu sendiri: gambar, lalu prompt 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>Aturan keputusan:</p>
      ${rules(B)}
      <p>Perhatikan bahwa bukti visual dan tertulis keduanya diperiksa dua kali. Tulisan yang tidak berkaitan dengan investigasi menahan baris pada 1 meski gambarnya kuat; dan 3 membutuhkan gambar yang menunjukkan perkembangan sekaligus tulisan yang menjelaskannya.</p>
      <p>Perkembangan (development) adalah ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Lima belas karya bagus yang tidak pernah berubah tidak menunjukkannya.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "Baris B: gerbang-gerbangnya",
  },
  {
    kicker: "SI", title: "Baris C dan D: sintesis dan keterampilan 3-D", sub: `${pc(C.weight)} dan ${pc(D.weight)} dari bagian ini; bukti visual`,
    body: `
      <p class="lede">Dua baris terakhir dibaca dari gambar.</p>
      <p><b>Baris C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("In this row, written evidence is not scored but reading student responses may inform the evidence of visual relationships.", "CED, row C decision rules")}
      <p><b>Sintesis</b> adalah ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ Dalam contoh, proses melipat, kertas, dan gagasan tentang ketanpa-bobotan semuanya menunjuk ke arah yang sama.</p>
      <p><b>Baris D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. Kata-kata rubrik sendiri: rudimentary adalah ‘emerging or undeveloped’, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’.</p>
      ${rules(D)}
      <p>Keterampilan 3-D adalah ‘the application of three-dimensional elements and principles’, daftar dari Bab 1 dan 2. Dalam gambar, baris C dan D menjalankan portofolionya sendiri melalui gerbangnya sendiri.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "Baris C dan D",
  },
  {
    kicker: "SI", title: "Keempat baris bersama-sama", sub: "masing-masing 1–3, dinilai sendiri, lalu dibobot",
    body: `
      <p class="lede">Penilai menilai tiap baris secara terpisah; keempat skor tidak harus sama.</p>
      ${q("When applying the rubric, score each row independently using the rubric criteria, decision rules, and the preponderance of evidence.", "CED, Sustained Investigation rubric, general scoring notes")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>Baris-baris itu tidak bernilai sama. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>Baris B dan C bersama-sama memikul ${pc(B.weight + C.weight)}: perkembangan dan sintesis lebih penting daripada pernyataan penyelidikan atau keterampilan saja. Dalam gambar keempat jalur berjalan sekaligus, dan portofolio yang sama bisa mendarat pada skor berbeda di baris berbeda.</p>
      <p>College Board tidak mempublikasikan bagaimana skor baris dan skor Selected Works diubah menjadi skor AP akhir 1–5, jadi tidak ada konversi di sini.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "Empat baris, empat skor",
  },
  {
    kicker: "SI", title: "Kepenulisan dan kebijakan AI", sub: "apa yang diizinkan, apa yang tidak, dan apa yang harus dikutip",
    body: `
      <p class="lede">Mulai Musim Gugur 2026 rubrik menyebutkan dengan jelas di mana AI boleh dan tidak boleh muncul.</p>
      <p><b>Diizinkan</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>Tidak diizinkan</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Fitur AI generatif yang tertanam di perangkat lunak penyuntingan juga dilarang dalam karya akhir yang dikumpulkan: fitur apa pun yang menghasilkan atau menyisipkan konten baru dihitung sebagai generatif.</li>
      </ul>
      <p>Dalam gambar, alat generatif (biru) mengunjungi tiap tahap awal, dan dihentikan sebelum karya akhir (merah), yang sepenuhnya milik siswa.</p>
      <p><b>Kutip dan jelaskan.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ Kedua prompt menanyakan bagaimana kamu memakai AI; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ Jika citra AI generatif muncul dalam karya akhir, pembaca ‘do not credit it as evidence and score only the student-authored portions of the images’; dan ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>Saat mengumpulkan, kamu menyatakan:</p>
      ${q("Dengan ini saya menyatakan bahwa semua karya dalam portofolio ini saya kerjakan sendiri dan bahwa gambar-gambar ini secara akurat mewakili karya saya yang sebenarnya.", "CED, AP Art and Design Student Artistic Integrity Agreement")}
      <p>Karya yang sama tidak boleh dikumpulkan untuk lebih dari satu AP Art and Design Portfolio Exam, dan memakai alat AI generatif untuk karya akhir yang dikumpulkan adalah salah satu pelanggaran yang dapat membuat College Board membatalkan skor.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AI dalam proses, bukan dalam karya",
  },
  {
    kicker: "SI", title: "Sustained Investigation, dalam satu halaman", sub: "apa yang dibuat, ditulis, dan diperiksa",
    body: `
      <p class="lede">${M.N_IMAGES} gambar, dua prompt masing-masing ${M.PROMPT_MAX} karakter, empat baris: ${pc(M.SHARE.si)} dari portofolio.</p>
      <ul>
        <li><b>Penyelidikan</b>: pertanyaan tentang bahan, proses, dan gagasan yang hanya bisa dijawab dengan membuat sesuatu; bukan tema. Biasanya ditetapkan di awal, disempurnakan sepanjang jalan.</li>
        <li><b>Latihan</b> (mengulang), <b>eksperimen</b> (bagaimana jika …?), <b>revisi</b> (spontan atau metodis, dari keadaan sebenarnya menuju yang diinginkan): buat ketiganya terlihat.</li>
        <li><b>Gambar</b>: karya dan dokumentasi proses, dalam urutan yang paling baik menunjukkan perkembangan; detail hanya bila close-up itu adalah bukti.</li>
        <li><b>Setiap gambar</b>: materials ${M.FIELDS[0][1]}, processes ${M.FIELDS[1][1]}, digital tools ${M.FIELDS[2][1]}, citation ${M.FIELDS[3][1]} karakter; ukuran t × l × d dalam inci, atau N/A untuk gambar proses dan detail.</li>
        <li><b>Prompt 1</b> mengenali penyelidikan (baris A); <b>prompt 2</b> menjelaskan perkembangan (baris B).</li>
        <li><b>Rubrik</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; tiap baris 1–3, dinilai terpisah mulai dari poin skor 1.</li>
        <li><b>Kepenulisan</b>: tanpa AI generatif dalam karya akhir; kutip semua bahan yang sudah ada, termasuk citra AI, dan ubah secara teramati.</li>
      </ul>
      <p>Karya diunggah melalui AP Digital Portfolio, yang dibuka setiap Agustus. Foto tiap karya dengan cahaya baik, fokus, di latar polos: CED memperingatkan bahwa gambar yang ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. Tenggat 2027 adalah ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "Seluruh investigasi",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Baris ${row.key}, ${row.name}: satu gerbang per aturan keputusan. Pada ‘tidak’ pertama portofolio mendapat skor aturan itu; melewati setiap gerbang, 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["portofolio ini", t.drop > 0.9 ? `${t.sc}` : "menapaki aturan"]]; } });
export const PLATES = {
  wall: { text: "Bagian Sustained Investigation: 15 gambar digital, dibaca bersama.", facts: () => [['images', `${M.N_IMAGES}`], ["bagian dari portofolio", pc(M.SHARE.si)], ['prompts', `2, masing-masing ${M.PROMPT_MAX} karakter`]] },
  images: { text: "Gambar-gambar sebuah investigasi rekaan: karya, dokumentasi proses (kartu biru), dan detail (lensa tinta).", facts: s => [["naik sejauh ini", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "Penyelidikan: satu pertanyaan pemandu yang menyatukan investigasi, di sini digambar sebagai benang melalui setiap gambar.", facts: () => [["penyelidikan (rekaan)", M.INQUIRY]] },
  work: { text: `Gambar ${M.EX_I + 1} dari contoh: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Size: tinggi × lebar × kedalaman, dalam inci. “N/A” untuk gambar proses dan detail; untuk karya digital atau virtual, ukuran tampilan yang dimaksudkan.", facts: () => [["t × l × d", M.sizeStr(EX)]] },
  card: { text: "Kolom tertulis untuk tiap gambar, dengan batasnya (karakter, termasuk spasi).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "Percobaan sebelumnya pada bejana lilit yang sama: catatan latihan.", facts: () => [["goyangan, dari pertama hingga terakhir", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "Kontrol: wujud tak berubah, sehingga tiap uji bisa dibandingkan dengan titik awalnya.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "Keadaan yang diinginkan: apa yang dimaksudkan menjadi karya itu. Revisi mempertemukan keadaan sebenarnya dan yang diinginkan.", facts: () => [["perubahan cepat", `masing-masing menutup ${pc(M.QUICK)} selisih`]] },
  floor: { text: "Investigasi contoh ditata sesuai urutan pengumpulan gambarnya. Tidak ada urutan yang diwajibkan.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "Karya: kolom tumbuh, terpilin, miring, diseimbangkan ulang, dan akhirnya tergantung dari satu kawat.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "Dokumentasi proses: uji coba, sketsa, dan studi yang menunjukkan bagaimana karya berkembang, dan siapa yang membuatnya.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "Detail: close-up, dipakai hanya bila pandangan dekat itu sendiri adalah bukti.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "Gambar yang kini terlihat, menapaki urutan.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "Writing prompt 1: mengenali penyelidikan dan bagaimana ia dikembangkan dan disempurnakan. Satu blok = 50 karakter.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["draf → final", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "Writing prompt 2: bagaimana investigasi berkembang melalui latihan, eksperimen, dan revisi.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["draf → final", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "Batas tiap prompt, termasuk spasi. Blok tinta di luar batas tidak akan muat.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Rubrik Sustained Investigation: empat baris, masing-masing dinilai 1–3 secara terpisah, dibobot untuk menghasilkan skor bagian.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "Tahap awal, tempat AI generatif boleh dipakai (dan harus dikutip serta dijelaskan).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "Karya akhir yang dikumpulkan: buatan siswa. AI generatif tidak boleh membuatnya, bahkan lewat fitur di dalam alat penyuntingan.", facts: () => [['attestation', "semua karya saya kerjakan sendiri"]] },
  barrier: { text: "Aturannya: memakai alat AI generatif untuk membuat karya akhir yang dikumpulkan dilarang.", facts: () => [["jika ditemukan", "tidak diakui; hanya bagian buatan siswa yang dinilai"]] },
  genai: { text: "Alat AI generatif, mengunjungi tiap tahap awal bergiliran.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: diizinkan` : "karya akhir: tidak diizinkan"]]; } },
};
