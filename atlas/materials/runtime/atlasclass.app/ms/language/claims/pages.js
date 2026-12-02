// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Quotations are verbatim from public-domain texts fetched for this
// chapter (the URL is beside each); the school-start-time argument and its evidence are written for Atlas.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off, with its source
const q = (t, who) => `<blockquote>${t}<cite>${who}</cite></blockquote>`;
const N = M.EVIDENCE.length;
const evTable = `<table class="data"><tr><th>jenis</th><th>untuk tuntutan ‘${M.TOPIC}’</th></tr>${M.EVIDENCE.map(e => `<tr><td>${e.name}</td><td>${e.eg}</td></tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Dakwaan dan bukti", sub: "tesis, bukti dan pengehadan",
    body: `
      <p class="lede">An argument is a structure. It stands only if every part rests on something.</p>
      <p>The figure builds one from the ground up. Pieces of <b>evidence</b> go down first, each kind its own shape. On them stand <b>claims</b>, the reasons the writer gives. On the claims rests the <b>thesis</b> (red), the one main position the whole argument exists to defend.</p>
      <p>The College Board puts the idea in one sentence: writers make claims about subjects, rely on evidence that supports the reasoning that justifies the claim, and often acknowledge or respond to other, possibly opposing, arguments. This chapter takes each part of that sentence in turn:</p>
      <ul>
        <li>what a claim is, the ${N} kinds of evidence the course names, and when evidence is enough;</li>
        <li>the thesis, and how it can preview an argument’s structure;</li>
        <li>qualifying a claim with modifiers, counterarguments and alternative perspectives.</li>
      </ul>
      <p>These skills carry real weight. On the multiple-choice section, claims-and-evidence questions are ${M.WEIGHT.read} (reading) and ${M.WEIGHT.write} (writing). In all three essays, Row A of the rubric is the thesis point, and Row B, worth ${M.RUBRIC.rowB} of the ${M.RUBRIC.total} points, scores your evidence and commentary.</p>`,
    cam: { target: [ST.arch, 2.6, 0], az: -14, el: 14, dist: 46 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Hujah, dibina dari bawah",
  },
  {
    kicker: "3.A · tuntutan", title: "Dakwaan dan bukti", sub: "pendirian yang memerlukan pembelaan, dan apa yang membelanya",
    body: `
      <p class="lede">Tuntutan ialah pendirian yang pembaca boleh ragui dengan munasabah. Bukti ialah apa yang menghilangkan keraguan itu.</p>
      <p>Penulis menyampaikan pendirian mereka melalui satu atau lebih tuntutan yang memerlukan pembelaan, dan mereka membela tuntutan itu dengan bukti dan/atau penaakulan. Dua ujian memisahkan tuntutan daripada yang lain dalam sesebuah teks:</p>
      <ul>
        <li><b>Tuntutan boleh dibahaskan.</b> ‘The first bell rings at 7:25’ ialah fakta: semak jadual dan perkara itu selesai. ‘The first bell rings too early’ ialah tuntutan: seseorang boleh tidak bersetuju, jadi ia memerlukan sokongan.</li>
        <li><b>Tuntutan memerlukan pembelaan.</b> Tuntutan yang berkesan menimbulkan minat dan memerlukan pembelaan, bukan sekadar menyatakan fakta jelas yang diketahui umum dan tidak memerlukan pembelaan atau justifikasi.</li>
      </ul>
      <p>Dalam rajah, tiang merah ialah tuntutan tanpa apa-apa di bawahnya: satu pendapat, bergoyang. Kemudian dua blok bukti menyelit masuk, dan ia berdiri.</p>
      <p>Tuntutan seorang penulis datang dalam pelbagai saiz. Tesis yang terbesar: tuntutan utama yang menyeluruh. Di bawahnya terletak tuntutan sokongan, selalunya ayat topik perenggan isi. Dan satu ayat boleh membawa tuntutan kecilnya sendiri. Soalan bacaan meminta anda mencari tuntutan pada ketiga-tiga saiz, dan membezakannya daripada bukti yang dikemukakan untuknya.</p>
      <p>Satu lagi perbezaan: <b>penaakulan</b> ialah pemikiran yang menghubungkan bukti dengan tuntutan (‘because the body clock shifts later in the teenage years, an earlier bell cuts sleep’). Bukti tanpa penaakulan ialah longgokan fakta; penaakulan tanpa bukti ialah pendapat yang berbentuk logik.</p>`,
    cam: { target: [ST.pillar, 2.6, 0], az: -12, el: 12, dist: 30 }, lit: 'claim1', look: {}, scene: 'pillar',
    fig: "Satu tuntutan, dan apa yang menjadi asasnya",
  },
  {
    kicker: "3.A · jenis bukti", title: "Jenis bukti", sub: "fakta, anekdot, statistik, testimoni …",
    body: `
      <p class="lede">Kursus ini menamakan ${N} jenis bukti. Setiap satu berbentuk berbeza dalam rajah; setiap satu naik bergilir-gilir.</p>
      <p>Types of evidence may include facts, anecdotes, analogies, statistics, examples, details, illustrations, expert opinions, personal observations, personal experiences, testimonies, or experiments. Berikut satu bagi setiap jenis untuk tuntutan yang sama, ‘${M.TOPIC}’ (semuanya ditulis untuk Atlas; orang dan nombornya hipotesis):</p>
      ${evTable}
      <p>Beberapa pasangan mudah dikelirukan:</p>
      <ul>
        <li><b>Anekdot</b> ialah cerita dengan urutan peristiwa; <b>contoh</b> ialah satu kes bagi perkara umum, dengan atau tanpa cerita.</li>
        <li><b>Pemerhatian peribadi</b> ialah apa yang penulis lihat berlaku kepada orang lain; <b>pengalaman peribadi</b> ialah apa yang berlaku kepada penulis.</li>
        <li><b>Testimoni</b> ialah keterangan saksi; <b>pendapat pakar</b> ialah penilaian berdasarkan latihan. Jururawat yang mengira lawatan sakit kepala memberi testimoni; penyelidik tidur yang menerangkan sebabnya memberi pendapat.</li>
        <li><b>Analogi</b> tidak membuktikan apa-apa sendirian. Ia menerangkan melalui perbandingan, dan hanya sebaik kesamaan yang didakwanya.</li>
      </ul>
      <p>Dalam peperiksaan anda akan diminta menamakan jenis bukti yang digunakan sesebuah petikan, dan, lebih kerap, apa yang dilakukannya di situ.</p>`,
    cam: { target: [ST.kinds, 0.4, 0.6], az: -6, el: 46, dist: 44 }, lit: 'ev_statistic', look: {}, scene: 'kinds',
    fig: "Dua belas jenis bukti",
  },
  {
    kicker: "3.A · kerja yang dilakukan bukti", title: "Bukti dengan tujuan", sub: "untuk menggambarkan, menjelaskan, mewujudkan suasana, memberi contoh, mengaitkan atau menguatkan",
    body: `
      <p class="lede">Penulis memilih bukti untuk sesuatu tugas. Tanyakan tentang setiap satu: apa yang dilakukannya di sini?</p>
      <p>Penulis menggunakan bukti secara strategik dan bertujuan untuk <b>menggambarkan (illustrate)</b>, <b>menjelaskan (clarify)</b>, <b>mewujudkan suasana (set a mood)</b>, <b>memberi contoh (exemplify)</b>, <b>mengaitkan (associate)</b>, atau <b>menguatkan (amplify)</b> sesuatu perkara. Bukti yang dipilih secara strategik melakukan tiga perkara serentak: ia memperkukuh kesahan dan penaakulan hujah, ia berkait dengan emosi dan nilai khalayak, dan ia meningkatkan kredibiliti penulis.</p>
      <p>Jacob Riis, yang berhujah pada 1890 bahawa rumah pangsa New York membunuh penghuninya, menggunakan tiga jenis bukti dalam beberapa ayat:</p>
      ${q("In this block between Bayard, Park, Mulberry, and Baxter Streets, “the Bend” proper, the late Tenement House Commission counted 155 deaths of children in a specimen year (1882). Their per centage of the total mortality in the block was 68.28, while for the whole city the proportion was only 46.20. The infant mortality in any city or place as compared with the whole number of deaths is justly considered a good barometer of its general sanitary condition.", "Jacob Riis, <i>How the Other Half Lives</i> (1890), bab 5 (penanda nota kaki tidak disertakan)")}
      ${''}
      <ul>
        <li><b>Statistik</b> menguatkan: 68.28 berbanding 46.20 menukar ‘many children die here’ menjadi lebihan yang diukur dan boleh dibandingkan.</li>
        <li>Sumbernya, sebuah suruhanjaya kerajaan, membina kredibiliti: nombor itu bukan tekaan penulis.</li>
        <li>Ayat ketiga ialah penaakulan, bukan bukti: ia memberitahu pembaca mengapa kematian kanak-kanak mengukur kesihatan sesebuah kejiranan.</li>
      </ul>
      ${q("These figures speak for themselves, when it is shown that in the model tenement across the way at Nos. 48 and 50, where the same class of people live in greater swarms (161, according to the record), but under good management, and in decent quarters, the hearse called that year only twice, once for a baby.", "Riis, bab 5")}
      <p>Perbandingan itu dipilih dengan teliti: ‘the same class of people’, lebih sesak, di bangunan yang lebih baik. Ia menjawab pembaca yang mahu menyalahkan penghuni, dan meletakkan puncanya pada perumahan. Van jenazah yang datang ‘only twice’ ialah butiran yang mewujudkan suasana yang tidak dapat dicapai oleh statistik sahaja.</p>`,
    cam: { target: [ST.kinds + 1.7, 0.8, 0], az: 16, el: 26, dist: 26 }, lit: 'ev_expert', look: {}, scene: 'kinds',
    fig: "Untuk apa setiap jenis",
  },
  {
    kicker: "4.A · bukti yang mencukupi", title: "Cukup, dan menepati perkara", sub: "relevan, khusus, mencukupi",
    body: `
      <p class="lede">Hujah yang berkesan mengandungi bukti yang mencukupi; bukti mencukupi apabila kuantiti dan kualitinya memberi sokongan yang sesuai kepada hujah.</p>
      <p>Kuantiti dan kualiti kedua-duanya dikira. Tiga bukti lemah tidak setara dengan satu bukti kuat. Uji setiap bukti dengan empat soalan:</p>
      <ul>
        <li><b>Relevan</b>: adakah ia berkaitan dengan tuntutan ini, atau dengan sesuatu di sebelahnya? Dalam rajah, tuntutan 2 ialah ‘${M.SAG.claim}’ Salah satu blok (merah) ialah ‘${M.SAG.weak}’ Benar, mungkin, tetapi tentang wang, bukan jalan raya. Pembaca yang teliti mengetepikannya, seperti rajah menariknya keluar, dan tuntutan ditinggalkan dengan terlalu sedikit: ia melendut, dan tesis condong bersamanya.</li>
        <li><b>Khusus</b>: adakah ia menamakan masa, tempat, nombor, orang? ‘Many students are tired’ ialah umum; ‘in a survey of our ${M.SURVEY.n.toLocaleString('en-US')} students, ${Math.round(100 * M.SURVEY.under7)}% sleep under seven hours’ ialah khusus.</li>
        <li><b>Tepat dan boleh dipercayai</b>: adakah ia benar, dan adakah sumbernya berada dalam kedudukan untuk tahu?</li>
        <li><b>Mewakili</b>: adakah ia tipikal, atau satu kes menonjol yang dipakaikan sebagai corak? Satu kemalangan ialah anekdot, bukan trend.</li>
      </ul>
      <p>Rubrik esei (Baris B) menggunakan skala yang sama. Bukti yang ‘mostly general’ memperoleh ${M.RUBRIC.general} mata daripada ${M.RUBRIC.rowB}; ‘specific evidence to support all claims in a line of reasoning’ diperlukan untuk ${M.RUBRIC.specific} atau ${M.RUBRIC.rowB}.</p>
      <p>Kemudian blok yang relevan dan khusus menyelit masuk (biru), dan tuntutan 2 berdiri sama rata semula.</p>`,
    cam: { target: [ST.sag + 1, 2.6, 0], az: -18, el: 14, dist: 40 }, lit: 'weak', look: {}, scene: 'sag',
    fig: "Tarik keluar blok yang tidak relevan",
  },
  {
    kicker: "3.B · tesis", title: "Tesis", sub: "tuntutan utama yang menyeluruh",
    body: `
      <p class="lede">Tesis ialah tuntutan utama yang menyeluruh yang cuba dipertahankan atau dibuktikan oleh penulis dengan penaakulan yang disokong bukti.</p>
      <p>Setiap hujah mempunyai tesis, tetapi tidak setiap hujah menyatakannya dalam satu ayat. Tesis penulis tidak semestinya satu ayat atau pernyataan yang jelas dan mungkin memerlukan bacaan teliti terhadap teks untuk dikenal pasti; apabila ia dinyatakan secara langsung, ia dipanggil <b>pernyataan tesis (thesis statement)</b>.</p>
      <p>‘Civil Disobedience’ (1849) oleh Henry David Thoreau bermula dengan sebuah motto terkenal, tetapi motto itu bukan tesisnya sepenuhnya:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” and when men are prepared for it, that will be the kind of government which they will have.", "Henry David Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>Beberapa perenggan kemudian dia mempersempitkannya kepada apa yang sebenarnya dia perjuangkan:</p>
      ${q("But, to speak practically and as a citizen, unlike those who call themselves no-government men, I ask for, not at once no government, but <i>at once</i> a better government.", "Thoreau")}
      <p>Untuk mencari tesis, tanya: apa yang semua yang lain dalam teks ini wujud untuk membuktikan? Tesis selalunya dalam pengenalan, tetapi ia mungkin datang lewat, dipecahkan kepada dua ayat, atau tersirat. Tesis juga bukan subjek (kerajaan) atau topik (berapa banyak kerajaan yang kita perlukan); ia ialah pendirian penulis mengenainya.</p>`,
    cam: { target: [ST.arch, 4.0, 0], az: 10, el: 8, dist: 38 }, lit: 'thesis', look: {}, scene: 'arch',
    fig: "Tesis bertumpu pada tuntutannya",
  },
  {
    kicker: "3.B · menggambarkan awal struktur", title: "Tesis yang menggambarkan awal", sub: "tuntutan yang akan datang, mengikut urutan",
    body: `
      <p class="lede">Pernyataan tesis boleh menggambarkan awal garis penaakulan sesuatu hujah: tuntutan yang akan datang, dan urutannya.</p>
      <p>Dalam rajah, tesis membawa tiga tiang hantu sebelum sebarang tuntutan wujud: janji. Kemudian tuntutan naik ke dalamnya, pertama, kemudian, akhir sekali.</p>
      <p>Mary Wollstonecraft memberitahu pembacanya bagaimana bukunya akan dibina:</p>
      ${q("This discussion naturally divides the subject. I shall first consider women in the grand light of human creatures, who, in common with men, are placed on this earth to unfold their faculties; and afterwards I shall more particularly point out their peculiar designation.", "Mary Wollstonecraft, <i>A Vindication of the Rights of Woman</i> (1792), Introduction")}
      ${''}
      <p>John Stuart Mill melakukan perkara yang sama pada awal satu bab, dan menyatakan pendiriannya serentak:</p>
      ${q("It is necessary to consider separately these two hypotheses, each of which has a distinct branch of the argument corresponding to it. We can never be sure that the opinion we are endeavouring to stifle is a false opinion; and if we were sure, stifling it would be an evil still.", "John Stuart Mill, <i>On Liberty</i> (1859), bab 2")}
      ${''}
      <p>Dua hipotesis itu ialah bahawa pendapat yang dibungkam mungkin benar, dan bahawa walaupun salah, membungkamnya mendatangkan mudarat. Setiap satu menjadi cabang bab itu.</p>
      <p>Gambaran awal dibenarkan, tidak diwajibkan. CED jelas: this is not to say that a thesis statement must list the points of an argument, aspects to be analyzed, or specific evidence to be used. Tesis yang hanya menyenaraikan (‘This essay will discuss X, Y and Z’) menggambarkan awal tanpa mengambil pendirian, dan tidak memperoleh apa-apa.</p>`,
    cam: { target: [ST.preview, 3.0, 0], az: -10, el: 12, dist: 42 }, lit: 'pthesis', look: {}, scene: 'preview',
    fig: "Tesis menjanjikan tuntutannya",
  },
  {
    kicker: "4.B · tesis yang boleh dipertahankan", title: "Tesis yang memerlukan pembelaan", sub: "bukan fakta, bukan gesaan, bukan kedua-dua pihak",
    body: `
      <p class="lede">Dalam setiap esei, Baris A rubrik bernilai satu mata: tesis yang mengemukakan pendirian yang boleh dipertahankan sebagai respons kepada gesaan.</p>
      <p>Rajah mencuba empat tesis calon untuk satu gesaan, ‘${M.PROMPT}’ Hanya satu yang memerlukan tuntutan di bawahnya:</p>
      <ul>
        ${M.THESES.map(t => `<li>‘${t.text}’ <i>${t.kind}</i>.</li>`).join('')}
      </ul>
      <p>Peraturan penilaian rubrik menamakan cara-cara terlepas mata itu: tesis hanya mengulang gesaan; ia tidak mengambil pendirian, atau pendirian itu kabur atau perlu disimpulkan; ia menyatakan fakta jelas dan bukan tuntutan yang memerlukan pembelaan; atau ia hanya menyatakan ada pro dan kontra.</p>
      <p>Untuk menulis yang memperoleh mata itu:</p>
      <ul>
        <li><b>Jawab soalan yang ditanya gesaan</b>, dengan kata-kata anda sendiri, dengan memihak.</li>
        <li><b>Jadikan ia boleh dibahaskan</b>: pembaca yang munasabah boleh tidak bersetuju.</li>
        <li><b>Tambah sebab</b> (‘because …’) jika boleh. Tesis boleh membentuk garis penaakulan, tetapi tidak perlu berbuat demikian untuk memperoleh mata itu.</li>
        <li><b>Letakkannya di tempat pembaca akan menemuinya</b>. Ia boleh di mana-mana, dan boleh lebih daripada satu ayat jika ayat-ayat itu berdekatan, tetapi penghujung pengenalan ialah tempat yang selamat.</li>
      </ul>
      <p>Tesis boleh kompleks tanpa berdiri di atas pagar: ‘Later start times help most students, but only if bus routes are redrawn to match’ mengambil pendirian dan menghadkannya.</p>`,
    cam: { target: [ST.defend, 4.2, 0], az: -10, el: 12, dist: 44 }, lit: 'candidate', look: {}, scene: 'defend',
    fig: "Hanya satu yang perlu ditopang",
  },
  {
    kicker: "4.A · tuntutan, bukti, ulasan", title: "Perenggan isi", sub: "tuntutan, bukti dan ulasan yang menyambung keduanya",
    body: `
      <p class="lede">Penggunaan bukti yang berkesan menggunakan ulasan untuk membina hubungan logik antara bukti dengan tuntutan yang disokongnya.</p>
      <p>Perenggan isi mempunyai tiga bahagian yang bekerja, dan rajah menyusunnya: tuntutan di atas, bukti di bawah, dan <b>ulasan</b> (merah) di antaranya. Tanpa ulasan, tuntutan terapung di atas buktinya, tidak terpaut. Ulasan ialah apa yang mengikat keduanya.</p>
      <ol class="passage">
        <li><b>Claim.</b> ${M.PARA.claim}</li>
        <li><b>Evidence.</b> ${M.PARA.evidence} (a hypothetical district)</li>
        <li><b>Commentary.</b> ${M.PARA.commentary}</li>
      </ol>
      <p>Ulasan bukan rumusan bukti (‘This shows that crashes went down’). Ia menjawab <i>so what</i>: mengapa bukti ini membuktikan tuntutan ini, apa yang disingkirkannya, apa yang kini patut pembaca percayai. Satu ujian berguna: tutup bukti; jika ayat yang tinggal masih menerangkan sesuatu yang tidak dinyatakan oleh bukti sahaja, ia ialah ulasan.</p>
      <p>Baris B menilai ini secara langsung. Respons yang ‘summarizes the evidence but does not explain how the evidence supports the argument’ memperoleh ${M.RUBRIC.general} mata; yang ‘consistently explains how the evidence supports a line of reasoning’ memperoleh ${M.RUBRIC.rowB}.</p>
      <p>Nisbah kasar untuk perenggan isi: satu tuntutan, satu atau dua bukti, dan sekurang-kurangnya sebanyak ulasan seperti bukti.</p>`,
    cam: { target: [ST.para, 2.4, 0], az: -14, el: 12, dist: 30 }, lit: 'commentary', look: {}, scene: 'para',
    fig: "Ulasan mengikat bukti kepada tuntutan",
  },
  {
    kicker: "4.A · menggunakan sumber", title: "Sumber, disepadukan dan dipetik", sub: "petik, parafrasa, rumus; nyatakan sumber setiap satu",
    body: `
      <p class="lede">Penulis mengaitkan bahan sumber dengan hujah mereka sendiri dengan menyepadukan secara sintaksis maklumat yang dipetik, diparafrasa atau dirumus daripada satu atau lebih sumber ke dalam idea mereka sendiri.</p>
      <p>Dalam rajah, tiga sumber hipotesis masing-masing menghantar benang (merah) ke dalam hujah, dan setiap benang berakhir dengan petikan sumber. Tiga cara membawa masuk sumber:</p>
      <ul>
        <li><b>Petikan (quotation)</b>: kata-kata tepat sumber, di dalam ayat anda: Crash records show that the change ‘coincided with a decline’ (Source A).</li>
        <li><b>Parafrasa</b>: satu petikan dinyatakan semula dengan kata-kata anda, kira-kira sepanjang yang asal.</li>
        <li><b>Rumusan</b>: perkara utama sumber, jauh lebih pendek.</li>
      </ul>
      <p>Apa pun yang anda gunakan, penulis memperkenalkan bahan sumber dengan menggunakan ulasan untuk menyepadukannya dengan betul ke dalam garis penaakulan mereka, dan mesti mengakui kata-kata, idea, imej, teks dan harta intelek lain milik orang lain melalui <b>atribusi</b>, petikan sumber atau rujukan.</p>
      <p>Memilih antara sumber (esei sintesis, Bab 5, mengupasnya sepenuhnya):</p>
      <ul>
        <li>Sesetengah sumber lebih boleh dipercayai atau berwibawa daripada yang lain. Tanya siapa yang menulisnya, apa yang mereka tahu, dan apa yang mereka akan dapat.</li>
        <li><b>Pendirian (position)</b> dan <b>perspektif (perspective)</b> adalah berbeza. Dua sumber boleh mengambil pendirian yang sama daripada perspektif berbeza: penyelidik keselamatan jalan raya dan ibu bapa yang memandu bas kedua-duanya boleh menyokong waktu mula yang lebih lewat atas sebab berbeza.</li>
        <li>Hujah yang paling kuat mengenali berat sebelah dan had bahan mereka dan mengambil kira semuanya. Sejauh mana sesebuah sumber mempertimbangkan atau tidak pendirian lain mencerminkan sejauh mana ia berat sebelah.</li>
        <li><b>Sintesis (synthesis)</b> memerlukan pertimbangan, penerangan dan penyepaduan hujah orang lain ke dalam hujah sendiri: pilih maklumat yang paling relevan dan gabungkan bahan sumber yang sesuai dan khusus sebagai sebahagian daripada hujah anda, bukan lawatan sumber satu demi satu.</li>
      </ul>`,
    cam: { target: [ST.sources, 1.6, 0], az: -8, el: 22, dist: 42 }, lit: 'cite', look: {}, scene: 'sources',
    fig: "Setiap sumber dijalin dan ditandakan",
  },
  {
    kicker: "3.C · menghadkan tuntutan", title: "Menghadkan dengan pengubah suai", sub: "memangkas tuntutan kepada apa yang dapat ditanggung oleh bukti",
    body: `
      <p class="lede">Oleh kerana hujah biasanya sebahagian daripada wacana yang berterusan, hujah yang berkesan sering mengelak menyatakan tuntutan, penaakulan dan bukti dalam istilah mutlak.</p>
      <p>Kekurangan kefahaman tentang kerumitan sesuatu subjek atau isu boleh membawa kepada <b>penyempitan berlebihan (oversimplification)</b> atau <b>generalisasi</b>. Dalam rajah, tuntutan ‘${M.QUALIFY.absolute}’ melangkaui sokongannya pada kedua-dua belah, dan pelampauan itu (merah) terkulai. Pengubah suai memangkasnya kepada apa yang dapat dipegang oleh tiang: ‘${M.QUALIFY.qualified}’</p>
      <p>Penulis boleh menggunakan perkataan, frasa dan klausa secara strategik sebagai <b>pengubah suai (modifiers)</b> untuk menghadkan skop sesuatu hujah:</p>
      <table class="data">
        <tr><th>perkataan</th><td>${M.MODIFIERS.words.join(', ')}</td></tr>
        <tr><th>frasa</th><td>${M.MODIFIERS.phrases.join('; ')}</td></tr>
        <tr><th>klausa</th><td>${M.MODIFIERS.clauses.join('; ')}</td></tr>
      </table>
      <p>Thoreau, beberapa baris dalam ‘Civil Disobedience’, menghadkan dengan tepat:</p>
      ${q("Government is at best but an expedient; but most governments are usually, and all governments are sometimes, inexpedient.", "Thoreau, ‘Civil Disobedience’ (1849)")}
      ${''}
      <p>‘At best’, ‘most … usually’, ‘all … sometimes’: setiap pengubah suai menentukan saiz tuntutan dengan tepat. ‘All governments are inexpedient’ mudah disangkal; ‘all governments are sometimes inexpedient’ sukar dinafikan.</p>
      <p>Menghadkan bukan melemahkan. Tuntutan yang dihadkan ialah tuntutan yang boleh dipertahankan sepenuhnya oleh penulis; yang mutlak mengundang satu contoh bertentangan yang menumbangkannya. Menghadkan secara berlebihan (‘it might perhaps sometimes be possible’) ialah kegagalan sebaliknya: tuntutan yang terlalu kecil untuk bermakna.</p>`,
    cam: { target: [ST.qualify, 3.6, 0], az: -10, el: 10, dist: 42 }, lit: 'overreach', look: {}, scene: 'qualify',
    fig: "Dipangkas supaya muat dengan sokongannya",
  },
  {
    kicker: "3.C · hujah balas", title: "Hujah balas, pengakuan, sangkalan", sub: "menjawab pihak lain",
    body: `
      <p class="lede">Penulis meningkatkan kredibiliti mereka apabila mereka menolak, menyangkal atau mengakui hujah yang menentang dan bukti yang bercanggah.</p>
      <p><b>Hujah balas (counterargument)</b> ialah tuntutan yang menentang, atau bukti yang menentang anda. Dalam rajah ia menolak dari sisi (merah). Penulis boleh menjawabnya dalam tiga cara, dan CED mentakrifkan setiap satu:</p>
      <ul>
        <li><b>Mengakui (concede)</b>: accept all or a portion of a competing position or claim as correct, agree that it is correct under a different set of circumstances, or acknowledge the limitations of one’s own argument. Rajah melepaskan sebahagian.</li>
        <li><b>Menyangkal (rebut)</b>: offer a contrasting perspective on an argument and its evidence, or provide alternative evidence, to propose that all or a portion of a competing claim is invalid. Rajah menahan.</li>
        <li><b>Menolak (refute)</b>: demonstrate, using evidence, that all or a portion of a competing position or claim is invalid. Sangkalan menjawab; penolakan membuktikan.</li>
      </ul>
      <p>Thomas Paine, yang berhujah untuk kemerdekaan Amerika pada 1776, melakukan ketiga-tiganya dalam dua perenggan:</p>
      ${q("I have heard it asserted by some, that as America hath flourished under her former connexion with Great-Britain, that the same connexion is necessary towards her future happiness, and will always have the same effect. Nothing can be more fallacious than this kind of argument. We may as well assert that because a child has thrived upon milk, that it is never to have meat, or that the first twenty years of our lives is to become a precedent for the next twenty.", "Thomas Paine, <i>Common Sense</i> (1776)")}
      ${q("But she has protected us, say some. That she has engrossed us is true, and defended the continent at our expence as well as her own is admitted, and she would have defended Turkey from the same motive, viz. the sake of trade and dominion.", "Paine")}
      ${''}
      <p>‘I have heard it asserted by some’ dan ‘say some’ memperkenalkan hujah balas; ‘Nothing can be more fallacious’ dan analogi susu-dan-daging menyangkal yang pertama. ‘Is true … is admitted’ mengakui fakta perlindungan, dan pusingan itu (‘from the same motive’) menyangkal apa yang disangka dibuktikannya: Britain melindungi perdagangannya, bukan Amerika.</p>
      <p>Peralihan boleh digunakan untuk memperkenalkan hujah balas: <i>some argue</i>, <i>critics claim</i>, <i>admittedly</i>, <i>granted</i>, <i>of course</i>, <i>it is true that</i>, diikuti pusingan itu: <i>but</i>, <i>yet</i>, <i>however</i>, <i>even so</i>. Tidak semua hujah menangani hujah balas secara jelas.</p>`,
    cam: { target: [ST.counter - 2.5, 3.0, 0], az: -12, el: 12, dist: 46 }, lit: 'push', look: {}, scene: 'counter',
    fig: "Satu tolakan, satu bahagian dilepaskan, satu penahan",
  },
  {
    kicker: "4.C · menghadkan tuntutan anda sendiri", title: "Mengakui dalam penulisan anda sendiri", sub: "memberi satu perkara, kemudian memusingkannya",
    body: `
      <p class="lede">The exam asks you to qualify a claim using modifiers, counterarguments, or alternative perspectives. The most useful sentence shape for it is the concession followed by a turn.</p>
      <p>Dwight Eisenhower’s farewell address (1961) concedes and turns in two short sentences, about a defense industry he had helped build:</p>
      ${q("We recognize the imperative need for this development. Yet we must not fail to comprehend its grave implications.", "Dwight D. Eisenhower, Farewell Address, 17 January 1961")}
      ${q("In the councils of government, we must guard against the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.", "Eisenhower")}
      ${''}
      <p>The concession (‘imperative need’) costs him nothing he needs: he never argued against having a defense industry. The turn (‘Yet’) carries his real claim. And the modifiers in the second sentence set its size: not all influence, but ‘unwarranted influence’; not only influence someone seeks, but ‘whether sought or unsought’.</p>
      <p>Three moves for your own essays:</p>
      <ul>
        <li><b>Concede, then turn</b>: <i>Although</i> early start times let students work afternoon jobs, <i>the</i> lost sleep costs more than the extra hours earn.</li>
        <li><b>Set conditions</b>: Later start times help most, <i>provided</i> bus routes are redrawn.</li>
        <li><b>Name a perspective</b>: <i>For a student who drives to school</i>, the change is a matter of safety, not comfort.</li>
      </ul>
      <p>In the figure the rebuttal (blue) braces the structure after the concession has been given up. A concession you cannot answer is not a concession; it is the other side’s win. Concede only what you can afford, and always turn.</p>`,
    cam: { target: [ST.counter - 4, 2.8, 0], az: 18, el: 10, dist: 36 }, lit: 'brace', look: {}, scene: 'counter',
    fig: "Akui apa yang anda mampu, kemudian tahan",
  },
  {
    kicker: "3.C · perspektif alternatif", title: "Perbualan yang berterusan", sub: "bukti yang menyokong, melengkapi atau menyangkal",
    body: `
      <p class="lede">Memasuki perbualan yang berterusan tentang sesuatu subjek dengan berkesan bermakna melibatkan diri dengan pendirian yang telah dipertimbangkan dan dibahaskan.</p>
      <p>Mill menjelaskan hujah untuk mengetahui pihak lain lebih baik daripada kebanyakan penulis sejak itu:</p>
      ${q("He who knows only his own side of the case, knows little of that. His reasons may be good, and no one may have been able to refute them. But if he is equally unable to refute the reasons on the opposite side; if he does not so much as know what they are, he has no ground for preferring either opinion.", "John Stuart Mill, <i>On Liberty</i> (1859), bab 2")}
      ${''}
      <p>Bukti dan sumber akan sama ada <b>menyokong (support)</b>, <b>melengkapi (complement)</b>, atau <b>menyangkal (contradict)</b> tesis penulis. Dalam rajah tiga blok baharu tiba:</p>
      <ul>
        ${M.NEWEV.map(e => `<li><b>${e.name}</b>: ${e.text}.</li>`).join('')}
      </ul>
      <p>Sokongan menambah bobot kepada tuntutan yang sudah dibuat; pelengkap menambah sebab baharu; sangkalan mendarat di bawah bahagian tesis yang menuntut terlalu banyak (merah), dan ia terkulai. Consideration and use of new evidence may require revision of the thesis statement and/or changes to the line of reasoning. Maka ‘${M.REVISED.before}’ menjadi ‘${M.REVISED.after}’</p>
      <p><b>Perspektif alternatif (alternative perspective)</b> ialah cara berbeza melihat isu itu (pemandu bas, jurulatih, ibu bapa syif malam), bukan sekadar pendirian yang bertentangan. Menamakannya dan menunjukkan di mana tuntutan anda masih benar, atau di mana tidak, ialah cara menghadkan tuntutan, dan ia salah satu langkah yang diberi ganjaran oleh mata kecanggihan (sophistication) (Baris C): ‘identifying and exploring complexities or tensions’.</p>`,
    cam: { target: [ST.revise + 1.5, 3.0, 0], az: -14, el: 14, dist: 44 }, lit: 'rcontradict', look: {}, scene: 'revise',
    fig: "Bukti baharu, dan tesis yang disemak",
  },
  {
    kicker: "3.A · soalan bacaan", title: "Soalan bacaan tentang tuntutan", sub: "tuntutan, bukti, dan apa yang ia berfungsi untuk lakukan",
    body: `
      <p class="lede">Kira-kira separuh Bahagian I ialah soalan bacaan pada dua petikan. Soalan tentang tuntutan dan bukti datang dalam beberapa bentuk yang mudah dikenali.</p>
      <ul>
        <li><b>Kenal pasti tuntutan</b>: ‘Which of the following best states the writer’s claim in lines 12–18?’ atau ‘the writer’s position on …’. Pilih pilihan yang menyatakan pendirian yang dipertahankan petikan, bukan satu butiran atau topik.</li>
        <li><b>Fungsi bukti</b>: ‘The example in the third paragraph serves primarily to …’. Jawapannya menamakan apa yang dilakukan bukti untuk tuntutan (menggambarkan, menyokong, menolak, menghadkan), bukan sekadar apa yang dinyatakannya.</li>
        <li><b>Jenis bukti</b>: ‘In lines 20–24 the writer relies chiefly on …’ (anekdot, statistik, testimoni pakar, analogi).</li>
        <li><b>Tesis dan gambaran awalnya</b>: ‘Which of the following best describes the overarching thesis?’ atau ‘The first paragraph prepares the reader for …’.</li>
        <li><b>Pengehadan</b>: ‘The writer qualifies the claim in line 9 by …’, atau ‘the phrase “at best” serves to …’ (menghadkan, mengakui, menyedari).</li>
        <li><b>Hujah balas</b>: ‘In lines 30–35 the writer addresses the objection that …’; ‘the writer concedes that … but argues …’.</li>
      </ul>
      <p>Tabiat yang membantu:</p>
      <ul>
        <li>Sebelum membaca pilihan, nyatakan dengan kata-kata anda sendiri apa yang dilakukan baris-baris itu dalam hujah.</li>
        <li>Sesuatu pilihan boleh benar tentang petikan namun salah untuk soalan: ia menerangkan perenggan lain, atau apa yang dikatakan bukti dan bukan apa yang dilakukannya.</li>
        <li>Perhatikan kata kerja dan saiznya. ‘Proves’, ‘always’, ‘rejects entirely’ biasanya lebih kuat daripada petikan; ‘suggests’, ‘acknowledges’, ‘qualifies’ sering sepadan dengan penulis yang berhati-hati.</li>
      </ul>`,
    cam: { target: [ST.arch, 2.4, 0], az: 24, el: 22, dist: 44 }, lit: 'claims', look: {}, scene: 'arch',
    fig: "Cari setiap bahagian dan apa yang dipegangnya",
  },
  {
    kicker: "4.A · soalan penulisan", title: "Soalan penulisan tentang bukti", sub: "bukti mana yang paling menyokong tuntutan",
    body: `
      <p class="lede">Soalan penulisan memberi anda draf pelajar dengan ayat bernombor dan meminta anda menyemaknya seperti yang dimaksudkan penulis. Soalan tuntutan dan bukti antara yang paling lazim.</p>
      <ul>
        <li><b>Paling menyokong</b>: ‘The writer wants to add evidence to support the claim in sentence 4. Which of the following best accomplishes this goal?’ Jawapannya khusus dan relevan kepada tuntutan itu, bukan topik kertas secara umum.</li>
        <li><b>Paling mengukuhkan pendirian</b>: ‘Which version of sentence 3 best establishes the writer’s position on the main argument?’ Baca keseluruhan draf dahulu: versi yang betul menyatakan tuntutan yang dipertahankan oleh selebihnya draf.</li>
        <li><b>Mengembangkan pengakuan</b> atau <b>memperkenalkan hujah balas</b>: jawapannya menyatakan tuntutan pihak lain dengan adil, mengenai isu yang sama.</li>
        <li><b>Menghadkan tuntutan</b>: jawapannya mengehadkan skopnya dengan pengubah suai yang dibenarkan oleh bukti draf itu.</li>
      </ul>
      <p>Dalam rajah, tiga pilihan ditawarkan kepada jurang di bawah satu tuntutan (merah), ‘${M.SAG.claim}’:</p>
      <ul>
        ${M.CHOICES.map(c => `<li><b>${c.name}</b>: ‘${c.text}’</li>`).join('')}
      </ul>
      <p>Blok yang terlalu umum berkaitan topik tetapi tidak sampai kepada tuntutan: letih tidak sama dengan tidak selamat. Blok yang tersasar daripada tuntutan tentang faedah lain. Hanya yang ketiga tentang pemandu remaja dan keselamatan, dan cukup khusus untuk dikira.</p>
      <p>Perangkapnya berulang: pilihan yang benar tetapi tersasar daripada tuntutan; yang relevan tetapi kabur; yang jelas tetapi tidak mewakili; yang menyokong pendirian bertentangan; yang hanya mengulang tuntutan dengan kata-kata baharu.</p>`,
    cam: { target: [ST.choose + 3, 2.8, 0], az: -12, el: 14, dist: 36 }, lit: 'fit', look: {}, scene: 'choose',
    fig: "Blok mana yang sesuai dengan tuntutan?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const kind = s => M.EVIDENCE[M.turn(s, 'kinds', N).k];
const evPlate = e => ({ text: `${e.name}: ${e.def}.`, facts: () => [["sering digunakan untuk", e.use], ["contohnya", e.eg]] });
export const PLATES = {
  evidence: { text: "Bukti: apa yang menjadi asas tuntutan. Setiap jenis mempunyai bentuknya sendiri di sini; di bawah tiga tuntutan ini, enam bukti daripada enam jenis.", facts: () => [["jenis di sini", M.ARCH.flat().map(k => M.EV[k].name.toLowerCase()).join(', ')]] },
  claims: { text: "Tuntutan: sebab-sebab tesis itu benar, masing-masing pendirian yang memerlukan pembelaannya sendiri. Dalam esei, selalunya ayat topik perenggan isi.", facts: () => [['claims', `${M.ARCH.length}`], ["setiap satu di atas", "2 bukti"]] },
  thesis: { text: "Tesis: tuntutan utama yang menyeluruh yang untuknya seluruh hujah wujud. Ia bertumpu pada tuntutan, bukan terus pada bukti.", facts: s => [['now', M.archStep(M.U(s, 'arch')) || "runtuh"]] },
  claim1: { text: "Satu tuntutan: pendirian yang pembaca boleh ragui. Tanpa bukti ia hanya pendapat.", facts: s => [['now', M.pillarStep(M.U(s, 'pillar'))]] },
  support: { text: "Buktinya: di sini statistik dan pendapat pakar. Bukti dan/atau penaakulan ialah apa yang membela tuntutan.", facts: () => [['kinds', "statistik, pendapat pakar"]] },
  kinds: { text: `${N} jenis bukti yang disenaraikan CED, satu jubin bagi setiap jenis. Setiap satu naik bergilir-gilir.`, facts: s => [['now', kind(s).name], ['', kind(s).def]] },
  ...Object.fromEntries(M.EVIDENCE.map(e => [`ev_${e.key}`, evPlate(e)])),
  held: { text: "Bukti relevan: ia berkaitan dengan tuntutan di bawahnya.", facts: () => [['claim', M.SAG.claim]] },
  weak: { text: "Bukti tidak relevan: mungkin benar, tetapi tentang sesuatu selain tuntutan ini. Mengeluarkannya tidak mengubah apa-apa yang diperlukan tuntutan, dan menunjukkan apa yang sebenarnya menopangnya.", facts: () => [["ia menyatakan", M.SAG.weak], ["tuntutan itu tentang", "keselamatan jalan raya, bukan wang"]] },
  strong: { text: "Bukti relevan dan khusus: tentang tuntutan ini, dengan masa, tempat atau nombor. Apa yang tuntutan itu perlukan selama ini.", facts: () => [['sufficient', "kuantiti dan kualiti bersama"]] },
  sagclaim: { text: "Dua tuntutan di bawah sebahagian tesis. Tuntutan hanya sama rata seperti sokongan terlemahnya, dan tesis condong bersamanya.", facts: s => [['now', M.sagStep(M.U(s, 'sag'))]] },
  pthesis: { text: "Tesis yang menggambarkan awal: tiang hantunya ialah tuntutan yang dijanjikannya, mengikut urutan yang disebutnya.", facts: () => [['order', M.PREVIEW.join(', ')], ['required?', "tidak: tesis boleh menggambarkan awal, tidak semestinya"]] },
  ppillars: { text: "Tuntutan, masing-masing naik ke tempat yang dijanjikan tesis. Garis penaakulan mengikuti gambaran awal itu.", facts: s => [["di tempatnya", `${M.previewU(M.U(s, 'preview')).filter(v => v > 0.9).length} of ${M.PREVIEW.length}`]] },
  prompt: { text: "Gesaan. Tesis mesti menjawabnya, dengan pendirian tersendiri, bukan mengulanginya.", facts: () => [['prompt', M.PROMPT]] },
  dpillars: { text: "Tuntutan dan bukti: hanya tesis yang boleh dipertahankan memerlukannya. Fakta sudah bertumpu pada tanah.", facts: () => [["diperlukan oleh", "pendirian yang seseorang boleh pertikaikan"]] },
  candidate: { text: "Calon tesis, diuji terhadap Baris A.", facts: s => { const t = M.THESES[M.turn(s, 'defend', M.THESES.length).k]; return [['thesis', t.text], ['verdict', t.kind]]; } },
  pclaim: { text: "Tuntutan: ayat topik, pendirian yang akan dibuktikan oleh perenggan ini.", facts: () => [['', M.PARA.claim]] },
  pevidence: { text: "Bukti: sokongan khusus dan relevan (di sini rekod kemalangan sebuah daerah hipotesis).", facts: () => [['', M.PARA.evidence]] },
  commentary: { text: "Ulasan: penerangan penulis tentang bagaimana dan mengapa bukti membuktikan tuntutan. Tanpanya, tuntutan terapung.", facts: () => [['', M.PARA.commentary]] },
  essay: { text: "Hujah anda: sumber digunakan di dalamnya, bukan menggantikannya.", facts: () => [["sumber dipetik", `${M.SOURCES.length}`]] },
  ...Object.fromEntries(M.SOURCES.map(sr => [`src${sr.key}`, { text: `${sr.name}: ${sr.what} (hipotesis).`, facts: () => [["dibawa masuk oleh", sr.mode], ['perspective', sr.perspective]] }])),
  cite: { text: "Petikan sumber: setiap kutipan, parafrasa atau rumusan dinyatakan sumbernya. Dalam esei sintesis, (Source A) atau perihalan sumber itu.", facts: s => [['cited', `${Math.min(3, Math.floor(M.srcU(M.U(s, 'sources')).n + 0.05))} of ${M.SOURCES.length}`]] },
  gap: { text: "Satu tuntutan yang kekurangan satu sokongan, condong ke arah jurang.", facts: () => [['claim', M.SAG.claim]] },
  ...Object.fromEntries(M.CHOICES.map(c => [c.key, { text: `${c.name}: ‘${c.text}’`, facts: () => [["adakah ia muat?", c.key === 'fit' ? "ya: menepati tuntutan dan khusus" : c.key === 'general' ? "tidak: tentang topik, terlalu kabur untuk sampai kepada tuntutan" : "tidak: tentang faedah lain"]] }])),
  qpillars: { text: "Sokongan: dua tuntutan di atas buktinya. Tuntutan boleh seluas ini, dan tidak lebih.", facts: () => [['evidence', "4 bukti"]] },
  qslab: { text: "Tuntutan yang dihadkan, dipangkas oleh pengubah suai kepada apa yang dipegang bukti.", facts: () => [['qualified', M.QUALIFY.qualified]] },
  overreach: { text: "Pelampauan: tuntutan mutlak yang melangkaui sokongannya. Satu contoh bertentangan akan menumbangkannya.", facts: () => [['absolute', M.QUALIFY.absolute], ["pangkas dengan", M.MODIFIERS.words.slice(0, 5).join(', ')]] },
  cstruct: { text: "Satu hujah: dua tuntutan di bawah satu tesis.", facts: s => [['now', M.counterStep(M.U(s, 'counter'))]] },
  push: { text: "Hujah balas: tuntutan yang menentang, atau bukti yang bercanggah, menekan tesis.", facts: () => [["diperkenalkan oleh", "some argue, critics claim, it is said"]] },
  concede: { text: "Pengakuan: menerima sebahagian pihak lain sebagai betul, atau betul dalam keadaan lain, atau mengakui had hujah sendiri.", facts: () => [['signals', "admittedly, granted, it is true that"]] },
  brace: { text: "Sangkalan: perspektif yang berbeza atau bukti alternatif yang menunjukkan tuntutan bersaing, atau sebahagiannya, tidak sah. Dengan bukti yang membuktikannya, ia menjadi penolakan.", facts: () => [['signals', "but, yet, however, even so"]] },
  rthesis: { text: "Tesis, sebelum dan selepas bukti baharu.", facts: s => { const p = M.reviseU(M.U(s, 'revise')); return [['now', p.fix > 0.5 && p.back < 0.5 ? M.REVISED.after : M.REVISED.before]]; } },
  rcut: { text: "Apa yang terlalu banyak dituntut oleh tesis: “every” high school. Bukti yang bercanggah menunjukkan di mana ia tidak benar.", facts: () => [['before', M.REVISED.before], ['after', M.REVISED.after]] },
  ...Object.fromEntries(M.NEWEV.map(e => [`r${e.key}`, { text: `Bukti baharu yang ${e.name.toLowerCase()} tesis.`, facts: () => [['', e.text]] }])),
};
