// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 10,200
const pct = x => `${Math.round(x * 100)}%`;
const BU = M.BUDGET, G = M.GASES, Fr = M.FRAG;
const sgn = x => (x < 0 ? '−' : '+') + Math.abs(x).toFixed(2);

export const PAGES = [
  {
    kicker: "Bab 9", title: "Perubahan global", sub: "ozon, kesan rumah hijau dan kehilangan kepelbagaian biologi",
    body: `
      <p class="lede">Manusia kini mengubah seluruh planet: gas di udara, suhu lautan, spesies mana yang hidup di mana dan yang mana bertahan.</p>
      <p>Rajah menunjukkan perubahan di pusat unit ini. Cahaya matahari (biru) melalui udara dan memanaskan tanah. Tanah yang hangat memancarkan inframerah (merah). Nitrogen dan oksigen membiarkannya melaluinya, tetapi beberapa gas, karbon dioksida, wap air, metana, nitrus oksida, menyerapnya dan menghantar sebahagiannya kembali ke bawah. Menambah lebih banyak gas itu mengekalkan lebih banyak haba berhampiran permukaan.</p>
      <p>Unit ini terbahagi kepada tiga bahagian. Pertama lapisan ozon: bagaimana klorin daripada CFC menipiskannya, dan bagaimana perjanjian membiarkannya pulih. Kemudian kesan rumah hijau dan perubahan iklim yang diakibatkan oleh lebih banyak gas rumah hijau, dengan kesannya terhadap lautan: pemanasan dan pengasidan. Akhir sekali, kehilangan kepelbagaian biologi: spesies invasif, spesies terancam dan tekanan manusia di sebalik kedua-duanya.</p>
      <p>Perubahan global ialah unit paling berat dalam peperiksaan AP, 15–20% daripada pemberatan soalan aneka pilihan, dan sering membekalkan data untuk soalan jawapan terbuka.</p>`,
    cam: { target: [ST.green, 1.4, 0], az: 14, el: 10, dist: 40 }, lit: 'back', look: {}, scene: 'green',
    fig: "Kesan rumah hijau",
  },
  {
    kicker: '9.1', title: "Penipisan ozon stratosfera", sub: "bagaimana satu atom klorin memusnahkan beribu molekul ozon",
    body: `
      <p class="lede">Ozon (O<sub>3</sub>) dalam stratosfera, kira-kira ${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km ke atas, menyerap kebanyakan sinaran ultraungu Matahari sebelum ia sampai ke tanah.</p>
      <p><b>Mengapa ia penting.</b> UV-B merosakkan DNA. Lebih banyak UV-B di permukaan bermakna lebih banyak kanser kulit dan katarak pada manusia, dan kemudaratan kepada tanaman dan kepada fitoplankton, asas web makanan lautan. (Ozon berhampiran tanah berbeza: di situ ia bahan cemar dalam asap kabus fotokimia.)</p>
      <p><b>Puncanya.</b> Klorofluorokarbon (CFC) digunakan sebagai bahan pendingin, propelan aerosol dan dalam pembuatan busa. Ia begitu stabil sehingga bertahan beberapa dekad dalam udara bawah dan melayang naik ke stratosfera. Di sana, UV kuat memecahkan ikatan C–Cl dan membebaskan atom klorin.</p>
      <p><b>Rajah.</b> Klorin yang dibebaskan (merah) menarik satu atom oksigen daripada molekul ozon, meninggalkan O<sub>2</sub>. Klorin monoksida kemudian bertemu atom oksigen bebas; kedua-dua oksigen pergi bersama sebagai O<sub>2</sub>, dan klorin bebas semula:</p>
      <div class="eq">${tex(String.raw`\text{Cl} + \text{O}_3 \rightarrow \text{ClO} + \text{O}_2`)}</div>
      <div class="eq">${tex(String.raw`\text{ClO} + \text{O} \rightarrow \text{Cl} + \text{O}_2`)}</div>
      <p>Tambah dua langkah itu dan klorin terbatal: bersih, O<sub>3</sub> + O → 2O<sub>2</sub>. Klorin ialah <b>mangkin</b>, digunakan dan dikembalikan, maka satu atom boleh memusnahkan lebih ${k(M.OZONE.perCl)} molekul ozon sebelum dikunci. Bromin (daripada halon dan metil bromida) berbuat perkara yang sama.</p>
      <p><b>Lubang ozon.</b> Penipisan paling teruk di atas Antartika setiap musim bunga (September–Oktober). Pada musim sejuk kutub, awan stratosfera kutub terbentuk, dan tindak balas pada hablur ais mereka membebaskan klorin; apabila cahaya matahari kembali pada musim bunga, kitaran berjalan pantas.</p>`,
    cam: { target: [ST.ozone - 1.2, 0.8, 0], az: 0, el: 8, dist: 34 }, lit: 'cl', look: {}, scene: 'ozone',
    fig: "Kitaran pemangkin klorin",
  },
  {
    kicker: '9.2', title: "Mengurangkan penipisan ozon", sub: "Protokol Montreal dan pengganti CFC",
    body: `
      <p class="lede">Penipisan ozon sedang diterbalikkan dengan menggantikan bahan kimia yang menyebabkannya dengan bahan yang tidak membawa klorin atau bromin.</p>
      <p><b>Protokol Montreal</b> (${M.MONTREAL}) menghapuskan pengeluaran CFC, halon, karbon tetraklorida dan bahan penipis ozon lain secara berperingkat. Setiap negara dalam PBB telah meratifikasinya. Oleh sebab CFC bertahan beberapa dekad di udara, lapisan ozon pulih dengan perlahan: penilaian WMO/UNEP 2022 menjangkakan pulangan ke aras 1980 sekitar ${M.RECOVER.rest} untuk kebanyakan dunia, ${M.RECOVER.arctic} di atas Artik dan ${M.RECOVER.antarctic} di atas Antartika.</p>
      <p><b>Rajah.</b> UV yang sama menimpa dua bahan pendingin. CFC-12 (CCl<sub>2</sub>F<sub>2</sub>) melepaskan atom klorin, yang boleh memulakan kitaran 9.1. Penggantinya HFC-134a (CH<sub>2</sub>FCF<sub>3</sub>) tidak mempunyai klorin langsung, maka ia tidak dapat memusnahkan ozon.</p>
      <p><b>Masalahnya.</b> Hidrofluorokarbon (HFC) ialah gas rumah hijau yang kuat. Dalam 100 tahun satu kilogram HFC-134a memerangkap ${k(M.gwp('hfc'))} kali ganda haba berbanding satu kilogram CO<sub>2</sub> (CFC-12: ${k(M.gwp('cfc12'))} kali ganda). Pindaan Kigali (${M.KIGALI}) kepada Protokol Montreal pula menghapuskan HFC secara berperingkat, ke arah bahan pendingin berpotensi pemanasan rendah.</p>
      <p>Penyelesaian lain: mengutip semula bahan pendingin daripada peti sejuk dan penyaman udara lama dan bukannya melepaskannya, dan menggunakan propelan serta busa yang tidak memerlukan halokarbon.</p>`,
    cam: { target: [ST.swap, 0.8, 0], az: 0, el: 8, dist: 30 }, lit: 'freecl', look: {}, scene: 'swap',
    fig: "Sebuah CFC dan penggantinya",
  },
  {
    kicker: '9.3', title: "Kesan rumah hijau", sub: "mengapa Bumi cukup hangat untuk kehidupan",
    body: `
      <p class="lede">Gas rumah hijau menyerap sinaran inframerah yang dipancarkan permukaan Bumi dan memancarkannya semula ke semua arah, sebahagiannya ke bawah, maka permukaan kekal lebih hangat daripada sepatutnya.</p>
      <p><b>Aliran tenaga.</b> Cahaya matahari kebanyakannya cahaya nampak, yang melalui udara. Secara purata ${BU.incoming} W/m² tiba di puncak atmosfera; ${BU.reflected} dipantulkan oleh awan, ais dan tanah, ${BU.absAtm} diserap oleh udara dan ${BU.absSurface} oleh permukaan. Permukaan yang hangat memancarkan ${BU.surfaceIR} W/m² inframerah. Kebanyakannya diserap oleh gas rumah hijau dan awan, yang menghantar ${BU.backIR} W/m² kembali ke bawah (Trenberth, Fasullo dan Kiehl, 2009).</p>
      <p><b>Tanpanya</b>, planet yang menyerap ${pct(1 - M.ALBEDO)} cahaya matahari akan seimbang apabila ia memancarkan sebanyak yang diserapnya:</p>
      <div class="eq">${tex(String.raw`T = \left(\frac{S_0 (1 - \alpha)}{4\sigma}\right)^{1/4}`)}</div>
      <div class="eq">${tex(String.raw`T = \left(\frac{${M.S0} \times ${F(1 - M.ALBEDO, 1)}}{4 \times 5.67 \times 10^{-8}}\right)^{1/4} \approx ${Math.round(M.T_BARE)}\ \text{K}`)}</div>
      <p>iaitu, ${F(M.T_BARE_C, 0)} °C, dengan <i>S</i><sub>0</sub> = ${M.S0} W/m² cahaya matahari yang tiba pada jarak Bumi, <i>α</i> = ${F(M.ALBEDO, 1)} bahagian yang dipantulkan, dan <i>σ</i> pemalar Stefan–Boltzmann.</p>
      <p>Purata suhu permukaan sebenar Bumi ialah kira-kira ${M.T_MEAN_C} °C. Kesan rumah hijau semula jadi menjadikannya kira-kira ${Math.round(M.T_MEAN_C - M.T_BARE_C)} °C lebih hangat: cukup hangat untuk air cecair dan kehidupan.</p>
      <p><b>Gas.</b> Gas rumah hijau utama ialah karbon dioksida, metana, wap air, nitrus oksida dan CFC. Wap air paling banyak, tetapi ia kekal di udara hanya kira-kira sembilan hari dan kuantitinya mengikut suhu, maka ia menguatkan pemanasan dan bukannya memulakannya.</p>
      <p><b>Potensi pemanasan global</b> (GWP) membandingkan berapa banyak haba yang diperangkap satu kilogram gas dalam 100 tahun dengan satu kilogram CO<sub>2</sub>. Ia bergantung pada betapa kuat gas menyerap inframerah dan berapa lama ia bertahan.</p>
      <table class="data">
        <tr><th>gas</th><th>GWP (100 thn)</th><th>hayat</th></tr>
        ${M.GWP.map(g => `<tr><td>${g.name}, ${g.f}</td><td>${k(g.gwp)}</td><td>${g.life}</td></tr>`).join('')}
      </table>
      <p>(IPCC, 2013. Sumber lebih lama memberi metana 25 dan nitrus oksida 298.) CO<sub>2</sub> mempunyai GWP terendah, tetapi manusia melepaskan begitu banyak sehingga ia menyebabkan kebanyakan pemanasan tambahan.</p>`,
    cam: { target: [ST.green, 1.2, 0], az: 6, el: 6, dist: 34 }, lit: 'ghg', look: {}, scene: 'green',
    fig: "Gas rumah hijau dan inframerah",
  },
  {
    kicker: '9.4', title: "Peningkatan gas rumah hijau", sub: "lengkung Keeling dan dari mana gas itu datang",
    body: `
      <p class="lede">Sejak Revolusi Perindustrian, pembakaran bahan api fosil, pembersihan hutan dan pertanian telah meningkatkan kepekatan setiap gas rumah hijau utama.</p>
      <p><b>Lengkung Keeling.</b> Charles David Keeling mula mengukur CO<sub>2</sub> di Mauna Loa, Hawaii, pada 1958. Min tahunan meningkat daripada ${M.co2Year(M.CO2_Y0)} ppm pada ${M.CO2_Y0} kepada ${M.co2Year(M.CO2_Y1)} ppm pada ${M.CO2_Y1} (NOAA), peratus perubahan</p>
      <div class="eq">${tex(String.raw`\frac{${M.co2Year(M.CO2_Y1)} - ${M.co2Year(M.CO2_Y0)}}{${M.co2Year(M.CO2_Y0)}} \times 100 = ${F(M.RISE_PCT, 1)}\%`)}</div>
      <p>Peningkatan itu semakin pantas: ${F(M.RATE_FIRST)} ppm setahun pada 1960-an, ${F(M.RATE_LAST)} ppm setahun dari ${M.CO2_Y1 - 10} hingga ${M.CO2_Y1}.</p>
      <p><b>Zigzag tahunan.</b> Setiap tahun lengkung memuncak pada Mei dan paling rendah pada September, ayunan kira-kira ${F(M.SEASON_SWING, 0)} ppm (purata 2015–2024). Kebanyakan daratan dan hutannya berada di Hemisfera Utara: pada musim panasnya, fotosintesis mengeluarkan CO<sub>2</sub> daripada udara lebih pantas daripada respirasi dan reputan mengembalikannya; pada musim sejuk imbangan terbalik.</p>
      <table class="data">
        <tr><th>gas</th><th>1750</th><th>${M.CO2_Y1}</th><th>sumber utama manusia</th></tr>
        ${G.map(g => `<tr><td>${g.f}</td><td>${g.pre} ${g.unit}</td><td>${g.now} ${g.unit}</td><td>${g.from}</td></tr>`).join('')}
      </table>
      <p>(1750: IPCC, 2021. ${M.CO2_Y1}: NOAA, min global kecuali CO<sub>2</sub>, iaitu Mauna Loa.) Sejak 1750, CO<sub>2</sub> naik ${pct(G[0].now / G[0].pre - 1)}, metana ${pct(G[1].now / G[1].pre - 1)} dan nitrus oksida ${pct(G[2].now / G[2].pre - 1)}.</p>
      <p><b>Sumber semula jadi</b> juga wujud: gunung berapi dan respirasi (CO<sub>2</sub>), tanah lembap dan anai-anai (metana), dan bakteria tanah (N<sub>2</sub>O). Teras ais menunjukkan bahawa selama 800,000 tahun sebelum perindustrian, CO<sub>2</sub> kekal antara kira-kira 180 dengan 300 ppm.</p>`,
    cam: { target: [ST.keel - 0.8, 0.3, 0], az: -4, el: 4, dist: 33 }, lit: 'keel', look: {}, scene: 'keel',
    fig: "Lengkung Keeling",
  },
  {
    kicker: '9.5', title: "Perubahan iklim global", sub: "planet yang memanas dan akibatnya",
    body: `
      <p class="lede">Iklim Bumi telah berubah sepanjang sejarahnya, tetapi pemanasan sejak akhir 1800-an berlaku jauh lebih pantas daripada perubahan semula jadi lalu, dan ia sejajar dengan peningkatan gas rumah hijau.</p>
      <p><b>Rekod.</b> Bar ialah purata suhu global NASA, setiap tahun dibandingkan dengan min 1951–1980. Tahun terhangat yang direkodkan ialah ${M.WARMEST}, pada ${sgn(M.tempYear(M.WARMEST))} °C; berbanding 1880–1900, itu kira-kira ${F(M.WARM_VS_EARLY, 1)} °C lebih hangat. Tahun tunggal berayun (tahun El Niño lebih hangat), tetapi setiap dekad sejak 1970-an lebih hangat daripada yang sebelumnya.</p>
      <p><b>Kesan.</b></p>
      <p>• <b>Paras laut naik</b> apabila air laut mengembang semasa menghangat dan apabila glasier dan lapisan ais mencair, membanjiri tanah lembap pantai dan memindahkan penduduk pantai.</p>
      <p>• <b>Cuaca menjadi lebih ekstrem:</b> lebih banyak gelombang haba, kemarau yang lebih teruk dan hujan lebat yang lebih deras; ribut yang lebih kuat.</p>
      <p>• <b>Spesies beralih</b> ke arah kutub dan ke atas gunung, dan masa bermusim (pembungaan, penghijrahan) berubah. Vektor penyakit seperti nyamuk merebak ke tempat baharu.</p>
      <p>• <b>Kutub memanas paling pantas.</b> Ais laut yang mencair mendedahkan lautan gelap, yang menyerap lebih banyak cahaya matahari dan memanas lagi: <b>gelung suap balik positif</b>. Permafrost yang mencair membebaskan CO<sub>2</sub> dan metana, satu lagi.</p>
      <p>• <b>Peredaran lautan</b> mungkin menjadi perlahan apabila air leburan tawar mencairkan air sejuk dan masin yang tenggelam untuk menggerakkan peredaran termohalin.</p>
      <p><b>Bukti iklim lampau</b> datang daripada teras ais (gelembung udara menyimpan atmosfera lama; isotop oksigen merekodkan suhu), cincin pokok, dan sedimen.</p>`,
    cam: { target: [ST.temp - 0.6, -0.5, 0], az: -4, el: 4, dist: 33 }, lit: 'warm', look: {}, scene: 'temp',
    fig: "Rekod suhu global",
  },
  {
    kicker: '9.6', title: "Pemanasan lautan", sub: "tempat kebanyakan haba tambahan pergi",
    body: `
      <p class="lede">Lautan telah menyerap kira-kira ${pct(M.OCEAN_HEAT)} haba tambahan yang diperangkap gas rumah hijau sejak 1971 (IPCC, 2021).</p>
      <p><b>Pelunturan karang.</b> Karang pembina terumbu ialah haiwan yang hidup bersekutu dengan alga, <b>zooxanthellae</b>, dalam tisunya. Alga berfotosintesis dan memberi gula kepada karang; karang memberi perlindungan dan nutrien kepada alga (mutualisme). Apabila air kekal kira-kira 1 °C di atas bulan terhangat yang lazim, karang yang tertekan mengeluarkan algenya dan menjadi putih. Jika haba berlalu dengan cepat, alga boleh kembali dalam beberapa minggu hingga bulan; jika berpanjangan, karang kelaparan dan mati, dan banyak spesies terumbu kehilangan habitat.</p>
      <p><b>Rajah.</b> Polip pada terumbu hipotesis yang bulan terhangatnya purata ${M.REEF.mmm} °C. Apabila air melepasi ${M.BLEACH_AT} °C alga (biru) pergi dan polip menjadi pucat; apabila ia menyejuk alga kembali.</p>
      <p><b>Kesan lain air yang lebih hangat.</b></p>
      <p>• Air hangat memegang kurang oksigen terlarut, maka ikan dan haiwan lain mempunyai kurang untuk bernafas.</p>
      <p>• Spesies berpindah ke arah kutub atau ke air yang lebih dalam; yang tidak dapat berpindah, atau yang mangsanya berpindah, merosot.</p>
      <p>• Air mengembang apabila menghangat, menaikkan paras laut.</p>
      <p>• Ais laut mengecil, mengambil habitat daripada spesies yang memburu atau membiak di atasnya, seperti beruang kutub dan anjing laut.</p>`,
    cam: { target: [ST.reef - 0.6, -0.5, 0], az: 10, el: 12, dist: 28 }, lit: 'algae', look: {}, scene: 'reef',
    fig: "Pelunturan karang",
  },
  {
    kicker: '9.7', title: "Pengasidan lautan", sub: "CO₂ larut dalam air laut",
    body: `
      <p class="lede">Lautan menyerap kira-kira suku CO<sub>2</sub> yang dilepaskan manusia. Itu memperlahankan pemanasan, tetapi menjadikan air laut lebih berasid.</p>
      <p><b>Kimia.</b> CO<sub>2</sub> larut dan bertindak balas dengan air membentuk asid karbonik, yang membebaskan ion hidrogen:</p>
      <div class="eq">${tex(String.raw`\text{CO}_2 + \text{H}_2\text{O} \rightarrow \text{H}_2\text{CO}_3`)}</div>
      <div class="eq">${tex(String.raw`\text{H}_2\text{CO}_3 \rightarrow \text{H}^+ + \text{HCO}_3^-`)}</div>
      <p>Lebih banyak H<sup>+</sup> bermakna pH lebih rendah. pH lautan permukaan telah jatuh daripada kira-kira ${M.PH.pre} sebelum perindustrian kepada kira-kira ${M.PH.now} hari ini (IPCC, 2021). Skala pH ialah logaritma, maka</p>
      <div class="eq">${tex(String.raw`\frac{[\text{H}^+]_{\text{now}}}{[\text{H}^+]_{\text{before}}} = 10^{${M.PH.pre} - ${M.PH.now}} \approx ${F(M.H_FACTOR)}`)}</div>
      <p>kira-kira ${pct(M.H_FACTOR - 1)} lebih banyak ion hidrogen (sering dibundarkan kepada 30%).</p>
      <p><b>Mengapa cangkerang menderita.</b> Dalam rajah, ion hidrogen (merah) bergabung dengan ion karbonat, menukarnya menjadi bikarbonat:</p>
      <div class="eq">${tex(String.raw`\text{H}^+ + \text{CO}_3^{2-} \rightarrow \text{HCO}_3^-`)}</div>
      <p>Karang, kupang, tiram, landak laut dan sesetengah plankton membina cangkerang dan rangkanya daripada kalsium karbonat, CaCO<sub>3</sub>, daripada Ca<sup>2+</sup> dan CO<sub>3</sub><sup>2−</sup>. Dengan kurang karbonat dalam air, membina cangkerang memerlukan lebih banyak tenaga, dan dalam air yang cukup berasid cangkerang sedia ada larut. Oleh sebab haiwan ini menyokong banyak web makanan marin, dan terumbu karang melindungi kira-kira suku spesies marin, kehilangan itu merebak.</p>
      <p>Pengasidan disebabkan oleh lebih banyak CO<sub>2</sub> di udara, terutamanya daripada pembakaran bahan api fosil; satu-satunya penyelesaian kekal ialah mengeluarkan kurang.</p>`,
    cam: { target: [ST.acid, 0.3, 0], az: 0, el: 6, dist: 30 }, lit: 'hion', look: {}, scene: 'acid',
    fig: "Asid karbonik dan karbonat",
  },
  {
    kicker: '9.8', title: "Spesies invasif", sub: "spesies yang diperkenalkan yang merebak dan mengambil alih",
    body: `
      <p class="lede">Spesies invasif ialah spesies yang dipindahkan manusia, dengan sengaja atau tidak sengaja, ke tempat ia merebak dengan cepat dan memudaratkan spesies asli, ekosistem atau ekonomi.</p>
      <p><b>Mengapa mereka berjaya.</b> Penceroboh sering <b>generalis</b> dan <b>terpilih-r</b>: mereka memakan banyak benda, bertoleransi terhadap banyak keadaan, dan membiak awal dan kerap. Di tempat baharu mereka meninggalkan pemangsa, parasit dan pesaing yang mengawal mereka di tempat asal. Mereka mengalahkan atau memakan spesies asli dan boleh mengubah habitat itu sendiri.</p>
      <p><b>Rajah</b> (hipotesis): penceroboh tiba di pelabuhan dan merebak keluar, petak demi petak. Penyebarannya mengikut lengkung berbentuk S: jeda sementara sedikit individu bertapak, kemudian penyebaran pesat, kemudian mendatar apabila ia memenuhi habitat yang ada. Inilah sebab <b>pengesanan awal dan tindak balas pantas</b> paling penting: kawalan paling murah semasa populasi masih kecil.</p>
      <table class="data">
        <tr><th>penceroboh</th><th>bagaimana ia tiba</th><th>kemudaratan</th></tr>
        <tr><td>kupang zebra</td><td>air balast kapal, Great Lakes, 1980-an</td><td>menapis plankton, menyumbat paip pengambilan air, menyelubungi kupang asli</td></tr>
        <tr><td>kudzu</td><td>ditanam di selatan A.S. untuk mengawal hakisan</td><td>tumbuh di atas dan menghalang cahaya pokok asli</td></tr>
        <tr><td>kap Asia</td><td>dibawa masuk untuk membersihkan kolam akuakultur</td><td>mengalahkan ikan asli dalam bersaing mendapatkan plankton</td></tr>
        <tr><td>pengorek ash zamrud</td><td>dalam bahan pembungkus kayu</td><td>telah membunuh ratusan juta pokok ash</td></tr>
        <tr><td>katak tebu</td><td>dilepaskan di Australia untuk mengawal kumbang</td><td>meracuni pemangsa asli yang memakannya</td></tr>
      </table>
      <p><b>Kawalan.</b> Memeriksa dan membersihkan air balast, bot dan kargo; menyingkirkan penceroboh dengan tangan, perangkap atau racun rumpai; dan, dengan berhati-hati, memperkenalkan pemangsa semula jadi (kawalan biologi), yang boleh menjadi invasif sendiri, seperti yang berlaku pada katak tebu.</p>`,
    cam: { target: [ST.inv - 1.0, -1.0, 0], az: -4, el: 18, dist: 40 }, lit: 'invader', look: {}, scene: 'inv',
    fig: "Penceroboh merebak",
  },
  {
    kicker: '9.9', title: "Spesies terancam", sub: "spesies mana yang berisiko, dan bagaimana ia dilindungi",
    body: `
      <p class="lede">Spesies terancam apabila ia berisiko pupus di seluruh atau sebahagian besar julatnya; mudah terancam, apabila ia berkemungkinan menjadi terancam.</p>
      <p><b>Siapa yang berisiko.</b> Spesies dengan diet atau habitat khusus, julat kecil, kadar pembiakan rendah (spesies terpilih-K seperti mamalia dan burung besar), atau wilayah luas paling teruk terjejas. Begitu juga spesies yang dihargai manusia sebagai makanan, trofi atau ubat.</p>
      <p><b>Puncanya</b> kebanyakannya kehilangan habitat, diikuti spesies invasif, penuaian berlebihan (termasuk pemburuan haram), pencemaran dan perubahan iklim.</p>
      <p><b>Perlindungan.</b></p>
      <p>• <b>Endangered Species Act</b> (A.S., 1973) menyenaraikan spesies terancam dan mudah terancam, melarang membahayakannya, dan melindungi habitat kritikalnya.</p>
      <p>• <b>CITES</b> (1973, antarabangsa) mengawal perdagangan spesies terancam dan bahagian tubuhnya, seperti gading.</p>
      <p>• Kawasan terlindung, pembiakan tawanan dan pengenalan semula, dan pemulihan habitat.</p>
      <p><b>Rajah: helang botak.</b> DDT yang disembur pada tanaman dibesarkan secara biologi ke atas rantai makanan, dan helang dengan aras tinggi bertelur dengan kulit nipis yang pecah. Menjelang ${M.EAGLE[0][0]} hanya ${k(M.EAGLE[0][1])} pasang bersarang diketahui di 48 negeri bersebelahan. Selepas A.S. mengharamkan DDT pada 1972 dan helang dilindungi di bawah Endangered Species Act, bilangannya pulih: ${k(M.EAGLE[1][1])} pasang menjelang ${M.EAGLE[1][0]}, ${Math.round(M.EAGLE_X)} kali ganda lebih banyak, apabila ia dikeluarkan daripada senarai (US Fish and Wildlife Service). Tinjauan udara ${M.EAGLE[2][0]} menganggarkan ${k(M.EAGLE[2][1])} pasang. Bar berada pada skala log: setiap garis grid sepuluh kali ganda garis di bawahnya.</p>`,
    cam: { target: [ST.eagle - 0.8, 0, 0], az: -4, el: 4, dist: 32 }, lit: 'pairs', look: {}, scene: 'eagle',
    fig: "Pemulihan helang botak",
  },
  {
    kicker: '9.10', title: "Kesan manusia terhadap kepelbagaian biologi", sub: "kehilangan habitat, pemecahan dan cara memperlahankannya",
    body: `
      <p class="lede">Ancaman utama terhadap kepelbagaian biologi diringkaskan sebagai <b>HIPPCO</b>: Habitat destruction (pemusnahan habitat), Invasive species (spesies invasif), Population growth (pertumbuhan penduduk), Pollution (pencemaran), Climate change (perubahan iklim) dan Overexploitation (eksploitasi berlebihan).</p>
      <p><b>Pemecahan habitat.</b> Jalan raya, ladang, pembalakan dan bandar memecahkan habitat besar menjadi petak kecil yang terpencil. Setiap potongan menambah tepi. Berhampiran tepi terdapat lebih banyak cahaya, angin dan pengeringan, dan lebih banyak pemangsa, parasit dan spesies invasif; spesies yang memerlukan bahagian dalam hutan yang dalam tidak dapat hidup di situ.</p>
      <p><b>Rajah</b> (hipotesis): hutan ${Fr.L} km × ${Fr.L} km, ${M.AREA} km², tempat kesan tepi sampai ${Fr.d} km ke dalam. Secara keseluruhan, bahagian dalamnya ialah (${Fr.L} − 2 × ${Fr.d})² = ${M.INT_WHOLE} km². Dua jalan raya memotongnya menjadi empat petak ${Fr.L / 2} km, masing-masing dengan bahagian dalam (${Fr.L / 2} − 2 × ${Fr.d})² = ${(Fr.L / 2 - 2 * Fr.d) ** 2} km²:</p>
      <div class="eq">${tex(String.raw`4 \times ${(Fr.L / 2 - 2 * Fr.d) ** 2} = ${M.INT_CUT}\ \text{km}^2`)}</div>
      <div class="eq">${tex(String.raw`\frac{${M.INT_WHOLE} - ${M.INT_CUT}}{${M.INT_WHOLE}} \times 100 = ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}\%\ \text{lost}`)}</div>
      <p>Jalan raya mengambil hampir tiada luas, namun ${F((M.INT_WHOLE - M.INT_CUT) / M.INT_WHOLE * 100, 0)}% habitat bahagian dalam hilang. Petak kecil yang terpencil juga mengandungi populasi kecil, yang kehilangan kepelbagaian genetik dan mudah dihapuskan (biogeografi pulau, 2.3).</p>
      <p><b>Tekanan lain.</b> Eksploitasi berlebihan (penangkapan ikan berlebihan, pemburuan haram, perdagangan haiwan peliharaan); pencemaran; perubahan iklim yang mengalihkan habitat lebih pantas daripada yang dapat diikuti spesies; dan pendomestikan serta pertanian monokultur yang menyempitkan kepelbagaian genetik tanaman dan ternakan.</p>
      <p><b>Cara memperlahankan kehilangan.</b> Melindungi rizab besar; <b>koridor habitat</b> yang menghubungkan petak supaya haiwan boleh bergerak dan populasi bercampur; lintasan hidupan liar di atas dan di bawah jalan raya; memulihkan habitat yang hilang; dan penggunaan tanah lestari, seperti pembalakan terpilih dan bukannya tebang habis.</p>`,
    cam: { target: [ST.frag, -2.2, 0], az: 18, el: 40, dist: 31 }, lit: 'interior', look: {}, scene: 'frag',
    fig: "Habitat tepi dan bahagian dalam",
  },
];

