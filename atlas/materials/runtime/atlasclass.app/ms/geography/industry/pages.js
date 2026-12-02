// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number the figure also uses comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const n = x => x.toLocaleString('en-US'), f1 = x => x.toFixed(1), f3 = M.f3, pct = x => `${f1(x)}%`;
const red = t => `<span style="color:var(--red)">${t}</span>`, blue = t => `<span style="color:var(--blue)">${t}</span>`;
const MAP = X => ({ target: [X, 0, 0.6], az: 0, el: 62, dist: 96 });
const EASEL = X => ({ target: [X, 0.6, -2.4], az: 0, el: 54, dist: 104 });
const by = (rows, k) => Object.fromEntries(rows.map(r => [r[k], r])), H = by(M.HDI8, 'name'), Wn = by(M.WOMEN, 'name'), S = by(M.SECTORS, 'name');
const T = { ...by(M.TAKEOFF, 'name'), ...by(M.TAKEOFF, 'country') };
const cu = M.INDUSTRY.copper, dr = M.INDUSTRY.drinks;
const cuP = M.weberPoint(cu.wA, cu.wB, cu.wC), drP = M.weberPoint(dr.wA, dr.wB, dr.wC);
const cuCost = M.weberCost(cuP, cu.wA, cu.wB, cu.wC), drCost = M.weberCost(drP, dr.wA, dr.wB, dr.wC);
const R = M.RICARDO, opp = M.opp;
const blocList = b => b.members.length;
const tierN = k => M.tierCount(M.COVER.to, k), tierN0 = k => M.tierCount(M.COVER.from, k);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pembangunan perindustrian dan ekonomi", sub: "sektor, ukuran pembangunan dan ekonomi dunia",
    body: `
      <p class="lede">Dua setengah abad yang lalu hampir semua orang di bumi bertani, dan negara terkaya mungkin hanya beberapa kali ganda lebih kaya daripada yang termiskin. Industri, bermula di Britain, mengubah keadaan itu: ia menjadikan sesetengah tempat jauh lebih kaya daripada yang lain, dan kemudian, dalam lima puluh tahun lalu, menyebarkan kilang, pejabat dan pusat panggilan ke seluruh dunia.</p>
      <p>Unit ini bertanya bagaimana ahli geografi mengukur ketidakseimbangan itu, mengapa ia wujud, dan bagaimana tempat berusaha mengubah kedudukannya dalam ekonomi dunia. Ia bermula dengan Revolusi Perindustrian dan cara ia tersebar; memerihalkan sektor sesebuah ekonomi dan tempat kilang dibina; menghuraikan ukuran pembangunan, termasuk kedudukan wanita di dalamnya; membandingkan teori yang cuba menerangkan pembangunan; dan mengikuti perdagangan, institusi ekonomi dunia dan peralihan industri dari teras lama ke Asia dan Amerika Latin, berakhir dengan pembangunan mampan.</p>
      <p>Rajah ialah <b>Indeks Pembangunan Manusia</b> (ukuran kesihatan, pendidikan dan pendapatan oleh UNDP) bagi setiap negara, seperti yang berubah dari ${M.COVER.from} hingga ${M.COVER.to}: setiap negara ditinggikan mengikut nilainya, ${red('red')} jika sangat tinggi (0.800 dan ke atas), kertas jika tinggi, kelabu jika sederhana, ${blue('blue')} jika rendah (di bawah 0.550). Pada ${M.COVER.from} ${tierN0('vhigh')} negara pada peta sangat tinggi dan ${tierN0('low')} rendah; menjelang ${M.COVER.to}, ${tierN('vhigh')} dan ${tierN('low')}. HDI dunia meningkat daripada ${f3(M.val(M.WORLD_HDI, 1990))} kepada ${f3(M.val(M.WORLD_HDI, 2023))}.</p>
      <table class="data">
        <tr><th>topik</th><th></th></tr>
        <tr><td>7.1</td><td>Revolusi Perindustrian</td></tr>
        <tr><td>7.2</td><td>Sektor dan corak ekonomi</td></tr>
        <tr><td>7.3</td><td>Ukuran pembangunan</td></tr>
        <tr><td>7.4</td><td>Wanita dan pembangunan ekonomi</td></tr>
        <tr><td>7.5</td><td>Teori pembangunan</td></tr>
        <tr><td>7.6</td><td>Perdagangan dan ekonomi dunia</td></tr>
        <tr><td>7.7</td><td>Perubahan akibat ekonomi dunia</td></tr>
        <tr><td>7.8</td><td>Pembangunan mampan</td></tr>
      </table>
      <p>Unit 7 menyumbang kira-kira 12–17% daripada peperiksaan AP Geografi Manusia.</p>`,
    cam: { target: [ST.cover, 0, -2.4], az: 0, el: 60, dist: 88 }, lit: 'vhigh', look: {}, scene: 'cover',
    fig: "Pembangunan manusia, 1990–2023",
  },
  {
    kicker: '7.1', title: "Revolusi Perindustrian", sub: "dari kilang kapas Britain ke seluruh dunia",
    body: `
      <p class="lede">Revolusi Perindustrian, peralihan daripada alat tangan kepada mesin yang digerakkan oleh air, arang batu dan wap, bermula di Britain pada akhir abad kelapan belas dan tersebar ke luar, melalui Eropah dan Amerika Utara dahulu dan kemudian ke seluruh dunia, mewujudkan jurang antara masyarakat perindustrian dan bukan perindustrian yang menjadi tajuk selebihnya unit ini.</p>
      <p><b>Mengapa Britain dahulu.</b> Britain mempunyai <b>arang batu dan bijih besi</b> yang berdekatan, <b>modal</b> daripada perdagangan seberang laut dan sistem perbankan untuk meminjamkannya, <b>revolusi pertanian</b> dan pemagaran yang membebaskan pekerja ladang untuk ke bandar, sungai dan terusan untuk pengangkutan murah, kerajaan stabil yang melindungi harta dan paten, dan <b>koloni</b> yang membekalkan bahan mentah dan membeli barangan siap. Industri kapas mendahului: spinning jenny James Hargreaves (kira-kira ${M.INVENT.jenny}), water frame Richard Arkwright (${M.INVENT.frame}) dan enjin wap James Watt yang diperbaik (dipatenkan ${M.INVENT.watt}) memindahkan pemintalan ke dalam <b>kilang</b>, mula-mula di tepi sungai deras, kemudian, dengan wap, ke medan arang batu. Manchester menjadi bandar perindustrian pertama. Kereta api menyusul: Liverpool and Manchester Railway dibuka pada ${M.INVENT.rail}.</p>
      <p><b>Penyebaran.</b> Industri tersebar melalui <b>penempatan semula</b> (jurutera dan mesin British berpindah ke luar negara, selalunya bertentangan dengan undang-undang yang bertujuan menahan mereka di tanah air) dan melalui <b>pengembangan</b> ke tempat yang mempunyai arang batu, modal dan pasaran. W. W. Rostow menentukan tarikh “lepas landas” ekonomi setiap negara:</p>
      <table class="data">
        <tr><th>negara</th><th>lepas landas (Rostow)</th></tr>
        ${M.TAKEOFF.map(t => `<tr><td>${t.name}</td><td>${t.a}${t.b ? `–${t.b}` : ' on'}</td></tr>`).join('')}
      </table>
      <p>(Rostow, <i>The Stages of Economic Growth</i>, 1960; tarikhnya hampir tepat dan dipertikaikan.) Jepun berindustri selepas Pemulihan Meiji tahun ${M.INVENT.meiji}, negara bukan Barat pertama berbuat demikian, dengan sengaja meniru teknologi Barat.</p>
      <p><b>Bahan mentah dan kolonialisme.</b> Kilang memerlukan jauh lebih banyak kapas, getah, jut, minyak sawit dan logam daripada yang ditanam atau dilombong Eropah, dan negara perindustrian menggunakan empayar mereka untuk mendapatkannya: kapas yang ditanam oleh orang yang diperhambakan di Selatan Amerika (ia berkembang pesat selepas mesin pengasing biji kapas Eli Whitney pada ${M.INVENT.gin}), kapas dan jut dari India, getah dari Congo di bawah buruh paksa. Koloni juga ialah <b>pasaran</b>: kain British yang murah menjejaskan penenun tangan India. Anggaran Paul Bairoch menunjukkan hasilnya:</p>
      <table class="data">
        <tr><th>bahagian pembuatan dunia</th>${M.MFG.uk.map(([y]) => `<th>${y}</th>`).join('')}</tr>
        <tr><td>Britain</td>${M.MFG.uk.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>India</td>${M.MFG.india.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>China</td>${M.MFG.china.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
        <tr><td>Amerika Syarikat</td>${M.MFG.us.map(([, v]) => `<td>${v}%</td>`).join('')}</tr>
      </table>
      <p>(Bairoch, 1982, dalam Kennedy, <i>The Rise and Fall of the Great Powers</i>, 1987. Anggaran, bukan ukuran.)</p>
      <p><b>Akibat.</b> Industri menarik orang ke bandar (pembandaran), menolak negara melalui peringkat 2 peralihan demografi, mewujudkan kelas pekerja dan, sebagai tindak balas, kesatuan sekerja dan idea politik baharu; ia mencemarkan udara dan air; dan ia membolehkan negara perindustrian menakluki kebanyakan Afrika dan sebahagian besar Asia menjelang 1914. Peta industri yang dilukisnya (Britain, barat laut Eropah, timur laut Amerika Syarikat, Jepun) masih peta <b>teras</b> lama.</p>
      <p>Rajah: peta dari ${M.IR.from} hingga ${M.IR.to}. Setiap negara naik ${red('red')} dari tarikh lepas landasnya; ${blue('blue')} laluan membawa bahan mentah ke pelabuhan Eropah. Pada kertas graf bahagian Britain dalam pembuatan dunia (${red('red')}) naik sementara bahagian India (${blue('blue')}) runtuh.</p>`,
    cam: EASEL(ST.ir), lit: 'takeoff', look: {}, scene: 'ir',
    fig: "Industri tersebar dari Britain",
  },
  {
    kicker: '7.2', title: "Sektor dan corak ekonomi", sub: "apa yang dilakukan orang, dan di mana industri ditempatkan",
    body: `
      <p class="lede">Pekerjaan dalam sesebuah ekonomi terbahagi kepada sektor, dan apabila sesebuah negara membangun, pekerjanya berpindah daripada sektor pertama kepada yang kemudian. Tempat kilang dibina bergantung pada kos mengangkut apa yang digunakan dan dihasilkannya, kos buruh, dan kos berada berhampiran firma lain.</p>
      <p><b>Sektor.</b> Sektor <b>primer</b> mengambil sumber daripada bumi: pertanian, perikanan, perhutanan, perlombongan. Sektor <b>sekunder</b> memprosesnya: pembuatan, pembinaan, utiliti. Sektor <b>tertier</b> menyediakan <b>perkhidmatan</b>: runcit, pengangkutan, penjagaan kesihatan, pelancongan. Sesetengah ahli geografi memisahkan sektor <b>kuarter</b> (maklumat dan pengetahuan: penyelidikan, kewangan, perisian, perundingan) dan <b>kuinari</b> (keputusan peringkat tertinggi: eksekutif, pegawai kerajaan kanan, ketua universiti dan makmal penyelidikan).</p>
      <table class="data">
        <tr><th>bahagian pekerjaan, ${M.SECTOR_YEAR}</th><th>primer</th><th>sekunder</th><th>tertier</th></tr>
        ${M.SECTORS.map(r => `<tr><td>${r.name}</td><td>${pct(r.p)}</td><td>${pct(r.s)}</td><td>${pct(r.t)}</td></tr>`).join('')}
      </table>
      <p>(Anggaran model ILO, melalui Bank Dunia. Pertanian mewakili sektor primer, industri sektor sekunder, perkhidmatan selebihnya.) Coraknya: di negara paling kurang membangun kebanyakan orang bertani; negara yang sedang berindustri seperti China mempunyai bahagian sekunder terbesar; di negara paling maju, kira-kira tiga perempat atau lebih bekerja dalam perkhidmatan, dan kurang daripada seorang dalam lima puluh bertani. Bahkan di Jerman, kuasa perindustrian, hanya ${pct(S['Germany'].s)} pekerjaan ialah industri.</p>
      <p><b>Titik pemecahan muatan.</b> <b>Titik pemecahan muatan</b> (break-of-bulk point) ialah tempat barangan dipindahkan daripada satu mod pengangkutan kepada yang lain: kapal ke kereta api atau trak di pelabuhan, kereta api ke trak di stesen kereta api. Memandangkan kargo perlu dikendalikan di situ, industri sering ditempatkan di titik sedemikian: kilang penapis, kilang keluli dan loji pemasangan berkumpul di pelabuhan seperti Rotterdam, Singapura dan Shanghai. Pengkontenan menjadikan pemindahan itu jauh lebih murah.</p>
      <p><b>Teori kos minimum Weber.</b> Alfred Weber (1909) berhujah bahawa sesebuah firma terletak di tempat jumlah kosnya paling rendah, dengan mengambil kira tiga faktor:</p>
      <p>1. <b>Pengangkutan</b>, yang paling penting: kos mengangkut input ke loji dan produk ke pasaran, mengikut berat dan jarak. Dalam industri <b>pengurang isipadu</b> input lebih berat daripada produk, maka loji ditempatkan berhampiran inputnya: peleburan kuprum (bijih kebanyakannya batu sisa), kilang papan, kilang kertas, pemekatan bijih. Dalam industri <b>penambah isipadu</b> produk lebih berat (biasanya kerana input yang terdapat di mana-mana seperti air ditambah), maka loji ditempatkan berhampiran pasaran: pembotolan minuman ringan dan bir, pencampuran simen. Barangan yang mudah rosak (roti, akhbar) juga ditempatkan berhampiran pasaran.</p>
      <p>2. <b>Buruh</b>: tapak dengan buruh murah atau mahir boleh menarik loji menjauhi titik kos pengangkutan paling rendah, jika penjimatan melebihi tambang tambahan. Itulah sebabnya industri intensif buruh seperti pakaian berpindah ke negara bergaji rendah.</p>
      <p>3. <b>Aglomerasi</b>: firma yang berkelompok berkongsi pembekal, pekerja mahir dan infrastruktur, yang merendahkan kos (pembuat kereta Detroit dahulu; Silicon Valley kini). Kelompok yang terlalu banyak membawa <b>deglomerasi</b>: kesesakan, sewa dan gaji yang tinggi menolak firma keluar.</p>
      <p>Dalam wilayah hipotesis rajah, input terletak ${M.WEBER.B[0]} km antara satu sama lain dan pasaran ${Math.round(M.dKm(M.WEBER.A, M.WEBER.C))} km dari setiap satu. Peleburan kuprum menggunakan ${cu.wA} t bijih dan ${cu.wB} t arang batu bagi setiap tan kuprum: tarikan bijih melebihi dua yang lain bersama, maka tapak kos minimum ialah lombong, pada $${cuCost.toFixed(0)} setan (pada $${M.WEBER.RATE} setiap tan-km). Pembotolan menggunakan ${dr.wA} t sirap dan ${dr.wB} t tin bagi setiap tan minuman: tapak kos minimum ialah pasaran, pada $${drCost.toFixed(0)}.</p>
      <p><b>Batasan.</b> Weber menganggap dataran rata dan seragam, satu pasaran, dan kos pengangkutan yang meningkat sekata mengikut jarak. Hari ini pengangkutan murah berbanding kos lain, kerajaan menawarkan pelepasan cukai dan subsidi, banyak firma bersifat <b>bebas lokasi</b> (firma teknologi tinggi dan perkhidmatan yang input dan produknya ringan), dan rantaian bekalan global membahagikan satu produk merentas banyak tapak.</p>
      <p>Rajah: di sebelah kiri, bahagian pekerjaan dalam setiap sektor, ${M.SECTOR_YEAR}, dibina sektor demi sektor (kelabu primer, ${blue('blue')} sekunder, ${red('red')} tertier). Di sebelah kanan, segi tiga Weber: setiap rod menarik dengan tannya, dan kilang ${red('red')} bergerak dari lombong ke pasaran apabila industri berubah daripada pengurang isipadu kepada penambah isipadu.</p>`,
    cam: { target: [ST.sectors - 3.0, 3.0, 0], az: 0, el: 16, dist: 72 }, lit: 'factory', look: {}, scene: 'sectors',
    fig: "Sektor dan segi tiga Weber",
  },
  {
    kicker: '7.3', title: "Ukuran pembangunan", sub: "pendapatan, struktur, ketidaksamaan dan HDI",
    body: `
      <p class="lede">Pembangunan ialah proses memperbaik keadaan material manusia, dan tiada satu nombor pun yang menangkapnya. Ahli geografi menggabungkan ukuran ekonomi (keluaran dan pendapatan), ukuran sosial (kesihatan dan pendidikan) dan ukuran ketidaksamaan, masing-masing dengan batasannya.</p>
      <p><b>Ukuran ekonomi.</b> <b>Keluaran dalam negeri kasar (KDNK, GDP)</b> ialah nilai semua barangan dan perkhidmatan akhir yang dikeluarkan dalam sesebuah negara dalam setahun. <b>Keluaran negara kasar (GNP)</b>, kini biasanya dipanggil <b>pendapatan negara kasar (GNI)</b>, mengira apa yang diperoleh penduduk dan firma sesebuah negara, di dalam atau luar negara. Apabila dibahagi dengan penduduk dan dilaraskan untuk <b>pariti kuasa beli (PPP)</b>, kos sara hidup, GNI per kapita membandingkan pendapatan purata. <b>Struktur sektoral</b> sesebuah ekonomi (7.2) ialah ukuran lain: semakin ramai orang bertani, semakin kurang maju negara itu, sebagai peraturan. Namun angka rasmi terlepas <b>ekonomi tidak formal</b>, kerja tanpa cukai dan tidak berdaftar seperti menjaja di jalan, buruh harian dan kerja sambilan di rumah, yang menurut anggaran ILO menggaji kira-kira 58% pekerja dunia, dan kebanyakannya di negara berpendapatan rendah.</p>
      <p><b>Taburan pendapatan.</b> Purata menyembunyikan cara pendapatan dikongsi. <b>Pekali Gini</b> berjulat dari 0 (semua orang mempunyai pendapatan yang sama) hingga 1 (seorang memiliki semuanya):</p>
      <table class="data">
        <tr><th>negara</th>${M.GINI.map(([c]) => `<th>${c}</th>`).join('')}</tr>
        <tr><td>Gini (tahun tinjauan)</td>${M.GINI.map(([, y, g]) => `<td>${g.toFixed(2)} (${y})</td>`).join('')}</tr>
      </table>
      <p>(Platform Kemiskinan dan Ketidaksamaan Bank Dunia.)</p>
      <p><b>Ukuran sosial.</b> Apabila negara membangun, <b>kadar kesuburan keseluruhan</b> dan <b>kadar kematian bayi</b> menurun, dan <b>literasi</b>, pendaftaran sekolah dan jangka hayat meningkat. Ia menjejak pembangunan dengan rapat kerana ia mencerminkan penjagaan kesihatan, pendidikan, status wanita dan pendapatan bersama.</p>
      <p><b>Indeks Pembangunan Manusia.</b> HDI Program Pembangunan PBB (sejak 1990) menggabungkan tiga dimensi, masing-masing diskalakan kepada indeks 0 hingga 1 antara tiang gol tetap: hidup panjang dan sihat (jangka hayat semasa lahir, ${M.GOAL.le[0]} hingga ${M.GOAL.le[1]} tahun), pengetahuan (jangka tahun persekolahan bagi kanak-kanak, sehingga ${M.GOAL.eys}, dan purata tahun bagi orang dewasa, sehingga ${M.GOAL.mys}), dan taraf hidup yang selesa (GNI per orang, PPP, pada skala log dari $${n(M.GOAL.gni[0])} hingga $${n(M.GOAL.gni[1])}). HDI ialah <b>min geometri</b> ketiga-tiganya: sesebuah negara tidak boleh menampung kesihatan yang lemah dengan pendapatan yang tinggi.</p>
      <table class="data">
        <tr><th>2023</th><th>jangka hayat</th><th>persekolahan dijangka / purata</th><th>GNI per orang (PPP $)</th><th>HDI</th><th>kedudukan</th></tr>
        ${M.HDI8.map(r => `<tr><td>${r.name}</td><td>${f1(r.le)}</td><td>${f1(r.eys)} / ${f1(r.mys)}</td><td>${n(r.gni)}</td><td>${f3(r.hdi)}</td><td>${r.rank}</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>, data untuk 2023, bagi 193 negara.) Kumpulannya: sangat tinggi, 0.800 dan ke atas; tinggi, 0.700–0.799; sederhana, 0.550–0.699; rendah, di bawah 0.550.</p>
      <p><b>Batasan.</b> HDI ialah purata kebangsaan: ia menyembunyikan jurang antara wilayah, bandar dan luar bandar, serta kaya dan miskin. <b>HDI terlaras ketidaksamaan</b> mendiskaun setiap dimensi mengikut betapa tidak sama ia dikongsi: ${f3(H['United States'].hdi)} Amerika Syarikat jatuh kepada ${f3(H['United States'].ihdi)}, ${f3(H['Brazil'].hdi)} Brazil kepada ${f3(H['Brazil'].ihdi)}. Ia juga tidak mengambil kira kebebasan politik, alam sekitar dan kerja tanpa gaji. <b>Indeks Ketidaksamaan Gender</b> (7.4) mengukur jurang antara wanita dan lelaki.</p>
      <p>Rajah: bagi setiap negara, tiga indeksnya (kelabu: kesihatan, pendidikan, pendapatan), kemudian HDI ${red('red')}, min geometrinya, kemudian HDI terlaras ketidaksamaan ${blue('blue')}, sentiasa lebih rendah.</p>`,
    cam: { target: [ST.measures, 3.0, 0], az: 0, el: 8, dist: 64 }, lit: 'hdibar', look: {}, scene: 'measures',
    fig: "HDI dan komponennya",
  },
  {
    kicker: '7.4', title: "Wanita dan pembangunan ekonomi", sub: "jurang dalam pekerjaan, gaji, kesihatan dan kuasa",
    body: `
      <p class="lede">Peranan wanita berubah apabila negara membangun, tetapi tidak sekata: wanita melakukan kebanyakan kerja tanpa gaji di dunia, memperoleh kurang daripada lelaki hampir di mana-mana, dan di banyak negara dihalang daripada kerja bergaji, sekolah atau politik. Merapatkan jurang itu sendiri ialah pembangunan.</p>
      <p><b>Mengukur jurang.</b> <b>Indeks Ketidaksamaan Gender (GII)</b> UNDP berjulat dari 0 (wanita dan lelaki setara) hingga 1 (setaksama yang mungkin) merentas tiga dimensi: <b>kesihatan reproduktif</b> (kematian ibu bagi setiap 100,000 kelahiran hidup, dan kelahiran bagi setiap 1,000 wanita berumur 15–19), <b>pemerkasaan</b> (bahagian kerusi wanita dalam parlimen, dan bahagian wanita dan lelaki yang mempunyai pendidikan menengah) dan <b>pasaran buruh</b> (penyertaan tenaga buruh wanita dan lelaki). ${f3(M.GII_BEST.gii)} Denmark ialah yang paling rendah.</p>
      <table class="data">
        <tr><th>2023</th><th>tenaga buruh, wanita / lelaki</th><th>kematian ibu</th><th>parlimen, wanita</th><th>GII (kedudukan)</th></tr>
        ${M.WOMEN.map(r => `<tr><td>${r.name}</td><td>${f1(r.f)}% / ${f1(r.m)}%</td><td>${n(r.mmr)}</td><td>${f1(r.seats)}%</td><td>${f3(r.gii)} (${r.rank})</td></tr>`).join('')}
      </table>
      <p>(UNDP, <i>Human Development Report 2025</i>; kematian ibu bagi setiap 100,000 kelahiran hidup; Yaman berada di tempat terakhir daripada ${Wn['Yemen'].rank} negara yang disenaraikan GII.) Penyertaan sahaja mengelirukan: di Nigeria ${pct(Wn['Nigeria'].f)} wanita bekerja, kebanyakannya dalam pertanian sara diri dan perdagangan tidak formal, namun kematian ibunya dan bahagian wanita yang kecil dalam parlimen memberinya salah satu GII terburuk. Di Mesir dan Yaman sangat sedikit wanita bekerja bergaji.</p>
      <p><b>Peranan yang berubah.</b> Apabila negara berindustri dan menjadi bandar, lebih ramai wanita bersekolah, berkahwin lebih lewat, mempunyai kurang anak dan mengambil pekerjaan bergaji. Kilang eksport (7.7) sering menggaji kebanyakannya wanita muda: pekerja pakaian di Bangladesh, barisan pemasangan maquiladora di Mexico. Pekerjaan itu membawa pendapatan dan kebebasan tetapi juga gaji rendah, jam panjang dan bangunan yang tidak selamat. Halangan kekal di mana-mana: <b>jurang gaji</b>, kerja penjagaan tanpa gaji, undang-undang yang mengehadkan apa yang boleh dimiliki atau dilakukan wanita, dan “siling kaca” dalam jawatan kuinari.</p>
      <p><b>Mikrokredit.</b> <b>Pinjaman mikro</b> ialah pinjaman kecil, selalunya di bawah beberapa ratus dolar, kepada orang yang terlalu miskin untuk bank biasa, untuk memulakan atau mengembangkan perniagaan kecil. Muhammad Yunus mula meminjamkan di Bangladesh pada ${M.GRAMEEN.project}; <b>Grameen Bank</b> menjadi bank pada ${M.GRAMEEN.bank}, meminjamkan hampir sepenuhnya kepada wanita, dan bergantung pada kumpulan peminjam yang saling menjamin dan bukannya cagaran. Yunus dan bank itu berkongsi Hadiah Nobel Keamanan pada ${M.GRAMEEN.nobel}. Pengkritik menyatakan kadar faedah yang tinggi, peminjam mengambil pinjaman baharu untuk membayar yang lama, dan kajian teliti mendapati kesan yang lebih kecil terhadap kemiskinan daripada yang diharapkan; penyokong menunjuk kepada kawalan wanita yang lebih besar ke atas wang isi rumah.</p>
      <p>Rajah: penyertaan tenaga buruh wanita (${red('red')}) di sebelah lelaki (${blue('blue')}), GII setiap negara di atas; di sebelah kanan, pemberi mikrokredit (${blue('blue')}) meminjamkan kepada enam wanita, dan setiap pinjaman dibayar balik.</p>`,
    cam: { target: [ST.women - 1.4, 2.6, 0.2], az: 0, el: 18, dist: 62 }, lit: 'women', look: {}, scene: 'women',
    fig: "Wanita di tempat kerja",
  },
  {
    kicker: '7.5', title: "Teori pembangunan", sub: "peringkat, sistem dan kebergantungan",
    body: `
      <p class="lede">Mengapakah sesetengah negara kaya dan yang lain miskin, dan bolehkah negara miskin mengejar yang kaya? Rostow berkata setiap negara menaiki tangga yang sama; Wallerstein dan ahli teori kebergantungan berkata ekonomi dunia itu sendiri mengekalkan sesetengah negara di bawah.</p>
      <p><b>Peringkat pertumbuhan ekonomi Rostow</b> (1960). W. W. Rostow, seorang ahli ekonomi Amerika yang menulis semasa Perang Dingin, menghuraikan lima peringkat:</p>
      <table class="data">
        <tr><th>peringkat</th><th></th></tr>
        ${M.STAGES.map((s, k) => `<tr><td>${k + 1}. ${s.name}</td><td>${s.what}</td></tr>`).join('')}
      </table>
      <p>Britain berlepas pada ${T['Great Britain'].a}–${T['Great Britain'].b}, Amerika Syarikat pada ${T['United States'].a}–${T['United States'].b}, Jepun pada ${T['Japan'].a}–${T['Japan'].b} (7.1). Model ini ialah teori <b>pemodenan</b>: negara miskin patut menyimpan, melabur, berdagang dan meniru jalan negara kaya. <b>Kritikan:</b> ia berdasarkan pengalaman Amerika Syarikat dan Eropah Barat; ia menganggap setiap negara bermula dari tempat yang sama, mengabaikan penjajahan, yang membina pelepasan landas negara kaya sebahagiannya atas sumber negara miskin; ia menjadikan penggunaan beramai-ramai sebagai matlamat, mengabaikan had alam sekitar; dan ia kurang menjelaskan mengapa sesetengah negara tidak pernah berlepas.</p>
      <p><b>Teori sistem dunia Wallerstein</b> (${M.WALLERSTEIN}). Immanuel Wallerstein berhujah bahawa sejak 1500-an wujud satu ekonomi dunia kapitalis, yang dibahagikan bukan kepada negara berasingan pada peringkat berasingan tetapi kepada lapisan yang berkait:</p>
      <p>• <b>teras</b>: gaji tinggi, teknologi tinggi, pengeluaran berintensifkan modal, dan kawalan ke atas kewangan dan perdagangan;<br>• <b>pinggiran</b>: gaji rendah, kerja berintensifkan buruh, bahan mentah dan barangan mudah untuk dieksport, selalunya bekas tanah jajahan;<br>• <b>separa pinggiran</b>: negara yang sedang mengindustri, dieksploitasi oleh teras sambil mengeksploitasi pinggiran, seperti China, India, Brazil dan Mexico.</p>
      <p>Kekayaan mengalir dari pinggiran ke teras kerana teras menjual barangan bernilai tinggi dan membeli barangan bernilai rendah. Negara boleh berpindah lapisan: Korea Selatan naik dari pinggiran ke teras dalam satu hayat. Pengkritik berkata model ini terlalu menumpukan ekonomi, memandang rendah budaya dan politik, dan lapisannya sukar dilukis.</p>
      <p><b>Teori kebergantungan.</b> Raúl Prebisch, Andre Gunder Frank dan lain-lain berhujah bahawa penjajahan menjadikan negara miskin <b>bergantung</b>: ekonomi mereka dibina untuk mengeksport bahan mentah kepada penjajah, dan kemerdekaan tidak mengubahnya. Kerana bahan mentah membeli semakin sedikit barangan buatan kilang dari semasa ke semasa (merosotnya syarat perdagangan), pinggiran kekal miskin; pembangunan memerlukan pemutusan kebergantungan itu, misalnya melalui penggantian import (membuat sendiri apa yang dahulu diimport), seperti yang dicuba oleh kerajaan Amerika Latin dari 1950-an hingga 1980-an.</p>
      <p><b>Kebergantungan komoditi.</b> Sesebuah negara bergantung kepada komoditi apabila komoditi mentah membentuk kebanyakan eksportnya (UNCTAD menggunakan lebih 60% eksport barangan): kuprum Zambia, minyak Nigeria, koko Côte d’Ivoire. Ekonomi sebegini melonjak dan merudum bersama harga dunia, dan pendapatan eksport selalunya jatuh kepada segelintir pihak. <b>Sumpahan sumber</b> ialah paradoks bahawa deposit yang kaya sering membawa pertumbuhan yang lebih perlahan, rasuah dan konflik.</p>
      <p>Rajah: satu pengelasan sistem dunia yang lazim (${red('red')} teras, kertas separa pinggiran, ${blue('blue')} pinggiran; teori ini tidak memberi senarai rasmi), dengan barangan mentah bergerak ke teras (${blue('blue')}) dan barangan siap kembali (${red('red')}); di hadapan, lima anak tangga Rostow, sebuah negara (${red('red')}) menaikinya.</p>
