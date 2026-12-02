// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. One page per topic of the College Board's Period 9 (1980–present). Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const [E80, E84] = M.ELECTIONS;
const mn = x => `${x.toFixed(1)} million`;
const n0 = x => Math.round(x).toLocaleString('en-US');
const bn = x => `$${n0(x)} bilion`;
const tr = x => `$${(x / 1000).toFixed(2)} trilion`;
const debt = y => M.DEBT.find(d => d[0] === y)[1];
const at = (S, y) => S.find(d => d[0] === y)[1];
const F = y => M.FOREIGN.find(d => d[0] === y);
const H = y => M.HISPANIC.find(d => d[0] === y);
const seat = (st, k) => M.SEATS[st][k];
const ch = st => { const d = seat(st, 4) - seat(st, 0); return `${d > 0 ? '+' : '−'}${Math.abs(d)}`; };
const yearOf = c => Math.floor(c);
const month = t => { const y = Math.floor(t), m = Math.min(11, Math.floor((t - y) * 12)); return `${["Jan", "Feb", "Mac", "Apr", "Mei", "Jun", "Jul", "Ogo", "Sep", "Okt", "Nov", "Dis"][m]} ${y}`; };
const day = d => { const [y, m, dd] = d.split('-').map(Number); return `${dd} ${["Januari", "Februari", "Mac", "April", "Mei", "Jun", "Julai", "Ogos", "September", "Oktober", "November", "Disember"][m - 1]} ${y}`; };

