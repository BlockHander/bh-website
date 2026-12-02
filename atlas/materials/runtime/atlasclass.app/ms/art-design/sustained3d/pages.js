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
const fieldTable = `<table class="data"><tr><th>ruangan, bagi setiap imej</th><th>had</th><th>imej ${M.EX_I + 1} (hipotetikal)</th></tr>${M.FIELDS.map(([n, max]) => `<tr><td>${n}</td><td>${max} aksara</td><td>${M.EX_LEN[n]}</td></tr>`).join('')}<tr><td>Saiz (tinggi × lebar × dalam)</td><td>dalam inci</td><td>${M.sizeStr(EX)}</td></tr></table>`;
const planTable = `<table class="data"><tr><th></th><th>imej (hipotetikal)</th><th>jenis</th><th>saiz</th></tr>${M.PLAN.map((p, i) => `<tr><td>${i + 1}</td><td>${p.what}</td><td>${p.kind}</td><td>${M.sizeStr(p)}</td></tr>`).join('')}</table>`;
const rowTable = `<table class="data"><tr><th>baris</th><th>kriteria</th><th>kemahiran</th><th>pemberat</th><th>markah</th></tr>${M.ROWS.map(r => `<tr><td>${r.key}</td><td>${r.name}</td><td>${r.skills}</td><td>${pc(r.weight)}</td><td>1–3</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 5", title: "Sustained Investigation", sub: "latihan, eksperimen dan semakan semula, diberi markah",
    body: `
      <p class="lede">Separuh yang lebih besar daripada markah AP Seni dan Reka Bentuk 3-D anda ialah satu penyelidikan panjang yang dilakukan dalam bahan: ${M.N_IMAGES} imej, dibimbing oleh satu soalan yang anda pilih sendiri.</p>
      ${q("Sustained Investigation ialah karya yang disatukan oleh satu inkuiri pembimbing. Ia melibatkan latihan, eksperimen dan semakan semula menggunakan bahan, proses dan idea.", "CED, bahagian Sustained Investigation")}
      <p>Tiada peperiksaan bertulis. Portfolio mempunyai dua bahagian: <b>Sustained Investigation</b> ialah ${pc(M.SHARE.si)} daripada jumlah markah dan <b>Selected Works</b> ${pc(M.SHARE.sw)} (Bab 6). Sustained Investigation meminta ‘15 digital images of works of art and process documentation that demonstrate sustained investigation through practice, experimentation, and revision.’</p>
      <p>Dalam rajah, ${M.N_IMAGES} imej satu penyiasatan rekaan naik satu demi satu, dan benang merah, iaitu inkuiri, melalui setiap satu daripadanya. Sebahagiannya karya siap, sebahagiannya dokumentasi proses (kad biru: ujian, lakaran), dan dua ialah butiran dekat.</p>
      <p>Bab ini merangkumi apa yang perlu diserahkan dan apa yang perlu ditulis bagi setiap imej; maksud <b>latihan</b>, <b>eksperimen</b> dan <b>semakan semula</b>; cara menyusun imej; dua gesaan penulisan; empat baris rubrik dan peraturan keputusannya; dan peraturan tentang kepengarangan dan AI.</p>
      <p>Kerja boleh mengambil masa lebih lama daripada satu tahun persekolahan: CED menyatakan karya portfolio ‘may be produced in art classes or on the student’s own time and may cover a period of time longer than a single school year.’</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: -3, el: 4, dist: 84 }, lit: 'thread', look: {}, scene: 'wall',
    fig: "Lima belas imej, satu inkuiri",
  },
  {
    kicker: "SI", title: "Apa yang perlu diserahkan, dan apa yang perlu ditulis bagi setiap imej", sub: "15 imej; bahan, proses, alat digital, saiz, petikan",
    body: `
      <p class="lede">Bagi Sustained Investigation AP Seni dan Reka Bentuk 3-D, pelajar mesti menyerahkan ${M.N_IMAGES} imej digital yang menunjukkan:</p>
      <ul>
        <li>Sustained investigation melalui latihan, eksperimen dan semakan semula</li>
        <li>Sustained investigation terhadap bahan, proses dan idea</li>
        <li>Sintesis bahan, proses dan idea</li>
        <li>Kemahiran 3-D</li>
      </ul>
      <p>Bagi <b>setiap imej</b> anda mengisi lima ruangan. Had aksara termasuk ruang. Rajah mengisinya untuk imej ${M.EX_I + 1} penyiasatan rekaan itu, dan mengukur karya dengan tiga rod merah:</p>
      ${fieldTable}
      <p>Proses mendapat ruang paling banyak: ${M.FIELDS[1][1]} aksara di sini, berbanding ${M.SW_PROCESSES} dalam Selected Works. Gunakannya untuk menyatakan apa yang anda lakukan dan mengikut susunan apa, dengan nombor di mana ia membantu (berapa unit, sudut apa).</p>
      ${q("Bagi imej yang mendokumentasikan proses atau menunjukkan butiran, pelajar harus memasukkan “N/A” untuk saiz … Bagi karya digital dan maya, pelajar harus memasukkan saiz paparan visual yang dimaksudkan.", "CED, Peperiksaan Portfolio AP Seni dan Reka Bentuk 3-D")}
      <p>Jika anda menggunakan bahan sumber sedia ada, anda mesti mengenal pasti dan memetik sumber itu dalam ruangan bertulis yang sesuai. CED juga meminta ‘Documentation should make clear the student’s role in developing, manipulating, and transforming materials and processes throughout the investigation.’</p>`,
    cam: { target: [ST.fields + 0.5, 3.8, 0], az: -8, el: 8, dist: 60 }, lit: 'card', look: {}, scene: 'fields',
    fig: "Lima ruangan bagi setiap imej",
  },
  {
    kicker: '5.2', title: "Latihan", sub: "bahan, proses atau idea yang sama, berulang kali",
    body: `
      <p class="lede">The first of the three activities the whole section is scored on.</p>
      ${q("Latihan ialah menggunakan bahan, proses atau idea berulang kali dalam tempoh masa. Latihan harus menyokong pembelajaran dan perkembangan.", 'CED')}
      <p>In the figure, a made-up student builds the same coil vessel ${M.WOB.length} times, ${M.COILS} coils each. The newest attempt is red. The coils wander less each time: about ±${M.WOB[0]} mm on the first attempt, ±${M.WOB[M.WOB.length - 1]} mm on the last.</p>
      <p>Practice in 3-D work looks like this: the same joint glued ten times until it holds, a run of cylinders thrown on the wheel, a weld bead laid over and over. On its own it can look like repetition. What makes it evidence is <b>visible change</b>: line the attempts up so a viewer can see the skill develop.</p>
      <p>The CED lists what practice, experimentation and revision can do: ‘Develop understanding of and skills using particular components’, ‘Lead to refinement, distillation, elaboration, and discovery’, and ‘Guide and further investigation, leading to discovery, transformation, and in-depth exploration’.</p>`,
    cam: { target: [ST.practice, 2.4, 0], az: -6, el: 14, dist: 66 }, lit: 'attempt', look: {}, scene: 'practice',
    fig: "Bekas yang sama, lima kali",
  },
  {
    kicker: '5.3', title: "Eksperimen", sub: "bagaimana kalau …?",
    body: `
      <p class="lede">Latihan mengulang; eksperimen mengubah sesuatu untuk mengetahui apa yang berlaku.</p>
      ${q("Eksperimen ialah menguji bahan, proses atau idea. Eksperimen boleh bermula dengan soalan semudah <i>Bagaimana kalau . . . ?</i> Bereksperimen melibatkan mencuba sesuatu yang berbeza. Hasilnya boleh mengejutkan, mencetuskan cara baharu berfikir tentang dan menggunakan komponen.", 'CED')}
      <p>Dalam rajah, form bertindan yang ringkas diuji dalam tiga cara manakala salinan biru, iaitu kawalan, kekal seperti asal:</p>
      <ul>${M.TESTS.map(t => `<li><b>${t.q}</b>${t.key === 'layer' ? " Lapisan merebak berjauhan dan form menjadi set satah terapung." : t.key === 'void' ? " Palam menggelongsor keluar dan ruang tidak ditempati terbuka melalui jisim." : ` Setiap lapisan berpusing sedikit lagi, hingga ${t.deg}° di atas, dan blok menjadi pintalan.`}</li>`).join('')}</ul>
      <p>Ubah satu perkara pada satu masa apabila boleh, supaya anda tahu apa yang menyebabkan hasilnya, dan simpan ujian walaupun ia gagal: ujian yang gagal tetapi membawa arah baharu ialah bukti visual yang kuat. Dalam karya 3-D, eksperimen menguji bahan (form yang sama dalam tanah liat, dawai, kad), proses (diukir dan bukan dibina) atau idea (form yang sama pada skala manusia).</p>`,
    cam: { target: [ST.experiment + 0.2, 2.6, 0], az: -6, el: 14, dist: 66 }, lit: 'tests', look: {}, scene: 'experiment',
    fig: "Bagaimana kalau …?",
  },
  {
    kicker: '5.4', title: "Semakan semula", sub: "menyatukan keadaan sebenar dan keadaan dikehendaki",
    body: `
      <p class="lede">Revision is the third activity: changing a work, or an idea, after looking hard at it.</p>
      ${q("Latihan dan eksperimen sering termasuk semakan semula untuk mengubah suai, menjelaskan atau membayangkan semula karya dan idea. Semakan semula boleh bersifat spontan, perubahan pantas yang dibuat semasa proses kerja. Semakan semula boleh bersifat berkaedah, perubahan kompleks dan besar yang dibuat selepas berhenti untuk menilai karya. Semakan semula sering berdasarkan menyatukan keadaan sebenar dan keadaan dikehendaki sesuatu karya. Ia boleh termasuk mempertimbangkan hubungan bahan, proses dan idea.", 'CED')}
      <p>In the figure, the red stack is the <b>actual state</b> of a work: it leans. The blue ghost is the <b>desired state</b>: the same blocks balanced. First come three <b>spontaneous</b> revisions, small nudges made while working, each closing about ${pc(M.QUICK)} of the gap. Then the work stops to be evaluated, and one <b>methodical</b> revision, a substantial change, brings the two together.</p>
      <p>To show revision in the portfolio, show both states: the version before and the version after, or a process image of the change being made. The CED adds that ‘Feedback on practice, experimentation, and revision can provide insight about the effects of those activities’: a critique is often what starts a methodical revision.</p>`,
    cam: { target: [ST.revise, 3.2, 0], az: -8, el: 10, dist: 46 }, lit: 'actual', look: {}, scene: 'revise',
    fig: "Sebenar, kemudian dikehendaki",
  },
  {
    kicker: '5.5', title: "Bagaimana penyiasatan berkembang merentasi 15 imej", sub: "urutan, dokumentasi proses dan butiran",
    body: `
      <p class="lede">The ${M.N_IMAGES} images are read together, so their order is part of the argument.</p>
      ${q("Tiada susunan yang diwajibkan; imej harus dipersembahkan untuk terbaik menunjukkan sustained investigation melalui latihan, eksperimen dan semakan semula menggunakan bahan, proses dan idea.", "CED, Maklumat tambahan tentang bahagian Sustained Investigation")}
      <p>In the figure, the made-up investigation is laid out in the studio in the order it is submitted: ${M.COUNT.work} works, ${M.COUNT.process} process images (blue) and ${M.COUNT.detail} details (ink lenses). The column grows, twists, leans, is rebalanced and finally hangs from a single wire.</p>
      ${planTable}
      <ul>
        <li><b>Process documentation</b> ‘may include any studies or exploratory materials the student used, provided they clearly demonstrate the student’s authorship and development of ideas, materials, and processes.’ The rubric reads it with the same criteria as finished works.</li>
        <li><b>Details</b> ‘should be submitted only when it is important to see a close-up view of a work as evidence of practice, experimentation, and revision or of skillful synthesis of materials, processes, and ideas.’ Here: the creases, and where the column meets its base.</li>
      </ul>
      <p>The CED says documentation ‘should include visual evidence of practice, experimentation, and revision and of their effects.’ A sequence that shows cause and then effect (the load test, then the stronger column) does that.</p>`,
    cam: { target: [ST.path, 2.6, 0], az: -2, el: 16, dist: 100 }, lit: 'cursor', look: {}, scene: 'path',
    fig: "Penyiasatan, mengikut susunan",
  },
  {
    kicker: '5.6', title: "Gesaan penulisan 1: inkuiri", sub: `${M.PROMPT_MAX} aksara, termasuk ruang`,
    body: `
      <p class="lede">The first of two written responses for the whole section. It feeds row A of the rubric.</p>
      ${q("Identify the inquiry that guided your sustained investigation. Explain how you used tools, research, and experimentation (including digital or AI-assisted ideation, if applicable) to develop and refine this inquiry. If AI tools were used, describe how they expanded your questioning, reflection, or conceptual understanding, not how they generated outcomes. (850 characters maximum, including spaces)", "CED, Writing prompt 1")}
      <p>The rubric defines <b>inquiry</b> as ‘the intentional process of questioning to guide exploration and discovery over time’, and a <b>theme</b> as ‘the subject of a body of work’. A theme (‘nature’, ‘my family’) is not an inquiry. The made-up investigation’s inquiry is a question you can only answer by making things:</p>
      ${q(M.INQUIRY, "penyiasatan contoh (hipotetikal)")}
      <p>The CED suggests you ‘Reflect on the questions or inquiry that were initially formulated, and on how they changed as the sustained investigation took place’ and ‘Use clear, concise words to identify questions or inquiry that guided the work’. The CED notes the inquiry ‘is typically formulated at the beginning of portfolio development’ and based on ‘their own experiences and ideas’.</p>
      <p>In the figure (red meter, one block per ${M.CELL} characters): a first draft of ${P1.draft} characters is ${P1.draft - M.PROMPT_MAX} over the limit, and is cut to ${P1.final}.</p>`,
    cam: { target: [ST.writing, 3.6, 0], az: -4, el: 8, dist: 58 }, lit: 'prompt1', look: {}, scene: 'writing',
    fig: "Gesaan 1, dipotong supaya muat",
  },
  {
    kicker: '5.7', title: "Gesaan penulisan 2: bagaimana ia berkembang", sub: `${M.PROMPT_MAX} aksara, termasuk ruang`,
    body: `
      <p class="lede">The second response explains the development the images show. It feeds row B.</p>
      ${q("Describe ways your sustained investigation developed through practice, experimentation, and revision. Include how you may have used digital tools or AI for ideation, research, experimentation, or revision to support your creative process. Describe how your reflection and decision-making guided these tools, emphasizing authorship and ethical use. (850 characters maximum, including spaces)", "CED, Writing prompt 2")}
      <p>The CED gives a plan for it:</p>
      ${q("Pertimbangkan menulis tentang apa yang dilakukan, bagaimana ia dilakukan (latihan, eksperimen dan semakan semula berhubung soalan), dan mengapa ia dilakukan (untuk menjalankan sustained investigation melalui seni dan reka bentuk)", 'CED')}
      <ul>
        <li>Name the activity: which images are practice, which experiments, which revisions.</li>
        <li>Point at the images by number, so the writing and the visual evidence meet (‘Consider connections between the words within the description and visual evidence’).</li>
        <li>If you used digital tools or AI, say what you decided, not what the tool made.</li>
      </ul>
      <p>‘Responses are not evaluated for correct spelling, grammar, or punctuation.’ They are evaluated for whether they are related to the images and address the prompt.</p>
      <p>In the figure (blue meter): a draft of ${P2.draft} characters, ${P2.draft - M.PROMPT_MAX} over, revised to ${P2.final}.</p>`,
    cam: { target: [ST.writing, 3.0, 0], az: 4, el: 8, dist: 58 }, lit: 'prompt2', look: {}, scene: 'writing',
    fig: "Gesaan 2, dipotong supaya muat",
  },
  {
    kicker: "SI", title: "Baris A: Inkuiri", sub: `${pc(A.weight)} daripada bahagian; bukti bertulis dan visual`,
    body: `
      <p class="lede">Baris A bertanya sama ada terdapat inkuiri sebenar, dan sama ada ia kelihatan dalam karya.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Written evidence does not identify an inquiry.</td><td>Written evidence identifies an inquiry AND Visual evidence demonstrates exploration of the inquiry.</td><td>Written evidence identifies an inquiry, AND Visual evidence demonstrates the inquiry, AND The inquiry guides the development of the sustained investigation.</td></tr></table>
      <p>Peraturan keputusan, dibaca mengikut susunan selepas gesaan 1:</p>
      ${rules(A)}
      ${q("Soalan atau pernyataan yang sekadar mengenal pasti tema atau topik bukanlah inkuiri.", "CED, peraturan keputusan baris A")}
      <p>Dalam rajah, setiap baris rubrik ialah lorong pintu, satu pintu bagi setiap peraturan keputusan. Portfolio rekaan (merah) berjalan di lorong; pada ‘tidak’ pertama palang jatuh merentasi pintu dan portfolio pergi ke markah peraturan itu. Tiga portfolio berjalan bergilir-gilir, berakhir pada 1, 2 dan 3.</p>
      <p>‘Guides’ mempunyai takrifan sendiri: ‘the inquiry leads the process of making works of art and design through directed experimentation, compositional choices, material decisions, or conceptual deepening resulting in visible change’. Perubahan yang kelihatan, merentasi imej, ialah apa yang menaikkan 2 kepada 3.</p>`,
    cam: { target: [ST.rubric, 8.8, 0], az: -3, el: 6, dist: 76 }, lit: 'rowA', look: {}, scene: 'rubric',
    fig: "Baris A: pintu",
  },
  {
    kicker: "SI", title: "Baris B: Latihan, Eksperimen dan Semakan Semula", sub: `${pc(B.weight)} daripada bahagian; bukti bertulis dan visual`,
    body: `
      <p class="lede">Baris B menilai perkembangan itu sendiri: imej, kemudian gesaan 2.</p>
      <table class="data"><tr><th>1</th><th>2</th><th>3</th></tr><tr><td>Visual evidence of practice, experimentation, and revision does not relate to a sustained investigation.</td><td>Visual and written evidence of practice, experimentation, and revision relates to a sustained investigation.</td><td>Visual evidence of practice, experimentation, and revision demonstrates development of the sustained investigation. AND Written evidence describes ways the sustained investigation developed through practice, experimentation, and revision.</td></tr></table>
      <p>Peraturan keputusan:</p>
      ${rules(B)}
      <p>Perhatikan bahawa bukti visual dan bukti bertulis kedua-duanya disemak dua kali. Penulisan yang tidak berkaitan dengan penyiasatan menahan baris pada 1 walaupun imej kuat; dan 3 memerlukan kedua-dua imej yang menunjukkan perkembangan dan penulisan yang menghuraikannya.</p>
      <p>Perkembangan ialah ‘the furthering or advancing of an inquiry in a sustained investigation (through in-depth exploration of materials, processes, and ideas)’. Lima belas karya yang baik yang tidak pernah berubah tidak menunjukkannya.</p>`,
    cam: { target: [ST.rubric, 7.6, 0], az: -3, el: 6, dist: 76 }, lit: 'rowB', look: {}, scene: 'rubric',
    fig: "Baris B: pintu",
  },
  {
    kicker: "SI", title: "Baris C dan D: sintesis dan kemahiran 3-D", sub: `${pc(C.weight)} dan ${pc(D.weight)} daripada bahagian; bukti visual`,
    body: `
      <p class="lede">Dua baris terakhir dibaca daripada imej.</p>
      <p><b>Baris C: Materials, Processes, and Ideas.</b> 1: ‘Little to no evidence of visual relationships among materials, processes, and ideas.’ 2: ‘Visual relationships among materials, processes, and ideas are evident.’ 3: ‘Visual relationships among materials, processes, and ideas are evident and demonstrate synthesis.’</p>
      ${rules(C)}
      ${q("Dalam baris ini, bukti bertulis tidak dinilai tetapi membaca jawapan pelajar boleh memaklumkan bukti hubungan visual.", "CED, peraturan keputusan baris C")}
      <p><b>Sintesis</b> ialah ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result.’ Dalam contoh, proses melipat, kertas dan idea tanpa berat semuanya menunjuk ke arah yang sama.</p>
      <p><b>Baris D: 3-D Skills.</b> 1: ‘Visual evidence of rudimentary and moderate’ skills; 2: ‘moderate and good’; 3: ‘good and advanced’. Perkataan rubrik sendiri: rudimentary ialah ‘emerging or undeveloped’, moderate ‘adequate’, good ‘proficient’, advanced ‘highly developed’.</p>
      ${rules(D)}
      <p>Kemahiran 3-D ialah ‘the application of three-dimensional elements and principles’, senarai Bab 1 dan 2. Dalam rajah, baris C dan D menjalankan portfolio masing-masing melalui pintu masing-masing.</p>`,
    cam: { target: [ST.rubric, 5.0, 0], az: -3, el: 6, dist: 76 }, lit: 'rowC', look: {}, scene: 'rubric',
    fig: "Baris C dan D",
  },
  {
    kicker: "SI", title: "Keempat-empat baris bersama", sub: "masing-masing 1–3, dinilai sendiri, kemudian diberi pemberat",
    body: `
      <p class="lede">Pembaca menilai setiap baris secara berasingan; keempat-empat markah tidak perlu sama.</p>
      ${q("Apabila menggunakan rubrik, nilai setiap baris secara bebas menggunakan kriteria rubrik, peraturan keputusan dan keutamaan bukti.", "CED, rubrik Sustained Investigation, nota penilaian am")}
      <ul>
        <li>‘Portfolios may include both finished works and process documentation; evaluate all images using the same criteria.’</li>
        <li>‘Begin with score point 1 and apply decision rules as written.’</li>
        <li>‘Scores may differ across rows.’</li>
      </ul>
      <p>Baris tidak dikira sama rata. ‘The final score for the Sustained Investigation section is calculated based on the relative weight of each of the four scoring criteria’:</p>
      ${rowTable}
      <p>Baris B dan C membawa ${pc(B.weight + C.weight)} antara keduanya: perkembangan dan sintesis lebih penting daripada pernyataan inkuiri atau kemahiran sahaja. Dalam rajah keempat-empat lorong berjalan serentak, dan portfolio yang sama boleh mendapat markah berbeza dalam baris berbeza.</p>
      <p>College Board tidak menerbitkan bagaimana markah baris dan markah Selected Works bertukar menjadi markah AP akhir 1–5, jadi tiada penukaran diberikan di sini.</p>`,
    cam: { target: [ST.rubric, 6.8, 0], az: 0, el: 4, dist: 82 }, lit: 'sheet', look: {}, scene: 'rubric',
    fig: "Empat baris, empat markah",
  },
  {
    kicker: "SI", title: "Kepengarangan dan dasar AI", sub: "apa yang dibenarkan, apa yang tidak, dan apa yang mesti anda petik",
    body: `
      <p class="lede">Mulai Musim Luruh 2026 rubrik menyatakan dengan jelas di mana AI boleh dan tidak boleh muncul.</p>
      <p><b>Dibenarkan</b>:</p>
      <ul>
        <li>‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision).’</li>
        <li>‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’</li>
      </ul>
      <p><b>Tidak dibenarkan</b>:</p>
      <ul>
        <li>‘Use of generative AI tools to create final submitted artwork is prohibited.’</li>
        <li>Ciri AI generatif yang terbina dalam perisian penyuntingan juga dilarang dalam karya akhir yang diserahkan: sebarang ciri yang menjana atau menyisipkan kandungan baharu dikira generatif.</li>
      </ul>
      <p>Dalam rajah, alat generatif (biru) melawat setiap peringkat awal, dan dihentikan sebelum karya akhir (merah), yang hanya milik pelajar.</p>
      <p><b>Petik dan huraikan.</b> ‘Any use of preexisting source material—including imagery generated by tools or systems—must be cited.’ Kedua-dua gesaan bertanya bagaimana anda menggunakan AI; ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’ Jika imejan AI generatif terdapat dalam karya akhir, pembaca ‘do not credit it as evidence and score only the student-authored portions of the images’; dan ‘Process documentation alone does not establish authorship of the images’.</p>
      <p>Apabila anda menyerahkan, anda mengesahkan:</p>
      ${q("Dengan ini saya mengesahkan bahawa semua karya dalam portfolio ini dihasilkan oleh saya dan imej-imej ini mewakili karya sebenar saya dengan tepat.", "CED, Perjanjian Integriti Artistik Pelajar AP Art and Design")}
      <p>Karya seni yang sama tidak boleh diserahkan untuk lebih daripada satu Peperiksaan Portfolio AP Art and Design, dan menggunakan alat AI generatif untuk karya akhir yang diserahkan ialah salah satu pelanggaran yang boleh menyebabkan College Board membatalkan markah.</p>`,
    cam: { target: [ST.ai, 4.8, 0], az: -4, el: 10, dist: 74 }, lit: 'final', look: {}, scene: 'ai',
    fig: "AI dalam proses, bukan dalam karya",
  },
  {
    kicker: "SI", title: "Sustained Investigation, pada satu halaman", sub: "apa yang perlu dibuat, ditulis dan disemak",
    body: `
      <p class="lede">${M.N_IMAGES} imej, dua gesaan ${M.PROMPT_MAX} aksara, empat baris: ${pc(M.SHARE.si)} daripada portfolio.</p>
      <ul>
        <li><b>Inkuiri</b>: soalan tentang bahan, proses dan idea yang hanya boleh dijawab dengan membuat sesuatu; bukan tema. Lazimnya ditetapkan pada permulaan, diperhalusi sepanjang masa.</li>
        <li><b>Latihan</b> (mengulang), <b>eksperimen</b> (bagaimana kalau …?), <b>semakan semula</b> (spontan atau berkaedah, daripada keadaan sebenar ke arah yang dikehendaki): jadikan ketiga-tiganya kelihatan.</li>
        <li><b>Imej</b>: karya dan dokumentasi proses, mengikut susunan yang terbaik menunjukkan perkembangan; butiran hanya apabila gambar dekat ialah bukti.</li>
        <li><b>Setiap imej</b>: bahan ${M.FIELDS[0][1]}, proses ${M.FIELDS[1][1]}, alat digital ${M.FIELDS[2][1]}, petikan ${M.FIELDS[3][1]} aksara; saiz t × l × d dalam inci, atau N/A untuk imej proses dan butiran.</li>
        <li><b>Gesaan 1</b> mengenal pasti inkuiri (baris A); <b>gesaan 2</b> menghuraikan perkembangan (baris B).</li>
        <li><b>Rubrik</b>: A ${pc(A.weight)}, B ${pc(B.weight)}, C ${pc(C.weight)}, D ${pc(D.weight)}; setiap baris 1–3, dinilai secara bebas bermula dari mata markah 1.</li>
        <li><b>Kepengarangan</b>: tiada AI generatif dalam karya akhir; petik semua bahan sedia ada, termasuk imejan AI, dan ubahnya secara nyata.</li>
      </ul>
      <p>Karya dimuat naik melalui AP Digital Portfolio, yang dibuka pada bulan Ogos setiap tahun. Fotografkan setiap karya dalam cahaya yang baik, fokus, pada latar belakang polos: CED memberi amaran bahawa imej yang ‘unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success’. Tarikh akhir 2027 ialah ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 6.6, 0], az: 3, el: 4, dist: 84 }, lit: 'images', look: {}, scene: 'wall',
    fig: "Keseluruhan penyiasatan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const wallK = s => M.wallCount(M.U(s, 'wall'));