`,
    cam: { target: [ST.theory, 0, 5.2], az: 0, el: 52, dist: 118 }, lit: 'core', look: {}, scene: 'theory',
    fig: "Teras, pinggiran dan tangga Rostow",
  },
  {
    kicker: '7.6', title: "Perdagangan dan ekonomi dunia", sub: "kelebihan berbanding, institusi dan blok",
    body: `
      <p class="lede">Negara berdagang kerana tempat-tempat berbeza, dan perdagangan membolehkan setiap satu mengkhusus. Sejak 1945, dan terutamanya sejak 1980-an, institusi dan perjanjian antarabangsa telah merendahkan sekatan terhadap perdagangan dan modal, mengikat ekonomi bersama, sehingga krisis di satu tempat kini merebak ke semua.</p>
      <p><b>Kesalingmelengkapan</b> (Edward Ullman): perdagangan berlaku apabila satu tempat mempunyai lebihan sesuatu yang tidak ada di tempat lain: minyak ditukar gandum, kopi ditukar jentera. <b>Kelebihan berbanding</b> (David Ricardo, 1817): sesebuah negara beruntung dengan mengkhusus dalam apa yang paling sedikit dikorbankannya untuk dihasilkan, walaupun negara lain menghasilkan segalanya dengan lebih cekap. Contoh Ricardo sendiri, dalam tahun buruh:</p>
      <table class="data">
        <tr><th></th><th>kain</th><th>wain</th></tr>
        <tr><td>England</td><td>${R.england.cloth}</td><td>${R.england.wine}</td></tr>
        <tr><td>Portugal</td><td>${R.portugal.cloth}</td><td>${R.portugal.wine}</td></tr>
      </table>
      <p>Portugal menghasilkan kedua-duanya dengan lebih murah (<b>kelebihan mutlak</b> dalam kedua-duanya). Tetapi seunit wain menelan kos ${opp('portugal', 'wine').toFixed(2)} unit kain yang terkorban bagi Portugal dan ${opp('england', 'wine').toFixed(2)} bagi England, maka Portugal patut membuat wain; kain menelan kos ${opp('england', 'cloth').toFixed(2)} wain bagi England dan ${opp('portugal', 'cloth').toFixed(2)} bagi Portugal, maka England patut membuat kain. Masing-masing berdagang dengan yang lain, dan kedua-duanya memperoleh lebih banyak kedua-dua barangan.</p>
      <p><b>Dasar neoliberal.</b> Dari 1980-an banyak kerajaan beralih kepada <b>neoliberalisme</b>: perdagangan bebas, penswastaan firma milik negara, penyahkawalseliaan dan perbelanjaan kerajaan yang lebih rendah. Negara miskin dalam krisis hutang 1980-an sering terpaksa menerimanya sebagai <b>program pelarasan struktur</b>, syarat bagi pinjaman. Penyokong memuji pertumbuhan dan barangan yang lebih murah; pengkritik menuding pemotongan kesihatan dan pendidikan, kehilangan pekerjaan dan jurang ketidaksamaan yang kian dalam.</p>
      <p><b>Institusi.</b> <b>Dana Kewangan Antarabangsa</b> (IMF) memberi pinjaman kepada negara dalam krisis kewangan, dan <b>Bank Dunia</b> memberi pinjaman untuk projek pembangunan; kedua-duanya dirancang di Bretton Woods pada ${M.INSTITUTIONS[0].y}. <b>Pertubuhan Perdagangan Dunia</b> (WTO) menggantikan Perjanjian Am mengenai Tarif dan Perdagangan pada ${M.INSTITUTIONS[1].y}; ia merundingkan tarif yang lebih rendah dan menghakimi pertikaian perdagangan.</p>
      <p><b>Blok serantau.</b> Negara jiran juga mengurangkan sekatan sesama mereka:</p>
      <table class="data">
        <tr><th>blok</th><th>sejak</th><th></th></tr>
        ${M.BLOCS.map(b => `<tr><td>${b.name}</td><td>${b.y}</td><td>${b.note}</td></tr>`).join('')}
      </table>
      <p><b>Kesatuan Eropah</b> melangkah paling jauh: pasaran tunggal untuk barangan, perkhidmatan, wang dan manusia, dan kebanyakan ahlinya berkongsi euro. <b>OPEC</b>, yang ditubuhkan di Baghdad pada ${M.BLOCS.find(b => b.key === 'opec').y}, berbeza: ia ialah <b>kartel</b> pengeksport minyak yang menyelaraskan pengeluaran untuk mempengaruhi harga dunia, seperti dalam embargo 1973. <b>Pinjaman mikro</b> (7.4) ialah satu lagi jalan di luar institusi besar: kredit terus kepada peminjam termiskin.</p>
      <p><b>Kesalingbergantungan.</b> Ekonomi dunia kini satu sistem: krisis kewangan 2008, yang bermula daripada pinjaman gadai janji Amerika, menjadi kemelesetan global dalam beberapa bulan; rantaian bekalan terputus di seluruh dunia semasa pandemik COVID-19.</p>
      <p>Rajah: setiap blok naik ${red('red')} bergilir-gilir (yang lain kelabu); ${blue('blue')} pin menandakan IMF dan Bank Dunia di Washington serta WTO di Geneva.</p>
