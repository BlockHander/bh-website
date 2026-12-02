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
    kicker: "Bab 7", title: "Selected Works dan penyajiannya", sub: "sintesis, kritik, tulisan, dan skor",
    body: `
      <p class="lede">The AP 2-D Art and Design exam has no test day and no written exam. It is a portfolio: images of your work, and the words you write about them. This chapter is about the part that rests on ${n} works, and about presenting work so that readers can see what you did.</p>
      <p>The figure shows the Selected Works section as a reader meets it: ${n} works, each with its <b>written evidence</b> underneath. The two are read together. The writing is not an essay; it is a few short fields per work, each with a character limit, and it is scored.</p>
      <p>This is Big Idea 3 of the course framework, Present Art and Design:</p>
      ${q("Seniman dan desainer membuat pilihan tentang cara menyajikan karya mereka. Pilihan mereka memengaruhi interpretasi penonton.", "CED, Big Idea 3")}
      <p>The chapter follows that idea through the exam: what Selected Works asks for (${M.SW.weight}% of the score); <b>synthesis</b> of materials, processes and ideas, and how to describe it; the rubric and its decision rules, exactly; writing the fields for each work; citing sources; critique, context and presenting work to viewers; photographing 2-D work; how the two sections become one AP score; and choosing which ${n} works to send. The Sustained Investigation and its rubric are Chapter 6.</p>
      <p>The portfolio is submitted through the AP Digital Portfolio. The 2027 deadline is ${M.DEADLINE}.</p>`,
    cam: { target: [ST.wall, 1.6, 0], az: -6, el: 8, dist: 56 }, lit: 'works', look: {}, scene: 'wall',
    fig: "Lima karya dan tulisannya",
  },
  {
    kicker: '7.1', title: "Apa yang diminta Selected Works", sub: "lima karya; berhubungan, tak berhubungan, atau keduanya",
    body: `
      <p class="lede">Selected Works is your strongest finished work: ${n} digital images of ${n} works that each, in the CED’s words, “demonstrate synthesis of materials, processes, and ideas using 2-D art and design skills.”</p>
      <ul>
        <li><b>Any mix.</b> “The submission can be a group of related works, unrelated works, or a combination of related and unrelated works.” In the figure the first three are related (one red circle, worked three ways) and the last two are unrelated: a combination.</li>
        <li><b>Overlap is allowed.</b> These works “may also be submitted in the Sustained Investigation section, but they don’t have to be.”</li>
        <li><b>No preferred style.</b> “There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.” For 2-D: graphic design, digital imaging, photography, collage, fabric design, weaving, fashion design, fashion illustration, painting and printmaking are among the possibilities; still images from videos or film and composite images are accepted.</li>
        <li><b>2-D skills.</b> Each work should show the 2-D elements and principles at work (Chapters 1–5). Work in another form can go in, but the CED notes it is more likely to succeed if it shows synthesis “using skills related to the designated portfolio type”: here, 2-D skills.</li>
      </ul>
      <p>The ${n} works are scored <b>collectively and holistically</b> on three criteria:</p>
      ${tbl(["kriteria penilaian"], [["Buat karya yang menunjukkan keterampilan 2-D"], ["Buat karya yang menunjukkan sintesis bahan, proses, dan gagasan"], ["Identifikasi, secara tertulis, bahan, proses, dan gagasan yang dipakai"]])}
      <p>The CED names what the most successful submissions show: advanced 2-D skills, synthesis of materials, processes, and ideas, and “visual evidence of the written idea in all five works of art.”</p>`,
    cam: { target: [ST.wall, 2.4, 0], az: 4, el: 6, dist: 52 }, lit: 'motif', look: { rel: 1 }, scene: 'wall',
    fig: "Berhubungan, tak berhubungan, atau keduanya",
  },
  {
    kicker: '7.2', title: "Sintesis", sub: "tak berhubungan, berhubungan, tersintesis",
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
    kicker: '7.2', title: "Bahan, proses, dan gagasan", sub: "arti tiap kata, dan menjelaskan sintesis",
    body: `
      <p class="lede">The rubric uses the three words in exact senses, and the written fields ask for each one separately.</p>
      ${tbl(['term', "definisi dalam rubrik", "contohnya"], [["Bahan", `“${M.MPI[0].def}”`, "gouache, kardus temuan, kertas cyanotype, benang, sensor kamera ponsel"], ["Proses", `“${M.MPI[1].def}”`, "memotong, melapisi, menutup (masking), mencetak, menjahit, memindai; dan yang konseptual: mengumpulkan, mengurutkan, menerjemahkan, menghapus"], ["Gagasan", `“${M.MPI[2].def}”`, "menunggu sebagai ritual bersama; ingatan sebagai sesuatu yang terkikis; peta sebagai sejenis potret"]])}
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
    fig: "Bahan, proses, gagasan",
  },
  {
    kicker: '7.3', title: "Rubrik Selected Works", sub: "satu skor dari 1 sampai 5, dari tiga kriteria",
    body: `
      <p class="lede">Selected Works mendapat satu skor holistik dari 1 sampai 5. Tiga kriteria dibaca bersama: A, bukti tertulis; B, keterampilan 2-D; C, bahan, proses, dan gagasan.</p>
      ${tbl(['', "A. bukti tertulis", "B. bukti visual keterampilan 2-D", "C. hubungan visual di antara bahan, proses, dan gagasan"], M.LEVELS.slice().reverse().map(l => [`<b>${l}</b>`, M.RUB_A[l], M.RUB_B[l], M.RUB_C[l]]))}
      <p>Bacalah kolom-kolomnya. <b>A</b> berubah sekali, antara 2 dan 3: “may identify” menjadi “identifies.” <b>B</b> naik satu tingkat tiap langkah: sedikit atau tidak ada, dasar, menengah, baik, tingkat lanjut. <b>C</b> adalah “little to no evidence” pada 1 maupun 2, lalu terlihat tetapi tidak jelas, terlihat, dan, hanya pada 5, “evident and demonstrate synthesis.”</p>
      <p>Catatan penilaian umum:</p>
      ${q("Saat menerapkan rubrik, berikan skor berdasarkan mayoritas bukti. Jawaban mungkin tidak memenuhi semua kriteria. Jika bukti tertulis sama sekali tidak berkaitan dengan karya, skor maksimum yang mungkin adalah 2.", "Pedoman Penilaian 2026, Selected Works")}
      <p><b>Mayoritas bukti</b> didefinisikan dalam istilah rubrik sebagai “more than half.” ${n} karya dinilai sebagai satu set, jadi skornya adalah tempat sebagian besar bukti berada, bukan karya terbaik atau terburuk. Pada gambar ini, kotak tempat bukti portofolio hipotetis berada diwarnai merah muda, dan penanda di bawahnya menunjukkan skor yang diperolehnya.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.0, 0], az: -4, el: 6, dist: 52 }, lit: 'rubric', look: {}, scene: 'rubric',
    fig: "Tiga kriteria, lima tingkat",
  },
  {
    kicker: '7.3', title: "Aturan keputusan", sub: "gerbang bukti tertulis, tingkat keterampilan, sintesis",
    body: `
      <p class="lede">Aturan keputusan rubrik menjelaskan cara membacanya, dalam tiga langkah.</p>
      <p><b>A. Tinjau bukti tertulis.</b></p>
      ${q("Jika bukti tertulis tidak mengidentifikasi bahan, proses, dan gagasan, portofolio hanya memenuhi syarat untuk poin skor 1 dan 2. Jika bukti tertulis mengidentifikasi bahan, proses, dan gagasan, portofolio memenuhi syarat untuk kelima poin skor.", "Aturan keputusan A")}
      <p>Ini adalah gerbang, dinding biru pada gambar. Sekuat apa pun karyanya, tulisan yang tidak mengidentifikasi ketiganya membatasi skor di 2. Tulisan yang “completely unrelated to the works” juga dibatasi di 2.</p>
      <p><b>B. Tinjau keterampilan 2-D</b> untuk menemukan tingkat pencapaiannya:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['skills', ...M.LEVELS.map(l => M.SKILL_LVL[l])]])}
      <p><b>C. Baca bukti tertulis, lalu evaluasi hubungan visual</b> di antara bahan, proses, dan gagasan:</p>
      ${tbl(['level', '1', '2', '3', '4', '5'], [['relationships', ...M.LEVELS.map(l => M.MPI_LVL[l])]])}
      <p>Gambar ini menjalankan ${M.CASES.length} portofolio hipotetis. Dua portofolio dengan karya baik yang sama (tingkat 4) mendapat ${M.swScore('identifies', 4)} dan ${M.swScore('missing', 4)}: yang kedua membiarkan kolom gagasannya berisi judul saja. Penilaian juga hanya melihat apa yang dibuat siswa: “Automated imagery is not evidence of skill,” dan citra AI generatif pada karya akhir tidak dikreditkan; pembaca hanya menilai bagian yang dibuat siswa.</p>`,
    cam: { target: [ST.rubric - 0.6, 3.4, 0], az: 6, el: 10, dist: 54 }, lit: 'gate', look: {}, scene: 'rubric',
    fig: "Gerbang bukti tertulis",
  },
  {
    kicker: '7.4', title: "Kolom tulisan", sub: "lima kolom per karya, dan batasnya",
    body: `
      <p class="lede">Untuk masing-masing dari ${n} karya, kamu mengisi lima kolom singkat. Masing-masing punya batas karakter, “including spaces.”</p>
      ${tbl(['field', "Selected Works", "Sustained Investigation"], [["Gagasan terlihat secara visual", `${lim('ideas')}`, '—'], ["Bahan yang dipakai", `${lim('materials')}`, `${M.limit('materials', 'SI')}`], ["Proses yang dipakai", `${lim('processes')}`, `${M.limit('processes', 'SI')}`], ["Alat digital", `${lim('digital')}`, `${M.limit('digital', 'SI')}`], ["Sitasi gambar", `${lim('citation')}`, `${M.limit('citation', 'SI')}`]])}
      <p>Dua perbedaan dari Sustained Investigation: Selected Works menanyakan <b>gagasan yang terlihat secara visual</b> pada setiap karya, dan kolom prosesnya lebih pendek (${lim('processes')} karakter, bukan ${M.limit('processes', 'SI')}). Sustained Investigation juga menanyakan ukuran setiap karya dan dua perintah masing-masing ${M.SI.prompt} karakter (Bab 6).</p>
      <p>CED menyatakan apa yang dihargai pembaca:</p>
      ${q("Jawaban yang paling berhasil dalam penilaian adalah yang jelas berhubungan dengan gambar karya yang dikumpulkan, yang menjawab perintah secara langsung dan lengkap, dan yang memberikan bukti tambahan tentang sintesis bahan, proses, dan gagasan yang terampil seperti terlihat pada karya. Jawaban tidak dievaluasi dari ejaan, tata bahasa, atau tanda baca yang benar.", "CED, Bagian Selected Works")}
      <p>Pada gambar ini setiap batang sepanjang yang diizinkan kolomnya. Ejaan tidak dihitung, tetapi relevansi dihitung: sebuah kolom harus menjawab perintahnya sendiri, tentang karya di sampingnya.</p>`,
    cam: { target: [ST.fields + 0.4, 3.0, 0], az: -4, el: 6, dist: 50 }, lit: 'tracks', look: {}, scene: 'fields',
    fig: "Lima kolom dan batasnya",
  },
  {
    kicker: '7.4', title: "Menulis bukti yang kuat", sub: "spesifik, kurang kentara, dan terlihat dalam karya",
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
    fig: "Isian yang lemah, lalu yang kuat",
  },
  {
    kicker: '7.4', title: "Sumber, sitasi, dan AI", sub: "integritas artistik: kutip dan transformasikan",
    body: `
      <p class="lede">Semua karya yang dikumpulkan harus ciptaan asli siswa. Apa pun yang kamu pakai yang sudah ada harus diberi kredit, dan kamu ubah.</p>
      <p>Saat mengumpulkan, kamu menyatakan: “I hereby affirm that all works in this portfolio were done by me and that these images accurately represent my actual work.” Karya yang memakai “preexisting photographs, images, or works of any kind” harus keduanya:</p>
      <ul>
        <li>“Give full credit to any preexisting work” (kolom <b>sitasi gambar</b>, hingga ${lim('citation')} karakter);</li>
        <li>“Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.”</li>
      </ul>
      <p>Pada gambar ini, foto sumber yang dikutip (biru) dipotong menjadi strip, digeser, dibentangkan, dan digambari (merah): transformasinya terlihat dalam karya itu sendiri, bukan sekadar diklaim dalam tulisan.</p>
      <p><b>AI</b>, menurut pedoman penilaian 2026:</p>
      ${tbl(['allowed', "tidak diizinkan"], [["AI generatif pada tahap awal: riset, ideasi, latihan, eksperimen, revisi", "AI generatif untuk membuat karya akhir yang dikumpulkan"], ["AI non-generatif untuk menyunting gambarmu sendiri, di tahap mana pun", "Fitur generatif di dalam perangkat lunak penyuntingan, pada karya akhir: “Any AI feature that generates or inserts new content … is treated as generative.”"]])}
      <p>Citra yang sudah ada mencakup “imagery generated by tools or systems”: ia juga harus dikutip dan jelas ditransformasi. Tidak memberi kredit pada sumber atau memakai AI generatif untuk karya akhir dapat membuat skor dibatalkan. Dan karya yang sama tidak boleh dikumpulkan di lebih dari satu portofolio AP Art and Design.</p>`,
    cam: { target: [ST.source - 0.4, 3.2, 0], az: -4, el: 6, dist: 44 }, lit: 'transform', look: {}, scene: 'source',
    fig: "Sumber yang dikutip, ditransformasi",
  },
  {
    kicker: '7.5', title: "Kritik", sub: "deskripsikan, analisis, tafsirkan, evaluasi",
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
    kicker: '7.5', title: "Konteks dan penyajian", sub: "kapan, di mana, bagaimana, mengapa, oleh siapa; menunjukkan karya kepada penonton",
    body: `
      <p class="lede">The same work means different things in different places and to different people. That is context, and presenting is choosing it.</p>
      ${q("Konteks adalah informasi tentang kapan, di mana, bagaimana, mengapa, dan oleh siapa sebuah karya dibuat dan dilihat. Konteks memengaruhi cara karya ditafsirkan oleh pembuatnya dan oleh penonton.", 'CED')}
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
    kicker: '7.6', title: "Memotret karya 2-D", sub: "cahaya merata, lurus terhadap lensa, dipotong sampai tepi karya",
    body: `
      <p class="lede">Pembaca hanya melihat gambarmu. Karya yang bagus dalam foto yang gelap, miring, dan berantakan dinilai dari apa yang ditunjukkan foto itu.</p>
      ${q("Saat memotret karya seni dan desain serta dokumentasi proses secara digital untuk portofolio, penting untuk memeriksa pencahayaan, fokus, dan kejernihan keseluruhan setiap gambar agar mudah dibaca.", 'CED')}
      <p>CED mendaftar apa yang tidak membantu: gambar yang ${M.BAD_IMAGES.slice(0, -1).join(', ')}, atau yang punya ${M.BAD_IMAGES.at(-1)}. Gambar ini membahas perbaikan yang lazim dengan karya hipotetis ${M.PHOTO.W} × ${M.PHOTO.H} inci:</p>
      <ul>
        <li><b>Cahaya merata.</b> Satu lampu pada ${M.PHOTO.ANG}° dari kiri, ${M.PHOTO.L} inci dari tengah, membuat tepi jauh mendapat ${pc(M.ONE_LAMP)} dari cahaya yang diterima tepi dekat (hukum kuadrat terbalik, dikali sudutnya). Lampu serupa di kanan membuat setiap titik berada dalam kisaran ${pc(M.TWO_LAMP - 1)} dari tengah. Cahaya siang yang menyebar dari jendela, tanpa sinar matahari langsung, juga berhasil.</li>
        <li><b>Lurus terhadap lensa.</b> Miringkan karya ${M.PHOTO.tilt}° terhadap kamera sejauh ${M.PHOTO.cam} inci dan tepi jauhnya tampak ${pc(1 - M.KEY)} lebih sempit daripada tepi dekat: sebuah keystone. Letakkan kamera pada garis tengah karya, dengan lensa sejajar permukaan.</li>
        <li><b>Dipotong sampai tepi.</b> Penuhi frame, lalu potong dinding, easel, dan tanganmu: tanpa latar yang mengganggu.</li>
        <li><b>Warna akurat dan fokus.</b> Samakan foto dengan karya seperti tampak langsung (white balance, tanpa filter), dan jaga tetap tajam. Kamu menyatakan bahwa gambarmu “accurately represent my actual work.”</li>
      </ul>
      <p>Saran file dari CED: edit dalam file beresolusi tinggi, lalu simpan salinan yang memenuhi spesifikasi AP Digital Portfolio (diposting di apstudents.org/digitalportfolio), dan simpan gambar “in more than one location.”</p>`,
    cam: { target: [ST.photo + 6.5, 2.6, 3], az: 6, el: 22, dist: 76 }, lit: 'lamps', look: {}, scene: 'photo',
    fig: "Cahaya, sudut, pemotongan",
  },
  {
    kicker: '7.7', title: "Bagaimana portofolio menjadi skor", sub: "dua bagian, berbobot; pembaca; skor 2025",
    body: `
      <p class="lede">Setiap bagian mendapat skornya sendiri; keduanya dibobot dan digabung menjadi satu skor AP dari 1 sampai 5.</p>
      ${tbl(['part', "bobot dalam bagiannya", "porsi dari skor AP"], [...M.SI_ROWS.map(r => [`Sustained Investigation, baris ${r.key}: ${r.name}`, `${r.w}%`, `${M.ofTotal(r.w)}%`]), ["Selected Works (satu skor holistik, 1–5)", '—', `${M.SW.weight}%`]])}
      <p>Jadi Selected Works memikul bobot lebih besar daripada satu baris Sustained Investigation mana pun: ${M.SW.weight}% dibandingkan ${M.ofTotal(SIR('B').w)}% untuk baris B atau C.</p>
      <p><b>Pembaca.</b> Portofolio dinilai oleh dosen perguruan tinggi dan guru AP ahli. Untuk kedua bagian, “multiple readers independently score student work” (setiap bagian dibaca oleh sedikitnya ${M.READERS} pembaca), dan bila skor mereka berbeda, “an experienced reading leader adjudicates and assigns a final score.” Skor-skor itu “are weighted and converted into a composite AP score on a 1–5 scale.” Skor AP bersifat acuan kriteria, tidak dikurvakan.</p>
      <p><b>Skor 2025</b>, AP 2-D Art and Design (${M.N2025.toLocaleString('en-US')} siswa):</p>
      ${tbl(["Skor AP", ...M.DIST.map(d => d.s)], [['students', ...M.DIST.map(d => `${d.p}%`)]])}
      <p>${M.PASS}% mendapat skor 3 atau lebih tinggi. Skor yang paling umum adalah 3.</p>`,
    cam: { target: [ST.score - 3, 3.0, 0], az: -4, el: 6, dist: 58 }, lit: 'weights', look: {}, scene: 'score',
    fig: "Bobot dan skor 2025",
  },
  {
    kicker: '7.8', title: "Memilih kelima karya", sub: "sintesis terkuat, keterampilan terkuat, gagasan terlihat",
    body: `
      <p class="lede">Kamu mungkin punya lebih banyak karya jadi daripada slot yang tersedia. Pilih ${n} yang paling baik menunjukkan apa yang dihargai rubrik, karena set itu dinilai bersama.</p>
      <ul>
        <li><b>Sintesis dulu.</b> Tingkat 5 menuntut hubungan yang “evident and demonstrate synthesis.” Karya indah yang bahan dan gagasannya tak ada hubungannya adalah bukti untuk tingkat yang lebih rendah.</li>
        <li><b>Keterampilan.</b> Pilih karya dengan keterampilan 2-D baik hingga tingkat lanjut: penguasaan elemen dan prinsip yang jelas.</li>
        <li><b>Gagasan, terlihat.</b> CED menginginkan “visual evidence of the written idea in all five works.” Jika kamu tidak bisa menunjuk di mana gagasan itu tampak, pilih karya lain atau tulis ulang.</li>
        <li><b>Konsistensi.</b> Skor mengikuti mayoritas bukti, lebih dari separuh. Dengan empat karya kuat dan satu lemah, sebagian besar bukti kuat; dengan tiga dan dua, mayoritas bergantung pada satu karya. Ganti yang terlemah daripada menambah karya demi variasi.</li>
        <li><b>Berhubungan atau tidak</b> adalah pilihanmu; keduanya diizinkan. Set yang berhubungan bisa menunjukkan rentang; set yang tak berhubungan harus berdiri karya demi karya.</li>
        <li><b>Lalu tulisannya</b>: setiap kolom, di semua ${n} karya, mengidentifikasi bahan, proses, dan gagasan. Tanpa itu set dibatasi di 2.</li>
      </ul>
      <p>Gambar ini memilah ${M.POOL.length} kandidat hipotetis, masing-masing diberi label tingkat keterampilan dan sintesisnya; ${n} yang terkuat di keduanya, dengan gagasan yang terlihat, naik ke dinding. Selected Works boleh memuat karya dari Sustained Investigation-mu. Sisakan waktu untuk memotret dan menulis sebelum ${M.DEADLINE}.</p>`,
    cam: { target: [ST.choose, 2.8, 1], az: -4, el: 14, dist: 58 }, lit: 'chosen', look: {}, scene: 'choose',
    fig: "Sepuluh kandidat, lima terpilih",
  },
];

const fieldOf = s => M.fieldsAt(M.U(s, 'fields'));
const cs = s => M.caseAt(s);
export const PLATES = {
  works: { text: `${n} Selected Works: masing-masing karya jadi, dinilai bersama yang lain sebagai satu set.`, facts: s => [['now', `karya ${M.cycle(s, 'wall', n).k + 1} dari ${n}`], ["bobot bagian", `${M.SW.weight}%`]] },
  motif: { text: "Motif bersama: lingkaran merah menghubungkan tiga karya. Dua lainnya tak berhubungan, sehingga set ini adalah kombinasi, yang diizinkan CED.", facts: () => [['allowed', "berhubungan, tak berhubungan, atau keduanya"]] },
  cards: { text: "Bukti tertulis di samping tiap karya: gagasan yang terlihat secara visual, bahan, proses, alat digital, sitasi gambar.", facts: () => F.map(f => [f.name, `${f.max} characters`]) },
  mat: { text: `Bahan: ${M.MPI[0].def}.`, facts: () => [["kolom tulisan", `${lim('materials')} characters`]] },
  proc: { text: `Proses: ${M.MPI[1].def}.`, facts: () => [["kolom tulisan", `${lim('processes')} characters`]] },
  idea: { text: `Gagasan: ${M.MPI[2].def}.`, facts: () => [["kolom tulisan", `${lim('ideas')} characters`]] },
  links: { text: "Hubungan yang terlihat di antara komponen: karya itu berhubungan, tetapi setiap bagian masih bisa dicabut.", facts: () => [["tingkat rubrik", "3 sampai 4: terlihat"]] },
  whole: { text: "Sintesis: “coalescence/integration of materials, processes, and ideas.” Efek gabungannya lebih besar daripada bagian-bagiannya.", facts: s => [['now', M.STAGES[M.synthStage(M.U(s, 'synth'))]], ["tingkat rubrik", '5']] },
  rubric: { text: "Rubrik: baris A (bukti tertulis), B (keterampilan 2-D), C (bahan, proses, gagasan); kolom lima poin skor. Merah: tempat bukti berada.", facts: s => [['case', cs(s).text], ['score', `${cs(s).score}`]] },
  gate: { text: "Aturan keputusan A: tulisan yang tidak mengidentifikasi bahan, proses, dan gagasan hanya menyisakan poin skor 1 dan 2; tulisan yang sama sekali tak berkaitan membatasi skor di 2.", facts: s => [['writing', M.WRITTEN[cs(s).written]], ['capped', cs(s).capped ? 'yes' : 'no']] },
  score: { text: "Skor: tempat bukti visual berada, kecuali aturan bukti tertulis membatasinya.", facts: s => [["bukti visual", `${cs(s).level}`], ['score', `${cs(s).score}`]] },
  tracks: { text: "Batas tiap kolom, dalam karakter, termasuk spasi.", facts: () => F.map(f => [f.name, `${f.max}`]) },
  entries: { text: `Isian untuk satu karya hipotetis, ${M.WORK}: set yang lemah, lalu set yang kuat.`, facts: s => { const p = fieldOf(s), e = p.strong ? M.STRONG : M.WEAK; return [['set', p.strong ? 'strong' : 'weak'], ...F.slice(0, 3).map(f => [f.name, `${M.LEN(e[f.key])} of ${f.max}`])]; } },
  sourceA: { text: "Foto yang sudah ada. Memakainya diizinkan, jika dikutip dan jelas ditransformasi.", facts: () => [['must', "beri kredit penuh"]] },
  transform: { text: "Karya siswa: sumber dipotong menjadi strip, digeser, dibentangkan, dan digambari. Perubahannya terlihat dalam karya.", facts: () => [['must', "melampaui sekadar duplikasi"]] },
  cite: { text: "Sitasi gambar: dari mana sumber berasal, di kolom milik karya itu sendiri.", facts: () => [['limit', `${lim('citation')} characters`]] },
  workC: { text: "Karya siswa hipotetis: lingkaran merah, tiga batang abu-abu, persegi biru di atas papan terang.", facts: () => [['components', "3 bentuk"]] },
  describe: { text: "Deskripsikan: tunjuk dan daftar apa yang ada, tanpa menilainya dulu.", facts: () => [['found', "lingkaran merah, batang abu-abu, persegi biru"]] },
  analyze: { text: "Analisis: bagaimana komponen berinteraksi. Kontras (merah terhadap abu-abu) dan keseimbangan (persegi terhadap lingkaran).", facts: () => [['principles', "kontras, keseimbangan, pengulangan"]] },
  viewers: { text: "Tafsirkan: penonton membaca karya lewat pengalaman mereka sendiri. Pembuatnya juga penonton.", facts: () => [['readings', "3, semuanya berbeda"]] },
  criteria: { text: "Evaluasi: bandingkan karya dengan kriteria, memakai bukti visual. Untuk portofolio, kriteria rubrik.", facts: () => [['criteria', "sintesis, keterampilan 2-D, gagasan terlihat"]] },
  context: { text: "Konteks: kapan, di mana, bagaimana, mengapa, dan oleh siapa sebuah karya dibuat dan dilihat.", facts: () => M.CONTEXT.map(c => [c, "dibuat · dilihat"]) },
  workP: { text: `Karya hipotetis ${M.PHOTO.W} × ${M.PHOTO.H} inci di dinding. Tingkat abu-abunya menunjukkan seberapa banyak cahaya yang diterima tiap bagian.`, facts: s => { const p = M.photoU(M.U(s, 'photo')); return [["lampu menyala", p.two > 0.5 ? '2' : '1'], ['tilt', `${Math.round(M.PHOTO.tilt * p.tilt)}°`]]; } },
  lamps: { text: `Dua lampu serupa pada ${M.PHOTO.ANG}°, satu di tiap sisi, ${M.PHOTO.L} inci dari tengah.`, facts: () => [["satu lampu: tepi jauh", `${pc(M.ONE_LAMP)} dari tepi dekat`], ["dua lampu: tepi", `${pc(M.TWO_LAMP)} dari tengah`]] },
  camera: { text: `Kamera pada garis tengah karya, sejauh ${M.PHOTO.cam} inci, lensa sejajar permukaan.`, facts: () => [[`dimiringkan ${M.PHOTO.tilt}°`, `tepi jauh selebar ${pc(M.KEY)}`]] },
  photo: { text: "Apa yang direkam kamera. Dipotong sampai tepi karya di akhir, tanpa dinding di sekelilingnya.", facts: s => [['now', M.photoStep(M.U(s, 'photo'))]] },
  weights: { text: `Bobot skor AP: Selected Works ${M.SW.weight}%; empat baris Sustained Investigation ${M.SI_ROWS.map(r => `${M.ofTotal(r.w)}%`).join(', ')}.`, facts: () => [["Selected Works", `${M.SW.weight}%`], ["Sustained Investigation", `${M.SI.weight}%`]] },
  readers: { text: `Pembaca: setiap bagian dibaca oleh sedikitnya ${M.READERS}, secara independen; seorang pemimpin pembacaan menengahi bila skor berbeda.`, facts: () => [["pembaca per bagian", `setidaknya ${M.READERS}`]] },
  dist: { text: `AP 2-D Art and Design, 2025: ${M.N2025.toLocaleString('en-US')} siswa. Merah: skor 3 ke atas.`, facts: () => M.DIST.map(d => [`score ${d.s}`, `${d.p}%`]) },
  pool: { text: "Kandidat yang tertinggal di meja: keterampilan atau sintesis lebih lemah, atau gagasan yang tidak tampak dalam karya.", facts: () => [['candidates', `${M.POOL.length}`]] },
  chosen: { text: `${n} yang terpilih: keterampilan dan sintesis terkuat sekaligus, masing-masing dengan gagasan yang terlihat.`, facts: () => M.CHOSEN.map(i => [`work ${i + 1}`, `keterampilan ${M.POOL[i].skill} · sintesis ${M.POOL[i].mpi}`]) },
};
