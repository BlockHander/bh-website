// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number, rule and quotation comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const q = s => `“${s}”`;
const rule = row => tbl(['', "peraturan keputusan (2026-27)", "jika tidak"], M.RULES[row].steps.map((st, i) => [`${i + 1}`, st.q.replace(/ AND /g, ' <b>AND</b> '), `${st.no}`]).concat([['', "setiap jawapan ya", `${M.RULES[row].yes}`]]));
const desc = row => tbl(['score', "rubrik menyatakan"], M.DESC[row].map((d, i) => [`${i + 1}`, d]));
const W = M.WEIGHT, F = M.field;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Penyiasatan berterusan", sub: "inkuiri, latihan, eksperimen dan semakan semula",
    body: `
      <p class="lede">Portfolio AP Seni dan Reka Bentuk 2-D tidak mempunyai peperiksaan bertulis. ${M.SI.share}% daripada skor datang daripada satu bahagian: <b>Sustained Investigation</b> yang terdiri daripada ${M.SI.images} imej, satu tahun berkarya yang dibimbing oleh soalan pilihan anda.</p>
      <p>Rubrik mentakrifkannya: penyiasatan berterusan ialah ${q(`kajian berasaskan inkuiri dan mendalam terhadap bahan, proses dan idea dari semasa ke semasa`)}. CED menamakannya ${q("karya yang disatukan oleh satu inkuiri pembimbing")}. Ia melibatkan latihan, eksperimen dan semakan semula, dan dijangka menunjukkan sintesis bahan, proses dan idea yang mahir.</p>
      <p>Rajah memenuhi dinding dengan ${M.SI.images} imej seorang pelajar hipotesis, mengikut susunan pilihannya. Benang merah ialah inkuirinya: satu soalan yang menyelusuri kesemuanya. Setiap cetakan melapiskan helaian biru lutsinar di atas cakera merah, iaitu waktu dalam sehari ia dibuat; merentasi imej-imej itu, bilangan dan susunan lapisan berubah, kerana itulah yang dikajinya.</p>
      <p>Bab ini mengikuti bahagian itu dari awal hingga akhir: apa yang diminta; bagaimana inkuiri berbeza daripada tema; cara menjana kemungkinan dan menyelidikinya; maksud rubrik tentang latihan, eksperimen dan semakan semula; bagaimana bahan, proses dan idea berkaitan; bagaimana setiap satu daripada empat baris rubrik diskor; tulisan dan medan untuk setiap imej; memetik sumber dan peraturan tentang AI; dan merancang tahun anda. Selected Works, iaitu ${M.SW.share}% lagi, ada dalam Bab 7.</p>
`,
    cam: { target: [ST.wall, 0.2, 0], az: -6, el: 6, dist: 46 }, lit: 'thread', look: { tags: 0 }, scene: 'wall',
    fig: "Lima belas imej, satu inkuiri",
  },
  {
    kicker: '6.1', title: "Apa yang diminta oleh bahagian ini", sub: "15 imej: karya, proses dan perincian",
    body: `
      <p class="lede">Anda menghantar ${M.SI.images} imej digital. Imej-imej itu dinilai bersama, sebagai satu himpunan bukti, bukan satu persatu.</p>
      <p>CED memerlukan ${M.SI.images} imej itu menunjukkan:</p>
      <ul>${M.NEEDS.map(n => `<li>${n}</li>`).join('')}</ul>
      <p>Imej boleh terdiri daripada <b>karya siap</b>, <b>dokumentasi proses</b> (kajian, ujian, karya dalam proses) dan <b>perincian</b>. Imej perincian harus dihantar hanya apabila penting untuk melihat gambar dekat sesebuah karya sebagai bukti latihan, eksperimen dan semakan semula atau sintesis. Imej proses harus memberi gambaran tentang inkuiri, pemikiran dan cara anda berkarya. Garis panduan pemarkahan menyatakan bahawa karya siap dan dokumentasi proses dinilai menggunakan kriteria yang sama.</p>
      <p>Tiada <b>susunan yang diwajibkan</b>. Susun imej untuk menunjukkan perkembangan penyiasatan dengan sebaik-baiknya, dan fikirkan bagaimana ia berkaitan dengan apa yang anda tulis. Dalam rajah, ${M.SI.images} pelajar hipotesis itu ialah ${M.KIND_N('work')} karya, ${M.KIND_N('process')} imej proses dan ${M.KIND_N('detail')} perincian; tanda menunjukkan imej yang saiznya dimasukkan sebagai T/B.</p>
      <p>Apa-apa bentuk 2-D diterima: reka bentuk grafik, pengimejan digital, fotografi, kolaj, reka bentuk fabrik, tenunan, reka bentuk fesyen, ilustrasi fesyen, lukisan dan cetakan antara kemungkinannya, begitu juga imej pegun daripada video atau filem dan imej komposit. Karya boleh datang daripada kelas atau masa lapang anda sendiri, dan boleh merentasi lebih daripada satu tahun persekolahan. Karya daripada bahagian ini juga boleh dihantar dalam Selected Works, tetapi tidak semestinya.</p>
`,
    cam: { target: [ST.wall, 0.6, 0], az: 4, el: 10, dist: 44 }, lit: 'process', look: { tags: 1 }, scene: 'wall',
    fig: "Karya, proses dan satu perincian",
  },
  {
    kicker: '6.2', title: "Inkuiri, bukan tema", sub: "peraturan keputusan pertama rubrik",
    body: `
      <p class="lede">Baris A rubrik bermula dengan satu soalan, dan banyak portfolio berhenti di situ: adakah bukti bertulis mengenal pasti inkuiri <i>dengan menghuraikan penemuan dan penerokaan</i>?</p>
      <p>Rubrik menambah: ${q("Soalan atau pernyataan yang sekadar mengenal pasti tema atau topik bukanlah inkuiri.")} Istilahnya menjadikan perbezaan itu tepat:</p>
      <ul>
        <li><b>Inkuiri</b>: ${q(M.TERMS.inquiry)}.</li>
        <li><b>Tema</b>: ${q(M.TERMS.theme)}.</li>
      </ul>
      <p>Tema menyatakan <i>tentang apa</i> karya itu. Inkuiri menyatakan apa yang akan anda <i>temui</i> melalui berkarya: bahan, proses atau idea mana yang akan anda uji, dan apa yang boleh berubah. Tanda soal tidak menjadikannya inkuiri (${q(M.STATEMENTS[2].text)} hanya menamakan satu tema), dan inkuiri tidak semestinya soalan: satu pernyataan boleh menyatakan apa yang akan diterokai.</p>
      <p>Rajah menyalurkan enam pernyataan hipotesis melalui pintu itu:</p>
      ${tbl(['statement', 'verdict'], M.STATEMENTS.map(s => [s.text, s.inquiry ? "<b>inkuiri</b>" : "tema atau topik"]))}
      <p>Ujiannya bukan cita-cita atau panjang. Inkuiri yang pendek lulus jika ia menghuraikan penemuan dan penerokaan; perenggan yang panjang dan penuh perasaan tentang sesuatu subjek tetap gagal.</p>
`,
    cam: { target: [ST.sort - 1.5, 1.2, 0], az: -4, el: 6, dist: 56 }, lit: 'gate', look: {}, scene: 'sort',
    fig: "Inkuiri, atau tema?",
  },
  {
    kicker: '6.2', title: "Soalan yang berkembang", sub: "merumus dan memperhalusi inkuiri (Kemahiran 1.B, 2.A)",
    body: `
      <p class="lede">Inkuiri lazimnya dirumuskan pada awal pembangunan portfolio, daripada pengalaman dan idea anda sendiri, kemudian dikembangkan sepanjang masa. Soalan sentiasa dirumus, didokumenkan, dikembangkan dan dinilai.</p>
      <p>CED menyenaraikan cara untuk menemuinya: renungkan dokumentasi pengalaman anda; fikirkan karya, pengetahuan, kemahiran, niat dan matlamat yang lalu dan semasa; tanya tentang bahan, proses dan idea; tulis soalan terbuka yang bermula dengan <i>bagaimana jika</i>, <i>bagaimana</i>, <i>mengapa</i>; kumpulkan soalan yang serupa; dan nilai serta kedudukan soalan itu mengikut <b>potensi penemuannya</b>. Bertukar maklum balas dengan rakan sekelas tentang sama ada soalan masing-masing dapat menampung berkarya selama setahun.</p>
      <p>Berkarya kemudian menjawab soalan dan mengubahnya. Dalam rajah, seorang pelajar hipotesis bermula pada ${M.QUESTS[0].when} dengan ${q(M.QUESTS[0].q)} Ujiannya menunjukkan bahawa ${M.QUESTS[0].found}, jadi menjelang ${M.QUESTS[1].when} dia bertanya ${q(M.QUESTS[1].q)} Kritikan menunjukkan bahawa ${M.QUESTS[1].found}, dan menjelang ${M.QUESTS[2].when} soalannya ialah ${q(M.QUESTS[2].q)}</p>
      <p>Setiap versi lebih sempit dan lebih boleh diuji daripada yang sebelumnya, dan setiap perubahan datang daripada sesuatu yang didedahkan oleh karya itu. Jejak itu, yang didokumenkan dalam imej dan tulisan, ialah apa yang dipanggil rubrik sebagai inkuiri yang <b>membimbing</b> penyiasatan: ${q(M.TERMS.guides)}.</p>
`,
    cam: { target: [ST.qtree, 0.6, 0], az: -4, el: 6, dist: 62 }, lit: 'questions', look: {}, scene: 'qtree',
    fig: "Satu soalan, disemak semula melalui berkarya",
  },
  {
    kicker: '6.3', title: "Menjana kemungkinan", sub: 'experience, documentation and feedback',
    body: `
      <p class="lede">The first skill is to generate possibilities for investigation. Possibilities start in experience, and survive by being documented.</p>
      <ul>
        <li>An <b>experience</b> is an event or occurrence: interacting with your actual surroundings, imagining abstract and fictional concepts, communication, and research. Reflecting on experiences often sparks questions.</li>
        <li><b>Documentation</b> is recording information. It takes many formats: ${M.DOC_FORMATS.join(', ')}. It becomes a resource you return to, and it can be shared with viewers or become part of the investigation itself.</li>
        <li><b>Feedback</b> is information about how someone responds to a work, informal or structured, spoken, written or nonverbal. Ideally it is constructive.</li>
      </ul>
      <p>The figure fills a sketchbook page with ${M.THUMBS} thumbnails, each a different arrangement of the same few parts. The student ranks ${M.RANKED.length} by their potential for discovery and enlarges one into a study. Quantity first, then judgment: a page of possibilities gives you something to choose between, and the rejected ones are still documentation.</p>
      <p>Thumbnails, photographs of the places you return to, swatches of a material, a list of what-if questions, a recording of a conversation: all of it can become evidence later. Date it and keep it.</p>`,
    cam: { target: [ST.thumbs - 0.2, 0.4, 0], az: -6, el: 8, dist: 44 }, lit: 'ranked', look: {}, scene: 'thumbs',
    fig: "Sembilan kemungkinan, satu diteruskan",
  },
  {
    kicker: '6.3', title: "Penyelidikan, tradisi dan konteks", sub: "menyiasat bahan, proses dan idea (Kemahiran 1.C–1.E)",
    body: `
      <p class="lede">Investigation includes research: discovering or verifying information. It can confirm your thinking or challenge it.</p>
      <ul>
        <li><b>Indirect and direct research.</b> Research can be indirect, such as examining how a designer’s work shows evidence of inquiry, or direct, such as talking with a physicist about the questions they asked and how they investigated them.</li>
        <li><b>Selecting components</b>. Choosing a material can be spontaneous or strategic. Consider its <b>inherent</b> attributes (observable, physical) and its <b>interpreted</b> ones (determined by context). Selecting one component leads to questions about the others: a material raises questions of process (how can it be used?) and of idea (what concepts and connotations go with it?).</li>
        <li><b>Context</b> is information about when, where, how, why and by whom a work was made and viewed. It affects how the maker and viewers interpret the work.</li>
        <li><b>Traditions.</b> Comparing your materials, processes and ideas with those of artists and designers in other contexts reveals what is distinctive about each. Knowing a tradition lets you decide whether to align with it or challenge it, and documenting its influence demonstrates integrity by acknowledging your references.</li>
        <li><b>Interpretation</b> is understanding based on personal experiences and perspectives. Viewers associate what they see with their own experiences, so asking them what they see is research too.</li>
      </ul>
      <p>In the figure, three kinds of research feed one material, ${M.MATERIAL.name}. Inherent: ${M.MATERIAL.inherent.join(', ')}. Interpreted: ${M.MATERIAL.interpreted.join(', ')}. Choosing it at once raises a question of process and a question of idea.</p>`,
    cam: { target: [ST.select, 0.4, 0], az: -4, el: 6, dist: 60 }, lit: 'material', look: {}, scene: 'select',
    fig: "Satu bahan, tiga sumber, dua soalan",
  },
  {
    kicker: '6.4', title: "Latihan, eksperimen, semakan semula", sub: "tiga perkataan rubrik, ditakrifkan",
    body: `
      <p class="lede">Baris B diskor berdasarkan latihan, eksperimen dan semakan semula, dan rubrik mentakrifkan setiap satunya. Gunakan perkataannya dengan tepat apabila anda menulis.</p>
      ${tbl(['term', "istilah rubrik", "dalam rajah"], [["<b>Latihan</b>", q(M.TERMS.practice), `satu kajian garisan dicuba ${M.PRACTICE_N} kali; garisan semakin mantap`], ["<b>Eksperimen</b>", q(M.TERMS.experimentation), "satu motif, satu pemboleh ubah diubah bagi setiap jubin"], ["<b>Semakan semula</b>", q(M.TERMS.revision), "satu cetakan diubah selepas berhenti untuk menilainya"]])}
      <p>CED menambah perincian. Latihan harus menyokong pembelajaran dan perkembangan. Eksperimen boleh bermula dengan soalan semudah <i>Bagaimana jika…?</i>; ia melibatkan mencuba sesuatu yang berbeza, dan hasilnya boleh mengejutkan. Semakan semula boleh spontan (perubahan pantas semasa berkarya) atau sistematik (perubahan besar selepas berhenti untuk menilai), dan ia sering berdasarkan menyatukan <b>keadaan sebenar dan keadaan yang diingini</b> bagi karya itu.</p>
      <p>Eksperimen dalam rajah mengubah satu pemboleh ubah pada satu masa: ${M.TRIALS.slice(1).map(t => t.v).join(', ')}. Mengubah satu perkara pada satu masa menjadikan keputusan mudah dibaca: anda boleh menyatakan apa yang menyebabkan perbezaan itu.</p>
      <p>Ketiga-tiganya hanya dikira untuk baris B apabila ia berkaitan dengan penyiasatan. Lima belas eksperimen yang tidak berkaitan menunjukkan rasa ingin tahu, bukan penyiasatan berterusan.</p>
`,
    cam: { target: [ST.per - 0.5, 0, 0], az: -4, el: 6, dist: 46 }, lit: 'experiment', look: {}, scene: 'per',
    fig: "Latihan, eksperimen, semakan semula",
  },
  {
    kicker: '6.4', title: "Dokumentasi proses", sub: "bukti perkembangan dan kepengarangan",
    body: `
      <p class="lede">Sepanjang penyiasatan, anda mendokumenkan latihan, eksperimen dan semakan semula anda dengan imej dan perkataan. Daripada rekod itu anda memilih imej yang paling baik menunjukkannya.</p>
      <p>Istilah rubrik: <b>dokumentasi proses</b> ialah ${q(M.TERMS.processDoc)}</p>
      <ul>
        <li>Ia mungkin termasuk apa-apa kajian atau bahan penerokaan yang anda gunakan, asalkan ia jelas menunjukkan kepengarangan anda dan perkembangan idea, bahan dan proses.</li>
        <li>Imej proses harus menunjukkan bukti latihan, eksperimen dan semakan semula, atau sintesis: gambaran tentang inkuiri, pemikiran dan cara anda berkarya.</li>
        <li>Bagi imej yang mendokumenkan proses atau menunjukkan perincian, masukkan T/B untuk saiz. Bagi karya siap, berikan tinggi × lebar × kedalaman dalam inci; bagi karya digital atau maya, saiz paparan yang dimaksudkan.</li>
        <li>Garis panduan pemarkahan memberi amaran: dokumentasi proses sahaja tidak mengesahkan kepengarangan. Pembaca mencari hubungan visual dan sintesis antara imej proses dan karya.</li>
      </ul>
      <p>Rajah mengikuti satu karya hipotesis: ${M.STAGES.slice(0, -1).join(', a ')}, kemudian cetakan siap ${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in, dan perincian tempat tiga lapisan bertindih, bukti yang terlalu kecil untuk ditunjukkan oleh keseluruhan imej.</p>
      <p>Ambil foto semasa berkarya. CED memberi amaran bahawa imej yang tidak jelas, tidak fokus, kurang kontras, herot, terlalu cerah atau gelap, atau berlatar belakang yang mengganggu tidak menyokong kejayaan.</p>
`,
    cam: { target: [ST.doc - 1.8, 0.2, 0], az: -4, el: 6, dist: 58 }, lit: 'stages', look: {}, scene: 'doc',
    fig: "Peringkat, satu karya, satu perincian",
  },
  {
    kicker: '6.5', title: "Bahan, proses dan idea", sub: "tidak berkaitan, berkaitan, disintesis",
    body: `
      <p class="lede">Setiap karya dibuat daripada tiga jenis komponen, dan baris C bertanya bagaimana ia berkaitan.</p>
      ${tbl(['component', "istilah rubrik"], M.MPI.map(c => [`<b>${c.name}</b>`, `${c.def}`]))}
      <p>Istilah menambah: ${q(M.AI_NOT_MATERIAL)}</p>
      <p>CED menghuraikan tiga kemungkinan: bahan, proses dan idea boleh tidak berkaitan atau terputus secara visual dalam sesebuah karya; ia boleh berkaitan atau bersambung; atau ia boleh <b>disintesis</b>, iaitu ${q(M.TERMS.synthesis)}. Rajah menggerakkan tiga satah itu melalui keadaan tersebut, iaitu tiga mata skor baris C.</p>
      <p>Tulis tentang komponen yang kurang ketara. Contoh CED: lukisan sebatang pokok yang dibuat dengan ranting hangus pada kertas yang dijumpai di atas tanah. Daripada ${q("arang pada kertas")} dan ${q('drawing')}, tulis bahan ${q("ranting terbakar pada kertas yang dijumpai")} dan proses ${q("mencari, membakar, mengitar semula dan melukis secara cerapan")}. Versi kedua menunjukkan bagaimana bahan dan proses membawa idea.</p>
      <p>Contoh CED tentang bergerak ke arah sintesis: seorang pelajar yang menyiasat kesan negatif manusia terhadap alam sekitar dengan fotografi digital mungkin beralih kepada proses <b>antotip</b>, menghasilkan imej sementara dengan bahan fotosensitif berasaskan tumbuhan, supaya bahan dan proses itu sendiri menyatakan apa yang dinyatakan oleh idea.</p>
`,
    cam: { target: [ST.mpi, 0.4, 0], az: -6, el: 8, dist: 38 }, lit: 'ideas', look: {}, scene: 'mpi',
    fig: "Tiga komponen bersatu",
  },
  {
    kicker: '6.6', title: "Baris A: Inkuiri", sub: "bukti bertulis dan visual tentang inkuiri",
    body: `
      <p class="lede">Baris A membaca jawapan anda kepada gesaan penulisan 1 dan kemudian imej. Peraturan keputusannya berjalan mengikut urutan, bermula dengan mata skor 1; “tidak” yang pertama menentukan skor.</p>
      ${rule('A')}
      <p>Peraturan pertama membawa nota daripada halaman 6.2: soalan atau pernyataan yang sekadar mengenal pasti tema atau topik bukanlah inkuiri, dan mendapat skor 1 walau sekuat mana pun imejnya. Peraturan 2 bertanya sama ada imej menunjukkan inkuiri itu diterokai; <b>penerokaan</b> ialah ${q("perjalanan eksperimen dan penemuan yang diarahkan oleh inkuiri")}. Peraturan 3 bertanya sama ada inkuiri <b>membimbing</b> perkembangan: sama ada ia memimpin eksperimen terarah, pilihan komposisi, keputusan bahan atau pendalaman konsep yang menghasilkan perubahan yang boleh dilihat.</p>
      ${desc('A')}
      <p>Rajah menurunkan tiga portfolio hipotesis menuruni tangga itu. Portfolio yang inkuirinya jelas dan imejnya meneroka inkuiri itu, tetapi karyanya berhenti berubah lebih awal, berhenti pada peraturan 3: skor 2.</p>
`,
    cam: { target: [ST.rowA + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleA', look: {}, scene: 'rowA',
    fig: "Baris A, keputusan demi keputusan",
  },
  {
    kicker: '6.6', title: "Baris B: Latihan, eksperimen, semakan semula", sub: "bukti visual, dan tulisan yang menghuraikannya",
    body: `
      <p class="lede">Baris B membaca jawapan anda kepada gesaan penulisan 2 bersama imej. Ia memerlukan kedua-dua jenis bukti, dan skor tertinggi memerlukan setiap satu melakukan sesuatu yang khusus.</p>
      ${rule('B')}
      ${desc('B')}
      <p>Perhatikan peningkatannya. Untuk skor 2, bukti visual dan bertulis tentang latihan, eksperimen dan semakan semula mesti <i>berkaitan</i> dengan penyiasatan. Untuk skor 3, imej mesti <i>menunjukkan perkembangan</i> (${q(M.TERMS.development)}) dan tulisan mesti <i>menghuraikan cara</i> penyiasatan berkembang. Tulisan yang menyenaraikan langkah (“saya membuat satu cetakan, kemudian satu lagi”) berkaitan; tulisan yang menyatakan apa yang ditunjukkan oleh setiap ujian dan bagaimana karya seterusnya berubah kerananya menghuraikan perkembangan.</p>
      <p>Imej proses yang kukuh menjadikan perkembangan kelihatan: ujian di sebelah karya yang diubahnya, atau sebelum dan selepas.</p>
`,
    cam: { target: [ST.rowB + 1.2, 0.4, 0], az: -4, el: 6, dist: 40 }, lit: 'ruleB', look: {}, scene: 'rowB',
    fig: "Baris B, keputusan demi keputusan",
  },
  {
    kicker: '6.6', title: "Baris C dan D: sintesis dan kemahiran 2-D", sub: "diskor berdasarkan imej sahaja",
    body: `
      <p class="lede">Baris C dan D dinilai daripada bukti visual. Dalam baris C, bukti bertulis tidak diskor, tetapi membaca jawapan itu boleh memaklumkan bukti hubungan visual.</p>
      <p><b>Baris C: Bahan, Proses dan Idea.</b></p>
      ${rule('C')}
      <p><b>Baris D: Kemahiran 2-D.</b> Tahapnya ditakrifkan: asas bermaksud ${M.LEVELS.rudimentary}; sederhana, ${M.LEVELS.moderate}; baik, ${M.LEVELS.good}; maju, ${M.LEVELS.advanced}.</p>
      ${rule('D')}
      <p>Peraturan ketiga baris D ialah yang perlu dirancang: skor 3 memerlukan <b>julat kemahiran baik hingga maju merentasi semua karya</b>, bukan satu karya yang dibanggakan. Satu karya maju di tengah karya yang lemah berhenti pada skor 2.</p>
      <p>Kemahiran 2-D ialah unsur (${M.ELEMENTS.join(', ')}) dan prinsip (${M.PRINCIPLES.join(', ')}). Garis panduan pemarkahan menambah: ${q("Imejan automatik bukan bukti kemahiran.")} Kriteria penilaian terpakai sama rata merentasi semua media.</p>
`,
    cam: { target: [ST.rowCD - 0.5, 0.6, 0], az: -4, el: 6, dist: 56 }, lit: 'ruleD', look: {}, scene: 'rowCD',
    fig: "Baris C dan D",
  },
  {
    kicker: '6.6', title: "Bagaimana baris-baris dijumlahkan", sub: "baris bebas, berpemberat; pemberat bukti",
    body: `
      <p class="lede">${M.SI.images} imej dinilai secara kolektif berdasarkan empat kriteria, masing-masing diskor secara berasingan daripada 1 hingga 3.</p>
      <p>Nota pemarkahan am: skorkan setiap baris secara bebas menggunakan kriteria rubrik, peraturan keputusan dan <b>pemberat bukti</b> (preponderance of evidence); mulakan dengan mata skor 1; skor boleh berbeza antara baris. Istilah mentakrifkan pemberat bukti sebagai ${q(M.TERMS.preponderance)}. Dalam baris hipotesis rajah, ${M.PREP.k} daripada ${M.PREP.of} imej menunjukkan kriteria itu: lebih separuh. Satu imej yang cemerlang tidak menanggung satu baris; satu imej yang lemah juga tidak menenggelamkannya.</p>
      <p>Skor bahagian dikira daripada pemberat relatif empat baris:</p>
      ${tbl(['row', 'criterion', 'weight'], [['A', "Inkuiri", `${W.A}%`], ['B', "Latihan, eksperimen dan semakan semula", `${W.B}%`], ['C', "Bahan, proses dan idea (sintesis)", `${W.C}%`], ['D', "Kemahiran 2-D", `${W.D}%`]])}
      <p>Baris B dan C bersama menanggung ${W.B + W.C}% daripada bahagian itu. Rajah memutarkan tiga portfolio hipotesis dengan corak berbeza: baris-baris itu benar-benar bebas, jadi portfolio boleh mendapat skor 1 untuk inkuiri dan 3 untuk sintesis.</p>
      <p>Setiap bahagian dibaca oleh sekurang-kurangnya ${M.READERS} pembaca. Cara skor bahagian digabungkan menjadi skor AP daripada 1 hingga 5 ada dalam Bab 7.</p>
`,
    cam: { target: [ST.weights - 0.8, 0.6, 0], az: -6, el: 8, dist: 46 }, lit: 'weights', look: {}, scene: 'weights',
    fig: "Empat baris, berpemberat",
  },
  {
    kicker: '6.7', title: "Tulisan dan medan", sub: "dua gesaan 850 aksara; lima medan bagi setiap imej",
    body: `
      <p class="lede">Anda menjawab dua gesaan, maksimum ${M.SI.prompt} aksara setiap satu, termasuk ruang. Ejaan, tatabahasa dan tanda baca tidak dinilai; kerelevanan dinilai.</p>
      <p><b>Gesaan 1</b> (diskor dalam baris A): ${q(M.PROMPTS[0])}</p>
      <p><b>Gesaan 2</b> (diskor dalam baris B): ${q(M.PROMPTS[1])}</p>
      <p>Jawapan yang paling berjaya jelas berkaitan dengan imej, menjawab gesaan secara langsung dan lengkap, serta memberi bukti penyiasatan berterusan berasaskan inkuiri melalui latihan, eksperimen dan semakan semula.</p>
      <p>Bagi setiap imej anda juga mengenal pasti:</p>
      ${tbl(['field', 'maximum'], M.FIELDS.map(f => [f.name, f.max ? `${f.max} aksara, termasuk ruang` : "T/B untuk imej proses atau perincian"]))}
      <p>Proses mendapat ${F('proc').max} aksara di sini, berbanding ${M.SW_PROC} dalam Selected Works: ruang untuk menamakan ujian dan perubahan di sebalik setiap imej.</p>
      <p>Jawapan hipotesis kepada gesaan 1, ${M.SAMPLE1_LEN} aksara: ${q(M.SAMPLE1)} Ia menamakan satu proses yang diuji pada satu idea, menyatakan apa yang ditemui, dan bagaimana penyelidikan serta sembang AI membentuk soalan, bukan imej.</p>
`,
    cam: { target: [ST.write - 4.5, 0.8, 0], az: -4, el: 6, dist: 48 }, lit: 'prompts', look: {}, scene: 'write',
    fig: "Dua gesaan dan lima medan",
  },
  {
    kicker: '6.8', title: "Integriti, sumber dan AI", sub: "Perjanjian Integriti Artistik dan peraturan AI 2026-27",
    body: `
      <p class="lede">Semua karya yang dihantar mestilah ciptaan asal anda. Apabila menghantar, anda mengakui: ${q(M.AFFIRM)}</p>
      <p><b>Karya sedia ada.</b> Apa-apa penghantaran yang menggunakan foto, imej atau karya sedia ada dalam apa-apa bentuk mestilah kedua-duanya:</p>
      <ul>${M.PREEXISTING.map(p => `<li>${p}</li>`).join('')}</ul>
      <p>Petik sumber dalam medan petikan imej. <b>Imejan automatik</b> ialah ${q(M.TERMS.automated)} Ia dikira sebagai bahan sumber sedia ada, mesti dipetik dan diubah, dan tidak boleh menjadi komponen visual utama dalam karya akhir.</p>
      <p><b>AI</b>, seperti yang dinyatakan oleh garis panduan pemarkahan 2026-27:</p>
      ${tbl(['allowed', "tidak dibenarkan"], [[M.AI_ALLOWED[0], M.AI_NOT[0]], [M.AI_ALLOWED[1], M.AI_NOT[1]]])}
      <p>Jika imejan AI generatif muncul dalam karya akhir yang dihantar, pembaca tidak mengkreditkannya sebagai bukti dan hanya menskorkan bahagian yang dihasilkan oleh pelajar. Tidak memetik karya sedia ada, menggunakan AI generatif untuk karya akhir, atau mengaku karya orang lain sebagai milik sendiri boleh menyebabkan College Board membatalkan skor. Karya yang sama tidak boleh dihantar untuk lebih daripada satu portfolio AP Art and Design.</p>
`,
    cam: { target: [ST.ai, 1.2, 0], az: -4, el: 6, dist: 62 }, lit: 'genAI', look: {}, scene: 'ai',
    fig: "Di mana AI dibenarkan",
  },
  {
    kicker: '6.9', title: "Merancang tahun anda", sub: "daripada kemungkinan pertama hingga tarikh akhir Mei",
    body: `
      <p class="lede">AP Digital Portfolio dibuka pada ${M.OPENS}. Tarikh akhirnya ialah ${M.DEADLINE}. Di antara keduanya ada satu tahun berkarya, dan ${M.SI.images} imej lebih sedikit daripada yang kedengaran apabila anda mengira ujian dan semakan semula.</p>
      <p>Rajah menyusun satu pelan hipotesis, bulan demi bulan:</p>
      ${tbl(['month', 'images', 'focus'], M.PLAN.map((p, i) => [p.m, `${M.PLAN_CUM[i]}`, p.task]))}
      <p>Tabiat yang berguna untuk setiap baris:</p>
      <ul>
        <li><b>Tulis inkuiri lebih awal, dan teruskan menyemaknya.</b> Catat tarikh setiap versi dan nyatakan apa yang menyebabkan ia berubah. Rekod itu ialah sebahagian besar gesaan 1.</li>
        <li><b>Ambil foto setiap peringkat</b>, dengan pencahayaan baik dan fokus, supaya anda boleh memilih imej proses kemudian dan bukannya berharap anda memilikinya.</li>
        <li><b>Ubah satu perkara pada satu masa</b> apabila anda bereksperimen, dan tuliskan apa yang ditunjukkan oleh setiap ujian. Rekod itu ialah sebahagian besar gesaan 2.</li>
        <li><b>Gunakan rubrik semasa berkarya.</b> CED mencadangkan menggunakannya secara formatif sepanjang tahun, dalam kritikan bersama rakan sekelas dan guru anda.</li>
        <li><b>Tinggalkan bulan terakhir untuk pemilihan dan penyusunan.</b> Pilih ${M.SI.images} imej yang paling baik menunjukkan perkembangan, susunkannya dalam urutan yang menceritakannya, dan tulis dalam had yang ditetapkan.</li>
      </ul>
`,
    cam: { target: [ST.year + 0.6, 1.0, 0], az: -4, el: 6, dist: 70 }, lit: 'images', look: {}, scene: 'year',
    fig: "Setahun, bulan demi bulan",
  },
];

const wallU = s => M.U(s, 'wall');
const ruleFacts = row => s => { const c = M.cycle(s, `row${row}`, M.CASES[row].length), x = M.CASES[row][c.k]; return [['portfolio', x.who], ['answers', x.ans.map(a => a ? 'yes' : 'no').slice(0, M.stopAt(x.ans) + 1).join(', ')], ['score', `${M.score(row, x.ans)}`]]; };
const ruleText = row => `Baris ${row}, ${M.RULES[row].name}: ${M.RULES[row].steps.length} keputusan, dibaca dari mata skor 1.`;
export const PLATES = {
  thread: { text: "Inkuiri: satu soalan pembimbing yang menyelusuri keseluruhan bahagian, imej demi imej.", facts: s => [["imej ditunjukkan", `${M.wallShown(wallU(s))} of ${M.SI.images}`], ['section', `${M.SI.share}% daripada skor`]] },
  works: { text: "Karya siap: setiap cetakan melapiskan helaian lutsinar di atas cakera merah waktu itu (hipotesis).", facts: () => [['works', `${M.KIND_N('work')}`], ['size', "tinggi × lebar × kedalaman, dalam inci"]] },
  process: { text: "Imej proses: kajian dan ujian. Dinilai dengan kriteria yang sama seperti karya siap.", facts: () => [["imej proses", `${M.KIND_N('process')}`], ['size', 'N/A']] },
  detail: { text: "Satu perincian: gambar dekat, dihantar hanya apabila ia menunjukkan bukti yang tidak dapat ditunjukkan oleh keseluruhan imej.", facts: () => [['details', `${M.KIND_N('detail')}`], ['size', 'N/A']] },
  belt: { text: "Pernyataan hipotesis yang mungkin ditulis oleh pelajar untuk gesaan 1, satu persatu.", facts: s => { const c = M.cycle(s, 'sort', M.STATEMENTS.length); return [['statement', `${c.k + 1} of ${M.STATEMENTS.length}`]]; } },
  gate: { text: "Keputusan pertama baris A: adakah bukti bertulis mengenal pasti inkuiri dengan menghuraikan penemuan dan penerokaan?", facts: () => [["bukan inkuiri", "soalan atau pernyataan yang sekadar mengenal pasti tema atau topik"]] },
  inquiryTray: { text: "Pernyataan yang menghuraikan apa yang akan diterokai dan ditemui.", facts: () => [['count', `${M.STATEMENTS.filter(s => s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  themeTray: { text: "Pernyataan yang hanya menamakan subjek: tema atau topik. Baris A memberi 1.", facts: () => [['count', `${M.STATEMENTS.filter(s => !s.inquiry).length} of ${M.STATEMENTS.length}`]] },
  statement: { text: "Pernyataan yang sedang dinilai.", facts: s => { const st = M.STATEMENTS[M.cycle(s, 'sort', M.STATEMENTS.length).k]; return [['verdict', st.inquiry ? 'inquiry' : "tema atau topik"], ['why', st.why]]; } },
  questions: { text: "Tiga versi satu inkuiri hipotesis, masing-masing diperhalusi oleh apa yang ditemui semasa berkarya.", facts: () => M.QUESTS.map(x => [x.when, x.q]) },
  making: { text: "Berkarya di antara versi: latihan dan eksperimen yang menjawab soalan dan mengubahnya.", facts: () => M.QUESTS.slice(0, -1).map(x => [x.when, `found: ${x.found}`]) },
  book: { text: "Buku lakar: dokumentasi pengalaman menjadi sumber untuk seniman.", facts: () => [['formats', M.DOC_FORMATS.slice(0, 4).join(', ') + ' …']] },
  thumbs: { text: "Lakaran kecil: kemungkinan pantas, masing-masing susunan berbeza bagi bahagian yang sama.", facts: () => [['thumbnails', `${M.THUMBS}`]] },
  ranked: { text: 'The possibilities ranked by their potential for discovery.', facts: () => [['ranked', `${M.RANKED.length} of ${M.THUMBS}`]] },
  pursued: { text: "Yang diteruskan: diperbesar menjadi kajian.", facts: () => [['pursued', '1']] },
  material: { text: `Satu bahan terpilih, ${M.MATERIAL.name}.`, facts: () => [['inherent', M.MATERIAL.inherent.join(', ')], ['interpreted', M.MATERIAL.interpreted.join(', ')]] },
  research: { text: "Penyelidikan: menemui atau mengesahkan maklumat. Tidak langsung (mengkaji karya) atau langsung (berbual dengan seseorang).", facts: () => M.SOURCES.map(x => [x.name.toLowerCase(), x.text]) },
  asks: { text: 'Selecting one component leads to questions about the others.', facts: () => M.ASKS.map(a => [a.to.toLowerCase(), a.q]) },
  practice: { text: `Latihan: “${M.TERMS.practice}”.`, facts: () => [['tries', `${M.PRACTICE_N}`], ['shows', "garisan semakin mantap"]] },
  experiment: { text: `Eksperimen: “${M.TERMS.experimentation}”.`, facts: () => M.TRIALS.slice(1).map((t, i) => [`test ${i + 1}`, t.v]) },
  revision: { text: `Semakan semula: “${M.TERMS.revision}”.`, facts: () => [["berdasarkan", "keadaan sebenar dan keadaan yang diingini bagi karya"]] },
  stages: { text: "Dokumentasi proses: bukti perkembangan yang digunakan untuk menunjukkan kepengarangan.", facts: () => M.STAGES.slice(0, -1).map(x => [x, "saiz T/B"]) },
  final: { text: "Karya siap yang dituju oleh peringkat-peringkat itu (hipotesis).", facts: () => [['size', `${M.FINAL_SIZE[0]} × ${M.FINAL_SIZE[1]} in`]] },
  detailD: { text: "Imej perincian: gambar dekat tempat tiga lapisan bertindih.", facts: () => [['size', 'N/A']] },
  materials: { text: `Bahan: ${M.MPI[0].def}.`, facts: () => [["bukan bahan", "Alat AI (untuk tujuan pemberian skor)"]] },
  processes: { text: `Proses: ${M.MPI[1].def}.`, facts: () => [["had medan", `${F('proc').max} aksara bagi setiap imej`]] },
  ideas: { text: `Idea: ${M.MPI[2].def}.`, facts: s => [['now', M.MPI_STATES[M.mpiAt(M.U(s, 'mpi')).k]]] },
  unified: { text: "Sintesis: ketiga-tiganya disepadukan menjadi satu hasil yang padu.", facts: () => [["baris C", '3']] },
  ...Object.fromEntries(M.ROWS.flatMap(r => [
    [`rule${r}`, { text: ruleText(r), facts: () => M.RULES[r].steps.map((st, i) => [`${i + 1}. if no`, `${st.no}`]).concat([["semua ya", `${M.RULES[r].yes}`]]) }],
    [`score${r}`, { text: "Mata skor 1 hingga 3. “Tidak” yang pertama memberi skor di sebelahnya.", facts: ruleFacts(r) }],
    [`token${r}`, { text: "Satu portfolio hipotesis menuruni peraturan.", facts: ruleFacts(r) }],
  ])),
  weights: { text: "Pemberat bahagian bagi empat baris.", facts: () => M.ROWS.map(r => [`row ${r}`, `${W[r]}%`]) },
  rowScores: { text: "Setiap baris diskor mengikut kriterianya sendiri, 1 hingga 3. Skor boleh berbeza antara baris.", facts: s => { const p = M.PORTFOLIOS[M.cycle(s, 'weights', M.PORTFOLIOS.length).k]; return [[p.name, M.ROWS.map(r => `${r} ${p.s[r]}`).join(' · ')]]; } },
  prep: { text: "Pemberat bukti: lebih separuh daripada bukti.", facts: () => [["menunjukkannya", `${M.PREP.k} of ${M.PREP.of}`]] },
  prompts: { text: `Dua gesaan, maksimum ${M.SI.prompt} aksara setiap satu, termasuk ruang.`, facts: () => [["gesaan 1", "baris A"], ["gesaan 2", "baris B"], ['sample', `${M.SAMPLE1_LEN} characters`]] },
  fields: { text: "Apa yang anda kenal pasti bagi setiap 15 imej.", facts: () => M.FIELDS.map(f => [f.name.toLowerCase(), f.max ? `${f.max}` : "T/B untuk proses atau perincian"]) },
  phases: { text: "Proses artistik, daripada penyelidikan hingga karya akhir yang dihantar.", facts: () => [['stages', M.PHASES.join(', ')]] },
  genAI: { text: "AI generatif: dibenarkan pada peringkat awal; dilarang dalam karya akhir yang dihantar.", facts: () => [['allowed', M.PHASES.filter((_, i) => M.genAllowed(i)).join(', ')], ['prohibited', M.PHASES.at(-1)]] },
  editAI: { text: "AI bukan generatif boleh digunakan untuk menyunting imej karya pelajar pada semua peringkat.", facts: () => [['allowed', "semua peringkat"]] },
  source: { text: "Imej sedia ada: diberi kredit penuh, dan diubah secara nyata melalui latihan, eksperimen dan semakan semula pelajar sendiri.", facts: () => [['field', `petikan imej, ${F('cite').max} aksara`]] },
  months: { text: "Tahun persekolahan, Ogos hingga Mei.", facts: () => [['opens', M.OPENS], ['deadline', M.DEADLINE]] },
  images: { text: "Imej yang dihasilkan, bulan demi bulan (pelan hipotesis).", facts: s => { const k = M.yearMonth(M.U(s, 'year')); return [['month', M.PLAN[k].m], ['images', `${M.PLAN_CUM[k]} of ${M.SI.images}`]]; } },
  deadline: { text: "Tarikh akhir penghantaran 2027.", facts: () => [['deadline', M.DEADLINE]] },
};
