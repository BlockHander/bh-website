// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const L = Object.fromEntries(M.LIFE.map(l => [l.key, l]));

export const PAGES = [
  {
    kicker: "Bab 8", title: "Bumi dan aktiviti manusia", sub: "sumber, bahaya dan hidup secara lestari",
    body: `
      <p class="lede">Manusia bergantung pada Bumi untuk air, tanah, bahan api dan logam, hidup dengan gempa bumi, banjir dan ribut, dan mengubahnya sebagai balasan. Pada ${M.POP[2][0]} penduduk dunia melepasi ${M.POP[2][1]} bilion.</p>
      <p>Rajah membelah landskap untuk menunjukkan apa yang menarik manusia ke sesuatu tempat: sungai untuk air dan pengangkutan, tanah subur di dataran banjirnya, air bawah tanah di bawah, arang batu dan bijih logam dalam batuan.</p>
      <p>Bab ini melihat bagaimana sumber dan bahaya membentuk tempat manusia tinggal, cara menimbang sumber tenaga yang berbeza, cara memodelkan sama ada penggunaan sesuatu sumber boleh bertahan, dan bagaimana manusia telah mengurangkan kesannya ke atas sistem Bumi.</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'town', look: {}, scene: 'land',
    fig: "Tempat manusia bermastautin berhampiran",
  },
  {
    kicker: '8.1', title: "Sumber membentuk tempat kita tinggal", sub: "air, tanah, tenaga dan mineral",
    body: `
      <p class="lede"><b>Sumber semula jadi</b> ialah bahan yang diambil manusia daripada Bumi. Sebahagiannya <b>boleh diperbaharui</b> pada skala masa manusia (air tawar, tanah, kayu, ikan, cahaya matahari, angin); yang lain <b>tidak boleh diperbaharui</b>, dibuat sepanjang berjuta tahun (arang batu, minyak, gas asli, bijih logam).</p>
      <p><b>Air dan tanah dahulu.</b> Bandar paling awal tumbuh di sepanjang sungai: Nil, Tigris dan Efrat, Indus, Sungai Kuning. Sungai memberikan air tawar dan pengangkutan, dan banjirnya memendapkan tanah subur (lapisan gelap dalam rajah). Tanah gunung berapi juga subur, itulah sebabnya ladang berhimpit di lereng gunung berapi aktif.</p>
      <p><b>Sumber tidak sekata</b> kerana geologi yang menghasilkannya tidak sekata. Arang batu terbentuk daripada tumbuhan paya yang tertimbus di tempat dan zaman tertentu; minyak dan gas daripada plankton lautan yang tertimbus dalam lembangan sedimen. Banyak bijih logam, seperti kuprum dan emas, dipekatkan oleh bendalir panas di sekeliling magma pada sempadan plat, jadi pekan perlombongan berkelompok di jalur pergunungan. Air bawah tanah berkumpul dalam lapisan batuan berliang yang dipanggil <b>akuifer</b>.</p>
      <p><b>Menggunakannya mengubah daratan.</b> Mengepam akuifer lebih laju daripada hujan mengisinya semula merendahkan aras air bawah tanah dan boleh menyebabkan tanah mendap. Perlombongan meninggalkan lubang dan batuan buangan; membina empangan di sungai memerangkap mendapan yang dahulu memperbaharui dataran banjirnya.</p>
      <p><b>Hidup dengan bahaya.</b> Tempat yang sama yang menarik manusia boleh berbahaya: dataran banjir yang subur dilanda banjir, pantai menghadapi ribut dan laut yang meningkat, lereng gunung berapi meletus. Tempat manusia bermastautin ialah pertukaran antara sumber dan risiko (halaman 8.2).</p>`,
    cam: { target: [ST.land - 0.6, 0.4, 0], az: 0, el: 10, dist: 40 }, lit: 'ore', look: {}, scene: 'land',
    fig: "Tempat manusia bermastautin berhampiran",
  },
  {
    kicker: '8.2', title: "Bahaya semula jadi", sub: "gempa bumi, letusan, banjir dan ribut",
    body: `
      <p class="lede"><b>Bahaya semula jadi</b> menjadi bencana apabila ia melanda tempat manusia tinggal. Bahaya tidak dapat dihentikan, tetapi risikonya boleh dikurangkan melalui tempat dan cara manusia membina.</p>
      <p><b>Mengukur gempa bumi.</b> <b>Magnitud</b> gempa bumi ialah skala logaritma. Setiap langkah bulat bermakna kira-kira ${M.AMP_STEP}× gerakan tanah pada seismogram, dan kira-kira ${k(M.ENERGY_STEP)}× tenaga yang dilepaskan (kubus, setiap satu kira-kira ${k(M.ENERGY_STEP)} kali ganda isi padu yang sebelumnya):</p>
      <div class="eq">${tex(String.raw`10^{1.5} \approx ${F(M.ENERGY_STEP)}, \qquad \text{M}8 \text{ vs M}6: \; 10^{1.5 \times 2} = ${k(M.energyRatio(6, 8))}`)}</div>
      <p>Seismogram dalam rajah menunjukkannya: magnitud 6 hampir tidak bergoyang pada skala yang membuat magnitud 8 berayun keluar carta. Di seluruh dunia terdapat kira-kira ${M.PER_YEAR.m7} gempa bumi magnitud 7 atau lebih setahun, dan kira-kira ${M.PER_YEAR.m8} magnitud 8 atau lebih. Yang terbesar pernah direkodkan ialah ${M.QUAKES[0].name} (magnitud ${M.QUAKES[0].m}); gempa bumi ${M.QUAKES[1].name} (magnitud ${M.QUAKES[1].m}) mencetuskan tsunami yang membunuh kira-kira 18,000 orang.</p>
      <p><b>Tempat bahaya melanda</b> mengikut sistem planet. Kebanyakan gempa bumi dan gunung berapi berada di sempadan plat (bab 5). Taufan terbentuk di atas lautan tropika yang hangat. Banjir mengikuti hujan lebat dan salji cair di lembah sungai.</p>
      <p><b>Mengurangkan risiko.</b> Kod bangunan dan pengasing tapak memastikan bangunan kekal berdiri semasa gempa. Peta bahaya memastikan rumah jauh dari dataran banjir dan garis sesar. Sistem amaran (seismometer, pelampung tsunami, penjejakan ribut satelit) memberi masa untuk berpindah.</p>`,
    cam: { target: [ST.hazards - 1.4, -0.2, 0], az: 0, el: 6, dist: 40 }, lit: 'm8', look: {}, scene: 'hazards',
    fig: "Gempa bumi magnitud 6, 7 dan 8",
  },
  {
    kicker: '8.3', title: "Menimbang pilihan tenaga", sub: "kos, faedah dan risiko",
    body: `
      <p class="lede">Setiap cara menjana elektrik mempunyai kos, faedah dan risiko. Membandingkannya secara adil bermakna mengira seluruh hayat setiap sumber: melombong atau menanam bahan api, membina loji, menjalankannya, dan membersihkan selepasnya.</p>
      <p><b>Gas rumah hijau sepanjang kitaran hayat</b> (IPCC AR5, median gram setara CO₂ per kWh elektrik; rajah):</p>
      <table class="data">
        <tr><th>sumber</th><th>g CO₂e per kWh</th></tr>
        ${M.LIFE.map(l => `<tr><td>${l.name}</td><td>${l.g}</td></tr>`).join('')}
      </table>
      <p>Bagi rumah yang menggunakan ${k(M.HOME_KWH)} kWh setahun (hipotesis), elektrik arang batu akan melepaskan kira-kira ${F(M.homeTonnes(L.coal.g))} tan setara CO₂ ke udara, angin kira-kira ${F(M.homeTonnes(L.wind.g), 2)} tan:</p>
      <div class="eq">${tex(String.raw`${k(M.HOME_KWH)}\ \text{kWh} \times ${L.coal.g}\ \tfrac{\text{g}}{\text{kWh}} = ${k(M.HOME_KWH * L.coal.g)}\ \text{g} \approx ${F(M.homeTonnes(L.coal.g))}\ \text{t}`)}</div>
      <p><b>Perkara lain untuk ditimbang.</b> Pembakaran arang batu juga melepaskan sulfur, jelaga dan merkuri yang membahayakan kesihatan. Gas asli terbakar lebih bersih tetapi membocorkan metana. Matahari dan angin bersih tetapi berubah mengikut cuaca, jadi memerlukan simpanan atau sandaran. Hidrokuasa membanjiri lembah dan menghalang ikan. Kuasa nuklear berjalan dengan stabil dengan sedikit karbon tetapi meninggalkan sisa radioaktif yang mesti disimpan selama beribu tahun. Perlombongan logam dan bahan api mengganggu tanah bagi setiap sumber.</p>
      <p><b>Penyelesaian reka bentuk yang baik</b> menyatakan kriterianya (kos, kebolehpercayaan, keselamatan, kesan alam sekitar) dan kekangannya, dan membandingkan pilihan dengan kesemuanya, bukan satu sahaja.</p>`,
    cam: { target: [ST.energy, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'coal', look: {}, scene: 'energy',
    fig: "Pelepasan kitaran hayat elektrik",
  },
  {
    kicker: '8.4', title: "Memodelkan kelestarian", sub: "bolehkah penggunaan sumber ini bertahan?",
    body: `
      <p class="lede">Penggunaan sesuatu sumber adalah <b>lestari</b> jika ia boleh berterusan tanpa had tanpa menghabiskan sumber itu. Model komputer boleh menguji perkara itu sebelum sumber habis.</p>
      <p><b>Rajah ialah simulasi</b> perikanan, dengan nombor rekaan. Laut boleh memuatkan paling banyak ${M.FISH.K} ribu tan ikan. Setiap tahun stok bertambah sebanyak</p>
      <div class="eq">${tex(String.raw`\text{growth} = ${M.FISH.r}\,N\left(1 - \frac{N}{${M.FISH.K}}\right)`)}</div>
      <p>yang kecil apabila ikan untuk membiak sedikit, dan kecil semula apabila laut hampir penuh. Ia paling besar apabila separuh penuh, di mana ikan menggantikan</p>
      <div class="eq">${tex(String.raw`${M.FISH.r} \times 50 \times \left(1 - \tfrac{50}{${M.FISH.K}}\right) = ${M.MSY}\ \text{thousand tonnes a year}`)}</div>
      <p>Itulah paling banyak yang boleh ditangkap tahun demi tahun. Model menolak tangkapan setiap tahun dan melangkah ke hadapan setahun demi setahun:</p>
      <ul>
        <li><b>Tangkapan ${M.FISH.low} setahun</b> (biru): stok jatuh sehingga pertumbuhannya sepadan dengan tangkapan, kemudian mendatar hampir ${k(M.settle(M.FISH.low))} ribu tan. Lestari.</li>
        <li><b>Tangkapan ${M.FISH.high} setahun</b> (merah): tangkapan sentiasa lebih banyak daripada yang boleh diganti ikan, jadi stok mengecut semakin laju dan habis pada tahun ${M.collapseYear}.</li>
      </ul>
      <p>Ini berlaku dalam realiti: perikanan kod Grand Banks di luar Newfoundland runtuh dan ditutup pada 1992. Penaakulan yang sama terpakai pada air bawah tanah, tanah dan hutan. Pertumbuhan penduduk meningkatkan permintaan: terdapat ${M.POP[0][1]} bilion orang sekitar ${M.POP[0][0]}, ${M.POP[1][1]} bilion pada ${M.POP[1][0]}, dan ${M.POP[2][1]} bilion pada ${M.POP[2][0]} (PBB).</p>`,
    cam: { target: [ST.sustain, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'hard', look: {}, scene: 'sustain',
    fig: "Perikanan, disimulasikan",
  },
  {
    kicker: '8.5', title: "Mengurangkan kesan kita", sub: "bagaimana lapisan ozon pulih",
    body: `
      <p class="lede">Aktiviti manusia mengubah sistem Bumi, dan manusia boleh menukar haluan. Lapisan ozon ialah kejayaan yang paling jelas.</p>
      <p><b>Masalahnya.</b> Ozon tinggi dalam stratosfera menyerap kebanyakan cahaya ultraungu Matahari yang berbahaya. Bahan kimia yang dipanggil <b>CFC</b>, digunakan dalam peti sejuk dan tin semburan, hanyut ke sana, tempat cahaya matahari memecahkannya dan membebaskan klorin. Setiap atom klorin boleh memusnahkan beribu molekul ozon. Pada 1985 saintis melaporkan “lubang” ozon bermusim yang dalam di atas Antartika.</p>
      <p><b>Penyelesaiannya.</b> Pada ${M.MONTREAL} <b>Protokol Montreal</b> mula menghapuskan CFC secara berperingkat, dan setiap negara di dunia telah menandatanganinya sejak itu. Klorin dalam stratosfera memuncak pada penghujung 1990-an dan perlahan-lahan menurun, kerana CFC bertahan beberapa dekad dalam udara (rajah; skema). Lapisan ozon dijangka kembali ke keadaan 1980 sekitar ${M.RECOVER.rest} untuk kebanyakan dunia, ${M.RECOVER.arctic} di atas Artik dan ${M.RECOVER.antarctic} di atas Antartika (WMO/UNEP, 2022).</p>
      <p><b>Kejayaan lain.</b> Penyental di loji kuasa dan had pelepasan sulfur mengurangkan hujan asid di Amerika Utara dan Eropah. Mengeluarkan plumbum daripada petrol merendahkan plumbum dalam darah kanak-kanak. Penghutanan semula, enjin yang lebih bersih dan kitar semula juga mengurangkan kesan.</p>
      <p><b>Sistem saling berkait</b>. Perubahan dalam satu sistem merebak ke yang lain: CFC (dibuat manusia) menipiskan ozon dalam atmosfera, membiarkan lebih banyak ultraungu sampai kepada benda hidup dalam biosfera. Karbon dioksida daripada pembakaran bahan api fosil memanaskan atmosfera, mengasidkan hidrosfera dan mengalihkan tempat tumbuhan dan haiwan boleh hidup. Model dan pengukuran kaitan ini menunjukkan penyelesaian mana yang akan berkesan.</p>`,
    cam: { target: [ST.ozone - 0.6, 0, 0], az: 0, el: 4, dist: 40 }, lit: 'hole', look: {}, scene: 'ozone',
    fig: "Lubang ozon membuka dan menutup",
  },
];

export const PLATES = {
  // 8.1
  ground: { text: "Landskap yang dibelah: gunung, lembah sungai dan pantai.", facts: () => [] },
  soil: { text: "Tanah dataran banjir, diperbaharui oleh setiap banjir: tanah subur untuk ladang.", facts: () => [] },
  aquifer: { text: "Akuifer: batuan berliang yang liangnya memuatkan air bawah tanah.", facts: () => [] },
  seam: { text: "Arang batu: sisa tumbuhan paya, tertimbus dan ditekan sepanjang berjuta tahun. Tidak boleh diperbaharui.", facts: () => [] },
  ore: { text: "Bijih logam, dipekatkan oleh bendalir panas di sekeliling magma lama. Tidak boleh diperbaharui.", facts: () => [] },
  ocean: { text: "Pantai: perikanan, pelabuhan dan perdagangan, serta ribut dan laut yang meningkat.", facts: () => [] },
  town: { text: "Pekan tempat sumber bertemu: air tawar, tanah subur, laluan ke laut.", facts: () => [] },
  river: { text: "Sungai: air, pengangkutan, kuasa dan banjir yang menyuburkan, serta bahaya banjir.", facts: () => [] },
  well: { text: "Perigi menarik air bawah tanah. Mengepam lebih laju daripada hujan mengisi semula akuifer merendahkan aras air bawah tanah.", facts: () => [] },
  // 8.2
  seismo: { text: "Seismometer yang sama merekod gempa magnitud 6, 7 dan 8: setiap langkah berayun 10 kali lebih lebar.", facts: s => [['magnitude', `${M.magAt(s.c)}`]] },
  ...Object.fromEntries([6, 7, 8].map(m => [`m${m}`, { text: `Tenaga yang dilepaskan oleh gempa bumi magnitud ${m}, dilukis sebagai isi padu.`, facts: () => [["berbanding magnitud 6", `${k(M.energyRatio(6, m))}×`]] }])),
  // 8.3
  ...Object.fromEntries(M.LIFE.map(l => [l.key, { text: `${l.name}: pelepasan gas rumah hijau kitaran hayat, daripada membina loji dan mendapatkan bahan api hingga menjalankan dan membongkarnya.`, facts: () => [["g CO₂e per kWh", `${l.g}`], ["rumah hipotesis", `${F(M.homeTonnes(l.g), 2)} t/yr`]] }])),
  axis3: { text: "Median pelepasan kitaran hayat (IPCC AR5 WG3, Lampiran III).", facts: () => [] },
  // 8.4
  capacity: { text: "Ikan paling banyak yang boleh disokong oleh laut (nombor rekaan).", facts: () => [['capacity', `${M.FISH.K} ribu t`]] },
  gentle: { text: "Menangkap kurang daripada yang boleh diganti stok: ia mendatar.", facts: s => [['catch', `${M.FISH.low} setahun`], ['stock', `${k(M.at(M.LOW, M.fishY(s.c)))}`]] },
  hard: { text: "Menangkap lebih daripada yang pernah boleh diganti stok: ia runtuh.", facts: s => [['catch', `${M.FISH.high} setahun`], ['stock', `${k(M.at(M.HIGH, M.fishY(s.c)))}`], ["habis pada tahun", `${M.collapseYear}`]] },
  // 8.5
  chlorine: { text: "Klorin daripada CFC dalam stratosfera (bentuk skema): ia meningkat hingga penghujung 1990-an dan perlahan-lahan menurun.", facts: () => [['peak', "penghujung 1990-an"]] },
  protocol: { text: "Protokol Montreal, ditandatangani pada 1987, menghapuskan CFC di seluruh dunia secara berperingkat.", facts: () => [['signed', `${M.MONTREAL}`]] },
  ozone: { text: "Ozon dalam stratosfera di atas Antartika, yang menyerap cahaya ultraungu berbahaya.", facts: () => [] },
  hole: { text: "Lubang ozon yang terbuka setiap musim bunga Antartika (saiz skema).", facts: () => [["kembali ke paras 1980", `about ${M.RECOVER.antarctic}`]] },
};
