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
    kicker: "Bab 1", title: "Situasi retorik", sub: "penulis, khalayak, exigence, tujuan",
    body: `
      <p class="lede">No one writes into a vacuum. Something happens, someone decides to answer it, and they shape what they say for the particular people who will read or hear it.</p>
      <p>The figure is that idea as a paper diorama. A red spark, the <b>exigence</b>, sets it off. The <b>writer</b> at the desk produces a <b>message</b>, a sheet that travels toward a ring, the <b>purpose</b>, and on to an <b>audience</b> of pawns, who turn to face it. All of it stands on a floor: the <b>context</b>, the time, place and occasion.</p>
      <p>AP English Language calls this whole arrangement the <b>rhetorical situation</b>, and the course is built on one enduring understanding about it: individuals write within a particular situation and make strategic writing choices based on that situation.</p>
      <p>This chapter takes each component apart, then turns to the two things the exam asks you to do with them. As a reader, you identify the situation and explain how an argument shows an understanding of its audience’s beliefs, values or needs. As a writer, you write introductions and conclusions that fit the situation and make choices that show you understand your own audience.</p>
      <p>On the exam, rhetorical situation reading and writing questions are each 11–14% of the multiple-choice section, and both the rhetorical analysis and the argument essay ask you to demonstrate an understanding of the rhetorical situation.</p>`,
    cam: { target: [ST.stage, 2.4, 0], az: -8, el: 14, dist: 46 }, lit: 'message', look: {}, scene: 'stage',
    fig: "Satu situasi retorik",
  },
  {
    kicker: "1.A · enam komponen", title: "Situasi retorik", sub: "exigence, penulis, mesej, tujuan, khalayak, konteks",
    body: `
      <p class="lede">Situasi retorik sesebuah teks merujuk secara kolektif kepada enam perkara: exigence, tujuan, khalayak, penulis, konteks dan mesej.</p>
      ${tbl(['component', 'ask'], C.map(c => [`<b>${c.name}</b>`, c.q]))}
      <p>Ambil satu kes sebenar. Pada Ogos 1862, enam belas bulan selepas Perang Saudara bermula, Horace Greeley, editor <i>New York Tribune</i>, menyiarkan surat terbuka kepada Presiden Lincoln yang menuntut beliau bertindak terhadap perhambaan. Lincoln menjawab secara terbuka:</p>
      ${q("I have just read yours of the 19th instant, addressed to myself through the “New York Tribune.” … As to the policy I “seem to be pursuing,” as you say, I have not meant to leave any one in doubt. I would save the Union. I would save it in the shortest way under the Constitution.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      ${tbl(['', "dalam surat ini"], [['exigence', "surat awam Greeley yang menuduhnya mempunyai dasar yang tidak jelas"], ['writer', "presiden, menulis kepada seorang sahabat lama dan pengkritik"], ['message', "satu-satunya matlamatnya ialah menyelamatkan Union"], ['purpose', "untuk menamatkan keraguan tentang dasarnya, secara terbuka"], ['audience', "Greeley, dan pembaca akhbar yang memerhati"], ['context', "Ogos 1862, perang berjalan buruk; balasan dalam bentuk cetakan"]])}
      <p>Komponen-komponen itu bergantung antara satu sama lain. Oleh sebab Greeley menulis <i>melalui</i> sebuah akhbar, khalayak sebenar Lincoln juga ialah orang ramai, dan khalayak awam membentuk apa yang boleh dikatakan oleh seorang presiden. Itulah maksud “strategic writing choices based on that situation”.</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt (Speeches & Letters of Abraham Lincoln, 1832-1865)
    cam: { target: [ST.stage, 2.2, 0], az: 10, el: 18, dist: 44 }, lit: 'audience', look: {}, scene: 'stage',
    fig: "Enam komponen, satu situasi",
  },
  {
    kicker: "1.A · exigence", title: "Exigence", sub: "apa yang mendorong sesebuah teks",
    body: `
      <p class="lede"><b>Exigence</b> (desakan keadaan) ialah bahagian situasi retorik yang mengilhamkan, merangsang, mencetuskan atau mendorong penulis mencipta teks.</p>
      <p>Ia biasanya khusus: satu peristiwa, krisis, keputusan, teks lain, jemputan untuk berucap. Dalam rajah, satu peristiwa memancarkan gelang. Ia sampai kepada semua orang, tetapi hanya penulis yang menjawab, dan sebuah teks timbul dari meja.</p>
      <p>Pada 2 April 1917, Woodrow Wilson memulakan ucapannya kepada sidang khas Kongres dengan menamakan exigence-nya:</p>
      ${q("I have called the Congress into extraordinary session because there are serious, very serious, choices of policy to be made, and made immediately, which it was neither right nor constitutionally permissible that I should assume the responsibility of making. On the 3rd of February last, I officially laid before you the extraordinary announcement of the Imperial German government that on and after the 1st day of February it was its purpose to put aside all restraints of law or of humanity and use its submarines to sink every vessel that sought to approach either the ports of Great Britain and Ireland or the western coasts of Europe …", "Woodrow Wilson, address to Congress, April 2, 1917")}
      <p>Exigence itu ialah peperangan kapal selam tanpa sekatan oleh Jerman, dan keputusan yang dipaksakannya. Ia tidak sama dengan subjek (perang dengan Jerman) atau tujuan (meminta Kongres mengisytiharkan perang).</p>
      <ul>
        <li><b>Exigence</b> menjawab <i>mengapa sekarang?</i> Ia datang sebelum teks.</li>
        <li><b>Tujuan</b> menjawab <i>untuk apa?</i> Ia ialah apa yang teks harap capai.</li>
        <li><b>Konteks</b> menjawab <i>bila, di mana, pada majlis apa?</i> Ia mengelilingi teks.</li>
      </ul>
      <p>Soalan exigence dalam peperiksaan selalunya mempunyai pilihan pengganggu yang benar tentang zaman itu tetapi bukan apa yang mendorong teks <i>ini</i>. Cari sebab yang ditindakbalas oleh penulis, yang sering dinamakan dalam nota pengepala atau baris pertama.</p>`,
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.spark - 1.5, 1.4, 0], az: -10, el: 26, dist: 42 }, lit: 'event', look: {}, scene: 'spark',
    fig: "Satu peristiwa yang meminta jawapan",
  },
  {
    kicker: "1.A · tujuan dan mesej", title: "Tujuan dan mesej", sub: "apa yang penulis harap capai, dan apa yang dikatakan teks",
    body: `
      <p class="lede"><b>Tujuan</b> sesebuah teks ialah apa yang penulis harap capai dengannya. Penulis mungkin mempunyai lebih daripada satu tujuan dalam sesebuah teks. <b>Mesej</b> ialah idea utama yang disampaikan teks.</p>
      <p>Nyatakan tujuan sebagai kata kerja: untuk memaklumkan, menerangkan, memujuk, menyangkal, mempertahankan, menggembleng, menghibur, menggerakkan khalayak bertindak. Rajah mengarahkan satu mesej kepada tiga gelang; setiap satu yang dicapainya kekal bercahaya, kerana satu teks boleh melakukan beberapa perkara.</p>
      <p>Balasan Lincoln kepada Greeley memberikan mesejnya dalam satu ayat:</p>
      ${q("My paramount object in this struggle is to save the Union, and not either to save or to destroy slavery. If I could save the Union without freeing any slave, I would do it; if I could save it by freeing all the slaves, I would do it; and if I could save it by freeing some and leaving others alone, I would also do that.", "Abraham Lincoln, letter to Horace Greeley, August 22, 1862")}
      <p>Dan ia ditutup dengan menamakan dua tujuan, satu rasmi dan satu peribadi:</p>
      ${q("I have here stated my purpose according to my views of official duty, and I intend no modification of my oft-expressed personal wish that all men everywhere could be free.", "surat yang sama")}
      <p>Baca konteksnya dan lapisan-lapisan itu kelihatan. Lincoln telah membacakan draf proklamasi pembebasan kepada kabinetnya pada Julai itu; beliau mengeluarkan proklamasi awal sebulan selepas surat ini, pada September. Satu tujuan ialah menjawab Greeley. Satu lagi, menurut ramai ahli sejarah, ialah menyediakan orang ramai: jika membebaskan hamba akan menyelamatkan Union, beliau baru sahaja mengatakan bahawa beliau akan melakukannya.</p>
      <p>Pernyataan tujuan yang kukuh dalam peperiksaan menamakan tindakan, khalayak dan kesan: “to reassure anxious depositors that reopened banks are safe,” bukan “to talk about banks.”</p>`,
    // Lincoln text: https://www.gutenberg.org/cache/epub/14721/pg14721.txt
    cam: { target: [ST.aim, 1.6, 0], az: -12, el: 16, dist: 42 }, lit: 'aims', look: {}, scene: 'aim',
    fig: "Satu mesej, lebih daripada satu matlamat",
  },
  {
    kicker: "1.A · khalayak", title: "Penonton", sub: "kepercayaan, nilai, keperluan dan latar belakang yang dikongsi dan yang peribadi",
    body: `
      <p class="lede"><b>Khalayak</b> sesebuah teks mempunyai kepercayaan, nilai, keperluan dan latar belakang yang dikongsi dan juga yang peribadi.</p>
      <p>Rajah memberikan setiap bidak lencana bagi apa yang dihargainya. Sesetengah lencana dikongsi di seluruh bilik (biru); yang lain milik seorang atau satu kumpulan (kelabu). Penulis boleh bergantung pada yang dikongsi dan perlu menguruskan selebihnya.</p>
      <p>Ucapan perasmian John F. Kennedy (20 Januari 1961) mempunyai khalayak yang sangat besar, dan beliau membahagikannya dengan lantang, kumpulan demi kumpulan:</p>
      ${q("To those old allies whose cultural and spiritual origins we share, we pledge the loyalty of faithful friends. … To those new states whom we welcome to the ranks of the free, we pledge our word that one form of colonial control shall not have passed away merely to be replaced by a far more iron tyranny. … Finally, to those nations who would make themselves our adversary, we offer not a pledge but a request: that both sides begin anew the quest for peace …", "John F. Kennedy, inaugural address, January 20, 1961")}
      <p>Setiap kumpulan mendapat apa yang diperlukannya: sekutu, kesetiaan; negara yang baru merdeka, janji terhadap “tyranny” baharu; musuh, permintaan dan bukan ikrar. Di bawahnya berjalan apa yang dianggap dikongsi oleh mereka semua: keinginan untuk bertahan hidup dalam zaman nuklear.</p>
      <ul>
        <li><b>Khalayak yang dituju</b> ialah orang yang disapa atau difikirkan oleh penulis; sesebuah teks mungkin mempunyai khalayak utama dan yang lain yang turut mendengar.</li>
        <li>Khalayak dalam nota pengepala (“delivered to the graduating class of a women’s college”) ialah bukti. Begitu juga kata ganti nama: <i>we</i>, <i>you</i>, “my fellow citizens.”</li>
        <li>Tanya apa yang sudah dipercayai oleh khalayak ini, apa yang dihargainya, apa yang diperlukannya, dan apa latar belakang yang dibawanya kepada subjek itu.</li>
      </ul>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    cam: { target: [ST.crowd, 0.8, 0.6], az: -6, el: 22, dist: 35 }, lit: 'values', look: { appeal: 0 }, scene: 'crowd',
    fig: "Satu khalayak, dengan nilainya",
  },
  {
    kicker: "1.A · konteks", title: "Konteks", sub: "masa, tempat dan majlis",
    body: `
      <p class="lede">Penulis mencipta teks dalam <b>konteks</b> tertentu yang merangkumi masa, tempat dan majlis.</p>
      ${tbl(['', 'time', 'place', 'occasion'], CX.map(c => [c.who, c.time, c.place, c.occasion]))}
      <p>Rajah membawa satu mesej merentasi ketiga-tiga konteks itu, dan ia berubah bentuk dalam setiap satu. Presiden yang sama, selang lapan hari, kedengaran berbeza. Di Capitol, dilantik ketika Kemelesetan paling teruk, Franklin Roosevelt berucap kepada majlis itu:</p>
      ${q("This is a day of national consecration. And I am certain that on this day my fellow Americans expect that on my induction into the Presidency I will address them with a candor and a decision which the present situation of our people impels.", "Franklin D. Roosevelt, first inaugural address, March 4, 1933")}
      <p>Di radio, selepas menutup setiap bank di negara itu, beliau berucap kepada keluarga di rumah:</p>
      ${q("First of all let me state the simple fact that when you deposit money in a bank the bank does not put the money into a safe deposit vault.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Majlis menetapkan jangkaan. Upacara perasmian memerlukan bahasa yang khidmat dan kebangsaan (“consecration”); ceramah radio kepada penyimpan wang yang bimbang memerlukan penjelasan yang mudah (“the simple fact”). Setiap jenis teks juga mempunyai <b>konvensi</b>: surat mempunyai ucapan salam, ucapan boleh menyapa pendengarnya terus, rencana pengarang memihak. Konteks termasuk apa yang berlaku ketika itu: serbuan bank, perang, perdebatan yang disertai teks itu.</p>`,
    // inaugural: https://millercenter.org/the-presidency/presidential-speeches/march-4-1933-first-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.context, 0.4, 0], az: -4, el: 24, dist: 41 }, lit: 'now', look: {}, scene: 'context',
    fig: "Jenis mesej yang sama, tiga konteks",
  },
  {
    kicker: "1.A · penulis", title: "Penulis", sub: "kedudukan, hubungan dan kredibiliti",
    body: `
      <p class="lede"><b>Penulis</b> ialah orang yang mencipta teks, dan kedudukan penulis (peranan, pengalaman, hubungan dengan khalayak) membentuk cara khalayak mendengarnya.</p>
      <p>Pilihan sintaksis dan diksi penulis mempengaruhi cara khalayak menanggapi mereka dan mungkin mempengaruhi setakat mana khalayak menerima hujah. Dalam rajah, penulis berdiri di atas blok kedudukan; kepercayaan khalayak ialah palang di sebelah kanan. Satu perkataan yang sarat bias jatuh dan menyenget blok teratas.</p>
      <p>Dwight Eisenhower membuka ucapan perpisahannya dengan kedudukannya:</p>
      ${q("Three days from now, after half a century in the service of our country, I shall lay down the responsibilities of office as, in traditional and solemn ceremony, the authority of the Presidency is vested in my successor.", "Dwight D. Eisenhower, farewell address, 17 January 1961")}
      <p>Kedudukan itulah inti ucapan itu. Jeneral yang memimpin pencerobohan Bersekutu ke atas Eropah kemudian memberi amaran terhadap “the acquisition of unwarranted influence, whether sought or unsought, by the military-industrial complex.” Daripada pengkritik tentera, itu dijangka; daripada beliau, itu berita. Beliau bersandar padanya lagi menjelang akhir: “As one who has witnessed the horror and the lingering sadness of war …”</p>
      <ul>
        <li><b>Kredibiliti</b> ialah setakat mana khalayak ini mempercayai penulis ini tentang subjek ini. Ia boleh datang daripada pengalaman, jawatan atau kepakaran, daripada nilai bersama, atau daripada kesaksamaan terhadap pihak lain.</li>
        <li>Pilihan perkataan mungkin mencerminkan <b>bias</b> penulis dan mungkin menjejaskan kredibiliti dengan khalayak tertentu: label yang mencemuh boleh menyenangkan pembaca yang bersetuju dan kehilangan mereka yang diperlukan penulis.</li>
        <li>Penulis dan suara teks boleh berbeza. Seorang penyindir boleh menulis sebagai pencakap yang dibencinya (lihat halaman tentang soalan membaca).</li>
      </ul>`,
    // Eisenhower: https://millercenter.org/the-presidency/presidential-speeches/january-17-1961-farewell-address
    cam: { target: [ST.writer + 1.2, 1.6, 0], az: -10, el: 14, dist: 35 }, lit: 'standing', look: {}, scene: 'writer',
    fig: "Kedudukan, dan apa yang dilakukan perkataan terhadapnya",
  },
  {
    kicker: "1.B · kepercayaan, nilai, keperluan", title: "Menulis kepada nilai khalayak", sub: "bagaimana hujah menunjukkan ia memahami khalayaknya",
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
    fig: "Satu daya tarik bertemu nilainya",
  },
  {
    kicker: "1.B · perbandingan dan pilihan perkataan", title: "Perbandingan, diksi dan bias", sub: "berhubung dengan khalayak, atau kehilangan mereka",
    body: `
      <p class="lede">Penulis boleh membuat <b>perbandingan</b> (simile, metafora, analogi, anekdot) dalam usaha berhubung dengan khalayak. Perbandingan yang berkesan mesti dikongsi dan difahami khalayak untuk memajukan tujuan penulis.</p>
      <p>Rajah meletakkan perbandingan seperti papan dari penulis ke khalayak. Tanpa apa-apa di pihak khalayak untuk bersandar, ia jatuh; pada pengalaman bersama (tiang biru) ia bertahan, dan mesej menyeberang.</p>
      <p>Ceramah fireside Roosevelt menamatkan kepanikan bank dengan imej yang dimiliki setiap pendengar:</p>
      ${q("I can assure you that it is safer to keep your money in a reopened bank than under the mattress.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>Semua orang tahu tilam itu. Perbandingan dengan pasaran bon akan benar tetapi tidak berguna bagi kebanyakan mereka. Pada 1895 Booker T. Washington membina ucapannya di Atlanta Exposition atas anekdot yang dapat dibayangkan oleh pendengarnya:</p>
      ${q("A ship lost at sea for many days suddenly sighted a friendly vessel. From the mast of the unfortunate vessel was seen a signal, “Water, water; we die of thirst!” The answer from the friendly vessel at once came back, “Cast down your bucket where you are.”", "Booker T. Washington, address at the Atlanta Exposition, September 18, 1895")}
      <p>Pilihan perkataan berfungsi dengan cara yang sama. Pilihan diksi dan sintaksis penulis mempengaruhi cara khalayak menanggapi mereka, dan pilihan perkataan mungkin mencerminkan bias dan menjejaskan kredibiliti dengan khalayak tertentu. Roosevelt memanggil pengeluaran panik sebagai “hoarding” dan berkata ia “has become an exceedingly unfashionable pastime”: frasa ringan yang sedikit mengejek, yang memalukan tingkah laku itu tanpa menghina pendengar.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Washington: https://www.gutenberg.org/cache/epub/2376/pg2376.txt (Up From Slavery, chapter XIV)
    cam: { target: [ST.bridge, 1.8, 0], az: -10, el: 14, dist: 40 }, lit: 'plank', look: {}, scene: 'bridge',
    fig: "Perbandingan memerlukan tiang",
  },
  {
    kicker: "1.B · satu mesej, dua khalayak", title: "Satu mesej, dua khalayak", sub: "bukti, organisasi dan bahasa yang dipilih untuk pembaca",
    body: `
      <p class="lede">Because audiences are unique and dynamic, writers must consider the perspectives, contexts and needs of the intended audience when making choices of evidence, organization and language.</p>
      <p>Roosevelt named his two audiences in his first sentence, and chose the larger one:</p>
      ${q("I want to talk for a few minutes with the people of the United States about banking—with the comparatively few who understand the mechanics of banking but more particularly with the overwhelming majority who use banks for the making of deposits and the drawing of checks.", "Franklin D. Roosevelt, fireside chat, March 12, 1933")}
      <p>The figure splits one claim (red) into two versions and sends each to its room. Here is one claim written for Atlas twice:</p>
      ${ex("Our district should start high school at 8:30 instead of 7:25. Pushing the first bell back an hour would cost about $40,000 a year in bus contracts; the attendance and grade gains in districts that made the change suggest the cost would be repaid.", "untuk lembaga sekolah (ditulis untuk Atlas)")}
      ${ex("What if first period started after the sun came up? An 8:30 start means an extra hour of sleep on school nights, and that hour would show up in how you feel, and in your grades, by spring.", "untuk pelajar (ditulis untuk Atlas)")}
      ${tbl(['', "lembaga sekolah", 'students'], [['evidence', "kos, hasil di daerah lain", "tidur dan pagi mereka sendiri"], ['organization', "dakwaan dahulu, kemudian kos dan faedah", "soalan dahulu, kemudian perubahan"], ['language', "formal, orang ketiga", "langsung, orang kedua"]])}
      <p>The claim never changes; everything around it does. Showing that you see why (what each audience needs to be persuaded) is the core of the skill, as a reader and as a writer.</p>`,
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    cam: { target: [ST.two, 1.2, 0], az: -4, el: 16, dist: 41 }, lit: 'versions', look: {}, scene: 'two',
    fig: "Satu dakwaan, dua versi",
  },
  {
    kicker: "1.A · soalan membaca", title: "Soalan membaca tentang situasi", sub: "bagaimana peperiksaan bertanya tentang penulis, khalayak, exigence dan tujuan",
    body: `
      <p class="lede">Setiap set bacaan dibuka dengan nota pengepala: “The following passage is excerpted from …”. Ia menamakan penulis, tarikh, selalunya khalayak dan majlis. Bacalah ia sebagai sebahagian daripada petikan.</p>
      <p>Soalan situasi mengambil beberapa bentuk tetap:</p>
      <ul>
        <li>Which of the following best describes the writer’s <b>exigence</b>?</li>
        <li>The writer’s <b>primary purpose</b> in the passage is to …</li>
        <li>The <b>audience</b> of the passage is most likely …</li>
        <li>The writer refers to X most likely in order to … (satu pilihan yang diterangkan oleh khalayak)</li>
        <li>The writer’s attitude toward the audience is best described as …</li>
      </ul>
      <p>Jawapan yang betul sesuai dengan <i>keseluruhan</i> petikan. Yang salah gagal dengan cara yang biasa: terlalu sempit (benar tentang satu perenggan), terlalu luas (benar tentang mana-mana teks), benar tetapi bukan yang mendorong teks ini, khalayak yang salah, atau perkataan ekstrem yang tidak disokong petikan.</p>
      <p>Soalan tujuan paling sukar apabila suaranya bukan suara penulis. <i>A Modest Proposal</i> (1729) oleh Jonathan Swift dibuka dengan suara seorang pembaharu yang tenang:</p>
      ${q("It is a melancholy object to those, who walk through this great town, or travel in the country, when they see the streets, the roads, and cabbin-doors crowded with beggars of the female sex, followed by three, four, or six children, all in rags, and importuning every passenger for an alms.", "Jonathan Swift, A Modest Proposal, 1729")}
      <p>Tujuan si pencakap ialah mencadangkan agar orang miskin menjual bayi mereka sebagai makanan. Tujuan Swift sebaliknya: mengejutkan pembacanya supaya melihat bagaimana orang berkuasa sudah pun melayan orang miskin Ireland. Apabila soalan meminta tujuan penulis, yang dimaksudkan ialah tujuan Swift.</p>`,
    // Swift: https://www.gutenberg.org/cache/epub/1080/pg1080.txt
    cam: { target: [ST.stage + 0.5, 2.4, 0], az: -18, el: 10, dist: 46 }, lit: 'purpose', look: {}, scene: 'stage',
    fig: "Enam soalan untuk ditanya tentang setiap petikan",
  },
  {
    kicker: "2.A · pengenalan", title: "Menulis pengenalan", sub: "mengorientasikan, melibatkan, menumpukan",
    body: `
      <p class="lede"><b>Pengenalan</b> sesebuah hujah memperkenalkan subjek dan/atau penulis hujah itu kepada khalayak. Pengenalan boleh mengemukakan tesis hujah.</p>
      <p>Pengenalan boleh mengorientasikan, melibatkan dan/atau menumpukan khalayak dengan mengemukakan petikan, pernyataan yang menarik, anekdot, soalan, statistik, data, maklumat berkonteks atau senario. Dalam rajah, pembaca melangkah ke atas pengenalan, melepasi tiga anak tangga (mengorientasikan, melibatkan, menumpukan) dan tesis, sebelum isi bermula.</p>
      <p>Henry David Thoreau membuka “Civil Disobedience” (1849) dengan satu petikan, kemudian membawanya lebih jauh daripada maksud pemiliknya:</p>
      ${q("I heartily accept the motto,—“That government is best which governs least;” and I should like to see it acted up to more rapidly and systematically. Carried out, it finally amounts to this, which also I believe—“That government is best which governs not at all;” …", "Henry David Thoreau, Civil Disobedience, 1849")}
      <p>Semboyan yang biasa itu mengorientasikan pembaca yang mengenalinya; pusingan itu (“not at all”) melibatkan mereka; selebihnya pembukaannya menumpukan pada kes yang dibincangkan, iaitu Perang Mexico.</p>
      <p>Dalam peperiksaan, pengenalan esei adalah pendek: dua hingga empat ayat yang meletakkan subjek dalam situasinya dan berakhir dengan tesis yang boleh dipertahankan. Dalam analisis retorik, ia meletakkan teks dalam situasinya:</p>
      ${ex("Days after ordering every bank in the country closed, Franklin Roosevelt went on the radio to explain why it was safe to put money back. Speaking to “the overwhelming majority who use banks” rather than to bankers, he trades financial terms for plain facts and household images, so that by the end the panic itself, not the banks, seems the thing to fear.", "pengenalan pelajar (ditulis untuk Atlas)")}
      <p>Elakkan pembukaan yang boleh memulakan mana-mana esei (“Throughout history, people have …”). Tanya apa yang khalayak ini perlukan dahulu: latar belakang, sebab untuk mengambil berat, atau dakwaan itu sendiri, dan sama ada tesis lebih berkesan di hadapan atau ditahan sehingga akhir.</p>`,
    // Thoreau: https://www.gutenberg.org/cache/epub/71/pg71.txt
    cam: { target: [ST.frame - 3, 1.0, 0], az: -16, el: 18, dist: 32 }, lit: 'intro', look: {}, scene: 'frame',
    fig: "Dipandu masuk: mengorientasikan, melibatkan, menumpukan",
  },
  {
    kicker: "2.A · kesimpulan", title: "Menulis kesimpulan", sub: "penutup yang padu",
    body: `
      <p class="lede"><b>Kesimpulan</b> sesebuah hujah membawa hujah itu ke penghujung yang padu. Kesimpulan boleh mengemukakan tesis hujah.</p>
      <p>Ia boleh melibatkan dan/atau menumpukan khalayak dengan menerangkan kepentingan hujah dalam konteks yang lebih luas, membuat kaitan, menyeru khalayak bertindak, mencadangkan perubahan tingkah laku atau sikap, mengusulkan penyelesaian, meninggalkan khalayak dengan imej yang menarik, menerangkan implikasi, meringkaskan hujah atau mengaitkan dengan pengenalan. Dalam rajah, apabila pembaca tiba, satu lengkungan mengikat penghujung kembali ke permulaan dan satu anak panah menunjuk melampaui esei.</p>
      <p>Tiga pengakhiran, tiga pilihan daripada senarai itu:</p>
      ${q("And so, my fellow Americans: ask not what your country can do for you—ask what you can do for your country.", "John F. Kennedy, ucapan perasmian, 1961: seruan untuk bertindak")}
      ${q("It is your problem no less than it is mine. Together we cannot fail.", "Franklin D. Roosevelt, ceramah fireside, 1933: perubahan sikap, bersama")}
      ${q("To such a task we can dedicate our lives and our fortunes, everything that we are and everything that we have, with the pride of those who know that the day has come when America is privileged to spend her blood and her might for the principles that gave her birth and happiness and the peace which she has treasured. God helping her, she can do no other.", "Woodrow Wilson, mesej perang, 1917: kepentingan dalam konteks yang terluas")}
      <p>Dalam peperiksaan, kesimpulan yang hanya mengulang tesis tidak memperoleh apa-apa tambahan. Kesimpulan yang menerangkan implikasi atau had hujah dengan meletakkannya dalam konteks yang lebih luas ialah salah satu cara yang dinamakan oleh Baris C rubrik hujah untuk menunjukkan kecanggihan. Kesimpulan bagi esei waktu mula sekolah mungkin kembali ke perhentian bas 7:25 dalam gelap daripada pengenalannya, kini pada waktu matahari terbit.</p>`,
    // Kennedy: https://millercenter.org/the-presidency/presidential-speeches/january-20-1961-inaugural-address
    // fireside chat: https://millercenter.org/the-presidency/presidential-speeches/march-12-1933-fireside-chat-1-banking-crisis
    // Wilson: https://millercenter.org/the-presidency/presidential-speeches/april-2-1917-address-congress-requesting-declaration-war
    cam: { target: [ST.frame + 1, 1.6, 0], az: 12, el: 18, dist: 38 }, lit: 'outro', look: {}, scene: 'frame',
    fig: "Dipandu keluar, dan kembali ke permulaan",
  },
  {
    kicker: "2.B · menulis untuk khalayak", title: "Menunjukkan kefahaman tentang khalayak", sub: "kesamaan pandangan, bantahan dan daftar bahasa",
    body: `
      <p class="lede">Now turn it around: you are the writer, and your choices must show that you understand your audience’s beliefs, values or needs.</p>
      <p>Before you write, ask: who is the audience, what do they already know, what do they value, what will make them doubt me, and how do I want them to see me? The figure shows three answers at work.</p>
      <ul>
        <li><b>Common ground.</b> Start from a value you share with skeptics (the blue floor under both sides): “We all want students to be safe on the way to school.” A reader who agrees with your premise is halfway to your claim.</li>
        <li><b>Anticipate objections.</b> Name the strongest reason a reader might reject you, and answer it before they raise it (the blue blocks stopping the red arrows). A <b>concession</b> grants what is true in it; a <b>rebuttal</b> shows why it does not decide the question.</li>
        <li><b>Register and diction.</b> Choose a level of formality and words that build credibility with this reader. Avoid slang where it would undercut a serious point; don’t define terms the audience already uses, and do define ones it doesn’t.</li>
        <li><b>Evidence they trust.</b> Budget figures for a board, a teacher’s observation for parents, an experience students recognize for students.</li>
      </ul>
      ${ex("Some parents worry that a later start would push sports and jobs into the evening. That cost is real: practices would end about an hour later. But the districts that changed kept their athletic seasons by moving practices, not canceling them, and an athlete who sleeps eight hours plays better than one who sleeps six.", "bantahan yang dijangka, diakui dan dijawab (ditulis untuk Atlas)")}
      <p>On the argument and synthesis essays, this is also how you show complexity: an essay that sees what a thoughtful opponent would say and answers it reads as an argument made to real people.</p>`,
    cam: { target: [ST.objection, 1.2, 0], az: -12, el: 18, dist: 34 }, lit: 'answer', look: {}, scene: 'objection',
    fig: "Bantahan, dijawab sebelum ia timbul",
  },
  {
    kicker: "2.B · soalan penulisan", title: "Soalan penulisan tentang situasi", sub: "pilihan mana yang paling sesuai dengan tujuan dan khalayak ini",
    body: `
      <p class="lede">Soalan penulisan memberi anda draf dengan ayat bernombor dan meminta anda menyemaknya. Soalan situasi semuanya bertanya satu perkara: pilihan mana yang melakukan apa yang penulis mahu, untuk khalayak ini?</p>
      <p>Batang soalannya menyebut matlamat. Bentuk lazim:</p>
      <ul>
        <li>Which of the following sentences, if placed before sentence 1, would both capture the audience’s interest and provide the most effective introduction to the topic?</li>
        <li>The writer wants to appeal to an audience of [parents, city officials, scientists]. Which version of sentence 4 best achieves this purpose?</li>
        <li>Which choice most effectively concludes the paragraph by emphasizing the significance of the argument?</li>
        <li>The writer wants to address a likely objection from readers who … Which sentence best accomplishes this goal?</li>
      </ul>
      <p>Selesaikannya begini. Pertama, garis bawahi matlamat dalam batang soalan: khalayak dan tugasnya. Kedua, baca ayat di sekeliling ruang kosong itu. Ketiga, uji setiap pilihan terhadap <i>kedua-dua</i> bahagian matlamat: dalam rajah, empat ayat mencuba ruang kosong itu, dan hanya satu yang sesuai. Pengganggu (distractor) biasanya ayat yang baik tetapi melakukan tugas yang salah: menarik tetapi di luar topik, tepat tetapi hambar, meyakinkan khalayak yang salah, atau pengulangan apabila soalan meminta kepentingan.</p>
      ${ex("(1) Our city spends $2.1 million a year cleaning up litter. (2) A ten-cent deposit on bottles and cans would cut that cost. (3) Michigan, which pays a ten-cent deposit, has one of the highest container return rates in the country. (4) ______", "draf pelajar (ditulis untuk Atlas)")}
      <p>Jika penulis mahu menamatkan dengan merayu kepada ahli majlis bandar yang risau tentang bajet, ayat 4 yang terbaik kembali kepada wang bandar (“every container returned is one the city does not pay to pick up”), bukan kepada keindahan taman, walau benar sekalipun.</p>`,
    cam: { target: [ST.fit, 0.4, 0.6], az: -6, el: 26, dist: 30 }, lit: 'cands', look: {}, scene: 'fit',
    fig: "Empat pilihan, satu ruang kosong",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const comp = k => C.find(c => c.key === k);
const plate = k => ({ text: `${comp(k).name}: ${comp(k).text}.`, facts: () => [['ask', comp(k).q]] });
export const PLATES = {
  exigence: plate('exigence'), writer: plate('writer'), message: plate('message'), purpose: plate('purpose'), audience: plate('audience'), context: plate('context'),
  world: { text: "Dunia di sekeliling penulis, tempat peristiwa berlaku kepada semua orang.", facts: () => [["dalam rajah", "lantai tempat gelang-gelang itu merebak"]] },
  event: { text: "Exigence (desakan): apa yang mengilhamkan, merangsang, mencetus atau mendorong penulis mencipta teks.", facts: () => [['examples', "peristiwa, krisis, keputusan, teks lain, jemputan"], ['asks', "mengapa sekarang?"]] },
  writer2: { text: "Penulis, yang menjawab exigence dengan sebuah teks.", facts: () => [["dalam rajah", "helaian naik apabila gelang tiba"]] },
  text: { text: "Teks: apa yang penulis hasilkan sebagai tindak balas kepada exigence.", facts: s => [['now', M.frac(M.clk(s, 'spark') / M.RING_P) < M.WRITER_D / M.RING_R ? "belum didorong" : "sedang ditulis"]] },
  others: { text: "Orang yang hanya memerhati. Peristiwa yang sama sampai kepada mereka, tetapi mereka tidak menjawabnya: exigence milik sesuatu situasi, bukan sekadar sesuatu peristiwa.", facts: () => [['bystanders', '6']] },
  floor2: { text: "Situasi: seorang penulis, satu mesej, dan apa yang penulis mahu mesej itu lakukan.", facts: () => [['aims', `${M.AIMS.length}`]] },
  writer4: { text: "Penulis, yang menentukan untuk apa teks itu.", facts: () => [['purpose', "apa yang penulis harap capai"]] },
  aims: { text: "Tujuan: sesebuah teks boleh mempunyai lebih daripada satu. Setiap gelang yang dicapai mesej kekal menyala sepanjang baki gelung.", facts: s => { const a = M.AIMS[M.turn(s, 'aim', M.AIMS.length).k]; return [['now', a.name], ["iaitu", a.verb]]; } },
  message2: { text: "Mesej: idea utama yang disampaikan teks. Jalur merah ialah dakwaannya (claim).", facts: () => [["satu mesej", "beberapa tujuan"]] },
  floor3: { text: "Bilik tempat khalayak berkumpul.", facts: () => [['groups', `${M.GROUPS.length}`]] },
  audience2: { text: "Khalayak: kepercayaan, nilai, keperluan dan latar belakang, yang dikongsi mahupun yang individu.", facts: () => [['people', `${M.CROWD_N}`], ['groups', `${M.GROUPS.length}`]] },
  values: { text: "Setiap lencana ialah nilai yang dipegang seseorang. Biru: nilai yang menjadi daya tarik mesej ini. Kelabu: yang lain.", facts: () => [["memegang nilai biru", `${M.SHARE} of ${M.CROWD_N}`]] },
  appeal: { text: "Daya tarik (appeal): pilihan yang menyentuh kepercayaan, nilai atau keperluan yang dipegang khalayak. Mereka yang memegangnya berpaling ke arahnya.", facts: () => [["mod pujukan", "ethos, logos, pathos"]] },
  occasion: { text: "Tiga konteks: masing-masing satu masa, satu tempat dan satu majlis.", facts: () => CX.map(c => [c.who.split(' ').pop(), `${c.time}, ${c.occasion}`]) },
  now: { text: "Konteks semasa, dalam warna merah: situasi mesej itu sekarang.", facts: s => { const c = CX[M.ctxAt(s).k]; return [['time', c.time], ['place', c.place], ['occasion', c.occasion], ['form', c.form]]; } },
  listeners: { text: "Khalayak yang dibawa setiap konteks: orang ramai di Capitol, keluarga di tepi radio, pembaca akhbar.", facts: () => [["setiap konteks", "3 dalam rajah"]] },
  message3: { text: "Mesej, dibentuk semula oleh setiap konteks: rasmi, ringkas, singkat.", facts: s => [['now', CX[M.ctxAt(s).k].form]] },
  floor4: { text: "Seorang penulis dan seorang khalayak.", facts: () => [['audience', "8 dalam rajah"]] },
  standing: { text: "Kedudukan penulis, dibina daripada pengalaman, peranan dan kepentingan yang dikongsi dengan khalayak.", facts: () => M.STANDING.map((n, i) => [`block ${i + 1}`, n]) },
  writer3: { text: "Penulis, dilihat melalui apa yang khalayak tahu tentangnya dan apa yang teks tunjukkan.", facts: s => [['now', M.writerStep(M.U(s, 'writer'))]] },
  bias: { text: "Perkataan sarat nilai (loaded word): pilihan kata yang mendedahkan prasangka boleh merosakkan kebolehpercayaan di mata pembaca yang paling penulis perlukan.", facts: () => [['example', "gelaran sinis untuk pihak lawan"]] },
  audience3: { text: "Khalayak, yang menentukan setakat mana untuk mempercayai penulis ini tentang subjek ini.", facts: () => [["mereka menimbang", "kedudukan, keadilan, pilihan kata"]] },
  cred: { text: "Kebolehpercayaan (credibility): setakat mana khalayak ini mempercayai penulis ini. Ia meningkat dengan kedudukan dan menurun dengan perkataan sarat nilai.", facts: s => { const p = M.writerU(M.U(s, 'writer')); return [['credibility', `${Math.round(100 * Math.max(0, (smoothIn(M.U(s, 'writer')) - 0.55 * p.tip) * (1 - p.out)))}%`]]; } },
  banks: { text: "Penulis dan khalayak, dengan jurang antara apa yang diketahui satu pihak dan pihak yang lain.", facts: () => [["jambatan", "satu perbandingan"]] },
  pier: { text: "Asas bersama: apa yang khalayak sudah tahu atau alami. Perbandingan mesti bersandar padanya.", facts: () => [['example', "sebuah tilam, sebuah kapal di laut"]] },
  plank: { text: "Perbandingan: simile, metafora, analogi atau anekdot, dibentangkan dari idea penulis ke pengalaman khalayak.", facts: s => [['now', M.BRIDGES[M.bridgeAt(s).k].name], ['holds', M.BRIDGES[M.bridgeAt(s).k].holds ? 'yes' : 'no']] },
  message4: { text: "Mesej, menyeberang melalui perbandingan yang kukuh.", facts: () => [['crosses', "hanya di atas asas bersama"]] },
  floor5: { text: "Dua bilik, dua khalayak.", facts: () => M.AUDS.map(a => [a.name, a.wants]) },
  claim: { text: "Dakwaan (claim): pendirian yang sama dalam kedua-dua versi.", facts: () => [['changes', 'never']] },
  versions: { text: "Dua versi: bukti, susunan dan bahasa dipilih untuk setiap khalayak di sekeliling satu dakwaan.", facts: () => M.AUDS.map(a => [a.name, `${a.register}; ${a.wants}`]) },
  board: { text: "Lembaga sekolah: versi yang diterimanya bermula dengan dakwaan, kemudian kos dan keputusan.", facts: () => [['register', M.AUDS[0].register]] },
  students: { text: "Pelajar: versi yang diterima mereka bermula dengan soalan tentang pagi mereka sendiri.", facts: () => [['register', M.AUDS[1].register]] },
  intro: { text: "Pengenalan: mengarahkan, memikat dan memfokuskan khalayak, dengan petikan, pernyataan menarik, anekdot, soalan, statistik, konteks atau senario.", facts: () => [['steps', M.INTRO.join(', ')]] },
  thesis: { text: "Tesis (thesis). Di sini ia menutup pengenalan; sesebuah hujah boleh menyimpannya untuk kesimpulan.", facts: () => [['where', "pengenalan atau kesimpulan"]] },
  body: { text: "Isi: aliran penaakulan (line of reasoning), satu perenggan demi satu perenggan (Bab 3).", facts: () => [['paragraphs', `${M.BODY_N} dalam rajah`]] },
  outro: { text: "Kesimpulan: pengakhiran yang bersatu yang menerangkan kepentingan, membuat pertalian, menyeru bertindak, meninggalkan imej, atau mengaitkan semula dengan pengenalan.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "bermula semula"]] },
  reader: { text: "Pembaca, dipandu masuk oleh pengenalan dan keluar oleh kesimpulan.", facts: s => [['now', M.frameStep(M.U(s, 'frame')) || "bermula semula"]] },
  ground: { text: "Kesamaan pandangan: nilai yang dikongsi penulis dengan pembaca yang ragu-ragu, di bawah kedua-dua pihak hujah.", facts: () => [['example', "kita semua mahu pelajar selamat dalam perjalanan ke sekolah"]] },
  argument: { text: "Hujah penulis: dakwaannya, kedudukannya.", facts: () => [['claims', '3']] },
  skeptics: { text: "Pembaca yang ragu-ragu: bahagian khalayak yang paling perlu dimenangi oleh hujah itu.", facts: () => [['objections', `${M.OBJ.n}`]] },
  objectionA: { text: "Bantahan: sebab pembaca untuk meragui hujah itu.", facts: s => [['now', M.OBJECTIONS[M.objAt(s).k]]] },
  answer: { text: "Jawapan, diberikan sebelum bantahan timbul: konsesi terhadap apa yang benar di dalamnya, dan sangkalan.", facts: s => [['now', M.ANSWERS[M.objAt(s).k]]] },
  draft: { text: "Draf, ayat demi ayat, dengan satu tempat untuk diisi.", facts: () => [['sentences', "4, satu hilang"]] },
  gap: { text: "Ruang kosong: apa yang sesuai ditentukan oleh tujuan dan khalayak dalam batang soalan, bukan oleh ayat mana yang terbaik secara umum.", facts: () => [['test', "kedua-dua bahagian matlamat"]] },
  cands: { text: "Empat pilihan. Satu sesuai dengan tujuan dan khalayak; yang lain ialah ayat yang baik tetapi melakukan tugas yang salah.", facts: s => { const i = [0, 1, 3, 2][M.fitAt(s).k]; return [['trying', `(${M.CANDS[i]})`], ['fits', i === M.FIT_KEY ? 'yes' : 'no']]; } },
};
function smoothIn(u) { return M.smooth(0.04, 0.42, u); }