export const PAGES = [
  {
    kicker: "Tempoh 9", title: "Konservatisme dan zaman global", sub: "1980–kini",
    body: `
      <p class="lede">Selepas 1980 sebuah gerakan konservatif memenangi Rumah Putih dan mengubah syarat politik Amerika; Perang Dingin berakhir; dan ekonomi digital yang global serta gelombang baharu imigresen membentuk semula kerja dan masyarakat Amerika.</p>
      <p><b>Konteksnya.</b> Menjelang 1980 ramai rakyat Amerika telah hilang kepercayaan terhadap keupayaan kerajaan persekutuan menyelesaikan masalah. Perang Vietnam, skandal Watergate, stagflasi dan kejutan minyak 1970-an, serta krisis tebusan Iran (1979–1981) semuanya menghakis kepercayaan. Pada masa yang sama, <b>New Right</b> telah giat bergerak sejak kempen Barry Goldwater pada 1964: konservatif pasaran bebas, antikomunis, dan konservatif beragama yang bimbang dengan perubahan sosial 1960-an dan 1970-an.</p>
      <p>Tiga konsep utama tempoh ini:</p>
      <table class="data">
        <tr><th></th><th>konsep utama</th><th>topik</th></tr>
        <tr><td>9.1</td><td>Gerakan konservatif yang baru menaik mencapai beberapa matlamat politik dan dasar pada 1980-an dan terus membentuk perdebatan awam.</td><td>9.2</td></tr>
        <tr><td>9.2</td><td>Perubahan teknologi, ekonomi dan demografi: komputer dan internet, ekonomi perkhidmatan, kebangkitan Sun Belt, imigresen dari Amerika Latin dan Asia.</td><td>9.4, 9.5</td></tr>
        <tr><td>9.3</td><td>Berakhirnya Perang Dingin dan cabaran baharu memaksa negara menentukan semula dasar luarnya: campur tangan selepas 1991, dan perang terhadap keganasan selepas 11 September 2001.</td><td>9.3, 9.6</td></tr>
      </table>
      <p>Ia berkait dengan tempoh terdahulu: Great Society (8.9) menubuhkan program yang akan diserang kaum konservatif; détente (8.2) mendahului berakhirnya Perang Dingin; undang-undang imigresen 1965 (8.9) membuka jalan kepada imigresen dari Asia dan Amerika Latin; undang-undang alam sekitar 1970-an membentuk perdebatan kemudian tentang iklim.</p>
      <p>Rajah ini ialah dunia dari ${M.COVER.from} hingga ${M.COVER.to}. Kesatuan Soviet dan negara satelitnya di Eropah Timur (biru) tenggelam antara 1989 dan 1991, meninggalkan Amerika Syarikat (merah) sebagai satu-satunya kuasa besar. Pautan merah menjalar keluar daripadanya apabila perjanjian perdagangan, pelaburan dan internet mengikat ekonomi dunia bersama.</p>`,
    cam: { target: [ST.cover, 0, 2.0], az: 0, el: 58, dist: 86 }, lit: 'bloc', look: {}, scene: 'cover',
    fig: "Dunia, 1980–2020",
  },
  {
    kicker: '9.2', title: "Reagan dan konservatisme", sub: "New Right berkuasa, dan perdebatan selepasnya",
    body: `
      <p class="lede">Pemilihan Ronald Reagan pada 1980 membolehkan kaum konservatif mengurangkan cukai dan meneruskan penyahkawalseliaan, walaupun banyak bahagian kerajaan yang mereka kritik kekal kerana pengundi mahukannya.</p>
      <p><b>New Right.</b> Akarnya: <i>National Review</i> karya William F. Buckley (1955); ekonomi pasaran bebas Milton Friedman; kempen Phyllis Schlafly yang menghentikan Equal Rights Amendment; pemberontakan cukai Proposition 13 di California (1978); dan <b>Religious Right</b>, konservatif evangelis dan agama lain yang berhimpun dalam kumpulan seperti <b>Moral Majority</b> (1979) pimpinan Jerry Falwell dan Focus on the Family (1977), yang menentang pengguguran selepas <i>Roe v. Wade</i> dan mahukan nilai keluarga tradisional dalam kehidupan awam.</p>
      <p><b>1980.</b> Reagan menewaskan Jimmy Carter dengan ${E80.ev[0]} undi elektoral berbanding ${E80.ev[1]}, memenangi ${E80.states[0]} negeri; Republikan menguasai Senat. Gabungannya menyatukan konservatif perniagaan, Religious Right, orang kulit putih Selatan dan “Reagan Democrats”, pengundi kolar biru yang meninggalkan parti New Deal. Dalam ucapan perasmiannya beliau berkata bahawa “${M.REAGAN.quote}.”</p>
      <p><b>Reaganomics.</b> <b>Ekonomi sisi penawaran</b> berpendapat bahawa cukai yang lebih rendah akan merangsang pelaburan dan pertumbuhan. Economic Recovery Tax Act 1981 mengurangkan kadar cukai pendapatan teratas daripada ${M.topRate(1980)}% kepada ${M.topRate(1982)}%; Tax Reform Act 1986 menurunkannya kepada ${M.topRate(1988)}%. Reagan meneruskan <b>penyahkawalseliaan</b> yang dimulakan di bawah Carter (syarikat penerbangan, pengangkutan lori) dan memecat pengawal trafik udara yang mogok (PATCO, 1981), satu tamparan kepada buruh berpersatuan. Dengan pemotongan cukai dan pengukuhan pertahanan, hutang kasar persekutuan meningkat daripada ${tr(debt(1980))} (1980) kepada ${tr(debt(1989))} (1989).</p>
      <p><b>Batasannya.</b> Kaum konservatif berhujah bahawa program liberal seperti kebajikan gagal mengurangkan kemiskinan, tetapi Social Security dan Medicare kekal popular dan sebahagian besarnya utuh. Reagan menggerakkan mahkamah ke kanan: Sandra Day O’Connor (1981, hakim wanita pertama), Antonin Scalia, Anthony Kennedy; William Rehnquist menjadi ketua hakim negara. Pada ${E84.year} beliau memenangi ${E84.states[0]} negeri dan ${E84.ev[0]} undi elektoral.</p>
      <p><b>Selepas Reagan.</b> George H. W. Bush (1989–1993) bersetuju menaikkan cukai pada 1990. Bill Clinton, seorang “New Democrat”, menandatangani NAFTA dan, selepas <b>Contract with America</b> oleh Newt Gingrich memberikan Republikan Dewan Perwakilan pada 1994 buat kali pertama dalam empat puluh tahun, pembaharuan kebajikan (1996) yang menggantikan AFDC dengan bantuan berhad masa. Perdebatan berterusan tentang perdagangan bebas, skop <b>jaringan keselamatan sosial</b> (penjagaan kesihatan, kebajikan), dan pembaharuan sistem kewangan. Begitu juga perdebatan sengit tentang imigresen, kepelbagaian dan tindakan afirmatif, peranan jantina dan struktur keluarga, serta krisis AIDS, yang didesak kerajaan menanganinya oleh aktivis seperti ACT UP (1987).</p>
      <table class="data">
        <tr><th>undang-undang</th><th>kadar cukai pendapatan teratas</th></tr>
        <tr><td>sebelum 1981</td><td>${M.topRate(1980)}%</td></tr>
        <tr><td>Economic Recovery Tax Act, 1981</td><td>${M.topRate(1982)}% (mulai 1982)</td></tr>
        <tr><td>Tax Reform Act, 1986</td><td>${M.topRate(1988)}% (mulai 1988)</td></tr>
      </table>`,
    cam: { target: [ST.reagan - 3.2, 2.2, -3.2], az: 0, el: 36, dist: 62 }, lit: 'reaganStates', look: {}, scene: 'reagan',
    fig: "Pilihan raya 1980 dan 1984; Reaganomics",
  },
  {
    kicker: '9.3', title: "Berakhirnya Perang Dingin", sub: "dari pengukuhan senjata hingga keruntuhan Kesatuan Soviet",
    body: `
      <p class="lede">Reagan menentang komunisme dengan ucapan, diplomasi, campur tangan ketenteraan terhad dan pengukuhan senjata nuklear dan konvensional; kemudian, bersama Mikhail Gorbachev, beliau berunding. Antara 1989 dan 1991 blok Soviet berpecah.</p>
      <p><b>Perang Dingin Reagan.</b> Beliau meninggalkan détente, menggelar Kesatuan Soviet “empayar jahat” (1983) dan mencadangkan <b>Strategic Defense Initiative</b> (SDI, “Star Wars”), perisai peluru berpandu di angkasa. Perbelanjaan pertahanan persekutuan (dalam dolar semasa) meningkat daripada ${bn(M.DEFENSE.y1980)} setahun (1980) kepada ${bn(M.DEFENSE.y1989)} (1989). <b>Doktrin Reagan</b> membantu pasukan antikomunis: mujahidin Afghanistan menentang penjajahan Soviet, Contra menentang kerajaan Sandinista Nicaragua. Tentera AS menyerang Grenada (1983). Dalam <b>skandal Iran–Contra</b> (terbongkar 1986), pegawai secara rahsia menjual senjata kepada Iran dan menghantar keuntungannya kepada Contra, melanggar Boland Amendment Kongres.</p>
      <p><b>Gorbachev.</b> Pemimpin sejak 1985, beliau cuba menyelamatkan ekonomi Soviet yang pegun dengan <b>glasnost</b> (keterbukaan) dan <b>perestroika</b> (penyusunan semula). Beliau dan Reagan bertemu di Geneva (1985), Reykjavík (1986) dan Washington, tempat mereka menandatangani <b>Perjanjian INF</b> (1987), yang pertama menghapuskan satu kelas penuh peluru berpandu nuklear. Di Berlin pada 1987 Reagan berkata: “Mr. Gorbachev, runtuhkan tembok ini!”</p>
      <p><b>1989–1991.</b> Gorbachev enggan menggunakan kekerasan untuk mempertahankan Eropah Timur. Solidarity di Poland memenangi pilihan raya; kerajaan komunis tumbang di seluruh rantau itu; pada ${day('1989-11-09')} Jerman Timur membuka Tembok Berlin. Jerman disatukan semula pada 1990. Republik-republik Soviet mengisytiharkan kemerdekaan, dan pada ${day('1991-12-26')} USSR dibubarkan menjadi lima belas negara. Ahli sejarah menimbang puncanya: perbelanjaan dan tekanan ketenteraan Amerika, diplomasi Reagan, serta perubahan politik dan masalah ekonomi dalam Kesatuan Soviet dan Eropah Timur semuanya penting.</p>
      <table class="data">
        <tr><th>tahun</th><th>peristiwa</th></tr>
        ${M.COLD_DATES.map(([y, t]) => `<tr><td>${y}</td><td>${t}</td></tr>`).join('')}
      </table>
      <p><b>Selepas Perang Dingin.</b> George H. W. Bush bercakap tentang “tatanan dunia baharu”. AS menyerang Panama (1989) dan mengetuai gabungan yang disokong PBB yang menghalau Iraq keluar dari Kuwait dalam <b>Perang Teluk Parsi</b> (1991). Terdapat misi pengaman dan ketenteraan baharu di Somalia, Bosnia (Perjanjian Dayton, 1995) dan Kosovo (1999); NATO menerima bekas negara Pakatan Warsaw; Clinton menjadi tuan rumah <b>Perjanjian Oslo</b> Israel–Palestin (1993) dan menggalakkan perdagangan melalui APEC. Rakyat Amerika terus berhujah tentang bila dan bagaimana kuasa Amerika harus digunakan.</p>`,
    cam: { target: [ST.cold + 1.8, 0.4, 4.8], az: 0, el: 48, dist: 68 }, lit: 'free', look: {}, scene: 'cold',
    fig: "Blok Soviet berpecah, 1989–1991",
  },
  {
    kicker: '9.4', title: "Ekonomi yang berubah", sub: "komputer, internet, perkhidmatan dan perdagangan global",
    body: `
      <p class="lede">Teknologi digital meningkatkan produktiviti dan menarik Amerika Syarikat lebih jauh ke dalam ekonomi dunia. Pekerjaan beralih daripada pembuatan kepada perkhidmatan, kesatuan sekerja mengecil, dan gaji kelas pekerja dan pertengahan tidak bergerak sementara ketaksamaan meningkat.</p>
      <p><b>Revolusi digital.</b> Komputer meninggalkan makmal penyelidikan tentera dan firma besar menuju ke rumah dan pejabat: Apple II (1977) dan IBM PC (1981), perisian Microsoft, kemudian internet, yang berkembang daripada ARPANET milik Jabatan Pertahanan. World Wide Web Tim Berners-Lee (1991) dan pelayar popular pertama (1993) membukanya kepada semua orang. E-dagang, enjin carian dan, selepas 2007, telefon pintar serta media sosial mengubah kehidupan harian, memberi orang akses yang jauh lebih banyak kepada maklumat, dan mewujudkan tingkah laku dan rangkaian sosial baharu. Ledakan <b>dot-com</b> berakhir dengan kejatuhan pada 2000.</p>
      <p><b>Globalisasi.</b> Komunikasi digital membolehkan firma Amerika berdagang, melabur dan mengeluarkan di seluruh dunia. <b>North American Free Trade Agreement</b> (NAFTA, 1994) menghapuskan kebanyakan halangan perdagangan dengan Kanada dan Mexico; Pertubuhan Perdagangan Dunia menyusul pada 1995, dan China menyertainya pada 2001. Pengguna mendapat barangan yang lebih murah; banyak pekan kilang kehilangan kilang mereka, dan perdagangan bebas kekal dipertikaikan.</p>
      <p><b>Perkhidmatan naik, pembuatan turun.</b> Pekerjaan pembuatan memuncak pada ${M.MFG_JOBS.peakYear} dengan ${mn(M.MFG_JOBS.peak / 1000)} pekerjaan dan susut kepada ${mn(M.MFG_JOBS.y2010 / 1000)} menjelang 2010, akibat automasi dan persaingan import. Pekerjaan penyediaan perkhidmatan (penjagaan kesihatan, runcit, kewangan, pendidikan, perisian) kira-kira berganda, daripada ${mn(M.SERV_N[0][1])} pada 1980 kepada ${mn(M.SERV_N[M.SERV_N.length - 1][1])} pada 2024. Timur Laut dan Midwest perindustrian menjadi <b>Rust Belt</b>.</p>
      <table class="data">
        <tr><th></th><th>1980-an</th><th>2000</th><th>2024</th></tr>
        <tr><td>pembuatan, % pekerjaan</td><td>${at(M.MFG, 1980)} (1980)</td><td>${at(M.MFG, 2000)}</td><td>${at(M.MFG, 2024)}</td></tr>
        <tr><td>ahli kesatuan, % pekerja</td><td>${at(M.UNION, 1983)} (1983)</td><td>${at(M.UNION, 2000)}</td><td>${at(M.UNION, 2024)}</td></tr>
        <tr><td>penyediaan perkhidmatan, % pekerjaan</td><td>${at(M.SERV, 1980)} (1980)</td><td>${at(M.SERV, 2000)}</td><td>${at(M.SERV, 2024)}</td></tr>
      </table>
      <p><b>Buruh dan gaji.</b> Keahlian kesatuan sekerja jatuh separuh, paling teruk dalam industri swasta, apabila pekerjaan kilang berkesatuan hilang dan majikan serta undang-undang menjadi kurang mesra terhadap penubuhan kesatuan. Gaji sebenar rakyat Amerika kelas pekerja dan pertengahan tidak bergerak, manakala pendapatan golongan teratas naik dengan pantas: jurang yang melebar antara kaya dan miskin. Banyak keluarga hanya mampu bertahan dengan menambah pencari nafkah kedua, selalunya seorang wanita, atau dengan berhutang.</p>
      <p>Rajah ini melukis kedua-dua bahagian tahun demi tahun (sumber: Bureau of Labor Statistics). Di sebelah kiri, sebuah kilang tenggelam bersama bilangan pekerjaan pembuatan dan sebuah menara naik bersama pekerjaan sektor perkhidmatan, satu tingkap bagi setiap tiga juta.</p>`,
    cam: { target: [ST.econ - 2.4, 0.2, 0], az: 0, el: 18, dist: 58 }, lit: 'mfg', look: {}, scene: 'econ',
    fig: "Pembuatan, perkhidmatan dan kesatuan sekerja, 1980–2024",
  },
  {
    kicker: '9.5', title: "Migrasi dan imigresen pada 1990-an dan 2000-an", sub: "Sun Belt, dan pendatang baharu dari Amerika Latin dan Asia",
    body: `
      <p class="lede">Rakyat Amerika terus berpindah ke selatan dan barat, dan Selatan serta Barat memperoleh pengaruh politik, ekonomi dan budaya yang lebih besar. Imigresen dari Amerika Latin dan Asia meningkat mendadak, mengubah budaya Amerika dan membekalkan tenaga kerja yang penting.</p>
      <p><b>Sun Belt.</b> Pekerjaan dalam pertahanan, aeroangkasa, tenaga dan teknologi, penghawa dingin, kos dan cukai yang lebih rendah, serta pesara menarik orang ke Selatan dan Barat Daya: ke Houston, Dallas, Atlanta, Phoenix, Las Vegas dan Florida, dan ke Silicon Valley di California. Atlanta dan bandar Selatan lain menjadi pusat perniagaan dan budaya popular, seperti hip-hop. Kerusi di Dewan Perwakilan, dan seterusnya undi elektoral, mengikut penduduk. Selepas setiap banci, kerusi berpindah:</p>
      <table class="data">
        <tr><th>kerusi Dewan</th>${M.CENSUS.map(y => `<th>${y}</th>`).join('')}<th>perubahan</th></tr>
        ${['TX', 'FL', 'CA', 'AZ', 'NY', 'PA', 'OH', 'IL', 'MI'].map(st => `<tr><td>${st}</td>${M.SEATS[st].map(v => `<td>${v}</td>`).join('')}<td>${ch(st)}</td></tr>`).join('')}
      </table>
      <p>Sebahagian besar Sun Belt mengundi Republikan dalam tempoh ini, jadi pertumbuhannya menambah pengaruh politik gerakan konservatif.</p>
      <p><b>Imigresen baharu.</b> Immigration and Nationality Act 1965 telah menamatkan kuota asal kebangsaan. Penduduk kelahiran luar negara meningkat daripada ${mn(F(1980)[1])} (${F(1980)[2]}% rakyat Amerika) pada 1980 kepada ${mn(F(2000)[1])} (${F(2000)[2]}%) pada 2000 dan ${mn(F(2022)[1])} (${F(2022)[2]}%) pada 2022. Kebanyakannya datang dari Amerika Latin (terutamanya Mexico, juga Amerika Tengah dan Caribbean) dan dari Asia (China, India, Filipina, Vietnam, Korea). Rakyat Amerika Hispanik meningkat daripada ${mn(H(1980)[1])} (${H(1980)[2]}%) pada 1980 kepada ${mn(H(2020)[1])} (${H(2020)[2]}%) pada 2020; rakyat Amerika Asia daripada kira-kira ${M.ASIAN[0][1]} juta kepada ${M.ASIAN[1][1]} juta (kategori banci berbeza).</p>
      <p><b>Undang-undang dan perdebatan.</b> <b>Immigration Reform and Control Act</b> (IRCA, ${M.IRCA.year}) memberikan status sah kepada kira-kira ${M.IRCA.legalized} juta pendatang tanpa dokumen dan, buat kali pertama, mengenakan hukuman kepada majikan yang mengambil pekerja tanpa dokumen. Immigration Act 1990 menaikkan bilangan pendatang sah. Proposition 187 California (1994) cuba menafikan perkhidmatan awam kepada pendatang tanpa dokumen dan disekat oleh mahkamah. Rakyat Amerika berhujah tentang keselamatan sempadan, laluan kepada kewarganegaraan, pendidikan dwibahasa serta kos dan sumbangan pendatang.</p>
      <p><b>Kesannya.</b> Pendatang bekerja dalam pertanian, pembinaan, perkhidmatan dan teknologi tinggi. Televisyen berbahasa Sepanyol (Univision), makanan, muzik dan penulisan seperti <i>The Joy Luck Club</i> (1989) karya Amy Tan memasuki arus perdana, dan stereotaip rakyat Amerika Asia sebagai “minoriti contoh” menyembunyikan kepelbagaian komuniti mereka.</p>`,
    cam: { target: [ST.mig - 1.0, 0.4, 0.4], az: 0, el: 52, dist: 56 }, lit: 'gain', look: {}, scene: 'mig',
    fig: "Kerusi Dewan berpindah ke Sun Belt",
  },
  {
    kicker: '9.6', title: "Cabaran abad ke-21", sub: "keganasan, perang, kebebasan, tenaga dan krisis kewangan",
    body: `
      <p class="lede">Selepas serangan 11 September 2001, dasar luar Amerika berpusat pada memerangi keganasan, dengan perang yang panjang dan kontroversi di Afghanistan dan Iraq. Di dalam negara, rakyat berhujah tentang keselamatan dan kebebasan sivil, minyak dan iklim, serta cara pulih daripada krisis kewangan terburuk sejak 1930-an.</p>
      <p><b>9/11.</b> Sembilan belas lanun udara <b>al-Qaeda</b>, rangkaian Osama bin Laden, merampas empat pesawat penumpang: dua melanggar World Trade Center di New York, satu melanggar Pentagon, dan satu terhempas di Pennsylvania selepas penumpangnya melawan. ${n0(M.TERROR.dead911)} orang terbunuh.</p>
      <p><b>Perang.</b> Pada ${day('2001-10-07')} AS menyerang Afghanistan, yang kerajaan Taliban-nya melindungi al-Qaeda. Pada ${day('2003-03-20')} ia menyerang Iraq, dengan alasan senjata pemusnah besar-besaran yang tidak pernah ditemui; Saddam Hussein tumbang, tetapi pemberontakan dan perang mazhab menyusul. Tentera AS di Iraq memuncak pada kira-kira ${n0(M.TERROR.iraqPeak)} semasa “lonjakan” 2007 dan keluar pada Disember 2011. Bin Laden dibunuh di Pakistan pada Mei 2011. Perang di Afghanistan, yang terpanjang dalam sejarah Amerika, mencapai kira-kira ${n0(M.TERROR.afgPeak)} tentera pada 2010–11 dan berakhir dengan pengunduran pada Ogos 2021 apabila Taliban merampas semula negara itu. ${M.TERROR.iraqDead[0].toUpperCase() + M.TERROR.iraqDead.slice(1)} anggota tentera Amerika terkorban di Iraq dan ${M.TERROR.afgDead} di Afghanistan, dan jauh lebih ramai rakyat Iraq dan Afghanistan.</p>
      <p><b>Keselamatan dan kebebasan.</b> <b>USA PATRIOT Act</b> (2001) meluaskan kuasa pengawasan kerajaan; Jabatan Keselamatan Dalam Negeri ditubuhkan (2002). Penahanan tanpa had di Teluk Guantánamo, kaedah soal siasat yang kejam dan penderaan di Abu Ghraib (2004), serta pengawasan beramai-ramai oleh National Security Agency menimbulkan persoalan tentang kebebasan sivil dan hak asasi manusia, begitu juga prasangka terhadap rakyat Amerika Islam dan Arab.</p>
      <p><b>Tenaga dan alam sekitar.</b> Konflik di Timur Tengah yang kaya minyak dan bukti perubahan iklim mencetuskan perdebatan tentang pergantungan pada bahan api fosil dan kesan penggunaan terhadap alam sekitar: tentang penggerudian dan fracking, piawaian bahan api dan tenaga boleh baharu, serta perjanjian antarabangsa tentang pelepasan (Kyoto, 1997; Paris, 2015).</p>
      <p><b>Krisis kewangan.</b> Gelembung perumahan yang dibina atas gadai janji “subprima” berisiko pecah; Lehman Brothers gagal pada September 2008. Kongres meluluskan penyelamatan bank (TARP) berjumlah ${bn(M.CRISIS.tarp)} dan, pada 2009, rangsangan berjumlah ${bn(M.CRISIS.arra)}. <b>Great Recession</b> berlangsung dari ${M.CRISIS.recession[0]} hingga ${M.CRISIS.recession[1]}; pengangguran memuncak pada ${M.CRISIS.peak.toFixed(1)}% pada ${M.CRISIS.peakMonth}. Dodd–Frank Act (2010) memperketat kawal selia kewangan. Pada 2020 pandemik COVID-19 seketika menaikkan semula pengangguran.</p>
      <p>Walaupun menghadapi cabaran ini, Amerika Syarikat kekal sebagai kuasa terkemuka dunia, dengan ekonomi dan tentera terbesar.</p>`,
    cam: { target: [ST.war + 1.2, 2.6, -3.0], az: 0, el: 32, dist: 68 }, lit: 'afghan', look: {}, scene: 'war',
    fig: "Perang terhadap keganasan; Great Recession",
  },
  {
    kicker: '9.7', title: "Sebab-akibat dalam Tempoh 9", sub: "apa yang berubah selepas 1980, dan apa puncanya",
    body: `
      <p class="lede">Kemahiran bagi tempoh ini ialah sebab-akibat: menerangkan punca dan kesan perubahan serta menimbang mana yang paling penting. Soalan College Board untuknya: sejauh manakah kesan perubahan selepas 1980 penting terhadap identiti nasional Amerika?</p>
      <p>Pada garis masa, setiap peristiwa naik pada tahunnya (merah politik, biru dunia, kelabu ekonomi dan masyarakat), dan lengkung dakwat menghubungkan sebab dengan akibatnya.</p>
      <table class="data">
        <tr><th>sebab</th><th>akibat</th></tr>
        <tr><td>kehilangan kepercayaan terhadap kerajaan pada 1970-an; gerakan New Right</td><td>pemilihan Reagan (1980); pemotongan cukai dan penyahkawalseliaan</td></tr>
        <tr><td>pengukuhan senjata; pembaharuan Gorbachev; kegagalan ekonomi Soviet; pemberontakan rakyat Eropah Timur</td><td>berakhirnya Perang Dingin (1989–1991)</td></tr>
        <tr><td>berakhirnya Perang Dingin</td><td>campur tangan baharu (Perang Teluk, Bosnia, Kosovo); perdebatan tentang kuasa Amerika</td></tr>
        <tr><td>komputer dan internet; perdagangan bebas (NAFTA, WTO)</td><td>ekonomi perkhidmatan; kurang pekerjaan kilang dan kesatuan; gaji tidak bergerak, ketaksamaan meningkat</td></tr>
        <tr><td>undang-undang imigresen 1965; pekerjaan dan ekonomi Amerika Latin dan Asia</td><td>negara yang lebih pelbagai; perdebatan tentang dasar imigresen</td></tr>
        <tr><td>pekerjaan dan iklim di Selatan dan Barat</td><td>pertumbuhan dan pengaruh politik Sun Belt</td></tr>
        <tr><td>serangan 9/11</td><td>perang di Afghanistan dan Iraq; Patriot Act dan Homeland Security; perdebatan tentang kebebasan</td></tr>
        <tr><td>gelembung perumahan dan pinjaman berisiko</td><td>krisis 2008 dan Great Recession; penyelamatan bank, rangsangan, Dodd–Frank</td></tr>
      </table>
      <p><b>Membina hujah.</b> Jawapan yang kukuh menimbang sebab, bukan sekadar menyenaraikannya. Adakah Perang Dingin dimenangi oleh tekanan Amerika, atau sistem Soviet runtuh dari dalam? Adakah kemerosotan pembuatan lebih disebabkan perdagangan atau teknologi? Adakah gerakan konservatif mengecilkan kerajaan, atau hanya mengalihkan keutamaannya? Bukti boleh menyokong lebih daripada satu jawapan: sokong, bataskan atau ubah suai sesuatu tuntutan dengan bukti yang bercanggah.</p>
      <p><b>Kesinambungan dan perubahan.</b> Perdebatan tentang saiz kerajaan, imigresen, dan peranan Amerika di dunia berlangsung sejak tempoh paling awal kursus ini hingga kini. Yang berubah ialah latarnya: satu kuasa besar, ekonomi digital dan global, dan penduduk yang lebih pelbagai berbanding sebelum ini. Pilihan raya mencatat perubahan itu: pada 2008 rakyat Amerika memilih Barack Obama, presiden Afrika-Amerika yang pertama.</p>`,
    cam: { target: [ST.cause - 1.0, 0.6, -3.6], az: 0, el: 60, dist: 84 }, lit: 'causes', look: {}, scene: 'cause',
    fig: "Tempoh 9 pada satu garis",
  },
];

