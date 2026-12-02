// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `$${n0(x)} miliar`;
const tr = x => `$${(x / 1000).toFixed(2)} triliun`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Jan", "Feb", "Mar", "Apr", "Mei", "Jun", "Jul", "Agu", "Sep", "Okt", "Nov", "Des"][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${["Januari", "Februari", "Maret", "April", "Mei", "Juni", "Juli", "Agustus", "September", "Oktober", "November", "Desember"][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: "Periode 9", title: "Konservatisme dan era global", sub: "1980–sekarang",
    body: `
      <p class="lede">Setelah 1980 sebuah gerakan konservatif memenangkan Gedung Putih dan mengubah arah politik Amerika; Perang Dingin berakhir; dan ekonomi digital global serta gelombang imigrasi baru membentuk ulang kerja dan masyarakat Amerika.</p>
      <p><b>Konteks.</b> Pada 1980 banyak orang Amerika telah kehilangan kepercayaan pada kemampuan pemerintah federal menyelesaikan masalah. Perang Vietnam, skandal Watergate, stagflasi dan guncangan minyak 1970-an, serta krisis sandera Iran (1979–1981) semuanya mengikis kepercayaan. Pada saat yang sama, <b>New Right</b> telah mengorganisasi diri sejak kampanye Barry Goldwater tahun 1964: kaum konservatif pasar bebas, antikomunis, dan konservatif religius yang resah oleh perubahan sosial 1960-an dan 1970-an.</p>
      <p>Tiga konsep kunci periode ini:</p>
      <table class="data">
        <tr><th></th><th>konsep kunci</th><th>topik</th></tr>
        <tr><td>9.1</td><td>Gerakan konservatif yang baru bangkit meraih beberapa tujuan politik dan kebijakan pada 1980-an dan terus membentuk perdebatan publik.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Perubahan teknologi, ekonomi, dan demografi: komputer dan internet, ekonomi jasa, bangkitnya Sun Belt, imigrasi dari Amerika Latin dan Asia.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>Berakhirnya Perang Dingin dan tantangan baru memaksa bangsa ini mendefinisikan ulang kebijakan luar negerinya: intervensi setelah 1991, dan perang melawan terorisme setelah 11 September 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>Periode ini terhubung dengan periode sebelumnya: Great Society (8.9) menyiapkan program-program yang diserang kaum konservatif; détente (8.2) mendahului berakhirnya Perang Dingin; undang-undang imigrasi 1965 (8.9) membuka jalan bagi imigrasi dari Asia dan Amerika Latin; undang-undang lingkungan 1970-an membingkai perdebatan iklim berikutnya.</p>
      <p>Gambar ini adalah dunia dari ${M.COVER.from} sampai ${M.COVER.to}. Uni Soviet dan satelit-satelitnya di Eropa Timur (biru) tenggelam antara 1989 dan 1991, menyisakan Amerika Serikat (merah) sebagai satu-satunya negara adidaya. Tautan merah menjangkau dari sana seiring perjanjian dagang, investasi, dan internet mengikat ekonomi dunia.</p>
      `,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: "Dunia, 1980–2020",
  },
  {
    kicker: '9.2', title: "Reagan dan konservatisme", sub: "New Right berkuasa, dan perdebatan sesudahnya",
    body: `
      <p class="lede">Terpilihnya Ronald Reagan pada 1980 memungkinkan kaum konservatif memotong pajak dan melanjutkan deregulasi, meskipun sebagian besar pemerintah yang mereka kritik tetap ada karena pemilih menginginkannya.</p>
      <p><b>New Right.</b> Akarnya: <i>National Review</i> karya William F. Buckley (1955); ekonomi pasar bebas Milton Friedman; kampanye Phyllis Schlafly yang menghentikan Equal Rights Amendment; pemberontakan pajak lewat Proposition 13 California (1978); dan <b>Religious Right</b>, kaum evangelis dan konservatif religius lain yang terorganisasi dalam kelompok seperti <b>Moral Majority</b> milik Jerry Falwell (1979) dan Focus on the Family (1977), yang menentang aborsi setelah <i>Roe v. Wade</i> dan menginginkan nilai keluarga tradisional dalam kehidupan publik.</p>
      <p><b>1980.</b> Reagan mengalahkan Jimmy Carter dengan ${E80.ev[0]} suara elektoral berbanding ${E80.ev[1]}, memenangkan ${E80.states[0]} negara bagian; Republik merebut Senat. Koalisinya menyatukan konservatif bisnis, Religious Right, orang kulit putih Selatan, dan “Reagan Democrats”, pemilih kelas pekerja yang meninggalkan partai New Deal. Dalam pidato pelantikannya ia berkata bahwa “${M.REAGAN.quote}.”</p>
      <p><b>Reaganomics.</b> <b>Ekonomi sisi penawaran</b> berpendapat bahwa pajak lebih rendah akan mendorong investasi dan pertumbuhan. Economic Recovery Tax Act 1981 memotong tarif pajak penghasilan tertinggi dari ${M.topRate(1980)}% menjadi ${M.topRate(1982)}%; Tax Reform Act 1986 menurunkannya menjadi ${M.topRate(1988)}%. Reagan melanjutkan <b>deregulasi</b> yang dimulai pada masa Carter (maskapai, truk) dan memecat pengawas lalu lintas udara yang mogok (PATCO, 1981), pukulan bagi gerakan buruh. Dengan pemotongan pajak dan penumpukan pertahanan, utang federal bruto naik dari ${tr(debt(1980))} (1980) menjadi ${tr(debt(1989))} (1989).</p>
      <p><b>Batasnya.</b> Kaum konservatif berpendapat bahwa program liberal seperti kesejahteraan gagal mengurangi kemiskinan, tetapi Social Security dan Medicare tetap populer dan sebagian besar utuh. Reagan menggeser pengadilan ke kanan: Sandra Day O’Connor (1981, hakim agung perempuan pertama), Antonin Scalia, Anthony Kennedy; William Rehnquist menjadi ketua Mahkamah Agung. Pada ${E84.year} ia memenangkan ${E84.states[0]} negara bagian dan ${E84.ev[0]} suara elektoral.</p>
      <p><b>Setelah Reagan.</b> George H. W. Bush (1989–1993) menyetujui kenaikan pajak pada 1990. Bill Clinton, seorang “New Democrat”, menandatangani NAFTA dan, setelah <b>Contract with America</b> milik Newt Gingrich memberi Republik kendali DPR pada 1994 untuk pertama kalinya dalam empat puluh tahun, reformasi kesejahteraan (1996) yang mengganti AFDC dengan bantuan terbatas waktu. Perdebatan berlanjut soal perdagangan bebas, cakupan <b>jaring pengaman sosial</b> (kesehatan, kesejahteraan), dan reformasi sistem keuangan. Begitu pula perdebatan sengit soal imigrasi, keberagaman dan affirmative action, peran gender dan struktur keluarga, serta krisis AIDS, yang oleh para aktivis seperti ACT UP (1987) didesakkan agar ditangani pemerintah.</p>
      <table class="data">
        <tr><th>undang-undang</th><th>tarif pajak penghasilan tertinggi</th></tr>
        <tr><td>sebelum 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Economic Recovery Tax Act, 1981</td><td>${M.topRate(1982)}% (sejak 1982)</td></tr>
        <tr><td>Tax Reform Act, 1986</td><td>${M.topRate(1988)}% (sejak 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: "Pemilu 1980 dan 1984; Reaganomics",
  },
  {
    kicker: '9.3', title: "Berakhirnya Perang Dingin", sub: "dari penumpukan senjata hingga runtuhnya Uni Soviet",
    body: `
      <p class="lede">Reagan menentang komunisme dengan pidato, diplomasi, intervensi militer terbatas, dan penumpukan senjata nuklir dan konvensional; lalu, bersama Mikhail Gorbachev, ia bernegosiasi. Antara 1989 dan 1991 blok Soviet runtuh.</p>
      <p><b>Perang Dingin ala Reagan.</b> Ia meninggalkan détente, menyebut Uni Soviet “kekaisaran jahat” (1983) dan mengusulkan <b>Strategic Defense Initiative</b> (SDI, “Star Wars”), perisai rudal di luar angkasa. Belanja pertahanan federal (dalam dolar berjalan) naik dari ${bn(M.DEFENSE.y1980)} setahun (1980) menjadi ${bn(M.DEFENSE.y1989)} (1989). <b>Doktrin Reagan</b> membantu pasukan antikomunis: mujahidin Afghanistan melawan pendudukan Soviet, Contra melawan pemerintah Sandinista Nikaragua. Pasukan AS menyerbu Grenada (1983). Dalam <b>skandal Iran–Contra</b> (terungkap 1986), para pejabat diam-diam menjual senjata kepada Iran dan mengirim keuntungannya kepada Contra, melanggar Boland Amendment Kongres.</p>
      <p><b>Gorbachev.</b> Memimpin sejak 1985, ia berusaha menyelamatkan ekonomi Soviet yang stagnan dengan <b>glasnost</b> (keterbukaan) dan <b>perestroika</b> (restrukturisasi). Ia dan Reagan bertemu di Jenewa (1985), Reykjavík (1986), dan Washington, tempat mereka menandatangani <b>Perjanjian INF</b> (1987), yang pertama menghapus satu kelas penuh rudal nuklir. Di Berlin pada 1987 Reagan berkata: “Tuan Gorbachev, robohkan tembok ini!”</p>
      <p><b>1989–1991.</b> Gorbachev tidak mau memakai kekerasan untuk mempertahankan Eropa Timur. Solidaritas Polandia memenangkan pemilu; pemerintah komunis jatuh di seluruh kawasan; pada ${day('1989-11-09')} Jerman Timur membuka Tembok Berlin. Jerman bersatu kembali pada 1990. Republik-republik Soviet menyatakan kemerdekaan, dan pada ${day('1991-12-26')} USSR bubar menjadi lima belas negara. Para sejarawan menimbang sebab-sebabnya: belanja dan tekanan militer Amerika, diplomasi Reagan, serta perubahan politik dan masalah ekonomi di dalam Uni Soviet dan Eropa Timur, semuanya berperan.</p>
      <table class="data">
        <tr><th>tahun</th><th>peristiwa</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>Setelah Perang Dingin.</b> George H. W. Bush berbicara tentang “tatanan dunia baru”. AS menyerbu Panama (1989) dan memimpin koalisi yang didukung PBB yang mengusir Irak dari Kuwait dalam <b>Perang Teluk Persia</b> (1991). Ada misi penjaga perdamaian dan militer baru di Somalia, Bosnia (Perjanjian Dayton, 1995) dan Kosovo (1999); NATO menerima bekas negara Pakta Warsawa; Clinton menjadi tuan rumah <b>Perjanjian Oslo</b> antara Israel dan Palestina (1993) dan mendorong perdagangan lewat APEC. Orang Amerika terus berdebat tentang kapan dan bagaimana menggunakan kekuatan Amerika.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: "Blok Soviet pecah, 1989–1991",
  },
  {
    kicker: '9.4', title: "Ekonomi yang berubah", sub: "komputer, internet, jasa, dan perdagangan global",
    body: `
      <p class="lede">Teknologi digital meningkatkan produktivitas dan menarik Amerika Serikat lebih jauh ke dalam ekonomi dunia. Pekerjaan beralih dari manufaktur ke jasa, serikat pekerja menyusut, dan upah kelas pekerja dan menengah stagnan sementara ketimpangan membesar.</p>
      <p><b>Revolusi digital.</b> Komputer keluar dari laboratorium riset militer dan perusahaan besar menuju rumah dan kantor: Apple II (1977) dan IBM PC (1981), perangkat lunak Microsoft, lalu internet, yang tumbuh dari ARPANET milik Departemen Pertahanan. World Wide Web karya Tim Berners-Lee (1991) dan peramban populer pertama (1993) membukanya bagi semua orang. E-commerce, mesin pencari dan, setelah 2007, ponsel pintar serta media sosial mengubah kehidupan sehari-hari, memberi orang akses informasi yang jauh lebih luas, dan menciptakan perilaku serta jaringan sosial baru. Ledakan <b>dot-com</b> berakhir dengan kejatuhan pada 2000.</p>
      <p><b>Globalisasi.</b> Komunikasi digital memungkinkan perusahaan Amerika berdagang, berinvestasi, dan berproduksi di seluruh dunia. <b>North American Free Trade Agreement</b> (NAFTA, 1994) menghapus sebagian besar hambatan dagang dengan Kanada dan Meksiko; Organisasi Perdagangan Dunia menyusul pada 1995, dan Tiongkok bergabung pada 2001. Konsumen mendapat barang lebih murah; banyak kota pabrik kehilangan pabriknya, dan perdagangan bebas tetap diperdebatkan.</p>
      <p><b>Jasa naik, manufaktur turun.</b> Lapangan kerja manufaktur memuncak pada ${M.MFG_JOBS.peakYear} sebesar ${mn(M.MFG_JOBS.peak / 1000)} pekerjaan dan turun menjadi ${mn(M.MFG_JOBS.y2010 / 1000)} pada 2010, akibat otomatisasi dan persaingan impor. Pekerjaan penyedia jasa (kesehatan, ritel, keuangan, pendidikan, perangkat lunak) kira-kira berlipat dua, dari ${mn(M.SERV_N[0][1])} pada 1980 menjadi ${mn(M.SERV_N[M.SERV_N.length - 1][1])} pada 2024. Timur Laut dan Midwest industri menjadi <b>Rust Belt</b>.</p>
      <table class="data">
        <tr><th></th><th>1980-an</th><th>2000</th><th>2024</th></tr>
        <tr><td>manufaktur, % dari pekerjaan</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>anggota serikat, % dari pekerja</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>penyedia jasa, % dari pekerjaan</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Buruh dan upah.</b> Keanggotaan serikat turun separuh, terutama di industri swasta, karena pekerjaan pabrik berserikat menghilang dan pengusaha serta undang-undang menjadi kurang bersahabat terhadap pengorganisasian. Upah riil kelas pekerja dan menengah Amerika stagnan, sementara pendapatan di puncak naik cepat: jurang yang melebar antara kaya dan miskin. Banyak keluarga bertahan hanya dengan menambah pencari nafkah kedua, sering seorang perempuan, atau dengan berutang.</p>
      <p>Gambar ini menggambar kedua pangsa itu tahun demi tahun (sumber: Bureau of Labor Statistics). Di kiri, sebuah pabrik tenggelam bersama jumlah pekerjaan manufaktur dan sebuah menara naik bersama sektor jasa, satu jendela untuk setiap tiga juta.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: "Manufaktur, jasa, dan serikat pekerja, 1980–2024",
  },
  {
    kicker: '9.5', title: "Migrasi dan imigrasi pada 1990-an dan 2000-an", sub: "Sun Belt, dan pendatang baru dari Amerika Latin dan Asia",
    body: `
      <p class="lede">Orang Amerika terus berpindah ke selatan dan barat, dan Selatan serta Barat memperoleh bobot politik, ekonomi, dan budaya yang lebih besar. Imigrasi dari Amerika Latin dan Asia meningkat tajam, mengubah budaya Amerika dan menyediakan tenaga kerja penting.</p>
      <p><b>Sun Belt.</b> Pekerjaan di bidang pertahanan, dirgantara, energi, dan teknologi, pendingin udara, biaya dan pajak yang lebih rendah, serta para pensiunan menarik orang ke Selatan dan Barat Daya: ke Houston, Dallas, Atlanta, Phoenix, Las Vegas dan Florida, serta ke Silicon Valley di California. Atlanta dan kota-kota Selatan lain menjadi pusat bisnis dan budaya populer, seperti hip-hop. Kursi di DPR, dan karenanya suara elektoral, mengikuti jumlah penduduk. Setelah tiap sensus kursi berpindah:</p>
      <table class="data">
        <tr><th>Kursi DPR</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>perubahan</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Sebagian besar Sun Belt memilih Republik pada periode ini, sehingga pertumbuhannya menambah bobot politik gerakan konservatif.</p>
      <p><b>Imigrasi baru.</b> Immigration and Nationality Act 1965 telah mengakhiri kuota asal kebangsaan. Penduduk kelahiran luar negeri tumbuh dari ${mn(F(1980)[1])} (${F(1980)[2]}% warga Amerika) pada 1980 menjadi ${mn(F(2000)[1])} (${F(2000)[2]}%) pada 2000 dan ${mn(F(2022)[1])} (${F(2022)[2]}%) pada 2022. Sebagian besar berasal dari Amerika Latin (terutama Meksiko, juga Amerika Tengah dan Karibia) dan dari Asia (Tiongkok, India, Filipina, Vietnam, Korea). Warga Amerika keturunan Hispanik tumbuh dari ${mn(H(1980)[1])} (${H(1980)[2]}%) pada 1980 menjadi ${mn(H(2020)[1])} (${H(2020)[2]}%) pada 2020; warga Amerika keturunan Asia dari sekitar ${M.ASIAN[0][1]} juta menjadi ${M.ASIAN[1][1]} juta (kategori sensus berbeda-beda).</p>
      <p><b>Undang-undang dan perdebatan.</b> <b>Immigration Reform and Control Act</b> (IRCA, ${M.IRCA.year}) memberi status hukum kepada sekitar ${M.IRCA.legalized} juta imigran tanpa dokumen dan, untuk pertama kalinya, menghukum pengusaha yang mempekerjakan pekerja tanpa dokumen. Immigration Act 1990 menaikkan jumlah imigran legal. Proposition 187 California (1994) berusaha menolak layanan publik bagi imigran tanpa dokumen dan diblokir di pengadilan. Orang Amerika berdebat soal keamanan perbatasan, jalur menuju kewarganegaraan, pendidikan dwibahasa, serta biaya dan sumbangan para imigran.</p>
      <p><b>Dampak.</b> Para imigran bekerja di pertanian, konstruksi, jasa, dan teknologi tinggi. Televisi berbahasa Spanyol (Univision), makanan, musik, dan tulisan seperti <i>The Joy Luck Club</i> (1989) karya Amy Tan masuk ke arus utama, dan stereotip orang Amerika keturunan Asia sebagai “minoritas teladan” menutupi keberagaman komunitas mereka.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: "Kursi DPR berpindah ke Sun Belt",
  },
  {
    kicker: '9.6', title: "Tantangan abad ke-21", sub: "terorisme, perang, kebebasan, energi, dan krisis keuangan",
    body: `
      <p class="lede">Setelah serangan 11 September 2001, kebijakan luar negeri Amerika berpusat pada perang melawan terorisme, dengan perang panjang dan kontroversial di Afghanistan dan Irak. Di dalam negeri, bangsa ini berdebat soal keamanan dan kebebasan sipil, minyak dan iklim, serta cara pulih dari krisis keuangan terburuk sejak 1930-an.</p>
      <p><b>9/11.</b> Sembilan belas pembajak <b>al-Qaeda</b>, jaringan Osama bin Laden, membajak empat pesawat penumpang: dua menabrak World Trade Center di New York, satu menabrak Pentagon, dan satu jatuh di Pennsylvania setelah para penumpangnya melawan. ${n0(M.TERROR.dead911)} orang tewas.</p>
      <p><b>Perang.</b> Pada ${day('2001-10-07')} AS menyerang Afghanistan, yang pemerintah Taliban-nya melindungi al-Qaeda. Pada ${day('2003-03-20')} AS menyerbu Irak, dengan alasan senjata pemusnah massal yang tidak pernah ditemukan; Saddam Hussein jatuh, tetapi pemberontakan dan perang sektarian menyusul. Pasukan AS di Irak memuncak sekitar ${n0(M.TERROR.iraqPeak)} selama “lonjakan” 2007 dan pergi pada Desember 2011. Bin Laden tewas di Pakistan pada Mei 2011. Perang di Afghanistan, yang terpanjang dalam sejarah Amerika, mencapai sekitar ${n0(M.TERROR.afgPeak)} pasukan pada 2010–11 dan berakhir dengan penarikan pada Agustus 2021 saat Taliban merebut kembali negara itu. ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} anggota militer Amerika tewas di Irak dan ${M.TERROR.afgDead} di Afghanistan, serta jauh lebih banyak warga Irak dan Afghanistan.</p>
      <p><b>Keamanan dan kebebasan.</b> <b>USA PATRIOT Act</b> (2001) memperluas kewenangan pengawasan pemerintah; Departemen Keamanan Dalam Negeri dibentuk (2002). Penahanan tanpa batas waktu di Teluk Guantánamo, metode interogasi yang keras dan penyiksaan di Abu Ghraib (2004), serta pengawasan massal oleh National Security Agency memunculkan pertanyaan tentang kebebasan sipil dan hak asasi manusia, begitu pula prasangka terhadap orang Amerika Muslim dan Arab.</p>
      <p><b>Energi dan lingkungan.</b> Konflik di Timur Tengah yang kaya minyak dan bukti perubahan iklim memicu perdebatan tentang ketergantungan pada bahan bakar fosil dan dampak konsumsi terhadap lingkungan: soal pengeboran dan fracking, standar bahan bakar dan energi terbarukan, serta perjanjian internasional tentang emisi (Kyoto, 1997; Paris, 2015).</p>
      <p><b>Krisis keuangan.</b> Gelembung perumahan yang dibangun di atas hipotek “subprime” berisiko pecah; Lehman Brothers bangkrut pada September 2008. Kongres meloloskan penyelamatan bank ${bn(M.CRISIS.tarp)} (TARP) dan, pada 2009, stimulus ${bn(M.CRISIS.arra)}. <b>Resesi Besar</b> berlangsung dari ${M.CRISIS.recession[0]} hingga ${M.CRISIS.recession[1]}; pengangguran memuncak ${M.CRISIS.peak.toFixed(1)}% pada ${M.CRISIS.peakMonth}. Dodd–Frank Act (2010) memperketat regulasi keuangan. Pada 2020 pandemi COVID-19 sempat menaikkan pengangguran lagi.</p>
      <p>Meski menghadapi tantangan ini, Amerika Serikat tetap menjadi kekuatan terkemuka dunia, dengan ekonomi dan militer terbesar.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: "Perang melawan terorisme; Resesi Besar",
  },
  {
    kicker: '9.7', title: "Sebab-akibat pada Periode 9", sub: "apa yang berubah setelah 1980, dan apa penyebabnya",
    body: `
      <p class="lede">Keterampilan periode ini adalah sebab-akibat: menjelaskan sebab dan akibat perubahan serta menimbang mana yang paling penting. Pertanyaan College Board untuk itu: seberapa signifikan dampak perubahan setelah 1980 terhadap identitas nasional Amerika?</p>
      <p>Pada garis waktu, tiap peristiwa naik pada tahunnya (merah politik, biru dunia, abu-abu ekonomi dan masyarakat), dan busur tinta menghubungkan sebab dengan akibatnya.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>hilangnya kepercayaan pada pemerintah pada 1970-an; pengorganisasian New Right</td><td>terpilihnya Reagan (1980); pemotongan pajak dan deregulasi</td></tr>
        <tr><td>penumpukan senjata; reformasi Gorbachev; kegagalan ekonomi Soviet; pemberontakan rakyat Eropa Timur</td><td>berakhirnya Perang Dingin (1989–1991)</td></tr>
        <tr><td>berakhirnya Perang Dingin</td><td>intervensi baru (Perang Teluk, Bosnia, Kosovo); perdebatan tentang kekuatan Amerika</td></tr>
        <tr><td>komputer dan internet; perdagangan bebas (NAFTA, WTO)</td><td>ekonomi jasa; lebih sedikit pekerjaan pabrik dan serikat; upah stagnan, ketimpangan meningkat</td></tr>
        <tr><td>undang-undang imigrasi 1965; pekerjaan dan ekonomi Amerika Latin dan Asia</td><td>bangsa yang lebih beragam; perdebatan kebijakan imigrasi</td></tr>
        <tr><td>pekerjaan dan iklim di Selatan dan Barat</td><td>pertumbuhan dan bobot politik Sun Belt</td></tr>
        <tr><td>serangan 9/11</td><td>perang di Afghanistan dan Irak; Patriot Act dan Homeland Security; perdebatan soal kebebasan</td></tr>
        <tr><td>gelembung perumahan dan pinjaman berisiko</td><td>krisis 2008 dan Resesi Besar; penyelamatan bank, stimulus, Dodd–Frank</td></tr>
      </table>
      <p><b>Menyusun argumen.</b> Jawaban yang kuat menimbang sebab, bukan sekadar mendaftarnya. Apakah Perang Dingin dimenangkan oleh tekanan Amerika, atau sistem Soviet runtuh dari dalam? Apakah menurunnya manufaktur lebih disebabkan perdagangan atau teknologi? Apakah gerakan konservatif mengecilkan pemerintah, atau terutama menggeser prioritasnya? Bukti bisa mendukung lebih dari satu jawaban: perkuat, kualifikasi, atau modifikasi klaim dengan bukti yang berlawanan arah.</p>
      <p><b>Kesinambungan dan perubahan.</b> Perdebatan tentang ukuran pemerintah, imigrasi, dan peran Amerika di dunia berlangsung sejak periode-periode awal pelajaran hingga sekarang. Yang berubah adalah latarnya: satu negara adidaya, ekonomi digital dan global, dan penduduk yang lebih beragam dari sebelumnya. Pemilu mencatat perubahan itu: pada 2008 orang Amerika memilih Barack Obama, presiden Afrika-Amerika pertama.</p>
      `,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Periode 9 dalam satu garis",
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: "Dunia sebagai ubin heksagon relief kertas. Tahunnya berjalan dari 1980 sampai 2020.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: "Amerika Serikat: setelah 1991 satu-satunya negara adidaya dunia, dengan ekonomi dan militer terbesar.", facts: () => [["kelahiran luar negeri, 1980", `${F(1980)[2]}%`], ["kelahiran luar negeri, 2022", `${F(2022)[2]}%`]] },
  bloc: { text: "Uni Soviet dan satelit-satelit Pakta Warsawa-nya. Antara Juni 1989 dan Desember 1991 pemerintah komunis tiap negara jatuh atau republiknya menyatakan kemerdekaan.", facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [["memisahkan diri", `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : "belum ada"]]; } },
  links: { text: "Tautan ekonomi global: perdagangan dengan Jepang pada 1980-an, World Wide Web dari CERN (1991), NAFTA (1994), perangkat lunak dan jasa dari India, dan masuknya Tiongkok ke Organisasi Perdagangan Dunia (2001). Manik merah adalah barang, uang, dan data yang bergerak.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', "1995; Tiongkok bergabung 2001"]] },
  // 9.2
  us80: { text: "48 negara bagian bawah, masing-masing ditinggikan dengan warna kandidat yang memenangkannya. Hasil masuk dari timur saat tempat pemungutan suara ditutup.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ["suara elektoral", `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ["suara rakyat", `${e.pop[0]}% banding ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: "Negara bagian yang dimenangkan Reagan. Pada 1980 ia menang di semua kecuali enam negara bagian dan DC; pada 1984, semua kecuali Minnesota, kampung halaman lawannya Walter Mondale, dan DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ["suara elektoral", `${e.ev[0]}`]]; } },
  demStates: { text: "Negara bagian yang dimenangkan lawan Demokratnya: Jimmy Carter pada 1980 (Georgia, Minnesota, Maryland, West Virginia, Rhode Island, Hawaii), Walter Mondale pada 1984 (Minnesota). Masing-masing juga menang di DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ["suara elektoral", `${e.ev[1]}`]]; } },
  taxRate: { text: "Tarif pajak penghasilan federal tertinggi, tarif yang dibayar pada lapisan penghasilan teratas. Ekonomi sisi penawaran berpendapat bahwa memotongnya akan mendorong investasi. Tiang-tiang menandai dua undang-undang saat ditandatangani.", facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ["tarif tertinggi", `${M.topRate(M.reaganYear(s.c))}%`], ['laws', "ERTA 1981; Tax Reform Act 1986"]] },
  debt: { text: "Utang federal bruto pada akhir tiap tahun fiskal. Pemotongan pajak dan belanja pertahanan yang lebih tinggi, dengan program domestik yang sebagian besar utuh, menghasilkan defisit besar.", facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ["defisit 1980 → 1986", `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: "Eropa dan Uni Soviet bagian barat. Peta berjalan dari pemilu Polandia Juni 1989 hingga berakhirnya Uni Soviet pada Desember 1991.", facts: s => [['date', month(cy(s))]] },
  bloc89: { text: "Blok Soviet: republik-republik Soviet dan negara Pakta Warsawa di Eropa Timur, di bawah kekuasaan komunis yang didukung Moskow.", facts: s => [['date', month(cy(s))], ["masih di dalam blok", `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: "Negara yang telah memisahkan diri: pemerintah komunis mereka jatuh pada 1989, dan republik-republik Soviet menyatakan kemerdekaan pada 1990–1991.", facts: s => { const b = M.lastBreak(cy(s)); return [["memisahkan diri", `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : "belum ada"], ['when', b ? day(b.date) : '']]; } },
  wall: { text: "Tembok Berlin: segmen beton dengan pipa bundar di atasnya, zona kematian, menara pengawas, dan tembok dalam, dengan Gerbang Brandenburg terkurung di dalam zona itu (tempat Reagan berkata “Robohkan tembok ini!” pada 1987). Tembok itu memisahkan Berlin Barat dari Jerman Timur sejak 1961; pada malam 9 November 1989 pos-pos penyeberangannya dibuka, dan sepanjang 1990 tembok itu dirobohkan.", facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ["orang tewas di sana", `setidaknya ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: "Warga Berlin Timur. Setelah pengumuman yang membingungkan pada 9 November 1989, kerumunan berkumpul di pos-pos penyeberangan sampai para penjaga membiarkan mereka lewat.", facts: () => [["malam tanggal", day('1989-11-09')]] },
  west: { text: "Warga Berlin Barat, yang menyambut kerumunan yang datang dan memanjat Tembok.", facts: () => [["Jerman bersatu kembali", day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: "Pangsa pekerjaan, tahun demi tahun, dari Bureau of Labor Statistics.", facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: "Manufaktur: pangsanya dari pekerjaan nonpertanian (kurva) dan jumlah pekerjaan (pabrik). Otomatisasi dan impor memangkas pekerjaan pabrik; produksinya sendiri terus tumbuh.", facts: s => [['year', `${yearOf(ey(s))}`], ["pangsa pekerjaan", `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: "Anggota serikat sebagai pangsa dari pekerja upah dan gaji (serinya dimulai pada 1983).", facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ["anggota serikat", `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: "Tonggak teknologi dan perdagangan.", facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `Pabrik tenggelam bersama jumlah pekerjaan manufaktur; menara naik bersama pekerjaan penyedia jasa. Setiap figur di depan mewakili ${M.JOBS_PER_FIGURE} juta pekerjaan.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: "Pekerjaan penyedia jasa: ritel, kesehatan, pendidikan, keuangan, pemerintahan, perangkat lunak, dan lainnya. Satu jendela untuk setiap tiga juta.", facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ["pangsa pekerjaan", `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: "Amerika Serikat setelah tiap sensus, 1990 hingga 2020: tiap negara bagian ditinggikan sesuai kursi DPR yang diperoleh (merah) atau hilang (biru) sejak sensus 1980.", facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ["kursi berpindah sejak 1980", `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: "Negara bagian yang mendapat kursi DPR: Sun Belt di Selatan dan Barat.", facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} kursi (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: "Negara bagian yang kehilangan kursi DPR: Timur Laut dan Midwest industri.", facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} kursi (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: "Orang-orang berpindah: imigran dari Meksiko, Amerika Tengah, dan Karibia (ke utara melintasi perbatasan dan selat) dan dari Asia (melintasi Pasifik), serta orang Amerika yang pindah dari Rust Belt dan Timur Laut ke Sun Belt (abu-abu).", facts: () => [["kelahiran luar negeri, 1980", `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ["kelahiran luar negeri, 2000", `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ["kelahiran luar negeri, 2022", `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: "Dari New York dan Washington, yang diserang pada 11 September 2001, ke Afghanistan dan Irak.", facts: s => [['date', month(wy(s))]] },
  afghan: { text: "Perang di Afghanistan: sejak Oktober 2001 melawan al-Qaeda dan pemerintah Taliban yang melindunginya; perang terpanjang dalam sejarah Amerika. Pasukan membesar dan mengecil mengikuti jumlah pasukan AS. Pin di Pakistan adalah Abbottabad, tempat pasukan AS membunuh Osama bin Laden pada Mei 2011.", facts: () => [['began', day('2001-10-07')], ['peak', `sekitar ${n0(M.TERROR.afgPeak)} pasukan AS (2010–11)`], ["korban jiwa AS", M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: "Perang Irak: invasi pada Maret 2003 yang menggulingkan Saddam Hussein, lalu bertahun-tahun pemberontakan. Pasukan membesar dan mengecil mengikuti jumlah pasukan AS.", facts: () => [['began', day('2003-03-20')], ['peak', `sekitar ${n0(M.TERROR.iraqPeak)} pasukan AS (2007)`], ["korban jiwa AS", M.TERROR.iraqDead], ["pasukan AS keluar", day('2011-12-18')]] },
  unemp: { text: "Tingkat pengangguran, rata-rata tahunan. Resesi Besar terjadi setelah gelembung perumahan pecah; lonjakan pada 2020 adalah pandemi COVID-19. Tiang penanda menandai bangkrutnya Lehman Brothers dan keadaan darurat nasional akibat COVID-19.", facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ["puncak bulanan", `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: "Periode 9 dalam satu garis: setiap peristiwa naik pada tahunnya.", facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: "Para presiden pada periode ini di garis waktu.", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: "Politik: pemilu, undang-undang, dan peran pemerintah.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: "Dunia: berakhirnya Perang Dingin dan perang melawan terorisme.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: "Ekonomi dan masyarakat.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: "Busur tinta menghubungkan sebab dengan akibatnya, digambar saat akibat itu terjadi.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
