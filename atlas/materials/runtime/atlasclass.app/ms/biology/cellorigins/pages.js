// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. The whole chapter is HL material.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const age = s => M.ageAt(s.c);

export const PAGES = [
  {
    kicker: "Bab 9 · IB Biologi HL", title: "Asal usul sel dan virus", sub: "bagaimana kehidupan mungkin bermula, dan zarah yang tidak betul-betul hidup",
    body: `
      <p class="lede">Setiap sel hari ini datang daripada sel lain. Maka sel pertama mesti timbul dengan cara lain: daripada kimia bukan hidup, di atas Bumi yang sangat berbeza, kira-kira empat bilion tahun lalu.</p>
      <p>Tiada siapa menyaksikannya, dan belum ada eksperimen yang menghasilkan sel hidup dari awal. Apa yang boleh dilakukan oleh ahli biologi ialah menguji setiap langkah: bolehkah molekul kehidupan terbentuk tanpa kehidupan? Bolehkah satu molekul menyalin dirinya? Bolehkah membran terbentuk sendiri dan memegang molekul sedemikian bersama? Rajah itu menunjukkan jenis perkara yang mereka bayangkan: sebuah <b>protosel</b>, gelembung membran yang menyimpan RNA (merah), yang membesar dan membahagi.</p>
      <p>Separuh kedua bab ini tentang <b>virus</b>: kecil, ringkas, bukan sel, tidak dapat berbuat apa-apa di luar perumah, namun antara benda yang paling banyak dan paling pantas berevolusi di Bumi.</p>`,
    cam: { target: [ST.open - 0.5, 0, 0], az: 8, el: 10, dist: 28 }, lit: 'protocell', look: {}, scene: 'open',
    fig: "Sebuah protosel membesar dan membahagi",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "Bumi awal", sub: "empat setengah bilion tahun sebagai satu hari",
    body: `
      <p class="lede">Bumi terbentuk ${M.EARTH} bilion tahun lalu. Mampatkannya ke dalam satu hari, dan bukti menunjukkan kehidupan muncul awal, jauh sebelum sarapan.</p>
      <table class="data">
        <tr><th>peristiwa</th><th>bilion tahun lalu</th><th>pada jam</th></tr>
        ${M.EVENTS.map(([n, t]) => `<tr><td>${n}</td><td>${t < 0.01 ? '0.0003' : t}</td><td>${M.hhmm(M.clockOf(t))}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`\text{time on the clock} = \frac{${M.EARTH} - t}{${M.EARTH}} \times 24\ \text{h}`)}</div>
      <p>Spesies kita sendiri hanya mengisi ${f(M.LAST_SECONDS, 0)} saat terakhir sebelum tengah malam.</p>
      <p>Bumi yang muda adalah keras mengikut piawaian hari ini: letusan gunung berapi dan hentaman meteorit yang kerap, kilat, dan atmosfera karbon dioksida, nitrogen dan wap air, mungkin dengan sedikit metana, ammonia dan hidrogen, tetapi dengan <b>hampir tiada oksigen bebas</b>. Tanpa oksigen tiada lapisan ozon, maka cahaya ultraungu yang kuat sampai ke permukaan. Sumber tenaga itu boleh memacu tindak balas kimia yang tidak berlaku hari ini, dan tanpa oksigen untuk menguraikannya, molekul organik yang terhasil dapat terkumpul.</p>
      <p>Sel pertama memerlukan empat perkara untuk bergabung: molekul yang <b>memangkinkan</b> tindak balas, molekul yang <b>menyalin dirinya sendiri</b>, struktur yang <b>berhimpun sendiri</b>, dan satu <b>petak</b> untuk menyatukan semuanya. Halaman seterusnya membincangkannya satu demi satu.</p>`,
    cam: { target: [ST.earth, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'life', look: {}, scene: 'earth',
    fig: "Sejarah Bumi sebagai jam 24 jam",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "Eksperimen Miller–Urey", sub: "molekul kehidupan tanpa kehidupan",
    body: `
      <p class="lede">Pada tahun 1952 Stanley Miller dan Harold Urey bertanya sama ada blok binaan kehidupan boleh terbentuk daripada gas ringkas dengan satu sumber tenaga. Ia boleh.</p>
      <ul>
        <li>Air dididihkan dalam satu kelalang, "lautan".</li>
        <li>Wap bercampur dengan ${M.MU.gases.join(', ')}, satu andaian tentang atmosfera awal, tanpa oksigen.</li>
        <li>Elektrod memercikkan api secara berterusan melalui gas itu, mewakili kilat.</li>
        <li>Satu pemeluwap menyejukkan campuran itu, dan cecair yang terkumpul mengalir kembali ke kelalang, maka sistem itu berkitar selama seminggu.</li>
      </ul>
      <p>Air bertukar menjadi perang, dan di dalamnya terdapat <b>asid amino</b>, termasuk glisina dan alanina, serta sebatian organik yang lain. Analisis semula pada tahun 2008 terhadap sampel yang disimpan oleh Miller menemui sekurang-kurangnya ${M.MU_AMINO} asid amino yang berbeza.</p>
      <p><b>Apa yang ditunjukkannya</b>: molekul organik ringkas boleh terbentuk daripada molekul tak organik dengan satu sumber tenaga. <b>Apa yang tidak</b>: ahli geologi kini berpendapat atmosfera awal kebanyakannya karbon dioksida dan nitrogen, yang memberikan hasil lebih rendah; dan ia tidak menerangkan bagaimana molekul kecil ini bercantum menjadi polimer, atau bagaimana apa-apa mula menyalin dirinya. Molekul organik juga sampai ke Bumi dalam meteorit, dan mungkin terbentuk di lubang hidroterma di dasar laut.</p>`,
    cam: { target: [ST.mu - 0.2, 0, 0], az: 0, el: 6, dist: 30 }, lit: 'trap', look: {}, scene: 'mu',
    fig: "Radas Miller–Urey",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "Dunia RNA", sub: "satu molekul yang menjadi gen dan enzim",
    body: `
      <p class="lede">Dalam sel hari ini, DNA menyimpan maklumat dan protein memangkinkan, dan setiap satu diperlukan untuk menghasilkan yang lain. Yang mana dahulu? Mungkin kedua-duanya tidak: <b>RNA</b> boleh melakukan kedua-dua tugas.</p>
      <ul>
        <li>RNA menyimpan maklumat dalam jujukan bes, dan jujukan itu boleh disalin melalui pemasangan bes pelengkap, A dengan U dan G dengan C, seperti dalam rajah.</li>
        <li>Sesetengah RNA ialah mangkin: <b>ribozim</b>. Teras setiap ribosom, tempat ikatan peptida dibentuk, ialah RNA, bukan protein.</li>
      </ul>
      <p>Hipotesis <b>dunia RNA</b> ialah kehidupan awal menggunakan RNA untuk kedua-duanya: molekul RNA yang memangkinkan penyalinan dirinya sendiri. Pemilihan semula jadi kemudian boleh bertindak ke atasnya, kerana RNA yang paling baik menyalin akan menjadi paling lazim. DNA, yang lebih stabil, dan protein, mangkin yang lebih baik, akan mengambil alih kemudian.</p>
      <p><b>Masalah ketepatan.</b> Tanpa pembacaan pruf, penyalinan membuat kesilapan. Jika satu replikator awal membuat satu ralat dalam setiap ${1 / M.FID.err} bes, kebarangkalian menyalin RNA ${M.FID.length} bes dengan sempurna ialah:</p>
      <div class="eq">${tex(String.raw`(1 - ${M.FID.err})^{${M.FID.length}} = ${f(M.P_PERFECT, 3)}`)}</div>
      <p>hanya kira-kira ${Math.round(M.P_PERFECT * 100)}%. Ralat mengehadkan panjang molekul yang menyalin diri, dan dengan itu berapa banyak maklumat yang dapat dibawanya.</p>`,
    cam: { target: [ST.rna, 0.3, 0], az: 0, el: 6, dist: 27 }, lit: 'newstrand', look: {}, scene: 'rna',
    fig: "Templat RNA sedang disalin",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "Protosel", sub: "membran yang berhimpun sendiri",
    body: `
      <p class="lede">Sel memerlukan sempadan. Asid lemak membentuknya dengan sendiri.</p>
      <p>Asid lemak bersifat <b>amfipatik</b>: kepala hidrofilik dan ekor hidrofobik. Dalam air, ekor berkumpul menjauhi air. Kumpulan kecil membentuk <b>misel</b>, bebola dengan kepala di luar; pada kepekatan yang lebih tinggi ia membentuk <b>vesikel</b>, sfera berongga dengan dinding <b>dwilapisan</b>, ekor saling menghadap. Tiada apa-apa yang perlu membinanya: ia berhimpun kerana susunan itu mempunyai tenaga paling rendah.</p>
      <p>Eksperimen dengan vesikel asid lemak menunjukkan bahawa ia boleh:</p>
      <ul>
        <li>membenarkan molekul kecil seperti nukleotida masuk, sambil menahan polimer RNA di dalam;</li>
        <li>membesar dengan mengambil lebih banyak asid lemak, dan membahagi apabila diregang atau digoncang;</li>
        <li>terbentuk dengan lebih pantas pada zarah tanah liat, yang juga membantu nukleotida RNA bercantum menjadi rantai.</li>
      </ul>
      <p>Satu petak mengekalkan RNA bersama apa yang dihasilkannya, maka replikator yang lebih baik memberi manfaat kepada salinannya sendiri: pemilihan boleh bertindak ke atas seluruh paket itu. Itulah <b>protosel</b>.</p>
      <p><b>Membran untuk pembahagian.</b> Apabila sebuah vesikel sfera terbelah menjadi dua sel anak dengan jumlah isi padu yang sama, setiap satu mempunyai separuh isi padu, maka setiap jejari berkurang dengan faktor 2<sup>1/3</sup>. Jumlah luas membran yang diperlukan bertambah:</p>
      <div class="eq">${tex(String.raw`\frac{2 \times 4\pi r_d^2}{4\pi r^2} = 2 \times 2^{-2/3} = 2^{1/3} = ${f(M.AREA_GAIN, 2)}`)}</div>
      <p>maka ia mesti menambah kira-kira ${Math.round((M.AREA_GAIN - 1) * 100)}% lebih banyak membran sebelum ia boleh membahagi.</p>`,
    cam: { target: [ST.proto - 0.6, 0, 0], az: 0, el: 4, dist: 29 }, lit: 'bilayer', look: {}, scene: 'proto',
    fig: "Misel dan vesikel, dalam keratan rentas",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "LUCA", sub: "nenek moyang sepunya universal yang terakhir",
    body: `
      <p class="lede">Semua hidupan hari ini berkongsi ciri yang terlalu terperinci untuk timbul secara berasingan, maka semuanya diturunkan daripada satu populasi sel: <b>LUCA</b>, nenek moyang sepunya universal yang terakhir.</p>
      <p>Dikongsi oleh setiap sel hidup:</p>
      <ul>
        <li>DNA sebagai bahan genetik, dengan gen disalin melalui pemasangan bes pelengkap;</li>
        <li>kod genetik yang sama (dengan sangat sedikit varian kecil);</li>
        <li>ribosom yang menterjemah mRNA kepada protein daripada 20 asid amino yang sama;</li>
        <li>ATP sebagai mata wang tenaga, dihasilkan oleh ATP sintase;</li>
        <li>membran lipid di sekeliling sel.</li>
      </ul>
      <p>LUCA bukan kehidupan yang pertama. Terdapat bentuk yang lebih awal, dan mungkin garis keturunan lain yang hidup pada masa yang sama, tetapi hanya keturunan LUCA yang terselamat. Dengan membandingkan gen yang ditemui dalam bakteria dan archaea, satu kajian pada tahun 2016 menjejak ${M.LUCA.families} keluarga protein kepada LUCA. Ia mencadangkan bahawa LUCA hidup tanpa oksigen, menggunakan gas hidrogen dan karbon dioksida, dan tahan haba: sangat serupa dengan mikrob yang ditemui hari ini di <b>lubang hidroterma</b> di dasar laut dalam. Anggaran masa ia hidup berjulat daripada kira-kira ${M.LUCA.age[0]} hingga ${M.LUCA.age[1]} bilion tahun lalu.</p>
      <p>Daripada LUCA, pokok itu bercabang menjadi <b>bakteria</b> dan <b>archaea</b>; <b>eukariot</b> timbul kemudian, daripada penggabungan sel archaea dengan bakteria yang menjadi mitokondrion.</p>`,
    cam: { target: [ST.luca + 0.2, 0.2, 0], az: 0, el: 4, dist: 29 }, lit: 'luca', look: {}, scene: 'luca',
    fig: "Pokok kehidupan daripada LUCA",
  },
  {
    kicker: "A2.1 · IB Biologi HL", title: "Bukti kehidupan awal", sub: "stromatolit dan kesan kimia",
    body: `
      <p class="lede">Kehidupan paling awal tidak meninggalkan tulang atau cangkerang. Buktinya ada dalam batuan: dalam struktur yang dibina oleh mikrob, dan dalam kimia karbon yang ditinggalkannya.</p>
      <p><b>Stromatolit</b> ialah busut berlapis yang dibuat oleh lapisan mikrob, kebanyakannya sianobakteria. Lapisan yang melekit memerangkap enapan; mikrob tumbuh ke atas melaluinya untuk mencapai cahaya, dan lapisan di bawahnya menjadi batu, maka busut itu membesar lapisan demi lapisan, seperti dalam rajah. Stromatolit fosil tertua yang diterima secara meluas, di Australia Barat, berusia kira-kira ${M.EVENTS[3][1]} bilion tahun. Yang hidup masih tumbuh hari ini, di beberapa teluk yang sangat masin.</p>
      <p>Stromatolit moden tumbuh kira-kira ${M.STROM.mm} mm setahun, maka busut setinggi satu meter mewakili:</p>
      <div class="eq">${tex(String.raw`\frac{1000\ \text{mm}}{${M.STROM.mm}\ \text{mm/year}} = ${big(M.YEARS_PER_M).replace(/,/g, '{,}')}\ \text{years}`)}</div>
      <p><b>Kesan kimia.</b> Enzim yang mengikat karbon mengambil isotop yang lebih ringan, karbon-12, sedikit lebih pantas daripada karbon-13, maka karbon yang telah melalui benda hidup diperkaya dengan karbon-12. Grafit dengan cap ini ditemui dalam batuan berusia kira-kira ${M.EVENTS[2][1]} bilion tahun. Sesetengah penyelidik mendakwa fosil kecil berbentuk tiub daripada batuan lubang hidroterma yang mungkin lebih tua lagi, tetapi penemuan ini dipertikaikan.</p>
      <p>Bukti yang sedemikian lama sentiasa boleh dipertikaikan: batuan dipanaskan, dihimpit dan diubah, dan proses bukan hidup boleh meniru sebahagian tanda ini.</p>`,
    cam: { target: [ST.strom, -0.3, 0], az: 0, el: 10, dist: 28 }, lit: 'mat', look: {}, scene: 'strom',
    fig: "Sebuah stromatolit sedang tumbuh",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Struktur virus", sub: "gen dalam salut protein",
    body: `
      <p class="lede">Virus bukan sel. Di luar perumah ia ialah zarah lengai; di dalamnya ia mengambil alih jentera sel untuk menghasilkan salinan dirinya.</p>
      <p>Ciri yang dikongsi oleh semua virus:</p>
      <ul>
        <li><b>kecil</b>: kebanyakannya berukuran 20–300 nm, jauh lebih kecil daripada bakteria;</li>
        <li><b>bahan genetik</b>: DNA atau RNA, tidak pernah kedua-duanya, dengan sedikit gen;</li>
        <li>satu <b>kapsid</b>, salut yang dibuat daripada banyak salinan satu atau beberapa protein (kapsomer);</li>
        <li>tiada sitoplasma, tiada ribosom dan tiada metabolisme: sedikit atau tiada enzim sendiri;</li>
        <li>ia membiak hanya di dalam sel perumah: parasit intrasel <b>mutlak</b>.</li>
      </ul>
      <p>Sesetengah virus juga mempunyai <b>sampul</b>, lapisan membran yang diambil daripada sel perumah semasa ia keluar, bertatahkan glikoprotein virus yang mengikat sel perumah seterusnya. Rajah menunjukkan virus tanpa sampul (kiri) dan satu dengan sampul (kanan), dibelah untuk menunjukkan genom di dalam.</p>
      <table class="data">
        <tr><th>zarah</th><th>saiz (nm)</th><th>muat sepanjang sebuah E. coli (${big(M.ECOLI)} nm)</th></tr>
        ${M.SIZES.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${f(M.ECOLI / d, 1)}</td></tr>`).join('')}
      </table>`,
    cam: { target: [ST.vstruct, 0, 0], az: 0, el: 6, dist: 28 }, lit: 'capsid', look: {}, scene: 'vstruct',
    fig: "Dua virus, dipotong separuh",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Kepelbagaian virus", sub: "banyak bentuk, banyak genom",
    body: `
      <p class="lede">Selain ciri yang dikongsi, virus berbeza dalam hampir segala-galanya: bahan genetiknya, bentuk kapsid, sama ada ada sampul, dan apa yang dijangkitinya.</p>
      <table class="data">
        <tr><th>virus</th><th>genom</th><th>kapsid</th><th>sampul</th><th>perumah</th></tr>
        ${M.DIVERSITY.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}
      </table>
      <ul>
        <li><b>Genom</b>: DNA atau RNA, untai tunggal atau untai dua, dalam satu cebisan atau beberapa. Influenza membawa gennya pada 8 cebisan RNA yang berasingan.</li>
        <li><b>Kapsid</b>: heliks (rod atau gegelung protein di sekeliling asid nukleik), ikosahedron (20 muka segi tiga), atau kompleks, seperti fag berkepala-berekor.</li>
        <li><b>Perumah</b>: setiap jenis organisma mempunyai virus. Yang menjangkiti bakteria ialah <b>bakteriofaj</b>.</li>
        <li>Sesetengah membawa enzim: HIV membawa <b>transkriptase berbalik</b>, yang menghasilkan DNA daripada RNAnya.</li>
      </ul>
      <p>Kepelbagaian ini ialah satu sebab kebanyakan ahli biologi berpendapat virus tidak semuanya timbul sekali sahaja, daripada satu nenek moyang, tetapi beberapa kali.</p>`,
    cam: { target: [ST.vdiv, 0.2, 0], az: 0, el: 8, dist: 28 }, lit: 't4', look: {}, scene: 'vdiv',
    fig: "Satu virus heliks, satu virus ikosahedron dan satu virus kompleks",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Kitar litik", sub: "menjangkiti, menyalin, pecah",
    body: `
      <p class="lede">Dalam kitar <b>litik</b>, virus memasuki sel, menggunakannya untuk menghasilkan virus baharu dan membunuhnya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.LYTIC_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Bakteriofaj seperti lambda atau T4 mengikat reseptor pada dinding sel bakteria dan menyuntik DNAnya; salut protein kekal di luar. Gen fag mengambil alih: enzim, ribosom, ATP dan nukleotida perumah kini menghasilkan DNA fag dan protein fag. Fag baharu dipasang, dan satu enzim fag menguraikan dinding sel dari dalam. Sel itu pecah (lisis).</p>
      <p>Bagi T4 pada suhu badan, kitar itu mengambil masa kira-kira ${M.LYTIC.minutes} minit, dan setiap sel membebaskan kira-kira ${M.LYTIC.burst} fag baharu (rajah menunjukkan ${M.LYTIC.shown}). Setiap satu boleh menjangkiti sel lain, maka selepas tiga pusingan satu fag boleh menghasilkan:</p>
      <div class="eq">${tex(String.raw`${M.LYTIC.burst}^3 = ${big(M.LYTIC.burst ** 3).replace(/,/g, '{,}')}\ \text{phages}`)}</div>
      <p>dalam kira-kira ${3 * M.LYTIC.minutes} minit, itulah sebabnya satu fag boleh membersihkan kultur bakteria dalam satu petang.</p>`,
    cam: { target: [ST.lytic, -0.2, 0], az: 0, el: 6, dist: 27 }, lit: 'newphages', look: {}, scene: 'lytic',
    fig: "Kitar litik sebuah fag",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Kitar lisogenik", sub: "bersembunyi dalam kromosom perumah",
    body: `
      <p class="lede">Sesetengah fag, seperti lambda, mempunyai pilihan kedua: dan bukannya membunuh sel serta-merta, ia menjadi sebahagian daripadanya.</p>
      <table class="data">
        <tr><th>langkah</th><th></th></tr>
        ${M.LYSO_STEPS.map(([, s], k) => `<tr><td>${k + 1}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p>Selepas suntikan, DNA fag dipotong dan disambung ke dalam kromosom perumah pada tapak tertentu. Di situ ia ialah <b>profag</b>: kebanyakan gennya dimatikan oleh protein penekan yang dihasilkannya. Setiap kali bakteria menyalin kromosomnya dan membahagi, profag turut disalin, maka selepas n pembahagian terdapat 2<sup>n</sup> sel yang membawanya, tanpa satu pun fag baharu dihasilkan.</p>
      <p>Apabila sel rosak, contohnya oleh cahaya ultraungu, profag dipotong keluar semula dan memasuki kitar litik: fag meninggalkan perumah yang mungkin akan mati juga.</p>
      <p>Profag boleh mengubah perumahnya. Toksin yang menyebabkan <i>Vibrio cholerae</i> mengakibatkan taun dikodkan oleh gen pada profag: strain tanpanya tidak berbahaya.</p>`,
    cam: { target: [ST.lyso, 0, 0], az: 0, el: 6, dist: 26 }, lit: 'prophage', look: {}, scene: 'lyso',
    fig: "Kitar lisogenik sebuah fag",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Asal usul virus", sub: "tiga hipotesis",
    body: `
      <p class="lede">Virus tidak meninggalkan fosil, maka asal usulnya dibincangkan berdasarkan gen dan strukturnya. Terdapat tiga idea utama.</p>
      <ul>
        <li><b>Terlepas</b> (progresif): cebisan DNA atau RNA sel, seperti plasmid atau transposon, menjadi mampu bergerak antara sel dan memperoleh salut protein.</li>
        <li><b>Pengurangan</b> (regresif): virus diturunkan daripada sel kecil yang hidup sebagai parasit di dalam sel lain dan kehilangan gen yang tidak diperlukan lagi. <b>Virus gergasi</b> menyokong ini bagi sesetengah kumpulan: mimivirus berukuran kira-kira ${M.MIMI.nm} nm dengan gentiannya, lebih besar daripada sesetengah bakteria, dengan kira-kira ${big(M.MIMI.genes)} gen, termasuk beberapa gen untuk bahagian jentera penghasil protein.</li>
        <li><b>Virus dahulu</b>: virus diturunkan daripada molekul yang menyalin diri dalam dunia RNA, lebih tua daripada sel.</li>
      </ul>
      <p>Dua fakta membingkai perbahasan ini. Virus menggunakan kod genetik yang sama dengan perumahnya dan bergantung pada ribosom perumah, yang mencadangkan bahawa, seperti yang kita kenali, ia berevolusi bersama atau selepas sel. Dan virus begitu pelbagai, dengan hampir tiada gen dikongsi oleh semuanya, sehingga ia mungkin timbul lebih daripada sekali: kumpulan berbeza mungkin mempunyai asal usul yang berbeza.</p>
      <p>Apa yang dikongsi ialah <b>konvergen</b>: cara hidup yang sama, sebagai parasit mutlak yang kecil, dicapai dari titik permulaan yang berbeza.</p>`,
    cam: { target: [ST.vorig + 0.1, 0.1, 0], az: 0, el: 6, dist: 28 }, lit: 'escape', look: {}, scene: 'vorig',
    fig: "Terlepas, pengurangan dan virus dahulu",
  },
  {
    kicker: "A2.3 · IB Biologi HL", title: "Evolusi pantas dalam virus", sub: "influenza dan HIV",
    body: `
      <p class="lede">Virus berevolusi lebih pantas daripada apa-apa lagi yang kita kenali, atas tiga sebab: populasi yang sangat besar, generasi yang sangat pendek, dan kadar mutasi yang tinggi, kerana virus RNA menyalin gennya tanpa pembacaan pruf.</p>
      <p><b>HIV.</b> Transkriptase berbaliknya membuat kira-kira ${f(M.HIVR.rate * 1e5, 0)} ralat bagi setiap 100,000 nukleotida yang disalin. Dengan genom kira-kira ${big(M.HIVR.genome)} nukleotida:</p>
      <div class="eq">${tex(String.raw`${big(M.HIVR.genome).replace(/,/g, '{,}')} \times ${f(M.HIVR.rate * 1e5, 0)} \times 10^{-5} \approx ${f(M.HIV_MUT, 2)}\ \text{new mutations per copy}`)}</div>
      <p>Satu jangkitan yang tidak dirawat menghasilkan kira-kira 10<sup>10</sup> virus baharu sehari, maka kira-kira ${big(M.PER_SITE)} daripadanya membawa perubahan pada mana-mana kedudukan tertentu. Mutan yang rintang terhadap ubat, atau terlepas daripada antibodi seseorang, muncul dalam beberapa hari. Itulah sebabnya HIV dirawat dengan gabungan beberapa ubat sekali gus: virus memerlukan beberapa mutasi jarang sekali gus untuk merintangi kesemuanya.</p>
      <p><b>Influenza.</b> Mutasi kecil dalam gen untuk protein permukaan hemaglutinin dan neuraminidase mengubah antigen sedikit demi sedikit (<b>hanyutan antigen</b>), maka sel memori daripada jangkitan atau vaksin terdahulu mengenali strain baharu dengan kurang baik. Rajah menunjukkan satu varian baharu merebak dalam populasi apabila ia terlepas daripada imuniti. Vaksin dikemas kini setiap tahun. Sekali-sekala dua strain menjangkiti sel yang sama, contohnya dalam seekor babi, dan menukar seluruh cebisan RNA (<b>anjakan antigen</b>), menghasilkan virus dengan permukaan yang hampir tiada sesiapa imun terhadapnya: punca pandemik selesema seperti pada tahun 1957, 1968 dan 2009.</p>`,
    cam: { target: [ST.drift - 0.4, 0.1, 0], az: 0, el: 4, dist: 30 }, lit: 'newvar', look: {}, scene: 'drift',
    fig: "Varian antigen baharu sedang merebak",
  },
];

export const PLATES = {
  protocell: { text: "Protosel: membran yang terhimpun sendiri mengelilingi molekul yang boleh menyalin dirinya. Ia membesar dengan menyerap asid lemak dan membahagi.", facts: () => [["membran diperlukan untuk membahagi", `×${f(M.AREA_GAIN, 2)}`]] },
  rna: { text: "RNA: ia menyimpan maklumat dalam jujukan bes dan sesetengah RNA memangkinkan tindak balas, termasuk menyalin RNA.", facts: () => [] },
  dial: { text: `Seluruh sejarah Bumi, ${M.EARTH} bilion tahun, dilukis sebagai satu hari 24 jam.`, facts: s => [["bilion tahun lalu", f(age(s), 2)], ["waktu jam", M.hhmm(M.clockOf(age(s)))]] },
  events: { text: "Peristiwa dalam sejarah Bumi, diletakkan pada masanya di jam.", facts: () => M.EVENTS.filter((_, k) => k !== 2 && k !== 3).map(([n, t]) => [n, M.hhmm(M.clockOf(t))]) },
  life: { text: "Bukti kehidupan paling awal: kesan kimia, kemudian stromatolit. Kedua-duanya jatuh dalam suku pertama hari itu.", facts: () => [[M.EVENTS[2][0], M.hhmm(M.clockOf(M.EVENTS[2][1]))], [M.EVENTS[3][0], M.hhmm(M.clockOf(M.EVENTS[3][1]))]] },
  hand: { text: "Jarum jam: kini bergerak dari pembentukan Bumi hingga hari ini.", facts: s => [["bilion tahun lalu", f(age(s), 2)], ["waktu jam", M.hhmm(M.clockOf(age(s)))]] },
  boil: { text: "Air mendidih, \"lautan\": ia membekalkan wap air dan hasilnya terbilas kembali ke dalamnya.", facts: () => [] },
  sparkflask: { text: "Gas, \"atmosfera\": metana, ammonia, hidrogen dan wap air, tanpa oksigen.", facts: () => [] },
  spark: { text: "Percikan elektrik, mewakili kilat: tenaga yang memutuskan ikatan supaya ikatan baharu dapat terbentuk.", facts: () => [] },
  tubes: { text: "Tiub kaca: radas ini tertutup, jadi segala yang ditemui datang daripada bahan permulaan.", facts: () => [] },
  condenser: { text: "Kondenser: air sejuk menyejukkan wap supaya ia terkondensasi, seperti hujan.", facts: () => [] },
  trap: { text: "Hasil: asid amino dan molekul organik lain, terkumpul sepanjang hari ujikaji berjalan.", facts: s => [['day', `${f(M.muDay(s.c), 1)} of ${M.MU.days}`], ["asid amino (analisis semula 2008)", `sekurang-kurangnya ${M.MU_AMINO}`]] },
  flow: { text: "Peredaran: biru, gas dan wap; merah, molekul organik baharu selepas percikan.", facts: () => [] },
  template: { text: "Untai templat: satu jujukan bes. Setiap bes berpasangan dengan satu pasangan: A dengan U, G dengan C.", facts: () => [['template', M.RNA.seq], ['copy', M.COPY]] },
  newstrand: { text: "Salinan, dibina satu nukleotida pada satu masa melalui pemasangan bes pelengkap. Ia pelengkap templat, bukan salinan serupa.", facts: s => [["nukleotida ditambah", `${M.copied(s.c)} of ${M.RNA.seq.length}`]] },
  ribozyme: { text: "Ribozim: RNA berlipat yang bertindak sebagai enzim. Di sini ia menyambung nukleotida baharu.", facts: () => [] },
  micelle: { text: "Misel: satu lapisan asid lemak yang menggulung menjadi bebola, kepala di luar, ekor tersembunyi di dalam.", facts: () => [] },
  bilayer: { text: "Vesikel: dwilapisan asid lemak yang mengurung air. Ia terbentuk sendiri dalam air.", facts: () => [] },
  freefa: { text: "Asid lemak bebas: ia masuk dan keluar daripada membran; vesikel membesar apabila lebih banyak yang menyertai daripada yang keluar.", facts: () => [] },
  inside: { text: "Di dalam vesikel: RNA terlalu besar untuk bocor keluar, tetapi nukleotida boleh merentasi membran asid lemak yang telap.", facts: () => [] },
  luca: { text: "LUCA: nenek moyang sepunya universal terakhir bagi semua hidupan hari ini. Bukan hidupan pertama, tetapi nenek moyang terakhir yang dikongsi semua benda hidup.", facts: () => [["keluarga protein yang dijejak kepadanya", `${M.LUCA.families}`], ['lived', `${M.LUCA.age[0]}–${M.LUCA.age[1]} bilion tahun lalu (anggaran)`]] },
  bacteria: { text: "Bakteria: prokariot; satu daripada dua cabang daripada LUCA.", facts: () => [] },
  archaea: { text: "Archaea: prokariot, cabang yang satu lagi. Eukariot muncul daripada dalamnya.", facts: () => [] },
  eukarya: { text: "Eukariot: daripada sel archaea yang menelan sebuah bakteria, yang menjadi mitokondrion.", facts: () => [] },
  mat: { text: "Hamparan mikrob: sianobakteria tumbuh ke atas menuju cahaya dan memerangkap enapan.", facts: () => [['growth', `kira-kira ${M.STROM.mm} mm setahun`]] },
  layers: { text: "Lapisan: setiap satu pernah menjadi permukaan, kemudian tertimbus dan menjadi batu.", facts: () => [["1 m mengambil masa", `${big(M.YEARS_PER_M)} years`]] },
  sediment: { text: "Butir enapan yang mendap di atas hamparan melekit.", facts: () => [] },
  rock: { text: "Batuan yang lebih tua di bawahnya.", facts: () => [] },
  capsid: { text: "Kapsid: salutan banyak subunit protein yang serupa (kapsomer), selalunya berbentuk ikosahedron.", facts: () => [] },
  genome: { text: "Genom: DNA atau RNA, tidak pernah kedua-duanya, dengan beberapa hingga beberapa ratus gen.", facts: () => [] },
  envelope: { text: "Sampul: membran yang diambil daripada perumah semasa virus keluar, dengan protein virus di dalamnya.", facts: () => [] },
  spikes: { text: "Protein duri: glikoprotein yang mengikat reseptor pada sel perumah. Merekalah antigen yang disasarkan antibodi.", facts: () => [] },
  scalebar: { text: "Skala: kebanyakan virus berukuran 20–300 nm, jauh di bawah resolusi mikroskop cahaya.", facts: () => M.SIZES.slice(0, 3).map(([n, d]) => [n, `${d} nm`]) },
  tmv: { text: "Virus mozek tembakau: rod kapsomer berbentuk heliks mengelilingi RNA untai tunggal. Ia menjangkiti tumbuhan.", facts: () => [['length', "300 nm"]] },
  adeno: { text: "Adenovirus: kapsid ikosahedron dengan gentian di sudutnya; DNA untai dua. Ia menyebabkan selesema.", facts: () => [['size', "90 nm"]] },
  t4: { text: "Fag T4: kepala berisi DNA pada ekor yang menyuntiknya ke dalam E. coli. Tiada sampul.", facts: () => [['size', "200 nm dengan ekor"]] },
  host: { text: "Bakteria perumah: kromosomnya dipecahkan dan jenteranya menghasilkan bahagian fag.", facts: s => [['now', M.lyticStep(s.c)]] },
  phage: { text: "Fag yang menjangkiti: ia mengikat dinding sel dan menyuntik DNAnya; salutannya kekal di luar.", facts: s => [['now', M.lyticStep(s.c)]] },
  phagedna: { text: "DNA fag, disalin berkali-kali oleh enzim perumah.", facts: s => [['now', M.lyticStep(s.c)]] },
  newphages: { text: "Fag baharu, dipasang di dalam sel dan dilepaskan apabila sel pecah.", facts: s => [['now', M.lyticStep(s.c)], ["setiap sel", `about ${M.LYTIC.burst}`], ['cycle', `kira-kira ${M.LYTIC.minutes} min`]] },
  lcell: { text: "Bakteria perumah: ia tumbuh dan membahagi seperti biasa sambil membawa profag.", facts: s => [['now', M.lysoStep(s.c)]] },
  prophage: { text: "Profag: DNA fag yang tersepadu dalam kromosom perumah, disalin setiap kali sel membahagi.", facts: s => [['now', M.lysoStep(s.c)]] },
  lphage: { text: "Fag: ia menyuntik DNAnya, yang bercantum dengan kromosom dan tidak mengambil alih sel.", facts: () => [] },
  escape: { text: "Lari keluar: sebahagian bahan genetik sel meninggalkannya dan memperoleh salutan protein.", facts: () => [] },
  giant: { text: "Virus gergasi: sebesar bakteria kecil, dengan gen untuk sebahagian jentera pembuatan protein. Bukti bagi pengurangan.", facts: () => [['size', `kira-kira ${M.MIMI.nm} nm`], ['genes', `about ${big(M.MIMI.genes)}`]] },
  smallbact: { text: "Mycoplasma, salah satu bakteria terkecil, mengikut skala di sebelah virus gergasi.", facts: () => [['size', "kira-kira 300 nm"]] },
  rnafirst: { text: "Virus dahulu: RNA yang menyalin diri sebelum wujudnya sel, yang kemudian menjadi parasit kepadanya.", facts: () => [] },
  oldvar: { text: "Zarah virus dengan antigen permukaan lama: sel memori orang mengenalinya, jadi ia kurang merebak.", facts: s => [['share', f(1 - M.share(M.driftGen(s.c)))]] },
  newvar: { text: "Zarah virus dengan antigen baharu, daripada beberapa mutasi: ia mengelak imuniti sedia ada dan merebak.", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
  sharecurve: { text: "Bahagian penduduk yang membawa varian baharu, mengikut generasi (ilustrasi).", facts: s => [['generation', f(M.driftGen(s.c), 1)], ['share', f(M.share(M.driftGen(s.c)))]] },
};
export const PRACTICE = {};   // the paid questions are in problems/cellorigins.mjs