const ev = s => M.electionAt(M.reaganYear(s.c));
const cy = s => M.coldYear(s.c), wy = s => M.warYear(s.c), ey = s => M.econYear(s.c);

export const PLATES = {
  // cover
  world: { text: "Dunia sebagai jubin heksagon relief kertas. Tahunnya berjalan dari 1980 hingga 2020.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['superpowers', M.coverYear(s.c) < M.WALL.soviet ? '2' : '1']] },
  usa: { text: "Amerika Syarikat: selepas 1991 satu-satunya kuasa besar dunia, dengan ekonomi dan tentera terbesar.", facts: () => [["kelahiran luar negara, 1980", `${F(1980)[2]}%`], ["kelahiran luar negara, 2022", `${F(2022)[2]}%`]] },
  bloc: { text: "Kesatuan Soviet dan negara satelit Pakatan Warsawnya. Antara Jun 1989 dan Disember 1991 kerajaan komunis setiap negara tumbang atau republiknya mengisytiharkan kemerdekaan.", facts: s => { const y = M.coverYear(s.c), b = M.lastBreak(y); return [["telah memisahkan diri", `${M.leftBy(y)} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}, ${month(b.t)}` : "belum ada"]]; } },
  links: { text: "Pautan ekonomi global: perdagangan dengan Jepun pada 1980-an, World Wide Web dari CERN (1991), NAFTA (1994), perisian dan perkhidmatan dari India, dan kemasukan China ke Pertubuhan Perdagangan Dunia (2001). Manik merah ialah barangan, wang dan data yang bergerak.", facts: s => [['year', `${yearOf(M.coverYear(s.c))}`], ['NAFTA', '1994'], ['WTO', "1995; China menyertai 2001"]] },
  // 9.2
  us80: { text: "48 negeri bawah, setiap satu dinaikkan dengan warna calon yang memenanginya. Keputusan masuk dari timur apabila pusat mengundi ditutup.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ["undi elektoral", `${e.r} ${e.ev[0]}, ${e.d} ${e.ev[1]}`], ["undi popular", `${e.pop[0]}% kepada ${e.pop[1]}%${e.third ? `; ${e.third[0]} ${e.third[1]}%` : ''}`]]; } },
  reaganStates: { text: "Negeri yang dimenangi Reagan. Pada 1980 beliau memenangi semua negeri kecuali enam dan DC; pada 1984, semua kecuali Minnesota, negeri asal lawannya Walter Mondale, dan DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['states', `${e.states[0]}`], ["undi elektoral", `${e.ev[0]}`]]; } },
  demStates: { text: "Negeri yang dimenangi lawan Demokratnya: Jimmy Carter pada 1980 (Georgia, Minnesota, Maryland, West Virginia, Rhode Island, Hawaii), Walter Mondale pada 1984 (Minnesota). Masing-masing juga memenangi DC.", facts: s => { const e = ev(s); return [['election', `${e.year}`], ['candidate', e.d], ["undi elektoral", `${e.ev[1]}`]]; } },
  taxRate: { text: "Kadar cukai pendapatan persekutuan teratas, kadar yang dibayar pada lapisan pendapatan tertinggi. Ekonomi sisi penawaran berpendapat bahawa mengurangkannya akan merangsang pelaburan. Tiang menandakan dua undang-undang ketika ditandatangani.", facts: s => [['year', `${yearOf(M.reaganYear(s.c))}`], ["kadar teratas", `${M.topRate(M.reaganYear(s.c))}%`], ['laws', "ERTA 1981; Tax Reform Act 1986"]] },
  debt: { text: "Hutang kasar persekutuan pada akhir setiap tahun fiskal. Pemotongan cukai dan perbelanjaan pertahanan yang lebih tinggi, dengan program domestik sebahagian besarnya utuh, membawa defisit yang besar.", facts: s => { const y = Math.min(M.reaganYear(s.c), 1989); return [['year', `${yearOf(y)}`], ['debt', tr(M.debtAt(y))], ["defisit 1980 → 1986", `${bn(M.DEFICIT.y1980)} → ${bn(M.DEFICIT.peak)}`]]; } },
  // 9.3
  europe: { text: "Eropah dan barat Kesatuan Soviet. Peta ini bermula dari pilihan raya Poland pada Jun 1989 hingga berakhirnya Kesatuan Soviet pada Disember 1991.", facts: s => [['date', month(cy(s))]] },
  bloc89: { text: "Blok Soviet: republik Soviet dan negara Pakatan Warsaw di Eropah Timur, di bawah pemerintahan komunis yang disokong Moscow.", facts: s => [['date', month(cy(s))], ["masih dalam blok", `${M.leftBy(3000) - M.leftBy(cy(s))} of ${M.leftBy(3000)}`]] },
  free: { text: "Negara yang telah memisahkan diri: kerajaan komunis mereka tumbang pada 1989, dan republik Soviet mengisytiharkan kemerdekaan pada 1990–1991.", facts: s => { const b = M.lastBreak(cy(s)); return [["telah memisahkan diri", `${M.leftBy(cy(s))} of ${M.leftBy(3000)}`], ['latest', b ? `${M.nameOf(b.country)}: ${b.what}` : "belum ada"], ['when', b ? day(b.date) : '']]; } },
  wall: { text: "Tembok Berlin: segmen konkrit dengan paip bulat di atas, jalur maut, menara kawal dan tembok dalam, dengan Pintu Gerbang Brandenburg terkandas dalam jalur itu (tempat Reagan berkata “Runtuhkan tembok ini!” pada 1987). Ia memutuskan Berlin Barat daripada Jerman Timur sejak 1961; pada malam 9 November 1989 lintasannya dibuka, dan sepanjang 1990 ia dirobohkan.", facts: s => [['built', `${M.WALL.built}`], ['opened', day('1989-11-09')], ["orang terbunuh di situ", `sekurang-kurangnya ${M.WALL.dead}`], ['date', month(cy(s))]] },
  east: { text: "Rakyat Berlin Timur. Selepas pengumuman yang mengelirukan pada 9 November 1989, orang ramai berkumpul di lintasan sehingga pengawal membenarkan mereka lalu.", facts: () => [["malam", day('1989-11-09')]] },
  west: { text: "Rakyat Berlin Barat, yang menyambut orang ramai yang datang dan memanjat Tembok.", facts: () => [["Jerman disatukan semula", day('1990-10-03')]] },
  // 9.4
  jobsBoard: { text: "Bahagian pekerjaan, tahun demi tahun, daripada Bureau of Labor Statistics.", facts: s => [['year', `${yearOf(ey(s))}`]] },
  mfg: { text: "Pembuatan: bahagiannya daripada pekerjaan bukan ladang (lengkung) dan bilangan pekerjaan (kilang). Automasi dan import mengurangkan pekerjaan kilang; keluaran itu sendiri terus meningkat.", facts: s => [['year', `${yearOf(ey(s))}`], ["bahagian pekerjaan", `${M.lerpSeries(M.MFG, ey(s)).toFixed(1)}%`], ['jobs', mn(M.lerpSeries(M.MFG_N, ey(s)))]] },
  union: { text: "Ahli kesatuan sebagai bahagian pekerja bergaji dan bergaji tetap (siri bermula pada 1983).", facts: s => { const y = Math.max(ey(s), 1983); return [['year', `${yearOf(y)}`], ["ahli kesatuan", `${M.lerpSeries(M.UNION, y).toFixed(1)}%`]]; } },
  milestones: { text: "Tonggak teknologi dan perdagangan.", facts: () => M.MILESTONES.map(([y, n]) => [n, `${y}`]) },
  jobs: { text: `Kilang tenggelam bersama bilangan pekerjaan pembuatan; menara naik bersama pekerjaan penyediaan perkhidmatan. Setiap tokoh di hadapan mewakili ${M.JOBS_PER_FIGURE} juta pekerjaan.`, facts: s => [['manufacturing', mn(M.lerpSeries(M.MFG_N, ey(s)))], ['services', mn(M.lerpSeries(M.SERV_N, ey(s)))]] },
  services: { text: "Pekerjaan penyediaan perkhidmatan: runcit, penjagaan kesihatan, pendidikan, kewangan, kerajaan, perisian dan banyak lagi. Satu tingkap bagi setiap tiga juta.", facts: s => [['year', `${yearOf(ey(s))}`], ['jobs', mn(M.lerpSeries(M.SERV_N, ey(s)))], ["bahagian pekerjaan", `${M.lerpSeries(M.SERV, ey(s)).toFixed(1)}%`]] },
  // 9.5
  us: { text: "Amerika Syarikat selepas setiap banci, 1990 hingga 2020: setiap negeri dinaikkan mengikut kerusi Dewan yang diperoleh (merah) atau hilang (biru) sejak banci 1980.", facts: s => [['census', `${M.CENSUS[Math.min(4, Math.round(M.migK(s.c)))]}`], ["kerusi berpindah sejak 1980", `${M.movedBy(Math.round(M.migK(s.c)))}`]] },
  gain: { text: "Negeri yang memperoleh kerusi Dewan: Sun Belt di Selatan dan Barat.", facts: s => { const k = Math.round(M.migK(s.c)); return ['TX', 'FL', 'CA', 'AZ', 'GA'].map(st => [st, `${M.SEATS[st][k]} kerusi (${M.SEATS[st][k] - M.SEATS[st][0] >= 0 ? '+' : '−'}${Math.abs(M.SEATS[st][k] - M.SEATS[st][0])})`]); } },
  loss: { text: "Negeri yang kehilangan kerusi Dewan: Timur Laut dan Midwest perindustrian.", facts: s => { const k = Math.round(M.migK(s.c)); return ['NY', 'PA', 'OH', 'IL', 'MI'].map(st => [st, `${M.SEATS[st][k]} kerusi (−${M.SEATS[st][0] - M.SEATS[st][k]})`]); } },
  migrants: { text: "Orang yang berpindah: pendatang dari Mexico, Amerika Tengah dan Caribbean (ke utara merentas sempadan dan selat) dan dari Asia (merentas Pasifik), serta rakyat Amerika yang berpindah dari Rust Belt dan Timur Laut ke Sun Belt (kelabu).", facts: () => [["kelahiran luar negara, 1980", `${mn(F(1980)[1])} (${F(1980)[2]}%)`], ["kelahiran luar negara, 2000", `${mn(F(2000)[1])} (${F(2000)[2]}%)`], ["kelahiran luar negara, 2022", `${mn(F(2022)[1])} (${F(2022)[2]}%)`]] },
  // 9.6
  warmap: { text: "Dari New York dan Washington, yang diserang pada 11 September 2001, ke Afghanistan dan Iraq.", facts: s => [['date', month(wy(s))]] },
  afghan: { text: "Perang di Afghanistan: bermula Oktober 2001 menentang al-Qaeda dan kerajaan Taliban yang melindunginya; perang terpanjang dalam sejarah Amerika. Pasukan bertambah dan berkurang mengikut paras tentera AS. Pin di Pakistan ialah Abbottabad, tempat tentera AS membunuh Osama bin Laden pada Mei 2011.", facts: () => [['began', day('2001-10-07')], ['peak', `kira-kira ${n0(M.TERROR.afgPeak)} tentera AS (2010–11)`], ["korban AS", M.TERROR.afgDead], ['ended', day('2021-08-30')]] },
  iraq: { text: "Perang Iraq: pencerobohan pada Mac 2003 yang menggulingkan Saddam Hussein, kemudian bertahun-tahun pemberontakan. Pasukan bertambah dan berkurang mengikut paras tentera AS.", facts: () => [['began', day('2003-03-20')], ['peak', `kira-kira ${n0(M.TERROR.iraqPeak)} tentera AS (2007)`], ["korban AS", M.TERROR.iraqDead], ["tentera AS keluar", day('2011-12-18')]] },
  unemp: { text: "Kadar pengangguran, purata tahunan. Great Recession menyusul selepas pecahnya gelembung perumahan; lonjakan pada 2020 ialah pandemik COVID-19. Tiang menandakan kegagalan Lehman Brothers dan darurat nasional kerana COVID-19.", facts: s => { const y = Math.min(Math.max(wy(s), 2000.5), 2021.5); return [['year', `${yearOf(y)}`], ['unemployment', `${M.unempAt(y).toFixed(1)}%`], ["puncak bulanan", `${M.CRISIS.peak.toFixed(1)}%, ${M.CRISIS.peakMonth}`]]; } },
  // 9.7
  line: { text: "Tempoh 9 pada satu garis: setiap peristiwa naik pada tahunnya.", facts: s => [['year', `${yearOf(M.causeYear(s.c))}`]] },
  presidents: { text: "Presiden tempoh ini pada garis masa.", facts: () => M.PRESIDENTS.map(([a, b, n]) => [n, `${a}–${b}`]) },
  row0: { text: "Politik: pilihan raya, undang-undang dan peranan kerajaan.", facts: () => M.EVENTS.filter(e => e.row === 0).map(e => [e.name, `${e.y}`]) },
  row1: { text: "Dunia: berakhirnya Perang Dingin dan perang terhadap keganasan.", facts: () => M.EVENTS.filter(e => e.row === 1).map(e => [e.name, `${e.y}`]) },
  row2: { text: "Ekonomi dan masyarakat.", facts: () => M.EVENTS.filter(e => e.row === 2).map(e => [e.name, `${e.y}`]) },
  causes: { text: "Lengkung dakwat menghubungkan sebab dengan akibatnya, dilukis apabila akibat itu berlaku.", facts: () => M.EVENTS.filter(e => e.cause >= 0).map(e => [M.EVENTS[e.cause].name, `→ ${e.name}`]) },
};
