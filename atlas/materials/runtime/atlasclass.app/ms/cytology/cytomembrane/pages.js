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
    kicker: "Bab 2", title: "Membran dan potensi", sub: "dwilapisan, kecerunan ion dan persamaan Nernst",
    body: `
      <p class="lede">Setiap sel dibungkus dengan selaput lemak setebal dua molekul. Ia menyimpan bahagian dalam, membenarkan bahan yang betul melaluinya, dan mengekalkan voltan merentasinya yang menggerakkan banyak perkara yang dilakukan sel.</p>
      <p>Bab ini membina membran langkah demi langkah: lipid dan cara ia bergerak, protein yang tertanam di dalamnya, pam yang menghasilkan kecerunan natrium dan kalium, dan elektrokimia yang menukar kecerunan itu menjadi potensi rehat bagi setiap sel haiwan.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: -12, el: 22, dist: 30 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Sekeping dwilapisan",
  },
  {
    kicker: '2.1', title: "Dwilapisan lipid", sub: "bendalir dua dimensi",
    body: `
      <p class="lede">Fosfolipid bersifat <b>amfipatik</b>: kepala hidrofilik dan dua ekor asid lemak hidrofobik. Dalam air, ia menyusun diri tanpa sebarang bantuan menjadi dwilapisan setebal kira-kira ${M.BI.thick} nm, ekor tersembunyi di tengah.</p>
      <p>Kedua-dua lapisan itu berbeza. Dalam membran plasma:</p>
      <table class="data">
        <tr><th>lipid</th><th>di mana</th><th>catatan</th></tr>
        ${M.LIPIDS.map(([a, b, c]) => `<tr><td>${a}</td><td>${b}</td><td>${c}</td></tr>`).join('')}
      </table>
      <p>Ketaksimetrian itu dikekalkan oleh enzim (flipase) yang memindahkan lipid tertentu merentasinya. Apabila sel mati melalui apoptosis, fosfatidilserina muncul pada permukaan luarnya, isyarat yang memberitahu makrofaj untuk memakannya. Glikolipid hanya terdapat dalam lapisan luar.</p>
      <p>Dalam satu lapisan, lipid bergerak bebas: fosfolipid bertukar tempat dengan jirannya kira-kira 10<sup>7</sup> kali sesaat. Pekali resapan sisinya kira-kira <i>D</i> = ${M.BI.D} µm²/s, dan dalam dua dimensi jarak lazim yang dilalui secara mengembara dalam masa <i>t</i> ialah</p>
      <div class="eq">${tex(String.raw`r_{\text{rms}} = \sqrt{4Dt} = \sqrt{4 \times ${M.BI.D} \times 1}\ \mu\text{m} = ${M.RMS_1S}\ \mu\text{m in one second}`)}</div>
      <p>maka ia mengambil masa kira-kira ${M.CELL_CROSS} s untuk mengembara merentasi sel selebar 20 µm. Berpindah dari satu lapisan ke lapisan lain (flip-flop) jarang berlaku: tanpa flipase, kurang daripada sekali sebulan bagi kebanyakan fosfolipid, kerana kepala berkutub itu perlu melintasi teras berminyak.</p>
      <p>Kefluidan bergantung pada ekor. Ekor yang lebih pendek dan ikatan ganda dua <i>cis</i> (bengkok) memastikan dwilapisan kekal bendalir; ekor tepu yang panjang memadat dan mengeraskannya. Kolesterol, kira-kira satu molekul bagi setiap fosfolipid dalam membran plasma haiwan, mengisi ruang kosong dan menjadikan dwilapisan kurang boleh berubah bentuk dan kurang telap.</p>`,
    cam: { target: [ST.bilayer, 0, 0], az: 0, el: 25, dist: 27 }, lit: 'wanderer', look: {}, scene: 'bilayer',
    fig: "Lipid mengembara dalam lapisannya",
  },
  {
    kicker: '2.2', title: "Protein membran", sub: "bagaimana protein terletak dalam dwilapisan",
    body: `
      <p class="lede">Lipid membentuk sawar; protein melakukan kerja: pengangkutan, pengisyaratan, penambatan. Mengikut jisim, membran plasma kira-kira separuh protein.</p>
      <p>Protein <b>integral</b> (transmembran) merentasi dwilapisan. Bahagian yang merentasi membran mesti menyembunyikan tulang belakang berkutubnya daripada teras berminyak, yang dilakukan dengan satu daripada dua cara. <b>Heliks α</b> membentuk ikatan hidrogen dengan tulang belakangnya sendiri; setiap residu menambah ${M.HELIX.rise} nm sepanjang paksi, maka untuk merentangi teras hidrofobik ${M.HELIX.core} nm ia memerlukan</p>
      <div class="eq">${tex(String.raw`\frac{${M.HELIX.core}\ \text{nm}}{${M.HELIX.rise}\ \text{nm per residue}} = ${M.RESIDUES}\ \text{residues}`)}</div>
      <p>residu yang kebanyakannya hidrofobik. Protein boleh merentas sekali (satu lintasan, seperti banyak reseptor) atau berkali-kali (berbilang lintasan: tujuh heliks reseptor berganding protein-G). <b>Tong-β</b> menggulung untai β menjadi silinder, seperti dalam porin membran luar bakteria dan mitokondria.</p>
      <p><b>Plot hidropati</b> mencari heliks daripada jujukan sahaja: purata kehidrofobikan setiap residu pada tetingkap kira-kira ${M.HYD.window} residu dan cari bahagian yang melebihi ambang (kira-kira ${M.HYD.threshold} pada skala Kyte–Doolittle). Protein dalam rajah, contoh rekaan, mempunyai satu, maka ia mungkin satu lintasan.</p>
      <p>Protein <b>periferi</b> terikat pada permukaan atau pada protein lain dan tertanggal dengan basuhan garam; protein <b>berpaut lipid</b> bergantung daripada asid lemak atau pengait GPI. Protein integral memerlukan detergen, yang menggantikan tempat lipid di sekeliling bahagian hidrofobik. Permukaan luar membran plasma disaluti gula pada protein dan lipid, iaitu glikokaliks.</p>`,
    cam: { target: [ST.prot, 0.4, 0], az: -8, el: 10, dist: 30 }, lit: 'hydropathy', look: {}, scene: 'prot',
    fig: "Empat cara terletak dalam membran",
  },
  {
    kicker: '2.3', title: "Kecerunan ion", sub: "pam Na⁺/K⁺",
    body: `
      <p class="lede">Bahagian dalam dan luar sel ialah larutan yang berbeza. Kepekatan lazim mamalia:</p>
      <table class="data">
        <tr><th>ion</th><th>luar</th><th>dalam</th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${conc(v.out)}</td><td>${conc(v.in)}</td></tr>`).join('')}
      </table>
      <p>Kecerunan natrium dan kalium dihasilkan oleh <b>pam Na⁺/K⁺</b> (Na⁺/K⁺-ATPase), <b>pam jenis-P</b>: ia memfosforilkan dirinya dengan ATP, dan fosfat itu menukar sebelah mana tapak pengikatnya menghadap. Setiap kitaran:</p>
      <div class="eq">${tex(String.raw`3\,\text{Na}^+_{\text{in}} + 2\,\text{K}^+_{\text{out}} + \text{ATP} \longrightarrow 3\,\text{Na}^+_{\text{out}} + 2\,\text{K}^+_{\text{in}} + \text{ADP} + \text{P}_i`)}</div>
      <p>Tiga cas keluar bagi setiap dua yang masuk, maka pam itu menghasilkan arus kecil sendiri: ia <b>elektrogenik</b>, dengan ${M.NET_CHARGE} cas positif keluar setiap kitaran. Ia menggunakan ${M.PUMP.share} ATP sel haiwan lazim, dan lebih banyak dalam sel saraf. Ouabain dan digoksin menyekatnya.</p>
      <p>Kecerunan itu ialah tenaga yang tersimpan. Na⁺ yang mengalir masuk semula menggerakkan <b>pengangkut berganding</b>: simporter Na⁺–glukosa pada lapisan usus membawa glukosa melawan kecerunannya sendiri, dan penukar Na⁺–Ca²⁺ menolak Ca²⁺ keluar. Kalsium dikekalkan 10,000 kali lebih rendah di dalam oleh pamnya sendiri, supaya aliran masuk Ca²⁺ yang kecil boleh berfungsi sebagai isyarat.</p>`,
    cam: { target: [ST.pump, 0, 0], az: -10, el: 8, dist: 28 }, lit: 'pump', look: {}, scene: 'pump',
    fig: "Pam Na⁺/K⁺ sedang bekerja",
  },
  {
    kicker: '2.4', title: "Potensi Nernst", sub: "apabila kecerunan dan voltan seimbang",
    body: `
      <p class="lede">Andaikan membran telap kepada K⁺ sahaja. K⁺ bocor keluar mengikut kecerunannya, membawa cas positif, dan bahagian dalam menjadi negatif sehingga voltan menarik K⁺ kembali sekuat kecerunan menolaknya keluar.</p>
      <p>Keseimbangan itu ialah <b>potensi keseimbangan</b> ion tersebut, yang diberikan oleh persamaan Nernst (bahagian dalam relatif kepada luar):</p>
      <div class="eq">${tex(String.raw`E = \frac{RT}{zF}\ln\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}} = \frac{${f(M.SLOPE)}\ \text{mV}}{z}\log_{10}\frac{[\text{ion}]_{\text{out}}}{[\text{ion}]_{\text{in}}}\quad (37\ ^\circ\text{C})`)}</div>
      <p>Bagi kepekatan dalam 2.3:</p>
      <table class="data">
        <tr><th>ion</th><th><i>z</i></th><th>luar/dalam</th><th><i>E</i></th></tr>
        ${Object.entries(M.IONS).map(([k, v]) => `<tr><td>${k}</td><td>${v.z > 0 ? '+' : '−'}${Math.abs(v.z)}</td><td>${big(v.out / v.in) || f(v.out / v.in, 3)}</td><td>${f(M.E[k], 0)} mV</td></tr>`).join('')}
      </table>
      <p>Sangat sedikit ion diperlukan untuk menghasilkan voltan itu. Membran ialah kapasitor sekitar ${M.CAP * 1e6} µF/cm²; bagi sel selebar 20 µm pada −70 mV, cas yang diasingkan ialah kira-kira ${f(M.IONS_MOVED / 1e6)} juta ion, berbanding kira-kira ${f(M.K_HELD / 1e11)} × 10<sup>11</sup> K⁺ di dalam: kira-kira ${f(M.IONS_MOVED / M.K_HELD * 1e5)} dalam setiap 100,000. Kepekatan tidak berubah secara ketara.</p>
      <p>Dalam rajah, kepekatan K⁺ luar jatuh daripada sama banyak kepada satu perseratus kepekatan dalam: setiap langkah sepuluh kali ganda menggerakkan <i>E</i><sub>K</sub> sebanyak ${f(M.SLOPE)} mV.</p>`,
    cam: { target: [ST.nernst, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'nernstLine', look: {}, scene: 'nernst',
    fig: "E_K melawan nisbah K⁺",
  },
  {
    kicker: '2.5', title: "Potensi rehat", sub: "persamaan Goldman",
    body: `
      <p class="lede">Membran sebenar membocorkan lebih daripada satu ion, maka voltannya menetap antara potensi keseimbangan ion-ion itu, paling hampir dengan potensi ion yang paling telap.</p>
      <p><b>Persamaan Goldman–Hodgkin–Katz</b> memberi pemberat kepada setiap ion mengikut kebolehtelapannya <i>P</i> (anion dengan dalam dan luar bertukar):</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\ \text{mV}\,\log_{10}\frac{P_K[\text{K}^+]_o + P_{Na}[\text{Na}^+]_o + P_{Cl}[\text{Cl}^-]_i}{P_K[\text{K}^+]_i + P_{Na}[\text{Na}^+]_i + P_{Cl}[\text{Cl}^-]_o}`)}</div>
      <p>Pada keadaan rehat, saluran bocor K⁺ mendominasi: <i>P</i><sub>K</sub> : <i>P</i><sub>Na</sub> : <i>P</i><sub>Cl</sub> ≈ ${M.P.K} : ${M.P.Na} : ${M.P.Cl}. Dengan kepekatan dalam 2.3,</p>
      <div class="eq">${tex(String.raw`V_m = ${f(M.SLOPE)}\log_{10}\frac{${M.IONS['K⁺'].out} + ${M.P.Na}(${M.IONS['Na⁺'].out}) + ${M.P.Cl}(${M.IONS['Cl⁻'].in})}{${M.IONS['K⁺'].in} + ${M.P.Na}(${M.IONS['Na⁺'].in}) + ${M.P.Cl}(${M.IONS['Cl⁻'].out})} = ${f(M.VREST)}\ \text{mV}`)}</div>
      <p>hampir dengan <i>E</i><sub>K</sub> (${f(M.EK, 0)} mV) tetapi ditarik naik oleh kebocoran Na⁺. Rajah menyapu <i>P</i><sub>Na</sub>/<i>P</i><sub>K</sub> daripada satu perseratus kepada seratus: voltan naik dari dekat <i>E</i><sub>K</sub> ke dekat <i>E</i><sub>Na</sub>. Itulah potensi tindakan: saluran Na⁺ berpintu voltan terbuka, <i>P</i><sub>Na</sub> melonjak kepada kira-kira 20 kali <i>P</i><sub>K</sub>, dan membran berayun ke kira-kira ${f(M.VPEAK, 0)} mV sebelum saluran K⁺ membawanya kembali.</p>
      <p>Pam tidak menghasilkan potensi rehat secara langsung (bahagian elektrogeniknya hanya beberapa milivolt). Ia mengekalkan kecerunan yang ditukar oleh saluran bocor menjadi voltan.</p>`,
    cam: { target: [ST.ghk, 0, 0], az: 0, el: 3, dist: 28 }, lit: 'goldman', look: {}, scene: 'ghk',
    fig: "Voltan melawan kebolehtelapan",
  },
  {
    kicker: '2.6', title: "Saluran ion", sub: "liang berpintu, satu demi satu",
    body: `
      <p class="lede">Saluran ialah liang berisi air yang membenarkan satu jenis ion melaluinya, dengan pantas, apabila terbuka. Saluran terbuka dan tertutup secara rawak, tetapi kebarangkaliannya ditentukan oleh <b>pintu</b>nya.</p>
      <table class="data">
        <tr><th>dibuka oleh</th><th>contoh</th></tr>
        <tr><td>voltan</td><td>saluran Na⁺ dan K⁺ potensi tindakan</td></tr>
        <tr><td>ligan</td><td>reseptor asetilkolina otot</td></tr>
        <tr><td>regangan</td><td>saluran sel rambut telinga, dan sentuhan (Piezo)</td></tr>
      </table>
      <p><b>Penapis kepilihan</b> saluran K⁺ ialah cincin atom oksigen karbonil tulang belakang yang jaraknya sesuai untuk menggantikan air yang hilang apabila K⁺ masuk. Na⁺, yang lebih kecil, muat dengan buruk padanya dan tinggal di luar, maka saluran itu melalukan K⁺ kira-kira 10,000 kali lebih baik daripada Na⁺ (Roderick MacKinnon, Hadiah Nobel Kimia 2003).</p>
      <p><b>Pengapit tompok</b> (Erwin Neher dan Bert Sakmann, Hadiah Nobel 1991) mengedap pipet kaca pada tompok membran yang mengandungi satu saluran dan merakam arusnya: langkah antara sifar dan saiz tetap. Saiznya mengikut hukum Ohm dengan daya penggerak <i>V</i> − <i>E</i>. Saluran K⁺ berkekonduksian ${M.CH.g * 1e12} pS yang ditahan pada ${M.CH.V * 1000} mV:</p>
      <div class="eq">${tex(String.raw`i = \gamma (V - E_K) = ${M.CH.g * 1e12}\ \text{pS} \times (${M.CH.V * 1000} - (${f(M.EK, 0)}))\ \text{mV} \approx ${f(M.I1 * 1e12, 2)}\ \text{pA}`)}</div>
      <p>iaitu kira-kira ${f(M.PER_S / 1e6)} juta ion K⁺ sesaat (<i>i</i>/<i>e</i>). Dalam rakaman andaian rajah, saluran terbuka ${f(M.P_OPEN * 100, 0)}% daripada masa; arus sel ialah hasil tambah beribu-ribu saluran seumpama itu.</p>`,
    cam: { target: [ST.chan, 0, 0], az: 0, el: 6, dist: 29 }, lit: 'record', look: {}, scene: 'chan',
    fig: "Satu saluran, satu arus",
  },
];

export const PLATES = {
  bilayer: { text: "Kepala menghadap air di kedua-dua belah; ekor bertemu di tengah. Lipid bergoyang dan bertukar tempat dalam setiap lapisan.", facts: () => [['thickness', `${M.BI.thick} nm`], ['flip-flop', "jarang tanpa flipase"]] },
  wanderer: { text: "Fosfolipid merah meresap dalam lapisan luar, dan yang biru dalam lapisan dalam. Kedua-duanya tidak bertukar lapisan.", facts: () => [['D', `${M.BI.D} µm²/s`], ["dalam 1 s", `≈ ${M.RMS_1S} µm`], ["merentasi 20 µm", `≈ ${M.CELL_CROSS} s`]] },
  single: { text: "Satu heliks α residu yang kebanyakannya hidrofobik merentasi dwilapisan sekali.", facts: () => [["residu untuk merentangi", `≈ ${M.RESIDUES}`], ["kenaikan setiap residu", `${M.HELIX.rise} nm`]] },
  multi: { text: "Tujuh heliks dalam satu berkas, seperti reseptor berganding protein-G; gelung menyambungkannya pada muka yang berselang-seli.", facts: () => [['crossings', '7']] },
  betabarrel: { text: "Untai β membentuk ikatan hidrogen bersebelahan dan menggulung menjadi tong; residu yang menghadap ke luar bersifat hidrofobik.", facts: () => [["terdapat dalam", "porin membran luar"]] },
  periph: { text: "Dipegang pada muka sitosol oleh protein lain atau kepala lipid; basuhan garam melepaskannya.", facts: () => [["merentasi dwilapisan", 'no']] },
  hydropathy: { text: "Hidropati dipuratakan pada tetingkap gelongsor; bahagian di atas ambang kemungkinan besar heliks yang merentasi membran. Protein ini ialah andaian.", facts: s => { const i = Math.round(M.HYD.n * M.phase(s.c, M.PROT.run)); return [['residue', `${i}`], ['hydropathy', f(M.hydro(i), 2)], ['threshold', `${M.HYD.threshold}`]]; } },
  pump: { text: "Satu kitaran: 3 Na⁺ mengikat di dalam, ATP memfosforilkan pam, ia berpusing ke luar dan membebaskannya, 2 K⁺ mengikat, fosfat tertanggal, dan ia berpusing kembali.", facts: s => [['step', M.pumpStep(s.c)], ['cycles', `${M.pumpCycles(s.c)}`], ["cas bersih keluar setiap kitaran", `+${M.NET_CHARGE}`]] },
  gradients: { text: "Hasilnya: Na⁺ (merah) tertumpu di luar, K⁺ (biru) di dalam.", facts: () => [['Na⁺', `${M.IONS['Na⁺'].out} luar, ${M.IONS['Na⁺'].in} dalam (mM)`], ['K⁺', `${M.IONS['K⁺'].out} luar, ${M.IONS['K⁺'].in} dalam (mM)`]] },
  nernstLine: { text: "Voltan yang tepat mengimbangi kecerunan K⁺: 61.5 mV bagi setiap nisbah sepuluh kali ganda pada suhu badan.", facts: s => { const r = M.ratioAt(s.c); return [['out/in', f(r, 3)], ['E_K', `${f(M.SLOPE * Math.log10(r))} mV`]]; } },
  kSides: { text: "Membran yang hanya melalukan K⁺, dengan K⁺ pada 140 mM di dalam dan kurang di luar.", facts: s => [['outside', `${f(140 * M.ratioAt(s.c))} mM`], ['inside', "140 mM"]] },
  equilibria: { text: "Potensi apabila K⁺ dan Na⁺ masing-masing berada dalam keseimbangan.", facts: () => [['E_K', `${f(M.EK)} mV`], ['E_Na', `${f(M.ENA)} mV`]] },
  goldman: { text: "Voltan Goldman apabila P_Na/P_K berubah: dekat E_K apabila K⁺ mendominasi, dekat E_Na apabila Na⁺ mendominasi.", facts: s => { const p = M.pNaAt(s.c); return [['P_Na/P_K', f(p, 2)], ['V_m', `${f(M.ghk(p))} mV`], ["pegun", `${f(M.VREST)} mV`]]; } },
  channel: { text: "Empat subunit mengelilingi liang tengah; pintu di bawah terbuka dan tertutup secara rawak.", facts: s => [['state', M.isOpen(M.phase(s.c, M.CH.run)) ? 'open' : 'shut'], ['conductance', `${M.CH.g * 1e12} pS`]] },
  record: { text: "Arus melalui satu saluran apabila masa berjalan: kira-kira 1 pA apabila terbuka, sifar apabila tertutup.", facts: () => [["arus terbuka", `${f(M.I1 * 1e12, 2)} pA`], ["ion sesaat", `${f(M.PER_S / 1e6)} million`], ['open', `${f(M.P_OPEN * 100, 0)}% daripada masa`]] },
};
