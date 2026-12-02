// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pc = (x, n = 0) => `${(100 * x).toFixed(n)}%`;
const S = Object.fromEntries(M.STORES.map(s => [s.key, s]));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Air, batuan dan maklum balas", sub: "bagaimana air membentuk planet, dan bagaimana sistem Bumi bertindak balas",
    body: `
      <p class="lede">Permukaan Bumi dibentuk oleh empat sistem yang berinteraksi: batuan <b>geosfera</b>, air <b>hidrosfera</b>, udara <b>atmosfera</b>, dan hidupan <b>biosfera</b>. Air mengikat semuanya.</p>
      <p>Rajah menunjukkan satu cara kecil. Air meresap ke dalam rekahan batuan. Apabila membeku ia mengembang dan mencungkil rekahan lebih lebar; ia mencair, meresap lebih dalam, dan membeku semula. Sepanjang banyak musim sejuk, <b>pencungkilan beku</b> ini memecahkan batu besar dan membentuk cerun batuan pecah di bawah tebing.</p>
      <p>Bab ini bermula dengan sifat yang menjadikan air begitu luar biasa, mengikutinya apabila ia memecahkan batuan, membawa mendapan dan berkitar antara lautan, udara, ais dan tanah, dan berakhir dengan <b>maklum balas</b>: bagaimana perubahan dalam satu sistem boleh mencetuskan perubahan dalam yang lain yang menguatkan atau melemahkan perubahan pertama.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'icewedge', look: {}, scene: 'frost',
    fig: "Pencungkilan beku",
  },
  {
    kicker: '6.1', title: "Sifat luar biasa air", sub: "mengapa ais terapung dan lautan menstabilkan iklim",
    body: `
      <p class="lede">Molekul air bengkok, dengan hujung oksigen yang sedikit negatif dan hujung hidrogen yang sedikit positif, jadi molekul air melekat antara satu sama lain melalui <b>ikatan hidrogen</b>. Hampir semua kelakuan luar biasa air datang daripada itu.</p>
      <p><b>Ais terapung.</b> Kebanyakan bahan paling tumpat sebagai pepejal. Air paling tumpat sebagai cecair pada 4 °C (lengkung). Apabila ia membeku, ikatan hidrogen mengunci molekul ke dalam kekisi terbuka, dan jisim yang sama memenuhi ruang kira-kira ${pc(M.EXPAND)} lebih banyak. Ais (${M.ICE} g/cm³) terapung dengan kira-kira ${pc(M.SUNK_FRESH)} daripadanya di bawah permukaan dalam air tawar (kira-kira ${pc(M.SUNK_SEA)} dalam air laut). Tasik membeku dari atas ke bawah, dan ais menebat air di bawahnya, jadi hidupan bertahan sepanjang musim sejuk.</p>
      <p><b>Air menyimpan haba.</b> Muatan haba tentu ialah ${M.CP.water} J/(g·°C), kira-kira ${F(M.CP_RATIO)} kali ganda granit (${M.CP.granite}). Cahaya matahari yang sama memanaskan batuan lima kali lebih banyak daripada air, jadi lautan memanas dan menyejuk dengan perlahan dan iklim pantai lebih sederhana daripada iklim pedalaman. Ais yang cair memerlukan ${M.LATENT.melt} J/g dan air yang sejat ${k(M.LATENT.boil)} J/g; haba itu dilepaskan semula apabila wap terkondensasi dalam awan, menggerakkan ribut dan memindahkan haba dari kawasan tropika ke arah kutub.</p>
      <p><b>Air melarutkan.</b> Hujungnya yang bercas menarik ion keluar daripada mineral, itulah sebabnya sungai membawa garam terlarut ke laut, dan mengapa air begitu berkesan meluluhawakan batuan (halaman 6.2).</p>
      <p><b>Air mengalir dan mempunyai tegangan permukaan.</b> Ia meresap ke dalam tanah dan rekahan melalui tindakan kapilari, membawa mendapan, dan apabila beku dalam glasier ia mengikis lembah menjadi bentuk U.</p>`,
    cam: { target: [ST.water, -0.8, 0], az: 0, el: 4, dist: 39 }, lit: 'peak', look: {}, scene: 'water',
    fig: "Ketumpatan air dan ais terapung",
  },
  {
    kicker: '6.2', title: "Air memecahkan batuan", sub: "luluhawa, fizikal dan kimia",
    body: `
      <p class="lede"><b>Luluhawa</b> memecahkan batuan di tempatnya. Air mendorong kebanyakannya.</p>
      <p><b>Luluhawa fizikal</b> memecahkan batuan menjadi serpihan lebih kecil tanpa mengubah apa yang membentuknya. Dalam <b>pencungkilan beku</b> (rajah), air membeku dalam rekahan dan mengembang kira-kira ${pc(M.EXPAND)}; ais menolak dinding menjauh, dan setiap kitaran beku–cair membuka rekahan sedikit lagi. Ia paling pantas di tempat suhu kerap melintasi 0 °C, di gunung dan dalam iklim sederhana sejuk. Air juga mengikis batuan dengan membawa butiran yang mengisar padanya (lelasan), dan akar tumbuhan juga mencungkil rekahan.</p>
      <p><b>Luluhawa kimia</b> mengubah mineral itu sendiri. Air hujan menyerap karbon dioksida dan menjadi asid lemah, asid karbonik, yang melarutkan batu kapur:</p>
      <div class="eq">${tex(String.raw`\text{CaCO}_3 + \text{H}_2\text{O} + \text{CO}_2 \rightarrow \text{Ca}^{2+} + 2\,\text{HCO}_3^{-}`)}</div>
      <p>Sepanjang beribu tahun ini mengosongkan gua dan lubang benam. Air juga menukar feldspar, mineral paling biasa dalam granit, menjadi tanah liat, dan oksigen terlarut dalam air mengaratkan mineral berbesi menjadi merah (pengoksidaan).</p>
      <p>Keduanya bekerja bersama. Luluhawa fizikal memecahkan batuan menjadi serpihan lebih kecil dengan luas permukaan lebih besar, tempat air boleh menyerangnya secara kimia. Luluhawa kimia paling pantas di tempat yang panas dan basah, itulah sebabnya tanah tropika begitu dalam.</p>`,
    cam: { target: [ST.frost, 0.3, 0], az: 12, el: 12, dist: 33 }, lit: 'wedge', look: {}, scene: 'frost',
    fig: "Pencungkilan beku",
  },
  {
    kicker: '6.3', title: "Air menggerakkan dan mengasing mendapan", sub: "hakisan, pemendapan dan kitaran batuan",
    body: `
      <p class="lede"><b>Hakisan</b> membawa bahan terluluhawa pergi, oleh air, angin, ais dan graviti. Air mengalir melakukan kebanyakannya, dan berapa banyak yang boleh dibawanya bergantung pada kelajuan alirannya.</p>
      <table class="data">
        <tr><th>mendapan</th><th>saiz butiran (mm)</th><th>rasanya</th></tr>
        ${M.GRAINS.map(([n, d, f]) => `<tr><td>${n}</td><td>${d}</td><td>${f}</td></tr>`).join('')}
      </table>
      <p><b>Rajah.</b> Sungai yang laju dan curam membawa butiran setiap saiz. Apabila ia memasuki tasik ia memperlahan, dan menurunkan muatannya mengikut urutan: kerikil dahulu, dekat muara; kemudian pasir; kelodak lebih jauh; dan tanah liat paling halus hanya di tempat air hampir tenang. <b>Pengasingan</b> ini membina delta dan melapiskan mendapan mengikut saiz. Banjir, yang mengalir lebih laju, boleh menggerakkan batu besar yang diam sepanjang tahun.</p>
      <p><b>Kitaran batuan.</b> Tertimbus di bawah lebih banyak lapisan, mendapan ditekan dan disimen menjadi <b>batuan sedimen</b>: konglomerat daripada kerikil, batu pasir daripada pasir, syal daripada lumpur. Haba dan tekanan jauh di bawah tanah boleh menukar mana-mana batuan menjadi <b>batuan metamorf</b> (syal menjadi batu sabak, batu kapur menjadi marmar), dan batuan yang cair dan menyejuk semula menjadi <b>batuan igneus</b>, seperti granit atau basalt. Pengangkatan membawa semuanya kembali ke permukaan untuk diluluhawakan semula. Tektonik plat menggerakkan separuh dalam kitaran ini dan air separuh permukaan.</p>`,
    cam: { target: [ST.stream, 0.2, 0], az: 8, el: 14, dist: 42 }, lit: 'gravel', look: {}, scene: 'stream',
    fig: "Sungai mengasingkan muatannya",
  },
  {
    kicker: '6.4', title: "Kitaran air", sub: "di mana air Bumi berada, dan bagaimana ia bergerak",
    body: `
      <p class="lede">Bumi mempunyai kira-kira ${k(M.TOTAL / 1e6)} juta km³ air. Hampir semuanya berada dalam lautan; hanya kira-kira ${pc(M.FRESH, 1)} ialah air tawar, dan kebanyakannya beku atau di bawah tanah.</p>
      <table class="data">
        <tr><th>takungan</th><th>km³</th><th>bahagian</th></tr>
        ${M.STORES.map(s => `<tr><td>${s.name}</td><td>${s.km3.toLocaleString('en-US')}</td><td>${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%</td></tr>`).join('')}
      </table>
      <p><b>Rajah</b> melukis setiap takungan sebagai kubus yang isi padunya sepadan dengan airnya, jadi lautan mengecilkan segala yang lain. Cahaya matahari menyejatkan air, kebanyakannya daripada lautan; wap naik, menyejuk dan terkondensasi menjadi awan, jatuh sebagai hujan dan salji, dan kembali melalui sungai dan air bawah tanah.</p>
      <p><b>Seberapa pantas?</b> Setiap tahun kira-kira ${k(M.FLOWS.oceanEvap * 1000)} km³ tersejat dari lautan dan ${k(M.FLOWS.landEvap * 1000)} km³ dari daratan dan tumbuhan, sementara udara hanya memuatkan ${k(S.air.km3)} km³ pada bila-bila masa. Jadi satu molekul air kekal di udara kira-kira</p>
      <div class="eq">${tex(String.raw`\frac{${k(S.air.km3)}\ \text{km}^3}{${k((M.FLOWS.oceanEvap + M.FLOWS.landEvap) * 1000)}\ \text{km}^3/\text{yr}} \times 365\ \tfrac{\text{days}}{\text{yr}} \approx ${Math.round(M.AIR_DAYS)}\ \text{days}`)}</div>
      <p>Penaakulan yang sama memberikan purata tempoh molekul berada dalam lautan kira-kira ${k(Math.round(M.OCEAN_YEARS / 100) * 100)} tahun. Sungai membawa kira-kira ${k(M.FLOWS.runoff * 1000)} km³ setahun dari daratan kembali ke laut, mengimbangi hujan tambahan yang jatuh di daratan.</p>`,
    cam: { target: [ST.cycle - 0.6, 0.4, 0], az: 0, el: 8, dist: 42 }, lit: 'flows', look: {}, scene: 'cycle',
    fig: "Kitaran air, mengikut skala isi padu",
  },
  {
    kicker: '6.5', title: "Maklum balas dalam sistem Bumi", sub: "perubahan yang menguatkan atau melemahkan dirinya",
    body: `
      <p class="lede"><b>Maklum balas</b> ialah satu gelung: perubahan dalam satu bahagian sistem Bumi menyebabkan perubahan di tempat lain yang kembali dan menjejaskan perubahan pertama. <b>Maklum balas positif</b> menguatkannya; <b>maklum balas negatif</b> melemahkannya.</p>
      <p><b>Maklum balas ais–albedo</b> (positif), dalam rajah. <b>Albedo</b> ialah bahagian cahaya matahari yang dipantulkan oleh sesuatu permukaan: kira-kira ${pc(M.ALBEDO.snow)} untuk salji segar, ${pc(M.ALBEDO.ice)} untuk ais laut, hanya ${pc(M.ALBEDO.ocean)} untuk lautan terbuka. Di bawah ${M.SUN_EX} W/m² cahaya matahari (hipotesis),</p>
      <div class="eq">${tex(String.raw`\text{ice: } ${M.SUN_EX}(1 - ${M.ALBEDO.ice}) = ${M.ICE_ABS}\ \text{W/m}^2`)}</div>
      <div class="eq">${tex(String.raw`\text{ocean: } ${M.SUN_EX}(1 - ${M.ALBEDO.ocean}) = ${M.SEA_ABS}\ \text{W/m}^2`)}</div>
      <p>jadi air terbuka menyerap ${F(M.FEED_RATIO)} kali ganda. Jika Artik memanas dan sebahagian ais mencair, air yang lebih gelap menyerap lebih banyak cahaya matahari, yang memanaskannya lagi dan mencairkan lebih banyak ais. Ais laut Artik pada September telah mengecut kira-kira ${M.SEAICE_TREND}% setiap dekad sejak rekod satelit bermula pada 1979, dan Artik memanas beberapa kali lebih pantas daripada purata global.</p>
      <p><b>Maklum balas lain.</b> Udara yang lebih panas memuatkan lebih banyak wap air, yang sendiri ialah gas rumah hijau (positif). Lapisan beku kekal yang mencair melepaskan karbon dioksida dan metana (positif). Sepanjang ratusan ribu tahun, luluhawa kimia bertindak sebagai termostat (negatif): iklim yang lebih panas dan basah meluluhawakan batuan lebih pantas, menyerap karbon dioksida daripada udara dan menyejukkan planet.</p>
      <p><b>Sistem berinteraksi.</b> Maklum balas merentasi sistem: kehilangan tumbuhan kerana kemarau (biosfera) mendedahkan tanah kepada hakisan (geosfera), yang mengurangkan jumlah hujan yang meresap (hidrosfera). Membina empangan, menebang hutan atau menurap tanah juga mencetuskan rantaian seperti ini.</p>`,
    cam: { target: [ST.feedback - 0.4, 0.8, 0], az: 10, el: 14, dist: 39 }, lit: 'absorbed', look: {}, scene: 'feedback',
    fig: "Maklum balas ais–albedo",
  },
];

export const PLATES = {
  // 6.1
  density: { text: "Ketumpatan air cecair dari 0 hingga 20 °C (CRC Handbook). Ia meningkat ke puncak pada 4 °C, kemudian menurun.", facts: s => { const T = M.waterT(s.c); return [['temperature', `${F(T)} °C`], ['density', `${M.rhoAt(T).toFixed(5)} g/cm³`]]; } },
  peak: { text: "Air paling tumpat pada 4 °C. Pada musim sejuk, air 4 °C tenggelam ke dasar tasik manakala air yang lebih sejuk dan ais kekal di atas.", facts: () => [['density', `${M.RHO[2][1]} g/cm³`]] },
  glass: { text: "Air cecair berhampiran 0 °C.", facts: () => [['density', `${M.RHO[0][1]} g/cm³`]] },
  ice: { text: "Ais terapung kerana kekisi hablurnya yang terbuka menjadikannya kurang tumpat daripada air cecair.", facts: () => [['density', `${M.ICE} g/cm³`], ["di bawah permukaan", pc(M.SUNK_FRESH)]] },
  // 6.2
  rock: { text: "Batuan yang terbelah di sepanjang rekahan: setiap pembekuan membukanya lebih jauh.", facts: () => [] },
  wedge: { text: "Air cecair meresap ke dalam rekahan.", facts: s => [['stage', M.phaseOf(M.frostU(s.c))]] },
  icewedge: { text: "Ais: air yang sama memenuhi ruang kira-kira 9% lebih banyak, dan menolak dinding.", facts: () => [['expansion', pc(M.EXPAND, 1)]] },
  // 6.3
  channel: { text: "Sungai curam. Air yang laju boleh mengangkat dan menggolek butiran yang lebih besar.", facts: () => [] },
  lake: { text: "Apabila sungai memasuki air tenang ia memperlahan dan menurunkan apa yang dibawanya.", facts: () => [] },
  ...Object.fromEntries(M.GRAINS.map(([n, d]) => [n, { text: `${n[0].toUpperCase() + n.slice(1)}: ${d} mm. ${n === 'gravel' ? "Butiran paling berat jatuh dahulu, dekat muara." : n === 'clay' ? "Butiran paling halus mendap terakhir, jauh di dalam air tenang." : "Mendap di antara butiran yang lebih kasar dan lebih halus."}`, facts: () => [['size', `${d} mm`]] }])),
  // 6.4
  ...Object.fromEntries(M.STORES.map(s => [s.key, { text: `${s.name}.`, facts: () => [['volume', `${s.km3.toLocaleString('en-US')} km³`], ['share', `${(100 * M.share(s.km3)).toPrecision(s.km3 > 1e7 ? 3 : 2)}%`]] }])),
  flows: { text: "Air tersejat, terkondensasi, jatuh sebagai hujan dan salji, dan mengalir kembali ke laut.", facts: () => [["penyejatan lautan", `${k(M.FLOWS.oceanEvap * 1000)} km³/yr`], ['runoff', `${k(M.FLOWS.runoff * 1000)} km³/yr`], ["masa dalam udara", `kira-kira ${Math.round(M.AIR_DAYS)} hari`]] },
  // 6.5
  ocean5: { text: "Lautan terbuka gelap: ia menyerap kebanyakan cahaya matahari yang mengenainya.", facts: () => [['albedo', `${M.ALBEDO.ocean}`], ['absorbed', `${M.SEA_ABS} W/m²`]] },
  seaice: { text: "Ais laut cerah: ia memantulkan banyak cahaya matahari kembali ke angkasa.", facts: s => [['albedo', `${M.ALBEDO.ice}`], ['cover', pc(M.iceFrac(s.c))]] },
  sunin: { text: "Cahaya matahari yang masuk, dan bahagian yang dipantulkan oleh setiap permukaan (anak panah yang kembali).", facts: () => [['sunlight', `${M.SUN_EX} W/m²`]] },
  absorbed: { text: "Purata tenaga yang diserap. Apabila ais berundur ia meningkat, memanaskan air dan mencairkan lebih banyak ais: maklum balas positif.", facts: s => [['absorbed', `${k(M.meanAbs(M.iceFrac(s.c)))} W/m²`]] },
};