const T = s => M.water(s.c);
export const PLATES = {
  ground: { text: "Permukaan menyerap cahaya matahari dan, kerana hangat, memancarkan inframerah. Semakin hangat, semakin banyak yang dipancarkan.", facts: () => [["cahaya matahari diserap", `${BU.absSurface} W/m²`], ["inframerah dipancarkan", `${BU.surfaceIR} W/m²`]] },
  atmos: { text: "Nitrogen dan oksigen, 99% udara kering, hampir tidak menyerap inframerah. Kesan rumah hijau datang daripada beberapa gas yang menyerapnya.", facts: () => [["cahaya matahari yang diserapnya", `${BU.absAtm} W/m²`]] },
  ghg: { text: "Molekul tiga atom atau lebih (CO₂, H₂O, CH₄, N₂O) bergetar apabila menyerap inframerah, kemudian memancarkannya semula ke arah rawak: ke angkasa atau kembali ke bawah.", facts: () => [["GWP metana", `${M.gwp('ch4')}`], ["GWP nitrus oksida", `${M.gwp('n2o')}`]] },
  sun: { text: "Cahaya matahari kebanyakannya cahaya nampak, yang dibiarkan melalui oleh udara. Kira-kira 30% dipantulkan; selebihnya memanaskan udara dan tanah.", facts: () => [["tiba, purata", `${BU.incoming} W/m²`], ['reflected', `${BU.reflected} W/m²`]] },
  ir: { text: "Permukaan memancarkan inframerah. Sebahagian terlepas ke angkasa melalui celah tempat tiada gas menyerap; kebanyakannya ditangkap dalam atmosfera. (Lorong dalam rajah bersifat skema.)", facts: () => [["daripada permukaan", `${BU.surfaceIR} W/m²`], ["keluar ke angkasa", `${BU.outIR} W/m²`]] },
  back: { text: "Inframerah dipancarkan semula ke bawah oleh gas rumah hijau dan awan: kesan rumah hijau. Lebih banyak gas rumah hijau, lebih banyak daripadanya.", facts: () => [["kembali ke permukaan", `${BU.backIR} W/m²`], ["permukaan, tanpanya", `${F(M.T_BARE_C, 0)} °C`], ["permukaan, bersamanya", `kira-kira ${M.T_MEAN_C} °C`]] },
  cfc: { text: "CFC-11 (CFCl₃), dahulu digunakan dalam tin aerosol dan busa. Ia tidak reaktif di udara bawah, jadi ia bertahan cukup lama untuk sampai ke stratosfera.", facts: () => [["atom klorin", '3']] },
  uv: { text: "Ultraungu kuat (UV-C), hanya hadir tinggi di stratosfera, mempunyai tenaga yang cukup untuk memutuskan ikatan karbon–klorin.", facts: () => [] },
  cl: { text: "Klorin bebas. Ia mengambil oksigen daripada O₃, kemudian memberikannya kepada atom O bebas sebagai O₂, dan bersedia untuk bermula semula: satu mangkin.", facts: s => [['step', M.ozStep(s.c)], ["O₃ dimusnahkan bagi setiap Cl", `over ${k(M.OZONE.perCl)}`]] },
  o3: { text: "Ozon menyerap UV-B dan UV-C, melindungi hidupan di tanah daripada kerosakan DNA.", facts: () => [['layer', `${M.OZONE.layer[0]}–${M.OZONE.layer[1]} km ke atas`]] },
  oatom: { text: "Atom oksigen bebas dihasilkan dalam stratosfera apabila UV memecahkan O₂ dan O₃. ClO bertemu satu dan menyerahkan oksigennya kepadanya.", facts: () => [] },
  cfc12: { text: "CFC-12 (CCl₂F₂), dahulu bahan penyejuk biasa dalam peti sejuk dan penyaman udara kereta.", facts: () => [["GWP (100 thn)", k(M.gwp('cfc12'))], ["diharamkan di bawah", `Protokol Montreal, ${M.MONTREAL}`]] },
  hfc: { text: "HFC-134a hanya mempunyai karbon, hidrogen dan fluorin. Tiada klorin, jadi tiada kehilangan ozon; tetapi ia memerangkap haba dengan kuat.", facts: () => [["GWP (100 thn)", k(M.gwp('hfc'))], ["dikurangkan secara berperingkat di bawah", `Pindaan Kigali, ${M.KIGALI}`]] },
  freecl: { text: "Setiap klorin yang dibebaskan daripada CFC boleh memusnahkan beribu-ribu molekul ozon.", facts: () => [] },
  uv2: { text: "Cahaya ultraungu yang sama sampai kepada kedua-dua molekul; hanya yang mempunyai klorin membebaskan pemusnah ozon.", facts: () => [] },
  keel: { text: "CO₂ bulanan di Mauna Loa: min tahunan (NOAA, 1959–2025) dengan kitaran bermusim purata 2015–2024 diletakkan di atasnya.", facts: s => { const t = M.keelT(s.c); return [['year', F(t, 1)], ['CO₂', `${F(M.co2(t), 1)} ppm`]]; } },
  trend: { text: "Min tahunan. Ia meningkat lebih cepat setiap dekad.", facts: () => [['1960s', `${F(M.RATE_FIRST)} ppm/yr`], [`${M.CO2_Y1 - 10}–${M.CO2_Y1}`, `${F(M.RATE_LAST)} ppm/yr`]] },
  warm: { text: "Tahun yang lebih panas daripada purata 1951–1980 (NASA GISTEMP v4). Sejak 1980 hampir setiap tahun begitu.", facts: s => { const y = Math.min(Math.floor(M.tempT(s.c)), M.T_Y1); return [['year', `${y}`], ['anomaly', `${sgn(M.tempYear(y))} °C`]]; } },
  cool: { text: "Tahun yang lebih sejuk daripada purata 1951–1980. Hampir semuanya sebelum 1980.", facts: () => [] },
  zero: { text: "Min suhu global 1951–1980, garis dasar yang digunakan NASA untuk mengukur setiap tahun.", facts: () => [] },
  skeleton: { text: "Polip karang membina rangkanya daripada kalsium karbonat. Lapisan demi lapisan, selama berabad-abad, ia membentuk terumbu.", facts: () => [] },
  polyp: { text: "Polip karang, haiwan yang berkaitan dengan obor-obor. Warnanya kebanyakannya datang daripada alga dalam tisunya; tanpanya ia putih.", facts: s => [["alga tinggal", pct(1 - M.expelled(T(s)))]] },
  algae: { text: "Zooxanthellae: alga fotosintesis yang memberi karang kebanyakan makanannya. Apabila tertekan oleh haba, karang menyingkirkannya.", facts: s => [['water', `${F(T(s), 1)} °C`], ['expelled', pct(M.expelled(T(s)))]] },
  thermo: { text: `Terumbu andaian yang bulan terpanasnya purata ${M.REEF.mmm} °C. Pelunturan bermula kira-kira 1 °C di atas itu.`, facts: s => [['water', `${F(T(s), 1)} °C`], ['threshold', `${M.BLEACH_AT} °C`]] },
  sea: { text: "Air laut menyerap CO₂ daripada udara. Semakin banyak CO₂ di udara, semakin banyak yang larut.", facts: () => [["pH sebelum perindustrian", `about ${M.PH.pre}`], ["pH sekarang", `about ${M.PH.now}`]] },
  shell: { text: "Cangkerang dan rangka kalsium karbonat dibina daripada Ca²⁺ dan CO₃²⁻. Kurang ion karbonat menjadikan pembinaan lebih sukar.", facts: () => [] },
  co2in: { text: "Molekul CO₂ daripada udara. Dengan air ia membentuk asid karbonik, H₂CO₃.", facts: s => [['step', M.acStep(s.c)]] },
  water: { text: "Air bergabung dengan CO₂ untuk membentuk asid karbonik; oksigennya menjadi oksigen ketiga asid itu.", facts: () => [] },
  hion: { text: "Ion hidrogen yang dibebaskan oleh asid karbonik. Ia merendahkan pH, dan ia menangkap ion karbonat.", facts: s => [['step', M.acStep(s.c)], ["H⁺ sejak perindustrian", `naik kira-kira ${pct(M.H_FACTOR - 1)}`]] },
  carb: { text: "Ion karbonat, dalam perjalanan ke cangkerang, sehingga ion hidrogen menukarnya menjadi bikarbonat, yang tidak dapat digunakan oleh cangkerang.", facts: () => [] },
  land: { text: "Landskap habitat asli (andaian), dibahagikan kepada petak untuk mengikuti penyebaran.", facts: s => [["petak diceroboh", `${M.invCells(M.invT(s.c))} of ${M.INV_N}`]] },
  port: { text: "Kebanyakan pencerobohan bermula di tempat barangan dan orang tiba: pelabuhan, jalan, taman dan kedai haiwan peliharaan.", facts: () => [] },
  natives: { text: "Spesies asli mengecil di tempat penceroboh mengambil alih ruang, cahaya, makanan atau air mereka.", facts: () => [] },
  invader: { text: "Penceroboh: membiak dengan cepat dan bebas daripada musuh semula jadinya, ia merebak ke luar dari tempat ia tiba.", facts: s => { const t = M.invT(s.c); return [["tahun sejak ketibaan", F(t, 1)], ["bahagian diceroboh", pct(M.invaded(t))]]; } },
  spread: { text: "Bahagian landskap yang diceroboh: kelambatan, penyebaran pesat, kemudian dataran apabila tinggal sedikit untuk diambil.", facts: s => { const t = M.invT(s.c); return [['years', F(t, 1)], ['share', pct(M.invaded(t))]]; } },
  pairs: { text: `Pasangan sarang helang botak di 48 negeri bawah (USFWS). Angka ${M.EAGLE[2][0]} ialah anggaran tinjauan udara, kaedah yang berbeza daripada bilangan sarang yang lebih awal.`, facts: () => M.EAGLE.map(([y, n]) => [`${y}`, k(n)]) },
  laws: { text: "DDT diharamkan di AS pada 1972; Endangered Species Act 1973 melindungi helang dan sarangnya. Ia dikeluarkan daripada senarai pada 2007.", facts: () => [] },
  forest: { text: `Hutan segi empat sama andaian, ${Fr.L} km pada setiap sisi.`, facts: () => [['area', `${M.AREA} km²`]] },
  edge: { text: `Habitat pinggir: dalam jarak ${Fr.d} km dari pinggir, tempat cahaya, angin, pemangsa dan penceroboh sampai.`, facts: s => [["kawasan pinggir", `${F(M.AREA - M.interiorNow(M.cut(s.c)), 0)} km²`]] },
  interior: { text: "Habitat dalam, jauh dari sebarang pinggir: apa yang diperlukan spesies hutan dalam. Ia mengecil jauh lebih cepat daripada kawasan hutan.", facts: s => [['interior', `${F(M.interiorNow(M.cut(s.c)), 0)} km²`], ["seluruh hutan", `${M.INT_WHOLE} km²`], ["dipotong empat", `${M.INT_CUT} km²`]] },
  roads: { text: "Dua jalan merentasi hutan. Ia mengambil sedikit kawasan tetapi menambah pinggir di kedua-dua sisi setiap satu.", facts: () => [] },
};
