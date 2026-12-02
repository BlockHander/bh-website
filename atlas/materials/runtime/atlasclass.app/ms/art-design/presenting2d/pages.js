// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; quotations are the College Board's words (AP Art and Design Course
// and Exam Description, Fall 2026, and the 2026 Scoring Guidelines).
import * as M from './model.js';
import { ST } from './world.js';

const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
// a quotation from the College Board, set off, with where it is from
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const lim = k => M.limit(k), F = M.SW_FIELDS, SIR = k => M.SI_ROWS.find(r => r.key === k);
const n = M.SW.works;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Karya terpilih dan pembentangan", sub: "sintesis, kritikan, tulisan dan skor",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Seniman dan pereka membuat pilihan tentang cara mereka mempersembahkan karya. Pilihan mereka mempengaruhi tafsiran penonton.", "CED, Idea Besar 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "Lima karya dan tulisannya",
  },
  {
    kicker: '7.1', title: "Apa yang diminta oleh Selected Works", sub: "lima karya; berkaitan, tidak berkaitan, atau kedua-duanya",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["kriteria pemarkahan"], [["Hasilkan karya yang menunjukkan kemahiran 2-D"], ["Hasilkan karya yang menunjukkan sintesis bahan, proses dan idea"], ["Kenal pasti, secara bertulis, bahan, proses dan idea yang digunakan"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "Berkaitan, tidak berkaitan, atau kedua-duanya",
  },
  {
    kicker: '7.2', title: "Sintesis", sub: "tidak berkaitan, berkaitan, disintesis",
    body: `
      <p class="lede">Synthesis is the word the whole section turns on. The rubric defines it in four words: “coalescence/integration of materials, processes, and ideas.”</p>
      <p>The CED describes three conditions a work can be in, and the figure moves through them:</p>
      <ul>
        <li><b>Unrelated</b>: the materials, processes and ideas are “visually unrelated or disconnected within a work.” The circles stand apart.</li>
        <li><b>Related</b>: they are “related or connected.” Lines join the circles, but each is still its own thing.</li>
        <li><b>Synthesized</b>: they coalesce. The circles overlap until no one of them can be taken out without changing the others: the material carries the idea, and the process is part of the meaning.</li>
      </ul>
      <p>The test the CED gives is “the effect of combined components being greater than the effect of individual ones.” Its own example: a student photographing human damage to the environment switches to an <b>anthotype</b>, “making ephemeral images with plant-based photosensitive materials.” The image fades as the plant pigment does, so the material (plants), the process (a slow, fragile print) and the idea (a damaged environment) all say the same thing.</p>
      <p>Making for synthesis, from the CED’s list: choose materials, processes and ideas by considering their individual and combined characteristics; make “deliberate, clear, visual connections” among them; practice, experiment and revise the combinations; and ask for feedback about whether the relationships are clear.</p>`,
    cam: { target: [ST.synth, 3.6, 0], az: -4, el: 6, dist: 48 }, lit: 'whole', look: {}, scene: 'synth',
    fig: "Tiga komponen, satu karya",
  },
  {
    kicker: '7.2', title: "Bahan, proses dan idea", sub: "maksud setiap perkataan, dan menghuraikan sintesis",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "takrifan rubrik", "contohnya"], [["Bahan", `“${M.MPI[0].def}”`, "gouache, kadbod yang dijumpai, kertas sianotip, benang, penderia kamera telefon"], ["Proses", `“${M.MPI[1].def}”`, "memotong, melapis, menutup, mencetak, menjahit, mengimbas; dan yang konseptual: mengumpul, menyusun urutan, menterjemah, memadam"], ["Idea", `“${M.MPI[2].def}”`, "menunggu sebagai upacara bersama; ingatan sebagai sesuatu yang terhakis; peta sebagai sejenis potret"]])}
      <p>Note that processes include <i>conceptual</i> activities. Choosing to collect a material from a place, or to repeat an image until it breaks down, is a process, and it can be named in the processes field.</p>
      <p><b>Describing synthesis</b> is a skill in its own right. The CED’s steps:</p>
      <ul>
        <li>observe carefully, and identify the components one by one: point them out, list them;</li>
        <li>compare one component with another: similarities and differences;</li>
        <li>describe the relationships among all three kinds, “giving examples of visual evidence of their connections”;</li>
        <li>consider how the connections could be strengthened to show synthesis.</li>
      </ul>
      <p>A hypothetical example: “The figures are cut from bus-route maps (material), so the routes run through their bodies (process), tying strangers into one city (idea).” One sentence names all three and points at what a reader can see.</p>`,
    cam: { target: [ST.synth, 3.4, 0], az: 8, el: 10, dist: 52 }, lit: 'idea', look: {}, scene: 'synth',
    fig: "Bahan, proses, idea",
  },
  {
    kicker: '7.3', title: "Rubrik Selected Works", sub: "satu skor daripada 1 hingga 5, merentasi tiga kriteria",
    body: `
      <p class="lede">Selected Works mendapat satu skor holistik daripada 1 hingga 5. Tiga kriteria dibaca bersama: A, bukti bertulis; B, kemahiran 2-D; C, bahan, proses dan idea.</p>
      ${tbl(['', "A. bukti bertulis", "B. bukti visual kemahiran 2-D", "C. hubungan visual antara bahan, proses dan idea"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>Baca lajur-lajurnya. <b>A</b> berubah sekali sahaja, antara 2 dan 3: “may identify” menjadi “identifies.” <b>B</b> naik satu tahap setiap langkah: sedikit atau tiada, asas, sederhana, baik, maju. <b>C</b> ialah “little to no evidence” pada kedua-dua 1 dan 2, kemudian jelas tetapi tidak jelas, jelas, dan, hanya pada 5, “evident and demonstrate synthesis.”</p>
      <p>Nota pemarkahan am:</p>
      ${q("Apabila menggunakan rubrik, berikan skor berdasarkan pemberat bukti. Jawapan mungkin tidak memenuhi semua kriteria. Jika bukti bertulis langsung tidak berkaitan dengan karya, skor maksimum yang mungkin ialah 2.", "Garis Panduan Pemarkahan 2026, Selected Works")}
      <p><b>Pemberat bukti</b> (preponderance) ditakrifkan dalam istilah rubrik sebagai “more than half.” ${n} karya itu diskor sebagai satu set, jadi skor ialah tempat kebanyakan bukti berada, bukan karya terbaik atau terburuk. Dalam rajah, jubin tempat bukti portfolio hipotesis berada berwarna merah muda, dan penanda di bawahnya menunjukkan skor yang diperoleh.</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Tiga kriteria, lima tahap",
  },
  {
    kicker: '7.3', title: "Peraturan keputusan", sub: "pintu bukti bertulis, tahap kemahiran, sintesis",
    body: `
      <p class="lede">Peraturan keputusan rubrik menyatakan cara membacanya, dalam tiga langkah.</p>
      <p><b>A. Semak bukti bertulis.</b></p>
      ${q("Jika bukti bertulis tidak mengenal pasti bahan, proses dan idea, portfolio hanya layak untuk mata skor 1 dan 2. Jika bukti bertulis mengenal pasti bahan, proses dan idea, portfolio layak untuk kesemua lima mata skor.", "Peraturan keputusan A")}
      <p>Ini ialah pintu, dinding biru dalam rajah. Walau sekuat mana pun karya itu, tulisan yang tidak mengenal pasti ketiga-tiganya menghadkan skor kepada 2. Tulisan yang “completely unrelated to the works” juga dihadkan kepada 2.</p>
      <p><b>B. Semak kemahiran 2-D</b> untuk mengetahui tahap pencapaiannya:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. Baca bukti bertulis, kemudian nilai hubungan visual</b> antara bahan, proses dan idea:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>Rajah menjalankan ${M.CASES.length} portfolio hipotesis. Dua portfolio dengan karya baik yang sama (tahap 4) mendapat ${M.swScore('identifies', 4)} dan ${M.swScore('missing', 4)}: yang kedua membiarkan medan ideanya sebagai tajuk. Pemarkahan juga hanya melihat apa yang dibuat oleh pelajar: “Automated imagery is not evidence of skill,” dan imejan AI generatif dalam karya akhir tidak dikreditkan; pembaca hanya menskorkan bahagian yang dihasilkan oleh pelajar.</p>
`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "Pintu bukti bertulis",
  },
  {
    kicker: '7.4', title: "Medan bertulis", sub: "lima medan bagi setiap karya, dan had masing-masing",
    body: `
      <p class="lede">Bagi setiap ${n} karya, anda mengisi lima medan pendek. Setiap medan mempunyai had aksara, “including spaces.”</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["Idea kelihatan secara visual", `${lim('ideas')}`, '—'], ["Bahan yang digunakan", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["Proses yang digunakan", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["Alat digital", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["Petikan imej", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Dua perbezaan daripada Sustained Investigation: Selected Works meminta <b>idea yang kelihatan secara visual</b> dalam setiap karya, dan medan prosesnya lebih pendek (${lim('processes')} aksara, bukan ${M.limit('processes', 'SI')}). Sustained Investigation juga meminta saiz setiap karya dan dua gesaan ${M.SI.prompt} aksara (Bab 6).</p>
      <p>CED menyatakan apa yang dihargai pembaca:</p>
      ${q("Jawapan yang paling berjaya dari segi penilaian ialah jawapan yang jelas berkaitan dengan imej karya yang dihantar, yang menjawab gesaan secara langsung dan lengkap, dan yang memberi bukti tambahan tentang sintesis bahan, proses dan idea yang mahir seperti yang ditunjukkan dalam karya. Jawapan tidak dinilai dari segi ejaan, tatabahasa atau tanda baca yang betul.", "CED, Bahagian Selected Works")}
      <p>Dalam rajah, setiap palang sepanjang yang dibenarkan oleh medannya. Ejaan tidak dikira, tetapi kerelevanan dikira: sesuatu medan mesti menjawab gesaannya sendiri, tentang karya di sebelahnya.</p>
`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "Lima medan dan had masing-masing",
  },
  {
    kicker: '7.4', title: "Menulis bukti yang kukuh", sub: "khusus, kurang ketara, dan dilihat dalam karya",
    body: `
      <p class="lede">Weak entries are true but say only what a reader can already see. Strong ones name what matters and is harder to see, and point at the work.</p>
      <p>The CED’s own example: a drawing of a tree made with a charred twig on paper found on the ground. Instead of materials “charcoal on paper” and process “drawing,” the artist could write materials “burned twig on found paper” and processes “foraging, burning, recycling, and observational drawing.” As it puts it, “it’s important to make strong connections between visual evidence seen in the work and the words used in writing.”</p>
      <p>The figure types two sets of entries for one hypothetical work, ${M.WORK}:</p>
      ${tbl(['field', 'weak', 'strong'], F.slice(0, 3).map(f => [`${f.name} (${f.max})`, `${M.WEAK[f.key]} <span style="color:var(--muted)">${M.LEN(M.WEAK[f.key])}</span>`, `${M.STRONG[f.key]} <span style="color:var(--muted)">${M.LEN(M.STRONG[f.key])}</span>`]))}
      <ul>
        <li><b>Ideas</b> names an idea a reader can find in the work, not a title or a topic. “A bus stop” is a subject; “waiting as a quiet ritual shared by strangers” is an idea, and the pools of light show it.</li>
        <li><b>Materials</b> are specific substances: “transit maps,” not “paper.”</li>
        <li><b>Processes</b> are what you did, as verbs, including the conceptual choices.</li>
        <li><b>Digital tools</b> names software or devices used, or says none were; <b>image citation</b> names any source (next page).</li>
      </ul>
      <p>You do not need to fill every character: the strong ideas entry uses ${M.LEN(M.STRONG.ideas)} of ${lim('ideas')}. Every word should do work.</p>`,
    cam: { target: [ST.fields + 0.4, 3.4, 0], az: 6, el: 8, dist: 52 }, lit: 'entries', look: {}, scene: 'fields',
    fig: "Catatan lemah, kemudian yang kukuh",
  },
  {
    kicker: '7.4', title: "Sumber, petikan dan AI", sub: "integriti artistik: petik dan ubah",
    body: `
      <p class="lede">Semua karya yang dihantar mestilah ciptaan asal pelajar. Apa-apa yang anda gunakan yang sudah wujud mesti dikreditkan, dan diubah oleh anda.</p>
      <p>Apabila menghantar, anda mengesahkan: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” Karya yang menggunakan “preexisting photographs, images, or works of any kind” mestilah kedua-duanya:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (medan <b>petikan imej</b>, sehingga ${lim('citation')} aksara);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>Dalam rajah, foto sumber yang dipetik (biru) dipotong menjadi jalur, dianjak, dihamparkan dan dilukis di atasnya (merah): transformasi itu kelihatan dalam karya itu sendiri, bukan sekadar dinyatakan dalam tulisan.</p>
      <p><b>AI</b>, menurut garis panduan pemarkahan 2026:</p>
      ${tbl(['allowed', "tidak dibenarkan"], [["AI generatif pada peringkat awal: penyelidikan, penjanaan idea, latihan, eksperimen, semakan semula", "AI generatif untuk menghasilkan karya akhir yang dihantar"], ["AI bukan generatif untuk menyunting imej anda sendiri, pada mana-mana peringkat", "Ciri generatif dalam perisian penyuntingan, dalam karya akhir: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>Imejan sedia ada termasuk “imagery generated by tools or systems”: ia juga mesti dipetik dan diubah secara nyata. Tidak mengkreditkan sumber atau menggunakan AI generatif untuk karya akhir boleh menyebabkan skor dibatalkan. Dan karya yang sama tidak boleh dihantar dalam lebih daripada satu portfolio AP Art and Design.</p>
`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "Sumber yang dipetik, diubah",
  },
  {
    kicker: '7.5', title: "Kritikan", sub: "huraikan, analisis, tafsir, nilai",
    body: `
      <p class="lede">Critique is looking at a work in a fixed order, from what is there to what it is worth. The same habits write your fields and judge your five.</p>
      <ul>
        <li><b>Describe</b>: “using words to communicate relevant information” (rubric terms). Point out and list the components, as the CED keeps saying: a red circle, three gray bars, a blue square.</li>
        <li><b>Analyze</b>: how the components interact (“analyzing interactions of components”). The red circle contrasts with the gray bars; the square balances the circle across the diagonal.</li>
        <li><b>Interpret</b>: “Interpretation is understanding based on personal experiences and perspectives”. Three viewers in the figure read the same work three ways. The CED counts the maker as a viewer too.</li>
        <li><b>Evaluate</b>: “using evidence to compare work with specific criteria, such as the artist’s or designer’s goals for making the work”. For the AP portfolio the criteria are the rubric’s.</li>
      </ul>
      <p>The CED’s method for evaluating: identify the components; focus on one and its visual connections to the others; ask whether the relationships are “clear and strong,” and whether other viewers read them the same way; consider how they could be strengthened to show synthesis; and identify specific skills, for example “how color is skillfully used to emphasize shapes that are integral to a graphic design concept.” Describing skills that way, with visual evidence, is what the course asks for.</p>
      <p><b>Feedback</b> is “information about how someone responds to a work,” spontaneous or structured, spoken, written or nonverbal; “ideally, feedback is constructive (useful).” Evaluative claims, by you or a viewer, “should be supported by visual evidence within the work.”</p>`,
    cam: { target: [ST.critique + 1.2, 2.8, 1], az: -6, el: 8, dist: 56 }, lit: 'describe', look: {}, scene: 'critique',
    fig: "Empat cara melihat",
  },
  {
    kicker: '7.5', title: "Konteks dan persembahan", sub: "bila, di mana, bagaimana, mengapa, oleh siapa; menunjukkan karya kepada penonton",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("Konteks ialah maklumat tentang bila, di mana, bagaimana, mengapa dan oleh siapa sesebuah karya dibuat dan dilihat. Konteks mempengaruhi cara karya ditafsir oleh pembuatnya dan oleh penonton.", 'CED')}
      <p>The course asks you to describe how materials, processes and ideas relate to context. One part of context is <b>art and design traditions</b>: comparing your materials, processes and ideas with those of other makers, “from the artist or designer working next to them to prehistoric cave painters,” and deciding “whether to align with or challenge those traditions.” Documenting those influences “can demonstrate integrity by acknowledging references and influences.”</p>
      <p><b>Presenting</b> is a set of decisions: “what to show, when to show it, how to show it, and to whom it is shown,” and “different ways of presenting work can lead to different interpretations—even for the artist or designer who made the work.” It can be:</p>
      <ul>
        <li><b>informal</b>: work in progress, with questions to get feedback on one component;</li>
        <li><b>formal</b>: a collection of finished works shown publicly to many viewers, perhaps with information about materials, processes and ideas.</li>
      </ul>
      <p>Showing work and recording what viewers say (what was shown, why, how and to whom, and how they read it) “can inform thinking and making.” For the exam, the portfolio is the presentation: the CED notes that the writing is part of it too.</p>`,
    cam: { target: [ST.critique, 3.0, 1], az: 6, el: 10, dist: 56 }, lit: 'context', look: { ctx: 1 }, scene: 'critique',
    fig: "Dibuat, dan dilihat",
  },
  {
    kicker: '7.6', title: "Memotret karya 2-D", sub: "cahaya sekata, tegak lurus dengan kanta, dipangkas pada tepi",
    body: `
      <p class="lede">Pembaca hanya melihat imej anda. Karya yang baik dalam foto yang gelap, condong dan berselerak diskor berdasarkan apa yang ditunjukkan oleh foto itu.</p>
      ${q("Apabila memotret karya seni dan reka bentuk serta dokumentasi proses secara digital untuk portfolio, penting untuk menyemak pencahayaan, fokus dan kejelasan keseluruhan setiap imej bagi memastikan ia boleh dibaca.", 'CED')}
      <p>CED menyenaraikan apa yang tidak membantu: imej yang ${M.BAD_IMAGES.slice(0, -1).join(', ')}, atau mempunyai ${M.BAD_IMAGES.at(-1)}. Rajah menyelesaikan pembetulan yang biasa dengan karya hipotesis ${M.PHOTO.W} × ${M.PHOTO.H} inci:</p>
      <ul>
        <li><b>Cahaya sekata.</b> Satu lampu pada ${M.PHOTO.ANG}° dari kiri, ${M.PHOTO.L} inci dari pusat, meninggalkan tepi jauh dengan ${pc(M.ONE_LAMP)} daripada cahaya yang diterima tepi dekat (hukum songsang kuasa dua, didarab dengan sudut). Lampu sepadan di sebelah kanan membawa setiap titik dalam lingkungan kira-kira ${pc(M.TWO_LAMP - 1)} daripada pusat. Cahaya siang yang meresap dari tingkap, tanpa matahari langsung, juga berkesan.</li>
        <li><b>Tegak lurus dengan kanta.</b> Condongkan karya ${M.PHOTO.tilt}° kepada kamera sejauh ${M.PHOTO.cam} inci dan tepi jauhnya menjadi ${pc(1 - M.KEY)} lebih sempit daripada tepi dekat: keystone (trapezium). Letakkan kamera pada garis tengah karya, dengan kanta selari dengan permukaan.</li>
        <li><b>Dipangkas pada tepi.</b> Penuhkan bingkai, kemudian pangkas dinding, easel dan tangan anda: tiada latar belakang yang mengganggu.</li>
        <li><b>Warna tepat dan fokus.</b> Padankan foto dengan karya seperti yang kelihatan secara langsung (imbangan putih, tanpa penapis), dan pastikan ia tajam. Anda mengesahkan bahawa imej anda “accurately represent my actual work.”</li>
      </ul>
      <p>Nasihat fail CED: sunting dalam fail beresolusi tinggi, kemudian simpan salinan yang memenuhi spesifikasi AP Digital Portfolio (disiarkan di apstudents.org/digitalportfolio), dan simpan imej “in more than one location.”</p>
`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "Cahaya, sudut, pangkasan",
  },
  {
    kicker: '7.7', title: "Bagaimana portfolio menjadi skor", sub: "dua bahagian, berpemberat; pembaca; skor 2025",
    body: `
      <p class="lede">Setiap bahagian mendapat skornya sendiri; kedua-duanya diberi pemberat dan digabungkan menjadi satu skor AP daripada 1 hingga 5.</p>
      ${tbl(['part', "pemberat dalam bahagiannya", "bahagian daripada skor AP"], [...M.SI_ROWS.map(r => [`Sustained Investigation, baris ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (satu skor holistik, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>Jadi Selected Works menanggung pemberat lebih besar daripada mana-mana satu baris Sustained Investigation: ${M.SW.weight}% berbanding ${M.ofTotal(SIR('B').w)}% bagi baris B atau C.</p>
      <p><b>Pembaca.</b> Portfolio diskor oleh fakulti kolej dan guru AP pakar. Bagi kedua-dua bahagian, “multiple readers independently score student work” (setiap bahagian dibaca oleh sekurang-kurangnya ${M.READERS} pembaca), dan jika skor mereka berbeza, “an experienced reading leader adjudicates and assigns a final score.” Skor itu “are weighted and converted into a composite AP score on a 1–5 scale.” Skor AP adalah berasaskan kriteria, bukan lengkung.</p>
      <p><b>Skor 2025</b>, AP Seni dan Reka Bentuk 2-D (${M.N2025.toLocaleString('en-US')} pelajar):</p>
      ${tbl(["Skor AP", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% mendapat skor 3 atau lebih. Skor yang paling biasa ialah 3.</p>
`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "Pemberat dan skor 2025",
  },
  {
    kicker: '7.8', title: "Memilih lima", sub: "sintesis terkuat, kemahiran terkuat, idea kelihatan",
    body: `
      <p class="lede">Anda mungkin mempunyai lebih banyak karya siap daripada tempat yang ada. Pilih ${n} yang paling baik menunjukkan apa yang dihargai rubrik, kerana set itu diskor bersama.</p>
      <ul>
        <li><b>Sintesis dahulu.</b> Tahap 5 meminta hubungan yang “evident and demonstrate synthesis.” Karya yang cantik tetapi bahan dan ideanya tiada kaitan antara satu sama lain ialah bukti untuk tahap yang lebih rendah.</li>
        <li><b>Kemahiran.</b> Pilih karya dengan kemahiran 2-D yang baik hingga maju: kawalan unsur dan prinsip yang jelas.</li>
        <li><b>Idea, kelihatan.</b> CED mahukan “visual evidence of the written idea in all five works.” Jika anda tidak dapat menunjukkan di mana idea itu kelihatan, pilih karya lain atau tulis semula.</li>
        <li><b>Konsistensi.</b> Skor mengikut pemberat bukti, lebih separuh daripada bukti. Dengan empat karya yang kukuh dan satu yang lemah, kebanyakan bukti kukuh; dengan tiga dan dua, majoriti bergantung pada satu karya. Gantikan yang paling lemah dan bukannya menambah karya untuk kepelbagaian.</li>
        <li><b>Berkaitan atau tidak</b> terpulang kepada anda; kedua-duanya dibenarkan. Set yang berkaitan boleh menunjukkan julat; set yang tidak berkaitan mesti berdiri karya demi karya.</li>
        <li><b>Kemudian tulisan</b>: setiap medan, kesemua ${n} karya, mengenal pasti bahan, proses dan idea. Tanpanya set itu dihadkan kepada 2.</li>
      </ul>
      <p>Rajah menyusun ${M.POOL.length} calon hipotesis, masing-masing berlabel tahap kemahiran dan sintesisnya; ${n} yang mempunyai kedua-duanya paling kuat, dengan idea kelihatan, naik ke dinding. Selected Works boleh termasuk karya daripada Sustained Investigation anda. Sediakan masa untuk memotret dan menulis sebelum ${M.DEADLINE}.</p>
`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "Sepuluh calon, lima dipilih",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} Selected Works: setiap satu karya siap, diskor bersama yang lain sebagai satu set.`, facts: s => [['now', `karya ${M.cycle(s, 'wall', n).k + 1} daripada ${n}`], ["pemberat bahagian", `${M.SW.weight}%`]] },
  motif: { text: "Motif bersama: bulatan merah mengaitkan tiga karya. Dua yang lain tidak berkaitan, menjadikan set itu satu gabungan, yang dibenarkan oleh CED.", facts: () => [['allowed', "berkaitan, tidak berkaitan, atau kedua-duanya"]] },
  cards: { text: "Bukti bertulis di sebelah setiap karya: idea kelihatan secara visual, bahan, proses, alat digital, petikan imej.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Bahan: ${M.MPI[0].def}.`, facts: () => [["medan bertulis", `${lim('materials')} characters`]] },
  proc: { text: `Proses: ${M.MPI[1].def}.`, facts: () => [["medan bertulis", `${lim('processes')} characters`]] },
  idea: { text: `Idea: ${M.MPI[2].def}.`, facts: () => [["medan bertulis", `${lim('ideas')} characters`]] },
  links: { text: "Hubungan yang kelihatan antara komponen: karya itu berkaitan, tetapi setiap bahagian masih boleh diangkat keluar.", facts: () => [["tahap rubrik", "3 hingga 4: jelas"]] },
  whole: { text: "Sintesis: “coalescence/integration of materials, processes, and ideas.” Kesan gabungan lebih besar daripada bahagian-bahagiannya.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["tahap rubrik", '5']] },
  rubric: { text: "Rubrik: baris A (bukti bertulis), B (kemahiran 2-D), C (bahan, proses, idea); lajur ialah lima mata skor. Merah: tempat bukti berada.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "Peraturan keputusan A: tulisan yang tidak mengenal pasti bahan, proses dan idea hanya membenarkan mata skor 1 dan 2; tulisan yang langsung tidak berkaitan menghadkan skor kepada 2.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "Skor: tempat bukti visual berada, melainkan peraturan bukti bertulis menghadkannya.", facts: s => [["bukti visual", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "Had setiap medan, dalam aksara, termasuk ruang.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Catatan bagi satu karya hipotesis, ${M.WORK}: set yang lemah, kemudian set yang kukuh.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "Foto sedia ada. Menggunakannya dibenarkan, jika dipetik dan diubah secara nyata.", facts: () => [['must', "berikan kredit penuh"]] },
  transform: { text: "Karya pelajar: sumber dipotong menjadi jalur, dianjak, dihamparkan dan dilukis di atasnya. Perubahan itu kelihatan dalam karya.", facts: () => [['must', "melangkaui sekadar penyalinan"]] },
  cite: { text: "Petikan imej: dari mana sumber itu datang, dalam medan karya itu sendiri.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "Karya pelajar hipotesis: bulatan merah, tiga palang kelabu, segi empat sama biru pada papan cerah.", facts: () => [['components', "3 rupa"]] },
  describe: { text: "Huraikan: tunjukkan dan senaraikan apa yang ada, tanpa menilainya lagi.", facts: () => [['found', "bulatan merah, palang kelabu, segi empat sama biru"]] },
  analyze: { text: "Analisis: bagaimana komponen berinteraksi. Kontras (merah berbanding kelabu) dan keseimbangan (segi empat sama berbanding bulatan).", facts: () => [['principles', "kontras, keseimbangan, pengulangan"]] },
  viewers: { text: "Tafsir: penonton membaca karya melalui pengalaman mereka sendiri. Pembuat juga seorang penonton.", facts: () => [['readings', "3, semuanya berbeza"]] },
  criteria: { text: "Nilai: bandingkan karya dengan kriteria, menggunakan bukti visual. Untuk portfolio, kriteria rubrik.", facts: () => [['criteria', "sintesis, kemahiran 2-D, idea jelas"]] },
  context: { text: "Konteks: bila, di mana, bagaimana, mengapa dan oleh siapa sesebuah karya dibuat dan dilihat.", facts: () => M.CONTEXT.map(c => [c, "dibuat · dilihat"]) },
  workP: { text: `Karya hipotesis ${M.PHOTO.W} × ${M.PHOTO.H} inci pada dinding. Warna kelabunya menunjukkan berapa banyak cahaya yang diterima setiap bahagian.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["lampu dipasang", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Dua lampu sepadan pada ${M.PHOTO.ANG}°, satu di setiap sisi, ${M.PHOTO.L} inci dari pusat.`, facts: () => [["satu lampu: tepi jauh", `${pc(M.ONE_LAMP)} daripada tepi dekat`], ["dua lampu: tepi", `${pc(M.TWO_LAMP)} daripada pusat`]] },
  camera: { text: `Kamera pada garis tengah karya, ${M.PHOTO.cam} inci jauhnya, kanta selari dengan permukaan.`, facts: () => [[`dicondongkan ${M.PHOTO.tilt}°`, `tepi jauh ${pc(M.KEY)} lebar`]] },
  photo: { text: "Apa yang dirakam kamera. Dipangkas pada tepi karya pada akhirnya, tanpa dinding di sekelilingnya.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `Pemberat skor AP: Selected Works ${M.SW.weight}%; empat baris Sustained Investigation ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `Pembaca: setiap bahagian dibaca oleh sekurang-kurangnya ${M.READERS}, secara bebas; ketua pembaca membuat keputusan apabila skor berbeza.`, facts: () => [["pembaca bagi setiap bahagian", `sekurang-kurangnya ${M.READERS}`]] },
  dist: { text: `AP Seni dan Reka Bentuk 2-D, 2025: ${M.N2025.toLocaleString('en-US')} pelajar. Merah: skor 3 dan ke atas.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "Calon yang tertinggal di atas meja: kemahiran atau sintesis lebih lemah, atau idea yang tidak kelihatan dalam karya.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `${n} yang dipilih: kemahiran dan sintesis terkuat bersama, masing-masing dengan idea kelihatan.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `kemahiran ${M.POOL[i].skill} · sintesis ${M.POOL[i].mpi}`]) },
};
