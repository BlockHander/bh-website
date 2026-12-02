// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US');
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const share = y => M.LANDSHARE.find(r => r[0] === y)[1];
const pctYes = k => (100 * M.PLEBISCITE[k].yes / (M.PLEBISCITE[k].yes + M.PLEBISCITE[k].no)).toFixed(1);
const lang = k => M.ahPct(k).toFixed(1);
const idea = k => M.IDEAS.find(d => d.key === k);
const ans = k => M.ANSWERS.find(a => a.key === k);

export const PAGES = [
  {
    kicker: "Unit 7", title: "Perspektif dan Perkembangan Politik Abad Ke-19", sub: `c. ${M.UNIT.from}–${M.UNIT.to}`,
    body: `
      <p class="lede">Antara Kongres Vienna pada ${M.UNIT.from} dengan tembakan di Sarajevo pada ${M.UNIT.to}, Eropah dibentuk semula terutamanya oleh satu idea, iaitu <b>bangsa</b>. Nasionalisme menyatukan Itali dan Jerman, memecahkan wilayah Habsburg dan Uthmaniyyah, mencetuskan perlumbaan senjata dan perebutan tanah jajahan, serta membahagikan kuasa besar kepada dua blok bersenjata.</p>
      <p>Unit ini mempunyai tiga rangkaian utama. Pertama, <b>politik</b>: susunan konservatif yang dibina di Vienna dan dikawal oleh <b>Konsert Eropah</b> runtuh selepas ${M.CRIMEA.to}, dan generasi baharu pemimpin konservatif, Napoleon III, Cavour dan Bismarck, memanfaatkan nasionalisme untuk membina negara yang kukuh; Jerman yang baharu kemudian mengubah keseimbangan kuasa, dan pakatan Eropah mengeras menjadi blok yang berperang pada 1914. Kedua, <b>empayar</b>: Eropah yang berindustri menggunakan senjata, kapal wap dan perubatan baharu untuk menakluki sebahagian besar Afrika dan banyak wilayah Asia, dan persaingan mereka di luar negara kembali ke tanah air sebagai krisis diplomatik. Ketiga, <b>idea dan seni</b>: selepas 1848 Eropah beralih kepada realisme dan sains, termasuk teori evolusi Darwin; menjelang 1900 para pemikir, saintis dan seniman mula meragui bahawa akal dan pengetahuan objektif dapat menerangkan dunia.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>7.1</td><td>Meletakkan Perspektif dan Perkembangan Politik Abad Ke-19 dalam Konteks</td></tr>
        <tr><td>7.2</td><td>Nasionalisme</td></tr>
        <tr><td>7.3</td><td>Penyatuan Negara dan Ketegangan Diplomatik</td></tr>
        <tr><td>7.4</td><td>Darwinisme, Darwinisme Sosial</td></tr>
        <tr><td>7.5</td><td>Zaman Kemajuan dan Kemodenan</td></tr>
        <tr><td>7.6</td><td>Imperialisme Baharu: Motivasi dan Kaedah</td></tr>
        <tr><td>7.7</td><td>Kesan Global Imperialisme</td></tr>
        <tr><td>7.8</td><td>Budaya dan Seni Abad Ke-19</td></tr>
        <tr><td>7.9</td><td>Sebab Akibat dalam Perspektif dan Perkembangan Politik Abad Ke-19</td></tr>
      </table>
      <p>Rajah ini menunjukkan dua penyatuan besar unit ini, wilayah demi wilayah, ${M.UNI.from}–${M.ITALY.capital}: ${red('red')} Kerajaan Sardinia (Piedmont) menjadi Itali, ${blue('blue')} Prusia menjadi Jerman, kelabu ialah Empayar Austria, yang tewas kepada kedua-duanya. Sempadan dilukis mengikut negara moden: ini rajah skematik, bukan tinjauan.</p>
      <p>Unit 7 membentuk kira-kira ${M.UNIT.share} daripada peperiksaan AP.</p>`,
    cam: { target: [ST.uni - 0.5, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'italy', look: { ally: 0 }, scene: 'uni',
    fig: "Itali dan Jerman bersatu, 1856–1871",
  },
  {
    kicker: '7.1', title: "Meletakkan Perspektif dan Perkembangan Politik Abad Ke-19 dalam Konteks", sub: "penyelesaian Vienna dan keruntuhannya",
    body: `
      <p class="lede">Nasionalisme dan imperialisme tumbuh daripada dunia yang cuba dibekukan oleh Kongres Vienna pada ${M.UNIT.from}: sebuah Eropah yang dikuasai dinasti dan kuasa besar yang seimbang, digegarkan oleh pemberontakan liberal dan nasionalis, kemudian oleh Perang Crimea.</p>
      <p><b>Penyelesaian itu.</b> Selepas Napoleon tewas, lima kuasa besar, ${M.VIENNA.five.join(', ')}, melukis semula peta di Vienna (${M.VIENNA.from}–${M.VIENNA.to}) berdasarkan tiga prinsip: <b>kesahan</b> (memulihkan dinasti lama), <b>pampasan</b> dan <b>keseimbangan kuasa</b>. Canselor Austria <b>Klemens von Metternich</b> mengetuai usaha menekan liberalisme dan nasionalisme, yang dilihatnya sebagai ancaman kepada empayar berbilang bangsa; kuasa-kuasa itu bersidang dalam kongres (<b>Konsert Eropah</b>) dan menghantar tentera untuk menumpaskan pemberontakan, seperti yang dilakukan Austria di Naples pada 1821. Di negeri-negeri Jerman, <b>Dekri Carlsbad</b> (${M.VIENNA.carlsbad}) menapis akhbar dan mengawasi universiti.</p>
      <p><b>Gelombang pemberontakan.</b> Golongan liberal mahukan perlembagaan, dewan yang dipilih dan hak sivil; golongan nasionalis mahu bangsa mereka bersatu atau bebas. Mereka bangkit dalam tiga gelombang:</p>
      <table class="data">
        <tr><th>gelombang</th><th>tempat</th><th>hasil</th></tr>
        <tr><td>1820–1825</td><td>Sepanyol, Naples, Greece, St Petersburg</td><td>ditumpaskan, kecuali Greece (merdeka 1830)</td></tr>
        <tr><td>1830</td><td>Paris, Brussels, Warsaw</td><td>seorang raja liberal di Perancis; Belgium merdeka; Poland ditumpaskan</td></tr>
        <tr><td>1848–1849</td><td>Paris, Vienna, Berlin, Milan, Budapest, Prague, Frankfurt, Rom</td><td>Metternich tumbang; hampir semua revolusi dikalahkan menjelang 1849</td></tr>
      </table>
      <p><b>Revolusi 1848</b>, “musim bunga bangsa-bangsa,” gagal kerana golongan liberal dan radikal berpecah, kaum saling bermusuhan (orang Hungary menentang orang Croat, orang Jerman menentang orang Czech), dan tentera kekal setia kepada raja mereka. Namun revolusi itu menamatkan perhambaan di wilayah Habsburg, membawa hak mengundi sejagat untuk lelaki di Perancis, dan memberi pengajaran: idealisme dan parlimen tidak menyatukan Jerman atau Itali. Selepas 1848 Eropah beralih kepada <b>realisme</b> dalam politik (<i>Realpolitik</i>), dalam falsafah dan dalam seni.</p>
      <p><b>Perang Crimea</b> (${M.CRIMEA.from}–${M.CRIMEA.to}) mengadu Rusia dengan Empayar Uthmaniyyah, Britain dan Perancis, dan dari ${M.CRIMEA.piedmont} Piedmont. Perang ini mendedahkan kelemahan Empayar Uthmaniyyah, “orang sakit Eropah,” dan memecahkan Konsert itu: Austria, yang diselamatkan oleh Rusia pada 1849, enggan membantunya, dan Rusia berhenti mempertahankan susunan 1815. Tanpa jaminan itu, Itali dan Jerman dapat disatukan melalui perang dalam tempoh lima belas tahun berikutnya.</p>
      <p><b>Konteks yang lebih luas.</b> Revolusi perindustrian kedua (keluli, bahan kimia, elektrik) memberi kuasa-kuasa besar keupayaan untuk membina landasan kereta api, mempersenjatai tentera beramai-ramai dan menakluki empayar; literasi massa dan akhbar murah menyebarkan semangat kebangsaan; dan sains seolah-olah menjanjikan bahawa setiap masalah dapat diselesaikan.</p>
      <p>Rajah ini ialah Eropah pada ${M.UNIT.from}: ${blue('blue')} Empayar Austria, kelabu empat kuasa besar lain, pucat Empayar Uthmaniyyah; pin ${red('red')} muncul pada setiap pemberontakan, 1820–1849, kemudian Perang Crimea.</p>`,
    cam: { target: [ST.ctx + 1, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'revolts', look: {}, scene: 'ctx',
    fig: "Susunan Vienna dan pemberontakannya, 1815–1856",
  },
  {
    kicker: '7.2', title: "Nasionalisme", sub: "romantik, liberal, konservatif, perkauman",
    body: `
      <p class="lede">Nasionalisme, kepercayaan bahawa sesuatu bangsa yang berkongsi bahasa, sejarah dan budaya patut mempunyai negaranya sendiri dan menumpukan taat setia pertamanya kepada negara itu, mengambil pelbagai bentuk pada abad kesembilan belas, daripada kecintaan para penyair terhadap lagu rakyat hingga kebencian perkauman golongan anti-Semit.</p>
      <table class="data">
        <tr><th>bentuk</th><th>idea</th><th>contoh</th></tr>
        <tr><td>romantik</td><td>setiap bangsa mempunyai jiwa (<i>Volksgeist</i>) dalam bahasa, lagu dan dongengnya</td><td><i>Ucapan kepada Bangsa Jerman</i> karya J. G. Fichte (${M.NATS.fichte[0]}–${M.NATS.fichte[1]}); dongeng adik-beradik Grimm (${M.NATS.grimm})</td></tr>
        <tr><td>liberal</td><td>bangsa yang bebas, dengan perlembagaan dan hak, hidup sebagai saudara</td><td>Young Italy karya Giuseppe Mazzini (${M.NATS.mazzini}); Parlimen Frankfurt (1848)</td></tr>
        <tr><td>konservatif</td><td>nasionalisme dimanfaatkan untuk mengukuhkan negara dan mahkota</td><td>Napoleon III, Cavour, Bismarck</td></tr>
        <tr><td>perkauman dan cauvinis</td><td>bangsa sebagai satu ras; kegemilangan melalui perluasan; musuh dalam negara</td><td>anti-Semitisme, kes Dreyfus, Pan-Slavisme, Liga Pan-Jerman</td></tr>
      </table>
      <p><b>Golongan konservatif baharu.</b> Selepas 1848 generasi baharu pemimpin belajar menggunakan nasionalisme rakyat dan bukan melawannya. <b>Napoleon III</b>, dipilih sebagai presiden pada 1848 dan menjadi maharaja dari ${M.NATS.napoleonIII}, menggabungkan hak mengundi sejagat lelaki dan plebisit dengan pemerintahan autoritarian serta dasar luar yang gemilang. <b>Cavour</b> dan <b>Bismarck</b> menggunakan nasionalisme untuk memperbesar Piedmont dan Prusia (7.3).</p>
      <p><b>Pan-Slavisme</b> mengajar bahawa bangsa Slav (Rusia, Poland, Czech, Serb dan lain-lain) ialah satu keluarga; Kongres Slav bersidang di Prague pada ${M.NATS.slavic}, dan kemudian golongan Pan-Slav Rusia menggambarkan Rusia sebagai pelindung orang Slav Balkan terhadap Uthmaniyyah dan Austria-Hungary.</p>
      <p><b>Monarki dwi.</b> Nasionalisme paling mengancam empayar Habsburg yang berbilang bangsa. Setelah dikalahkan oleh Prusia pada 1866, Maharaja Franz Joseph mencapai <b>Kompromi (<i>Ausgleich</i>) ${M.NATS.ausgleich}</b> dengan orang Magyar, minoriti terbesarnya: Austria dan Hungary menjadi dua negara dengan satu raja, satu tentera dan satu dasar luar. Kompromi itu menstabilkan empayar dengan berkongsi kuasa bersama orang Hungary, tetapi orang Czech, Poland, Slav Selatan, Romania dan lain-lain terpinggir. Pada 1910 penutur bahasa Jerman ialah ${lang("Jerman")}% penduduk dan penutur bahasa Hungary ${lang("Hungary")}%: bersama-sama jauh kurang daripada separuh.</p>
      <p><b>Anti-Semitisme dan Zionisme.</b> Orang Yahudi di Eropah Barat memperoleh hak sivil (Perancis 1791, Austria-Hungary 1867, Jerman 1871) dan ramai yang menyesuaikan diri dengan kehidupan kebangsaan. Namun pada akhir abad itu, anti-Semitisme perkauman yang baharu menganggap orang Yahudi sebagai ras asing dan bukan sebagai agama. Parti Sosial Kristian Adolf Stoecker di Berlin (${M.NATS.stoecker}) dan Karl Lueger, datuk bandar Vienna (${M.NATS.lueger[0]}–${M.NATS.lueger[1]}), memenangi undi dengannya; di Rusia, pogrom menyusuli pembunuhan Alexander II (${M.NATS.pogroms}). Di Perancis, kapten tentera Yahudi <b>Alfred Dreyfus</b> disabitkan bersalah secara palsu atas tuduhan mengintip pada ${M.NATS.dreyfus}; surat terbuka Émile Zola “J’accuse…!” (${M.NATS.zola}) membelah negara, dan Dreyfus hanya dibebaskan pada ${M.NATS.dreyfusCleared}. Wartawan <b>Theodor Herzl</b>, yang melaporkan kes itu, merumuskan bahawa orang Yahudi hanya akan selamat dalam negara mereka sendiri: <i>Negara Yahudi</i> (${M.NATS.herzl}) dan Kongres Zionis Pertama di Basel (${M.NATS.basel}) menubuhkan <b>Zionisme</b> politik, satu nasionalisme Yahudi.</p>
      <p>Rajah ini menunjukkan lima bentuk di atas lima alas, ${red('red')} yang membina bangsa, kelabu nasionalisme perkauman, ${blue('blue')} Zionisme; di belakangnya, bahasa Austria-Hungary dalam banci 1910, ${red('red')} dua bangsa dalam Kompromi itu.</p>`,
    cam: { target: [ST.nat, 1.6, 0], az: 0, el: 18, dist: 50 }, lit: 'state', look: {}, scene: 'nat',
    fig: "Bentuk-bentuk nasionalisme",
  },
  {
    kicker: '7.3', title: "Penyatuan Negara dan Ketegangan Diplomatik", sub: "Cavour, Garibaldi, Bismarck, dan pakatan",
    body: `
      <p class="lede">Itali dan Jerman disatukan bukan oleh para idealis 1848 tetapi oleh negarawan konservatif yang menggunakan diplomasi, perang dan undi rakyat; Jerman yang baharu kemudian mengubah keseimbangan kuasa, dan Eropah berpecah kepada dua blok bersenjata.</p>
      <p><b>Itali.</b> <b>Count Camillo di Cavour</b>, perdana menteri Piedmont-Sardinia, memodenkan ekonomi dan tenteranya, menghantar tentera ke Crimea untuk mendapat tempat dalam rundingan damai, dan pada ${M.ITALY.plombieres} bersetuju secara rahsia dengan Napoleon III di Plombières untuk memerangi Austria bersama-sama. Perang tercetus pada ${M.ITALY.war}: selepas Magenta dan Solferino, Piedmont memperoleh Lombardy, dan pada 1860 kadipaten tengah mengundi untuk menyertainya; Perancis mengambil Savoy dan Nice sebagai bayarannya. Kemudian <b>Giuseppe Garibaldi</b>, tokoh republik yang popular, mendarat di Sicily bersama kira-kira ${n(M.ITALY.men)} sukarelawan, “Baju Merah,” dan menakluki Kerajaan Dua Sicily. Cavour menghantar tentera Piedmont ke selatan melalui Negeri Paus untuk bertemu dengannya; Garibaldi menyerahkan wilayah taklukannya kepada Raja Victor Emmanuel II. Plebisit mengukuhkan setiap langkah: pada 21 Oktober 1860, ${pctYes('naples')}% pengundi di tanah besar selatan dan ${pctYes('sicily')}% di Sicily mengundi setuju, dalam undian terbuka. <b>Kerajaan Itali</b> diisytiharkan pada ${M.ITALY.kingdom}; kerajaan itu mengambil Venetia pada ${M.ITALY.venetia} (sebagai sekutu Prusia) dan Rom pada ${M.ITALY.rome}, apabila tentera Perancis berundur untuk memerangi Prusia.</p>
      <table class="data">
        <tr><th>plebisit, 21 Okt 1860</th><th>setuju</th><th>tidak</th></tr>
        <tr><td>Naples (tanah besar)</td><td>${n(M.PLEBISCITE.naples.yes)}</td><td>${n(M.PLEBISCITE.naples.no)}</td></tr>
        <tr><td>Sicily</td><td>${n(M.PLEBISCITE.sicily.yes)}</td><td>${n(M.PLEBISCITE.sicily.no)}</td></tr>
      </table>
      <p><b>Jerman.</b> Prusia sudah mengetuai <b>Zollverein</b>, kesatuan kastam (${M.GERMANY.zollverein}), dan mempunyai industri Jerman yang paling pesat berkembang. <b>Otto von Bismarck</b>, menteri-presiden dari ${M.GERMANY.bismarck}, mengingkari parlimen liberal untuk memperbesar tentera, dengan menyatakan bahawa persoalan besar zaman itu akan ditentukan bukan oleh ucapan dan undi majoriti, kesilapan 1848, tetapi oleh “besi dan darah.” <b>Realpolitik</b>nya memerlukan tiga perang singkat: bersama Austria menentang Denmark (${M.GERMANY.denmark}), kerana Schleswig dan Holstein; menentang Austria (${M.GERMANY.austria}), dimenangi di Königgrätz dalam tujuh minggu, selepas itu Prusia mengilhakkan Hanover dan musuh utaranya yang lain serta membentuk Konfederasi Jerman Utara (${M.GERMANY.northConf}) dengan Reichstag yang dipilih; dan menentang Perancis (${M.GERMANY.war[0]}–${M.GERMANY.war[1]}), dicetuskan oleh telegram Ems yang disuntingnya. Landasan kereta api, telegraf, senapang isian belakang dan meriam keluli Krupp memenangi perang-perang itu. <b>Empayar Jerman</b> diisytiharkan di Versailles pada 18 Januari ${M.GERMANY.empire}; Perancis kehilangan Alsace-Lorraine dan membayar ${M.GERMANY.indemnity} bilion franc.</p>
      <p><b>Pakatan Bismarck.</b> Jerman kini kuasa paling kuat di Eropah. Untuk mengekalkan keamanan yang menguntungkannya, Bismarck mengasingkan Perancis yang berazam membalas dendam: <b>Liga Tiga Maharaja</b> bersama Austria-Hungary dan Rusia (${M.BISMARCK.league}), <b>Pakatan Dwi</b> bersama Austria-Hungary (${M.BISMARCK.dual}), <b>Pakatan Tiga</b> bersama Itali (${M.BISMARCK.triple}), dan <b>Perjanjian Reinsurans</b> yang rahsia bersama Rusia (${M.BISMARCK.reinsurance}). Kaisar Wilhelm II memecatnya pada ${M.BISMARCK.dismissed} dan membiarkan perjanjian dengan Rusia luput. Perancis dan Rusia bersekutu (${M.ENTENTE.francoRussian}); angkatan laut Jerman dan diplomasinya yang kekok menolak Britain keluar daripada “pengasingan yang megah” ke dalam <b>Entente Cordiale</b> bersama Perancis (${M.ENTENTE.cordiale}) dan satu perjanjian dengan Rusia (${M.ENTENTE.angloRussian}): <b>Entente Tiga</b>.</p>
      <p><b>Balkan.</b> Apabila kuasa Uthmaniyyah surut, bangsa-bangsa Balkan bangkit. <b>Kongres Berlin</b> (${M.BALKAN.berlin}) menjadikan Serbia, Montenegro dan Romania merdeka, mengecilkan Bulgaria yang dicipta oleh Rusia, dan membenarkan Austria-Hungary menduduki Bosnia-Herzegovina. Pengilhakan Bosnia oleh Austria-Hungary (${M.BALKAN.bosnia}) menimbulkan kemarahan Serbia, yang berpaling kepada Rusia; dalam <b>Perang Balkan</b> (${M.BALKAN.first}–${M.BALKAN.second}) negara-negara Balkan mengambil hampir semua wilayah Eropah milik Uthmaniyyah, kemudian berperang berebut rampasan. Serbia yang lebih besar berdiri di sebelah Austria-Hungary yang ketakutan, masing-masing disokong oleh sebuah kuasa besar.</p>
      <p>Rajah ini ialah peta yang sama, ${M.ALLY.from}–${M.ALLY.to}: ${red('red')} Jerman dan kuasa yang bersekutu dengannya pada setiap tahun, ${blue('blue')} Entente, kelabu kuasa yang terasing atau tidak terikat. Perhatikan Rusia bertukar pihak pada 1890–1894, dan Perancis serta Britain keluar daripada pengasingan.</p>`,
    cam: { target: [ST.uni + 2, 0, 0.6], az: 0, el: 64, dist: 64 }, lit: 'triple', look: { ally: 1 }, scene: 'ally',
    fig: "Pakatan-pakatan, 1871–1914",
  },
  {
    kicker: '7.4', title: "Darwinisme, Darwinisme Sosial", sub: "pilihan semula jadi, dan salah gunanya",
    body: `
      <p class="lede">Charles Darwin memberikan penjelasan saintifik dan material tentang bagaimana benda hidup berubah dan bagaimana manusia muncul; yang lain menjadikannya, bertentangan dengan banyak yang ditulisnya, justifikasi untuk perkauman, perang dan empayar.</p>
      <p><b>Teori itu.</b> Dalam pelayaran HMS <i>Beagle</i> (${M.TREE.beagle[0]}–${M.TREE.beagle[1]}) Darwin mengumpulkan fosil dan spesies, termasuk burung finch dan kura-kura Galápagos; pada ${M.TREE.notebook} dia melakar pokok keturunan yang bercabang dalam buku notanya. Setelah membaca Malthus tentang penduduk, dia melihat bahawa lebih banyak makhluk dilahirkan daripada yang dapat bertahan hidup: yang mempunyai variasi yang sesuai dengan persekitaran hidup untuk membiak dan mewariskannya. Sepanjang zaman yang panjang, <b>pilihan semula jadi</b> ini membentuk spesies baharu. Apabila Alfred Russel Wallace mencapai idea yang sama, makalah mereka dibaca bersama (${M.TREE.wallace}), dan Darwin menerbitkan <i>On the Origin of Species</i> pada ${M.TREE.origin}. <i>The Descent of Man</i> (${M.TREE.descent}) meletakkan manusia dalam pokok yang sama.</p>
      <blockquote>“Ada kemegahan dalam pandangan tentang kehidupan ini, dengan pelbagai kuasanya, yang pada asalnya dihembuskan ke dalam beberapa bentuk atau satu bentuk; dan bahawa, sementara planet ini terus berputar mengikut hukum graviti yang tetap, daripada permulaan yang begitu ringkas, bentuk-bentuk yang tiada penghujungnya, yang paling indah dan paling menakjubkan, telah berkembang, dan sedang berkembang.”<br>— Charles Darwin, <i>On the Origin of Species</i>, ${M.TREE.origin}</blockquote>
      <p><b>Reaksi.</b> Teori itu tidak memerlukan pereka dan menjadikan bumi jauh lebih tua daripada pembacaan harfiah Kitab Kejadian. Ramai ahli gereja menyerangnya (Uskup Samuel Wilberforce berdebat dengan Thomas Huxley, “anjing bulldog Darwin,” di Oxford pada 1860); penganut Kristian lain berdamai dengannya. Teori itu mengukuhkan kepercayaan bahawa sains, bukan wahyu, menerangkan alam semula jadi (7.5).</p>
      <p><b>Darwinisme Sosial.</b> <b>Herbert Spencer</b>, yang mencipta frasa “survival of the fittest” (${M.TREE.spencer}), dan yang lain menerapkan perjuangan dan pilihan kepada masyarakat manusia. Para penganut Darwinisme Sosial berhujah bahawa persaingan antara individu, negara dan ras adalah semula jadi dan baik: orang miskin “tidak layak,” maka kebajikan hanya melemahkan ras; negara kuat patut memerintah negara lemah; perang ialah ujian kecergasan sesebuah negara. Sepupu Darwin, Francis Galton, mencipta istilah <b>eugenik</b> (${M.TREE.galton}), idea memperbaik sesuatu penduduk dengan mengawal siapa yang boleh mempunyai anak. Idea-idea ini menyuburkan perkauman, anti-Semitisme (7.2) dan dakwaan keunggulan budaya dan ras yang menjustifikasikan empayar (7.6).</p>
      <table class="data">
        <tr><th>Sains Darwin</th><th>Darwinisme Sosial</th></tr>
        <tr><td>menghuraikan bagaimana spesies berubah merentas generasi</td><td>menetapkan bagaimana masyarakat patut bertindak</td></tr>
        <tr><td>kecergasan: meninggalkan zuriat dalam persekitaran tertentu</td><td>kecergasan: kekayaan, kuasa, “ras”</td></tr>
        <tr><td>bukti: fosil, pembiakan, geografi spesies</td><td>analogi, dengan sedikit bukti</td></tr>
      </table>
      <p><b>Membaca sumber.</b> Kartun atau ucapan Darwinisme Sosial memberitahu anda apa yang dikehendaki pengarangnya supaya pembaca percaya tentang persaingan, kelas atau ras, dan merupakan bukti yang baik tentang sikap zaman itu; ia bukti yang lemah tentang biologi.</p>
      <p>Rajah ini ialah pokok keturunan yang tumbuh peringkat demi peringkat: dahan dakwat, ${red('red')} satu garisan daripada nenek moyang bersama kepada spesies yang masih hidup, kelabu garisan yang pupus; di sebelahnya, buku Darwin dan buku Spencer.</p>`,
    cam: { target: [ST.tree + 2.5, 3.6, 0], az: 0, el: 12, dist: 48 }, lit: 'lineage', look: {}, scene: 'tree',
    fig: "Pokok kehidupan",
  },
  {
    kicker: '7.5', title: "Zaman Kemajuan dan Kemodenan", sub: "positivisme, kemudian yang tidak rasional dan yang relatif",
    body: `
      <p class="lede">Sepanjang kebanyakan abad itu, orang Eropah yang berpelajaran mempercayai akal dan sains untuk menerangkan alam dan memperbaik masyarakat. Menjelang 1900 ahli falsafah, seorang ahli psikologi dan ahli fizik mula berhujah bahawa manusia digerakkan oleh yang tidak rasional, dan bahawa fizik pun tidak memberikan gambaran dunia yang tetap dan objektif: permulaan <b>modenisme</b>.</p>
      <p><b>Positivisme dan kemajuan.</b> <i>Course of Positive Philosophy</i> (1830–1842) karya <b>Auguste Comte</b> mengajar bahawa pengetahuan melalui peringkat agama dan falsafah menuju peringkat akhir yang saintifik (“positif”), dan bahawa sains masyarakat, yang dinamakannya sosiologi, dapat menemui hukum-hukumnya. Teori kuman (Louis Pasteur, 1860-an), pembedahan antiseptik (Joseph Lister, ${M.SCIENCE.lister}), jadual berkala, elektrik dan keluli seolah-olah membuktikannya. Karl Marx menggelar sosialismenya saintifik; novelis realis mengkaji masyarakat seperti saintis (7.8).</p>
      <p><b>Yang tidak rasional.</b> Pemikir kemudian menekankan dorongan, kehendak dan perjuangan lebih daripada akal:</p>
      <table class="data">
        <tr><th>tahun</th><th>siapa</th><th>idea</th></tr>
        ${M.IDEAS.filter(d => d.side === 'new').map(d => `<tr><td>${Math.floor(d.y)}</td><td>${d.who}</td><td>${d.what}</td></tr>`).join('')}
      </table>
      <p><b>Friedrich Nietzsche</b> mengisytiharkan “Tuhan sudah mati,” menyerang moral Kristian dan moral kelas pertengahan sebagai moral hamba, dan memuji kehendak untuk berkuasa serta “manusia super” yang akan mencipta nilainya sendiri. <b>Henri Bergson</b> menghargai gerak hati dan daya hayat melebihi analisis. <b>Georges Sorel</b> berhujah bahawa pekerja memerlukan mitos, iaitu mogok am, dan keganasan untuk menggerakkan mereka, bukan program yang munasabah. Idea sebegini menyuburkan kepercayaan bahawa konflik dan perjuangan membawa kemajuan.</p>
      <p><b>Freud.</b> Doktor dari Vienna, <b>Sigmund Freud</b>, dalam <i>The Interpretation of Dreams</i> (bertarikh 1900), menghuraikan minda yang sebahagian besarnya tersembunyi daripada dirinya sendiri: keinginan dan ingatan tidak sedar, banyak yang bersifat seksual dan dari zaman kanak-kanak, bergelut dengan diri sedar dan dengan hati nurani, lalu muncul dalam mimpi, silap lidah dan neurosis. Psikoanalisis menjadikan yang tidak rasional sebahagian daripada sifat manusia.</p>
      <p><b>Fizik baharu.</b> Hukum Newton menggambarkan alam semesta sebagai mekanisme jam, ruang dan masa mutlak, dan jirim yang dapat diukur dengan tepat. Sinar-X (${M.SCIENCE.xrays}) dan keradioaktifan (Becquerel ${M.SCIENCE.becquerel}; Marie dan Pierre Curie) menunjukkan atom tidak pejal dan tidak berubah; <b>Max Planck</b> mencadangkan (1900) bahawa tenaga datang dalam paket, kuanta, permulaan <b>mekanik kuantum</b>; relativiti khas <b>Albert Einstein</b> (${idea('einstein').y}) menjadikan masa dan ruang relatif kepada pemerhati. Fizik Newton masih berfungsi untuk perkara harian, tetapi tidak lagi dianggap penghuraian alam yang muktamad dan objektif.</p>
      <p>Rajah ini: ${red('red')} mekanisme jam Newton, orrery yang orbitnya mula bergoyang apabila abad berakhir, dan ${blue('blue')} permukaan minda Freud, kebanyakannya di bawah; pada garis masa, setiap idea timbul pada tahunnya, ${red('red')} yang yakin, ${blue('blue')} yang mengganggu.</p>`,
    cam: { target: [ST.mod + 0.5, 0.8, 1.2], az: 0, el: 22, dist: 50 }, lit: 'orrery', look: {}, scene: 'mod',
    fig: "Daripada kepastian kepada keraguan",
  },
  {
    kicker: '7.6', title: "Imperialisme Baharu: Motivasi dan Kaedah", sub: "mengapa Eropah menakluk, dan bagaimana ia mampu",
    body: `
      <p class="lede">Dari sekitar 1870 kuasa-kuasa Eropah merampas sebahagian besar Afrika dan banyak wilayah Asia dalam ledakan penaklukan, iaitu <b>Imperialisme Baharu</b>. Mereka mahukan pasaran, bahan mentah dan prestij; mereka meyakinkan diri bahawa ia tugas memperadabkan; dan senjata, kapal serta ubat baharu menjadikannya murah.</p>
      <p><b>Motif.</b></p>
      <table class="data">
        <tr><th>motif</th><th>contoh</th></tr>
        <tr><td>ekonomi: bahan mentah, pasaran, pelaburan</td><td>getah, minyak sawit, kapas, tembaga, emas dan berlian; saluran untuk barangan kilang dan modal</td></tr>
        <tr><td>strategik dan persaingan antara negara</td><td>Britain mengawal laluan ke India (Mesir, Suez, Cape); Perancis memulihkan prestij selepas 1871; Jerman dan Itali mahukan tanah jajahan seperti yang sepatutnya bagi kuasa besar; stesen arang batu untuk angkatan laut berkuasa wap</td></tr>
        <tr><td>keunggulan budaya dan ras</td><td><i>mission civilisatrice</i> Perancis; “The White Man’s Burden” (1899) karya Kipling; Darwinisme Sosial; mubaligh</td></tr>
      </table>
      <p>Pada <b>Persidangan Berlin</b> (${M.BERLIN_CONF.from}–${M.BERLIN_CONF.to}), yang diadakan oleh Bismarck, ${M.BERLIN_CONF.powers} negara, dan tiada seorang pun orang Afrika, menetapkan peraturan untuk menuntut Afrika: tuntutan memerlukan “penguasaan berkesan.” Kira-kira ${M.AFR.share1870}% Afrika berada di bawah pemerintahan Eropah pada 1870 dan kira-kira ${M.AFR.share1914}% menjelang 1914. Sementara itu tanah jajahan lama Eropah di benua Amerika telah bebas dari segi politik, walaupun tidak dari segi ekonomi: Amerika Latin masih menjual bahan mentah kepada Britain dan meminjam daripadanya.</p>
      <table class="data">
        <tr><th>tahun</th>${M.LANDSHARE.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>tanah yang dikuasai orang Eropah dan keturunan mereka</td>${M.LANDSHARE.map(([, p]) => `<td>${p}%</td>`).join('')}</tr>
      </table>
      <p>(Angka D. K. Fieldhouse, seperti yang dipetik oleh Daniel Headrick; angka ini termasuk benua Amerika.)</p>
      <p><b>Kaedah: senjata.</b> Peluru Minié (${M.TECH.minie}), peluru untuk senapang lantak beralur; senapang isian belakang, cepat diisi sambil berbaring; dan <b>senapang Maxim</b> (${M.TECH.maxim}), mesingan automatik penuh yang pertama. Di Omdurman di Sudan (${M.OMDURMAN.y}) kira-kira ${n(M.OMDURMAN.sudaneseDead[0])}–${n(M.OMDURMAN.sudaneseDead[1])} orang Sudan terbunuh (anggaran berbeza) berbanding kira-kira ${M.OMDURMAN.britishDead} orang British dan Mesir yang terkorban.</p>
      <p><b>Perhubungan dan pengangkutan.</b> Kapal wap dan bot meriam sungai membawa tentera ke pedalaman; Terusan Suez (${M.TECH.suez}) memendekkan pelayaran ke India; landasan kereta api membuka pedalaman; telegraf membolehkan London dan Paris mengarah tanah jajahan yang jauh dalam beberapa jam; fotografi membawa gambar empayar pulang.</p>
      <p><b>Perubatan.</b> <b>Kuinin</b> (diasingkan ${M.TECH.quinine}) melindungi orang Eropah daripada malaria, maka Afrika tropika tidak lagi “kubur orang kulit putih”; teori kuman Pasteur, antiseptik dan bius, serta kerja kesihatan awam mengurangkan kematian di bandar dan tentera tanah jajahan.</p>
      <p>Rajah ini ialah perebutan itu jubin demi jubin, ${M.AFR.from}–${M.AFR.to}: ${red('red')} pemerintahan British, ${blue('blue')} Perancis, kelabu kuasa-kuasa lain (raja Belgium, Jerman, Portugal, Itali, Sepanyol); dalam warna kertas, Ethiopia dan Liberia, masih merdeka pada 1914.</p>`,
    cam: { target: [ST.afr, 0, 0.6], az: 0, el: 64, dist: 74 }, lit: 'britain', look: {}, scene: 'afr',
    fig: "Perebutan Afrika, 1870–1914",
  },
  {
    kicker: '7.7', title: "Kesan Global Imperialisme", sub: "persaingan, perdebatan dan penentangan",
    body: `
      <p class="lede">Empayar mengubah Eropah sama seperti tanah yang diperintahnya: ia menegangkan pakatan, memecahkan pendapat di dalam negara, mengubah apa yang dilukis seniman, dan mencetuskan penentangan yang, menjelang 1914, bertukar menjadi nasionalisme moden.</p>
      <p><b>Ketegangan diplomatik.</b> Persaingan kolonial berulang kali membawa kuasa-kuasa itu hampir berperang. Di <b>Fashoda</b> di Sungai Nil Hulu (${ans('fashoda').y}) sebuah tentera British bertemu pasukan kecil Perancis; Perancis mengalah, dan kemudian memilih persahabatan dengan Britain (1904). Dalam <b>krisis Maghribi</b> Jerman cuba memecahkan persahabatan itu: Wilhelm II mendarat di Tangier (${ans('tangier').y}) untuk menyokong kemerdekaan Maghribi, tetapi pada Persidangan Algeciras (1906) hanya Austria-Hungary menyokong Jerman; apabila sebuah bot meriam Jerman tiba di Agadir (${ans('agadir').y}), Britain sekali lagi berpihak kepada Perancis. Setiap krisis mengetatkan Entente dan memperdalam ketakutan Jerman terhadap pengepungan.</p>
      <p><b>Perdebatan di dalam negara.</b> Imperialisme popular dalam kalangan liga nasionalis, seperti Liga Pan-Jerman (${M.DEBATE.panGerman}), dan akhbar murah; ia diserang oleh pihak lain. Ahli ekonomi British <b>J. A. Hobson</b> (<i>Imperialism: A Study</i>, ${M.DEBATE.hobson}) berhujah bahawa empayar berkhidmat untuk pelabur, bukan negara; <b>Lenin</b> (<i>Imperialism, the Highest Stage of Capitalism</i>, ${M.DEBATE.lenin}) menggelarnya peringkat terakhir kapitalisme. <b>Persatuan Pembaharuan Congo</b> (${M.DEBATE.congoReform}) mendedahkan kerja paksa dan pencacatan di Congo milik Raja Leopold II, dan Belgium mengambil tanah jajahan itu daripadanya pada 1908. Perang Boer (${M.DEBATE.boer[0]}–${M.DEBATE.boer[1]}), dengan kem tahanannya, menggoncang keyakinan British.</p>
      <p><b>Budaya.</b> Pertemuan dengan bangsa lain mengubah seni Eropah: cetakan Jepun mengilhamkan golongan Impresionis dan Van Gogh, Gauguin melukis Tahiti, dan topeng Afrika membentuk Kubisme Picasso (7.8). Pameran dan novel seperti <i>Heart of Darkness</i> (1899) karya Conrad membawa empayar pulang.</p>
      <p><b>Reaksi terhadap empayar.</b></p>
      <table class="data">
        <tr><th>tahun</th><th>tempat</th><th>apa</th></tr>
        ${M.ANSWERS.filter(a => a.kind === 'resist').map(a => `<tr><td>${a.y}</td><td>${a.name}</td><td>${a.text}</td></tr>`).join('')}
      </table>
      <p>Terutamanya apabila orang bukan Eropah mempelajari idea Barat tentang kebebasan dan kebangsaan, mereka menggunakannya menentang pemerintah mereka: Kongres Kebangsaan India (${ans('congress').y}) mendesak pemerintahan sendiri; Jepun memodenkan ekonomi, tentera dan kerajaannya selepas <b>Pemulihan Meiji</b> (${ans('meiji').y}), mengalahkan China (1895) dan Rusia (1905), dan menunjukkan bahawa sebuah negara bukan Eropah dapat menyaingi kuasa-kuasa besar.</p>
      <p>Rajah ini ialah dunia pada 1914: ${red('red')} pemerintahan British, ${blue('blue')} Perancis, kelabu kuasa-kuasa Eropah lain; pin dakwat timbul pada jawapan terhadap empayar, pin warna kertas pada krisis antara kuasa-kuasa itu.</p>`,
    cam: { target: [ST.emp, 0, 0.4], az: 0, el: 76, dist: 82 }, lit: 'answers', look: {}, scene: 'emp',
    fig: "Empayar-empayar Eropah pada 1914",
  },
  {
    kicker: '7.8', title: "Budaya dan Seni Abad Ke-19", sub: "Romantisisme, Realisme, seni moden",
    body: `
      <p class="lede">Seni abad kesembilan belas berayun antara perasaan dan fakta: golongan Romantik memecahkan peraturan klasik untuk melukis emosi, alam dan bangsa; golongan Realis menunjukkan orang biasa dan masalah sosial; dan seniman moden meninggalkan pewakilan, sering kali mengundang kemarahan orang ramai.</p>
      <p><b>Romantisisme</b> (sekitar 1800–1850) menolak akal dingin Pencerahan dan peraturan Neoklasikisme demi emosi, gerak hati, alam, individu, perkara ghaib dan masa lalu bangsa. Pelukis: <i>Third of May 1808</i> (${M.ARTS.goya}) karya Francisco Goya; figura bersendirian karya Caspar David Friedrich di hadapan lanskap luas (<i>Wanderer above the Sea of Fog</i>, sekitar ${M.ARTS.wanderer}); ribut dan wap karya J. M. W. Turner; desa karya John Constable (<i>The Hay Wain</i>, ${M.ARTS.hayWain}); <i>Liberty Leading the People</i> (${M.ARTS.liberty}) karya Eugène Delacroix. Komposer meluaskan bentuk klasik untuk meluahkan perasaan dan bangsa: Simfoni Kesembilan Beethoven (${M.ARTS.ninth}), mazurka Poland karya Chopin, opera mitos Jerman karya Wagner, Tchaikovsky. Penulis bertindak balas terhadap revolusi Perancis dan perindustrian: Wordsworth dan Coleridge (<i>Lyrical Ballads</i>, ${M.ARTS.lyrical}), Goethe, Byron (yang meninggal demi kemerdekaan Greece), Percy Shelley, Keats, <i>Frankenstein</i> (${M.ARTS.frankenstein}) karya Mary Shelley, amaran terhadap sains yang tidak terkawal, dan Victor Hugo.</p>
      <p><b>Realisme</b> (sekitar 1840–1880) menyusuli kegagalan 1848 dan kebangkitan sains serta industri: seniman dan penulis berazam menggambarkan kehidupan seadanya, terutamanya kehidupan pekerja dan petani, dan mendedahkan masalah sosial. <i>Stone Breakers</i> (${M.ARTS.stoneBreakers}) karya Gustave Courbet; <i>Gleaners</i> (${M.ARTS.gleaners}) karya Jean-François Millet; karikatur ahli politik dan peguam oleh Honoré Daumier; novel Balzac, Charles Dickens (<i>Hard Times</i>, ${M.ARTS.hardTimes}), George Eliot (Mary Ann Evans), Dostoevsky (<i>Crime and Punishment</i>, ${M.ARTS.crime}), Tolstoy (<i>War and Peace</i>, ${M.ARTS.war}), Thomas Hardy, dan Émile Zola, yang <i>Germinal</i> (${M.ARTS.germinal})nya tentang mogok pelombong arang batu.</p>
      <p><b>Seni moden</b> beralih daripada yang bersifat pewakilan kepada yang subjektif, abstrak dan ekspresif:</p>
      <table class="data">
        <tr><th>aliran</th><th>seniman</th><th>apa yang baharu</th></tr>
        <tr><td>Impresionisme (pameran pertama ${M.ARTS.firstShow})</td><td>Claude Monet, Edgar Degas</td><td>cahaya dan detik yang berlalu, dengan sapuan pantas yang kelihatan, selalunya di luar rumah; namanya berasal daripada ejekan terhadap <i>Impression, Sunrise</i> (${M.ARTS.sunrise}) karya Monet</td></tr>
        <tr><td>Pasca-Impresionisme</td><td>Paul Cézanne, Vincent van Gogh</td><td>struktur dan emosi: bentuk pejal Cézanne, warna berpusar Van Gogh (<i>The Starry Night</i>, ${M.ARTS.starry})</td></tr>
        <tr><td>Fauvisme (${M.ARTS.fauves})</td><td>Henri Matisse</td><td>warna tulen yang tidak semula jadi untuk ekspresi</td></tr>
        <tr><td>Kubisme (dari ${M.ARTS.demoiselles})</td><td>Pablo Picasso, Georges Braque</td><td>objek dipecahkan kepada faset, dilihat dari beberapa sisi serentak</td></tr>
      </table>
      <p>Ramai khalayak percaya seni patut menunjukkan nilai bersama yang dimuliakan seperti keindahan dan patriotisme, lalu berasa terganggu: pengkritik mencemuh golongan Impresionis, dan tayangan perdana <i>Rite of Spring</i> karya Stravinsky di Paris (${M.ARTS.rite}) berakhir dengan kekecohan.</p>
      <p>Rajah ini: empat easel dilukis silih berganti, kanvas Romantik, Realis, Impresionis dan Kubis, ${red('red')} pada setiap satu perkara yang dilukiskannya.</p>`,
    cam: { target: [ST.art, 1.9, 0], az: 0, el: 10, dist: 49 }, lit: 'monet', look: {}, scene: 'art',
    fig: "Empat easel",
  },
  {
    kicker: '7.9', title: "Sebab Akibat dalam Perspektif dan Perkembangan Politik Abad Ke-19", sub: "nasionalisme, empayar dan jalan menuju 1914",
    body: `
      <p class="lede">Menerangkan sebab akibat bermaksud membezakan sebab utama daripada sebab sampingan dan menjejaki kesan sehingga kepada kesan seterusnya. Unit 7 bertanya bagaimana gerakan nasionalis dan imperialis menjejaskan kestabilan Eropah dan dunia: kebanyakannya dengan menggugatnya.</p>
      <table class="data">
        <tr><th>sebab</th><th>kesan</th></tr>
        <tr><td>penindasan golongan liberal dan nasionalis oleh penyelesaian Vienna</td><td>revolusi pada 1820, 1830 dan 1848</td></tr>
        <tr><td>kegagalan 1848; Perang Crimea memecahkan Konsert</td><td>penyatuan melalui Realpolitik: Cavour, Garibaldi, Bismarck</td></tr>
        <tr><td>Jerman yang bersatu dan berindustri</td><td>keseimbangan kuasa baharu; pakatan Bismarck untuk mengasingkan Perancis</td></tr>
        <tr><td>pemecatan Bismarck (1890), angkatan laut Jerman dan <i>Weltpolitik</i></td><td>Pakatan Perancis-Rusia, Entente Cordiale, Entente Tiga</td></tr>
        <tr><td>industri, nasionalisme, Darwinisme Sosial, teknologi baharu</td><td>Imperialisme Baharu; krisis kolonial (Fashoda, Maghribi)</td></tr>
        <tr><td>kemerosotan Uthmaniyyah dan nasionalisme Balkan</td><td>krisis 1878, 1908, 1912–1913, dan Sarajevo, 1914</td></tr>
        <tr><td>Darwin, fizik baharu, Freud, Nietzsche</td><td>keraguan terhadap akal dan pengetahuan objektif: modenisme</td></tr>
      </table>
      <p><b>Menimbang sebab.</b> Nasionalisme membina sekali gus memecahkan negara: ia menyatukan Itali dan Jerman tetapi mengancam Austria-Hungary dan Empayar Uthmaniyyah dengan perpecahan. Imperialisme mengeksport persaingan Eropah tetapi, untuk seketika, juga memberi saluran yang jauh dari Eropah; selepas 1900 krisis di luar negara berbalik kepada pakatan di dalam negara. Sistem pakatan bertujuan mencegah perang; menjelang 1914 ia bermakna pertelingkahan antara Austria-Hungary dan Serbia boleh menarik setiap kuasa besar.</p>
      <p><b>Kesinambungan dan perubahan.</b> Keseimbangan kuasa, monarki dinasti dan diplomasi kuasa besar bertahan dari 1815 hingga 1914; yang berubah ialah kekuatan politik massa, nasionalisme dan kuasa perindustrian di belakangnya.</p>
      <p>Rajah ini ialah abad itu pada satu garisan: setiap peristiwa timbul pada tahunnya dalam barisnya, ${red('red')} bangsa dan penyatuan, ${blue('blue')} pakatan dan empayar, kelabu idea dan seni, dan lengkung menghubungkan sebab dengan kesan.</p>`,
    cam: { target: [ST.cause - 1.2, 0.6, -3.4], az: 0, el: 58, dist: 112 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Abad itu pada satu garisan",
  },
];

const ev = (y, list, f) => { const e = f(y); return e ? `${Math.floor(e.y)}: ${e.text}` : '—'; };
const latest = (pow, s) => { const y = M.afrYear(s.c), r = M.afrLatest(pow, y); return [['year', `${Math.round(y)}`], ['latest', r ? `${r.name} (${r.d0})` : '—']]; };
const step = (side, s) => { const y = M.uniYear(s.c), done = M.STEPS.filter(r => r.side === side && r.d0 <= y); return [['year', `${Math.floor(y)}`], ['latest', done.length ? done[done.length - 1].name : '—']]; };
const bloc = (k, s) => { const y = M.allyYear(s.c); return Object.entries(M.POWERS).filter(([p]) => M.blocOf(p, y) === k).map(([, p]) => p.name).join(', ') || 'none'; };

export const PLATES = {
  italy: { text: "Itali, disatukan di sekeliling Kerajaan Sardinia (Piedmont): Lombardy (1859), kadipaten tengah (1860), selatan yang ditawan Garibaldi serta Marche dan Umbria (1860), Venetia (1866), Rom (1870). Savoy dan Nice diserahkan kepada Perancis pada 1860.", facts: s => step('it', s) },
  germany: { text: "Jerman, disatukan di sekeliling Prusia: Schleswig-Holstein (1864), Hanover dan negeri-negeri utara diilhakkan (1866), Konfederasi Jerman Utara (1867), negeri-negeri selatan dan Alsace-Lorraine (1871).", facts: s => step('de', s) },
  austria: { text: "Empayar Austria: dikalahkan oleh Perancis dan Piedmont pada 1859 dan oleh Prusia pada 1866, ia kehilangan Lombardy dan Venetia serta disingkirkan daripada Jerman; Trentino dan Trieste kekal milik Austria (“Itali yang belum ditebus”).", facts: () => [["Solferino", '1859'], ["Königgrätz", '1866'], ["Kompromi", `${M.NATS.ausgleich}`]] },
  uniplaces: { text: "Turin, ibu negara Piedmont; Marsala, tempat Seribu Sukarelawan mendarat; Rom; Berlin; Königgrätz (1866); Sedan, tempat Napoleon III menyerah (1870).", facts: s => [['latest', ev(M.uniYear(s.c), M.UNI_EVENTS, M.uniEvent)]] },
  triple: { text: "Jerman dan sekutunya: Liga Tiga Maharaja Bismarck (1873), Pakatan Dwi (1879), Pakatan Tiga (1882) dan Perjanjian Reinsurans (1887); selepas 1890 Pakatan Tiga antara Jerman, Austria-Hungary dan Itali.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["bersekutu dengan Jerman", bloc('red', s)]] },
  entente: { text: "Entente: Pakatan Perancis-Rusia (1894), Entente Cordiale (1904), Konvensyen Anglo-Rusia (1907).", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ["Entente", bloc('blue', s)]] },
  isolated: { text: "Kuasa tanpa rakan: Perancis, diasingkan oleh Bismarck sehingga 1894; Britain, dalam “pengasingan yang megah” sehingga 1904; Rusia, dilepaskan pada 1890.", facts: s => [['year', `${Math.floor(M.allyYear(s.c))}`], ['isolated', bloc('dark', s)]] },
  crises: { text: "Kongres Berlin (1878), krisis Maghribi pertama di Tangier (1905), pengilhakan Bosnia (1908), Perang Balkan (1912–1913) dan pembunuhan di Sarajevo (1914).", facts: s => [['latest', ev(M.allyYear(s.c), M.ALLY_EVENTS, M.allyEvent)]] },
  austria15: { text: "Empayar Austria pada 1815: orang Jerman, Magyar, Czech, Poland, Itali, Slav Selatan dan lain-lain di bawah satu dinasti, sebab itu Metternich paling takutkan nasionalisme.", facts: () => [['chancellor', "Metternich, hingga 1848"], ["Dekri Carlsbad", `${M.VIENNA.carlsbad}`]] },
  greatpowers: { text: "Kuasa besar lain dalam Konsert itu: Britain, Perancis (diterima semula pada 1818), Prusia dan Rusia.", facts: () => [["Kongres Vienna", `${M.VIENNA.from}–${M.VIENNA.to}`]] },
  ottoman: { text: "Empayar Uthmaniyyah, yang merosot: Greece memperoleh kemerdekaan pada 1830, Serbia dan kerajaan-kerajaan Romania memperoleh autonomi; kelemahannya, “Persoalan Timur,” menarik kuasa-kuasa besar masuk campur.", facts: () => [['Greece', "merdeka 1830"]] },
  revolts: { text: "Pemberontakan menentang susunan Vienna: 1820–1825 (Sepanyol, Naples, Greece, Dekabris), 1830 (Paris, Brussels, Warsaw), 1848–1849 (di seluruh Eropah Tengah).", facts: s => { const r = M.ctxEvent(M.ctxYear(s.c)); return r ? [[`${Math.floor(r.y)}`, r.name], ['', r.text]] : [['from', `${M.CTX.from}`]]; } },
  crimea: { text: `Perang Crimea (${M.CRIMEA.from}–${M.CRIMEA.to}): Rusia menentang Uthmaniyyah, Britain dan Perancis, serta Piedmont dari ${M.CRIMEA.piedmont}; Sevastopol jatuh selepas pengepungan yang panjang. Perang ini menamatkan Konsert Eropah.`, facts: () => [['treaty', M.CRIMEA.treaty]] },
  romantic: { text: "Nasionalisme romantik: bangsa sebagai roh yang hidup, ditemui dalam dongeng, lagu dan bahasa rakyat. Ucapan Fichte (1807–1808); dongeng Grimm (1812).", facts: () => [["Grimm", `${M.NATS.grimm}`]] },
  liberal: { text: "Nasionalisme liberal: bangsa bebas di bawah perlembagaan, dengan parlimen yang dipilih dan hak. Mazzini menubuhkan Young Italy pada 1831.", facts: () => [["Young Italy", `${M.NATS.mazzini}`]] },
  state: { text: "Nasionalisme konservatif: Napoleon III, Cavour dan Bismarck menggunakan plebisit, pilihan raya dan perang untuk mengukuhkan negara, menggabungkan negeri kecil di bawah satu mahkota.", facts: () => [['Italy', `${M.ITALY.kingdom}`], ['Germany', `${M.GERMANY.empire}`]] },
  racial: { text: "Nasionalisme perkauman dan cauvinisme: bangsa sebagai ras dengan musuh dalam negara; anti-Semitisme baharu Stoecker dan Lueger; kes Dreyfus (1894–1906).", facts: () => [["Dreyfus disabitkan", `${M.NATS.dreyfus}`], ['“J’accuse…!”', `${M.NATS.zola}`]] },
  zion: { text: "Zionisme: nasionalisme Yahudi, sebagai jawapan kepada anti-Semitisme. Negara Yahudi karya Herzl (1896); Kongres Zionis Pertama di Basel (1897).", facts: () => [["Negara Yahudi", `${M.NATS.herzl}`], ["Basel", `${M.NATS.basel}`]] },
  langs: { text: "Bahasa Austria-Hungary dalam banci 1910, peratus daripada seluruh penduduknya. Kompromi 1867 berkongsi kuasa antara penutur bahasa Jerman dan Hungary, bersama-sama kurang daripada separuh.", facts: () => M.AH1910.langs.slice(0, 5).map(([k]) => [k, `${lang(k)}%`]) },
  tree: { text: "Pokok Darwin: setiap spesies diturunkan, dengan pengubahsuaian, daripada nenek moyang bersama; pilihan semula jadi mengekalkan variasi yang sesuai dengan setiap persekitaran.", facts: () => [["lakaran buku nota", `${M.TREE.notebook}`], ["Origin", `${M.TREE.origin}`]] },
  lineage: { text: "Satu garis keturunan, daripada nenek moyang bersama kepada satu spesies yang masih hidup. The Descent of Man (1871) meletakkan manusia dalam pokok yang sama.", facts: () => [["Descent of Man", `${M.TREE.descent}`]] },
  extinct: { text: "Garis yang pupus: kebanyakan spesies yang pernah hidup telah pupus, diketahui daripada fosil.", facts: () => [['evidence', "fosil, pembiakan, geografi spesies"]] },
  origin: { text: "On the Origin of Species (1859): pilihan semula jadi, dengan bukti daripada fosil, pembiakan dan Galápagos.", facts: () => [["Beagle", `${M.TREE.beagle[0]}–${M.TREE.beagle[1]}`], ["bersama Wallace", `${M.TREE.wallace}`]] },
  spencer: { text: "Darwinisme Sosial: “survival of the fittest” Herbert Spencer, diterapkan kepada kelas, negara dan ras; eugenik Galton.", facts: () => [["Spencer", `${M.TREE.spencer}`], ['eugenics', `${M.TREE.galton}`]] },
  orrery: { text: "Alam semesta mekanisme jam: hukum Newton, ruang dan masa mutlak, seperti yang dipercayai golongan positivis. Kuanta (1900) dan relativiti (1905) menggugatnya.", facts: s => { const d = M.ideaNow(M.modYear(s.c)); return [['year', `${Math.floor(M.modYear(s.c))}`], ['latest', d ? `${d.who}` : '—']]; } },
  mind: { text: "Minda Freud, dalam gambaran biasa tentangnya: yang sedar sedikit di atas permukaan, yang tidak sedar, keinginan dan ingatan, kebanyakannya di bawah.", facts: () => [["The Interpretation of Dreams", "1900 (diterbitkan lewat 1899)"]] },
  ideas: { text: "Daripada kepastian kepada keraguan: Comte, Darwin dan Marx; kemudian Nietzsche, Freud, Planck, Einstein, Bergson dan Sorel.", facts: () => M.IDEAS.map(d => [`${Math.floor(d.y)}`, d.who]) },
  britain: { text: "Empayar Afrika Britain: Mesir (diduduki 1882) dan Sudan, Afrika Timur, Cape dan republik Boer, Rhodesia, serta Nigeria, Gold Coast, Sierra Leone dan Gambia.", facts: s => latest('br', s) },
  france: { text: "Milik Perancis: Algeria (dari 1830), Tunisia dan Maghribi; Afrika Barat dan Khatulistiwa Perancis; Madagascar.", facts: s => latest('fr', s) },
  others: { text: "Kuasa-kuasa lain: Negara Bebas Congo milik Leopold II (milik Belgium dari 1908); Togo, Kamerun, Afrika Barat Daya dan Afrika Timur milik Jerman; Angola, Mozambique dan Guinea milik Portugal; Eritrea, Somaliland dan Libya milik Itali; Sahara dan Guinea milik Sepanyol.", facts: s => latest('ot', s) },
  independent: { text: "Ethiopia dan Liberia, dua negara Afrika yang masih merdeka pada 1914. Ethiopia mengalahkan Itali di Adwa pada 1896.", facts: () => [["Adwa", '1896'], ["Liberia", "merdeka 1847"]] },
  afrplaces: { text: "Terusan Suez (1869); Adwa (1896); Omdurman (1898), tempat mesingan menumpaskan tentera Mahdi; Fashoda (1898), tempat Britain dan Perancis berdepan.", facts: s => [['latest', ev(M.afrYear(s.c), M.AFR_EVENTS, M.afrEvent)]] },
  britemp: { text: "Empayar British pada 1914: India, dominion (Kanada, Australia, New Zealand, Afrika Selatan), dan tanah jajahan di seluruh Afrika dan Asia.", facts: () => [["India", "Pemerintahan Mahkota dari 1858"]] },
  fremp: { text: "Empayar Perancis pada 1914: Afrika Utara dan Barat, Afrika Khatulistiwa, Madagascar dan Indochina, yang kedua terbesar.", facts: () => [["Indochina", '1887']] },
  otemp: { text: "Empayar Eropah yang lain: Congo Belgium; Afrika Jerman dan New Guinea; Hindia Timur Belanda; Angola dan Mozambique Portugal; Libya, Eritrea dan Somalia Itali; Sahara Sepanyol.", facts: () => [["Hindia Timur Belanda", "yang terkaya antara mereka"]] },
  europe14: { text: "Kuasa-kuasa imperial Eropah di tanah air mereka.", facts: () => [["bahagian tanah dunia", `${share(1914)}% (termasuk benua Amerika)`]] },
  answers: { text: "Reaksi terhadap empayar: pemberontakan (Sepoy, Zulu, Boxer), mengalahkan penceroboh (Adwa), pemodenan (Jepun Meiji) dan nasionalisme (Kongres Kebangsaan India).", facts: s => { const a = M.answerNow(M.empYear(s.c)); return a ? [[`${a.y}`, a.name], ['', a.text]] : [['from', `${M.EMP.from}`]]; } },
  crises7: { text: "Krisis antara kuasa-kuasa besar kerana empayar: Fashoda (1898), Tangier (1905), Agadir (1911).", facts: () => M.ANSWERS.filter(a => a.kind === 'crisis').map(a => [a.name, `${a.y}`]) },
  friedrich: { text: "Romantisisme: pengembara tunggal Friedrich di atas lautan kabus, alam yang luas dan individu yang kecil.", facts: () => [['when', M.EASELS[0].when]] },
  millet: { text: "Realisme: Gleaners (1857) karya Millet, tiga wanita miskin memungut apa yang ditinggalkan oleh tuaian.", facts: () => [['when', M.EASELS[1].when]] },
  monet: { text: "Impresionisme: Impression, Sunrise (1872) karya Monet, pelabuhan Le Havre dalam sapuan warna yang pantas; lukisan ini memberi aliran itu namanya.", facts: () => [["pameran pertama", `${M.ARTS.firstShow}`]] },
  picasso: { text: "Kubisme: figura dipecahkan kepada faset, dilihat dari beberapa sisi serentak.", facts: () => [["Les Demoiselles d’Avignon", `${M.ARTS.demoiselles}`]] },
  line: { text: `Abad itu pada satu garisan, ${M.CAUSE.from}–${M.CAUSE.to}.`, facts: s => [['year', `${Math.floor(M.causeYear(s.c))}`]] },
  row0: { text: "Bangsa dan penyatuan: Vienna, revolusi, Perang Crimea, penyatuan, Balkan.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [`${e.y}`, e.name]) },
  row1: { text: "Pakatan dan empayar: blok-blok, Persidangan Berlin, krisis kolonial.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [`${e.y}`, e.name]) },
  row2: { text: "Idea dan seni: Darwin, Spencer, golongan Impresionis, Freud dan Planck.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [`${e.y}`, e.name]) },
  causes: { text: "Setiap lengkung menghubungkan sebab dengan kesannya: Vienna dengan revolusi dan Perang Crimea, Perang Crimea dengan penyatuan, Jerman dengan pakatan dan Persidangan Berlin, Fashoda dengan Entente, Bosnia dengan Perang Balkan dan Sarajevo.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, e.name]) },
};
