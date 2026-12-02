// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>untuk setiap karya</th><th>batas</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>kelima kolom</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>kolom</th><th>entri rekaan</th><th>terpakai</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. keterampilan</th><th>C. bahan, proses, gagasan</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Selected Works dan presentasi", sub: "dua sudut pandang, sintesis, dan bukti tertulis",
    body: `
      <p class="lede">Bagian Selected Works bernilai ${M.pc(M.SW.weight)} dari skor portofolio AP 3-D Art and Design: ${M.SW.works} karya jadi, masing-masing difoto dari ${M.SW.views} sudut pandang, seluruhnya ${M.IMAGES} gambar.</p>
      ${q("This section of the AP Art and Design Portfolio Exams offers students the opportunity to make and present final works of art and design with minimal constraints. Each work is expected to demonstrate skillful synthesis of materials, processes, and ideas.", `${CED}, Selected Works Section`)}
      <p>Jika Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} gambar, Bab 5) menunjukkan rangkaian karya yang tumbuh dari satu penyelidikan, Selected Works menunjukkan karya jadi terbaikmu. Dalam gambar, kamera mengambil dua sudut pandang dari tiap lima karya rekaan secara bergiliran, dan papan terisi ${M.IMAGES} gambar: sudut pandang 1 (merah) di atas, sudut pandang 2 (biru) di bawah.</p>
      <p>Untuk tiap karya kamu juga menulis lima kolom pendek: gagasan yang terlihat secara visual, bahan, proses, alat digital apa pun, dan kutipan gambar. Kelima karya dinilai bersama, secara holistik, dengan satu rubrik dari 1 sampai 5.</p>
      <p>Bab ini mengikuti urutan kerjamu: memilih kelima karya, mengambil dua sudut pandang tiap karya, memotretnya dengan baik, menulis kolom-kolomnya, apa arti sintesis, cara kerja rubrik dan aturan keputusannya, integritas artistik, dan pengumpulan.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "Lima karya, dua sudut pandang tiap karya",
  },
  {
    kicker: "SW", title: "Memilih kelima karya", sub: "berhubungan, tak berhubungan, atau keduanya",
    body: `
      <p class="lede">Pilih lima karya yang paling baik menunjukkan sintesis dan keterampilan 3-D. Karya-karya itu tidak harus saling berkaitan.</p>
      ${q("Students should carefully select works that best demonstrate their skillful synthesis of materials, processes, and ideas. The submission can be a group of related works, unrelated works, or a combination of related and unrelated works. These works may also be submitted in the Sustained Investigation section, but they don’t have to be.", `${CED}, Selected Works Section`)}
      <p>Gambar bergantian melalui ketiganya: lima variasi satu wujud terpilin (merah), lima karya yang tak punya kesamaan, dan tiga dari keluarga itu dengan dua yang lain. Label biru menandai karya yang juga dipakai dalam Sustained Investigation, yang diperbolehkan tetapi tidak diwajibkan.</p>
      <ul>
        <li><b>Medium apa pun.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED menyebut patung figuratif atau nonfiguratif, maket arsitektur, karya logam, keramik, karya kaca, instalasi, performans, asemblase, dan seni kain serta serat 3-D di antara kemungkinannya; gambar diam dari video atau film diterima.</li>
        <li><b>Keterampilan 3-D lebih dulu.</b> Portofolio 3-D boleh menyertakan gambar terkait (gambar konsep patung, denah), tetapi untuk bagian ini CED mengatakan portofolio ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Pilih untuk rubrik.</b> Satu karya lemah menarik turun skor holistik. Pilih lima yang bahan, proses, dan gagasannya paling jelas bekerja bersama dan yang pembuatannya paling mahir, bukan lima yang paling kamu sukai atau paling lama dikerjakan.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "Berhubungan, tak berhubungan, atau keduanya",
  },
  {
    kicker: "SW", title: "Dua sudut pandang tiap karya", sub: "mengapa satu foto tidak bisa menunjukkan wujud patung bulat",
    body: `
      <p class="lede">A drawing can be read from one side; a sculpture cannot. That is why the 3-D portfolio asks for ‘digital images of two views each of five works (10 images total)’.</p>
      <p>The figure’s invented work hides most of itself. From view 1 (red), square to the front, you see a flat plane and nothing else. The sphere and the arm behind it exist only for a viewer who walks around.</p>
      <p>View 2 (blue) swings around the work. At ${deg(M.VIEW.near)} from view 1 it is almost the same picture: a face turned ${deg(M.VIEW.near)} from the camera shows only sin ${deg(M.VIEW.near)} ≈ ${M.pc(M.sideShare(M.VIEW.near))} of its true depth. At ${deg(M.VIEW.far)}, the side shows ${M.pc(M.sideShare(M.VIEW.far))} of its depth, and the hidden parts appear.</p>
      <ul>
        <li><b>Pick views that add information.</b> The second view should show what the first cannot: depth, the back, a void, how the parts join. Views about a quarter turn apart usually do this; a work whose back is its point may need views nearer 180° apart.</li>
        <li><b>Show the whole work in each view.</b> A close-up of a detail (the grey camera) is not a second view of the work: it uses up an image and shows less of the form.</li>
        <li><b>Think like the viewer.</b> Presenting is part of the work: ‘The artist or designer has the power to affect how materials, processes, and ideas within a work are perceived, based on decisions they make about how they present or display the work’.</li>
      </ul>`,
    cam: { target: [ST.views, 2.0, 2.0], az: 34, el: 30, dist: 46 }, lit: 'view2', look: {}, scene: 'views',
    fig: "Sudut pandang 2 berayun mengelilingi karya",
  },
  {
    kicker: '6.3', title: "Memotret karya 3-D", sub: "pencahayaan, fokus, kejelasan, dan latar polos",
    body: `
      <p class="lede">Penilai hanya melihat fotomu, jadi foto adalah karya sejauh menyangkut skor.</p>
      ${q("Saat memotret karya seni dan desain serta dokumentasi proses secara digital untuk portofolio, penting untuk memeriksa pencahayaan, fokus, dan kejernihan keseluruhan setiap gambar agar mudah dibaca.", CED)}
      ${q("Images that are unclear, out of focus, lacking in contrast and detail, distorted, too light or dark, incomplete, ambiguous, and/or include distracting backgrounds do not support success with the AP Art and Design Portfolio Exams.", `${CED}, Photographing Artwork`)}
      <p>Gambar menjalankan langkah-langkahnya berurutan. Kekacauan di belakang karya (abu-abu) berganti menjadi satu permukaan polos. Bingkai (merah) menutup hingga karya mengisi ${M.pc(M.PHOTO.work / M.PHOTO.tight)} lebarnya, bukan ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, dengan seluruh karya tetap di dalamnya. Lalu cahaya, fokus, dan kejelasan diperiksa.</p>
      <ul>
        <li><b>Cahaya</b> dari satu sisi, dilembutkan, agar wujud tampak oleh terang dan bayangnya; cahaya depan yang rata membuat karya 3-D tampak datar.</li>
        <li><b>Fokus</b> pada karya, dengan seluruh wujud tajam; tripod dan pewaktu mencegah goyang.</li>
        <li><b>Latar polos</b>: dinding atau lembar kertas melengkung dalam satu warna netral, tanpa apa pun lagi di dalam gambar.</li>
        <li><b>Utuh dan tak terdistorsi</b>: kamera sejajar dengan karya dan cukup jauh sehingga lensa tidak meregangkannya.</li>
      </ul>
      <p>CED juga menyarankan menyunting dalam berkas beresolusi tinggi lalu menyimpan salinan yang memenuhi spesifikasi pengumpulan, serta menyimpan gambar di lebih dari satu tempat.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "Bersihkan, penuhi, periksa",
  },
  {
    kicker: "SW", title: "Kolom tulisan", sub: "lima jawaban pendek untuk tiap karya, dengan batas ketat",
    body: `
      <p class="lede">Untuk tiap dari lima karya kamu menyatakan, secara tertulis, gagasan yang terlihat secara visual, bahan dan proses, ditambah alat digital dan kutipan gambar. Setiap batas menghitung karakter, termasuk spasi.</p>
      ${fieldTable}
      <p>Itu paling banyak ${M.PER_WORK} karakter per karya, ${M.ALL_WORKS} untuk seluruh ${M.SW.works}. Perhatikan bahwa proses mendapat ${F('processes').max} karakter di sini, dibandingkan ${M.SI_PROCESSES} untuk tiap gambar dalam Sustained Investigation.</p>
      <p>Dalam gambar tiap batang sepanjang batasnya, dan isian merah adalah entri seorang siswa rekaan untuk patung karton lipat rekaan:</p>
      ${exTable}
      <ul>
        <li><b>Apa yang dihitung.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>Gagasan harus terlihat.</b> Kolomnya adalah ‘Idea(s) visually evident’: tulis gagasan yang bisa dilihat penonton dalam karya, bukan latar belakang yang tidak ditunjukkan karya.</li>
        <li><b>AI bukan bahan.</b> Glosarium rubrik: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "Lima kolom, lima batas",
  },
  {
    kicker: '6.5', title: "Menulis bahan dan proses", sub: "kata-kata spesifik untuk apa yang tidak bisa dilihat penonton",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("When writing about materials, processes, and ideas used, it’s important to make strong connections between visual evidence seen in the work and the words used in writing. It may be helpful to avoid giving information that’s visually obvious and less important, instead focusing on more important and less visible aspects of the components used. For example, when identifying materials, processes, and ideas within a drawing of a tree that was made using a piece of charred twig and paper found on the ground, instead of identifying materials as “charcoal on paper” and process as “drawing,” the artist could identify materials as “burned twig on found paper” and processes as “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "Ranting terbakar pada kertas temuan",
  },
  {
    kicker: '6.6', title: "Sintesis", sub: "tak berhubungan, berhubungan, tersintesis",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Materials, processes, and ideas used to make a work of art or design may be visually unrelated or disconnected within a work. They may be related or connected; or they may be synthesized. Synthesis of materials, processes, and ideas of works of art and design is demonstrated by visual evidence of integration or coalescence of these components.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "Terpisah, berkaitan, satu",
  },
  {
    kicker: "SW", title: "Rubrik 1–5", sub: "bukti tertulis, keterampilan 3-D, dan bahan, proses, dan gagasan",
    body: `
      <p class="lede">‘The five works will be evaluated collectively and holistically’ on three criteria at once, and earn one score from 1 to 5.</p>
      <ul>
        <li><b>A. Written Evidence</b>: at 1 and 2, ‘${M.RUBRIC[0].A}’; at 3 to 5, ‘${M.RUBRIC[4].A}’</li>
        <li><b>B. 2-D/3-D/Drawing Skills</b>: from ‘${M.RUBRIC[0].B}’ at 1 to ‘${M.RUBRIC[4].B}’ at 5.</li>
        <li><b>C. Materials, Processes, and Ideas</b>: from ‘${M.RUBRIC[0].C}’ to ‘${M.RUBRIC[4].C}’</li>
      </ul>
      <p>The decision rules name each level of B and C:</p>
      ${rubricTable}
      <p>The glossary translates: rudimentary is ‘emerging or undeveloped’, moderate is ‘adequate’, good is ‘proficient’ and advanced is ‘highly developed’.</p>
      <p>‘When applying the rubric, award scores based on the preponderance of evidence’ (the glossary: ‘more than half’), and ‘The response may not meet all criteria.’ In the figure the score points are steps, and the red marker climbs to the step its evidence reaches: in the first hypothetical portfolio, the column 4 descriptions fit best, so it stops at 4. How the section scores combine into the AP score is not published, so this chapter does not convert.</p>`,
    cam: { target: [ST.rubric, 3.8, 0], az: -18, el: 12, dist: 44 }, lit: 'marker', look: {}, scene: 'rubric',
    fig: "Lima anak tangga",
  },
  {
    kicker: "SW", title: "Aturan keputusan", sub: "ketika tulisan membatasi skor pada 2",
    body: `
      <p class="lede">Dua aturan membuat tulisan bisa menahan bahkan karya yang sangat baik.</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, Selected Works rubric, decision rule A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, Selected Works rubric, General Scoring Notes`)}
      <p>Gambar menjalankan tiga portofolio rekaan. Bola abu-abu menandai kolom yang cocok dengan bukti visual; penanda merah adalah poin skor tertinggi yang dapat dicapai portofolio. Ketika sebuah aturan berlaku, dinding biru berdiri di antara 2 dan 3:</p>
      <table class="data"><tr><th>portofolio rekaan</th><th>bukti visual</th><th>dapat mencapai</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>Aturan itu juga berjalan sebaliknya: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Mengenali ketiganya, untuk tiap karya, dengan jelas berkaitan dengan gambarnya, adalah perlindungan poin termurah dalam portofolio.</p>
      <p><b>AI dan kepenulisan.</b> ‘Automated imagery is not evidence of skill.’ Rubrik hanya mengizinkan AI generatif di awal: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, dan ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ Tidak diizinkan: ‘Use of generative AI tools to create final submitted artwork is prohibited’, termasuk ‘generative AI features embedded in digital editing tools’. Jika citra generatif ada dalam karya akhir, penilai ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "Batas pada 2",
  },
  {
    kicker: "SW", title: "Integritas artistik", sub: "kutip, ubah, kumpulkan sekali",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Memakai sumber diperbolehkan; menyalinnya tidak.</p>
      ${q("Any use of preexisting source material—including imagery generated by tools or systems—must be cited and observably transformed through the student’s own practice, experimentation, and revision. Final submitted work must reflect the student’s authorship.", `${CED}, Selected Works Section`)}
      <p>Gambar menunjukkan aturannya: citra yang sudah ada (biru) dikutip, dan wujud baru (merah) dibangun darinya lapis demi lapis hingga jelas menjadi karya tiga dimensi yang berbeda. Karya yang memakai bahan yang sudah ada harus:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (kolom Image Citation, ${F('citation').max} karakter);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>Satu portofolio per karya.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ Satu karya boleh muncul di kedua bagian portofolio 3-D-mu, tetapi tidak juga di portofolio 2-D atau Drawing, dan pengumpulan ulang di tahun berikutnya harus berupa karya yang sama sekali berbeda.</p>
      <p><b>Pernyataan.</b> Saat mengumpulkan, kamu menyatakan:</p>
      ${q(M.ATTEST, `${CED}, Artistic Integrity Agreement`)}
      <p>Tidak mencantumkan sumber karya yang sudah ada, memakai alat AI generatif untuk karya akhir yang dikumpulkan, atau mengaku karya orang lain sebagai karyamu dapat membuat College Board membatalkan skor.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "Dikutip, lalu diubah",
  },
  {
    kicker: "SW", title: "Pengumpulan", sub: "AP Digital Portfolio dan tenggat",
    body: `
      <p class="lede">‘Students upload and submit their work through the AP Digital Portfolio (${M.SUBMIT.site}). Work is submitted digitally only. The AP Digital Portfolio opens in ${M.SUBMIT.opens} each year.’</p>
      <p>The figure uploads the ${M.IMAGES} images: view 1 (red) and view 2 (blue) of each of the five works. For the 2027 exam, final submission is due by <b>${M.SUBMIT.due}, ${M.SUBMIT.time}</b>.</p>
      <ul>
        <li><b>Upload as you finish.</b> Leave the last week for checking, not for photographing.</li>
        <li><b>Check every pair.</b> Each work has its two views, both whole, both sharp, on a plain background, and its five fields, each under its limit and clearly about the images.</li>
        <li><b>Read your writing back.</b> ‘Writing about the works is also part of the presentation. Writing should be carefully reviewed to ensure that it clearly conveys ideas in response to the prompts’.</li>
        <li><b>Keep the originals.</b> High-resolution files, stored in more than one place.</li>
      </ul>`,
    cam: { target: [ST.submit - 1.2, 2.8, 0], az: -8, el: 12, dist: 40 }, lit: 'uploads', look: {}, scene: 'submit',
    fig: "Sepuluh gambar, diunggah",
  },
  {
    kicker: "SW", title: "Ringkasan: Selected Works", sub: "bagian ini dalam satu halaman",
    body: `
      <p class="lede">${M.SW.works} karya × ${M.SW.views} sudut pandang = ${M.IMAGES} gambar, ${M.pc(M.SW.weight)} dari portofolio, dinilai bersama dari 1 sampai 5.</p>
      <ul>
        <li><b>Pilih</b> lima karya yang paling baik menunjukkan sintesis dan keterampilan 3-D: berkaitan, tak berkaitan, atau keduanya; boleh juga ada dalam Sustained Investigation.</li>
        <li><b>Dua sudut pandang</b> tiap karya, utuh, dipilih untuk menunjukkan informasi berbeda (kedalaman, bagian belakang, rongga), sering berbeda sekitar seperempat putaran; detail bukan sudut pandang.</li>
        <li><b>Foto</b> demi keterbacaan: pencahayaan, fokus, kejelasan keseluruhan, latar polos, karya memenuhi bingkai.</li>
        <li><b>Tulis</b> lima kolom per karya: idea(s) visually evident ${F('ideas').max}, materials ${F('materials').max}, processes ${F('processes').max}, digital tools ${F('tools').max}, image citation ${F('citation').max} karakter. Bersikap spesifik: ‘${TS.materials}’, bukan ‘${TP.materials}’.</li>
        <li><b>Sintesis</b>: tak berkaitan, berkaitan, tersintesis; rubrik C berjalan dari little to none hingga ‘evident and demonstrate synthesis’.</li>
        <li><b>Rubrik</b>: A bukti tertulis, B keterampilan 3-D, C bahan, proses, dan gagasan, dinilai menurut preponderance of evidence. Tulisan yang tidak mengenali bahan, proses, dan gagasan, atau sama sekali tak berkaitan, membatasi skor pada ${M.CAP}.</li>
        <li><b>Integritas</b>: kutip dan ubah secara teramati setiap sumber; tanpa AI generatif dalam karya akhir; satu portofolio per karya; pernyataan.</li>
        <li><b>Kumpulkan</b> melalui AP Digital Portfolio paling lambat ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
      </ul>`,
    cam: { target: [ST.shelf, 4.6, 0], az: 8, el: 14, dist: 70 }, lit: 'works', look: {}, scene: 'shelf',
    fig: "Selected Works",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const shot = s => M.shotAt(s);
const set = s => M.SETS[M.setAt(s).k];
const v2 = s => M.view2(M.U(s, 'views'));
const fld = s => M.FIELDS[Math.min(M.fieldAt(s).k, M.FIELDS.length - 1)];
const kase = s => M.CASES[M.caseAt(s).k];
const tw = s => M.twigU(M.U(s, 'twig')).swap < 0.5 ? TP : TS;
export const PLATES = {
  works: { text: "Lima karya rekaan, masing-masing wujud berbeda: bertumpuk, melengkung, terpilin, berlubang, dan berputar. Dalam Selected Works mereka boleh berkaitan, tak berkaitan, atau keduanya.", facts: () => [['works', `${M.SW.works}`], ["sudut pandang tiap karya", `${M.SW.views}`], ["bagian dari skor", M.pc(M.SW.weight)]] },
  images: { text: "Sepuluh gambar: dua sudut pandang tiap karya, sudut pandang 1 di atas dan sudut pandang 2 di bawah, seperti yang dilihat kamera.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "Kamera mengambil sudut pandang 1 pada sudut tiga perempat, lalu bergerak seperempat putaran mengelilingi karya untuk sudut pandang 2.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["sudut pandang terpisah", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["semua gambar", `${M.IMAGES}`]]; } },
  plinths: { text: "Lima tempat: Selected Works tepat lima karya.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "Kelompok karya yang berkaitan: satu wujud terpilin, bervariasi tinggi dan putarannya. Karya yang berkaitan diperbolehkan, tidak diwajibkan.", facts: s => [['now', set(s).name], ["dari keluarga", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "Karya tak berkaitan: masing-masing punya wujud dan gagasan sendiri. Kumpulan karya tak berkaitan sama sahnya dengan kelompok yang berkaitan.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Karya yang juga dikumpulkan di bagian Sustained Investigation: boleh, tetapi tidak harus.", facts: s => [["juga di SI", `${set(s).si.length}`]] },
  subject: { text: "Karya rekaan yang menyembunyikan dirinya: dari depan, hanya bidangnya; bola dan lengan ada di belakangnya.", facts: () => [['parts', "bidang depan, bola, lengan"]] },
  view1: { text: "Sudut pandang 1, tegak lurus dari depan: menampakkan bidang dan tidak ada yang di belakangnya.", facts: () => [['angle', '0°']] },
  view2: { text: "Sudut pandang 2, diputar mengelilingi karya. Sisi yang berputar d dari kamera menampakkan sin d dari kedalaman sebenarnya.", facts: s => [["dari sudut pandang 1", deg(v2(s))], ["sisi terlihat", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "Foto detail: close-up sebagian karya. Bukan sudut pandang kedua dari seluruh karya.", facts: () => [['use', "bukan salah satu dari dua sudut pandang"]] },
  sweep: { text: "Satu permukaan polos dan rata di belakang dan di bawah karya, sehingga tidak ada yang bersaing dengannya.", facts: () => [['tone', "satu warna netral"]] },
  clutter: { text: "Latar yang mengganggu: CED mendaftar ‘distracting backgrounds’ di antara kekurangan yang tidak mendukung keberhasilan.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "dalam gambar"]] },
  frame: { text: "Bingkai foto: seluruh karya di dalamnya, memenuhinya, tidak ada yang terpotong.", facts: s => [["karya mengisi", `${M.pc(M.fill(M.U(s, 'photo')))} lebarnya`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "Karya yang difoto, utuh, di atas alas rendah.", facts: () => [['check', "pencahayaan, fokus, kejelasan keseluruhan"]] },
  photocam: { text: "Kamera, sejajar dengan karya dan tegak lurus padanya, sehingga karya tidak terdistorsi.", facts: () => [['height', "bagian tengah karya"]] },
  limits: { text: "Lima kolom untuk tiap karya, masing-masing sepanjang batas karakternya, termasuk spasi.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["per karya", `${M.PER_WORK}`]] },
  typed: { text: "Entri seorang siswa rekaan untuk satu karya rekaan, diketik kolom demi kolom.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "Ranting dengan ujung terbakar, dipakai sebagai arang. ‘Burned twig’ mengatakan apa yang disembunyikan ‘charcoal’.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "Dasar tempat ketiga komponen berdiri.", facts: () => [['components', "bahan, proses, gagasan"]] },
  components: { text: "Bahan, proses, dan gagasan: terpisah, tak berkaitan; sejajar dan bersentuhan, berkaitan.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["rubrik C", t.c]]; } },
  unified: { text: "Karya tersintesis: ketiganya terpadu menjadi satu hasil, keseluruhan lebih besar daripada bagian-bagiannya.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["poin skor", t.pts]]; } },
  steps: { text: "Lima poin skor rubrik Selected Works, masing-masing dengan tingkat keterampilannya.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "Poin skor tertinggi yang dapat dicapai portofolio rekaan ini menurut rubrik dan aturan keputusannya.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["dapat mencapai", `${M.best(c)}`]]; } },
  evidence: { text: "Tempat bukti visual saja akan menempatkan portofolio: kolom yang deskripsinya paling cocok.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "Aturan keputusan: tulisan yang tidak mengenali bahan, proses, dan gagasan, atau sama sekali tak berkaitan dengan karya, membatasi skor pada 2.", facts: s => [["berlaku sekarang", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "Citra yang sudah ada: harus diberi pengakuan penuh dalam kolom Image Citation.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "Karya siswa: sumber yang diubah secara teramati lewat latihan, eksperimen, dan revisi menjadi wujud tiga dimensi yang baru.", facts: s => [["lapisan terbangun", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio, tempat karya diunggah dan dikumpulkan, hanya secara digital.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "Sepuluh gambar: dua sudut pandang tiap lima karya.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