`,
    cam: MAP(ST.trade), lit: 'eu', look: {}, scene: 'trade',
    fig: "Blok perdagangan",
  },
  {
    kicker: '7.7', title: "Perubahan akibat ekonomi dunia", sub: "penyumberluaran, penyahperindustrian dan zon perindustrian baharu",
    body: `
      <p class="lede">Perkapalan yang murah, kontena dan komunikasi membolehkan firma memecahkan pengeluaran ke seluruh dunia. Kerja kilang berpindah dari teras lama ke negara bergaji lebih rendah di Asia dan Amerika Latin, teras beralih kepada perkhidmatan dan teknologi tinggi, dan kerajaan bersaing menarik pelaburan.</p>
      <p><b>Penyumberluaran dan penyahperindustrian.</b> <b>Penyumberluaran</b> ialah menyerahkan kerja kepada firma lain, dan <b>pemindahan operasi ke luar negara (offshoring)</b> ialah memindahkannya ke luar negara. Apabila pembuatan berpindah keluar, kawasan perindustrian lama mengalami <b>penyahperindustrian</b>: Rust Belt Amerika (Detroit, Pittsburgh, Cleveland), utara England, Ruhr. Bahagian industri dalam pekerjaan di United Kingdom jatuh daripada ${pct(M.INDS['United Kingdom'][0])} pada 1991 kepada ${pct(M.INDS['United Kingdom'][3])} pada 2023, dan di Amerika Syarikat daripada ${pct(M.INDS['USA'][0])} kepada ${pct(M.INDS['USA'][3])}, manakala bahagian China naik daripada ${pct(M.INDS['China'][0])} kepada ${pct(M.INDS['China'][3])} dan Vietnam daripada ${pct(M.INDS['Vietnam'][0])} kepada ${pct(M.INDS['Vietnam'][3])} (ILO melalui Bank Dunia). <b>Penstrukturan semula ekonomi</b> ke arah perkhidmatan ini meninggalkan banyak bandar dengan kilang kosong, pekerjaan hilang dan penduduk yang berkurangan.</p>
      <p><b>Pembahagian buruh antarabangsa yang baharu.</b> Dalam yang lama, teras membuat barangan dan pinggiran membekalkan bahan mentah. Dalam yang baharu, teras mengekalkan penyelidikan, reka bentuk, kewangan dan pengurusan (kerja kuaterner dan kuiner), manakala pemasangan dan, semakin banyak, perkhidmatan rutin (pusat panggilan, kemasukan data, perisian) pergi ke tempat buruh lebih murah. Sebuah telefon pintar mungkin direka di California, cipnya dibuat di Taiwan dan Korea Selatan, dan dipasang di China atau India.</p>
      <p><b>Pertumbuhan berteknologi tinggi.</b> Industri pengetahuan berkelompok di tempat terdapat universiti, modal teroka dan pekerja mahir: Silicon Valley, kawasan Boston, Bengaluru, Shenzhen. <b>Kutub pertumbuhan</b> (François Perroux) ialah kelompok sebegini yang menarik firma berkaitan dan menyebarkan pertumbuhan ke seluruh wilayahnya.</p>
      <p><b>Zon pemprosesan eksport.</b> Kerajaan memikat kilang asing dengan zon bercukai dan tarif rendah serta kawal selia yang ringan:</p>
      <table class="data">
        <tr><th>tempat</th><th>jenis</th><th>sejak</th><th></th></tr>
        ${M.ZONES.map(z => `<tr><td>${z.name}</td><td>${z.kind}</td><td>${z.y}</td><td>${z.what}</td></tr>`).join('')}
      </table>
      <p><b>Maquiladora</b> ialah kilang Mexico (kebanyakannya berhampiran sempadan Amerika Syarikat) yang memasang bahagian import tanpa duti untuk dieksport semula; NAFTA (1994) menggandakan bilangannya. <b>Zon ekonomi khas</b> China membuka negara itu kepada pelaburan asing dari 1980. <b>Zon perdagangan bebas</b> membenarkan barangan masuk, diproses dan keluar tanpa tarif. Pekerjaannya benar; begitu juga kosnya: gaji rendah, kesatuan sekerja yang lemah dan kerja yang tidak selamat, seperti ketika bangunan garmen Rana Plaza runtuh berhampiran Dhaka pada ${M.RANA.y}, mengorbankan ${n(M.RANA.dead)} orang.</p>
      <p><b>Fordisme dan pasca-Fordisme.</b> <b>Fordisme</b>, sempena barisan pemasangan bergerak Henry Ford pada 1913, bermaksud pengeluaran besar-besaran barangan piawai oleh pekerja tidak mahir dalam kilang yang amat besar. Pengeluaran <b>pasca-Fordis</b> bersifat fleksibel: kelompok lebih kecil, pasukan mahir, penyumberluaran, dan <b>penghantaran tepat pada masanya</b> (daripada Toyota), iaitu bahagian tiba apabila diperlukan dan bukan disimpan dalam stok. Kaedah tepat pada masanya mengurangkan kos dan menarik pembekal dekat dengan kilang pemasangan, tetapi satu mata rantai yang putus (kebakaran, mogok, pandemik) boleh menghentikan seluruh rantaian.</p>
      <p><b>Kesan pengganda.</b> Pekerjaan asas baharu (yang mengeksport barangan atau perkhidmatan ke luar wilayah) mewujudkan lebih banyak pekerjaan: sebuah kilang kereta membawa pembekal bahagian, dan perbelanjaan pekerjanya menyokong kedai dan perkhidmatan. Menutup kilang itu menjalankan pengganda secara terbalik.</p>
      <p>Rajah: setiap negara dinaikkan kepada bahagian industri dalam pekerjaannya apabila tahun berlalu dari ${M.CHANGE.from} hingga ${M.CHANGE.to}, ${red('red')} di mana bahagian itu jatuh, ${blue('blue')} di mana ia naik; ${blue('blue')} pin menandakan zon eksport dan pusat penyumberluaran. Pada kertas graf, United Kingdom (${red('red')}) dan China (${blue('blue')}).</p>
