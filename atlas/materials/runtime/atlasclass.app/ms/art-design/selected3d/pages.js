// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; every quotation is the Course and Exam Description's own words.
import * as M from './model.js';
import { ST } from './world.js';

// a quotation from the CED, set off like an equation, with its source
const q = (t, who) => `<p style="border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.4 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></p>`;
const CED = "AP Art and Design CED (2026)";
const F = k => M.FIELDS.find(f => f.key === k);
const fieldTable = `<table class="data"><tr><th>bagi setiap karya</th><th>had</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${f.max}</td></tr>`).join('')}<tr><td>kesemua lima ruangan</td><td>${M.PER_WORK}</td></tr></table>`;
const exTable = `<table class="data"><tr><th>ruangan</th><th>entri hipotetikal</th><th>digunakan</th></tr>${M.FIELDS.map(f => `<tr><td>${f.name}</td><td>${M.EXAMPLE[f.key]}</td><td>${M.LEN[f.key]} / ${f.max}</td></tr>`).join('')}</table>`;
const rubricTable = `<table class="data"><tr><th></th><th>B. kemahiran</th><th>C. bahan, proses, idea</th></tr>${M.RUBRIC.map(r => `<tr><td>${r.pt}</td><td>${r.skill}</td><td>${r.rel}</td></tr>`).join('')}</table>`;
const TP = M.TWIG.plain, TS = M.TWIG.specific;
const deg = d => `${Math.round(d)}°`;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Selected Works dan persembahan", sub: "dua pandangan, sintesis dan bukti bertulis",
    body: `
      <p class="lede">Bahagian Selected Works ialah ${M.pc(M.SW.weight)} daripada markah portfolio AP Seni dan Reka Bentuk 3-D: ${M.SW.works} karya siap, masing-masing difotograf daripada ${M.SW.views} pandangan, ${M.IMAGES} imej kesemuanya.</p>
      ${q("Bahagian Peperiksaan Portfolio AP Art and Design ini menawarkan pelajar peluang untuk membuat dan mempersembahkan karya seni dan reka bentuk akhir dengan kekangan minimum. Setiap karya dijangka menunjukkan sintesis mahir bahan, proses dan idea.", `${CED}, Bahagian Selected Works`)}
      <p>Sustained Investigation (${M.pc(M.SI.weight)}, ${M.SI.images} imej, Bab 5) menunjukkan sekumpulan karya yang tumbuh daripada satu inkuiri, manakala Selected Works menunjukkan karya siap terbaik anda. Dalam rajah, kamera mengambil dua pandangan bagi setiap satu daripada lima karya rekaan bergilir-gilir, dan papan dipenuhi dengan ${M.IMAGES} imej: pandangan 1 (merah) di atas, pandangan 2 (biru) di bawah.</p>
      <p>Bagi setiap karya anda juga menulis lima ruangan pendek: idea yang jelas secara visual, bahan, proses, sebarang alat digital, dan petikan imej. Kelima-lima karya dinilai bersama, secara holistik, pada satu rubrik daripada 1 hingga 5.</p>
      <p>Bab ini mengikut susunan anda bekerja: memilih lima karya, mengambil dua pandangan bagi setiap satu, memfotografnya dengan baik, menulis ruangan, apa maksud sintesis, bagaimana rubrik dan peraturan keputusannya berfungsi, integriti artistik, dan penyerahan.</p>`,
    cam: { target: [ST.shelf, 4.6, 0], az: -6, el: 10, dist: 72 }, lit: 'camera', look: {}, scene: 'shelf',
    fig: "Lima karya, dua pandangan setiap satu",
  },
  {
    kicker: "SW", title: "Memilih lima", sub: "berkaitan, tidak berkaitan, atau kedua-duanya",
    body: `
      <p class="lede">Pilih lima karya yang terbaik menunjukkan sintesis dan kemahiran 3-D. Ia tidak semestinya berkait antara satu sama lain.</p>
      ${q("Pelajar harus memilih dengan teliti karya yang paling menunjukkan sintesis mahir bahan, proses dan idea mereka. Penyerahan boleh terdiri daripada sekumpulan karya berkaitan, karya tidak berkaitan, atau gabungan karya berkaitan dan tidak berkaitan. Karya ini juga boleh diserahkan dalam bahagian Sustained Investigation, tetapi tidak semestinya.", `${CED}, Bahagian Selected Works`)}
      <p>Rajah beralih melalui ketiga-tiganya: lima variasi satu form berpintal (merah), lima karya tanpa persamaan, dan tiga daripada keluarga itu dengan dua yang lain. Tag biru menandakan karya yang juga digunakan dalam Sustained Investigation, yang dibenarkan tetapi tidak diwajibkan.</p>
      <ul>
        <li><b>Mana-mana medium.</b> ‘There is no preferred (or unacceptable) material, process, idea, style, or content as long as the work is the student’s original creation.’ CED menyenaraikan arca figuratif atau bukan figuratif, model seni bina, kerja logam, seramik, kerja kaca, instalasi, persembahan, asemblaj dan seni fabrik dan gentian 3-D antara kemungkinan; imej pegun daripada video atau filem diterima.</li>
        <li><b>Kemahiran 3-D dahulu.</b> Portfolio 3-D boleh termasuk lukisan berkaitan (lukisan konsep arca, pelan lantai), tetapi bagi bahagian ini CED menyatakan portfolio ‘are more likely to be successful if divergent forms demonstrate synthesis of materials, processes, and ideas using skills related to the designated portfolio type.’</li>
        <li><b>Pilih untuk rubrik.</b> Satu karya lemah menurunkan markah holistik. Pilih lima yang bahan, proses dan idea paling jelas bekerjasama dan yang pembuatannya paling mahir, bukan lima yang paling anda suka atau paling lama anda kerjakan.</li>
      </ul>`,
    cam: { target: [ST.choose, 2.0, 0], az: -8, el: 14, dist: 50 }, lit: 'family', look: {}, scene: 'choose',
    fig: "Berkaitan, tidak berkaitan, atau kedua-duanya",
  },
  {
    kicker: "SW", title: "Dua pandangan bagi setiap karya", sub: "mengapa satu gambar tidak dapat menunjukkan form bulat",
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
    fig: "Pandangan 2 berayun mengelilingi karya",
  },
  {
    kicker: '6.3', title: "Memfotograf karya 3-D", sub: "pencahayaan, fokus, kejelasan dan latar belakang polos",
    body: `
      <p class="lede">Penilai hanya melihat gambar foto anda, jadi gambar foto ialah karya itu setakat yang melibatkan markah.</p>
      ${q("Apabila memotret karya seni dan reka bentuk serta dokumentasi proses secara digital untuk portfolio, penting untuk menyemak pencahayaan, fokus dan kejelasan keseluruhan setiap imej bagi memastikan ia boleh dibaca.", CED)}
      ${q("Imej yang tidak jelas, tidak fokus, kurang kontras dan butiran, herot, terlalu cerah atau gelap, tidak lengkap, kabur, dan/atau mengandungi latar belakang yang mengganggu tidak menyokong kejayaan dalam Peperiksaan Portfolio AP Art and Design.", `${CED}, Memfotograf Karya Seni`)}
      <p>Rajah menjalankan langkah mengikut susunan. Serabut di belakang karya (kelabu) memberi laluan kepada satu permukaan polos. Bingkai (merah) menutup sehingga karya memenuhi ${M.pc(M.PHOTO.work / M.PHOTO.tight)} daripada lebarnya dan bukan ${M.pc(M.PHOTO.work / M.PHOTO.wide)}, dengan seluruh karya masih di dalamnya. Kemudian cahaya, fokus dan kejelasan disemak.</p>
      <ul>
        <li><b>Cahaya</b> dari satu sisi, dilembutkan, supaya form kelihatan melalui cahaya dan bayangnya; cahaya hadapan yang rata menjadikan karya 3-D kelihatan rata.</li>
        <li><b>Fokus</b> pada karya, dengan seluruh form tajam; tripod dan pemasa mengelakkan gegaran.</li>
        <li><b>Latar belakang polos</b>: dinding atau kertas melengkung dalam satu warna neutral, tanpa apa-apa lagi dalam gambar.</li>
        <li><b>Utuh dan tidak berherot</b>: kamera setara dengan karya dan cukup jauh supaya kanta tidak meregangkannya.</li>
      </ul>
      <p>CED juga menasihatkan menyunting dalam fail beresolusi tinggi kemudian menyimpan salinan yang memenuhi spesifikasi penyerahan, dan menyimpan imej di lebih daripada satu tempat.</p>`,
    cam: { target: [ST.photo, 2.6, 0.5], az: -26, el: 14, dist: 42 }, lit: 'frame', look: {}, scene: 'photo',
    fig: "Jelas, penuh, semak",
  },
  {
    kicker: "SW", title: "Medan bertulis", sub: "lima jawapan pendek bagi setiap karya, dengan had yang ketat",
    body: `
      <p class="lede">Bagi setiap lima karya anda menyatakan, secara bertulis, idea yang jelas secara visual, bahan dan proses, serta alat digital dan petikan imej. Setiap had mengira aksara, termasuk ruang.</p>
      ${fieldTable}
      <p>Itu paling banyak ${M.PER_WORK} aksara setiap karya, ${M.ALL_WORKS} untuk kesemua ${M.SW.works}. Perhatikan bahawa proses mendapat ${F('processes').max} aksara di sini, berbanding ${M.SI_PROCESSES} bagi setiap imej dalam Sustained Investigation.</p>
      <p>Dalam rajah setiap bar sepanjang hadnya, dan isian merah ialah entri seorang pelajar hipotetikal untuk arca kadbod berlipat hipotetikal:</p>
      ${exTable}
      <ul>
        <li><b>Apa yang dikira.</b> ‘The most successful responses in terms of assessment are those that are clearly related to the images of work submitted, that directly and completely address the prompts, and that provide further evidence of skillful synthesis of materials, processes, and ideas shown in the work. Responses are not evaluated for correct spelling, grammar, or punctuation.’</li>
        <li><b>Idea mesti kelihatan.</b> Ruangan itu ialah ‘Idea(s) visually evident’: tulis idea yang boleh dilihat penonton dalam karya, bukan latar belakang yang tidak ditunjukkan oleh karya.</li>
        <li><b>AI bukan bahan.</b> Glosari rubrik: ‘AI tools may support ideation or research, but are not considered materials or processes for scoring purposes.’</li>
      </ul>`,
    cam: { target: [ST.fields - 1.4, 3.2, 0], az: 0, el: 6, dist: 46 }, lit: 'typed', look: {}, scene: 'fields',
    fig: "Lima ruangan, lima had",
  },
  {
    kicker: '6.5', title: "Menulis bahan dan proses", sub: "perkataan khusus untuk apa yang tidak dapat dilihat penonton",
    body: `
      <p class="lede">The CED defines the three things you write about: ‘Materials are physical substances that artists and designers use to make works of art and design. Processes are physical and conceptual activities including applications involved with making works of art and design. Ideas are concepts used to make works of art and design’.</p>
      ${q("Apabila menulis tentang bahan, proses dan idea yang digunakan, penting untuk membuat hubungan yang kukuh antara bukti visual yang dilihat dalam karya dengan perkataan yang digunakan dalam penulisan. Mungkin berguna untuk mengelak memberi maklumat yang jelas secara visual dan kurang penting, sebaliknya menumpukan pada aspek komponen yang digunakan yang lebih penting dan kurang kelihatan. Contohnya, apabila mengenal pasti bahan, proses dan idea dalam lukisan pokok yang dibuat menggunakan sekeping ranting hangus dan kertas yang dijumpai di tanah, daripada mengenal pasti bahan sebagai “charcoal on paper” dan proses sebagai “drawing,” seniman boleh mengenal pasti bahan sebagai “burned twig on found paper” dan proses sebagai “foraging, burning, recycling, and observational drawing.”", CED)}
      <p>The figure draws the CED’s example: the burned end of a twig (red) draws a tree on found paper, and the plain words are struck out for the specific ones. ‘${TS.materials}’ is ${TS.materials.length} characters against ‘${TP.materials}’ at ${TP.materials.length}; ‘${TS.processes}’ is ${TS.processes.length} against ${TP.processes.length}. Both still fit easily in the ${F('materials').max}- and ${F('processes').max}-character fields, and the specific words tell an evaluator what the photograph cannot.</p>
      <p>For a 3-D work, the same move: not ‘clay’ but where the clay came from and how it was prepared; not ‘sculpture’ but the joining, carving, firing or folding you did, in the order that matters.</p>
      <ul>
        <li>Begin by ‘carefully and methodically observing the work’; then ‘use clear, concise words to provide essential information’.</li>
        <li>Name the decisions, not only the steps: why this material for this idea.</li>
      </ul>`,
    cam: { target: [ST.twig, 1.4, 0.4], az: -10, el: 42, dist: 30 }, lit: 'twig', look: {}, scene: 'twig',
    fig: "Ranting terbakar pada kertas terjumpa",
  },
  {
    kicker: '6.6', title: "Sintesis", sub: "tidak berkaitan, berkaitan, disintesis",
    body: `
      <p class="lede">Synthesis is the word the whole section is scored on.</p>
      ${q("Bahan, proses dan idea yang digunakan untuk membuat karya seni atau reka bentuk mungkin tidak berkaitan secara visual atau terputus dalam sesebuah karya. Ia mungkin berkaitan atau bersambung; atau ia mungkin tersintesis. Sintesis bahan, proses dan idea karya seni dan reka bentuk ditunjukkan oleh bukti visual penyepaduan atau percantuman komponen ini.", CED)}
      <p>The figure runs the three stages: a material, a process and an idea (blue) standing apart; then lined up and touching, related; then fused into one form (red) where you can no longer take one away without losing the work. The rubric’s glossary defines synthesis as ‘the integration of materials, processes, and ideas as demonstrated through intentional student decisions and manipulation into a unified result’, and the CED as ‘the effect of combined components being greater than the effect of individual ones’.</p>
      <p>The CED’s own example: ‘a student investigating negative human impacts on the environment using digital photography might transition to using an anthotype process, making ephemeral images with plant-based photosensitive materials as a way to synthesize idea, material, and process.’ The fading material carries the idea.</p>
      <p>Criterion C of the rubric reads the same scale:</p>
      <table class="data"><tr><th>stage</th><th>rubric C</th><th>score points</th></tr>${M.SYN.map(s => `<tr><td>${s.name}</td><td>${s.c}</td><td>${s.pts}</td></tr>`).join('')}</table>
      <p>(C at 3 is ‘Evident, but unclear or inconsistently demonstrated’, at 4 plainly ‘Evident’.) A test in the studio: ask whether a different material or process would change the idea. If it would not, they are only related.</p>`,
    cam: { target: [ST.synth, 1.8, 0], az: -8, el: 16, dist: 32 }, lit: 'unified', look: {}, scene: 'synth',
    fig: "Berasingan, berkaitan, satu",
  },
  {
    kicker: "SW", title: "Rubrik 1–5", sub: "bukti bertulis, kemahiran 3-D, serta bahan, proses dan idea",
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
    kicker: "SW", title: "Peraturan keputusan", sub: "apabila penulisan menghadkan markah kepada 2",
    body: `
      <p class="lede">Dua peraturan membenarkan penulisan menahan walaupun karya yang cemerlang.</p>
      ${q("If the written evidence does not identify materials, processes, and ideas, the portfolio is only eligible for score points 1 and 2.", `${CED}, rubrik Selected Works, peraturan keputusan A`)}
      ${q("If written evidence is completely unrelated to the works, the maximum possible score is 2.", `${CED}, rubrik Selected Works, General Scoring Notes`)}
      <p>Rajah menjalankan tiga portfolio hipotetikal. Bola kelabu menandakan lajur yang dipadankan oleh bukti visual; penanda merah ialah mata markah tertinggi yang boleh dicapai portfolio. Apabila peraturan terpakai, dinding biru berdiri antara 2 dan 3:</p>
      <table class="data"><tr><th>portfolio hipotetikal</th><th>bukti visual</th><th>boleh mencapai</th></tr>${M.CASES.map(c => `<tr><td>${c.name}</td><td>${c.level}</td><td>${M.best(c)}</td></tr>`).join('')}</table>
      <p>Peraturan itu juga berfungsi sebaliknya: ‘If the written evidence identifies materials, processes, and ideas, the portfolio is eligible for all five score points.’ Mengenal pasti ketiga-tiganya, bagi setiap karya, jelas berkaitan dengan imejnya, ialah perlindungan mata yang paling murah dalam portfolio.</p>
      <p><b>AI dan kepengarangan.</b> ‘Automated imagery is not evidence of skill.’ Rubrik membenarkan AI generatif hanya pada peringkat awal: ‘Generative AI may be used in the early stages of the artistic process (e.g., research, ideation, practice, experimentation, and revision)’, dan ‘Non-generative AI may be used to edit student-authored images in all stages of the artistic process.’ Tidak dibenarkan: ‘Use of generative AI tools to create final submitted artwork is prohibited’, termasuk ‘generative AI features embedded in digital editing tools’. Jika imejan generatif terdapat dalam karya akhir, penilai ‘do not credit it as evidence and score only the student-authored portions of the images.’</p>`,
    cam: { target: [ST.rubric - 1.0, 3.8, 0], az: 14, el: 10, dist: 42 }, lit: 'cap', look: {}, scene: 'rubric',
    fig: "Had pada 2",
  },
  {
    kicker: "SW", title: "Integriti artistik", sub: "petik, ubah, serahkan sekali sahaja",
    body: `
      <p class="lede">‘All submitted work must be the student’s original creation.’ Menggunakan sumber dibenarkan; menyalinnya tidak.</p>
      ${q("Sebarang penggunaan bahan sumber sedia ada—termasuk imejan yang dijana oleh alat atau sistem—mesti dipetik dan diubah secara nyata melalui amalan, eksperimen dan semakan semula pelajar sendiri. Karya akhir yang diserahkan mesti mencerminkan kepengarangan pelajar.", `${CED}, Bahagian Selected Works`)}
      <p>Rajah menunjukkan peraturannya: imej sedia ada (biru) dipetik, dan form baharu (merah) dibina daripadanya lapisan demi lapisan sehingga jelas menjadi karya tiga dimensi yang berbeza. Karya yang menggunakan bahan sedia ada mesti:</p>
      <ul>
        <li>‘Give full credit to any preexisting work’ (ruangan Image Citation, ${F('citation').max} aksara);</li>
        <li>‘Extend beyond mere duplication and demonstrate your observable transformation of materials, processes, and ideas through practice, experimentation, and revision.’</li>
      </ul>
      <p><b>Satu portfolio bagi setiap karya.</b> ‘The same artwork may not be submitted for more than one AP Art and Design Portfolio Exam. Redesigning or repurposing artwork submitted to another AP Art and Design Portfolio Exam is not considered new work.’ Karya boleh muncul dalam kedua-dua bahagian portfolio 3-D anda, tetapi tidak dalam portfolio 2-D atau Lukisan anda juga, dan penyerahan semula pada tahun kemudian mestilah karya yang benar-benar berbeza.</p>
      <p><b>Perakuan.</b> Apabila anda menyerahkan, anda mengesahkan:</p>
      ${q(M.ATTEST, `${CED}, Perjanjian Integriti Artistik`)}
      <p>Gagal mengaitkan karya sedia ada, menggunakan alat AI generatif untuk karya akhir yang diserahkan, atau mengaku karya orang lain sebagai karya anda boleh menyebabkan College Board membatalkan markah.</p>`,
    cam: { target: [ST.integrity - 0.6, 2.6, 0], az: -10, el: 10, dist: 34 }, lit: 'transformed', look: {}, scene: 'integrity',
    fig: "Dipetik, kemudian diubah",
  },
  {
    kicker: "SW", title: "Penyerahan", sub: "AP Digital Portfolio dan tarikh akhir",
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
    fig: "Sepuluh imej, dimuat naik",
  },
  {
    kicker: "SW", title: "Ringkasan: Selected Works", sub: "bahagian itu pada satu halaman",
    body: `
      <p class="lede">${M.SW.works} karya × ${M.SW.views} pandangan = ${M.IMAGES} imej, ${M.pc(M.SW.weight)} daripada portfolio, dinilai bersama daripada 1 hingga 5.</p>
      <ul>
        <li><b>Pilih</b> lima karya yang terbaik menunjukkan sintesis dan kemahiran 3-D: berkaitan, tidak berkaitan atau kedua-duanya; ia juga boleh terdapat dalam Sustained Investigation.</li>
        <li><b>Dua pandangan</b> bagi setiap satu, utuh, dipilih untuk menunjukkan maklumat berbeza (kedalaman, belakang, lompang), selalunya berbeza kira-kira suku pusingan; butiran bukan pandangan.</li>
        <li><b>Fotograf</b> untuk kebolehbacaan: pencahayaan, fokus, kejelasan keseluruhan, latar belakang polos, karya memenuhi bingkai.</li>
        <li><b>Tulis</b> lima ruangan bagi setiap karya: idea(s) visually evident ${F('ideas').max}, bahan ${F('materials').max}, proses ${F('processes').max}, alat digital ${F('tools').max}, petikan imej ${F('citation').max} aksara. Jadilah khusus: ‘${TS.materials}’, bukan ‘${TP.materials}’.</li>
        <li><b>Sintesis</b>: tidak berkaitan, berkaitan, tersintesis; rubrik C berjalan daripada sedikit atau tiada kepada ‘evident and demonstrate synthesis’.</li>
        <li><b>Rubrik</b>: A bukti bertulis, B kemahiran 3-D, C bahan, proses dan idea, dinilai berdasarkan keutamaan bukti. Penulisan yang tidak mengenal pasti bahan, proses dan idea, atau langsung tidak berkaitan, menghadkan markah pada ${M.CAP}.</li>
        <li><b>Integriti</b>: petik dan ubah secara nyata sebarang sumber; tiada AI generatif dalam karya akhir; satu portfolio bagi setiap karya; perakuan.</li>
        <li><b>Serahkan</b> melalui AP Digital Portfolio selewat-lewatnya pada ${M.SUBMIT.due}, ${M.SUBMIT.time}.</li>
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
  works: { text: "Lima karya rekaan, masing-masing form berbeza: bertindan, melengkung, berpintal, berlubang dan berputar. Dalam Selected Works ia boleh berkaitan, tidak berkaitan atau kedua-duanya.", facts: () => [['works', `${M.SW.works}`], ["pandangan setiap satu", `${M.SW.views}`], ["bahagian markah", M.pc(M.SW.weight)]] },
  images: { text: "Sepuluh imej: dua pandangan bagi setiap karya, pandangan 1 di atas dan pandangan 2 di bawah, seperti yang dilihat oleh kamera.", facts: s => [['taken', `${shot(s).taken} of ${M.IMAGES}`]] },
  camera: { text: "Kamera mengambil pandangan 1 pada sudut tiga perempat, kemudian bergerak suku pusingan mengelilingi karya untuk pandangan 2.", facts: s => { const a = shot(s); return a.k < M.SW.works ? [['work', `${a.k + 1} of ${M.SW.works}`], ['angle', deg(M.shotAz(a.u))], ["pandangan berbeza", deg(M.SHOT.a2 - M.SHOT.a1)]] : [["semua imej", `${M.IMAGES}`]]; } },
  plinths: { text: "Lima tempat: Selected Works tepat lima karya.", facts: () => [['works', `${M.SW.works}`]] },
  family: { text: "Sekumpulan karya berkaitan: satu form berpintal, berbeza tinggi dan pusingan. Karya berkaitan dibenarkan, tidak diwajibkan.", facts: s => [['now', set(s).name], ["daripada keluarga", `${set(s).fam.reduce((a, b) => a + b)} of ${M.SW.works}`]] },
  others: { text: "Karya tidak berkaitan: masing-masing form dan idea sendiri. Penyerahan karya tidak berkaitan sama sah seperti kumpulan berkaitan.", facts: s => [['now', set(s).name], ['unrelated', `${set(s).fam.filter(f => !f).length} of ${M.SW.works}`]] },
  sitag: { text: "Karya yang juga diserahkan dalam bahagian Sustained Investigation: ia boleh, tetapi tidak semestinya.", facts: s => [["juga dalam SI", `${set(s).si.length}`]] },
  subject: { text: "Karya hipotetikal yang menyembunyikan dirinya: dari hadapan, hanya satah; sfera dan lengan berada di belakangnya.", facts: () => [['parts', "satah hadapan, sfera, lengan"]] },
  view1: { text: "Pandangan 1, tepat dari hadapan: ia menunjukkan satah dan tiada apa di belakangnya.", facts: () => [['angle', '0°']] },
  view2: { text: "Pandangan 2, dipusing mengelilingi karya. Permukaan yang dipalingkan d daripada kamera menunjukkan sin d daripada kedalaman sebenarnya.", facts: s => [["daripada pandangan 1", deg(v2(s))], ["sisi kelihatan", M.pc(M.sideShare(v2(s)))]] },
  detail: { text: "Gambar butiran: gambar dekat sebahagian karya. Ia bukan pandangan kedua seluruh karya.", facts: () => [['use', "bukan salah satu daripada dua pandangan"]] },
  sweep: { text: "Satu permukaan polos dan sekata di belakang dan di bawah karya, supaya tiada apa yang bersaing dengannya.", facts: () => [['tone', "satu warna neutral"]] },
  clutter: { text: "Latar belakang yang mengganggu: CED menyenaraikan ‘distracting backgrounds’ antara kesalahan yang tidak menyokong kejayaan.", facts: s => [['now', M.photoU(M.U(s, 'photo')).clear > 0.5 ? 'cleared' : "dalam gambar"]] },
  frame: { text: "Bingkai gambar foto: seluruh karya di dalamnya, memenuhinya, tiada yang terpotong.", facts: s => [["karya memenuhi", `${M.pc(M.fill(M.U(s, 'photo')))} daripada lebarnya`], ['step', M.photoStep(M.U(s, 'photo'))]] },
  photowork: { text: "Karya yang difotograf, utuh, di atas plinth rendah.", facts: () => [['check', "pencahayaan, fokus, kejelasan keseluruhan"]] },
  photocam: { text: "Kamera, setara dengan karya dan tepat menghadapnya, supaya karya tidak herot.", facts: () => [['height', "tengah karya"]] },
  limits: { text: "Lima ruangan bagi setiap karya, masing-masing sepanjang hadnya dalam aksara, termasuk ruang.", facts: () => [...M.FIELDS.map(f => [f.name, `${f.max}`]), ["setiap karya", `${M.PER_WORK}`]] },
  typed: { text: "Entri seorang pelajar hipotetikal untuk satu karya hipotetikal, ditaip ruangan demi ruangan.", facts: s => { const f = fld(s); return [['field', f.name], ['used', `${M.LEN[f.key]} of ${f.max}`]]; } },
  sheet: { text: 'Paper found on the ground, and the drawing of a tree made on it: the CED’s example.', facts: () => [['plainly', TP.materials], ['specifically', TS.materials]] },
  twig: { text: "Ranting dengan hujung terbakar, digunakan sebagai arang. ‘Burned twig’ menyatakan apa yang disembunyikan oleh ‘charcoal’.", facts: s => [['materials', `${tw(s).materials} (${tw(s).materials.length})`], ['processes', `${tw(s).processes} (${tw(s).processes.length})`]] },
  synthbase: { text: "Tapak tempat ketiga-tiga komponen berdiri.", facts: () => [['components', "bahan, proses, idea"]] },
  components: { text: "Bahan, proses dan idea: berasingan ia tidak berkaitan; sejajar dan bersentuhan, berkaitan.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["rubrik C", t.c]]; } },
  unified: { text: "Karya tersintesis: ketiga-tiganya disepadukan menjadi satu hasil, keseluruhan lebih besar daripada bahagian.", facts: s => { const t = M.SYN[M.synStage(M.U(s, 'synth'))]; return [['now', t.name], ["mata markah", t.pts]]; } },
  steps: { text: "Lima mata markah rubrik Selected Works, masing-masing dengan tahap kemahirannya.", facts: () => M.RUBRIC.map(r => [`${r.pt}`, `${r.skill}; ${r.rel.toLowerCase()}`]) },
  marker: { text: "Mata markah tertinggi yang boleh dicapai portfolio hipotetikal ini di bawah rubrik dan peraturan keputusannya.", facts: s => { const c = kase(s); return [['portfolio', c.name], ["boleh mencapai", `${M.best(c)}`]]; } },
  evidence: { text: "Tempat bukti visual sahaja akan meletakkan portfolio: lajur yang huraiannya paling sepadan.", facts: s => [['column', `${kase(s).level}`]] },
  cap: { text: "Peraturan keputusan: penulisan yang tidak mengenal pasti bahan, proses dan idea, atau langsung tidak berkaitan dengan karya, menghadkan markah pada 2.", facts: s => [["terpakai sekarang", M.capped(kase(s)) ? 'yes' : 'no'], ['cap', `${M.CAP}`]] },
  source: { text: "Imej sedia ada: ia mesti diberi kredit penuh dalam ruangan Image Citation.", facts: () => [['citation', `${F('citation').max} characters`]] },
  transformed: { text: "Karya pelajar: sumber yang diubah secara nyata melalui amalan, eksperimen dan semakan semula menjadi form tiga dimensi yang baharu.", facts: s => [["lapisan dibina", `${Math.round(M.integU(M.U(s, 'integrity')).rise * M.LAYERS)} of ${M.LAYERS}`]] },
  portfolio: { text: "AP Digital Portfolio, tempat karya dimuat naik dan diserahkan, secara digital sahaja.", facts: () => [['site', M.SUBMIT.site], ['opens', M.SUBMIT.opens], ['due', `${M.SUBMIT.due}, ${M.SUBMIT.time}`]] },
  uploads: { text: "Sepuluh imej: dua pandangan bagi setiap lima karya.", facts: s => [['uploaded', `${M.uploaded(M.U(s, 'submit'))} of ${M.IMAGES}`]] },
};
