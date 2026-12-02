// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../body.js';

const f = M.f;
const TS_EX = M.tend(M.NACH, M.PS_EX), DRIVE_P = M.DRIVE_EX.h * M.DRIVE_EX.d;
const lastW = M.CET.weeks;

export const PAGES = [
  {
    kicker: "Bab 14", title: "Psikologi sukan", sub: "personaliti: sifat dan situasi",
    body: `
      <p class="lede">Personaliti ialah set ciri yang menjadikan seseorang unik dan membentuk cara mereka cenderung berfikir, merasa dan bertindak. Ahli psikologi sukan bertanya sama ada ia meramalkan siapa yang bermain sukan dan siapa yang berjaya di dalamnya.</p>
      <ul>
        <li><b>Teori sifat</b> mengatakan tingkah laku datang daripada sifat yang stabil dan berkekalan di dalam diri seseorang. Eysenck menghuraikan dua dimensi: <b>introversi–ekstroversi</b> dan <b>kestabilan–neurotisisme</b>. Keempat-empat sudutnya sepadan dengan perangai lama:</li>
      </ul>
      ${tbl(['type', 'meaning'], M.QUADS.map(q => [q.name, q.is]))}
      <p>Teori sifat meramalkan tingkah laku dengan kurang baik: sifat menerangkan apa yang biasa dilakukan oleh seseorang, bukan apa yang akan dilakukannya pada hari tertentu. Pemain yang tenang semasa latihan mungkin agresif dalam perlawanan akhir.</p>
      <p><b>Pandangan interaksionis</b> menggabungkan kedua-duanya: tingkah laku ialah fungsi orang dan persekitaran, <b>B = f(P, E)</b>. Dalam rajah, titik biru ialah kedudukan sifat seorang pemain ragbi andaian; titik merah ialah tingkah laku yang terhasil dalam setiap satu daripada ${M.SITUATIONS.length} situasi. Jurulatih menggunakan pandangan ini apabila meramalkan bagaimana atlet akan bertindak balas di bawah tekanan, dan tidak bergantung pada ujian personaliti semata-mata.</p>`,
    cam: { target: [ST.traits + 1, 5.2, 0], az: -6, el: 8, dist: 54 }, lit: 'behavior', look: {}, scene: 'traits',
    fig: "Sifat dan situasi",
  },
  {
    kicker: "C.1.1 · IB SEHS HL", title: "Mempelajari personaliti", sub: "pembelajaran sosial dan perubahan personaliti",
    body: `
      <p class="lede">Teori pembelajaran sosial (Bandura) mengatakan tingkah laku, termasuk banyak perkara yang kita panggil personaliti, dipelajari dengan memerhati orang lain dan meniru apa yang diteguhkan.</p>
      ${tbl(['process', "apa yang berlaku"], M.BANDURA.map(b => [b.name, b.is]))}
      <p>Dalam rajah, lengkok biru ialah lontaran seorang model yang mahir. Pemerhati memberi perhatian, mengingatnya, cuba menghasilkannya semula dan bermotivasi untuk terus mencuba: setiap percubaan mengekalkan ${f(100 * M.MISS_R)}% daripada ralat sebelumnya, jadi pada percubaan keempat ralat ialah ${f(100 * M.miss(3) / M.MISS0)}% daripada yang pertama (ilustrasi).</p>
      <p>Model paling banyak ditiru apabila mereka <b>berstatus tinggi</b> (seorang profesional, seorang kapten), <b>serupa</b> dengan pemerhati (umur, jantina, sukan) dan <b>diganjari</b> atas apa yang mereka lakukan. Beginilah keagresifan, semangat kesukanan atau rutin sebelum lontaran merebak dalam sesebuah pasukan.</p>
      <p><b>Perubahan personaliti</b>: sifat agak stabil, tetapi tidak tetap. Personaliti boleh berubah melalui pematangan, melalui peranan dan pengalaman baharu (menjadi kapten, kecederaan), dan melalui pembelajaran sosial. Penyertaan sukan jangka panjang mungkin membina sifat seperti ketelitian dan kestabilan emosi, walaupun sukar untuk memisahkannya daripada orang yang mempunyai sifat itu memilih sukan.</p>`,
    cam: { target: [ST.social - 1.5, 5, 0], az: -6, el: 8, dist: 60 }, lit: 'observer', look: {}, scene: 'social',
    fig: "Pembelajaran sosial",
  },
  {
    kicker: "C.1.2 · IB SEHS", title: "Ketabahan mental", sub: "4C",
    body: `
      <p class="lede">Ketabahan mental ialah himpunan sikap dan nilai yang membolehkan atlet terus beraksi dengan baik di bawah tekanan, bertahan melalui kemunduran dan menangani cabaran. Satu model yang digunakan secara meluas menerangkannya dengan empat komponen, 4C:</p>
      ${tbl(['component', 'meaning'], M.FOURC.map(c => [c.name, c.is]))}
      <p>Rajah membandingkan dua atlet andaian apabila tekanan meningkat. Kedua-duanya bermula pada ${f(100 * M.TOUGH.top)}% daripada yang terbaik mereka; pada tekanan maksimum atlet yang lebih tabah masih mencapai ${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%, yang kurang tabah ${f(100 * M.toughPerf(M.TOUGH.lo, 1))}% (ilustrasi).</p>
      <p>Ketabahan mental sebahagiannya ialah sifat semula jadi dan sebahagiannya dibangunkan: melalui pengalaman tekanan, bimbingan yang menyokong, dan kemahiran psikologi seperti penetapan matlamat, imejan dan cakap kendiri. Ia diukur dengan soal selidik, yang bergantung pada laporan kendiri yang jujur.</p>`,
    cam: { target: [ST.tough, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'toughcurve', look: {}, scene: 'tough',
    fig: "Prestasi di bawah tekanan",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Ramalan yang menjadi kenyataan", sub: "jangkaan yang menjadi kenyataan",
    body: `
      <p class="lede">Ramalan yang memenuhi dirinya sendiri ialah jangkaan yang menyebabkan dirinya menjadi kenyataan. Kepercayaan jurulatih tentang seorang atlet mengubah cara atlet itu dilayan, dan layanan itu mengubah atlet tersebut.</p>
      ${tbl(['stage', "apa yang berlaku"], M.PROPHECY.map(p => [p.name, p.is]))}
      <p>Dalam rajah, dua atlet andaian bermula pada skor yang sama, ${M.PROPH.start}. Seorang dijangka berjaya dan memperoleh ${M.PROPH.up} mata setiap pusingan gelung itu; seorang lagi dijangka bergelut dan kehilangan ${M.PROPH.down}. Selepas ${M.PROPH.laps} pusingan mereka berada pada ${M.prophHi(M.PROPH.laps)} dan ${M.prophLo(M.PROPH.laps)}: jurang ${M.prophHi(M.PROPH.laps) - M.prophLo(M.PROPH.laps)} mata yang bermula sebagai kepercayaan (ilustrasi).</p>
      <p>Atlet juga melakukannya kepada diri sendiri: atlet yang menjangka akan gagal mungkin kurang berlatih dan berputus asa lebih awal. Jurulatih boleh mengelakkan kitaran negatif itu dengan mendasarkan jangkaan pada bukti, memberi setiap atlet maklum balas dan pujian atas usaha, dan menyemak semula tanggapan pertama.</p>
      <p><b>Hasil kesihatan</b>: ketabahan mental dikaitkan dengan daya tindak yang lebih baik terhadap tekanan, kurang keresahan dan kemurungan, dan pematuhan yang lebih baik terhadap pemulihan; tetapi budaya “tabah” yang menghalang mengaku sakit atau kesusahan boleh menyebabkan atlet menyembunyikan kecederaan dan masalah kesihatan mental.</p>`,
    cam: { target: [ST.prophecy - 0.5, 5.4, 0], az: -6, el: 8, dist: 58 }, lit: 'loop', look: {}, scene: 'prophecy',
    fig: "Ramalan yang menjadi kenyataan",
  },
  {
    kicker: "C.1.2 · IB SEHS HL", title: "Teori atribusi", sub: "menerangkan kemenangan dan kekalahan",
    body: `
      <p class="lede">Atribusi ialah sebab yang diberikan oleh orang untuk keputusan mereka. Weiner mengelaskannya mengikut <b>lokus sebab-akibat</b> (dalaman atau luaran), <b>kestabilan</b> (stabil atau tidak stabil) dan <b>kebolehkawalan</b>.</p>
      ${tbl(['cause', 'locus', 'stability', 'control'], M.CAUSES.map(c => [c.name, c.locus, c.stab, c.ctrl]))}
      <p>Rajah menghantar setiap penjelasan ke selnya. Atlet cenderung menunjukkan <b>bias berkepentingan diri</b>: kemenangan dikaitkan dengan sebab dalaman (keupayaan, usaha), kekalahan dengan sebab luaran (nasib, lawan), yang melindungi harga diri.</p>
      <p>Atribusi membentuk apa yang berlaku seterusnya. Mengaitkan kekalahan dengan sebab yang <b>stabil</b> meramalkan keputusan yang sama pada masa akan datang; mengaitkannya dengan sebab <b>dalaman, stabil, tidak boleh dikawal</b> (“saya memang tidak cukup baik”), berulang kali, boleh membawa kepada <b>ketidakberdayaan yang dipelajari</b>: kepercayaan bahawa kegagalan tidak dapat dielakkan. <b>Latihan semula atribusi</b> mengajar atlet menjelaskan kegagalan dengan sebab yang boleh dikawal dan tidak stabil, terutamanya usaha dan strategi, yang mengekalkan motivasi.</p>`,
    cam: { target: [ST.attrib - 1, 6, 0], az: -6, el: 8, dist: 56 }, lit: 'event', look: {}, scene: 'attrib',
    fig: "Atribusi Weiner",
  },
  {
    kicker: "C.3.1 · IB SEHS", title: "Motivasi pencapaian", sub: "menghampiri kejayaan atau mengelak kegagalan",
    body: `
      <p class="lede">Motivasi ialah arah dan keamatan usaha. Teori motivasi pencapaian Atkinson mengatakan setiap atlet mempunyai dua motif serentak: <b>keperluan untuk berjaya</b> (NAch, Ms) dan <b>keperluan untuk mengelakkan kegagalan</b> (NAF, Maf).</p>
      <p>Kecenderungan untuk mendekati sesuatu tugasan bergantung pada motif, kebarangkalian kejayaan Ps dan nilai insentif kejayaan, 1 − Ps (mengatasi tugasan yang sukar terasa lebih baik):</p>
      <p class="eq">T = (Ms − Maf) × Ps × (1 − Ps)</p>
      <p>Contoh penyelesaian: atlet dengan Ms = ${M.NACH.ms} dan Maf = ${M.NACH.maf} menghadapi tugasan dengan Ps = ${M.PS_EX}. T = ${f(M.NACH.ms - M.NACH.maf, 1)} × ${M.PS_EX} × ${f(1 - M.PS_EX, 1)} = ${f(TS_EX, 3)}. Pada Ps = 0.5 ia ialah ${f(M.tend(M.NACH, 0.5), 3)}, yang paling tinggi dirasai oleh atlet ini.</p>
      <ul>
        <li><b>NAch tinggi</b> (merah): mencari cabaran, lebih suka tugasan hampir 50:50, bertahan selepas kegagalan, mengambil risiko, mengalu-alukan maklum balas.</li>
        <li><b>NAF tinggi</b> (biru): T negatif; paling enggan pada 50:50, jadi memilih tugasan yang sangat mudah (kejayaan pasti) atau yang mustahil sukar (kegagalan tidak memalukan), dan cepat berputus asa.</li>
      </ul>
      <p>Jurulatih meningkatkan NAch dengan menetapkan tugasan yang sederhana dan boleh dicapai, memberi ganjaran atas usaha dan mengurangkan hukuman atas kegagalan.</p>`,
    cam: { target: [ST.achieve - 0.5, 5, 0], az: -6, el: 8, dist: 54 }, lit: 'nach', look: {}, scene: 'achieve',
    fig: "Motivasi pencapaian",
  },
  {
    kicker: "C.3.1 · IB SEHS HL", title: "Orientasi tugasan dan ego", sub: "apa yang dikira sebagai kejayaan",
    body: `
      <p class="lede">Teori matlamat pencapaian mengatakan atlet berbeza dalam cara mereka menilai kejayaan. Atlet yang <b>berorientasikan tugasan</b> menilainya berbanding diri sendiri: belajar, bertambah baik, rekod peribadi. Atlet yang <b>berorientasikan ego</b> menilainya berbanding orang lain: menang, mengalahkan pesaing, kelihatan lebih berkebolehan. Kedua-duanya bebas: seorang atlet boleh tinggi dalam kedua-duanya.</p>
      <p>Rajah menunjukkan musim seorang pelari 5000 m andaian sebanyak ${M.RACES.length} perlumbaan. Masanya menurun dari ${M.mmss(M.RACES[0].t)} kepada ${M.mmss(M.RACES[M.RACES.length - 1].t)}, peningkatan ${M.GAIN} s; tetapi para peserta menjadi lebih kuat, dan tempatnya beralih dari ${M.RACES[0].place} kepada ${M.RACES[M.RACES.length - 1].place}.</p>
      <ul>
        <li>Dibaca secara berorientasikan tugasan (merah), musim itu ialah kejayaan yang mantap.</li>
        <li>Dibaca secara berorientasikan ego (biru), ia kelihatan seperti kegagalan, dan dengan keupayaan yang dirasakan rendah itu mengundang keresahan, mengelak cabaran dan berhenti.</li>
      </ul>
      <p>Orientasi tugasan dikaitkan dengan ketabahan, usaha, keseronokan dan semangat kesukanan; orientasi ego yang tinggi, terutamanya dengan keyakinan yang rendah, dengan keresahan dan risiko menipu yang lebih tinggi. Tugasan tinggi dengan ego tinggi selalunya profil pelaku elit.</p>`,
    cam: { target: [ST.orient - 1, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'times', look: {}, scene: 'orient',
    fig: "Satu musim, dua pembacaan",
  },
  {
    kicker: "C.3.2 · IB SEHS", title: "Penentuan kendiri", sub: "motivasi intrinsik dan ekstrinsik",
    body: `
      <p class="lede"><b>Motivasi intrinsik</b> datang dari dalam: bermain kerana keseronokan, minat atau cabaran aktiviti itu. <b>Motivasi ekstrinsik</b> datang dari luar: ganjaran, trofi, pujian, wang, atau mengelakkan hukuman.</p>
      <p>Teori penentuan kendiri (Deci dan Ryan) menganggap motivasi sebagai <b>kontinum</b> berdasarkan sejauh mana ia ditentukan oleh diri sendiri:</p>
      ${tbl(['regulation', "atlet itu bermain…"], M.SDT.map(r => [r.name, r.is]))}
      <p>Pergerakan ke arah hujung intrinsik bergantung pada tiga <b>keperluan psikologi asas</b>: <b>autonomi</b> (pilihan), <b>kecekapan</b> (berasa berkebolehan) dan <b>perhubungan</b> (rasa kekitaan). Dalam rajah, ketiga-tiga keperluan terisi sepanjang musim dan motivasi atlet menggelongsor di sepanjang kontinum bersamanya.</p>
      <p>Motivasi yang lebih ditentukan oleh diri sendiri meramalkan lebih banyak usaha, ketabahan, keseronokan dan kesejahteraan, dan kurang berhenti. Jurulatih menyokongnya dengan menawarkan pilihan, menerangkan sebab, memberi maklum balas yang bermaklumat dan membina ikatan pasukan.</p>`,
    cam: { target: [ST.sdt - 0.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'regmark', look: {}, scene: 'sdt',
    fig: "Kontinum penentuan kendiri",
  },
  {
    kicker: "C.3.2 · IB SEHS HL", title: "Enam teori mini", sub: "bahagian-bahagian teori penentuan kendiri",
    body: `
      <p class="lede">Teori penentuan kendiri dibina daripada enam mini-teori, setiap satu menerangkan satu bahagian motivasi.</p>
      ${tbl(['mini-theory', 'explains'], M.MINI.map(m => [m.name, m.is]))}
      <p>Rajah menunjukkan <b>teori penilaian kognitif</b> berfungsi. Dua kumpulan andaian bermula dengan skor minat ${M.CET.start}. Pada minggu ${M.CET.reward} kedua-duanya mendapat ganjaran yang sama. Apabila ganjaran itu dirasakan <b>bermaklumat</b> (ia memberitahu atlet bahawa mereka berkebolehan), minat meningkat ke arah ${M.CET.info}; apabila dirasakan <b>mengawal</b> (“anda bermain demi ini”), ia menurun ke arah ${M.CET.ctrl}. Menjelang minggu ${lastW} mereka berada pada ${f(M.cet(M.CET.info, lastW))} dan ${f(M.cet(M.CET.ctrl, lastW))} (ilustrasi).</p>
      <p>Jadi trofi, biasiswa atau pujian yang sama boleh menaikkan atau menurunkan motivasi intrinsik, bergantung pada cara ia diberikan dan dirasakan. <b>Teori integrasi organismik</b> menerangkan bagaimana sebab ekstrinsik boleh diinternalisasi, seperti apabila seorang remaja yang berlatih demi restu ibu bapa mula menghargai kecergasan untuk dirinya sendiri.</p>`,
    cam: { target: [ST.mini - 1, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'info', look: {}, scene: 'mini',
    fig: "Teori penilaian kognitif",
  },
  {
    kicker: "C.3.3 · IB SEHS", title: "Iklim motivasi", sub: "penguasaan atau prestasi",
    body: `
      <p class="lede">Iklim motivasi ialah suasana yang diwujudkan oleh jurulatih (serta ibu bapa dan rakan sepasukan) tentang apa yang dianggap kejayaan.</p>
      <ul>
        <li>Iklim <b>penguasaan</b> (melibatkan tugasan) memberi ganjaran kepada usaha, peningkatan dan kerjasama; kesilapan ialah sebahagian daripada pembelajaran; setiap pemain mempunyai peranan.</li>
        <li>Iklim <b>prestasi</b> (melibatkan ego) memberi ganjaran kepada kemenangan dan menjadi yang terbaik; kesilapan dihukum; perhatian diberikan kepada yang paling berkebolehan; pemain dibandingkan.</li>
      </ul>
      <p>Dalam rajah, iklim jurulatih menggelongsor antara kedua-duanya dan empat hasil menyusul (skor ilustrasi daripada 100):</p>
      ${tbl(['outcome', "iklim prestasi", "iklim penguasaan"], M.OUTCOMES.map(o => [o.name, o.lo, o.hi]))}
      <p>Iklim penguasaan secara konsisten dikaitkan dengan lebih banyak keseronokan, usaha dan ketabahan serta kurang keresahan dan berhenti, terutamanya pada atlet muda. Satu rangka kerja untuk membinanya ialah TARGET: bagaimana <b>T</b>ugasan, <b>A</b>utoriti, <b>R</b>aian (pengiktirafan), <b>G</b>abungan (pengumpulan), <b>E</b>valuasi dan <b>T</b>empoh (masa) diatur.</p>`,
    cam: { target: [ST.climate - 0.5, 5.5, 0], az: -6, el: 8, dist: 60 }, lit: 'slider', look: {}, scene: 'climate',
    fig: "Iklim motivasi",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Keghairahan dan kebimbangan", sub: "kognitif dan somatik",
    body: `
      <p class="lede"><b>Rangsangan</b> ialah pengaktifan fizikal dan mental secara umum, daripada tidur lena hingga keterujaan yang kuat. Ia neutral. <b>Keresahan</b> ialah keadaan emosi negatif yang berupa kebimbangan dan kegugupan yang datang bersama rangsangan tinggi.</p>
      <ul>
        <li><b>Keresahan sifat</b>: kecenderungan yang stabil untuk melihat situasi sebagai mengancam. <b>Keresahan keadaan</b>: betapa resahnya seseorang pada saat ini, yang berubah dari saat ke saat.</li>
        <li><b>Keresahan kognitif</b>: bahagian mental, kebimbangan dan fikiran negatif tentang persembahan.</li>
        <li><b>Keresahan somatik</b>: bahagian fizikal, gerak balas badan yang dirasai: kadar denyutan jantung meningkat, perut berdebar, tapak tangan berpeluh, ketegangan otot.</li>
      </ul>
      <p>Teori keresahan multidimensi mengatakan kedua-duanya berkelakuan berbeza. Rajah (ilustrasi) melalui minggu sebelum perlawanan: keresahan kognitif tinggi beberapa hari lebih awal dan meningkat perlahan-lahan; keresahan somatik kekal rendah sehingga sejurus sebelum permulaan, memuncak, kemudian menurun apabila permainan bermula. Keyakinan diri ditunjukkan stabil.</p>
      <p>Teori ini meramalkan bahawa prestasi menurun secara stabil apabila keresahan kognitif meningkat, mengikut U songsang dengan keresahan somatik, dan meningkat dengan keyakinan diri. Keresahan diukur dengan soal selidik (laporan kendiri), ukuran fisiologi (kadar denyutan jantung, kortisol) atau pemerhatian.</p>`,
    cam: { target: [ST.anxiety - 0.5, 4.8, 0], az: -6, el: 8, dist: 54 }, lit: 'cog', look: {}, scene: 'anxiety',
    fig: "Seminggu sebelum perlawanan",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teori dorongan dan U terbalik", sub: "keghairahan dan prestasi",
    body: `
      <p class="lede">Dua teori yang lebih lama menghubungkan rangsangan dengan prestasi.</p>
      <p><b>Teori dorongan</b>: prestasi = tabiat × dorongan, <b>P = H × D</b>. Rangsangan yang meningkat menjadikan <b>gerak balas dominan</b> (yang paling baik dipelajari) lebih berkemungkinan. Bagi pakar, gerak balas itu betul, jadi prestasi terus meningkat; bagi pemula ia selalunya salah, jadi rangsangan memburukkan keadaan (graf kiri, ilustrasi). Contoh: H = ${M.DRIVE_EX.h} dan D = ${M.DRIVE_EX.d} memberikan P = ${f(DRIVE_P, 2)}. Teori ini tidak dapat menerangkan pakar yang tersekat pada rangsangan yang sangat tinggi.</p>
      <p><b>Hipotesis U songsang</b>: prestasi bertambah baik apabila rangsangan meningkat ke paras sederhana yang <b>optimum</b>, kemudian merosot. Paras optimum bergantung pada tugasan dan pelaku (graf kanan):</p>
      ${tbl(['task', 'optimum', 'why'], M.TASKS.map(t => [t.name, t.opt < 0.4 ? 'low' : t.opt < 0.6 ? 'moderate' : 'high', t.is]))}
      <p>Pakar dan ekstrovert cenderung menangani rangsangan yang lebih tinggi berbanding pemula dan introvert. Kritikan: kemerosotan selepas puncak ditunjukkan secara beransur-ansur dan simetri, dan rangsangan dianggap sebagai satu perkara, tanpa mengendahkan perbezaan antara keresahan kognitif dan somatik.</p>`,
    cam: { target: [ST.arousal - 0.5, 5.2, 0], az: -6, el: 8, dist: 74 }, lit: 'performer', look: {}, scene: 'arousal',
    fig: "Teori dorongan dan U terbalik",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Teori katastrofi", sub: "apabila prestasi runtuh",
    body: `
      <p class="lede">Teori bencana (Hardy dan Fazey) menambah keresahan kognitif kepada U songsang. Prestasi bergantung pada rangsangan fisiologi <i>dan</i> keresahan kognitif bersama-sama.</p>
      <ul>
        <li>Dengan <b>keresahan kognitif rendah</b> (kelabu), rangsangan dan prestasi mengikut U songsang yang landai.</li>
        <li>Dengan <b>keresahan kognitif tinggi</b> (merah), rangsangan yang meningkat pada mulanya menambah baik prestasi, malah melebihi lengkung yang tenang; tetapi selepas satu titik berlaku penurunan mendadak yang besar, iaitu <b>bencana</b>, bukan kemerosotan beransur-ansur.</li>
      </ul>
      <p>Ikuti pelaku dalam rajah: naik di sepanjang lengkung atas, keruntuhan pada rangsangan ${M.CAT.peak}, kemudian di cabang bawah. Menurunkan rangsangan sedikit tidak mengembalikan prestasi: rangsangan mesti jatuh jauh di bawah titik keruntuhan (di sini kepada ${M.CAT.back}) sebelum pelaku dapat kembali ke lengkung atas. Lengahan ini dipanggil <b>histerisis</b>.</p>
      <p>Pengajaran praktikal: dalam bencana, atlet perlu berehat secara fizikal (pernafasan, relaksasi otot) dan menyusun semula pemikirannya (mengurangkan kebimbangan) sebelum pulih; ia menerangkan “tersekat” (choking), apabila pelaku yang mahir tiba-tiba hilang kawalan di bawah tekanan.</p>`,
    cam: { target: [ST.catastrophe, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'catperf', look: {}, scene: 'catastrophe',
    fig: "Teori katastrofi",
  },
  {
    kicker: "C.4.1 · IB SEHS", title: "Zon fungsi optimum", sub: "zon individu (IZOF)",
    body: `
      <p class="lede">Model zon individu bagi fungsi optimum (IZOF) Hanin mengatakan setiap atlet mempunyai <b>zon</b> keresahan pra-pertandingan mereka sendiri yang menjadikan mereka beraksi paling baik. Ia ialah satu jalur, bukan satu titik, dan boleh berada di mana-mana dari rendah hingga tinggi.</p>
      ${tbl(['athlete', "zon (skala 20–80)"], M.ATHLETES.map(a => [a.name, `${a.zone[0]}–${a.zone[1]}`]))}
      <p>Dalam rajah, satu bacaan keresahan menyapu di sepanjang skala bagi tiga atlet andaian; setiap titik menjadi merah hanya di dalam zon atlet itu. Bacaan ${M.IZ_EX} ialah ideal bagi ${M.ATHLETES.filter(a => M.inZone(a, M.IZ_EX)).map(a => a.name.toLowerCase()).join(', ')}, tetapi terlalu tinggi bagi ${M.ATHLETES[0].name.toLowerCase()} dan terlalu rendah bagi ${M.ATHLETES[2].name.toLowerCase()}.</p>
      <p>Berbeza daripada U songsang, IZOF tidak menganggap ada paras optimum sederhana bagi semua orang. Jurulatih mencari zon setiap atlet daripada skor keresahan mereka sebelum prestasi terbaik dan terburuk mereka, kemudian membantu mereka menaikkan atau menurunkan keresahan ke dalam zon itu. Versi kemudian termasuk emosi positif dan negatif, bukan keresahan sahaja.</p>`,
    cam: { target: [ST.izof + 0.5, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'reading', look: {}, scene: 'izof',
    fig: "Zon individu",
  },
  {
    kicker: "C.4.2 · IB SEHS", title: "Daya tindak", sub: "berfokuskan masalah dan berfokuskan emosi",
    body: `
      <p class="lede">Tekanan timbul apabila atlet merasakan bahawa tuntutan ke atas mereka melebihi sumber yang ada untuk memenuhinya. Ia bergantung pada penilaian: perlawanan akhir yang sama ialah ancaman bagi seorang pemain dan cabaran bagi yang lain.</p>
      <p>Dalam rajah, tuntutan menimbun pada satu sisi alang (${M.DEMANDS.join(', ').toLowerCase()}) dan menjungkitkannya ke dalam tekanan; kemudian sumber dan daya tindak (${M.RESOURCES.join(', ').toLowerCase()}) mengembalikannya mendatar.</p>
      <p><b>Daya tindak</b> (coping) ialah usaha sedar untuk menguruskan tuntutan itu:</p>
      ${tbl(['strategy', 'acts', 'examples'], M.COPE.map(c => [c.name, c.acts, c.ex]))}
      <p>Kebanyakan atlet menggunakan campuran. Kemahiran daya tindak boleh dipelajari dan dilatih, sama seperti kemahiran fizikal, misalnya dengan melatih rutin pernafasan semasa latihan sebelum bergantung padanya dalam pertandingan.</p>`,
    cam: { target: [ST.coping, 5, 0], az: -6, el: 8, dist: 58 }, lit: 'beam', look: {}, scene: 'coping',
    fig: "Tuntutan dan sumber",
  },
  {
    kicker: "C.4.2 · IB SEHS HL", title: "Daya tindak yang sesuai", sub: "penekan yang boleh dikawal dan tidak boleh dikawal",
    body: `
      <p class="lede">Tiada strategi daya tindak yang terbaik dalam setiap situasi. Keberkesanannya bergantung pada sama ada penekan itu boleh diubah: idea <b>kesesuaian</b> (goodness-of-fit).</p>
      <ul>
        <li>Penekan yang <b>boleh dikawal</b> (kemahiran yang lemah, tidak tahu taktik lawan): daya tindak <b>berfokuskan masalah</b> paling berkesan, kerana bertindak ke atas puncanya menghapuskannya.</li>
        <li>Penekan yang <b>tidak boleh dikawal</b> (cuaca, keputusan pengadil, kecederaan yang sudah berlaku): daya tindak <b>berfokuskan emosi</b> paling berkesan, kerana puncanya tidak boleh diubah tetapi reaksi terhadapnya boleh.</li>
      </ul>
      <p>Rajah menyusun ${M.STRESSORS.length} penekan secara bergilir:</p>
      ${tbl(['stressor', 'controllable?', "paling sesuai"], M.STRESSORS.map(z => [z.name, z.ctrl ? 'yes' : 'no', z.ctrl ? 'problem-focused' : 'emotion-focused']))}
      <p>Ketidakpadanan cenderung gagal: cuba memujuk pengadil mengubah keputusan membazirkan tenaga dan meningkatkan kekecewaan; hanya berehat tentang servis yang lemah membiarkannya kekal lemah. Keberkesanan daya tindak juga dinilai berdasarkan sama ada ia mengurangkan tekanan, melindungi prestasi dan baik untuk kesihatan jangka panjang; mengelak boleh membantu seketika tetapi selalunya memudaratkan dalam jangka panjang.</p>`,
    cam: { target: [ST.match - 1, 6, 0], az: -6, el: 8, dist: 60 }, lit: 'stressor', look: {}, scene: 'match',
    fig: "Memadankan daya tindak dengan punca tekanan",
  },
  {
    kicker: "C.5.1 · IB SEHS", title: "Penetapan matlamat", sub: "Matlamat SMART pada tiga peringkat",
    body: `
      <p class="lede">Penetapan matlamat mengarahkan perhatian, menggerakkan usaha, meningkatkan ketabahan dan menggalakkan strategi baharu. Matlamat paling berguna apabila ia <b>SMART</b>: ${M.SMART.map(s => s[1].toLowerCase()).join(', ')}.</p>
      ${tbl(['level', "dinilai berdasarkan", "seorang pelari 5000 m"], M.LEVELS.map(l => [l.name, l.is, l.ex]))}
      <p>Matlamat hasil memotivasikan tetapi bergantung pada orang lain, jadi dengan sendirinya ia boleh menaikkan keresahan. Matlamat prestasi dan proses berada dalam kawalan atlet dan boleh disemak semasa acara.</p>
      <p>Contoh penyelesaian: masa sasaran ${M.mmss(M.RUN5K.goal)} bagi ${M.RUN5K.d} m ialah ${M.RUN5K.goal} s sepanjang ${M.LAPS} pusingan ${M.RUN5K.lap} m, jadi matlamat proses ialah ${M.RUN5K.goal} ÷ ${M.LAPS} = ${f(M.LAP_T, 1)} s satu pusingan, atau ${f(M.KM_T)} s (${M.mmss(M.KM_T)}) setiap kilometer. Dalam rajah, ${M.SPLITS.length} masa pusingan pertamanya yang andaian kekal dalam lingkungan ${f(Math.max(...M.SPLITS.map(t => Math.abs(t - M.LAP_T))), 1)} s daripada kadar sasaran.</p>
      <p>Matlamat jangka panjang dicapai melalui tangga matlamat jangka pendek, dan matlamat paling berkesan apabila ditulis, dikongsi, disokong dan disemak.</p>`,
    cam: { target: [ST.goals - 1.5, 5.5, 0], az: -6, el: 8, dist: 68 }, lit: 'splits', look: {}, scene: 'goals',
    fig: "Kadar matlamat, pusingan demi pusingan",
  },
  {
    kicker: "C.5.1 · IB SEHS HL", title: "Paradoks penetapan matlamat", sub: "apabila matlamat memakan diri, dan melaraskannya",
    body: `
      <p class="lede">Matlamat yang khusus dan sukar umumnya membawa kepada prestasi yang lebih baik daripada matlamat mudah atau “lakukan yang terbaik”. Namun matlamat yang sama juga boleh memudaratkan: ketegangan ini ialah paradoks penetapan matlamat.</p>
      <ul>
        <li>Matlamat yang terlalu mudah menghasilkan usaha yang sedikit.</li>
        <li>Matlamat yang menjadi tidak realistik merendahkan komitmen: apabila matlamat kelihatan di luar capaian, usaha dan keyakinan menurun, dan gagal mencapainya berulang kali merosakkan motivasi.</li>
        <li>Matlamat hasil boleh menaikkan keresahan dan menyempitkan perhatian kepada keputusan dan bukan kemahiran; dalam tugasan kompleks yang masih dipelajari, matlamat prestasi yang sukar malah boleh melambatkan pembelajaran.</li>
      </ul>
      <p>Rajah (ilustrasi) menyapu kesukaran matlamat: prestasi meningkat dengan kesukaran sementara komitmen kekal tinggi, kemudian menurun apabila kesukaran melepasi ${M.GOAL.knee}, tempat komitmen runtuh.</p>
      <p><b>Pelarasan matlamat</b> menyelesaikan sebahagian besar paradoks itu: matlamat disemak secara berkala dan diturunkan selepas penyakit, kecederaan atau dataran tinggi, dinaikkan selepas kemajuan pesat, dan dialihkan ke arah matlamat proses apabila keresahan tinggi. Matlamat yang fleksibel dan dipantau mengekalkan atlet dalam zon yang sukar tetapi realistik.</p>`,
    cam: { target: [ST.paradox, 5, 0], az: -6, el: 8, dist: 52 }, lit: 'perf', look: {}, scene: 'paradox',
    fig: "Kesukaran matlamat dan komitmen",
  },
  {
    kicker: "C.5.2 · IB SEHS HL", title: "Imejan", sub: "PETTLEP, dalaman dan luaran",
    body: `
      <p class="lede">Imejan ialah mencipta atau mencipta semula sesuatu pengalaman dalam minda, menggunakan semua deria: melihat, mendengar, merasai gerakan (kinestetik), malah bau. Atlet menggunakannya untuk mempelajari dan melatih kemahiran, merancang strategi, bersedia untuk pertandingan, mengawal rangsangan dan membina keyakinan.</p>
      <p>Ia berkesan sebahagiannya kerana membayangkan sesuatu gerakan mengaktifkan banyak kawasan otak yang sama seperti melakukannya, mengukuhkan program motor, dan sebahagiannya melalui kesannya terhadap keyakinan dan keresahan.</p>
      <p>Model <b>PETTLEP</b> memberikan tujuh garis panduan untuk menjadikan imejan sedekat mungkin dengan yang sebenar:</p>
      ${tbl(['', 'guideline'], M.PETTLEP.map(([n, is]) => [n, is]))}
      <p><b>Perspektif</b>: imejan <b>dalaman</b> ialah ${M.VIEWS[0].is}; imejan <b>luaran</b> ialah ${M.VIEWS[1].is}. Dalam rajah, sudut pandangan bergerak dari mata atlet ke kedudukan penonton. Dalaman sesuai untuk merasai masa dan isyarat kinestetik; luaran sesuai untuk menyemak bentuk dan postur (garis seorang gimnas). Jika rutin sebenar mengambil masa ${M.SHOT.real} s, rutin yang dibayangkan juga harus begitu (masa).</p>`,
    cam: { target: [ST.imagery - 0.5, 5.5, 0], az: -6, el: 8, dist: 62 }, lit: 'eye', look: {}, scene: 'imagery',
    fig: "Imejan",
  },
];

const fact = (t, ...facts) => ({ text: t, facts: () => facts });
export const PLATES = {
  eysenck: fact("Dua dimensi personaliti Eysenck.", ['across', "introvert kepada ekstrovert"], ['up', "stabil kepada neurotik"]),
  trait: fact("Sifat: tempat pemain itu biasanya berada.", ['position', `${M.TRAIT[0]}, ${M.TRAIT[1]}`]),
  behavior: { text: "Tingkah laku: sifat yang dianjakkan oleh situasi, B = f(P, E).", facts: s => [['situation', M.SITUATIONS[M.cycle(s, 'traits', 3).k].name]] },
  ...Object.fromEntries(M.SITUATIONS.map((st, i) => [`sit${i}`, fact(`${st.name}: satu persekitaran yang ditemui pemain.`, ['shift', `${st.d[0]}, ${st.d[1]}`])])),
  hoop: fact("Gelung: sasaran lontaran.", ['aim', "sama bagi model dan pemerhati"]),
  model: fact("Lontaran model: tingkah laku yang ditiru.", ['model', "mahir, berstatus tinggi, serupa"]),
  observer: { text: "Percubaan pemerhati.", facts: s => { const k = M.cycle(s, 'social', 4).k; return [['attempt', k + 1], ['error', `${f(100 * M.miss(k) / M.MISS0)}% daripada yang pertama`]]; } },
  ...Object.fromEntries(M.BANDURA.map(b => [b.key, fact(`${b.name}: ${b.is}.`, ['process', b.name])])),
  toughcurve: fact("Atlet yang tabah mental: prestasi kekal di bawah tekanan.", ["pada tekanan maksimum", `${f(100 * M.toughPerf(M.TOUGH.hi, 1))}%`]),
  lesscurve: fact("Atlet yang kurang tabah: prestasi merosot.", ["pada tekanan maksimum", `${f(100 * M.toughPerf(M.TOUGH.lo, 1))}%`]),
  ...Object.fromEntries(M.FOURC.map((c, i) => [`c${i}`, fact(`${c.name}: ${c.is}.`, ["salah satu daripada", "4C"])])),
  ...Object.fromEntries(M.PROPHECY.map(p => [p.key, fact(`${p.name}: ${p.is}.`, ['stage', p.name])])),
  loop: fact("Gelung: setiap pusingan menguatkan jangkaan.", ["pusingan ditunjukkan", M.PROPH.laps]),
  scores: fact("Dua atlet dari permulaan yang sama.", ['start', M.PROPH.start], ["selepas sengkang", `${M.prophHi(M.PROPH.laps)} and ${M.prophLo(M.PROPH.laps)}`]),
  ...Object.fromEntries(M.CAUSES.map(c => [c.key, fact(`${c.name}: satu atribusi.`, ['locus', c.locus], ['stability', c.stab], ['control', c.ctrl])])),
  event: { text: "Penjelasan seorang atlet tentang sesuatu keputusan.", facts: s => { const e = M.EVENTS[M.cycle(s, 'attrib', M.EVENTS.length).k]; return [['result', e.win ? 'win' : 'loss'], ['cause', M.CAUSES[e.cause].name]]; } },
  nach: fact("Keperluan mencapai yang tinggi.", ["Ms, Maf", `${M.NACH.ms}, ${M.NACH.maf}`], ["paling kuat pada", "Ps = 0.5"]),
  naf: fact("Keperluan mengelak kegagalan yang tinggi.", ["Ms, Maf", `${M.NAF.ms}, ${M.NAF.maf}`], ["paling tidak enggan", "tugasan yang sangat mudah atau sangat sukar"]),
  times: fact("Orientasi tugasan: masanya.", ["bertambah baik sebanyak", `${M.GAIN} s`]),
  places: fact("Orientasi ego: kedudukannya.", ["perlumbaan pertama", M.RACES[0].place], ["perlumbaan terakhir", M.RACES[M.RACES.length - 1].place]),
  ...Object.fromEntries(M.SDT.map((r, i) => [`reg${i}`, fact(`Peraturan ${r.name}: ${r.is}.`, ['type', r.type])])),
  regmark: { text: "Motivasi atlet pada kontinum.", facts: s => [['now', M.SDT[M.regIdx(M.regAt(M.U(s, 'sdt')))].name]] },
  needs: { text: "Tiga keperluan asas.", facts: s => M.NEEDS.map((n, i) => [n.toLowerCase(), `${f(100 * M.needs(M.U(s, 'sdt'))[i])}% dipenuhi`]) },
  info: fact("Ganjaran yang dirasakan bersifat maklumat.", [`week ${lastW}`, f(M.cet(M.CET.info, lastW))]),
  ctrl: fact("Ganjaran yang dirasakan bersifat mengawal.", [`week ${lastW}`, f(M.cet(M.CET.ctrl, lastW))]),
  reward: fact("Ganjaran diperkenalkan.", ['week', M.CET.reward]),
  slider: { text: "Iklim yang diwujudkan oleh jurulatih.", facts: s => [['mastery', `${f(100 * M.climateAt(M.U(s, 'climate')))}%`]] },
  outcomes: { text: "Apa yang dilaporkan oleh atlet (ilustrasi).", facts: s => { const m = M.climateAt(M.U(s, 'climate')); return M.OUTCOMES.map(o => [o.name.toLowerCase(), f(M.outcome(o, m))]); } },
  cog: fact("Kebimbangan kognitif: kerisauan.", ['pattern', "tinggi pada hari-hari sebelumnya, meningkat perlahan-lahan"]),
  som: fact("Kebimbangan somatik: tindak balas badan.", ['pattern', "memuncak sejurus sebelum permulaan, kemudian menurun"]),
  conf: fact('Self-confidence.', ['here', 'steady']),
  today: { text: "Hari ini.", facts: s => [["hari sebelum perlawanan", f(-M.dayAt(M.U(s, 'anxiety')), 1)]] },
  drive: fact("Teori dorongan: P = H × D.", ['example', `${M.DRIVE_EX.h} × ${M.DRIVE_EX.d} = ${f(DRIVE_P, 2)}`]),
  invu: { text: "U terbalik bagi tugasan yang dinamakan.", facts: s => { const t = M.TASKS[M.cycle(s, 'arousal', M.TASKS.length).k]; return [['task', t.name], ['optimum', t.is.split(': ')[1]]]; } },
  performer: fact("Rangsangan pelaku, naik dan turun.", ['best', "pada optimum"]),
  calm: fact("Keresahan kognitif rendah: U songsang yang landai.", ['peak', "keghairahan sederhana"]),
  upper: fact("Kebimbangan kognitif yang tinggi.", ["runtuh pada", `arousal ${M.CAT.peak}`]),
  fall: fact("Katastrofi dan jalan pulang.", ["jatuh pada", M.CAT.peak], ["pulih pada", M.CAT.back]),
  catperf: { text: "Pelaku di bawah keresahan kognitif yang tinggi.", facts: s => [['arousal', f(M.catPath(M.U(s, 'catastrophe')).a, 2)]] },
  ...Object.fromEntries(M.ATHLETES.map((a, i) => [`ath${i}`, fact(`${a.name}: zon fungsi optimum.`, ['zone', `${a.zone[0]}–${a.zone[1]}`])])),
  reading: { text: "Bacaan kebimbangan pra-pertandingan.", facts: s => [['score', f(M.anxAt(M.U(s, 'izof')))]] },
  pivot: fact("Penilaian atlet.", ["tekanan apabila", "tuntutan melebihi sumber"]),
  beam: fact("Imbangan tuntutan dan sumber.", ['coping', "menyamakannya"]),
  demands: fact("Tuntutan yang dirasakan.", ['here', M.DEMANDS.length]),
  resources: fact("Sumber dan daya tindak yang dirasakan.", ['here', M.RESOURCES.length]),
  cellcp: fact("Penekan yang boleh dikawal, daya tindak berfokuskan masalah.", ['fit', 'good']),
  cellce: fact("Penekan yang boleh dikawal, daya tindak berfokuskan emosi.", ['fit', 'poor']),
  cellup: fact("Penekan yang tidak boleh dikawal, daya tindak berfokuskan masalah.", ['fit', 'poor']),
  cellue: fact("Penekan yang tidak boleh dikawal, daya tindak berfokuskan emosi.", ['fit', 'good']),
  stressor: { text: "Satu punca tekanan.", facts: s => { const z = M.STRESSORS[M.cycle(s, 'match', M.STRESSORS.length).k]; return [['stressor', z.name], ['controllable', z.ctrl ? 'yes' : 'no']]; } },
  pace: fact("Kadar matlamat.", ["bagi setiap pusingan", `${f(M.LAP_T, 1)} s`], ["bagi setiap km", M.mmss(M.KM_T)]),
  splits: fact("Catatan pusingannya (andaian).", ['laps', M.SPLITS.length]),
  ...Object.fromEntries(M.LEVELS.map((l, i) => [`lvl${i}`, fact(`${l.name}: ${l.is}.`, ['example', l.ex])])),
  unreal: fact("Matlamat tidak realistik.", ['beyond', `difficulty ${M.GOAL.knee}`]),
  perf: fact("Prestasi melawan kesukaran matlamat (ilustrasi).", ["terbaik pada", `difficulty ${M.GOAL.knee}`]),
  commit: fact("Komitmen terhadap matlamat.", ["menurun selepas", `difficulty ${M.GOAL.knee}`]),
  athlete: fact("Atlet itu membayangkan lontaran percuma.", ['routine', `${M.SHOT.real} s`]),
  hoop2: fact("Gelung.", ['imaged', "seperti di lokasi sebenar"]),
  ball: fact("Lontaran yang dibayangkan.", ['speed', "masa nyata"]),
  eye: { text: "Perspektif imejan.", facts: s => [['now', M.VIEWS[M.U(s, 'imagery') < 0.5 ? 0 : 1].name]] },
  ...Object.fromEntries(M.PETTLEP.map(([n, is], i) => [`pl${i}`, fact(`${n}: ${is}.`, ['letter', n[0]])])),
};
