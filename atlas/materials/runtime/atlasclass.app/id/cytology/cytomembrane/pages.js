// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const conc = x => x < 0.01 ? `${x * 1000} µM` : `${x} mM`;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Membran dan potensial", sub: "lapisan ganda, gradien ion, dan persamaan Nernst",
    body: `
      <p class="lede">Setiap sel dibungkus oleh selaput lemak setebal dua molekul. Selaput itu menahan isi sel di dalam, membiarkan zat yang tepat lewat, dan menahan tegangan di kedua sisinya yang menggerakkan banyak hal yang dikerjakan sel.</p>
      <p>Bab ini membangun membran selangkah demi selangkah: lipid dan cara geraknya, protein yang tertanam di dalamnya, pompa yang membuat gradien natrium dan kalium, dan elektrokimia yang mengubah gradien itu menjadi potensial istirahat pada setiap sel hewan.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Sepetak lapisan ganda",
  },
  {
    kicker: '2.1', title: "Lapisan ganda lipid", sub: "fluida dua dimensi",
    body: `
      <p class="lede">Fosfolipid bersifat <b>amfipatik</b>: kepala hidrofilik dan dua ekor asam lemak hidrofobik. Dalam air, fosfolipid menyusun diri tanpa bantuan menjadi lapisan ganda setebal sekitar ${M.BI.thick} nm, dengan ekor tersembunyi di tengah.</p>
      <p>Kedua daunnya berbeda. Pada membran plasma:</p>
      <table class="data">
        <tr><th>lipid</th><th>letak</th><th>catatan</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Ketidaksimetrian ini dijaga oleh enzim (flipase) yang memindahkan lipid tertentu melintasi membran. Ketika sel mati karena apoptosis, fosfatidilserin muncul di sisi luarnya, sinyal yang memberi tahu makrofag untuk memakannya. Glikolipid hanya ditemukan di daun luar.</p>
      <p>Dalam satu daun, lipid bergerak bebas: fosfolipid bertukar tempat dengan tetangganya sekitar 10<sup>7</sup> kali per detik. Koefisien difusi lateralnya sekitar <i>D</i> = ${M.BI.D} µm²/s, dan dalam dua dimensi jarak khas yang dijelajahi dalam waktu <i>t</i> adalah</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>sehingga dibutuhkan sekitar ${M.CELL_CROSS} s untuk menjelajah melintasi sel selebar 20 µm. Berpindah dari satu daun ke daun lain (flip-flop) jarang terjadi: tanpa flipase, kurang dari sekali sebulan untuk sebagian besar fosfolipid, karena kepala polar harus melintasi inti berminyak.</p>
      <p>Kefluidaan bergantung pada ekornya. Ekor yang lebih pendek dan ikatan rangkap <i>cis</i> (tekukan) menjaga lapisan ganda tetap cair; ekor jenuh yang panjang memadat dan mengeraskannya. Kolesterol, sekitar satu molekul per fosfolipid pada membran plasma hewan, mengisi celah dan membuat lapisan ganda lebih sukar berubah bentuk dan kurang permeabel.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Lipid yang berkelana dalam daunnya",
  },
  {
    kicker: '2.2', title: "Protein membran", sub: "cara protein duduk dalam lapisan ganda",
    body: `
      <p class="lede">Lipid membuat sawar; protein melakukan pekerjaannya: transpor, pensinyalan, penambatan. Menurut massa, membran plasma kira-kira setengahnya protein.</p>
      <p>Protein <b>integral</b> (transmembran) melintasi lapisan ganda. Bagian yang menembus membran harus menyembunyikan tulang punggung polarnya dari inti berminyak, dan itu dilakukan dengan salah satu dari dua cara. <b>Heliks α</b> membentuk ikatan hidrogen dengan tulang punggungnya sendiri; setiap residu menambah ${M.HELIX.rise} nm sepanjang sumbu, sehingga untuk melintasi inti hidrofobik setebal ${M.HELIX.core} nm dibutuhkan</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>residu yang kebanyakan hidrofobik. Protein dapat melintas sekali (lintas tunggal, seperti banyak reseptor) atau berkali-kali (lintas ganda: tujuh heliks pada reseptor berpasangan protein G). <b>Tong β</b> menggulung untai β menjadi silinder, seperti pada porin membran luar bakteri dan mitokondria.</p>
      <p><b>Plot hidropati</b> menemukan heliks hanya dari urutannya: rata-ratakan hidrofobisitas setiap residu pada jendela sekitar ${M.HYD.window} residu dan carilah bentangan di atas ambang (sekitar ${M.HYD.threshold} pada skala Kyte–Doolittle). Protein pada gambar, sebuah contoh rekaan, punya satu bentangan, jadi kemungkinan ia lintas tunggal.</p>
      <p>Protein <b>periferal</b> terikat pada permukaan atau pada protein lain dan terlepas dengan pencucian garam; protein <b>berjangkar lipid</b> menggantung pada asam lemak atau jangkar GPI. Protein integral membutuhkan deterjen, yang menggantikan tempat lipid di sekitar bentangan hidrofobik. Sisi luar membran plasma dilapisi gula pada protein dan lipid, yaitu glikokaliks.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "Empat cara duduk dalam membran",
  },
  {
    kicker: '2.3', title: "Gradien ion", sub: "pompa Na⁺/K⁺",
    body: `
      <p class="lede">Bagian dalam dan luar sel adalah larutan yang berbeda. Konsentrasi khas pada mamalia:</p>
      <table class="data">
        <tr><th>ion</th><th>di luar</th><th>di dalam</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>Gradien natrium dan kalium dibuat oleh <b>pompa Na⁺/K⁺</b> (Na⁺/K⁺-ATPase), sebuah <b>pompa tipe P</b>: ia memfosforilasi dirinya sendiri dengan ATP, dan fosfat itu mengganti sisi mana yang dihadapi tempat pengikatnya. Setiap siklus:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Tiga muatan keluar untuk setiap dua yang masuk, sehingga pompa itu sendiri menghasilkan arus kecil: ia bersifat <b>elektrogenik</b>, dengan ${M.NET_CHARGE} muatan positif keluar per siklus. Ia memakai ${M.PUMP.share} dari ATP sel hewan yang khas, dan lebih banyak lagi pada sel saraf. Ouabain dan digoksin menghalanginya.</p>
      <p>Gradien adalah energi yang tersimpan. Na⁺ yang menyerbu masuk kembali menggerakkan <b>pengangkut berpasangan</b>: simporter Na⁺–glukosa pada lapisan usus membawa glukosa melawan gradiennya sendiri, dan penukar Na⁺–Ca²⁺ mendorong Ca²⁺ keluar. Kalsium dijaga 10,000 kali lebih rendah di dalam oleh pompanya sendiri, sehingga aliran masuk Ca²⁺ yang kecil dapat berfungsi sebagai sinyal.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Pompa Na⁺/K⁺ bekerja",
  },
  {
    kicker: '2.4', title: "Potensial Nernst", sub: "ketika gradien dan tegangan seimbang",
    body: `
      <p class="lede">Misalkan membran hanya permeabel terhadap K⁺. K⁺ bocor keluar menuruni gradiennya, membawa muatan positif, dan bagian dalam menjadi negatif sampai tegangan menarik K⁺ kembali sekuat gradien mendorongnya keluar.</p>
      <p>Keseimbangan itu adalah <b>potensial ekuilibrium</b> ion tersebut, yang diberikan oleh persamaan Nernst (bagian dalam relatif terhadap bagian luar):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>Untuk konsentrasi pada 2.3:</p>
      <table class="data">
        <tr><th>ion</th><th><i>z</i></th><th>luar/dalam</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>Sangat sedikit ion yang dibutuhkan untuk membangun tegangan itu. Membran adalah kapasitor sekitar ${M.CAP * 1e6} µF/cm²; untuk sel selebar 20 µm pada −70 mV, muatan yang terpisah sekitar ${f(M.IONS_MOVED / 1e6)} juta ion, dibandingkan sekitar ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ di dalam: sekitar ${f(M.IONS_MOVED / M.K_HELD * 1e5)} dari setiap 100,000. Konsentrasinya tidak berubah secara terukur.</p>
      <p>Pada gambar, konsentrasi K⁺ di luar turun dari sama dengan di dalam hingga seperseratusnya: setiap langkah sepuluh kali lipat menggeser <i>E</i><sub>K</sub> sebesar ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K terhadap rasio K⁺",
  },
  {
    kicker: '2.5', title: "Potensial istirahat", sub: "persamaan Goldman",
    body: `
      <p class="lede">Membran yang nyata membocorkan lebih dari satu ion, sehingga tegangannya mantap di antara potensial ekuilibrium ion-ion itu, paling dekat dengan potensial ion yang paling mudah ditembusnya.</p>
      <p><b>Persamaan Goldman–Hodgkin–Katz</b> memberi bobot pada setiap ion menurut permeabilitasnya <i>P</i> (anion dengan bagian dalam dan luar ditukar):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>Saat istirahat, kanal bocor K⁺ mendominasi: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. Dengan konsentrasi pada 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>dekat dengan <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV) tetapi ditarik naik oleh kebocoran Na⁺. Gambar menyapu <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> dari seperseratus hingga seratus: tegangan naik dari dekat <i>E</i><sub>K</sub> ke dekat <i>E</i><sub>Na</sub>. Itulah potensial aksi: kanal Na⁺ bergerbang tegangan terbuka, <i>P</i><sub>Na</sub> melonjak hingga sekitar 20 kali <i>P</i><sub>K</sub>, dan membran berayun ke sekitar ${f(M.VPEAK, 0)} mV sebelum kanal K⁺ mengembalikannya.</p>
      <p>Pompa tidak membuat potensial istirahat secara langsung (bagian elektrogeniknya hanya beberapa milivolt). Pompa menjaga gradien yang diubah oleh kanal bocor menjadi tegangan.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "Tegangan terhadap permeabilitas",
  },
  {
    kicker: '2.6', title: "Kanal ion", sub: "pori bergerbang, satu per satu",
    body: `
      <p class="lede">Kanal adalah pori berisi air yang membiarkan satu jenis ion lewat dengan cepat ketika terbuka. Kanal membuka dan menutup secara acak, tetapi peluangnya ditentukan oleh <b>gerbangnya</b>.</p>
      <table class="data">
        <tr><th>digerbangi oleh</th><th>contoh</th></tr>
        <tr><td>tegangan</td><td>kanal Na⁺ dan K⁺ pada potensial aksi</td></tr>
        <tr><td>ligan</td><td>reseptor asetilkolin pada otot</td></tr>
        <tr><td>regangan</td><td>kanal pada sel rambut telinga, dan pada perabaan (Piezo)</td></tr>
      </table>
      <p><b>Saringan selektivitas</b> kanal K⁺ adalah cincin atom oksigen karbonil tulang punggung yang jaraknya diatur untuk menggantikan air yang dilepas K⁺ saat masuk. Na⁺, yang lebih kecil, tidak pas dengan atom-atom itu dan tetap di luar, sehingga kanal melewatkan K⁺ sekitar 10,000 kali lebih baik daripada Na⁺ (Roderick MacKinnon, Hadiah Nobel Kimia 2003).</p>
      <p><b>Patch clamp</b> (Erwin Neher dan Bert Sakmann, Hadiah Nobel 1991) merekatkan pipet kaca pada sepetak membran yang memuat satu kanal dan merekam arusnya: loncatan antara nol dan ukuran tetap. Ukurannya mengikuti hukum Ohm dengan gaya penggerak <i>V</i> − <i>E</i>. Kanal K⁺ dengan konduktansi ${M.CH.g * 1e12} pS yang ditahan pada ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>yaitu sekitar ${f(M.PER_S / 1e6)} juta ion K⁺ per detik (<i>i</i>/<i>e</i>). Pada rekaman hipotetis di gambar, kanal terbuka ${f(M.P_OPEN * 100, 0)}% dari waktu; arus sebuah sel adalah ribuan kanal semacam itu yang dijumlahkan.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "Satu kanal, satu arus",
  },
];

export const PLATES = {
  bilayer: { text: "Kepala menghadap air di kedua sisi; ekor bertemu di tengah. Lipid bergoyang dan bertukar tempat dalam setiap daun.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "jarang tanpa flipase"]] },
  wanderer: { text: "Fosfolipid merah yang berdifusi di daun luar, dan yang biru di daun dalam. Keduanya tidak berpindah daun.", facts: () => [['D', `${M.BI.D} µm²/s`], ["dalam 1 s", `≈ ${M.RMS_1S} µm`], ["melintasi 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "Satu heliks α yang kebanyakan residunya hidrofobik melintasi lapisan ganda sekali.", facts: () => [["residu untuk melintasi", `≈ ${M.RESIDUES}`], ["kenaikan per residu", `${M.HELIX.rise} nm`]] },
  multi: { text: "Tujuh heliks dalam satu berkas, seperti reseptor berpasangan protein G; gelung menghubungkannya pada sisi yang berselang-seling.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "Untai β membentuk ikatan hidrogen berdampingan dan menggulung menjadi tong; residu yang menghadap keluar bersifat hidrofobik.", facts: () => [["ditemukan pada", "porin membran luar"]] },
  periph: { text: "Dipegang pada sisi sitosol oleh protein lain atau kepala lipid; pencucian garam melepaskannya.", facts: () => [["melintasi lapisan ganda", 'no']] },
  hydropathy: { text: "Hidropati dirata-ratakan pada jendela geser; bentangan di atas ambang kemungkinan adalah heliks yang menembus membran. Proteinnya hipotetis.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "Satu siklus: 3 Na⁺ terikat di dalam, ATP memfosforilasi pompa, pompa berbalik ke luar dan melepaskannya, 2 K⁺ terikat, fosfat pergi, dan pompa berbalik kembali.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["muatan bersih keluar per siklus", `+${M.NET_CHARGE}`]] },
  gradients: { text: "Hasilnya: Na⁺ (merah) terkumpul di luar, K⁺ (biru) di dalam.", facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} luar, ${M.IONS['Na⁺'].in} dalam (mM)`], ['K⁺', `${M.IONS['K⁺'].out} luar, ${M.IONS['K⁺'].in} dalam (mM)`]] },
  nernstLine: { text: "Tegangan yang tepat menyeimbangkan gradien K⁺: 61.5 mV untuk setiap rasio sepuluh kali lipat pada suhu tubuh.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "Membran yang hanya melewatkan K⁺, dengan K⁺ 140 mM di dalam dan lebih rendah di luar.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "Potensial saat K⁺ dan Na⁺ masing-masing berada dalam ekuilibrium.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "Tegangan Goldman ketika P_Na/P_K berubah: dekat E_K ketika K⁺ mendominasi, dekat E_Na ketika Na⁺ mendominasi.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["diam", `${f(M.VREST)} mV`]]; } },
  channel: { text: "Empat subunit mengelilingi pori pusat; gerbang di bawahnya membuka dan menutup secara acak.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "Arus melalui satu kanal seiring waktu: sekitar 1 pA saat terbuka, nol saat tertutup.", facts: () => [["arus saat terbuka", `${f(M.I1 * 1e12, 2)} pA`], ["ion per detik", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% dari waktu`]] },
};