`,
    cam: EASEL(ST.change), lit: 'deind', look: {}, scene: 'change',
    fig: "Industri berpindah",
  },
  {
    kicker: '7.8', title: "Pembangunan mampan", sub: "memenuhi keperluan hari ini tanpa membelanjakan hak hari esok",
    body: `
      <p class="lede">Pembangunan telah mengangkat berbilion orang daripada kemiskinan, tetapi ia juga telah menghabiskan sumber dan mengubah iklim. Pembangunan mampan cuba melakukan yang pertama tanpa yang kedua.</p>
      <p><b>Konsepnya.</b> Laporan Brundtland PBB (1987) mentakrifkan <b>pembangunan mampan</b> sebagai pembangunan yang “memenuhi keperluan masa kini tanpa menjejaskan keupayaan generasi akan datang untuk memenuhi keperluan mereka sendiri.” Ia menggabungkan tiga matlamat: pertumbuhan ekonomi, ekuiti sosial dan perlindungan alam sekitar.</p>
      <p><b>Matlamat Pembangunan Mampan.</b> Matlamat Pembangunan Milenium PBB (${M.SDG.mdg}–${M.SDG.adopted}) disusuli oleh <b>Matlamat Pembangunan Mampan</b>, yang diterima oleh setiap ahli PBB pada ${M.SDG.adopted} untuk ${M.SDG.target}: ${M.SDGS.length} matlamat dan 169 sasaran, daripada menamatkan kemiskinan dan kelaparan kepada tindakan iklim dan kehidupan di bawah air:</p>
      <table class="data">
        ${[0, 1, 2, 3, 4, 5].map(r => `<tr>${[0, 1, 2].map(c => { const i = c * 6 + r; return i < M.SDGS.length ? `<td>${i + 1}. ${M.SDGS[i]}</td>` : '<td></td>'; }).join('')}</tr>`).join('')}
      </table>
      <p>Kemajuannya tidak sekata. Bahagian dunia yang hidup dalam kemiskinan tegar (kurang $3 sehari) jatuh daripada ${pct(M.val(M.POVERTY, 1990))} pada 1990 kepada ${pct(M.val(M.POVERTY, 2019))} pada 2019, naik semasa pandemik, dan ialah ${pct(M.val(M.POVERTY, 2024))} pada 2024 (Bank Dunia); pada kadar itu matlamat Bank Dunia iaitu kurang daripada ${M.POV_GOAL}% menjelang ${M.SDG.target} tidak akan tercapai, dan kebanyakan orang termiskin kini tinggal di Afrika sub-Sahara.</p>
      <p><b>Kehabisan sumber.</b> Pertumbuhan menghabiskan sumber tidak boleh diperbaharui (minyak, gas, arang batu, logam) dan boleh menghabiskan sumber boleh diperbaharui lebih cepat daripada pemulihannya: akuifer seperti Ogallala di bawah Great Plains, perikanan seperti ikan kod Grand Banks, yang runtuh pada awal 1990-an, dan hutan tropika. Pembakaran bahan api fosil mendorong <b>perubahan iklim</b>, yang kesannya paling teruk menimpa negara miskin yang paling sedikit mengeluarkan pelepasan.</p>
      <p><b>Tindak balas.</b> Tenaga boleh diperbaharui (suria, angin, hidroelektrik), kitar semula dan <b>ekonomi kitaran</b>, pertanian dan perikanan mampan dengan kuota, serta perjanjian antarabangsa seperti Perjanjian Paris (2015). <b>Ekopelancongan</b>, perjalanan untuk melihat kawasan semula jadi yang membiayai perlindungannya dan pendapatan penduduk setempat, ialah satu strategi pembangunan: Costa Rica membina ekonomi pelancongan atas taman negara dan hutan hujannya, dan Rwanda atas gorila gunung. Jika dilakukan dengan buruk, ia membawa kesesakan, pencemaran dan keuntungan yang meninggalkan negara itu.</p>
      <p>Rajah: ${M.SDGS.length} matlamat, setiap satu menyala ${red('red')} bergilir-gilir; pada kertas graf, bahagian dunia dalam kemiskinan tegar (${red('red')}) sejak 1990, tahun matlamat itu diterima (${blue('blue')}) dan matlamat untuk ${M.SDG.target}.</p>