const rub = (s, row) => { const { k, u } = M.rubAt(s); return M.tokenAt(row, k, u); };
const rowPlate = row => ({ text: `Baris ${row.key}, ${row.name}: satu pintu bagi setiap peraturan keputusan. Pada ‘tidak’ pertama portfolio mengambil markah peraturan itu; melalui setiap pintu, 3.`, facts: s => { const t = rub(s, row); return [['weight', pc(row.weight)], ['skills', row.skills], ["portfolio ini", t.drop > 0.9 ? `${t.sc}` : "berjalan melalui peraturan"]]; } });
export const PLATES = {
  wall: { text: "Bahagian Sustained Investigation: 15 imej digital, dibaca bersama.", facts: () => [['images', `${M.N_IMAGES}`], ["bahagian portfolio", pc(M.SHARE.si)], ['prompts', `2, setiap satu ${M.PROMPT_MAX} aksara`]] },
  images: { text: "Imej penyiasatan rekaan: karya, dokumentasi proses (kad biru) dan butiran (kanta dakwat).", facts: s => [["setakat ini", `${wallK(s)} of ${M.N_IMAGES}`], ['works', `${M.COUNT.work}`], ['process', `${M.COUNT.process}`], ['details', `${M.COUNT.detail}`]] },
  thread: { text: "Inkuiri: satu soalan pembimbing yang menyatukan penyiasatan, di sini dilukis sebagai benang melalui setiap imej.", facts: () => [["inkuiri (hipotetikal)", M.INQUIRY]] },
  work: { text: `Imej ${M.EX_I + 1} daripada contoh: ${EX.what}.`, facts: () => [['size', M.sizeStr(EX)], ['materials', M.EXAMPLE['Materials used']]] },
  size: { text: "Saiz: tinggi × lebar × dalam, dalam inci. “N/A” untuk imej proses dan butiran; bagi karya digital atau maya, saiz paparan yang dimaksudkan.", facts: () => [["t × l × d", M.sizeStr(EX)]] },
  card: { text: "Ruangan bertulis bagi setiap imej, dengan hadnya (aksara, termasuk ruang).", facts: s => { const w = M.fieldsU(M.U(s, 'fields')); return M.FIELDS.map(([n, max]) => [n, `${Math.round(M.EX_LEN[n] * w)} / ${max}`]); } },
  attempts: { text: "Percubaan terdahulu pada bekas gelung yang sama: rekod latihan.", facts: () => [["goyangan, pertama hingga terakhir", M.WOB.map(w => `±${w}`).join(', ') + ' mm']] },
  attempt: { text: 'The attempt being built now. Practice is repeatedly using a material, process or idea over time.', facts: s => { const a = M.pracAt(M.U(s, 'practice')); return [['attempt', `${a.k + 1} of ${M.WOB.length}`], ['coils', `${a.coils} of ${M.COILS}`], ['wobble', `±${M.WOB[a.k]} mm`]]; } },
  control: { text: "Kawalan: form yang tidak berubah, supaya setiap ujian boleh dibandingkan dengan tempat ia bermula.", facts: () => [['layers', '6']] },
  tests: { text: 'Three experiments, each testing one change.', facts: s => [['now', M.TESTS[M.testAt(s).k].q]] },
  actual: { text: 'The actual state of the work, being revised toward the desired state.', facts: s => { const u = M.U(s, 'revise'); return [['now', M.reviseStep(u)], ['gap', pc(M.gapOf(u))]]; } },
  desired: { text: "Keadaan dikehendaki: apa yang karya itu dimaksudkan menjadi. Semakan semula menyatukan keadaan sebenar dan dikehendaki.", facts: () => [["perubahan pantas", `menutup ${pc(M.QUICK)} daripada jurang setiap satu`]] },
  floor: { text: "Penyiasatan contoh disusun mengikut susunan imejnya diserahkan. Tiada susunan yang diwajibkan.", facts: () => [['images', `${M.N_IMAGES}`]] },
  works: { text: "Karya: tiang membesar, berpintal, condong, diseimbangkan semula, dan akhirnya tergantung pada satu dawai.", facts: () => [['works', `${M.COUNT.work}`], ['largest', M.sizeStr(M.PLAN[M.N_IMAGES - 1])]] },
  process: { text: "Dokumentasi proses: ujian, lakaran dan kajian yang menunjukkan bagaimana karya berkembang, dan siapa yang membuatnya.", facts: () => [['images', `${M.COUNT.process}`], ['size', 'N/A']] },
  details: { text: "Butiran: gambar dekat, digunakan hanya apabila pandangan dekat itu sendiri ialah bukti.", facts: () => [['images', `${M.COUNT.detail}`], ['size', 'N/A']] },
  cursor: { text: "Imej yang kini dilihat, berjalan mengikut urutan.", facts: s => { const p = M.PLAN[M.pathAt(M.U(s, 'path'))]; return [['image', p.what], ['kind', p.kind], ['size', M.sizeStr(p)]]; } },
  prompt1: { text: "Gesaan penulisan 1: kenal pasti inkuiri dan bagaimana ia dibangunkan dan diperhalusi. Satu blok = 50 aksara.", facts: s => [['now', `${M.charsAt(P1, M.U(s, 'writing'))} characters`], ["draf → akhir", `${P1.draft} → ${P1.final}`]] },
  prompt2: { text: "Gesaan penulisan 2: bagaimana penyiasatan berkembang melalui latihan, eksperimen dan semakan semula.", facts: s => [['now', `${M.charsAt(P2, M.U(s, 'writing'))} characters`], ["draf → akhir", `${P2.draft} → ${P2.final}`]] },
  limit: { text: "Had bagi setiap gesaan, termasuk ruang. Blok dakwat melebihinya tidak akan muat.", facts: () => [['limit', `${M.PROMPT_MAX} characters`]] },
  sheet: { text: "Rubrik Sustained Investigation: empat baris, masing-masing dinilai 1–3 secara bebas, diberi pemberat untuk memberi markah bahagian.", facts: () => M.ROWS.map(r => [`${r.key} ${r.name}`, pc(r.weight)]) },
  rowA: rowPlate(A), rowB: rowPlate(B), rowC: rowPlate(C), rowD: rowPlate(D),
  stages: { text: "Peringkat awal, tempat AI generatif boleh digunakan (dan mesti dipetik dan dihuraikan).", facts: () => [['stages', M.STAGES.join(', ')]] },
  final: { text: "Karya akhir yang diserahkan: hasil pelajar sendiri. AI generatif tidak boleh menghasilkannya, walaupun melalui ciri dalam alat penyuntingan.", facts: () => [['attestation', "semua karya dibuat oleh saya"]] },
  barrier: { text: "Peraturan: penggunaan alat AI generatif untuk menghasilkan karya akhir yang diserahkan adalah dilarang.", facts: () => [["jika ditemui", "tidak dikreditkan; hanya bahagian hasil pelajar dinilai"]] },
  genai: { text: "Alat AI generatif, melawat setiap peringkat awal bergilir-gilir.", facts: s => { const k = M.aiAt(s).k; return [['now', k < M.STAGES.length ? `${M.STAGES[k]}: dibenarkan` : "karya akhir: tidak dibenarkan"]]; } },
};
