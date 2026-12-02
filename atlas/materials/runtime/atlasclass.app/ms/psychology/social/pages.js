// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js; made-up examples are labelled as such.
import * as M from './model.js';
import { ST } from './world.js';

const pc = x => `${Math.round(100 * x)}%`;
const pc1 = x => `${(100 * x).toFixed(1)}%`;
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const sg = x => `${x > 0 ? '+' : x < 0 ? '−' : ''}${Math.abs(x).toFixed(2)}`;
const A = M.ASCH, L = M.MIL, F = M.FC;
const fc = k => F.rows.find(r => r.key === k);

export const PAGES = [
  {
    kicker: "Bab 4", title: "Psikologi sosial dan personaliti", sub: "situasi, sikap, personaliti, motivasi dan emosi",
    body: `
      <p class="lede">Psikologi sosial mengkaji bagaimana kita menerangkan, menilai dan mempengaruhi satu sama lain, dan bagaimana situasi yang kita berada membentuk apa yang kita lakukan. Psikologi personaliti bertanya soalan yang bertentangan: apakah yang kekal sama pada seseorang dari satu situasi ke situasi seterusnya?</p>
      <p>Rajah menunjukkan pertembungan paling terkenal antara kedua-duanya. Tujuh orang menilai garis mana antara tiga garis yang sepadan dengan garis keempat. Enam orang ialah pelakon, disuruh memberikan jawapan salah yang sama; peserta sebenar yang seorang itu menjawab keenam. Bersendirian, orang hampir selalu menjawab dengan betul. Bersama kumpulan, kira-kira satu pertiga jawapan mengikut kumpulan.</p>
      <p>Bab ini merangkumi, mengikut susunan: bagaimana kita menerangkan tingkah laku (atribusi) dan mempersepsi orang; bagaimana sikap terbentuk dan berubah; konformiti, kepatuhan dan tingkah laku dalam kumpulan; teori personaliti psikodinamik, humanistik, kognitif sosial dan sifat; motivasi; dan emosi.</p>
      <p>Peperiksaan AP memberikan unit ini 15–25% daripada pemberatnya. Kebanyakan soalan menerangkan satu senario dan bertanya konsep mana yang ditunjukkannya, atau menerangkan satu kajian dan bertanya tentang reka bentuk dan hasilnya.</p>`,
    cam: { target: [ST.asch - 0.4, 2.6, 0], az: -18, el: 12, dist: 51 }, lit: 'subject', look: {}, scene: 'asch',
    fig: "Seorang melawan kumpulan",
  },
  {
    kicker: '4.1', title: "Atribusi: individu atau situasi?", sub: "punca disposisi dan situasi, serta bias dalam memilihnya",
    body: `
      <p class="lede"><b>Teori atribusi</b> (Fritz Heider) menerangkan cara kita menjelaskan tingkah laku: melalui individu, atau melalui situasi.</p>
      <ul>
        <li>Atribusi <b>disposisi</b> (dalaman) meletakkan punca pada individu: sifat, keupayaan, usaha, sikap.</li>
        <li>Atribusi <b>situasi</b> (luaran) meletakkannya pada keadaan sekeliling: nasib, orang lain, tugasan, persekitaran.</li>
      </ul>
      <p>Kita tidak menimbang kedua-duanya dengan adil. Dalam rajah, tersandung yang sama dijelaskan dua kali. Apabila memerhati orang lain, pemerhati memberatkan sebelah individu pada neraca; apabila menjelaskan tersandungnya sendiri, pelaku memberatkan sebelah situasi.</p>
      <ul>
        <li><b>Ralat atribusi asas</b>: apabila menjelaskan tingkah laku orang lain, kita melebihkan disposisi dan mengurangkan peranan situasi. Dalam satu kajian klasik (Jones dan Harris, 1967), pembaca menilai bahawa penulis esei pro-Castro menyokong Castro walaupun diberitahu bahawa pihak yang disokong itu ditetapkan kepada penulis.</li>
        <li><b>Bias pelaku–pemerhati</b>: kita menjelaskan tindakan sendiri melalui situasi (kerana kita dapat melihatnya) dan tindakan orang lain melalui disposisi mereka (kerana kita melihat mereka, bukan situasi mereka).</li>
        <li><b>Bias berkepentingan diri</b>: kita mengambil pujian atas kejayaan (‘saya belajar bersungguh-sungguh’) dan menyalahkan situasi atas kegagalan (‘ujian itu tidak adil’), serta cenderung menganggap diri lebih baik daripada purata.</li>
      </ul>
      <p>Ralat atribusi asas cenderung lebih kuat dalam budaya individualistik yang menekankan individu; orang dalam budaya kolektivistik lebih memberi perhatian kepada situasi dan peranan.</p>`,
    cam: { target: [ST.attrib, 2.8, 0], az: -8, el: 10, dist: 40 }, lit: 'person', look: {}, scene: 'attrib',
    fig: "Menimbang individu dan situasi",
  },
  {
    kicker: '4.1', title: "Gaya penjelasan dan lokus kawalan", sub: "cara orang lazimnya menjelaskan apa yang berlaku kepada mereka",
    body: `
      <p class="lede">Orang menunjukkan corak yang boleh diramal dalam cara mereka menerangkan peristiwa baik dan buruk dalam hidup mereka sendiri dan hidup orang lain: <b>gaya penerangan</b> mereka, optimistik atau pesimistik. Perbezaan itu meramalkan cara mereka mengatasi masalah.</p>
      <p><b>Gaya penerangan</b> (Martin Seligman) mengelaskan penerangan tentang sesuatu peristiwa buruk mengikut tiga dimensi, ditunjukkan dalam rajah:</p>
      ${tbl(['dimension', 'pessimistic', 'optimistic'], M.STYLE.map(d => [d.key, d.bad, d.good]))}
      <p>Seorang pelajar yang gagal dalam ujian dan berkata ‘Saya bodoh, saya takkan faham perkara ini, dan saya lemah dalam sekolah secara umum’ mempunyai <b>gaya penerangan pesimistik</b>: dalaman, stabil, global. Pelajar yang berkata ‘Saya tidak belajar cukup untuk ujian ini, untuk unit ini’ mempunyai gaya <b>optimistik</b>. Gaya pesimistik dikaitkan dengan berputus asa (ketidakberdayaan yang dipelajari) dan kemurungan; gaya optimistik dengan ketabahan dan kesihatan yang lebih baik.</p>
      <p><b>Lokus kawalan</b> (Julian Rotter) ialah kepercayaan tentang siapa yang mengawal hasil:</p>
      <ul>
        <li><b>lokus dalaman</b>: hasil bergantung pada usaha dan pilihan saya sendiri;</li>
        <li><b>lokus luaran</b>: hasil bergantung pada nasib, takdir atau orang lain yang berkuasa.</li>
      </ul>
      <p>Orang yang mempunyai lokus dalaman cenderung mencapai lebih banyak, mengatasi tekanan dengan lebih baik dan menjaga kesihatan dengan lebih baik. Perhatikan perbezaannya: lokus kawalan ialah kepercayaan umum tentang kawalan; gaya penerangan ialah cara seseorang menerangkan peristiwa tertentu, terutamanya yang buruk.</p>`,
    cam: { target: [ST.locus + 0.6, 2.9, 0], az: 0, el: 6, dist: 43 }, lit: 'explain', look: {}, scene: 'locus',
    fig: "Tiga cara menjelaskan kegagalan",
  },
  {
    kicker: '4.1', title: "Persepsi orang", sub: "pendedahan semata-mata, ramalan yang menjadi kenyataan, perbandingan sosial",
    body: `
      <p class="lede">Cara kita mempersepsi orang, termasuk diri sendiri, bergantung pada kebiasaan, jangkaan dan dengan siapa kita membandingkan diri.</p>
      <ul>
        <li><b>Kesan pendedahan semata-mata</b> (Robert Zajonc): pendedahan berulang kepada sesuatu rangsangan meningkatkan rasa suka terhadapnya. Wajah, perkataan dan lagu yang tidak dikenali dinilai lebih menyenangkan selepas dilihat atau didengar beberapa kali.</li>
        <li><b>Ramalan yang menjadi kenyataan</b>: jangkaan membawa kepada tingkah laku yang menjadikannya benar. Rosenthal dan Jacobson (1968) memberitahu guru bahawa pelajar tertentu, yang sebenarnya dipilih secara rawak, akan berkembang pesat dari segi intelek; pelajar itu, terutamanya di darjah awal, memperoleh peningkatan yang lebih besar dalam ujian IQ pada akhir tahun. Jangkaan guru mengubah cara mereka melayan pelajar.</li>
        <li><b>Perbandingan sosial</b> (Leon Festinger): kita menilai keupayaan dan pendapat sendiri dengan membandingkannya dengan orang lain. <b>Perbandingan sosial ke atas</b> (dengan mereka yang lebih berada) boleh memotivasikan atau mengecewakan; <b>perbandingan sosial ke bawah</b> (dengan mereka yang kurang berada) melindungi harga diri.</li>
        <li><b>Deprivasi relatif</b>: perasaan berada dalam keadaan lebih teruk daripada mereka yang kita bandingkan diri dengannya, walau apa pun keadaan sebenar kita.</li>
      </ul>
      <p>Dalam rajah (nombor rekaan), gaji anda kekal $${M.COMP.you}k setahun sepanjang masa. Berbanding kumpulan perbandingan yang puratanya $${M.mean(M.COMP.down)}k, anda berasa senang; berbanding kumpulan yang puratanya $${Math.round(M.mean(M.COMP.up))}k, gaji yang sama terasa seperti kerugian.</p>`,
    cam: { target: [ST.compare, 2.8, 0], az: -16, el: 14, dist: 43 }, lit: 'others', look: {}, scene: 'compare',
    fig: "Gaji yang sama, dua perbandingan",
  },
  {
    kicker: '4.2', title: "Stereotaip, prejudis dan diskriminasi", sub: "berfikir, merasa dan bertindak terhadap kumpulan",
    body: `
      <p class="lede">Sikap terhadap kumpulan mempunyai tiga bahagian: apa yang kita percayai, apa yang kita rasai dan apa yang kita lakukan.</p>
      <ul>
        <li><b>Stereotaip</b> ialah kepercayaan umum tentang sekumpulan orang (kognitif). Stereotaip boleh mengurangkan beban kognitif semasa membuat pertimbangan; ia boleh menjadi punca atau akibat persepsi dan pengalaman yang berat sebelah, dan sering menjadi asas prejudis dan diskriminasi.</li>
        <li><b>Prejudis</b> ialah sikap yang tidak wajar, biasanya negatif, terhadap sesuatu kumpulan dan ahlinya (afektif).</li>
        <li><b>Diskriminasi</b> ialah tingkah laku negatif yang tidak wajar terhadap sesuatu kumpulan atau ahlinya (tingkah laku).</li>
      </ul>
      <p>Sikap boleh <b>eksplisit</b> (sedar, boleh dilaporkan) atau <b>implisit</b>: dipegang tanpa menyedarinya, atau tanpa mengakuinya. Bias di bawah dikaji sebagai penilaian negatif implisit terhadap orang lain. Sikap implisit diukur secara tidak langsung, misalnya melalui seberapa cepat orang menggandingkan kumpulan dengan perkataan baik atau buruk (Ujian Perkaitan Implisit).</p>
      <p>Beberapa bias mengekalkan prejudis:</p>
      <ul>
        <li><b>Bias dalam kumpulan</b>: memihak kepada kumpulan sendiri (‘kita’) berbanding yang lain (‘mereka’), walaupun kumpulan itu dibentuk sewenang-wenangnya.</li>
        <li><b>Bias keseragaman luar kumpulan</b>: melihat ahli kumpulan lain lebih serupa antara satu sama lain berbanding ahli kumpulan sendiri. Dalam rajah, luar kumpulan sama pelbagai seperti dalam kumpulan, tetapi dilihat sebagai serupa semuanya.</li>
        <li><b>Etnosentrisme</b>: menilai budaya lain mengikut piawaian budaya sendiri, dan melihat budaya sendiri sebagai lebih unggul.</li>
        <li><b>Fenomena dunia adil</b>: kepercayaan bahawa dunia ini adil, jadi orang mendapat apa yang layak diterima; ia membawa kepada menyalahkan mangsa atas nasib malang mereka.</li>
      </ul>
      <p>Stereotaip juga berterusan melalui <b>bias pengesahan</b> (memerhatikan apa yang sepadan) dan <b>ketekalan kepercayaan</b> (mengekalkan kepercayaan selepas asasnya dinafikan).</p>`,
    cam: { target: [ST.groups, 1.2, 0], az: -6, el: 28, dist: 40 }, lit: 'outgroup', look: {}, scene: 'groups',
    fig: "“Mereka semua serupa”",
  },
  {
    kicker: '4.2', title: "Disonans kognitif", sub: "apabila tindakan dan sikap bercanggah, sikap sering berubah",
    body: `
      <p class="lede">Sikap membimbing tingkah laku, tetapi tingkah laku juga membentuk sikap. <b>Teori disonans kognitif</b> (Leon Festinger) menyatakan bahawa kita berasa tegang apabila dua fikiran kita, atau satu fikiran dan satu tindakan, tidak selaras, dan kita bertindak untuk mengurangkannya, selalunya dengan mengubah sikap.</p>
      <p><b>Festinger dan Carlsmith (1959).</b> Pelajar lelaki Stanford menghabiskan satu jam melakukan tugasan yang membosankan: memuatkan gelendong ke dulang, memutar pasak suku pusingan pada satu masa. Kemudian kebanyakan mereka dibayar sama ada $1 atau $20 untuk memberitahu peserta seterusnya (seorang konfederat) bahawa tugasan itu menyeronokkan. Kumpulan kawalan melakukan tugasan tetapi tidak memberitahu sesiapa apa-apa. Selepas itu, semua orang menilai betapa menyeronokkannya tugasan itu, daripada −5 hingga +5:</p>
      ${tbl(['condition', 'rating'], F.rows.map(r => [r.paid ? `dibayar ${r.name} untuk berbohong` : "kawalan (tidak berbohong)", sg(r.rating)]))}
      <p>Kumpulan $20 mempunyai <b>justifikasi luaran</b> yang mencukupi untuk pembohongan itu: ‘Saya melakukannya kerana wang.’ Penilaian mereka (${sg(fc('twenty').rating)}) kekal hampir dengan penilaian kumpulan kawalan (${sg(fc('control').rating)}). Kumpulan $1 tidak mempunyai justifikasi yang cukup: untuk menyelaraskan kata-kata dan kepercayaan mereka, mereka mula percaya bahawa tugasan itu agak menyeronokkan (${sg(fc('one').rating)}). <b>Ganjaran yang lebih kecil menghasilkan perubahan sikap yang lebih besar.</b></p>
      <p>Disonans dikurangkan dengan mengubah sikap, mengubah tingkah laku, atau menambah justifikasi (‘semua orang buat begitu’). Ini menjelaskan mengapa orang menghargai apa yang mereka derita untuk dapatkan, dan mengapa, selepas membuat pilihan yang sukar, mereka menilai pilihan yang dipilih lebih tinggi.</p>`,
    cam: { target: [ST.dissonance, 3.9, 0], az: -8, el: 6, dist: 34 }, lit: 'one', look: {}, scene: 'dissonance',
    fig: "Ganjaran kecil, perubahan besar",
  },
  {
    kicker: '4.3', title: "Pujukan", sub: "model kebarangkalian penghuraian, dan cara mendapatkan persetujuan",
    body: `
      <p class="lede"><b>Pemujukan</b> ialah penggunaan teknik untuk meyakinkan diri sendiri atau orang lain tentang idea, tindakan atau kepercayaan tertentu. Ia bergantung pada laluan yang diambil oleh sesuatu mesej dan cara ia dipersembahkan.</p>
      <p><b>Model kebarangkalian elaborasi</b> (Richard Petty dan John Cacioppo) mengatakan bahawa sesuatu mesej memujuk melalui salah satu daripada dua laluan, bergantung pada seberapa banyak khalayak memikirkannya.</p>
      <ul>
        <li><b>Laluan pusat</b>: apabila orang bermotivasi dan mampu memikirkan mesej itu, mereka menimbang hujahnya. Hujah yang kukuh menghasilkan perubahan sikap yang tahan lama, menentang hujah balas dan meramalkan tingkah laku.</li>
        <li><b>Laluan pinggir</b>: apabila mereka terganggu, tidak berminat atau tidak mampu, mereka bertindak balas terhadap petunjuk: penutur yang menarik atau terkenal, nada yang yakin, jumlah hujah yang banyak. Perubahannya lebih cepat tetapi lebih sementara.</li>
      </ul>
      <p>Dalam rajah, mesej merah berhenti pada setiap get (adakah khalayak bermotivasi? mampu? adakah hujahnya kukuh?) dan membina perubahan yang berkekalan; mesej biru melepasi petunjuk dan perubahannya pudar.</p>
      <p><b>Kesan halo</b> ialah contoh laluan pinggir: satu sifat baik, seperti daya tarikan, mewarnai pertimbangan kita terhadap orang lain, seperti kejujuran atau kecekapan.</p>
      <p>Dua teknik untuk memperoleh pematuhan:</p>
      <ul>
        <li><b>Kaki di pintu</b>: dapatkan persetujuan terhadap permintaan kecil dahulu; permintaan yang lebih besar kemudian lebih berkemungkinan diterima.</li>
        <li><b>Pintu di muka</b>: buat permintaan besar yang akan ditolak, kemudian yang lebih kecil, yang kini kelihatan seperti konsesi yang harus dibalas.</li>
      </ul>`,
    cam: { target: [ST.elm, 1.0, 0], az: -10, el: 32, dist: 46 }, lit: 'arg', look: {}, scene: 'elm',
    fig: "Dua laluan kepada pujukan",
  },
  {
    kicker: '4.3', title: "Konformiti", sub: "garis Asch, dan sebab orang mengikut",
    body: `
      <p class="lede"><b>Konformiti</b> ialah menyesuaikan tingkah laku atau pemikiran kita dengan piawaian kumpulan.</p>
      <p><b>Solomon Asch</b> (1950-an) mendudukkan seorang peserta di meja bersama orang lain yang disangkanya juga peserta; semua kecuali dia ialah konfederat. Pada setiap percubaan semua orang menyebut dengan kuat yang manakah antara tiga garisan sepadan dengan garisan piawai. Pada ${A.critical} daripada ${A.trials} percubaan, para konfederat semuanya memberi jawapan salah yang sama.</p>
      <ul>
        <li>Bersendirian, orang membuat kesilapan pada kurang daripada ${pc(A.alone)} pertimbangan ini.</li>
        <li>Bersama kumpulan, ${pc1(A.conform)} jawapan pada percubaan kritikal menyebelahi majoriti yang salah.</li>
        <li>Kira-kira ${pc(A.once)} peserta menyesuaikan diri sekurang-kurangnya sekali; kira-kira ${pc(A.never)} tidak pernah berbuat demikian.</li>
      </ul>
      <p>Konformiti meningkat dengan saiz majoriti sebulat suara sehingga kira-kira tiga atau empat, kemudian mendatar; seorang lagi yang memberi jawapan betul menurunkannya dengan mendadak. Ia lebih tinggi apabila jawapan diberi dengan kuat berbanding secara bertulis.</p>
      <p><b>Teori pengaruh sosial</b> mencadangkan bahawa tekanan sosial untuk berkelakuan atau berfikir dengan cara tertentu terdiri daripada dua jenis:</p>
      <ul>
        <li><b>Pengaruh sosial normatif</b>: mengikut supaya disukai dan diterima, atau untuk mengelakkan penolakan. Peserta Asch kebanyakannya tahu jawapan yang betul.</li>
        <li><b>Pengaruh sosial bermaklumat</b>: menerima pendapat orang lain sebagai bukti tentang realiti. Ia paling kuat apabila keadaan tidak jelas, seperti dalam kajian Muzafer Sherif, apabila kumpulan menumpu kepada anggaran bersama tentang sejauh mana titik cahaya pegun dalam bilik gelap kelihatan bergerak.</li>
      </ul>
      <p><b>Norma sosial</b>, peraturan bersama untuk tingkah laku yang dijangka, membimbing kedua-duanya. Konformiti dalam kajian jenis Asch cenderung lebih tinggi dalam budaya kolektivis berbanding budaya individualis.</p>`,
    cam: { target: [ST.asch, 2.8, 0], az: 10, el: 10, dist: 42 }, lit: 'group', look: {}, scene: 'asch',
    fig: "Garis mana yang sepadan?",
  },
  {
    kicker: '4.3', title: "Kepatuhan", sub: "penjana kejutan Milgram",
    body: `
      <p class="lede"><b>Kepatuhan</b> ialah mengikut perintah pihak berkuasa. Stanley Milgram bertanya sejauh mana orang biasa sanggup pergi.</p>
      <p><b>Milgram (1963).</b> ${L.n} lelaki berumur 20 hingga 50 tahun dari kawasan New Haven menjawab iklan untuk kajian tentang ingatan di Yale. Undian yang diatur menjadikan setiap seorang ‘guru’; ‘pelajar’ ialah seorang konfederat yang diikat pada kerusi di bilik sebelah. Bagi setiap jawapan salah, guru perlu memberikan kejutan yang lebih kuat daripada sebuah penjana dengan ${M.MIL_SW} suis, dari ${L.step} hingga ${L.max} volt dalam langkah ${L.step} volt, berlabel daripada ‘${L.bands[0]}’ hingga ‘${L.bands[L.bands.length - 2]}’ dan ‘${L.bands[L.bands.length - 1]}’. Tiada kejutan sebenar diberikan. Apabila guru teragak-agak, penguji menggunakan satu siri gesaan tetap untuk meneruskan.</p>
      ${tbl(['volts', "berhenti di sini", "masih patuh"], L.stops.map(([v, k]) => [v, k, M.milLeft(v)]).concat([[`${L.max}`, '—', M.MIL_FULL]]))}
      <p>Kesemua ${L.n} orang pergi sekurang-kurangnya ${L.stops[0][0]} volt, apabila pelajar mengetuk dinding. ${M.MIL_DEFY} berhenti antara ${L.stops[0][0]} dan ${L.stops[L.stops.length - 1][0]} volt; ${M.MIL_FULL} daripada ${L.n} (${pc(M.MIL_FULL / L.n)}) patuh hingga suis terakhir, ${L.max} volt. Ramai berpeluh, menggeletar dan membantah, tetapi terus melakukannya.</p>
      <p>Dalam variasi kemudian, kepatuhan menurun apabila pelajar berada dalam bilik yang sama, apabila penguji memberi arahan melalui telefon, dan apabila ‘guru’ lain enggan; ia kekal tinggi apabila pihak berkuasa berada dekat dan kelihatan sah.</p>
      <p>Penipuan dalam kajian ini dan tekanan yang disebabkannya membantu membentuk peraturan etika hari ini: persetujuan termaklum, hak untuk menarik diri, taklimat selepas kajian dan semakan oleh lembaga semakan institusi.</p>`,
    cam: { target: [ST.milgram, 2.6, 0], az: -6, el: 6, dist: 53 }, lit: 'obey', look: {}, scene: 'milgram',
    fig: "Sejauh mana mereka pergi",
  },
  {
    kicker: '4.3', title: "Orang lain dalam bilik", sub: "fasilitasi sosial, kemalasan sosial, deindividuasi dan kesan pemerhati",
    body: `
      <p class="lede">Kehadiran orang lain semata-mata mengubah betapa gigih kita berusaha, bagaimana kita bertingkah laku dan sama ada kita membantu.</p>
      <ul>
        <li><b>Fasilitasi sosial</b>: kehadiran orang lain meningkatkan pembangkitan, yang memperbaik prestasi dalam tugasan mudah atau yang sudah dikuasai dan menjejaskannya dalam tugasan sukar atau baharu (Robert Zajonc). Norman Triplett (1898) mendapati penunggang basikal mengayuh lebih laju bersama orang lain berbanding bersendirian.</li>
        <li><b>Kemalasan sosial</b>: orang mengerahkan usaha yang kurang apabila bekerja dalam kumpulan ke arah matlamat bersama berbanding bersendirian, apabila sumbangan sendiri tidak dapat dikenal pasti.</li>
        <li><b>Deindividuasi</b>: hilangnya kesedaran diri dan kawalan diri dalam kumpulan yang membawa pembangkitan dan sifat tanpa nama, seperti dalam orang ramai dan dalam talian.</li>
      </ul>
      <p><b>Kesan pemerhati</b>: seseorang kurang cenderung membantu dalam kecemasan apabila orang lain hadir. Puncanya ialah <b>penyebaran tanggungjawab</b>: setiap orang menganggap orang lain akan bertindak.</p>
      <p><b>Darley dan Latané (1968)</b> meminta pelajar berbual melalui interkom, masing-masing di bilik berasingan. Satu suara, rakaman, mula mengalami sawan. Peserta percaya kumpulan perbincangan itu mempunyai dua orang (peserta dan mangsa), tiga atau enam orang:</p>
      ${tbl(["orang lain mendengar", "membantu sebelum sawan tamat"], M.BYS.map(b => [b.others ? `${b.others}` : 'none', pc(b.helped)]))}
      <p>Untuk membantu, seorang pemerhati mesti menyedari peristiwa itu, mentafsirkannya sebagai kecemasan, memikul tanggungjawab, kemudian memutuskan cara membantu dan bertindak. Ketenangan orang lain boleh melambatkan langkah kedua dan kehadiran mereka langkah ketiga.</p>`,
    cam: { target: [ST.bystander, 1.7, 0], az: -8, el: 8, dist: 40 }, lit: 'help', look: {}, scene: 'bystander',
    fig: "Lebih ramai pendengar, lebih sedikit yang membantu",
  },
  {
    kicker: '4.3', title: "Keputusan kumpulan dan budaya", sub: "polarisasi kumpulan, pemikiran kumpulan, konsensus palsu",
    body: `
      <p class="lede">Kumpulan tidak sekadar mengambil purata pandangan ahlinya.</p>
      <ul>
        <li><b>Pengutuban kumpulan</b>: perbincangan dalam kalangan orang yang sehaluan mengukuhkan pandangan yang sudah menjadi kecenderungan kumpulan. Dalam rajah (sikap rekaan pada skala −3 hingga +3), kumpulan yang cenderung menyokong berakhir lebih menyokong, dan yang cenderung menentang berakhir lebih menentang, jadi kedua-dua kumpulan bergerak berjauhan.</li>
        <li><b>Pemikiran berkumpulan (groupthink)</b> (Irving Janis): keinginan untuk keharmonian dalam kumpulan membuat keputusan mengatasi penilaian realistik terhadap alternatif. Tanda-tandanya: ilusi tidak terjejas dan sebulat suara, penapisan diri, tekanan ke atas yang tidak bersetuju. Contoh Janis termasuk pencerobohan Teluk Babi yang gagal (1961). Penawar: pemimpin yang menahan pendapat pada mulanya, peguam syaitan, pakar luar.</li>
        <li><b>Kesan konsensus palsu</b>: terlebih anggar sejauh mana orang lain berkongsi pendapat dan tingkah laku kita.</li>
      </ul>
      <p>Budaya menetapkan norma yang dikuatkuasakan oleh kumpulan:</p>
      <ul>
        <li><b>Individualisme</b> mengutamakan matlamat peribadi dan mentakrifkan identiti melalui sifat peribadi.</li>
        <li><b>Kolektivisme</b> mengutamakan matlamat kumpulan (keluarga, komuniti, tempat kerja) dan mentakrifkan identiti melalui rasa kekitaan.</li>
        <li><b>Pelbagai budaya (multikulturalisme)</b> ialah menghargai dan mengekalkan beberapa identiti budaya dalam satu masyarakat.</li>
      </ul>
      <p>Kumpulan di tempat kerja ialah bidang <b>psikologi industri-organisasi (I/O)</b>: bagaimana orang berprestasi di tempat kerja, amalan terbaik dalam menguruskan kerja, hubungan antara orang yang bekerja bersama, dan perasaan orang tentang kerja, termasuk <b>keletihan kerja (burnout)</b>.</p>`,
    cam: { target: [ST.polar, 1.5, 0], az: -4, el: 6, dist: 34 }, lit: 'pro', look: {}, scene: 'polar',
    fig: "Berbincang, lalu menjauh",
  },
  {
    kicker: '4.3', title: "Konflik dan membantu", sub: "perangkap sosial, matlamat superordinat, altruisme",
    body: `
      <p class="lede"><b>Perangkap sosial</b> ialah keadaan apabila setiap pihak, yang mengejar kepentingannya sendiri secara rasional, menghasilkan hasil yang lebih buruk untuk semua orang.</p>
      <p>Dalam <b>dilema banduan</b> (hukuman rekaan dalam rajah: tahun untuk anda, tahun untuk yang lain) dua suspek disoal secara berasingan. Apa pun yang dilakukan oleh yang lain, mengaku memberi anda masa yang lebih singkat: ${M.PD.dc[0]} dan bukannya ${M.PD.cc[0]} jika mereka berdiam diri, ${M.PD.dd[0]} dan bukannya ${M.PD.cd[0]} jika mereka mengaku. Maka kedua-duanya mengaku dan mendapat ${M.PD.dd[0]} tahun setiap seorang, walaupun jika kedua-duanya berdiam diri masing-masing akan mendapat ${M.PD.cc[0]}. <b>Tragedi milik bersama</b> ialah perangkap yang sama dengan sumber bersama: tangkapan tambahan setiap nelayan mengosongkan laut.</p>
      <p><b>Matlamat superordinat</b> ialah matlamat bersama yang mengatasi perbezaan dan memerlukan kerjasama. Dalam kajian <b>Robbers Cave</b> Muzafer Sherif (1954), 22 budak lelaki berumur sebelas tahun di sebuah perkhemahan musim panas dibahagikan kepada dua kumpulan, Eagles dan Rattlers. Pertandingan menjadikan mereka musuh, dan sekadar menemukan mereka tidak membantu. Masalah yang memerlukan kedua-dua kumpulan, seperti memulihkan bekalan air perkhemahan, mengurangkan permusuhan.</p>
      <p><b>Tingkah laku prososial</b> ialah tingkah laku yang memberi manfaat kepada orang lain:</p>
      <ul>
        <li><b>Altruisme</b>: mengambil berat tanpa pentingkan diri terhadap kebajikan orang lain. Sesetengah penyelidik mencadangkan bahawa orang bertindak secara prososial kerana mereka menanggung hutang sosial, seperti yang diterangkan oleh dua norma di bawah.</li>
        <li><b>Teori pertukaran sosial</b>: kita membantu apabila manfaat kepada kita melebihi kos.</li>
        <li><b>Norma timbal balik</b>: kita harus membantu mereka yang telah membantu kita.</li>
        <li><b>Norma tanggungjawab sosial</b>: kita harus membantu mereka yang bergantung kepada kita, sama ada mereka mampu membalas atau tidak.</li>
      </ul>`,
    cam: { target: [ST.matrix, 1.0, 0.4], az: -20, el: 34, dist: 37 }, lit: 'pdnow', look: {}, scene: 'matrix',
    fig: "Perangkap setiap orang untuk diri sendiri",
  },
  {
    kicker: '4.4', title: "Teori psikodinamik", sub: "alam tak sedar, id, ego dan superego, serta mekanisme pertahanan",
    body: `
      <p class="lede">Pandangan <b>psikodinamik</b> Sigmund Freud: keperibadian dibentuk oleh motif dan konflik tidak sedar, banyak yang berakar dalam zaman kanak-kanak. Minda ibarat bongkah ais, kebanyakannya di bawah permukaan kesedaran.</p>
      <ul>
        <li><b>Id</b>: dorongan tidak sedar yang mencari kepuasan segera (prinsip keseronokan).</li>
        <li><b>Ego</b>: eksekutif yang kebanyakannya sedar, yang memenuhi tuntutan id dengan cara yang realistik (prinsip realiti).</li>
        <li><b>Superego</b>: cita-cita dan piawaian yang diinternalisasikan, suara hati.</li>
      </ul>
      <p>Apabila dorongan id bercanggah dengan superego atau realiti, kebimbangan terhasil. Ego melindungi dirinya dengan <b>mekanisme pertahanan</b>, herotan realiti yang tidak sedar:</p>
      <ul>
        <li><b>Penindasan</b>: menolak fikiran yang mengancam keluar daripada kesedaran (asas bagi yang lain).</li>
        <li><b>Penafian</b>: enggan menerima realiti yang menyakitkan.</li>
        <li><b>Anjakan</b>: mengalihkan dorongan kepada sasaran yang lebih selamat (marah kepada bos, menjerit kepada anjing).</li>
        <li><b>Unjuran</b>: melihat dorongan sendiri yang tidak boleh diterima pada orang lain.</li>
        <li><b>Rasionalisasi</b>: alasan yang membenarkan diri untuk tingkah laku sendiri.</li>
        <li><b>Pembentukan reaksi</b>: menyatakan sebaliknya daripada perasaan yang tidak boleh diterima.</li>
        <li><b>Regresi</b>: berundur ke peringkat yang lebih awal dan lebih keanak-anakan.</li>
        <li><b>Sublimasi</b>: menyalurkan dorongan ke dalam aktiviti yang dihargai masyarakat.</li>
      </ul>
      <p><b>Ujian projektif</b> cuba menyelidik minda prasedar dan tidak sedar melalui gerak balas terhadap rangsangan yang taksa: bintik dakwat <b>Rorschach</b>, <b>Ujian Apersepsi Tematik</b> (cerita tentang gambar yang taksa). Pengkritik menunjukkan kebolehpercayaan dan kesahannya yang lemah, dan kesukaran menguji teori Freud sama sekali. Penyelidikan kemudian menyokong beberapa temanya dalam bentuk moden: banyak kehidupan mental adalah tidak sedar, dan orang memang mempertahankan harga diri mereka.</p>`,
    cam: { target: [ST.iceberg + 0.6, -1.4, 0], az: -10, el: 6, dist: 40 }, lit: 'impulse', look: {}, scene: 'iceberg',
    fig: "Di bawah permukaan",
  },
  {
    kicker: '4.4', title: "Teori humanistik", sub: "Maslow, Rogers dan diri",
    body: `
      <p class="lede">Ahli psikologi humanistik beralih daripada apa yang tidak kena kepada bagaimana orang yang sihat berkembang. Mereka menekankan kehendak bebas, diri dan dorongan ke arah <b>pengaktualan diri</b>: merealisasikan potensi diri.</p>
      <p><b>Abraham Maslow</b> (hierarkinya di luar skop peperiksaan AP, tetapi ia membingkaikan kecenderungan pengaktualan diri yang diliputi peperiksaan) menyusun keperluan dalam satu <b>hierarki</b>: ${M.MASLOW.join(', ')}. Secara umum, keperluan yang lebih rendah mesti dipenuhi sebelum yang lebih tinggi memotivasikan kita; rajah mengisinya dari bawah. Orang yang mengaktualkan diri, dalam kajiannya, menerima diri, berpusatkan masalah dan terbuka, dengan beberapa hubungan yang mendalam.</p>
      <p>Pandangan berpusatkan orang <b>Carl Rogers</b>: orang berkembang ke arah potensi mereka dalam suasana</p>
      <ul>
        <li><b>pandangan positif tanpa syarat</b>: penerimaan walau apa pun kelemahan seseorang;</li>
        <li><b>keikhlasan</b>: keterbukaan tentang perasaan sendiri;</li>
        <li><b>empati</b>: memahami dan mencerminkan perasaan orang lain.</li>
      </ul>
      <p>Pusat keperibadian ialah <b>konsep kendiri</b>, jawapan kita kepada ‘siapakah saya?’. Apabila penerimaan datang hanya dengan syarat nilai, konsep kendiri dan pengalaman sebenar berbeza, dan kebimbangan menyusul; apabila konsep kendiri sepadan dengan pengalaman, orang itu <b>kongruen</b>.</p>
      <p>Penilaian menggunakan soal selidik dan temu bual tentang diri, seperti membandingkan diri sebenar dengan diri ideal. Pengkritik menyifatkan konsep itu kabur dan sukar diuji, dan pandangan itu terlalu optimistik tentang sifat manusia.</p>`,
    cam: { target: [ST.pyramid + 1.2, 2.4, 0], az: -14, el: 14, dist: 34 }, lit: 'met', look: {}, scene: 'pyramid',
    fig: "Dari bawah ke atas",
  },
  {
    kicker: '4.5', title: "Teori kognitif sosial", sub: "penentuan salingan dan efikasi kendiri",
    body: `
      <p class="lede">Pandangan <b>sosio-kognitif</b> (Albert Bandura) melihat tingkah laku sebagai dipelajari melalui pengkondisian dan pemerhatian, dan dibentuk oleh cara kita berfikir tentang situasi kita.</p>
      <p><b>Determinisme timbal balik</b>: tingkah laku, faktor peribadi (fikiran, kepercayaan, perasaan, sifat) dan persekitaran semuanya mempengaruhi satu sama lain. Dalam rajah pengaruh berjalan dua hala pada setiap sisi. Seorang pelajar yang percaya dia pandai matematik (orang) menyertai kelab matematik (tingkah laku), tempat dia bertemu kawan yang mencabarnya (persekitaran), yang mengukuhkan kepercayaannya.</p>
      <ul>
        <li><b>Efikasi kendiri</b>: kepercayaan terhadap keupayaan sendiri untuk berjaya dalam sesuatu tugasan tertentu. Efikasi kendiri yang tinggi membawa kepada lebih banyak usaha dan ketabahan; ia berkembang dengan kejayaan lalu, memerhati orang seperti kita berjaya, galakan, dan ketenangan.</li>
        <li><b>Konsep kendiri</b>: cara kita memandang diri sendiri, dan diri kita berhubung dengan orang lain. Efikasi kendiri dan <b>harga diri</b> (perasaan nilai diri) kedua-duanya menyumbang kepadanya.</li>
        <li>Lokus kawalan (halaman 4.1) juga merupakan idea sosio-kognitif.</li>
      </ul>
      <p>Penyelidik sosio-kognitif menilai orang dalam situasi yang realistik, berdasarkan prinsip bahawa peramal terbaik tingkah laku masa depan ialah tingkah laku lalu dalam situasi yang serupa. Pengkritik berkata teori ini kurang memberi perhatian kepada emosi dan pengaruh biologi terhadap keperibadian.</p>`,
    cam: { target: [ST.triad, 2.6, 0], az: -6, el: 8, dist: 34 }, lit: 'influence', look: {}, scene: 'triad',
    fig: "Masing-masing mempengaruhi yang lain",
  },
  {
    kicker: '4.5', title: "Teori sifat", sub: "Lima Besar dan inventori personaliti",
    body: `
      <p class="lede">Teori sifat menerangkan keperibadian sebagai satu set ciri yang berkekalan, <b>sifat</b>, yang membawa kepada gerak balas lazim terhadap rangsangan.</p>
      <p><b>Analisis faktor</b>, kaedah statistik, mencari kelompok item ujian yang selaras, mengurangkan ratusan perkataan sifat kepada beberapa dimensi asas. Yang paling disokong ialah <b>Lima Besar (Big Five)</b> (model lima faktor, Robert McCrae dan Paul Costa):</p>
      <ul>
        <li><b>Keterbukaan kepada pengalaman</b>: imaginatif, ingin tahu, lebih suka kepelbagaian;</li>
        <li><b>Kehematan (conscientiousness)</b>: teratur, berhati-hati, berdisiplin;</li>
        <li><b>Ekstraversi</b>: mesra, peramah, bertenaga bersama orang lain;</li>
        <li><b>Kemesraan (agreeableness)</b>: lembut hati, mempercayai, suka membantu;</li>
        <li><b>Neurotisisme</b> (kestabilan emosi yang rendah): cemas, tidak yakin, mengasihani diri.</li>
      </ul>
      <p>Setiap satu ialah dimensi, bukan jenis: setiap orang berada di suatu tempat di sepanjang kelima-limanya. Dalam rajah, dua profil rekaan dalam persentil: ${M.PROF.map(p => `${p.name.toLowerCase()} tinggi dalam ${M.BIG5.filter((_, i) => p.p[i] >= 70).map(n => n.toLowerCase()).join(' and ')}`).join('; ')}.</p>
      <p><b>Inventori keperibadian</b> ialah soal selidik panjang yang di dalamnya orang melaporkan perasaan dan tingkah laku lazim mereka, dinilai secara objektif; Minnesota Multiphasic Personality Inventory (MMPI) ialah yang paling banyak dikaji. Inventori yang baik mestilah <b>boleh dipercayai</b> (keputusan konsisten) dan <b>sah</b> (mengukur apa yang didakwanya).</p>
      <p>Sifat agak stabil pada usia dewasa dan dipengaruhi oleh gen serta persekitaran. Ia meramalkan tingkah laku purata merentasi banyak situasi dengan lebih baik daripada mana-mana satu tindakan, satu hujah dalam perdebatan panjang tentang orang dan situasi.</p>`,
    cam: { target: [ST.big5, 2.6, 0], az: -6, el: 6, dist: 34 }, lit: 'profile', look: {}, scene: 'big5',
    fig: "Lima dimensi seseorang",
  },
  {
    kicker: '4.6', title: "Teori motivasi", sub: "dorongan, pembangkitan, insentif dan keperluan",
    body: `
      <p class="lede"><b>Motivasi</b> ialah keperluan atau keinginan yang menggerakkan dan mengarahkan tingkah laku. Setiap teori menerangkan sesetengah motif dengan lebih baik daripada yang lain.</p>
      <ul>
        <li><b>Teori naluri</b>: tingkah laku didorong oleh <b>naluri</b>, corak tingkah laku yang semula jadi dan lazimnya tetap sebagai gerak balas terhadap rangsangan tertentu. Banyak haiwan bukan manusia dimotivasikan oleh naluri; manusia nampaknya tidak menunjukkan tingkah laku nalurian.</li>
        <li><b>Teori pengurangan dorongan</b>: keperluan fisiologi (untuk makanan, air) mencipta keadaan terangsang, satu <b>dorongan</b>, yang mendesak kita untuk menguranginya, mengekalkan keadaan dalaman yang stabil, <b>homeostasis</b>.</li>
        <li><b>Teori rangsangan</b>: kita mencari tahap rangsangan yang optimum, jadi kita juga bertindak untuk meningkatkannya (rasa ingin tahu, bermain) apabila bosan. <b>Teori pencarian sensasi</b> (Marvin Zuckerman): tahap keperluan seseorang untuk pengalaman yang pelbagai dan baharu ialah asas motivasi. Jenisnya ialah pencarian pengalaman, pencarian debaran atau pengembaraan, ketidakterkawalan dan kerentanan terhadap kebosanan.</li>
        <li><b>Teori insentif</b>: rangsangan positif atau negatif dalam persekitaran menarik tingkah laku. <b>Motivasi ekstrinsik</b> ialah melakukan sesuatu untuk ganjaran luar atau untuk mengelakkan hukuman; <b>motivasi intrinsik</b> ialah melakukannya demi kebaikannya sendiri. Memberi ganjaran kepada aktiviti yang sudah digemari boleh melemahkan motivasi intrinsik (<b>kesan pembenaran berlebihan</b>).</li>
        <li><b>Teori penentuan kendiri</b> (Edward Deci dan Richard Ryan): orang dimotivasikan oleh motivasi intrinsik (dalaman) atau ekstrinsik (luaran), dan paling bermotivasi kendiri apabila tiga keperluan dipenuhi: <b>autonomi</b>, <b>kecekapan</b> dan <b>keterkaitan</b>.</li>
      </ul>
      <p><b>Hukum Yerkes–Dodson</b>: prestasi meningkat dengan rangsangan sehingga tahap optimum, kemudian menurun. Tahap terbaik lebih rendah untuk tugasan yang sukar dan lebih tinggi untuk tugasan yang mudah atau sudah dilatih dengan baik. Rajah melukis hukum itu secara skematik: dua U songsang, tugasan sukar yang merah memuncak pada rangsangan yang lebih rendah daripada yang mudah yang biru.</p>`,
    cam: { target: [ST.yd, 2.8, 0], az: -4, el: 6, dist: 43 }, lit: 'hard', look: {}, scene: 'yd',
    fig: "Pembangkitan dan prestasi",
  },
  {
    kicker: '4.6', title: "Kelaparan dan konflik motivasi", sub: "isyarat badan, dan pilihan yang menarik ke dua arah",
    body: `
      <p class="lede">Lapar menunjukkan bagaimana biologi, minda dan budaya bergabung dalam satu motif.</p>
      <ul>
        <li><b>Ghrelin</b>, hormon yang dirembeskan oleh perut kosong, memberi isyarat lapar kepada otak.</li>
        <li><b>Leptin</b>, yang dirembeskan oleh sel lemak, memberi isyarat kepada otak untuk mengurangkan selera makan dan meningkatkan metabolisme; ia menjejak simpanan lemak badan jangka panjang.</li>
        <li><b>Insulin</b>, daripada pankreas, mengawal glukosa darah.</li>
        <li><b>Hipotalamus</b> menyepadukan isyarat ini dan mengawal lapar serta berat badan.</li>
      </ul>
      <p>Faktor luaran juga penting: kehadiran makanan, waktu dalam sehari dan perhimpunan sosial sekitar hidangan semuanya mempengaruhi pemakanan, dan kita mempelajari citarasa daripada budaya kita.</p>
      <p><b>Rasa kekitaan (belongingness)</b>, keperluan untuk membentuk dan mengekalkan hubungan rapat dengan orang lain, juga memotivasikan tingkah laku: orang mencari penerimaan dan berasa tertekan apabila disingkirkan.</p>
      <p>Kurt Lewin menerangkan <b>konflik motivasi</b> dalam membuat pilihan:</p>
      <ul>
        <li><b>Hampiri–hampiri</b>: memilih antara dua pilihan yang menarik (dua kolej yang baik). Biasanya diselesaikan dengan agak mudah.</li>
        <li><b>Elak–elak</b>: memilih antara dua pilihan yang tidak menarik (belajar untuk ujian yang anda gerunkan atau gagal). Orang teragak-agak, terperangkap di antara keduanya.</li>
        <li><b>Hampiri–elak</b>: satu matlamat dengan ciri yang menarik dan tidak menarik (pekerjaan bergaji baik di bandar yang tidak anda sukai). Dari dekat, kelemahannya kelihatan lebih besar, jadi orang menghampiri dan berundur.</li>
      </ul>
      <p>Rajah menjalankan ketiga-tiganya bergilir-gilir: anak panah merah menarik ke arah matlamat yang menarik, anak panah biru menolak menjauhi yang tidak menarik.</p>`,
    cam: { target: [ST.lewin, 1.6, 0], az: -8, el: 14, dist: 34 }, lit: 'forces', look: {}, scene: 'lewin',
    fig: "Ditarik dan ditolak",
  },
  {
    kicker: '4.7', title: "Emosi", sub: "teori, ekspresi dan budaya",
    body: `
      <p class="lede"><b>Emosi</b>, atau afek, ialah proses psikologi yang kompleks, berbeza daripada penaakulan atau pengetahuan, yang mencerminkan faktor dalaman dan luaran. Ia menggabungkan rangsangan fisiologi, tingkah laku ekspresif dan pengalaman sedar. Teori awal abad ke-20 tidak sependapat tentang urutan bahagian fisiologi dan kognitif: berturutan, pada masa yang sama, atau dengan label kognitif diperlukan. Dalam rajah, setiap satu bergilir-gilir (peperiksaan bertanya tentang idea, bukan nama teori):</p>
      <ul>
        <li><b>Teori James–Lange</b>: kita merasai emosi kerana kita menyedari tindak balas badan kita. Rangsangan menyebabkan keterujaan; kesedaran tentang keterujaan itu ialah emosi (‘saya menggigil, jadi saya takut’).</li>
        <li><b>Teori Cannon–Bard</b>: rangsangan mencetuskan keterujaan dan emosi yang dirasai pada masa yang sama, secara bebas.</li>
        <li><b>Teori dua faktor Schachter–Singer</b>: emosi memerlukan rangsangan fisiologi ditambah label kognitif untuknya. Dalam kajian mereka pada 1962, peserta yang disuntik dengan epinefrin yang tidak diberitahu kesannya cenderung mengambil mood konfederat yang gembira atau yang marah.</li>
        <li><b>Teori penilaian kognitif Lazarus</b>: kita mula-mula menilai apa maksud sesuatu peristiwa kepada kita; penilaian itu menghasilkan rangsangan dan emosi. Yang lain (Robert Zajonc, Joseph LeDoux) menunjukkan bahawa sesetengah reaksi emosi datang sebelum sebarang pemikiran sedar, melalui laluan pantas ke amigdala.</li>
      </ul>
      <p>Mengungkapkan emosi:</p>
      <ul>
        <li><b>Ekspresi muka</b> bagi sesetengah emosi asas (gembira, sedih, takut, marah, terkejut, jijik) dikenali merentasi budaya (Paul Ekman), walaupun penyelidikan tentang betapa sejagatnya emosi menunjukkan keputusan yang bercampur-campur.</li>
        <li><b>Peraturan paparan</b> ialah norma tentang bila dan sebanyak mana untuk menunjukkan emosi. Ia dan <b>pencetus</b> emosi (apa yang mencetuskannya) berbeza antara budaya, dan dalam satu budaya boleh berbeza mengikut jantina, umur dan kelas sosioekonomi.</li>
        <li><b>Hipotesis maklum balas muka</b>: membuat sesuatu ekspresi boleh mengukuhkan perasaan yang sepadan, yang menyokong teori yang pengalaman fisiologinya datang sebelum yang kognitif; penyelidikan yang menguji hipotesis ini menghasilkan keputusan yang bercampur-campur.</li>
        <li><b>Teori meluaskan-dan-membina</b> (Barbara Fredrickson): emosi positif meluaskan kesedaran dan menggalakkan pemikiran dan tindakan baharu, dan lama-kelamaan membina sumber yang berkekalan seperti kemahiran dan hubungan; emosi negatif menyempitkan kesedaran, pemikiran dan tindakan.</li>
      </ul>`,
    cam: { target: [ST.emotion - 0.4, 2.4, 0], az: -6, el: 6, dist: 43 }, lit: 'path', look: {}, scene: 'emotion',
    fig: "Apakah yang datang dahulu?",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const asch = s => M.U(s, 'asch');
const milV = s => M.milV(M.U(s, 'milgram'));
export const PLATES = {
  table: { text: "Meja: tujuh orang, enam daripadanya konfederat, menjawab dengan kuat seorang demi seorang.", facts: () => [['seated', `${A.n}`], ["peserta sebenar", '1']] },
  standard: { text: "Garis piawai. Setiap percubaan bertanya garis perbandingan mana yang sepadan dengannya.", facts: () => [['trials', `${A.trials}`], ["percubaan kritikal", `${A.critical}`]] },
  comparison: { text: "Garis perbandingan. Satu jelas sepadan; yang lain berbeza dengan nyata. Panjang di sini sekadar ilustrasi.", facts: () => [["jawapan betul", A.right], ["jawapan kumpulan", A.wrong], ["ralat seorang diri", `under ${pc(A.alone)}`]] },
  group: { text: "Para konfederat: pelakon yang diarahkan memberikan jawapan salah yang sama pada percubaan kritikal.", facts: s => [["telah menjawab setakat ini", `${Math.min([...Array(A.n).keys()].filter(i => i !== A.subject && M.aschSays(i, asch(s))).length, A.n - 1)} of ${A.n - 1}`]] },
  subject: { text: "Satu-satunya peserta sebenar, menjawab keenam. Adakah dia akan mempercayai matanya atau kumpulan?", facts: () => [["mengikut (jawapan kritikal)", pc1(A.conform)], ["sekurang-kurangnya sekali", `about ${pc(A.once)}`], ['never', `about ${pc(A.never)}`]] },
  balance: { text: "Penjelasan tentang tingkah laku, menimbang individu berbanding situasi.", facts: s => [['now', M.U(s, 'attrib') < 0.5 ? `the ${M.ATTR[0].who}` : `the ${M.ATTR[1].who}`]] },
  person: { text: "Atribusi disposisi (dalaman): puncanya pada individu. Pemerhati cenderung ke arah ini: ralat atribusi asas.", facts: () => [['examples', "sifat, keupayaan, usaha"]] },
  situation: { text: "Atribusi situasi (luaran): puncanya pada keadaan sekeliling. Pelaku yang menjelaskan diri sendiri cenderung ke arah ini.", facts: () => [['examples', "nasib, tugasan, orang lain"]] },
  tracks: { text: "Tiga dimensi gaya penjelasan (Seligman).", facts: () => M.STYLE.map(d => [d.key, `${d.bad.split(':')[0]} or ${d.good.split(':')[0]}`]) },
  explain: { text: "Penjelasan bagi peristiwa buruk, bergerak antara gaya pesimis dan gaya optimis.", facts: s => [['style', M.styleW(M.clk(s, 'locus')) < 0.5 ? 'pessimistic' : 'optimistic']] },
  you: { text: "Gaji anda, sama sepanjang masa (angka rekaan).", facts: () => [['pay', `$${M.COMP.you}k setahun`]] },
  others: { text: "Kumpulan perbandingan. Berbanding mereka, gaji yang sama terasa lebih baik atau lebih buruk.", facts: s => { const w = M.compW(M.clk(s, 'compare')); return [["purata mereka", `$${Math.round(M.mean(M.COMP.down.map((d, i) => d + (M.COMP.up[i] - d) * w)))}k`], ['comparison', w < 0.5 ? 'downward' : 'upward']]; } },
  ingroup: { text: "Kumpulan dalam, ‘kita’: dilihat sebagai sekumpulan individu yang pelbagai.", facts: () => [['bias', "bias kumpulan dalam: mengutamakan kita"]] },
  outgroup: { text: "Kumpulan luar, ‘mereka’: sama pelbagainya dengan kumpulan dalam, tetapi dilihat serupa semuanya.", facts: () => [['bias', "kehomogenan kumpulan luar"]] },
  control: { text: "Kumpulan kawalan melakukan tugasan yang membosankan dan tidak memberitahu sesiapa bahawa ia menyeronokkan.", facts: () => [['rating', sg(fc('control').rating)]] },
  one: { text: "Dibayar $1 untuk mengatakan tugasan yang membosankan itu menyeronokkan: terlalu sedikit untuk membenarkan pembohongan itu, jadi mereka mengubah sikap mereka.", facts: () => [['rating', sg(fc('one').rating)], ['scale', "−5 hingga +5"]] },
  twenty: { text: "Dibayar $20 untuk mengatakan tugasan itu menyeronokkan: wang itu membenarkan pembohongan, jadi sikap mereka kekal.", facts: () => [['rating', sg(fc('twenty').rating)]] },
  message: { text: "Mesej yang memujuk.", facts: () => [['model', "kebarangkalian penghuraian (Petty dan Cacioppo)"]] },
  routes: { text: "Laluan pusat memerlukan motivasi dan keupayaan berfikir; laluan periferi bergerak atas isyarat.", facts: () => [['central', M.ELM.central.join('; ')], ["isyarat periferi", M.ELM.peripheral.join('; ')]] },
  attitude: { text: "Perubahan sikap yang terhasil: berkekalan melalui laluan pusat, singkat melalui laluan periferi.", facts: () => [['central', "tahan lama, meramalkan tingkah laku"], ['peripheral', 'temporary']] },
  arg: { text: "Mesej dalam perjalanan, melalui salah satu laluan.", facts: s => [['now', M.U(s, 'elm') < 0.48 ? "laluan pusat" : "laluan periferi"]] },
  obey: { text: `Peserta yang masih patuh pada setiap voltan: kesemua ${L.n} sehingga ${L.stops[0][0]} V, kemudian ${M.MIL_DEFY} penolakan, tinggal ${M.MIL_FULL}.`, facts: s => [['volts', `${Math.round(milV(s) / L.step) * L.step}`], ["masih patuh", `${M.milLeft(milV(s))} of ${L.n}`]] },
  generator: { text: `Penjana kejutan: ${M.MIL_SW} suis dalam langkah ${L.step} volt. Pelajar ialah seorang konfederat dan tidak menerima sebarang kejutan.`, facts: s => { const k = Math.max(Math.floor(milV(s) / L.step) - 1, 0); return [['pressed', `${Math.floor(milV(s) / L.step)} of ${M.MIL_SW}`], ['label', L.bands[M.milBand(k)]]]; } },
  help: { text: "Peratusan yang pergi mendapatkan bantuan sebelum sawan tamat, mengikut bilangan orang lain yang mereka percaya sedang mendengar.", facts: () => M.BYS.map(b => [b.others ? (b.others > 1 ? `${b.others} others` : `${b.others} other`) : 'alone', pc(b.helped)]) },
  crowd: { text: "Peserta (merah) dan orang lain yang dipercayainya sedang mendengar (biru, sebenarnya rakaman).", facts: () => [['cause', "penyebaran tanggungjawab"]] },
  pro: { text: "Kumpulan yang cenderung menyokong: selepas berbincang sesama sendiri, lebih kuat menyokong (sikap rekaan).", facts: s => [['average', `+${M.mean(M.POL.pro.map(x => M.polAt(x, M.polW(M.clk(s, 'polar'))))).toFixed(1)}`]] },
  con: { text: "Kumpulan yang cenderung menentang: selepas berbincang, lebih kuat menentang (sikap rekaan).", facts: s => [['average', `−${Math.abs(M.mean(M.POL.con.map(x => M.polAt(x, M.polW(M.clk(s, 'polar')))))).toFixed(1)}`]] },
  payoffs: { text: "Matriks ganjaran: setiap pasangan pilihan, dan tahun yang dijalani oleh setiap suspek (rekaan).", facts: () => [["kedua-duanya diam", `${M.PD.cc[0]} and ${M.PD.cc[1]}`], ["kedua-duanya mengaku", `${M.PD.dd[0]} and ${M.PD.dd[1]}`]] },
  pdyou: { text: "Tahun anda dalam penjara bagi setiap keputusan.", facts: () => [["terbaik untuk anda", `${M.PD.dc[0]}: anda mengaku, mereka berdiam diri`]] },
  pdother: { text: "Tahun suspek lain bagi setiap keputusan.", facts: () => [["terbaik untuk mereka", `${M.PD.cd[1]}: mereka mengaku, anda berdiam diri`]] },
  pdnow: { text: "Ke mana pilihan membawa, langkah demi langkah: langkah terbaik setiap suspek membawa kedua-duanya kepada keputusan yang lebih buruk.", facts: s => { const [k, t] = M.PD_PATH[M.pdAt(s).k]; return [['now', t], ['years', `${M.PD[k][0]} and ${M.PD[k][1]}`]]; } },
  water: { text: "Permukaan kesedaran. Dalam gambaran Freud, kebanyakan minda terletak di bawahnya.", facts: () => [['above', 'conscious'], ['below', "prasedar, tak sedar"]] },
  mind: { text: "Peringkat kesedaran: sedar, prasedar (boleh dikenang semula), tak sedar.", facts: () => [['largest', "alam tak sedar"]] },
  ego: { text: "Ego, yang bekerja mengikut prinsip realiti, mengalihkan dorongan dengan mekanisme pertahanan.", facts: s => [["pertahanan sekarang", M.DEF[M.defAt(s).k].name]] },
  outlet: { text: "Saluran yang diterima masyarakat, seperti seni, sukan atau kerja: tempat sublimasi menghantar dorongan itu.", facts: () => [['defense', 'sublimation']] },
  impulse: { text: "Dorongan daripada id, yang bekerja mengikut prinsip keseronokan dan mencari kepuasan sekarang.", facts: s => [['meets', `${M.DEF[M.defAt(s).k].name}: ${M.DEF[M.defAt(s).k].text}`]] },
  needs: { text: "Hierarki keperluan Maslow, daripada fisiologi di dasar hingga aktualisasi diri di puncak.", facts: () => [['levels', `${M.MASLOW.length}`]] },
  met: { text: "Keperluan yang telah dipenuhi setakat ini: sesuatu peringkat memotivasikan sebaik sahaja yang di bawahnya dipenuhi.", facts: s => { const f = Math.floor(M.maslowFill(M.U(s, 'pyramid')) + 1e-9); return [['met', f ? M.MASLOW.slice(0, f).join(', ') : "belum ada"]]; } },
  rd0: { text: "Faktor peribadi: fikiran, kepercayaan, jangkaan, efikasi kendiri, sifat.", facts: () => [["mempengaruhi", "tingkah laku dan persekitaran"]] },
  rd1: { text: "Tingkah laku: apa yang sebenarnya dilakukan oleh seseorang.", facts: () => [["mempengaruhi", "individu dan persekitaran"]] },
  rd2: { text: "Persekitaran: situasi, orang lain, ganjaran dan hukuman.", facts: () => [["mempengaruhi", "individu dan tingkah laku"]] },
  influence: { text: "Penentuan salingan (Bandura): setiap satu daripada ketiga-tiganya mempengaruhi dua yang lain, dalam kedua-dua arah.", facts: () => [['theory', 'social-cognitive']] },
  profile: { text: "Profil Lima Besar, dalam persentil (orang rekaan).", facts: s => { const w = M.big5W(M.clk(s, 'big5')); return M.BIG5.map((n, i) => [n, `${Math.round(M.PROF[0].p[i] + (M.PROF[1].p[i] - M.PROF[0].p[i]) * w)}`]); } },
  average: { text: "Persentil ke-50: separuh orang mendapat skor di bawahnya.", facts: () => [['percentile', '50']] },
  hard: { text: "Tugasan sukar: prestasi memuncak pada tahap pembangkitan yang lebih rendah (skematik).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.hard))} daripada terbaik`]]; } },
  easy: { text: "Tugasan mudah atau yang sudah banyak dilatih: prestasi memuncak pada tahap pembangkitan yang lebih tinggi (skematik).", facts: s => { const x = M.ydX(M.clk(s, 'yd')); return [['arousal', x.toFixed(1)], ['performance', `${pc(M.ydPerf(x, M.YD.easy))} daripada terbaik`]]; } },
  chooser: { text: "Seseorang yang menghadapi pilihan.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  goals: { text: "Pilihan: merah untuk apa yang menarik, biru untuk apa yang menolak.", facts: s => [['now', M.LEWIN[M.lewinAt(s).k].text]] },
  forces: { text: "Hampiran (merah) menarik ke arah matlamat; elakan (biru) menolak daripadanya.", facts: s => [['conflict', M.LEWIN[M.lewinAt(s).k].name]] },
  stim: { text: "Rangsangan: satu peristiwa, seperti anjing yang menggeram.", facts: () => [['example', "anjing yang menggeram"]] },
  arousal: { text: "Pembangkitan fisiologi: jantung berdegup kencang, pernafasan pantas dan berpeluh oleh sistem saraf simpatetik.", facts: () => [['system', "sistem saraf simpatetik"]] },
  cognition: { text: "Kognisi: menilai peristiwa itu dan melabel pembangkitan.", facts: () => [["kunci masuk", "Schachter–Singer, Lazarus"]] },
  emotion: { text: "Emosi, yang dirasai secara sedar.", facts: () => [['example', 'fear']] },
  path: { text: "Urutan peristiwa, mengikut setiap teori.", facts: s => { const t = M.EMO[M.emoAt(s).k]; return [['theory', t.name], ['', t.text]]; } },
};