`,
    cam: { target: [ST.sdg - 1.0, 3.0, 0.4], az: 0, el: 12, dist: 62 }, lit: 'goals', look: {}, scene: 'sdg',
    fig: "Matlamat untuk 2030",
  },
];

const yearIs = y => `${Math.floor(y)}`;
export const PLATES = {
  ...Object.fromEntries(M.TIERS.map(t => [t.key, { text: `Negara dengan pembangunan insan ${t.name} (UNDP HDR 2025), masing-masing dinaikkan kepada HDI-nya apabila tahun berlalu 1990–2023.`, facts: s => { const y = M.coverYear(s.c); return [['year', yearIs(y)], ["negara pada peta", `${M.tierCount(y, t.key)}`], ["HDI dunia", f3(M.at(M.WORLD_HDI, y))]]; } }])),
  takeoff: { text: "Setiap negara naik dari tarikh berlepasnya dalam jadual Rostow: Britain dahulu, kemudian Belgium, Perancis, Amerika Syarikat dan Jerman, kemudian Sweden, Jepun, Rusia dan Kanada, dan pada abad kedua puluh Argentina, Turki, India dan China.", facts: s => { const y = M.irYear(s.c), done = M.TAKEOFF.filter(t => t.a <= y); return [['year', yearIs(y)], ["telah berlepas", `${done.length} of ${M.TAKEOFF.length}`], ['latest', done.length ? `${done[done.length - 1].name}, ${done[done.length - 1].a}` : '—']]; } },
  raw: { text: "Bahan mentah dihantar ke kilang dan loji di Eropah: kapas Amerika yang ditanam oleh hamba, kapas dan jut India melalui Terusan Suez, getah Congo di bawah buruh paksa.", facts: () => M.RAW.map(r => [`${r.name}, ${r.y}`, r.who]) },
  manchester: { text: "Manchester, tempat kilang kapas mula-mula berjalan dengan wap: bandar perindustrian pertama di dunia.", facts: () => [["rangka air", `${M.INVENT.frame}`], ["kereta api ke Liverpool", `${M.INVENT.rail}`]] },
  mfguk: { text: "Bahagian Britain dalam output pembuatan dunia (anggaran Bairoch), naik sepuluh kali ganda dari 1750 hingga 1880.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ["Britain", pct(M.at(M.MFG.uk, y))]]; } },
  mfgindia: { text: "Bahagian India dalam output pembuatan dunia (Bairoch): pemintal dan penenun tangannya dikalahkan oleh kain buatan mesin Britain.", facts: s => { const y = M.irYear(s.c); return [['year', yearIs(Math.min(y, 1900))], ['India', pct(M.at(M.MFG.india, y))], ['China', pct(M.at(M.MFG.china, y))]]; } },
  sec_p: { text: "Sektor primer: pertanian, perikanan, perhutanan dan perlombongan. Kebanyakan kerja di negara paling kurang membangun.", facts: () => M.SECTORS.map(r => [r.name, pct(r.p)]) },
  sec_s: { text: "Sektor sekunder: pembuatan, pembinaan dan utiliti. Terbesar di negara yang sedang mengindustri seperti China.", facts: () => M.SECTORS.map(r => [r.name, pct(r.s)]) },
  sec_t: { text: "Sektor tertier: perkhidmatan, termasuk kuaterner (pengetahuan) dan kuiner (keputusan peringkat tertinggi). Kebanyakan kerja di negara maju.", facts: () => M.SECTORS.map(r => [r.name, pct(r.t)]) },
  weber: { text: "Segi tiga Weber (andaian): dua input dan satu pasaran. Setiap rod menarik dengan tan yang dibawanya bagi setiap tan produk; titik kos terendah mengimbangi tarikan itu.", facts: s => { const w = M.weberAt(s.c); return [['industry', `${w.ind.name} (${w.ind.kind})`], ["tan bagi setiap tan produk", `${+w.wA.toFixed(2)} + ${+w.wB.toFixed(2)} masuk, ${+w.wC.toFixed(2)} keluar`]]; } },
  factory: { text: "Kilang di titik kos terendah: di input apabila tarikan input melebihi yang lain (susut jisim), di pasaran apabila tarikan produk melebihi (tokok jisim).", facts: s => { const w = M.weberAt(s.c); return [["kos pengangkutan", `$${w.cost.toFixed(0)} satu tan`], ["jarak ke pasaran", `${Math.round(M.dKm(w.p, M.WEBER.C))} km`]]; } },
  parts: { text: "Tiga bahagian HDI, masing-masing indeks dari 0 hingga 1 antara had UNDP: kesihatan (jangka hayat), pendidikan (persekolahan) dan pendapatan (PNK seorang, pada skala log).", facts: () => M.HDI8.map(r => [r.name, M.parts(r).map(f3).join(' · ')]) },
  hdibar: { text: "Indeks Pembangunan Insan: min geometri tiga bahagian itu (UNDP HDR 2025, data untuk 2023).", facts: () => M.HDI8.map(r => [`${r.name} (kedudukan ${r.rank})`, f3(r.hdi)]) },
  ihdi: { text: "HDI terlaras ketidaksamaan: setiap bahagian dikurangkan mengikut ketidaksamaan pembahagiannya. Jurang daripada HDI ialah kerugian akibat ketidaksamaan.", facts: () => M.HDI8.map(r => [r.name, `${f3(r.ihdi)} (−${Math.round(100 * (1 - r.ihdi / r.hdi))}%)`]) },
  women: { text: "Penyertaan tenaga buruh wanita: bahagian wanita berumur 15 tahun ke atas yang bekerja atau mencari kerja (UNDP HDR 2025, data ILO).", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.f)}% · GII ${f3(r.gii)}`]) },
  men: { text: "Penyertaan tenaga buruh lelaki, sebagai perbandingan: lebih tinggi daripada wanita di setiap negara yang ditunjukkan.", facts: () => M.WOMEN.map(r => [r.name, `${f1(r.m)}%`]) },
  grameen: { text: "Pemberi pinjaman mikro mengikut model Grameen: pinjaman kecil tanpa cagaran, dibayar balik dengan ansuran mingguan.", facts: () => [["mula memberi pinjaman", `${M.GRAMEEN.project}`], ["sebuah bank sejak", `${M.GRAMEEN.bank}`], ["Hadiah Nobel Keamanan", `${M.GRAMEEN.nobel}`]] },
  borrowers: { text: "Peminjam, hampir semuanya wanita, dalam kumpulan yang saling menjamin pinjaman satu sama lain sebagai ganti cagaran.", facts: () => [["peminjam ditunjukkan", `${M.LOANS.n}`], ["pinjaman setiap gelung", `${M.LOANS.rounds} each`]] },
  core: { text: "Teras: ekonomi bergaji tinggi, berteknologi tinggi dan berintensifkan modal yang mengawal kewangan dan perdagangan. Satu pengelasan sebagai contoh.", facts: () => [["negeri pada peta", `${M.CORE.length}`], ["contohnya", "Amerika Syarikat, Jerman, Jepun"]] },
  semi: { text: "Separa pinggiran: ekonomi yang sedang mengindustri, dieksploitasi oleh teras dan mengeksploitasi pinggiran. Satu pengelasan sebagai contoh.", facts: () => [["negeri pada peta", `${M.SEMI.length}`], ["contohnya", "China, India, Brazil, Mexico"]] },
  periphery: { text: "Pinggiran: ekonomi bergaji rendah dan berintensifkan buruh yang mengeksport bahan mentah dan barangan mudah, kebanyakannya bekas tanah jajahan.", facts: () => [["contohnya", "Chad, Haiti, Bangladesh, Zambia"]] },
  flows: { text: "Pertukaran tidak sama rata: barangan mentah (biru) bergerak ke teras, barangan siap dan modal (merah) kembali.", facts: () => M.FLOWS.map(f => [f.name, `${f.from} to ${f.to}`]) },
  rostow: { text: "Lima peringkat pertumbuhan ekonomi Rostow (1960): setiap negara kononnya menaiki tangga yang sama, daripada masyarakat tradisional kepada penggunaan besar-besaran yang tinggi.", facts: s => { const k = Math.round(M.climbAt(s.c)); return [['stage', `${k + 1}. ${M.STAGES[k].name}`], ['', M.STAGES[k].what]]; } },
  ...Object.fromEntries(M.BLOCS.map(b => [b.key, { text: `${b.name}: ${b.note}.`, facts: () => [['since', `${b.y}`], ['members', `${blocList(b)}`]] }])),
  institutions: { text: "Institusi ekonomi dunia: IMF dan Bank Dunia di Washington, WTO di Geneva.", facts: () => M.INSTITUTIONS.map(r => [`${r.name}, ${r.y}`, r.what]) },
  deind: { text: "Negara yang bahagian industri dalam pekerjaannya jatuh dari 1991 hingga 2023 (ILO melalui Bank Dunia), masing-masing dinaikkan kepada bahagiannya pada tahun yang ditunjukkan.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['United Kingdom', pct(M.indAt(M.INDS['United Kingdom'], y))], ['Germany', pct(M.indAt(M.INDS['Germany'], y))]]; } },
  newind: { text: "Negara yang bahagian industri dalam pekerjaannya naik dari 1991 hingga 2023, masing-masing dinaikkan kepada bahagiannya pada tahun yang ditunjukkan.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['China', pct(M.indAt(M.INDS['China'], y))], ['Vietnam', pct(M.indAt(M.INDS['Vietnam'], y))]]; } },
  zones: { text: "Zon pemprosesan eksport dan pusat penyumberluaran: maquiladora, zon ekonomi khas, EPZ dan pusat panggilan.", facts: () => M.ZONES.map(z => [`${z.name}, ${z.y}`, z.kind]) },
  ukind: { text: "Bahagian industri dalam pekerjaan di United Kingdom, 1991–2023: penyahperindustrian.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.UKIND, y))]]; } },
  cnind: { text: "Bahagian industri dalam pekerjaan di China, 1991–2023: bengkel dunia.", facts: s => { const y = M.changeYear(s.c); return [['year', yearIs(y)], ['share', pct(M.at(M.CNIND, y))]]; } },
  poverty: { text: "Bahagian penduduk dunia yang hidup dengan kurang $3 sehari (harga 2021; Bank Dunia PIP).", facts: s => { const y = M.sdgYear(s.c); return [['year', yearIs(y)], ["dalam kemiskinan tegar", pct(M.at(M.POVERTY, y))], ["matlamat 2030", `kurang ${M.POV_GOAL}%`]]; } },
  goals: { text: `${M.SDGS.length} Matlamat Pembangunan Mampan, diterima oleh PBB pada ${M.SDG.adopted} untuk ${M.SDG.target}.`, facts: s => { const k = M.sdgLit(s.c); return [['goal', `${k + 1}`], ['', M.SDGS[k]]]; } },
};
