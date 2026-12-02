// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Steps and counts come from model.js. Every quotation is verbatim from the public-domain text fetched
// from the URL in the comment beside it; drafts and examples marked as written for Atlas are ours.
import * as M from './model.js';
import { ST } from './world.js';

// a passage set off from the text, with its source
const q = (t, who) => `<blockquote style="margin: 14px 0; border-left: 1px solid var(--mid); padding-left: 14px; font: 17px/1.45 var(--serif); color: var(--strong)">${t}<br><span style="font: 12px var(--mono); color: var(--muted)">${who}</span></blockquote>`;
// an Atlas-written example, set off the same way but marked as ours
const ex = (t, who = "ditulis untuk Atlas") => q(t, who);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const C = M.COMPONENTS, CX = M.CONTEXTS;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Situasi retoris", sub: "penulis, audiens, eksigensi, tujuan",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "Sebuah situasi retoris",
  },
  {
    kicker: "1.A · enam komponen", title: "Situasi retoris", sub: "eksigensi, penulis, pesan, tujuan, audiens, konteks",
    body: `
      <p class="lede">Situasi retoris sebuah teks secara kolektif merujuk pada enam hal: eksigensi, tujuan, audiens, penulis, konteks, dan pesan.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Ambil satu kasus nyata. Pada Agustus 1862, enam belas bulan setelah Perang Saudara dimulai, Horace Greeley, editor <i>New York Tribune</i>, mencetak surat terbuka kepada Presiden Lincoln yang menuntutnya bertindak melawan perbudakan. Lincoln menjawab di depan publik:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "dalam surat ini"], [['exigence', "surat terbuka Greeley yang menuduhnya tidak jelas kebijakannya"], ['writer', "sang presiden, menulis kepada seorang sahabat lama sekaligus pengkritik"], ['message', "satu-satunya tujuannya adalah menyelamatkan Uni"], ['purpose', "mengakhiri keraguan tentang kebijakannya, secara terbuka"], ['audience', "Greeley, dan para pembaca surat kabar yang menyaksikan"], ['context', "Agustus 1862, perang berjalan buruk; balasan di media cetak"]])}
      <p>Komponen-komponen itu saling bergantung. Karena Greeley menulis <i>lewat</i> surat kabar, audiens Lincoln yang sebenarnya adalah publik juga, dan audiens publik membentuk apa yang bisa dikatakan seorang presiden. Itulah arti “strategic writing choices based on that situation”.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "Enam komponen, satu situasi",
  },
  {
    kicker: "1.A · eksigensi", title: "Eksigensi", sub: "apa yang mendorong sebuah teks",
    body: `
      <p class="lede"><b>Eksigensi</b> adalah bagian dari situasi retoris yang mengilhami, merangsang, memancing, atau mendorong penulis untuk membuat teks.</p>
      <p>Biasanya ia spesifik: sebuah peristiwa, krisis, keputusan, teks lain, undangan untuk berbicara. Pada gambar, sebuah peristiwa memancarkan lingkaran-lingkaran gelombang. Lingkaran itu menjangkau semua orang, tetapi hanya penulis yang menjawab, dan sebuah teks muncul dari meja.</p>
      <p>Pada 2 April 1917, Woodrow Wilson membuka pidatonya di depan sidang khusus Kongres dengan menyebut eksigensinya:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>Eksigensinya adalah perang kapal selam tanpa batas oleh Jerman, dan keputusan yang dipaksakannya. Ia tidak sama dengan topik (perang dengan Jerman) atau tujuan (meminta Kongres menyatakan perang).</p>
      <ul>
        <li><b>Eksigensi</b> menjawab <i>mengapa sekarang?</i> Ia datang sebelum teks.</li>
        <li><b>Tujuan</b> menjawab <i>untuk apa?</i> Ia adalah apa yang diharapkan teks akan diwujudkan.</li>
        <li><b>Konteks</b> menjawab <i>kapan, di mana, pada kesempatan apa?</i> Ia mengelilingi teks.</li>
      </ul>
      <p>Soal eksigensi pada ujian sering punya pengecoh yang benar untuk masa itu tetapi bukan yang mendorong <i>teks ini</i>. Carilah sebab yang ditanggapi penulis, yang sering disebut dalam pengantar bacaan atau baris pertama.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "Sebuah peristiwa yang meminta jawaban",
  },
  {
    kicker: "1.A · tujuan dan pesan", title: "Tujuan dan pesan", sub: "apa yang ingin dicapai penulis, dan apa yang dikatakan teks",
    body: `
      <p class="lede"><b>Tujuan</b> sebuah teks adalah apa yang ingin dicapai penulis dengannya. Penulis bisa punya lebih dari satu tujuan dalam sebuah teks. <b>Pesan</b> adalah gagasan utama yang disampaikan teks.</p>
      <p>Nyatakan tujuan sebagai kata kerja: menginformasikan, menjelaskan, membujuk, menyanggah, membela, menggalang, menghibur, menggerakkan audiens untuk bertindak. Gambar mengarahkan satu pesan ke tiga cincin; setiap cincin yang dijangkaunya tetap menyala, karena satu teks bisa melakukan beberapa hal.</p>
      <p>Balasan Lincoln kepada Greeley menyatakan pesannya dalam satu kalimat:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>Dan balasan itu ditutup dengan menyebut dua tujuan, satu resmi dan satu pribadi:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "surat yang sama")}
      <p>Baca konteksnya dan lapisan-lapisan itu tampak. Lincoln sudah membacakan draf proklamasi emansipasi kepada kabinetnya pada Juli itu; ia mengeluarkan proklamasi pendahuluannya sebulan setelah surat ini, pada September. Satu tujuannya adalah menjawab Greeley. Tujuan lain, menurut banyak sejarawan, adalah mempersiapkan publik: jika membebaskan orang yang diperbudak akan menyelamatkan Uni, ia baru saja mengatakan bahwa ia akan melakukannya.</p>
      <p>Pernyataan tujuan yang kuat pada ujian menyebut tindakan, audiens, dan dampaknya: “to reassure anxious depositors that reopened banks are safe,” bukan “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "Satu pesan, lebih dari satu maksud",
  },
  {
    kicker: "1.A · audiens", title: "Penonton", sub: "keyakinan, nilai, kebutuhan, dan latar belakang yang dimiliki bersama maupun perseorangan",
    body: `
      <p class="lede"><b>Audiens</b> sebuah teks memiliki keyakinan, nilai, kebutuhan, dan latar belakang yang dimiliki bersama maupun perseorangan.</p>
      <p>Gambar memberi tiap pion sebuah lencana untuk apa yang dihargainya. Beberapa lencana dimiliki bersama di seluruh ruangan (biru); yang lain milik satu orang atau satu kelompok (abu-abu). Penulis bisa mengandalkan yang dimiliki bersama dan harus mengelola sisanya.</p>
      <p>Pidato pelantikan John F. Kennedy (20 Januari 1961) memiliki audiens yang sangat besar, dan ia membaginya secara terang-terangan, kelompok demi kelompok:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>Setiap kelompok mendapatkan apa yang dibutuhkannya: sekutu, kesetiaan; negara yang baru merdeka, janji melawan “tyranny” baru; lawan, sebuah permintaan alih-alih janji. Di bawahnya mengalir apa yang dianggap dimiliki bersama oleh semuanya: keinginan untuk bertahan hidup di zaman nuklir.</p>
      <ul>
        <li><b>Audiens yang dituju</b> (intended audience) adalah siapa yang disapa atau dibayangkan penulis; sebuah teks bisa punya audiens utama dan yang lain ikut mendengarkan.</li>
        <li>Audiens dalam pengantar bacaan (“delivered to the graduating class of a women’s college”) adalah bukti. Begitu pula kata ganti: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Tanyakan apa yang sudah diyakini audiens ini, apa yang dihargainya, apa yang dibutuhkannya, dan latar belakang apa yang dibawanya pada topik itu.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "Sebuah audiens, dengan nilai-nilainya",
  },
  {
    kicker: "1.A · konteks", title: "Konteks", sub: "waktu, tempat, dan kesempatan",
    body: `
      <p class="lede">Penulis membuat teks dalam <b>konteks</b> tertentu yang mencakup waktu, tempat, dan kesempatan.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>Gambar membawa satu pesan melintasi ketiga konteks itu, dan ia berubah bentuk di masing-masing. Presiden yang sama, berselang delapan hari, terdengar berbeda. Di Capitol, dilantik pada titik terdalam Depresi, Franklin Roosevelt berbicara kepada hadirin upacara:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>Lewat radio, setelah menutup setiap bank di negeri itu, ia berbicara kepada keluarga-keluarga di rumah:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Kesempatan menentukan harapan. Sebuah pelantikan menuntut bahasa yang khidmat dan nasional (“consecration”); sebuah bincang radio kepada para penabung yang cemas menuntut penjelasan yang lugas (“the simple fact”). Setiap jenis teks juga punya <b>konvensi</b> (conventions): surat punya salam pembuka, pidato bisa menyapa pendengarnya secara langsung, tajuk rencana memihak. Konteks mencakup apa yang sedang terjadi saat itu: penarikan uang besar-besaran dari bank, perang, perdebatan yang diikuti teks itu.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "Jenis pesan yang sama, tiga konteks",
  },
  {
    kicker: "1.A · penulis", title: "Penulisnya", sub: "posisi, hubungan, dan kredibilitas",
    body: `
      <p class="lede"><b>Penulis</b> adalah orang yang membuat teks, dan posisi penulis (peran, pengalaman, hubungan dengan audiens) membentuk cara audiens mendengarnya.</p>
      <p>Pilihan sintaksis dan diksi penulis memengaruhi bagaimana audiens memandangnya dan dapat memengaruhi seberapa jauh audiens menerima argumen. Pada gambar, penulis berdiri di atas balok-balok kedudukan; kepercayaan audiens adalah batang di sebelah kanan. Sebuah kata bermuatan mendarat dan menggeser balok teratas.</p>
      <p>Dwight Eisenhower membuka pidato perpisahannya dengan kedudukannya:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, farewell address, January 17, 1961")}
      <p>Kedudukan itulah inti pidatonya. Sang jenderal yang memimpin invasi Sekutu ke Eropa lalu memperingatkan tentang “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” Dari pengkritik militer, itu sudah diduga; dari dirinya, itu berita. Ia bersandar lagi padanya menjelang akhir: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>Kredibilitas</b> adalah seberapa jauh audiens ini memercayai penulis ini tentang topik ini. Ia bisa datang dari pengalaman, jabatan atau keahlian, dari nilai yang sama, atau dari sikap adil terhadap pihak lain.</li>
        <li>Pilihan kata dapat mencerminkan <b>bias</b> penulis dan dapat memengaruhi kredibilitas di mata audiens tertentu: label yang mencemooh bisa menyenangkan pembaca yang setuju dan kehilangan mereka yang dibutuhkan penulis.</li>
        <li>Penulis dan suara teks bisa berbeda. Seorang satiris dapat menulis sebagai pembicara yang ia benci (lihat halaman tentang soal membaca).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "Kedudukan, dan apa yang dilakukan sebuah kata padanya",
  },
  {
    kicker: "1.B · keyakinan, nilai, kebutuhan", title: "Menulis untuk nilai-nilai audiens", sub: "bagaimana sebuah argumen menunjukkan bahwa ia memahami audiensnya",
    body: `
      <p class="lede">Writers’ perceptions of an audience’s values, beliefs, needs and background guide the choices they make. To achieve a purpose, writers make choices in an attempt to relate to an intended audience’s emotions and values.</p>
      <p>The figure passes a message across the room carrying one value (blue). Those who hold it turn toward it; the rest turn away. The exam asks you to explain how an argument does that: which belief, value or need it reaches for, and with what choice.</p>
      <p>In 1792 Mary Wollstonecraft dedicated <i>A Vindication of the Rights of Woman</i> to Talleyrand, a French statesman whose recent report on national education gave girls far less schooling than boys:</p>
      ${q("Having read with great pleasure a pamphlet, which you have lately published, on National Education, I dedicate this volume to you, the first dedication that I have ever written, to induce you to read it with attention; and, because I think that you will understand me, which I do not suppose many pert witlings will, who may ridicule the arguments they are unable to answer.", "Mary Wollstonecraft, dedication of A Vindication of the Rights of Woman, 1792")}
      <p>She appeals to what he values: his own pamphlet, his reason, his place above “pert witlings.” Later she asks him to “weigh” her argument and insists “I plead for my sex, not for myself,” answering the suspicion that she writes from self-interest.</p>
      <p>Arguments seek to persuade or motivate action through <b>appeals</b>, the modes of persuasion:</p>
      <ul>
        <li>to the audience’s trust in the writer (<b>ethos</b>): her disinterested motive;</li>
        <li>to its reason (<b>logos</b>): his own principles of education, carried to their end;</li>
        <li>to its emotions and values (<b>pathos</b>): “the firm tone of humanity.”</li>
      </ul>
      <p>On the exam, a good answer connects a choice to the audience: not “she uses flattery,” but “she praises his pamphlet so that rejecting her argument would mean rejecting his own principles.”</p>`,
    // Wollstonecraft: https://www.gutenberg.org/cache/epub/3420/pg3420.txt
    cam: { target: [ST.crowd, 0.8, 1.0], az: 8, el: 18, dist: 35 }, lit: 'appeal', look: { appeal: 1 }, scene: 'crowd',
    fig: "Sebuah daya tarik bertemu nilainya",
  },
  {
    kicker: "1.B · perbandingan dan pilihan kata", title: "Perbandingan, diksi, dan bias", sub: "berhubungan dengan audiens, atau kehilangannya",
    body: `
      <p class="lede">Penulis dapat membuat <b>perbandingan</b> (simile, metafora, analogi, anekdot) dalam upaya berhubungan dengan audiens. Perbandingan yang efektif harus dimiliki bersama dan dipahami audiens untuk memajukan tujuan penulis.</p>
      <p>Gambar membentangkan sebuah perbandingan seperti papan dari penulis ke audiens. Tanpa tumpuan di sisi audiens, papan itu jatuh; dengan tumpuan pengalaman bersama (pilar biru), ia bertahan, dan pesan menyeberang.</p>
      <p>Bincang radio Roosevelt mengakhiri kepanikan perbankan dengan gambaran yang dimiliki setiap pendengar:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Semua orang tahu kasur itu. Perbandingan dengan pasar obligasi akan benar tetapi tak berguna bagi kebanyakan mereka. Pada 1895 Booker T. Washington membangun pidatonya di Atlanta Exposition di atas sebuah anekdot yang bisa dibayangkan pendengarnya:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>Pilihan kata bekerja dengan cara yang sama. Pilihan diksi dan sintaksis penulis memengaruhi bagaimana audiens memandangnya, dan pilihan kata dapat mencerminkan bias serta memengaruhi kredibilitas di mata audiens tertentu. Roosevelt menyebut penarikan uang karena panik sebagai “hoarding” dan mengatakan itu “has become an exceedingly unfashionable pastime”: frasa yang ringan, agak mengejek, yang mempermalukan perilaku itu tanpa menghina para pendengarnya.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "Sebuah perbandingan membutuhkan pilar",
  },
  {
    kicker: "1.B · satu pesan, dua audiens", title: "Satu pesan, dua audiens", sub: "bukti, organisasi, dan bahasa yang dipilih untuk pembaca",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "untuk dewan sekolah (ditulis untuk Atlas)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "untuk para siswa (ditulis untuk Atlas)")}
      ${tbl(['', "dewan sekolah", 'students'], [['evidence', "biaya, hasil di distrik lain", "tidur dan pagi hari mereka sendiri"], ['organization', "klaim dulu, lalu biaya dan imbalannya", "pertanyaan dulu, lalu perubahannya"], ['language', "formal, orang ketiga", "langsung, orang kedua"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "Satu klaim, dua versi",
  },
  {
    kicker: "1.A · soal membaca", title: "Soal membaca tentang situasi", sub: "bagaimana ujian menanyakan penulis, audiens, eksigensi, dan tujuan",
    body: `
      <p class="lede">Setiap rangkaian bacaan dibuka dengan pengantar: “The following passage is excerpted from …”. Pengantar itu menyebut penulis, tanggal, sering kali audiens dan kesempatannya. Bacalah sebagai bagian dari bacaan.</p>
      <p>Soal tentang situasi mengambil beberapa bentuk yang tetap:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (pilihan yang dijelaskan oleh audiens)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>Jawaban yang benar cocok dengan <i>seluruh</i> bacaan. Yang salah gagal dengan cara yang sudah kita kenal: terlalu sempit (benar untuk satu paragraf), terlalu luas (benar untuk teks apa pun), benar tetapi bukan yang mendorong teks ini, audiens yang salah, atau kata ekstrem yang tidak didukung bacaan.</p>
      <p>Soal tujuan paling sulit ketika suaranya bukan suara penulis. <i>A Modest Proposal</i> (1729) karya Jonathan Swift dibuka dengan suara seorang reformis yang tenang:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>Tujuan si pembicara adalah mengusulkan agar orang miskin menjual bayi mereka sebagai makanan. Tujuan Swift justru sebaliknya: mengguncang pembacanya agar melihat bagaimana kaum berkuasa sudah memperlakukan orang miskin Irlandia. Ketika sebuah soal menanyakan tujuan penulis, yang dimaksud adalah tujuan Swift.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "Enam pertanyaan untuk diajukan pada setiap bacaan",
  },
  {
    kicker: "2.A · pendahuluan", title: "Menulis pendahuluan", sub: "mengarahkan, menarik, memfokuskan",
    body: `
      <p class="lede"><b>Pendahuluan</b> sebuah argumen memperkenalkan topik dan/atau penulis argumen itu kepada audiens. Pendahuluan dapat menyajikan tesis argumen.</p>
      <p>Pendahuluan dapat mengarahkan, menarik, dan/atau memfokuskan audiens dengan menyajikan kutipan, pernyataan yang menggugah, anekdot, pertanyaan, statistik, data, informasi yang dikontekstualisasikan, atau sebuah skenario. Pada gambar, pembaca melangkah ke pendahuluan, melewati tiga anak tangga (mengarahkan, menarik, memfokuskan) dan tesis, sebelum isi dimulai.</p>
      <p>Henry David Thoreau membuka “Civil Disobedience” (1849) dengan sebuah kutipan, lalu mendorongnya lebih jauh daripada yang dimaksud pemiliknya:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>Semboyan yang akrab itu mengarahkan pembaca yang mengenalnya; pelintirannya (“not at all”) menarik mereka; sisa pembukaannya memfokuskan pada kasus yang dihadapi, Perang Meksiko.</p>
      <p>Pada ujian, pendahuluan esai itu pendek: dua sampai empat kalimat yang menempatkan topik dan diakhiri dengan tesis yang dapat dipertahankan. Dalam analisis retoris, pendahuluan menempatkan teks:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "pendahuluan siswa (ditulis untuk Atlas)")}
      <p>Lewati pembukaan yang bisa memulai esai apa pun (“Throughout history, people have …”). Tanyakan apa yang pertama-tama dibutuhkan audiens ini: latar, alasan untuk peduli, atau klaim itu sendiri, dan apakah tesis lebih baik di depan atau ditahan sampai akhir.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "Dituntun masuk: mengarahkan, menarik, memfokuskan",
  },
  {
    kicker: "2.A · kesimpulan", title: "Menulis kesimpulan", sub: "sebuah akhir yang utuh",
    body: `
      <p class="lede"><b>Kesimpulan</b> sebuah argumen membawa argumen itu ke akhir yang utuh. Kesimpulan dapat menyajikan tesis argumen.</p>
      <p>Ia dapat menarik dan/atau memfokuskan audiens dengan menjelaskan signifikansi argumen dalam konteks yang lebih luas, membuat hubungan, mengajak audiens bertindak, menyarankan perubahan perilaku atau sikap, mengusulkan solusi, meninggalkan gambaran yang kuat bagi audiens, menjelaskan implikasi, merangkum argumen, atau menghubungkan ke pendahuluan. Pada gambar, begitu pembaca tiba, sebuah busur mengikat akhir kembali ke awal dan sebuah panah menunjuk ke luar esai.</p>
      <p>Tiga penutup, tiga pilihan dari daftar itu:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, inaugural address, 1961: ajakan bertindak")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, fireside chat, 1933: perubahan sikap, bersama-sama")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, war message, 1917: signifikansi dalam konteks terluas")}
      <p>Pada ujian, kesimpulan yang hanya mengulang tesis tidak mendapat nilai tambahan. Kesimpulan yang menjelaskan implikasi atau batas argumen dengan menempatkannya dalam konteks yang lebih luas adalah salah satu cara yang disebut Baris C rubrik argumen untuk menunjukkan kecanggihan berpikir (sophistication). Kesimpulan untuk esai jam masuk sekolah bisa kembali ke halte bus pukul 7:25 dalam gelap dari pendahuluannya, kali ini saat matahari terbit.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "Dituntun keluar, dan kembali ke awal",
  },
  {
    kicker: "2.B · menulis untuk audiens", title: "Menunjukkan pemahaman tentang audiens", sub: "titik temu, keberatan, dan register",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "keberatan yang diantisipasi, diakui, dan dijawab (ditulis untuk Atlas)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "Keberatan, dijawab sebelum mengenai sasaran",
  },
  {
    kicker: "2.B · soal menulis", title: "Soal menulis tentang situasi", sub: "pilihan mana yang paling cocok dengan tujuan dan audiens ini",
    body: `
      <p class="lede">Soal menulis memberimu draf dengan kalimat bernomor dan memintamu merevisinya. Soal-soal situasi semuanya menanyakan satu hal: pilihan mana yang melakukan apa yang diinginkan penulis, untuk audiens ini?</p>
      <p>Pokok soalnya menyebut tujuannya. Bentuk yang umum:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Kerjakan begini. Pertama, garis bawahi tujuan dalam pokok soal: audiens dan tugasnya. Kedua, baca kalimat di sekitar bagian yang kosong. Ketiga, uji setiap pilihan terhadap <i>kedua</i> bagian tujuan itu: pada gambar, empat kalimat mencoba mengisi celah, dan hanya satu yang cocok. Pengecoh biasanya kalimat yang bagus tetapi melakukan tugas yang salah: menarik tetapi di luar topik, akurat tetapi hambar, meyakinkan audiens yang salah, atau pengulangan padahal soal meminta makna penting.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "draf siswa (ditulis untuk Atlas)")}
      <p>Jika penulis ingin menutup dengan menarik hati anggota dewan kota yang cemas soal anggaran, kalimat 4 terbaik kembali ke uang kota (“every container returned is one the city does not pay to pick up”), bukan ke keindahan taman, sebenar apa pun itu.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "Empat pilihan, satu celah",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "Dunia di sekitar penulis, tempat peristiwa terjadi pada semua orang.", facts: () => [["pada gambar", "lantai tempat cincin-cincin menyebar"]] },
  event: { text: "Exigence (eksigensi): apa yang mengilhami, merangsang, memancing, atau mendorong penulis membuat sebuah teks.", facts: () => [['examples', "peristiwa, krisis, keputusan, teks lain, undangan"], ['asks', "mengapa sekarang?"]] },
  writer2: { text: "Penulis, yang menjawab eksigensi dengan sebuah teks.", facts: () => [["pada gambar", "selembar kertas naik saat cincin tiba"]] },
  text: { text: "Teks: apa yang dibuat penulis sebagai tanggapan atas eksigensi.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "belum terdorong" : "sedang ditulis"]] },
  others: { text: "Orang yang lewat. Peristiwa yang sama menjangkau mereka, tetapi mereka tidak menanggapinya: eksigensi milik sebuah situasi, bukan sekadar peristiwa.", facts: () => [['bystanders', '6']] },
  floor2: { text: "Situasi: seorang penulis, sebuah pesan, dan apa yang diinginkan penulis dari pesan itu.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "Penulis, yang menentukan untuk apa teks itu.", facts: () => [['purpose', "apa yang ingin dicapai penulis"]] },
  aims: { text: "Tujuan: sebuah teks bisa memiliki lebih dari satu. Setiap cincin yang dijangkau pesan tetap menyala sampai akhir putaran.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["yaitu", a.verb]]; } },
  message2: { text: "Pesan: gagasan utama yang disampaikan teks. Strip merah adalah klaimnya.", facts: () => [["satu pesan", "beberapa tujuan"]] },
  floor3: { text: "Ruangan tempat audiens berkumpul.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "Audiens: keyakinan, nilai, kebutuhan, dan latar belakang, baik yang bersama maupun individual.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "Setiap lencana adalah nilai yang dipegang seseorang. Biru: nilai yang disasar pesan ini. Abu-abu: nilai lainnya.", facts: () => [["memegang nilai biru", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "Appeal (daya tarik): pilihan yang menyentuh keyakinan, nilai, atau kebutuhan yang dipegang audiens. Mereka yang memegangnya menoleh ke arahnya.", facts: () => [["modus persuasi", "ethos, logos, pathos"]] },
  occasion: { text: "Tiga konteks: masing-masing dengan waktu, tempat, dan kesempatan.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "Konteks saat ini, berwarna merah: situasi tempat pesan berada sekarang.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "Audiens yang dibawa tiap konteks: kerumunan di Capitol, keluarga di depan radio, pembaca surat kabar.", facts: () => [["per konteks", "3 pada gambar"]] },
  message3: { text: "Pesan, dibentuk ulang oleh tiap konteks: formal, lugas, ringkas.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "Seorang penulis dan sebuah audiens.", facts: () => [['audience', "8 pada gambar"]] },
  standing: { text: "Kedudukan penulis, dibangun dari pengalaman, peran, dan kepentingan yang dibagi dengan audiens.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "Penulis, dipersepsikan melalui apa yang diketahui audiens tentangnya dan apa yang ditunjukkan teks.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "Loaded word (kata bermuatan): pilihan kata yang menyingkap bias dapat merusak kredibilitas di mata pembaca yang paling dibutuhkan penulis.", facts: () => [['example', "label menghina untuk pihak lawan"]] },
  audience3: { text: "Audiens, yang menimbang seberapa jauh mempercayai penulis ini tentang topik ini.", facts: () => [["mereka menimbang", "kedudukan, kejujuran, pilihan kata"]] },
  cred: { text: "Kredibilitas: seberapa jauh audiens ini mempercayai penulis ini. Naik dengan kedudukan dan turun dengan kata bermuatan.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "Penulis dan audiens, dengan jurang antara apa yang diketahui yang satu dan yang lain.", facts: () => [["jembatan", "sebuah perbandingan"]] },
  pier: { text: "Pijakan bersama: apa yang sudah diketahui atau dialami audiens. Perbandingan harus bertumpu padanya.", facts: () => [['example', "a mattress, a ship at sea"]] },
  plank: { text: "Perbandingan: simile, metafora, analogi, atau anekdot, dibentangkan dari gagasan penulis ke pengalaman audiens.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "Pesan, menyeberang lewat perbandingan yang kokoh.", facts: () => [['crosses', "hanya di atas pijakan bersama"]] },
  floor5: { text: "Dua ruangan, dua audiens.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "Klaim: posisi yang sama di kedua versi.", facts: () => [['changes', 'never']] },
  versions: { text: "Dua versi: bukti, organisasi, dan bahasa dipilih untuk tiap audiens di sekitar satu klaim.", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "Dewan sekolah: versi untuknya dibuka dengan klaim, lalu biaya dan hasil.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "Siswa: versi untuk mereka dimulai dengan pertanyaan tentang pagi hari mereka sendiri.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "Pendahuluan: mengarahkan, memikat, dan memfokuskan audiens, dengan kutipan, pernyataan yang menarik, anekdot, pertanyaan, statistik, konteks, atau skenario.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "Tesis. Di sini ia menutup pendahuluan; sebuah argumen bisa menyimpannya untuk kesimpulan.", facts: () => [['where', "pendahuluan atau kesimpulan"]] },
  body: { text: "Isi: alur penalaran, satu paragraf demi satu paragraf (Bab 3).", facts: () => [['paragraphs', `${M.BODY_N} pada gambar`]] },
  outro: { text: "Kesimpulan: akhir yang utuh yang menjelaskan makna penting, membuat hubungan, mengajak bertindak, meninggalkan kesan gambaran, atau mengaitkan kembali ke pendahuluan.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "mulai lagi"]] },
  reader: { text: "Pembaca, dituntun masuk oleh pendahuluan dan keluar oleh kesimpulan.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "mulai lagi"]] },
  ground: { text: "Titik temu: nilai yang dibagi penulis dengan pembaca yang skeptis, di bawah kedua pihak argumen.", facts: () => [['example', "we all want students safe on the way to school"]] },
  argument: { text: "Argumen penulis: klaim-klaimnya, kedudukannya.", facts: () => [['claims', '3']] },
  skeptics: { text: "Pembaca skeptis: bagian audiens yang paling perlu dimenangkan argumen.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "Keberatan: alasan pembaca untuk meragukan argumen.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "Jawaban, diberikan sebelum keberatan mengenai sasaran: konsesi atas bagian yang benar darinya, dan sanggahan.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "Sebuah draf, kalimat demi kalimat, dengan satu tempat untuk diisi.", facts: () => [['sentences', "4, satu hilang"]] },
  gap: { text: "Celah: apa yang cocok ditentukan oleh tujuan dan audiens dalam pokok soal, bukan oleh kalimat mana yang terbaik secara umum.", facts: () => [['test', "kedua bagian tujuan"]] },
  cands: { text: "Empat pilihan. Satu cocok dengan tujuan dan audiens; yang lain kalimat bagus yang melakukan tugas yang salah.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
