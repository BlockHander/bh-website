// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 21,000
const pct = x => `${Math.round(x * 100)}%`;
const hr = h => `${h % 12 === 0 ? 12 : Math.floor(h % 12)}${h % 1 ? ':30' : ''} ${h < 12 ? 'a.m.' : 'p.m.'}`;
const I = M.INV, R = M.RADON, A = M.ACID, N = M.NOISE;

export const PAGES = [
  {
    kicker: "Bab 7", title: "Pencemaran atmosfer", sub: "smog, inversi, dan hujan asam",
    body: `
      <p class="lede">Pencemaran udara adalah zat apa pun di udara pada kadar yang cukup tinggi untuk merugikan manusia, makhluk hidup lain, atau bahan. Sebagian besar berasal dari pembakaran bahan bakar: batu bara di pembangkit listrik, bensin dan solar di kendaraan.</p>
      <p>Pada gambar, sebuah pembangkit listrik tenaga batu bara dan sebuah mobil melepaskan gas dan partikel. Sebagian berbahaya sejak keluar dari cerobong atau knalpot. Yang lain berubah di udara: di arah angin, dalam sinar matahari dan udara lembap, belerang dioksida menjadi tetesan asam sulfat dan nitrogen dioksida membantu membentuk ozon (merah).</p>
      <p>Bab ini mengikuti polutan-polutan itu. Bab ini menggolongkannya menjadi primer dan sekunder, menunjukkan bagaimana sinar matahari membentuk smog fotokimia, bagaimana lapisan udara hangat memerangkapnya, dan bagaimana partikel serta polutan dalam ruangan seperti radon merugikan kesehatan. Lalu bab ini beralih ke alat dan hukum yang mengurangi emisi, ke hujan asam, dan ke kebisingan.</p>`,
    cam: { target: [ST.stack + 1.2, 4.4, 0], az: 12, el: 10, dist: 54 }, lit: 'plant', look: {}, scene: 'stack',
    fig: "Polutan dari sebuah pembangkit dan sebuah mobil",
  },
  {
    kicker: '7.1', title: "Pengantar pencemaran udara", sub: "polutan primer dan sekunder, dan Clean Air Act",
    body: `
      <p class="lede"><b>Polutan primer</b> dilepaskan langsung ke udara dari sumber alami atau buatan manusia. <b>Polutan sekunder</b> terbentuk ketika polutan primer bereaksi satu sama lain atau dengan zat lain di udara, seperti air, oksigen, atau sinar matahari.</p>
      <p><b>Pembakaran bahan bakar fosil.</b> Pembakaran batu bara melepaskan karbon dioksida, belerang dioksida, logam beracun seperti merkuri, dan partikulat. Pembakaran bahan bakar fosil apa pun melepaskan nitrogen oksida (NO<sub>x</sub>), karbon monoksida, hidrokarbon, dan partikulat. Belerang dioksida berasal dari belerang dalam bahan bakar: terutama batu bara, dan solar.</p>
      <p>Nitrogen oksida menghasilkan ozon dan smog fotokimia, dan berubah menjadi asam nitrat di atmosfer, menyebabkan hujan asam. Pada gambar, NO<sub>2</sub> menjadi ozon (O<sub>3</sub>) dan SO<sub>2</sub> menjadi asam sulfat (H<sub>2</sub>SO<sub>4</sub>) di arah angin: keduanya sekunder.</p>
      <table class="data">
        <tr><th>polutan</th><th>jenis</th><th>sumber utama</th></tr>
        <tr><td>CO<sub>2</sub>, CO</td><td>primer</td><td>pembakaran bahan bakar fosil dan kayu</td></tr>
        <tr><td>SO<sub>2</sub></td><td>primer</td><td>batu bara, solar; gunung berapi</td></tr>
        <tr><td>NO<sub>x</sub></td><td>primer</td><td>kendaraan, pembangkit listrik; petir</td></tr>
        <tr><td>partikulat</td><td>primer</td><td>pembakaran, debu; kebakaran hutan</td></tr>
        <tr><td>O<sub>3</sub> dekat tanah</td><td>sekunder</td><td>NO<sub>x</sub> dan VOC dalam sinar matahari</td></tr>
        <tr><td>H<sub>2</sub>SO<sub>4</sub>, HNO<sub>3</sub></td><td>sekunder</td><td>SO<sub>2</sub> dan NO<sub>x</sub> dengan air dan oksigen</td></tr>
      </table>
      <p><b>Clean Air Act</b> (${M.CAA_YEAR}) memungkinkan Environmental Protection Agency (EPA) menetapkan baku mutu udara untuk enam <b>polutan kriteria</b>: ${M.CRITERIA.join(', ')}. Berdasarkan undang-undang itu, EPA menghapus timbal secara bertahap dari bensin, dan timbal di udara AS turun sekitar ${pct(M.LEAD_DROP)} antara 1980 dan 2023.</p>`,
    cam: { target: [ST.stack + 1.4, 4.6, 0], az: -6, el: 8, dist: 50 }, lit: 'sulf', look: {}, scene: 'stack',
    fig: "Polutan primer dan sekunder",
  },
  {
    kicker: '7.2', title: "Smog fotokimia", sub: "nitrogen oksida, VOC, dan sinar matahari membentuk ozon",
    body: `
      <p class="lede"><b>Smog fotokimia</b> terbentuk ketika nitrogen oksida dan senyawa organik yang mudah menguap bereaksi dalam panas dan sinar matahari. Produk utamanya adalah ozon dekat tanah, dengan zat pengiritasi lain seperti peroksiasil nitrat (PAN).</p>
      <p><b>Senyawa organik yang mudah menguap</b> (VOC) adalah senyawa karbon yang menguap pada suhu ruang: bensin, formaldehida, pelarut cat. Pohon adalah sumber alaminya.</p>
      <p><b>Reaksinya.</b> Sinar matahari (panjang gelombang di bawah sekitar ${M.WAVE.NO2} nm) memecah nitrogen dioksida, dan atom oksigen bebasnya bergabung dengan molekul O<sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`\mathrm{NO_2} \xrightarrow{\text{sunlight}} \mathrm{NO + O} \qquad \mathrm{O + O_2 \rightarrow O_3}`)}</div>
      <p>Sendirian, reaksi itu menghasilkan sedikit ozon, karena NO menghancurkannya secepat ia terbentuk (jalur atas):</p>
      <div class="eq">${tex(String.raw`\mathrm{NO + O_3 \rightarrow NO_2 + O_2}`)}</div>
      <p>Dengan VOC, sinar matahari membentuk radikal VOC (RO<sub>2</sub>) yang mengubah NO kembali menjadi NO<sub>2</sub> tanpa memakai ozon (jalur bawah). Setiap putaran siklus kini meninggalkan satu molekul ozon, dan ozon menumpuk.</p>
      <div class="eq">${tex(String.raw`\mathrm{RO_2 + NO \rightarrow RO + NO_2}`)}</div>
      <p><b>Di mana dan kapan.</b> Smog paling parah di kota dengan banyak kendaraan, pada hari yang panas, cerah, dan tenang. Smog menyebabkan gangguan pernapasan, memperburuk asma, mengiritasi mata, dan merusak daun tumbuhan sehingga menurunkan hasil panen. Smog dikurangi dengan menekan emisi nitrogen oksida dan VOC.</p>
      <p>Ozon yang tinggi di stratosfer melindungi kehidupan dari cahaya ultraviolet (Unit 9). Dekat tanah, molekul yang sama menjadi polutan.</p>`,
    cam: { target: [ST.smog - 0.6, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'laneB', look: {}, scene: 'smog',
    fig: "Ozon dibentuk dan dihancurkan",
  },
  {
    kicker: '7.2', title: "Hari yang berasap", sub: "NO di pagi hari, ozon di sore hari",
    body: `
      <p class="lede">Pada hari yang cerah di kota, polutan smog fotokimia memuncak satu demi satu.</p>
      <p>Grafik ini menggambarkan hari musim panas hipotetis dengan bentuk yang khas. <b>Nitrogen monoksida</b> (NO) dari knalpot memuncak pada jam sibuk pagi, sekitar ${hr(M.PEAK.NO)}. Saat bereaksi dengan oksigen di udara, <b>nitrogen dioksida</b> memuncak beberapa jam kemudian, sekitar ${hr(M.PEAK.NO2)}. <b>Ozon</b> menumpuk seiring menguatnya sinar matahari dan menumpuknya NO<sub>2</sub>, dan memuncak pada tengah sore, sekitar ${hr(M.PEAK.O3)}, di sini pada ${M.O3_PEAK} ppb, di atas baku mutu EPA sebesar ${M.O3_STD} ppb.</p>
      <p>Setelah matahari terbenam tidak ada lagi ozon yang dibentuk, dan NO di malam hari menghancurkan sisanya (NO + O<sub>3</sub> → NO<sub>2</sub> + O<sub>2</sub>), sehingga ozon turun semalaman.</p>
      <p>Kadar ozon lebih tinggi di musim panas daripada di musim dingin, karena ada lebih banyak sinar matahari dan panas untuk menggerakkan reaksinya.</p>`,
    cam: { target: [ST.day, 0.2, 0], az: 0, el: 4, dist: 36 }, lit: 'dO3', look: {}, scene: 'day',
    fig: "Smog sepanjang hari",
  },
  {
    kicker: '7.3', title: "Inversi termal", sub: "udara hangat di atas udara dingin memerangkap polusi",
    body: `
      <p class="lede">Biasanya udara mendingin seiring ketinggian, rata-rata sekitar ${I.lapse} °C per kilometer. Udara yang dihangatkan di tanah naik, membawa polutan ke atas dan menyebarkannya.</p>
      <p>Pada <b>inversi termal</b>, gradien itu terbalik di dekat tanah: udara di permukaan lebih dingin daripada udara di atasnya. Udara dingin lebih padat daripada udara hangat, sehingga tidak dapat naik menembus lapisan hangat, yang berfungsi sebagai tutup. Smog dan partikulat terperangkap di dekat tanah, tempat orang menghirupnya.</p>
      <p>Pada profil hipotetis di gambar, inversi paling kuat ketika tanah ${F(M.T_SURF, 0)} °C dan udara pada ${I.top} m adalah ${F(M.T_TOP)} °C: lebih hangat di atas. Asap naik tidak lebih tinggi daripada puncak inversi. Ketika inversi melemah, profilnya miring kembali dan asap naik dengan bebas.</p>
      <p><b>Penyebab.</b> Pada malam yang cerah dan tenang, tanah kehilangan panas dengan cepat dan mendinginkan udara yang menyentuhnya. Udara dingin juga mengalir turun ke lembah. Kota di lembah atau cekungan yang dikelilingi pegunungan, seperti Los Angeles, Mexico City, dan Salt Lake City, sering mengalami inversi. Sinar matahari yang menghangatkan tanah, atau angin, memecahkannya.</p>
      <p><b>Dampak.</b> Polusi yang terperangkap menyebabkan gangguan pernapasan. Di London pada bulan Desember ${M.LONDON.year}, inversi menahan asap batu bara di atas kota selama ${M.LONDON.days} hari, dan sekitar ${k(M.LONDON.deaths)} orang meninggal.</p>`,
    cam: { target: [ST.inv - 1.0, -0.2, 0], az: 4, el: 6, dist: 50 }, lit: 'warm', look: {}, scene: 'inv',
    fig: "Inversi termal",
  },
  {
    kicker: '7.4', title: "CO₂ atmosfer dan partikulat", sub: "sumber alami, PM₁₀ dan PM₂.₅, dan kabut asap tipis",
    body: `
      <p class="lede">Karbon dioksida dan partikel memasuki udara secara alami maupun dari kegiatan manusia.</p>
      <p><b>Karbon dioksida</b> berasal secara alami dari respirasi sel, penguraian, dan letusan gunung berapi; manusia menambahkannya dengan membakar bahan bakar fosil dan hutan. Di Mauna Loa rata-ratanya ${M.CO2PPM.now} ppm pada ${M.CO2PPM.year}, dibandingkan sekitar ${M.CO2PPM.pre} ppm sebelum Revolusi Industri.</p>
      <p><b>Partikulat</b> (PM) adalah partikel padat atau cair yang melayang di udara. Sumber alaminya meliputi debu, garam laut, serbuk sari, abu vulkanik, dan asap kebakaran hutan; sumber manusianya meliputi pembakaran batu bara, solar, dan kayu, konstruksi, dan pertanian.</p>
      <p>Partikel dikelompokkan menurut diameter. <b>PM<sub>10</sub></b> berukuran ${M.PM.pm10} µm atau kurang dan tersangkut di hidung, tenggorokan, dan saluran napas atas. <b>PM<sub>2.5</sub></b> berukuran ${M.PM.pm25} µm atau kurang dan menembus jauh ke paru-paru, bahkan ke darah, menyebabkan penyakit pernapasan dan jantung.</p>
      <p>Gambar menggambarkannya dalam skala di samping sehelai rambut manusia, selebar sekitar ${M.PM.hair} µm. Penampang rambut memiliki luas ${M.HAIR_PM25} kali penampang partikel PM<sub>2.5</sub>, dan partikel PM<sub>10</sub> memiliki volume ${M.PM10_PM25_VOL} kali partikel PM<sub>2.5</sub>.</p>
      <p><b>Kabut asap tipis.</b> Partikel menyerap dan menghamburkan sinar matahari, sehingga udara yang penuh partikel tampak berkabut dan jarak pandang turun. Lebih sedikit cahaya juga mencapai tanah dan tumbuhan di atasnya.</p>`,
    cam: { target: [ST.pm + 0.6, 0.5, 0], az: 0, el: 6, dist: 40 }, lit: 'pm25', look: {}, scene: 'pm',
    fig: "Partikel dalam skala, dan kabut asap tipis",
  },
  {
    kicker: '7.5', title: "Polutan udara dalam ruangan", sub: "radon, karbon monoksida, VOC, timbal, dan asbes",
    body: `
      <p class="lede">Udara dalam ruangan bisa lebih tercemar daripada udara luar: orang menghabiskan sebagian besar waktunya di dalam ruangan, dan polutan menumpuk di tempat udara tidak berganti.</p>
      <p><b>Sumber alami</b> meliputi radon, jamur, dan debu. <b>Sumber buatan manusia</b> meliputi bahan isolasi (asbes di bangunan lama), VOC seperti formaldehida dari perabot, panel, karpet, dan lem, dan timbal dari cat lama (dilarang di perumahan AS pada ${M.LEAD_PAINT}) dan pipa lama.</p>
      <p><b>Karbon monoksida</b> dari kompor, tungku, dan pembakaran dalam ruangan adalah <b>asfiksian</b>: ia berikatan dengan hemoglobin lebih kuat daripada oksigen, sehingga darah membawa lebih sedikit oksigen. Gas ini tidak berwarna dan tidak berbau; detektor dapat memperingatkannya.</p>
      <p>Di negara berkembang banyak rumah tangga memasak dan menghangatkan ruangan dengan kayu, arang, kotoran hewan, atau batu bara di dalam ruangan dengan ventilasi yang buruk, memenuhi udara dengan karbon monoksida dan partikulat. WHO memperkirakan bahwa pencemaran udara rumah tangga ini menyebabkan sekitar ${M.WHO_HH.deaths} juta kematian per tahun pada ${M.WHO_HH.year}.</p>
      <p><b>Radon-222</b> adalah gas radioaktif yang dihasilkan saat uranium meluruh di beberapa batuan dan tanah. Gas ini bergerak naik melalui tanah dan masuk ke rumah melalui retakan pada fondasi dan dinding serta celah di sekitar pipa, atau terlarut dalam air sumur. Menghirupnya menyebabkan kanker paru-paru: radon adalah penyebab kedua terbanyak kanker paru-paru di AS setelah merokok, sekitar ${k(R.deaths)} kematian per tahun. EPA menganjurkan memperbaiki rumah pada ${R.action} pCi/L atau lebih; kadar rata-rata dalam ruangan adalah ${R.indoor} pCi/L.</p>
      <p>Pada gambar, radon menumpuk di ruang bawah tanah hingga ${R.high} pCi/L hipotetis, ${R.high / R.action} kali ambang tindakan. Lalu sebuah kipas menarik gas tanah dari bawah lantai dan membuangnya di atas atap, dan kadarnya turun menjadi ${R.low} pCi/L. Menutup retakan dan memberi ventilasi juga membantu.</p>`,
    cam: { target: [ST.radon + 0.3, -0.4, 0], az: 14, el: 6, dist: 40 }, lit: 'radon', look: {}, scene: 'radon',
    fig: "Radon di ruang bawah tanah",
  },
  {
    kicker: '7.6', title: "Pengurangan polutan udara", sub: "hukum, konservasi, bahan bakar yang lebih bersih, dan konverter katalitik",
    body: `
      <p class="lede">Polutan udara dikurangi melalui regulasi (batas emisi dan baku mutu), konservasi (memakai lebih sedikit bahan bakar), bahan bakar alternatif, dan alat yang membersihkan gas buang sebelum keluar dari knalpot atau cerobong.</p>
      <p><b>Regulasi.</b> Clean Air Act menetapkan baku mutu untuk polutan kriteria. Amendemennya tahun ${M.CAA_1990} membatasi emisi belerang dioksida dari pembangkit listrik dan memungkinkan mereka memperdagangkan izin (cap and trade). <b>Konservasi</b>: transportasi umum, tumpangan bersama, kendaraan dan bangunan yang efisien. <b>Bahan bakar alternatif</b>: gas alam, bahan bakar rendah belerang, listrik terbarukan.</p>
      <p><b>Nosel pemulih uap</b> pada pompa bensin menangkap uap, VOC, yang lolos dari tangki mobil saat diisi.</p>
      <p><b>Konverter katalitik</b> terpasang pada knalpot kendaraan. Platina, paladium, dan rodium melapisi sarang lebah keramik dengan permukaan yang sangat luas. Di atasnya, karbon monoksida, nitrogen oksida, dan hidrokarbon yang tidak terbakar menjadi karbon dioksida, nitrogen, oksigen, dan air:</p>
      <table class="data">
        <tr><th>polutan masuk</th><th>reaksi pada katalis</th></tr>
        <tr><td>karbon monoksida</td><td>${M.CAT_EQ[0]}</td></tr>
        <tr><td>nitrogen monoksida</td><td>${M.CAT_EQ[1]}</td></tr>
        <tr><td>hidrokarbon (di sini metana)</td><td>${M.CAT_EQ[2]}</td></tr>
      </table>
      <p>Katalis mempercepat reaksi tanpa habis terpakai. Timbal melapisi dan merusaknya, sehingga mobil AS yang dibuat dengan konverter katalitik sejak ${M.UNLEADED} membutuhkan bensin tanpa timbal.</p>`,
    cam: { target: [ST.cat, 0.4, 0], az: 14, el: 12, dist: 42 }, lit: 'honey', look: {}, scene: 'cat',
    fig: "Konverter katalitik",
  },
  {
    kicker: '7.6', title: "Membersihkan cerobong asap", sub: "pengendap elektrostatik dan scrubber",
    body: `
      <p class="lede">Pembangkit listrik berbahan bakar batu bara membersihkan gas buangnya secara bertahap sebelum keluar dari cerobong.</p>
      <p><b>Pengendap elektrostatik</b> menyingkirkan partikulat dengan muatan listrik. Kawat memberi muatan pada partikel dalam gas; pelat bermuatan berlawanan menariknya. Pelat dipukul sesekali, dan abu jatuh ke dalam hopper. Pengendap menyingkirkan ${pct(M.ESP.eff)} atau lebih partikulat, tetapi tidak gasnya.</p>
      <p><b>Scrubber</b> menyingkirkan partikulat atau gas dari aliran gas buang. Pada <b>scrubber basah</b>, semprotan bubur batu gamping menyerap belerang dioksida:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + SO_2 \rightarrow CaSO_3 + CO_2}`)}</div>
      <p>Kalsium sulfit dioksidasi menjadi gipsum, yang dapat dijual untuk papan dinding. Scrubber batu gamping basah menangkap ${pct(M.ESP.scrub)} atau lebih SO<sub>2</sub>; pada gambar ${M.ESP.gas - 1} molekul dari setiap ${M.ESP.gas} tertangkap. <b>Scrubber kering</b> menyemprotkan bubuk kapur atau batu gamping kering sebagai gantinya.</p>
      <p>Belerang juga dapat dikurangi sebelum pembakaran, dengan memilih batu bara rendah belerang atau mencucinya. Nitrogen oksida dikurangi dengan membakar bahan bakar pada suhu lebih rendah.</p>
      <p>Tidak satu pun alat ini menyingkirkan karbon dioksida: CO<sub>2</sub> adalah produk utama pembakaran karbon, bukan pengotor.</p>`,
    cam: { target: [ST.esp - 0.6, 0.4, 0], az: 14, el: 8, dist: 36 }, lit: 'plates', look: {}, scene: 'esp',
    fig: "Pengendap dan scrubber",
  },
  {
    kicker: '7.7', title: "Hujan asam", sub: "oksida belerang dan nitrogen jatuh kembali sebagai asam",
    body: `
      <p class="lede">Hujan asam dan deposisi asam berasal dari nitrogen oksida dan belerang oksida di atmosfer, dari sumber manusia dan alami.</p>
      <p>Nitrogen oksida berasal dari kendaraan bermotor dan pembangkit listrik berbahan bakar batu bara; belerang dioksida terutama dari pembangkit listrik berbahan bakar batu bara. Gunung berapi dan petir menambah sebagian. Di udara, zat-zat itu bereaksi dengan air dan oksigen membentuk asam sulfat (H<sub>2</sub>SO<sub>4</sub>) dan asam nitrat (HNO<sub>3</sub>), yang jatuh sebagai hujan, salju, dan kabut, atau mengendap sebagai partikel kering. Cerobong tinggi dan angin membawanya jauh, sehingga deposisi asam terutama memengaruhi tempat-tempat di arah angin dari pembangkit listrik berbahan bakar batu bara.</p>
      <p><b>Seberapa asam.</b> Hujan bersih sedikit asam, sekitar pH ${A.clean}, karena CO<sub>2</sub> larut membentuk asam karbonat. Hujan di bawah pH ${A.clean} adalah hujan asam. pH adalah skala logaritmik: hujan pada pH ${A.rain} memiliki konsentrasi ion hidrogen 10<sup>${F(A.clean - A.rain)}</sup>, sekitar ${Math.round(M.H_RATIO)}, kali hujan bersih.</p>
      <p><b>Dampak.</b> Deposisi asam mengasamkan tanah dan danau. Ia melarutkan kalsium dan magnesium dari tanah, dan membebaskan aluminium yang merusak insang ikan dan akar tumbuhan. Banyak spesies tidak dapat hidup di danau yang terasamkan: pada pH ${A.eggs} sebagian besar telur ikan tidak dapat menetas. Asam juga mengorosi bangunan, patung (terutama batu gamping dan marmer), dan logam.</p>
      <p><b>Batuan dasar berpengaruh.</b> Batu gamping (kalsium karbonat) menetralkan asam, sehingga danau di atasnya tetap mendekati netral:</p>
      <div class="eq">${tex(String.raw`\mathrm{CaCO_3 + 2H^+ \rightarrow Ca^{2+} + CO_2 + H_2O}`)}</div>
      <p>Danau di atas granit tidak memiliki penyangga seperti itu. Pada badai hipotetis di gambar, danau batu gamping turun dari pH ${F(A.limeA)} menjadi ${F(A.limeA - A.dropA)}, sedangkan danau granit turun dari ${F(A.graniteB)} menjadi ${F(A.graniteB - A.dropB)} dan kehilangan ikannya. Scrubber, bahan bakar rendah belerang, dan batas ${M.CAA_1990} untuk SO<sub>2</sub> mengurangi hujan asam; menambahkan kapur ke danau hanya mengobati gejalanya.</p>`,
    cam: { target: [ST.acid, 3.2, 0], az: 6, el: 10, dist: 56 }, lit: 'rain', look: {}, scene: 'acid',
    fig: "Hujan asam pada dua danau",
  },
  {
    kicker: '7.8', title: "Pencemaran bising", sub: "desibel, pendengaran, dan satwa liar",
    body: `
      <p class="lede"><b>Pencemaran bising</b> adalah bunyi pada tingkat yang cukup tinggi untuk menyebabkan stres fisiologis dan hilangnya pendengaran.</p>
      <p><b>Sumber.</b> Di kota: transportasi (lalu lintas, pesawat, kereta), konstruksi, serta kegiatan rumah tangga dan industri.</p>
      <p><b>Desibel.</b> Tingkat bunyi diukur dalam desibel (dB) pada skala logaritmik: setiap tambahan 10 dB berarti intensitas bunyi sepuluh kali lipat, dan tambahan sekitar 3 dB berarti dua kali lipat. NIOSH merekomendasikan tidak lebih dari ${N.limit} dBA rata-rata selama ${N.hours} jam, dan separuh lamanya untuk setiap ${N.ex} dB di atasnya.</p>
      <div class="eq">${tex(String.raw`t_{\text{safe}} = \frac{${N.hours}\ \text{h}}{2^{(L - ${N.limit})/${N.ex}}}`)}</div>
      <p><b>Jarak.</b> Bunyi dari sumber kecil menyebar di atas bola yang membesar, sehingga tingkatnya turun sekitar ${F(M.PER_DOUBLE, 0)} dB setiap kali jarak berlipat dua. Pada gambar, palu pneumatik bertingkat ${N.L0} dB pada ${N.r0} m (hipotetis): aman hanya selama ${Math.round(M.safeHours(N.L0) * 60)} menit per hari. Tingkatnya turun menjadi ${N.limit} dB pada ${F(M.R_LIMIT)} m dan menjadi ${F(M.level(N.rMax), 0)} dB pada ${N.rMax} m.</p>
      <p><b>Dampak pada satwa liar.</b> Kebisingan menyebabkan stres pada hewan, menutupi bunyi yang mereka pakai untuk berkomunikasi atau berburu (nyanyian burung, ekolokasi kelelawar, panggilan paus), merusak pendengaran, dan dapat mengubah jalur migrasi. Penghalang di sepanjang jalan raya, mesin yang lebih senyap, dan pengaturan tata ruang menguranginya.</p>`,
    cam: { target: [ST.noise, 3.0, 0], az: 8, el: 12, dist: 44 }, lit: 'rings', look: {}, scene: 'noise',
    fig: "Tingkat bunyi dan jarak",
  },
];

const Rlvl = s => M.radonLevel(s.c), ph = x => x.toFixed(1);
export const PLATES = {
  plant: { text: "Pembakaran batu bara melepaskan CO₂, belerang dioksida, nitrogen oksida, partikulat, dan logam beracun seperti merkuri.", facts: () => [['from', "pembakaran batu bara"]] },
  car: { text: "Pembakaran bensin atau solar melepaskan nitrogen oksida, karbon monoksida, hidrokarbon, dan partikulat.", facts: () => [['from', "pembakaran bahan bakar"]] },
  sun1: { text: "Sinar matahari menggerakkan reaksi yang mengubah NO₂ menjadi ozon di arah angin: ozon adalah polutan sekunder.", facts: () => [] },
  co2: { text: "Karbon dioksida: produk utama pembakaran bahan bakar karbon apa pun. Polutan primer dan gas rumah kaca.", facts: () => [['kind', 'primary']] },
  so2: { text: "Sulfur dioksida, dari belerang dalam batu bara dan solar. Di arah angin ia teroksidasi menjadi asam sulfat.", facts: () => [['kind', 'primary'], ['becomes', 'H₂SO₄']] },
  no2: { text: "Nitrogen oksida, dari nitrogen di udara yang bergabung dengan oksigen pada suhu pembakaran. Di bawah sinar matahari, ia menghasilkan ozon.", facts: () => [['kind', 'primary'], ['becomes', "O₃, HNO₃"]] },
  co: { text: "Karbon monoksida, dari pembakaran tak sempurna. Ia tetap karbon monoksida: polutan primer.", facts: () => [['kind', 'primary']] },
  pm: { text: "Partikulat: jelaga, abu, dan tetesan yang dipancarkan langsung.", facts: () => [['kind', 'primary']] },
  sulf: { text: "Tetesan asam sulfat: SO₂ yang teroksidasi di udara lembap. Tidak pernah dipancarkan sebagai asam sulfat, jadi polutan sekunder.", facts: () => [['kind', 'secondary'], ['from', "SO₂ + O₂ + H₂O"]] },
  o3: { text: "Ozon dekat permukaan tanah: terbentuk dari NO₂, oksigen, dan sinar matahari. Polutan sekunder.", facts: () => [['kind', 'secondary'], ['from', "NOₓ, VOC, sinar matahari"]] },
  light: { text: `Sinar matahari di bawah sekitar ${M.WAVE.NO2} nm memiliki energi cukup untuk memecah NO₂ menjadi NO dan satu atom oksigen.`, facts: () => [] },
  voc: { text: "Radikal yang terbentuk dari senyawa organik volatil. Ia menyerahkan atom oksigen ke NO, membentuk NO₂ tanpa menghabiskan ozon.", facts: () => [['reaction', "RO₂ + NO → RO + NO₂"]] },
  laneA: { text: "Tanpa VOC: NO₂ terpecah, atom O membentuk ozon, dan NO menghancurkan ozon itu lagi. Siklus kembali ke awal tanpa ozon yang bertambah.", facts: () => [["ozon bersih", '0']] },
  laneB: { text: "Dengan VOC: radikal, bukan ozon, yang mengubah NO kembali menjadi NO₂, sehingga setiap putaran siklus menyisakan satu molekul ozon.", facts: () => [["ozon bersih", "+1 per siklus"]] },
  dNO: { text: "Nitrogen monoksida dari knalpot kendaraan: tertinggi pada jam sibuk pagi.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO', `${Math.round(M.NO(h))} ppb`]]; } },
  dNO2: { text: "Nitrogen dioksida, terbentuk saat NO bereaksi dengan oksigen: puncaknya beberapa jam setelah NO.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['NO₂', `${Math.round(M.NO2c(h))} ppb`]]; } },
  dO3: { text: "Ozon: terbentuk dari NO₂ di bawah sinar matahari, puncaknya pada sore hari dan turun setelah gelap.", facts: s => { const h = M.dayHour(s.c); return [['hour', F(h)], ['O₃', `${Math.round(M.O3(h))} ppb`], ['peak', `${M.O3_PEAK} ppb`]]; } },
  dStd: { text: `Standar ozon EPA: ${M.O3_STD} ppb rata-rata selama 8 jam.`, facts: () => [['standard', `${M.O3_STD} ppb`]] },
  dSun: { text: "Sinar matahari mendorong pembentukan ozon, sehingga ozon naik sepanjang hari dan turun setelah matahari terbenam.", facts: () => [] },
  normal: { text: `Profil normal: udara mendingin sekitar ${I.lapse} °C untuk setiap kilometer ketinggian.`, facts: () => [['ground', `${I.T0} °C`], [`${I.zMax} m`, `${F(M.temp(I.zMax, 0))} °C`]] },
  profile: { text: "Suhu saat ini. Di mana garisnya miring ke kanan seiring naiknya ketinggian, udara menghangat ke atas: inversi.", facts: s => { const q = M.invK(s.c); return [['ground', `${F(M.temp(0, q))} °C`], [`${I.top} m`, `${F(M.temp(I.top, q))} °C`]]; } },
  valley: { text: "Sebuah kota di lembah: perbukitan menahan udara dingin agar tidak mengalir pergi, sehingga inversi sering terjadi.", facts: () => [] },
  warm: { text: "Lapisan hangat di atas udara yang lebih dingin: tutup yang tidak dapat ditembus naik oleh udara yang lebih dingin dan lebih padat di bawahnya.", facts: () => [['top', `${I.top} m`]] },
  cool: { text: "Udara dingin dan padat di permukaan tanah, didinginkan oleh tanah pada malam yang cerah dan tenang.", facts: () => [] },
  smoke: { text: "Asap naik hanya selama lebih hangat daripada udara di sekitarnya; di bawah tutup itu ia menyebar ke samping dan bertahan.", facts: s => [['ceiling', `${Math.round(M.ceiling(M.invK(s.c)))} m`]] },
  hair: { text: "Sehelai rambut manusia, digambar pada skala yang sama dengan partikel.", facts: () => [['diameter', `${M.PM.hair} µm`]] },
  pm10: { text: "PM₁₀: partikel yang dapat terhirup hingga 10 µm, seperti debu dan serbuk sari. Partikel ini tersangkut di hidung, tenggorokan, dan saluran napas atas.", facts: () => [['diameter', `≤ ${M.PM.pm10} µm`]] },
  pm25: { text: "PM₂.₅: partikel halus hingga 2.5 µm, sebagian besar dari pembakaran. Partikel ini mencapai bagian terdalam paru-paru.", facts: () => [['diameter', `≤ ${M.PM.pm25} µm`], ["luas rambut dibagi ini", `${M.HAIR_PM25}`]] },
  haze: { text: "Partikel yang melayang di udara (tidak sesuai skala). Partikel menyerap dan menghamburkan cahaya, yang kita lihat sebagai kabut.", facts: () => [] },
  beam: { text: "Sinar matahari. Sinar yang mengenai partikel dihamburkan ke arah baru.", facts: () => [] },
  rock: { text: "Granit dan sebagian serpih mengandung jejak uranium, yang peluruhannya menghasilkan radium lalu radon.", facts: () => [["waktu paruh radon", `${R.half} days`]] },
  soil: { text: "Radon adalah gas, sehingga bergerak naik melalui pori-pori tanah.", facts: () => [] },
  house: { text: "Tekanan udara di dalam rumah sering sedikit lebih rendah daripada di dalam tanah, sehingga gas tanah tersedot masuk.", facts: () => [] },
  crack: { text: "Retakan pada lantai beton dan dinding, serta celah di sekitar pipa, membiarkan radon masuk ke ruang bawah tanah.", facts: () => [] },
  stove: { text: "Karbon monoksida dari pembakaran tak sempurna pada kompor, tungku, dan pemanas: gas pencekik.", facts: () => [] },
  sofa: { text: "Formaldehida dan VOC lain menguap dari lem, kayu olahan, pelapis mebel, dan karpet.", facts: () => [] },
  paint: { text: "Timbal pada cat dan pipa lama merusak sistem saraf, terutama pada anak-anak.", facts: () => [["dilarang di perumahan AS", `${M.LEAD_PAINT}`]] },
  insul: { text: "Serat asbes dari insulasi dan ubin lama menyebabkan asbestosis dan kanker paru bila terhirup.", facts: () => [] },
  fan: { text: "Depresurisasi di bawah lantai: pipa dan kipas menarik gas tanah dari bawah lantai dan membuangnya di atas atap.", facts: s => [['fan', M.fanOn(s.c) ? 'on' : 'off']] },
  radon: { text: "Radon-222: tak berwarna, tak berbau, dan radioaktif. Bila terhirup, peluruhannya merusak jaringan paru.", facts: s => [['basement', `${F(Rlvl(s))} pCi/L`], ["tingkat tindakan", `${R.action} pCi/L`]] },
  conv: { text: "Konverter katalitik: cangkang baja di sekeliling katalis, di antara mesin dan knalpot.", facts: () => [] },
  honey: { text: "Sarang lebah keramik yang dilapisi platina, paladium, dan rodium. Banyaknya salurannya memberi gas buang permukaan yang sangat luas untuk bereaksi.", facts: () => [['catalysts', "Pt, Pd, Rh"]] },
  catIn: { text: "Dari mesin: karbon monoksida, nitrogen monoksida, dan hidrokarbon yang tidak terbakar.", facts: () => [] },
  catOut: { text: "Ke knalpot: karbon dioksida, nitrogen, oksigen, dan uap air.", facts: () => [] },
  esp: { text: "Presipitator: kawat memberi muatan pada partikel, dan pelat bermuatan berlawanan mengumpulkannya.", facts: () => [["partikulat yang disingkirkan", `≥ ${pct(M.ESP.eff)}`]] },
  plates: { text: "Pelat pengumpul menarik partikel bermuatan. Ketukan menjatuhkan lapisan abu ke dalam hopper.", facts: () => [] },
  dust: { text: "Abu terbang: partikel dalam gas buang dari pembakaran batu bara.", facts: () => [] },
  scrubber: { text: "Scrubber basah: gas naik melalui semprotan bubur batu kapur, yang menyerap SO₂.", facts: () => [['reaction', "CaCO₃ + SO₂ → CaSO₃ + CO₂"]] },
  spray: { text: "Tetesan air dengan serbuk batu kapur (kalsium karbonat).", facts: () => [] },
  so2s: { text: "Sulfur dioksida dari belerang dalam batu bara. Sebagian besar tertangkap; sedikit lolos.", facts: () => [['captured', `≥ ${pct(M.ESP.scrub)}`]] },
  stackE: { text: "Cerobong melepaskan apa yang tersisa: sebagian besar CO₂, uap air, dan nitrogen.", facts: () => [] },
  plantA: { text: "Pembangkit listrik tenaga batu bara: sumber utama SO₂ dan sumber besar NOₓ.", facts: () => [] },
  cloud: { text: "Di awan, SO₂ dan NO₂ bereaksi dengan air dan oksigen membentuk asam sulfat dan asam nitrat.", facts: () => [] },
  rain: { text: "Hujan asam: di bawah pH 5.6, pH hujan yang seimbang dengan CO₂.", facts: () => [['rain', `pH ${A.rain}`], ["[H⁺] dibanding hujan bersih", `sekitar ${Math.round(M.H_RATIO)}×`]] },
  lakeA: { text: "Danau di atas batu kapur: kalsium karbonat terlarut menetralkan asam.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  lakeB: { text: "Danau di atas granit: penyangga sedikit, sehingga asam menurunkan pH-nya.", facts: s => [['pH', ph(M.lakeB(s.c))]] },
  lime: { text: "Batuan dasar batu kapur: kalsium karbonat, yang bereaksi dengan asam dan menetralkannya.", facts: () => [] },
  granite: { text: "Batuan dasar granit: lapuk perlahan dan hampir tidak melepaskan karbonat untuk menyangga asam.", facts: () => [] },
  fishA: { text: "Ikan di danau batu kapur: air tetap mendekati netral.", facts: s => [['pH', ph(M.lakeA(s.c))]] },
  fishB: { text: "Ikan di danau granit: seiring turunnya pH, spesies hilang, dan di bawah sekitar pH 5 sebagian besar telur ikan gagal menetas.", facts: s => [['pH', ph(M.lakeB(s.c))], ["ikan yang tersisa", `${M.FISH.filter(l => M.lakeB(s.c) > l).length} of ${M.FISH.length}`]] },
  source: { text: `Sumber yang keras: ${N.L0} dB pada jarak ${N.r0} m dalam contoh ini.`, facts: () => [["paparan aman", `${Math.round(M.safeHours(N.L0) * 60)} min`]] },
  rings: { text: "Muka gelombang yang menyebar dari sumber. Energi bunyi yang sama menutupi area yang lebih luas seiring perjalanannya, sehingga lebih pelan di tempat yang lebih jauh.", facts: () => [["per penggandaan", `−${F(M.PER_DOUBLE)} dB`]] },
  nline: { text: "Tingkat bunyi terhadap jarak, dengan jarak menggandakan di setiap langkah: garis lurus yang turun sekitar 6 dB per langkah.", facts: s => { const r = 2 ** M.noiseLog2(s.c); return [['distance', `${F(r)} m`], ['level', `${F(M.level(r))} dB`]]; } },
  limit: { text: `Batas yang direkomendasikan NIOSH: ${N.limit} dBA selama ${N.hours} jam. Di dalam daerah merah, tingkatnya di atas batas itu.`, facts: () => [["tercapai pada", `${F(M.R_LIMIT)} m`]] },
  ear: { text: "Seorang pendengar berjalan menjauhi sumber.", facts: s => { const L = M.level(2 ** M.noiseLog2(s.c)); return [['level', `${F(L)} dB`], ["aman selama", L > N.limit ? `${F(M.safeHours(L))} h` : `${N.hours} jam atau lebih`]]; } },
  bird: { text: "Seekor burung penyanyi: bising lalu lintas dan mesin menutupi kicauannya, sehingga pasangan dan saingannya mendengarnya kurang jelas.", facts: () => [['distance', `${N.bird} m`], ["bising di sana", `${F(M.level(N.bird), 0)} dB`]] },
};
