// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 292.4, 8,776
const pct = x => `${Math.round(x * 100)}%`;
const S = M.SAG, W = M.WETLAND, G = M.GULF, T = M.TEST, D = M.DR;
const ppm = i => +M.ppm(i).toPrecision(2);
const mst = n => M.MSW.find(r => r[0] === n)[1];
const st = key => M.STAGES.find(s => s.key === key).bod;

export const PAGES = [
  {
    kicker: "Bab 8", title: "Pencemaran perairan dan daratan", sub: "apa yang kita lepaskan, ke mana perginya, apa dampaknya",
    body: `
      <p class="lede">Pencemaran adalah zat atau energi apa pun, yang dilepaskan manusia, yang merugikan makhluk hidup atau tempat tinggal mereka. Bab ini mengikutinya ke dalam air dan ke daratan, lalu ke jaring-jaring makanan dan ke dalam diri kita.</p>
      <p>Piramida pada gambar adalah model rantai makanan di sebuah danau. Fitoplankton membawa ${ppm(0)} ppm (bagian per juta) toksin yang persisten. Setiap tingkat di atasnya memiliki sepersepuluh massa hidup, tetapi menyimpan hampir semua toksin yang dimakannya. Dalam model ini konsentrasi naik ${M.FACTOR} kali lipat pada setiap langkah, menjadi ${ppm(3)} ppm pada burung pemakan ikan di puncak.</p>
      <p>Bab ini dimulai dengan dari mana pencemaran berasal dan apa yang dilakukannya pada sungai, lahan basah, danau, dan pesisir. Kemudian beralih ke bahan kimia yang bekerja sebagai hormon, bertahan puluhan tahun, atau memekat naik rantai makanan. Berikutnya sampah yang kita buat dan cara mengolahnya: tempat pembuangan akhir, daur ulang, instalasi pengolahan air limbah. Bab ini diakhiri dengan cara toksisitas diukur dan bagaimana pencemaran dan patogen memengaruhi kesehatan manusia.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 22, el: 14, dist: 45 }, lit: 'toxin', look: {}, scene: 'biomag',
    fig: "Toksin naik rantai makanan",
  },
  {
    kicker: '8.1', title: "Sumber pencemaran", sub: "titik dan nontitik",
    body: `
      <p class="lede">Polutan mencapai air atau daratan baik dari satu tempat yang dapat ditunjuk, maupun dari banyak tempat yang tersebar di lanskap.</p>
      <p><b>Sumber titik</b> adalah satu sumber yang dapat diidentifikasi: pipa pembuangan pabrik, saluran keluar instalasi pengolahan air limbah, cerobong asap. Pada gambar itu adalah gumpalan merah, yang seluruhnya keluar dari satu pipa.</p>
      <p><b>Sumber nontitik</b> bersifat menyebar: pencemaran datang dari area luas, tanpa satu tempat masuk. Hujan membilas pupuk, kotoran ternak, dan pestisida dari ladang, serta minyak, garam jalan, kotoran hewan peliharaan, dan sampah dari jalan dan halaman. Tanah gundul di lokasi konstruksi hanyut sebagai sedimen. Pada gambar limpasan biru merembes masuk di sepanjang ladang.</p>
      <p><b>Mengapa penting.</b> Sumber titik mudah ditemukan, diukur, dan diatur. Menurut Clean Water Act AS (1972), siapa pun yang membuang dari sumber titik ke air permukaan memerlukan izin yang membatasi apa yang boleh dilepaskan. Pencemaran nontitik lebih sulit dilacak dan dikendalikan, sehingga kini menjadi penyebab lebih besar sungai dan danau tercemar di AS. Ia dikurangi dengan mengubah penggunaan lahan: jalur penyangga tumbuhan di sepanjang sungai, pupuk lebih sedikit, tanaman penutup, dan perkerasan permeabel.</p>`,
    cam: { target: [ST.sources + 0.6, 0, 0.6], az: 18, el: 40, dist: 36 }, lit: 'pipe', look: {}, scene: 'sources',
    fig: "Sumber titik dan nontitik",
  },
  {
    kicker: '8.2', title: "Dampak manusia terhadap ekosistem", sub: "toleransi, minyak, sedimen, logam, dan penurunan oksigen",
    body: `
      <p class="lede">Setiap organisme memiliki <b>rentang toleransi</b> terhadap suatu polutan. Di luar rentang optimumnya ia tertekan: tumbuh dan bereproduksi lebih sedikit, dan di luar batasnya ia mati.</p>
      <p><b>Kurva penurunan oksigen</b> memplot oksigen terlarut (DO) terhadap jarak di bawah sumber limbah organik, seperti saluran pembuangan limbah. Mikroba yang menguraikan limbah memakai oksigen; <b>kebutuhan oksigen biokimia</b> (BOD)-nya adalah oksigen yang akan mereka ambil. Di bawah saluran pembuangan, oksigen terpakai lebih cepat daripada yang dapat digantikan udara, dan DO menurun. Saat limbah habis terpakai, oksigen yang larut dari udara menang lagi dan sungai pulih.</p>
      <p><b>Gambar</b> adalah model sungai. Di saluran pembuangan BOD melonjak menjadi ${S.L0} mg/L. Oksigen mencapai titik terendah ${F(M.SAG_MIN)} mg/L sekitar ${Math.round(M.SAG_XC)} km di hilir, dan tetap di bawah ${M.FISH_MIN} mg/L, saat banyak ikan tertekan, dari sekitar ${Math.round(M.SAG_LOW[0])} km sampai ${Math.round(M.SAG_LOW[1])} km. Ikan pergi atau mati di bentangan itu; cacing dan bakteri yang toleran berkembang.</p>
      <p><b>Dampak lain.</b></p>
      <ul>
        <li><b>Terumbu karang</b> rusak oleh pemanasan laut, limpasan sedimen, dan praktik penangkapan ikan yang merusak.</li>
        <li><b>Tumpahan minyak</b> seperti Deepwater Horizon (Teluk Meksiko, 2010) membunuh organisme laut dengan hidrokarbon beracun dan dengan melapisi bulu burung dan bulu mamalia. Minyak yang terdampar di pantai merugikan perikanan dan pariwisata.</li>
        <li><b>Zona mati</b> adalah area laut berkadar oksigen rendah yang disebabkan pencemaran nutrien (8.5).</li>
        <li><b>Logam berat</b> dari pertambangan, industri, dan pembakaran bahan bakar fosil dapat mencapai air tanah dan air minum. Pembakaran batu bara melepaskan <b>merkuri</b>, yang mengendap ke dalam air.</li>
        <li><b>Sampah</b> di air menyumbat usus hewan dan membawa zat beracun ke rantai makanan.</li>
        <li><b>Sedimen</b> mengeruhkan air, mengurangi cahaya bagi produsen dan menyembunyikan mangsa dari pemangsa yang berburu dengan penglihatan. Saat mengendap, ia dapat menimbun telur ikan.</li>
      </ul>`,
    cam: { target: [ST.sag - 0.5, -0.2, 0], az: -6, el: 4, dist: 33 }, lit: 'docurve', look: {}, scene: 'sag',
    fig: "Kurva penurunan oksigen",
  },
  {
    kicker: '8.3', title: "Pengganggu endokrin", sub: "bahan kimia yang menyamar sebagai hormon",
    body: `
      <p class="lede">Sistem endokrin mengendalikan pertumbuhan, perkembangan, dan reproduksi dengan hormon: sinyal kimia yang bekerja pada sel dengan reseptor yang cocok. <b>Pengganggu endokrin</b> adalah bahan kimia yang mengganggu sistem itu.</p>
      <p><b>Gambar.</b> Sel menanggapi hormon (biru) hanya ketika hormon mengikat salah satu reseptornya; reseptor yang terikat mengaktifkan gen. Sebuah <b>tiruan</b> (merah) memiliki bentuk yang cukup mirip untuk mengikat reseptor yang sama, sehingga mengaktifkan respons ketika tubuh tidak memintanya. Pengganggu lain <b>menghalangi</b> reseptor, sehingga hormon asli tidak dapat bekerja, atau mengubah seberapa banyak hormon yang dibuat atau diuraikan tubuh.</p>
      <p><b>Efek.</b> Karena hormon mengarahkan perkembangan, dosis kecil pada waktu yang salah dapat berefek besar. Pengganggu endokrin dikaitkan dengan cacat lahir, gangguan perkembangan, dan ketidakseimbangan jenis kelamin pada ikan dan satwa liar lain: ikan jantan dengan sel telur di testisnya ditemukan di hilir saluran pembuangan limbah dan limpasan pertanian.</p>
      <p><b>Contohnya</b> meliputi herbisida atrazin, insektisida DDT, PCB, bisfenol A (BPA) pada beberapa plastik, ftalat yang melunakkan plastik, dan estrogen sintetis dari pil KB, yang lolos dari pengolahan air limbah ke sungai.</p>`,
    cam: { target: [ST.endo, 0.4, 0], az: 0, el: 8, dist: 28 }, lit: 'mimic', look: {}, scene: 'endo',
    fig: "Sebuah hormon dan tiruannya",
  },
  {
    kicker: '8.4', title: "Dampak manusia terhadap lahan basah dan bakau", sub: "jasa yang kita kuras",
    body: `
      <p class="lede">Lahan basah adalah lahan yang jenuh air setidaknya selama sebagian tahun: rawa, rawa berhutan, gambut. Bakau adalah pohon toleran garam yang membentuk hutan di sepanjang pantai tropis.</p>
      <p><b>Jasa ekosistem.</b> Lahan basah memurnikan air: tumbuhan dan sedimen menjebak polutan dan nutrien serta memperlambat air sehingga sedimen mengendap. Lahan basah menyimpan air banjir dan melepaskannya perlahan, mengisi ulang air tanah, dan menyediakan habitat serta tempat pembesaran bagi ikan, burung, dan invertebrata. Bakau melindungi garis pantai dari gelombang badai dan erosi, dan akarnya yang berbelit melindungi ikan muda.</p>
      <p><b>Gambar.</b> Gelombang badai melintasi hutan bakau sepanjang ${M.WAVE.belt} m. Akar tunjang menghambat air yang bergerak, dan gelombang tiba di pantai pada ${pct(M.WAVE.keep)} dari tingginya dalam model ini. Pengurangan yang terukur di sepanjang ${M.WAVE.belt} m bakau berkisar dari sekitar 13% sampai 66%.</p>
      <p><b>Ancaman.</b> Lahan basah dan bakau dikeringkan dan diurug untuk pembangunan komersial dan pertanian, dibuka untuk tambak udang, dibanjiri atau dikeringkan oleh bendungan, dan dirusak oleh penangkapan ikan berlebihan serta polutan dari limpasan pertanian dan industri.</p>
      <p><b>Kehilangan.</b> 48 negara bagian bawah Amerika Serikat memiliki sekitar ${W.before} juta acre lahan basah pada 1780-an dan sekitar ${W.after} juta pada 1980-an:</p>
      <div class="eq">${tex(String.raw`\%\ \text{change} = \frac{${W.after} - ${W.before}}{${W.before}} \times 100 = -${Math.round(M.WETLAND_LOSS * 100)}\%`)}</div>`,
    cam: { target: [ST.wet + 1.2, 0.3, 0], az: 8, el: 12, dist: 38 }, lit: 'wave', look: {}, scene: 'wet',
    fig: "Bakau meredam gelombang badai",
  },
  {
    kicker: '8.5', title: "Eutrofikasi", sub: "terlalu banyak makanan di dalam air",
    body: `
      <p class="lede">Eutrofikasi adalah pengayaan air dengan nutrien, terutama nitrogen dan fosfor, yang memicu pertumbuhan alga yang tak terkendali lalu membuat air kekurangan oksigen.</p>
      <p><b>Urutannya</b>, seperti yang diperagakan gambar selama satu tahun:</p>
      <ol>
        <li>Limpasan membawa nitrat dan fosfat dari pupuk, pupuk kandang (termasuk dari peternakan intensif), dan limbah ke dalam air.</li>
        <li>Alga, yang tidak lagi dibatasi nutrien, berkembang pesat. Ledakan itu menaungi tumbuhan yang berakar di bawahnya, yang kemudian mati.</li>
        <li>Alga mati dan tenggelam. Bakteri menguraikannya melalui respirasi aerob, menghabiskan oksigen terlarut.</li>
        <li>Air dalam menjadi <b>hipoksik</b> (di bawah ${M.EUTRO.hypoxic} mg/L oksigen). Ikan pergi atau mati; hewan yang tidak dapat bergerak, seperti kerang, mati. Pada model, air dasar turun dari ${M.EUTRO.DOtop} menjadi ${F(M.EUTRO.DOlow)} mg/L.</li>
        <li>Pada musim gugur, pendinginan dan badai mengaduk air dan oksigen kembali, sampai musim semi berikutnya.</li>
      </ol>
      <p>Air <b>oligotrofik</b> miskin nutrien dan kaya oksigen, dan sering jernih dan dalam. Air <b>eutrofik</b> kaya nutrien, keruh oleh alga, dan rendah oksigen di kedalaman. Danau menjadi eutrofik secara alami selama berabad-abad; pencemaran nutrien oleh manusia (<b>eutrofikasi kultural</b>) melakukannya dalam beberapa tahun.</p>
      <p><b>Zona mati.</b> Nutrien yang terbawa turun di Sungai Mississippi membentuk zona mati di Teluk Meksiko setiap musim panas. Pada 2017 luasnya ${k(G.y2017)} mil persegi, sekitar ${k(Math.round(G.y2017 * G.km2PerMi2 / 100) * 100)} km², yang terbesar yang pernah tercatat; target yang ditetapkan oleh satuan tugas federal dan negara bagian adalah ${k(G.goal)} mil persegi.</p>
      <p><b>Solusi:</b> pupuk yang lebih sedikit dan waktunya lebih tepat, jalur penyangga dan lahan basah yang dipulihkan untuk menjebak nutrien, pengelolaan pupuk kandang, dan instalasi pengolahan limbah yang menyingkirkan nitrogen dan fosfor (8.11).</p>`,
    cam: { target: [ST.eutro - 0.8, -1.1, 0], az: 12, el: 16, dist: 35 }, lit: 'algae', look: {}, scene: 'eutro',
    fig: "Sebuah danau selama satu tahun",
  },
  {
    kicker: '8.6', title: "Pencemaran termal", sub: "panas sebagai polutan",
    body: `
      <p class="lede">Pencemaran termal adalah panas yang dilepaskan ke air, menaikkan suhunya cukup tinggi untuk merugikan organisme yang hidup di dalamnya.</p>
      <p>Pembangkit listrik dan pabrik mengambil air dari sungai, danau, dan laut untuk mendinginkan peralatannya, lalu mengembalikannya dalam keadaan lebih hangat. Menebang pohon peneduh di sepanjang sungai dan limpasan dari aspal yang panas juga menghangatkan air.</p>
      <p><b>Air hangat menampung lebih sedikit oksigen.</b> Gambar memplot oksigen terbanyak yang dapat ditampung air tawar pada setiap suhu:</p>
      <table class="data">
        <tr><th>°C</th>${M.DO_TABLE.map(([t]) => `<td>${t}</td>`).join('')}</tr>
        <tr><th>O<sub>2</sub> (mg/L)</th>${M.DO_TABLE.map(([, d]) => `<td>${F(d)}</td>`).join('')}</tr>
      </table>
      <p>Air pada ${M.THERMAL.up} °C di hulu pembangkit dapat menampung ${F(M.doSat(M.THERMAL.up))} mg/L; air pada ${M.THERMAL.out} °C di bawah saluran pembuangannya hanya dapat menampung ${F(M.doSat(M.THERMAL.out))} mg/L, ${F(M.DROP)} mg/L lebih sedikit.</p>
      <p>Pada saat yang sama, air yang lebih hangat menaikkan laju metabolisme ikan dan ektoterm lain, sehingga mereka membutuhkan lebih banyak oksigen justru ketika oksigen yang tersedia lebih sedikit. Perubahan suhu yang mendadak dapat langsung membunuh: <b>kejutan termal</b>.</p>
      <p><b>Solusi.</b> Menara pendingin dan kolam pendingin membiarkan air melepaskan panas ke udara sebelum dikembalikan.</p>`,
    cam: { target: [ST.thermal + 0.2, -0.2, 0], az: -6, el: 4, dist: 32 }, lit: 'warm', look: {}, scene: 'thermal',
    fig: "Kelarutan oksigen dan suhu",
  },
  {
    kicker: '8.7', title: "Polutan organik persisten", sub: "POP: dibuat untuk bertahan, dan memang bertahan",
    body: `
      <p class="lede">Polutan organik persisten (POP) adalah bahan kimia sintetis berbasis karbon yang tidak mudah terurai di lingkungan.</p>
      <p><b>Apa yang membuat sesuatu menjadi POP.</b></p>
      <ul>
        <li><b>Persisten:</b> tahan terhadap penguraian oleh cahaya, reaksi kimia, dan mikroba, dan bertahan bertahun-tahun atau puluhan tahun.</li>
        <li><b>Larut lemak:</b> larut dalam lemak dan minyak, bukan air, sehingga disimpan dalam jaringan lemak hewan, bukan diekskresikan, dan menumpuk dalam jaring-jaring makanan (8.8).</li>
        <li><b>Mobil:</b> berpindah jauh melalui angin dan air.</li>
      </ul>
      <p><b>Gambar.</b> Sebagian POP menguap di tempat yang hangat, terbawa angin, dan mengembun di tempat yang lebih dingin. Mereka menguap lagi, melompat lagi, dan akhirnya mencapai daerah dingin tempat mereka tidak lagi menguap. Itulah sebabnya POP menumpuk di Arktik, jauh dari tempat ia pernah dipakai, dalam lemak anjing laut, paus, dan beruang kutub, serta pada orang yang memakannya.</p>
      <p><b>Contoh:</b> pestisida DDT; PCB, dahulu dipakai pada peralatan listrik; dan dioksin, hasil sampingan pembakaran beberapa limbah. POP dikaitkan dengan kanker, kerusakan sistem saraf dan kekebalan, serta gangguan endokrin (8.3).</p>
      <p><b>Konvensi Stockholm</b> (${M.STOCKHOLM.signed}, berlaku ${M.STOCKHOLM.force}) melarang atau membatasi POP di seluruh dunia. Konvensi ini dimulai dengan ${M.STOCKHOLM.first} dan telah menambah lebih banyak sejak itu. DDT masih diizinkan untuk penyemprotan dalam ruangan terhadap nyamuk malaria di tempat yang tidak ada cara lain yang berhasil.</p>`,
    cam: { target: [ST.pops, 0, 0], az: 0, el: 10, dist: 30 }, lit: 'popmol', look: {}, scene: 'pops',
    fig: "Polutan persisten melompat ke Arktik",
  },
  {
    kicker: '8.8', title: "Bioakumulasi dan biomagnifikasi", sub: "konsentrasi yang berlipat ganda sepanjang rantai makanan",
    body: `
      <p class="lede"><b>Bioakumulasi</b> adalah penumpukan suatu zat dalam satu organisme sepanjang hidupnya, ketika ia menyerap zat itu lebih cepat daripada membuangnya. <b>Biomagnifikasi</b> adalah kenaikan konsentrasi dari satu tingkat trofik ke tingkat berikutnya.</p>
      <p>Keduanya membutuhkan zat yang persisten dan larut lemak, seperti POP pada 8.7 dan metilmerkuri. Organisme menyimpannya dalam lemak. Pemangsa memakan banyak mangsa sepanjang hidupnya dan menyimpan racun dari semuanya, tetapi sebagian besar energi dalam makanan itu hilang sebagai panas (aturan 10%). Jadi racun berakhir pada massa tubuh yang jauh lebih sedikit, dan konsentrasinya naik.</p>
      <p><b>Gambar</b> (angka hipotetis). Setiap kubus bervolume sepersepuluh kubus di bawahnya, tetapi mengandung jumlah racun (merah) yang sama, sehingga konsentrasi dikalikan ${M.FACTOR} pada setiap tingkat:</p>
      <table class="data">
        <tr><th>tingkat</th><th>racun (ppm)</th></tr>
        ${M.CHAIN.map((v, i) => `<tr><td>${v.name}</td><td>${ppm(i)}</td></tr>`).join('')}
      </table>
      <div class="eq">${tex(String.raw`${ppm(0)} \times ${M.FACTOR}^{3} = ${ppm(3)}\ \text{ppm}`)}</div>
      <p><b>Data nyata.</b> Di sebuah estuari Long Island pada 1960-an, DDT sekitar ${M.WOODWELL.water} ppm dalam air dan ${M.WOODWELL.plankton} ppm dalam plankton, dan mencapai puluhan ppm pada burung pemakan ikan seperti kormoran dan merganser.</p>
      <p><b>Dampak.</b> DDT membuat cangkang telur elang botak, elang tiram (osprey), alap-alap peregrine, dan pelikan cokelat begitu tipis sehingga pecah di bawah induknya, dan populasi mereka anjlok. Setelah AS melarang DDT pada 1972, populasi itu pulih. Merkuri juga mengalami biomagnifikasi, sehingga ikan pemangsa besar yang berumur panjang seperti ikan todak, hiu, dan tenggiri raja membawa paling banyak, dan wanita hamil dianjurkan menghindarinya.</p>`,
    cam: { target: [ST.biomag + 1.4, 0, 0], az: 16, el: 12, dist: 44 }, lit: 'eaten', look: {}, scene: 'biomag',
    fig: "Piramida biomagnifikasi",
  },
  {
    kicker: '8.9', title: "Pembuangan sampah padat", sub: "tempat pembuangan akhir, insinerator, dan apa yang bocor darinya",
    body: `
      <p class="lede">Sampah padat perkotaan (MSW) adalah sampah dari rumah, sekolah, dan usaha: kertas, makanan, sisa taman, plastik, logam, kaca. Pada 2018 AS menghasilkan ${M.MSW_TOTAL} juta ton, sekitar ${F(M.LB_PER_DAY)} pon per orang per hari, dan ${pct(mst("Ditimbun di TPA") / M.MSW_TOTAL)} di antaranya masuk ke tempat pembuangan akhir.</p>
      <p><b>Tempat pembuangan akhir saniter</b> (gambar) dibangun untuk menjaga sampahnya jauh dari air dan udara:</p>
      <ul>
        <li><b>lapisan</b> dasar dari lempung yang dipadatkan dan lembaran plastik, agar cairan tidak mencapai air tanah;</li>
        <li><b>sistem pengumpul lindi</b> berupa pipa dalam kerikil. <b>Lindi</b> adalah hujan dan cairan yang meresap melalui sampah dan membawa zat pencemarnya. Lindi dipompa keluar dan diolah;</li>
        <li><b>sel</b> sampah yang dipadatkan, ditutup tanah setiap hari untuk mencegah bau, hama, dan sampah beterbangan;</li>
        <li><b>sumur gas</b> yang mengumpulkan <b>metana</b>, yang dihasilkan bakteri yang menguraikan sampah tanpa oksigen. Metana adalah gas rumah kaca yang kuat dan dapat meledak; setelah ditangkap, metana dibakar atau dipakai untuk membuat listrik;</li>
        <li><b>tutup</b> dari lempung dan tanah ketika tempat pembuangan sudah penuh.</li>
      </ul>
      <p><b>Masalah.</b> Lapisan dasar dapat bocor dan membiarkan lindi masuk ke air tanah. Sampah yang terkubur terurai sangat lambat karena kering dan kekurangan oksigen: koran yang digali dari tempat pembuangan lama masih dapat dibaca. Tempat pembuangan akhir sering diletakkan dekat komunitas berpenghasilan rendah.</p>
      <p><b>Insinerasi</b> membakar sampah, mengurangi volumenya sekitar 80 sampai 90 persen dan menghasilkan panas yang dapat membangkitkan listrik. Insinerasi melepaskan polutan udara dan meninggalkan abu beracun yang sendiri harus dikubur di tempat pembuangan.</p>
      <p><b>Limbah elektronik</b> (ponsel dan komputer lama) mengandung timbal, kadmium, dan merkuri, yang dapat larut keluar di tempat pembuangan. Plastik yang sampai ke laut terkumpul di pusaran laut seperti Great Pacific Garbage Patch.</p>`,
    cam: { target: [ST.landfill, -1.6, 0], az: 8, el: 10, dist: 38 }, lit: 'methane', look: {}, scene: 'landfill',
    fig: "Potongan melintang tempat pembuangan akhir saniter",
  },
  {
    kicker: '8.10', title: "Metode pengurangan sampah", sub: "kurangi, pakai ulang, daur ulang, kompos",
    body: `
      <p class="lede">Sampah terbaik adalah sampah yang tidak pernah dibuat. Urutan prioritasnya adalah <b>kurangi</b>, lalu <b>pakai ulang</b>, lalu <b>daur ulang</b>.</p>
      <p><b>Mengurangi</b> berarti memakai lebih sedikit: kemasan yang lebih sedikit, produk yang lebih tahan lama, membeli hanya yang dibutuhkan. <b>Memakai ulang</b> berarti memakai sesuatu lagi apa adanya, seperti botol isi ulang. Keduanya menghemat energi dan bahan untuk membuat sesuatu yang baru.</p>
      <p><b>Daur ulang</b> mengubah sampah menjadi bahan baku untuk produk baru. Daur ulang menghemat sumber daya dan energi: aluminium daur ulang memakai energi sekitar ${pct(M.ALUMINUM_SAVED)} lebih sedikit daripada aluminium dari bijih. Tetapi pengumpulan, pemilahan, dan pengolahan ulang juga memakai energi, bahan daur ulang sering berkualitas lebih rendah, dan daur ulang hanya berhasil jika ada pasar untuk bahannya.</p>
      <p><b>Pengomposan</b> membiarkan mikroba menguraikan sisa makanan dan sisa taman dengan oksigen, menjadi pembenah tanah, bukan metana tempat pembuangan. Sisa makanan dan sisa taman bersama-sama sekitar sepertiga MSW AS.</p>
      <p><b>Limbah elektronik</b> dapat dibongkar untuk mengambil kembali emas, tembaga, dan logam lain serta menjaga logam berat tidak masuk ke tempat pembuangan.</p>
      <p><b>Gambar.</b> Ke mana MSW AS pergi pada 2018 (juta ton):</p>
      <table class="data">
        ${M.MSW.map(([n, t]) => `<tr><td>${n}</td><td>${t}</td><td>${F(100 * t / M.MSW_TOTAL)}%</td></tr>`).join('')}
        <tr><th>total</th><th>${M.MSW_TOTAL}</th><th>100%</th></tr>
      </table>
      <p><b>Mitigasi tempat pembuangan.</b> Metana dari tempat pembuangan dapat ditangkap dan dibakar untuk listrik, dan tempat pembuangan yang sudah ditutup, setelah ditudungi, dapat menjadi taman dan lapangan golf.</p>`,
    cam: { target: [ST.msw - 0.3, -0.3, 0], az: -6, el: 4, dist: 30 }, lit: 'landfillbar', look: {}, scene: 'msw',
    fig: "Ke mana sampah AS pergi pada 2018",
  },
  {
    kicker: '8.11', title: "Pengolahan limbah", sub: "primer, sekunder, tersier",
    body: `
      <p class="lede">Pengolahan limbah menyingkirkan padatan, bahan organik, nutrien, dan patogen dari air limbah sebelum dikembalikan ke sungai, danau, atau laut.</p>
      <ol>
        <li><b>Pengolahan primer</b> bersifat fisik. Saringan menangkap benda besar; lalu air berdiam dalam bak tempat padatan mengendap sebagai <b>lumpur</b> dan lemak mengapung terbuang.</li>
        <li><b>Pengolahan sekunder</b> bersifat biologis. Udara dipompa melalui air, dan bakteri aerob memakan bahan organik terlarut. Bakteri itu kemudian mengendap di bak kedua.</li>
        <li><b>Pengolahan tersier</b> memakai proses ekologis atau kimia, seperti lahan basah buatan atau bahan kimia, untuk menyingkirkan sisanya, terutama nitrogen dan fosfor, yang akan menyebabkan eutrofikasi.</li>
        <li><b>Disinfeksi</b> dengan klorin, sinar ultraviolet, atau ozon membunuh patogen sebelum air dilepaskan.</li>
      </ol>
      <p><b>Gambar</b> mengikuti BOD (8.2) air melalui pembangkit yang khas: ${M.RAW_BOD} mg/L mentah, ${st('primary')} mg/L setelah pengendapan primer, dan ${st('secondary')} mg/L setelah pengolahan sekunder. Penyingkirannya adalah</p>
      <div class="eq">${tex(String.raw`\frac{${M.RAW_BOD} - ${st('secondary')}}{${M.RAW_BOD}} \times 100 = ${Math.round(100 * (M.RAW_BOD - st('secondary')) / M.RAW_BOD)}\%`)}</div>
      <p>Instalasi AS harus mencapai setidaknya pengolahan sekunder: BOD rata-rata bulanan tidak lebih dari ${M.SEC_STD.bod} mg/L, dan penyingkiran setidaknya ${pct(M.SEC_STD.removal)}.</p>
      <p><b>Lumpur</b> dicerna oleh bakteri, yang menghasilkan metana yang dapat menjadi bahan bakar instalasi. Lumpur kemudian dikubur, dibakar, atau disebar di ladang sebagai pupuk jika cukup bersih. <b>Masalah:</b> saat hujan deras, kota-kota lama yang salurannya juga membawa air hujan meluap dan mengirim limbah mentah ke sungai. Pengolahan tidak menyingkirkan semua obat dan bahan kimia lain.</p>`,
    cam: { target: [ST.sewage + 0.8, 0, 0], az: 0, el: 26, dist: 58 }, lit: 'organic', look: {}, scene: 'sewage',
    fig: "Instalasi pengolahan limbah",
  },
  {
    kicker: '8.12', title: "Dosis letal 50% (LD50)", sub: "dosis yang membunuh separuh",
    body: `
      <p class="lede">LD50 adalah dosis bahan kimia yang membunuh 50% populasi uji. Ini adalah ukuran standar toksisitas akut suatu zat.</p>
      <p>Nilainya dinyatakan per kilogram massa tubuh, biasanya dalam miligram per kilogram (mg/kg), sehingga dapat dibandingkan antarhewan yang berukuran berbeda. <b>Semakin rendah LD50, semakin beracun</b> bahan kimia itu: lebih sedikit yang diperlukan untuk membunuh.</p>
      <p><b>Gambar</b> (pestisida hipotetis). Lima kelompok berisi ${T.n} tikus diberi dosis dari ${T.doses[0]} sampai ${k(T.doses[T.doses.length - 1])} mg/kg, dan kematian dihitung setelah 14 hari:</p>
      <table class="data">
        <tr><th>dosis (mg/kg)</th>${T.doses.map(d => `<td>${k(d)}</td>`).join('')}</tr>
        <tr><th>kematian</th>${T.deaths.map(d => `<td>${d}</td>`).join('')}</tr>
        <tr><th>% mati</th>${T.deaths.map(d => `<td>${Math.round(100 * d / T.n)}</td>`).join('')}</tr>
      </table>
      <p>Separuh tikus mati pada ${M.LD50_TEST} mg/kg: LD50.</p>
      <p><b>Beberapa LD50 oral pada tikus:</b></p>
      <table class="data">
        ${M.LD50S.map(([n, v]) => `<tr><td>${n}</td><td>${k(v)} mg/kg</td></tr>`).join('')}
      </table>
      <p><b>Penskalaan.</b> Untuk hewan 70 kg dengan kepekaan yang sama, LD50 kafein adalah</p>
      <div class="eq">${tex(String.raw`${M.LD50S[2][1]}\ \tfrac{\text{mg}}{\text{kg}} \times 70\ \text{kg} = ${k(M.LD50S[2][1] * 70)}\ \text{mg} \approx ${F(M.LD50S[2][1] * 70 / 1000)}\ \text{g}`)}</div>
      <p>Menerapkan hasil hewan pada manusia tidak pasti, karena spesies berbeda dalam cara menyerap dan menguraikan bahan kimia. Etika melarang uji semacam itu pada manusia, sehingga ahli toksikologi mengandalkan uji hewan, kultur sel, dan data dari paparan tidak sengaja.</p>`,
    cam: { target: [ST.ld50 + 0.8, -0.7, 0.4], az: -4, el: 16, dist: 33 }, lit: 'deaths', look: {}, scene: 'ld50',
    fig: "Uji LD50",
  },
  {
    kicker: '8.13', title: "Kurva dosis-respons", sub: "bagaimana efek bertambah seiring dosis",
    body: `
      <p class="lede">Kurva dosis-respons menggambarkan efek suatu bahan kimia pada organisme, atau tingkat kematian dalam populasi, saat dosis naik.</p>
      <p>Jika diplot terhadap logaritma dosis, kurvanya berbentuk S. Pada dosis rendah tidak ada efek yang dapat diukur; dosis tempat efek pertama kali muncul adalah <b>ambang</b>. Respons kemudian naik tajam dan mendatar ketika hampir semua individu merespons.</p>
      <p><b>Membaca gambar</b> (obat hipotetis):</p>
      <ul>
        <li><b>ED50</b> (dosis efektif 50%) adalah dosis tempat separuh populasi menunjukkan efek yang dimaksud: ${D.ED50} mg/kg (biru);</li>
        <li><b>LD50</b> adalah tempat separuh mati: ${D.LD50} mg/kg (merah);</li>
        <li>di bawah sekitar ${Math.round(M.LETHAL_1)} mg/kg, kurang dari 1% mati: ambang letal.</li>
      </ul>
      <p>Semakin lebar jarak antara kedua kurva, semakin aman obatnya. Salah satu ukurannya adalah indeks terapeutik:</p>
      <div class="eq">${tex(String.raw`\frac{\text{LD}_{50}}{\text{ED}_{50}} = \frac{${D.LD50}}{${D.ED50}} = ${M.TI}`)}</div>
      <p>LD50 mengukur toksisitas <b>akut</b>, dari satu dosis besar. Efek <b>kronis</b>, dari dosis kecil dalam waktu lama, seperti kanker atau kerusakan organ, membutuhkan studi lain.</p>
      <p>Data dosis-respons juga menetapkan batas aman. Regulator mencari dosis tertinggi tanpa efek yang teramati pada hewan dan membaginya dengan faktor keamanan, sering 100, untuk memperhitungkan perbedaan antarspesies dan antarmanusia.</p>`,
    cam: { target: [ST.dose, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'ldcurve', look: {}, scene: 'dose',
    fig: "Kurva dosis-respons",
  },
  {
    kicker: '8.14', title: "Pencemaran dan kesehatan manusia", sub: "paparan, sebab dan akibat",
    body: `
      <p class="lede">Sulit menetapkan sebab dan akibat antara suatu polutan dan masalah kesehatan manusia, karena orang terpapar banyak bahan kimia dan polutan sekaligus.</p>
      <p><b>Mengapa sulit.</b> Efek dapat muncul puluhan tahun setelah paparan. Makanan, merokok, gen, dan penghasilan juga memengaruhi kesehatan. Dua bahan kimia bersama-sama dapat lebih merugikan daripada jumlah masing-masing (<b>sinergisme</b>). Dan percobaan yang sengaja memaparkan orang tidak etis, sehingga ilmuwan mengandalkan <b>epidemiologi</b>: membandingkan kesehatan kelompok yang paparannya lebih banyak dan lebih sedikit.</p>
      <p><b>Jalur paparan</b> (gambar): dihirup (merah), ditelan dalam air dan makanan (biru), dan diserap melalui kulit (abu-abu).</p>
      <ul>
        <li><b>Disentri</b>, infeksi usus yang menyebabkan diare parah, disebabkan oleh limbah yang tidak diolah di sungai dan kali.</li>
        <li><b>Mesotelioma</b>, kanker pada selaput paru-paru dan dada, terutama disebabkan oleh menghirup serat <b>asbes</b>, yang dahulu dipakai pada isolasi dan bahan bangunan.</li>
        <li><b>Ozon troposfer</b>, dari smog fotokimia, mengiritasi saluran napas dan mengurangi fungsi paru-paru, serta memperburuk asma.</li>
        <li><b>Timbal</b> merusak sistem saraf, terutama pada anak-anak. Di Flint, Michigan, pergantian sumber air pada 2014 mengorosi pipa timbal yang tua.</li>
        <li><b>Merkuri</b> dari pabrik kimia meracuni orang yang memakan ikan dari Teluk Minamata, Jepang, pada 1950-an.</li>
      </ul>`,
    cam: { target: [ST.health, -0.2, 0], az: 0, el: 6, dist: 23 }, lit: 'inhaled', look: {}, scene: 'health',
    fig: "Jalur paparan",
  },
  {
    kicker: '8.15', title: "Patogen dan penyakit menular", sub: "penyebab hidup, dan bagaimana mereka berpindah",
    body: `
      <p class="lede">Patogen adalah organisme atau virus yang menyebabkan penyakit. Patogen beradaptasi memanfaatkan peluang baru untuk menginfeksi dan menyebar di antara populasi manusia.</p>
      <p><b>Di mana mereka menyebar.</b> Patogen tertentu dapat ada di banyak lingkungan, bagaimanapun tampaknya kondisi sanitasi. Daerah miskin berpenghasilan rendah sering tidak memiliki pembuangan limbah yang aman dan memiliki air minum yang tercemar, yang membantu penyebaran penyakit menular. Saat zona iklim hangat bertipe tropis meluas ke utara dan selatan karena perubahan iklim, penyakit yang dibawa oleh <b>vektor</b> seperti nyamuk menyebar bersamanya.</p>
      <p><b>Gambar.</b> Malaria disebabkan oleh parasit, <i>Plasmodium</i>, yang dibawa dari orang ke orang oleh nyamuk <i>Anopheles</i>. Nyamuk yang menggigit orang terinfeksi mengambil parasit, dan menularkannya pada gigitan berikutnya. Pada 2022 ada sekitar ${Math.round(M.MALARIA.cases / 1e6)} juta kasus dan ${k(M.MALARIA.deaths)} kematian, ${pct(M.MALARIA.africa)} dari kasus berada di Afrika, sebagian besar di Afrika sub-Sahara.</p>
      <table class="data">
        <tr><th>penyakit</th><th>penyebab</th><th>cara menyebar</th></tr>
        <tr><td>Sampar</td><td>bakteri</td><td>gigitan pinjal terinfeksi; kontak dengan cairan atau jaringan terinfeksi</td></tr>
        <tr><td>Tuberkulosis</td><td>bakteri</td><td>dibatukkan ke udara; menyerang paru-paru</td></tr>
        <tr><td>Malaria</td><td>parasit</td><td>gigitan nyamuk terinfeksi</td></tr>
        <tr><td>Virus West Nile</td><td>virus</td><td>gigitan nyamuk terinfeksi</td></tr>
        <tr><td>SARS</td><td>virus</td><td>tetesan di udara yang terhirup; bentuk pneumonia</td></tr>
        <tr><td>MERS</td><td>virus</td><td>dari hewan (unta) ke manusia; menyerang pernapasan</td></tr>
        <tr><td>Zika</td><td>virus</td><td>gigitan nyamuk terinfeksi; juga kontak seksual</td></tr>
        <tr><td>Kolera</td><td>bakteri</td><td>air yang tercemar limbah</td></tr>
      </table>`,
    cam: { target: [ST.vector, -0.4, 0], az: 0, el: 8, dist: 25 }, lit: 'parasites', look: {}, scene: 'vector',
    fig: "Nyamuk pembawa malaria",
  },
];

const wv = s => M.waveAt(s.c);
const bn = s => M.boundNow(s.c);
export const PLATES = {
  // 8.1
  river: { text: "Sungai membawa apa pun yang masuk ke dalamnya ke hilir, sehingga pencemaran dari satu tempat memengaruhi setiap tempat di bawahnya.", facts: () => [] },
  banks: { text: "Daratan di kedua sisi: sebuah pabrik di tepi seberang, ladang pertanian di tepi dekat.", facts: () => [] },
  factory: { text: "Sebuah pabrik yang memakai air dalam prosesnya. Apa yang dibuangnya keluar melalui satu pipa.", facts: () => [] },
  pipe: { text: "Sumber titik: satu tempat yang dapat ditunjuk tempat pencemaran masuk. Mudah diambil sampelnya, dan berdasarkan Clean Water Act ia membutuhkan izin yang membatasi apa yang boleh dilepaskan.", facts: () => [] },
  fields: { text: "Pupuk, pupuk kandang, dan pestisida tersebar di seluruh ladang. Tidak ada satu tempat pun yang membawanya ke sungai.", facts: () => [] },
  plume: { text: "Buangan dari pipa, menyebar dan mengencer saat bergerak ke hilir.", facts: () => [] },
  runoff: { text: "Sumber nontitik: hujan membawa polutan dari area yang luas, masuk ke sungai di sepanjang tepinya.", facts: () => [] },
  // 8.2
  docurve: { text: "Oksigen terlarut di hilir saluran pembuangan. Kadarnya melorot di tempat mikroba memakai oksigen lebih cepat daripada yang larut dari udara, lalu pulih.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['DO', `${F(M.DO(x))} mg/L`], ['lowest', `${F(M.SAG_MIN)} mg/L pada ${Math.round(M.SAG_XC)} km`]]; } },
  bodcurve: { text: "Kebutuhan oksigen biokimia: oksigen yang akan dipakai mikroba untuk menguraikan limbah. Nilainya tertinggi di saluran pembuangan dan turun saat limbah dihabiskan.", facts: s => { const x = M.sagX(s.c); return [['distance', `${F(x, 0)} km`], ['BOD', `${F(M.bod(x))} mg/L`]]; } },
  outfall: { text: "Saluran pembuangan limbah, sebuah sumber titik. Di hulu sungai bersih; di bawahnya BOD melonjak.", facts: () => [["BOD di hulu", `${S.Lup} mg/L`], ["BOD setelah bercampur", `${S.L0} mg/L`]] },
  fishline: { text: `${M.FISH_MIN} mg/L: di bawah kadar ini sekitar ikan mengalami tekanan. Lekukan itu menjaga sungai di bawahnya sejauh puluhan kilometer.`, facts: () => [["di bawah garis", `${Math.round(M.SAG_LOW[0])}–${Math.round(M.SAG_LOW[1])} km`]] },
  // 8.3
  cell: { text: "Sel target. Hanya sel dengan reseptor untuk suatu hormon yang menanggapinya.", facts: s => [['receptors', `${M.ENDO.receptors}`], ["terikat sekarang", `${bn(s).hormone + bn(s).mimic}`]] },
  nucleus: { text: "Reseptor yang memegang hormonnya menghidupkan atau mematikan gen tertentu di sini.", facts: () => [] },
  receptors: { text: "Setiap reseptor cocok dengan satu bentuk molekul. Peniru yang bentuknya cukup mirip hormon juga cocok.", facts: s => [["memegang hormon", `${bn(s).hormone}`], ["memegang peniru", `${bn(s).mimic}`]] },
  hormone: { text: "Hormon alami, dibuat oleh tubuh dalam jumlah yang tepat pada waktu yang tepat.", facts: () => [] },
  mimic: { text: "Pengganggu endokrin yang bertindak sebagai peniru: ia berikatan dengan reseptor dan menyalakan respons ketika tubuh tidak memintanya.", facts: s => [["terikat sekarang", `${bn(s).mimic}`]] },
  signal: { text: "Responsnya: gen dinyalakan. Hormon mengarahkan pertumbuhan, perkembangan, dan reproduksi, sehingga sinyal palsu pada waktu yang salah dapat menyebabkan cacat lahir atau mengubah perkembangan jenis kelamin.", facts: () => [] },
  // 8.4
  shore: { text: "Rumah dan pertanian di belakang pantai, dilindungi oleh mangrove dari gelombang badai dan erosi.", facts: () => [] },
  sea: { text: "Air pesisir yang dangkal.", facts: () => [] },
  mangroves: { text: "Mangrove: pohon yang toleran terhadap garam. Selain melindungi pantai, mereka menjebak sedimen, menyaring polutan, dan melindungi anak ikan.", facts: () => [["lebar hutan", `${M.WAVE.belt} m`]] },
  roots: { text: "Akar tunjang melengkung turun ke lumpur. Jalinannya menghambat air yang bergerak, mengambil energi dari gelombang.", facts: () => [] },
  wave: { text: `Gelombang badai. Pada model ini tingginya berkurang terus di dalam hutan, tiba dengan ${pct(M.WAVE.keep)} tingginya setelah ${M.WAVE.belt} m.`, facts: s => { const w = wv(s); return [["ke dalam hutan", w.d < 0 ? "masih di laut" : `${Math.round(Math.min(w.d, M.WAVE.belt))} m`], ['height', `${F(w.H, 2)} m`]]; } },
  // 8.5
  lake: { text: "Sebuah danau: air permukaan yang tersinari di atas, air dalam yang dingin di bawah yang mendapat oksigen hanya melalui pengadukan.", facts: s => [["oksigen dasar", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  field: { text: "Lahan pertanian yang dipupuk. Hujan musim semi membawa nitrat dan fosfat ke danau.", facts: () => [] },
  nutrients: { text: "Nitrat dan fosfat. Biasanya langka dalam air, keduanya membatasi seberapa banyak alga dapat tumbuh; setelah ditambahkan, alga berkembang pesat.", facts: () => [] },
  algae: { text: "Ledakan alga. Ia menaungi tumbuhan di bawahnya dan, ketika mati, memberi makan pengurai yang menghabiskan oksigen.", facts: s => [['bloom', pct(M.bloom(M.eutroU(s.c)))]] },
  decay: { text: "Alga mati tenggelam. Bakteri yang menguraikannya memakai oksigen dalam respirasi aerob, lebih cepat daripada yang dapat diganti pengadukan di air dalam.", facts: () => [] },
  oxygen: { text: `Oksigen terlarut. Di bawah ${M.EUTRO.hypoxic} mg/L air bersifat hipoksik dan sebagian besar hewan tidak dapat hidup di dalamnya.`, facts: s => [["air dasar", `${F(M.bottomDO(M.eutroU(s.c)))} mg/L`]] },
  fishes: { text: "Ikan bergerak naik keluar dari air hipoksik jika bisa; yang terperangkap mati, menyebabkan ikan mati massal.", facts: () => [] },
  // 8.6
  sat: { text: "Oksigen terbanyak yang dapat ditampung air tawar pada permukaan laut, terhadap suhu. Air yang lebih hangat menampung lebih sedikit.", facts: () => M.DO_TABLE.filter((_, i) => i % 2 === 0).map(([t, d]) => [`${t} °C`, `${F(d)} mg/L`]) },
  warm: { text: "Air sungai, dihangatkan oleh air pendingin pembangkit listrik.", facts: s => { const t = M.thermT(s.c); return [['temperature', `${F(t)} °C`], ["dapat menampung", `${F(M.doSat(t))} mg/L`]]; } },
  thermo: { text: "Pemanasan juga mempercepat metabolisme ikan, sehingga mereka membutuhkan lebih banyak oksigen justru ketika air menampung lebih sedikit.", facts: s => [['temperature', `${F(M.thermT(s.c))} °C`]] },
  // 8.7
  earth: { text: "Permukaan Bumi dari daerah tropis yang hangat sampai Arktik yang dingin.", facts: () => [] },
  ice: { text: "Arktik: terlalu dingin bagi bahan kimia untuk menguap lagi, sehingga mereka tinggal dan masuk ke jaring-jaring makanan.", facts: () => [] },
  wind: { text: "Angin membawa bahan kimia yang menguap jauh dari tempat ia dipakai.", facts: () => [] },
  popmol: { text: "Sebuah polutan organik persisten. Ia tahan terhadap penguraian, larut dalam lemak, dan berpindah melalui angin dan air.", facts: () => [["Konvensi Stockholm", `${M.STOCKHOLM.signed}`]] },
  // 8.8
  toxin: { text: "Racunnya: persisten dan larut lemak, sehingga disimpan, bukan diekskresikan, dan naik bersama makanan.", facts: () => [["faktor per tingkat", `× ${M.FACTOR}`]] },
  ...Object.fromEntries(M.CHAIN.map((v, i) => [`lv_${v.key}`, { text: `${v.name}: ${i ? `sepersepuluh biomassa tingkat di bawahnya, menampung racun dari semua yang dimakannya.` : "para produsen, yang menyerap racun dari air."}`, facts: () => [['toxin', `${ppm(i)} ppm`], ["× milik produsen", `${M.FACTOR ** i}`]] }])),
  eaten: { text: "Setiap tingkat memakan tingkat di bawahnya. Sekitar 90% energi makanan hilang sebagai panas, tetapi hampir semua racun tersimpan.", facts: () => [] },
  // 8.9
  groundwater: { text: "Akuifer di bawah tempat pembuangan akhir. Menjaga lindi tetap di luarnya adalah tugas lapisan dasar.", facts: () => [] },
  clayliner: { text: "Lempung yang dipadatkan: air melewatinya sangat lambat.", facts: () => [] },
  plastic: { text: "Lapisan plastik di atas lempung. Bersama-sama keduanya membentuk penghalang; jika robek, lindi dapat mencapai air tanah.", facts: () => [] },
  leachpipes: { text: "Pipa berlubang dalam kerikil mengumpulkan lindi dari dasar tempat pembuangan, untuk dipompa keluar dan diolah.", facts: () => [] },
  cells: { text: "Sampah disebar, dipadatkan, dan ditutup tanah setiap hari, dalam sel-sel.", facts: () => [["dikubur di TPA, AS 2018", `${mst("Ditimbun di TPA")} juta ton`]] },
  cap: { text: "Ketika tempat pembuangan penuh, tutup dari lempung, lapisan, dan tanah menjaga hujan tetap di luar, dan rumput ditanam di atasnya.", facts: () => [] },
  wells: { text: "Sumur gas menarik gas tempat pembuangan, sekitar separuhnya metana, untuk dibakar atau dipakai membangkitkan listrik.", facts: () => [] },
  methane: { text: "Metana, dari bakteri yang menguraikan sampah tanpa oksigen. Gas rumah kaca, dan mudah meledak.", facts: () => [] },
  leachate: { text: "Lindi: hujan dan cairan yang merembes melalui sampah dan membawa zat pencemar sepanjang jalan.", facts: () => [] },
  // 8.10
  landfillbar: { text: "Dikubur di tempat pembuangan: separuh dari seluruh sampah padat perkotaan AS pada 2018.", facts: () => [['tons', `${mst("Ditimbun di TPA")} million`], ['share', `${F(100 * mst("Ditimbun di TPA") / M.MSW_TOTAL)}%`]] },
  divertbars: { text: "Tidak dikubur di tempat pembuangan: didaur ulang, dibakar dengan pemulihan energi, dikomposkan, atau dikelola dengan cara lain seperti pakan hewan.", facts: () => M.MSW.slice(1).map(([n, t]) => [n.toLowerCase(), `${t} juta ton`]) },
  // 8.11
  sewer: { text: "Limbah mentah dari rumah dan usaha: air yang membawa kotoran manusia, makanan, sabun, dan pasir.", facts: () => [['BOD', `${M.RAW_BOD} mg/L`]] },
  screen: { text: "Saringan batang menangkap kain perca, plastik, dan ranting. Pasir mengendap berikutnya.", facts: () => [] },
  primary: { text: "Pengolahan primer: air yang pelan membiarkan padatan mengendap sebagai lumpur dan lemak mengapung terbuang.", facts: () => [["BOD sesudah", `${st('primary')} mg/L`]] },
  aeration: { text: "Pengolahan sekunder: udara yang digelembungkan melalui air memberi makan bakteri aerob, yang memakan bahan organik terlarut.", facts: () => [["BOD sesudah", `${st('aeration')} mg/L`]] },
  secondary: { text: "Bakteri mengendap sebagai lumpur; sebagian kembali ke bak aerasi agar tetap terisi.", facts: () => [["BOD sesudah", `${st('secondary')} mg/L`]] },
  disinfect: { text: "Pengolahan tersier menyingkirkan nitrogen dan fosfor; klorin, sinar UV, atau ozon kemudian membunuh patogen.", facts: () => [] },
  effluent: { text: "Air yang telah diolah kembali ke sungai.", facts: () => [["BOD yang disingkirkan", pct((M.RAW_BOD - st('secondary')) / M.RAW_BOD)]] },
  organic: { text: "Bahan organik dalam air, digambar menurut BOD-nya: sedikit menyusut saat pengendapan, lalu sebagian besar dimakan bakteri.", facts: () => M.STAGES.slice(0, 4).map(s => [s.name.toLowerCase(), `${s.bod} mg/L`]) },
  solids: { text: "Padatan mengendap sebagai lumpur, yang dicerna, lalu ditimbun, dibakar, atau disebar di ladang.", facts: () => [] },
  air: { text: "Udara yang dipompa masuk: oksigen untuk bakteri aerob.", facts: () => [] },
  // 8.12
  rats: { text: `Lima kelompok yang masing-masing berisi ${T.n} tikus, satu dosis untuk tiap kelompok.`, facts: () => [['groups', `${T.doses.length}`], ["tikus per kelompok", `${T.n}`]] },
  deaths: { text: "Kematian pada tiap kelompok, dihitung setelah 14 hari.", facts: s => { const u = M.testU(s.c); return T.doses.map((d, i) => [`${k(d)} mg/kg`, `${M.deadNow(T.deaths[i], u)} of ${T.n}`]); } },
  points: { text: "Persen yang mati pada tiap kelompok.", facts: () => T.doses.map((d, i) => [`${k(d)} mg/kg`, `${Math.round(100 * T.deaths[i] / T.n)}%`]) },
  fit: { text: "Kurva berbentuk S yang mulus, dicocokkan melalui titik-titik. Terhadap logaritma dosis, kurva itu simetris terhadap LD50.", facts: () => [] },
  ldmark: { text: "Baca ke samping dari 50% ke kurva lalu turun ke dosisnya: LD50.", facts: () => [['LD50', `${M.LD50_TEST} mg/kg`]] },
  // 8.13
  edcurve: { text: "Bagian populasi yang menunjukkan efek yang dimaksudkan, terhadap dosis.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['responding', pct(M.resp(d, D.ED50))]]; } },
  ldcurve: { text: "Bagian populasi yang mati, terhadap dosis.", facts: s => { const d = 10 ** M.doseLog(s.c); return [['dose', `${+d.toPrecision(2)} mg/kg`], ['dead', pct(M.resp(d, D.LD50))]]; } },
  threshold: { text: "Ambang mematikan: di bawah dosis ini, kematian terlalu sedikit untuk diukur.", facts: () => [['dose', `${Math.round(M.LETHAL_1)} mg/kg`]] },
  // 8.14
  body: { text: "Seseorang yang terpapar banyak zat sekaligus, itulah sebabnya penyebab tunggal sulit dibuktikan.", facts: () => [] },
  lungs: { text: "Partikel halus, ozon, dan serat asbes mencapai bagian dalam paru-paru.", facts: () => [] },
  gut: { text: "Air dan makanan yang tertelan membawa patogen, timbal, dan merkuri ke dalam tubuh.", facts: () => [] },
  inhaled: { text: "Terhirup: partikulat, ozon troposfer, serat asbes, radon.", facts: () => [] },
  swallowed: { text: "Tertelan: patogen dalam air yang tercemar limbah (disentri, kolera), timbal dari pipa lama, merkuri dalam ikan.", facts: () => [] },
  dermal: { text: "Terserap melalui kulit: beberapa pelarut dan pestisida.", facts: () => [] },
  // 8.15
  personA: { text: "Orang A. Saat terinfeksi, parasit berkembang biak dalam darah.", facts: s => [['infected', M.infection(M.vecU(s.c)).a > 0.5 ? 'yes' : 'no']] },
  personB: { text: "Orang B, terinfeksi oleh gigitan nyamuk berikutnya.", facts: s => [['infected', M.infection(M.vecU(s.c)).b > 0.5 ? 'yes' : 'no']] },
  parasites: { text: "Plasmodium, parasit malaria. Ia membutuhkan kedua inang: berkembang di nyamuk dan berkembang biak di darah manusia.", facts: () => [["kasus, 2022", `${Math.round(M.MALARIA.cases / 1e6)} million`], ["kematian, 2022", k(M.MALARIA.deaths)]] },
  mosquito: { text: "Nyamuk Anopheles: vektor. Iklim yang lebih hangat memungkinkan nyamuk seperti ini hidup lebih jauh dari khatulistiwa dan di ketinggian yang lebih tinggi.", facts: () => [] },
};
