// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const ORB_CAM = { target: [ST.orbitals - 0.4, -0.1, 0], az: 0, el: 8, dist: 42 };
const LEV_CAM = { target: [ST.levels - 0.5, 0.1, 0], az: 0, el: 4, dist: 31 };
const nm = x => (x < 1000 ? x.toFixed(1) : x.toFixed(0));

export const PAGES = [
  {
    kicker: "Bab 6", title: "Atom hidrogen", sub: "satu proton, satu elektron, diselesaikan dengan tepat",
    body: `
      <p class="lede">Hidrogen ialah satu-satunya atom yang diselesaikan dengan tepat oleh mekanik kuantum. Pada 1926 Erwin Schrödinger meletakkan tarikan Coulomb proton ke dalam persamaan barunya dan terhasillah aras tenaga Bohr, tanpa orbit ad hoc Bohr, bersama bentuk keadaan itu, iaitu <b>orbital</b>.</p>
      <p>Rajah menunjukkan tiga daripadanya sebagai awan titik: setiap titik ialah tempat elektron boleh ditemui, dilukis secara rawak daripada |ψ|<sup>2</sup>. Keadaan dasar 1s ialah bebola, 2p mempunyai dua cuping, dan 3d<sub><i>z</i>²</sub> mempunyai dua cuping dan satu gelang. Setiap satu berputar perlahan pada paksinya, satu peringatan bahawa ini tiga dimensi.</p>
      <p>Setiap keadaan ditentukan oleh tiga nombor bulat: <i>n</i> (tenaga dan saiz), ℓ (momentum sudut dan bentuk) dan <i>m</i> (orientasi). Bab ini mencari dari mana asalnya, dan apa yang dijelaskannya: spektrum hidrogen dan susunan jadual berkala.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "Tiga keadaan bagi satu elektron",
  },
  {
    kicker: '6.1', title: "Keupayaan memusat", sub: "memisahkan r daripada sudut",
    body: `
      <p class="lede">Elektron merasai tarikan Coulomb proton, yang bergantung hanya pada jarak <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>Bagi sebarang keupayaan yang bergantung hanya pada <i>r</i>, persamaan Schrödinger dalam koordinat sfera boleh dipisahkan. Setiap keadaan pegun ialah bahagian jejari didarab bahagian sudut:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>Bahagian sudut, iaitu <b>harmonik sfera</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, adalah sama bagi setiap keupayaan memusat (6.2). Hanya persamaan jejari yang mengetahui tentang <i>V</i>. Dengan <i>u</i> = <i>rR</i> ia menjadi masalah satu dimensi, seperti dalam bab 3, dalam <b>keupayaan berkesan</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>Sebutan tambahan ialah <b>sawar emparan</b>: semakin banyak momentum sudut, semakin kuat ia menolak elektron menjauhi nukleus. Menyelesaikannya memberi keadaan dasar dan panjang semula jadi atom, iaitu <b>jejari Bohr</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>Sebenarnya, proton juga bergerak. Menggunakan <b>jisim terturun</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) sebagai ganti <i>m</i><sub>e</sub> merendahkan setiap tenaga dengan faktor ${M.MU_RED.toFixed(5)}. Pembetulan itu ada dalam setiap nombor dalam bab ini.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "Keadaan dasar, 1s",
  },
  {
    kicker: '6.2', title: "Momentum sudut", sub: "L² dan satu komponen, tidak pernah ketiga-tiganya",
    body: `
      <p class="lede">Momentum sudut <b>L</b> = <b>r</b> × <b>p</b> menjadi tiga operator yang tidak berkomut: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, dan sama juga dalam tertib kitaran. Jadi tiada keadaan yang mempunyai vektor <b>L</b> tertentu. Yang boleh tajam bersama ialah panjangnya dan satu komponen, mengikut konvensyen <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>dengan ℓ = 0, 1, 2, … dan <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 nilai. Rajah menunjukkan ℓ = 2. Panjangnya ialah √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, tetapi <i>L<sub>z</sub></i> hanya boleh 2ħ, ħ, 0, −ħ atau −2ħ. Jadi <b>L</b> terletak pada salah satu daripada lima kon, pada sudut tertentu dengan <i>z</i>, dengan komponen <i>x</i> dan <i>y</i>nya tidak pasti (dilukis sebagai <b>L</b> berputar mengelilingi kon).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Malah <i>m</i> = ℓ meninggalkan <b>L</b> ${M.CONES[0].deg.toFixed(1)}° daripada paksi: jika ia terletak di sepanjang <i>z</i>, <i>L<sub>x</sub></i> dan <i>L<sub>y</sub></i> kedua-duanya diketahui sifar, yang dilarang oleh komutator. Huruf s, p, d, f bagi ℓ = 0, 1, 2, 3 datang daripada penerangan garis spektrum abad ke-19: sharp, principal, diffuse, fundamental.</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "Lima kon bagi ℓ = 2",
  },
  {
    kicker: '6.3', title: "Aras tenaga dan spektrum", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">Persamaan jejari mempunyai penyelesaian yang boleh dinormalkan hanya pada</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>dengan ℓ = 0 hingga <i>n</i> − 1. Tenaga bergantung pada <i>n</i> sahaja, jadi aras <i>n</i> memegang <i>n</i><sup>2</sup> keadaan (2<i>n</i><sup>2</sup> dengan mengira spin). Dengan jisim terturun, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, iaitu tenaga pengionan hidrogen yang diukur. Dalam rajah, aras berdiri dalam lajur mengikut ℓ.</p>
      <p>Lompatan antara aras memancarkan atau menyerap satu foton yang membawa perbezaannya, yang memberi <b>rumus Rydberg</b> (ditemui daripada garis spektrum pada 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Lompatan ke bawah ke <i>n</i> = 1 ialah siri <b>Lyman</b> ultraungu, ke <i>n</i> = 2 siri <b>Balmer</b> nampak (Hα ${nm(M.H_A)} nm, merah; Hβ ${nm(M.H_B)} nm), ke <i>n</i> = 3 siri <b>Paschen</b> inframerah. (Panjang gelombang di sini dalam vakum; dalam udara Hα ialah 656.3 nm.)</p>
      <p>Bukan setiap lompatan berlaku. Foton membawa satu unit momentum sudut, jadi dalam peralihan biasa (dwikutub elektrik) ℓ berubah tepat satu: <b>Δℓ = ±1</b>. Rajah mengikuti satu elektron: foton ultraungu ${nm(M.ABS_41)} nm mengangkatnya dari 1s ke 4p; ia jatuh ke 3d (${nm(M.PA_A)} nm, Paschen α), ke 2p (${nm(M.H_A)} nm, Hα) dan ke 1s (${nm(M.LY_A)} nm, Lyman α). Keadaan 2s tidak mempunyai keadaan lebih rendah yang berbeza satu ℓ, jadi ia hidup kira-kira 0.12 s, sekitar 80 juta kali lebih lama daripada 2p (1.6 ns).</p>
      <p>Kesan yang lebih halus memecahkan aras ini sedikit: relativiti dan gandingan spin–orbit (<b>struktur halus</b>, bertertib α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> daripada tenaga, dengan α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}), dan kemagnetan proton, yang pemecahan 5.9 × 10<sup>−6</sup> eV bagi 1s memberi garis radio 21 cm yang memetakan hidrogen merentasi galaksi.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "Naik dengan satu foton, turun dengan tiga",
  },
  {
    kicker: '6.4', title: "Fungsi gelombang jejari", sub: "sejauh mana elektron berada",
    body: `
      <p class="lede">Peluang menemui elektron antara <i>r</i> dan <i>r</i> + <i>dr</i>, dalam sebarang arah, ialah ketumpatan kebarangkalian jejari, yang mengambil kira luas setiap petala:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>Bagi 1s ia memuncak pada <i>r</i> = <i>a</i><sub>0</sub>, jejari Bohr, tetapi puratanya lebih jauh, kerana ekor yang panjang:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>Kawasan berlorek ialah peluang menemui elektron dalam lingkungan <i>r</i>. Dalam satu jejari Bohr ia ialah 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: elektron lebih kerap berada di luar daripada di dalam.</p>
      <p>Setiap <i>R</i><sub><i>n</i>ℓ</sub> mempunyai <i>n</i> − ℓ − 1 <b>nod jejari</b>, sfera tempat elektron tidak pernah ditemui: 2s mempunyai satu, pada <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. Keadaan dengan ℓ = <i>n</i> − 1 tidak mempunyai nod, dan memuncak pada <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> bagi 2p, 9<i>a</i><sub>0</sub> bagi 3d): jejari orbit Bohr, sebagai jarak yang paling mungkin. Atom membesar sebagai <i>n</i><sup>2</sup>: dalam keadaan <i>n</i> = 100, hidrogen kira-kira satu mikrometer lebarnya.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "Paling mungkin pada a₀, purata 1.5 a₀",
  },
  {
    kicker: '6.5', title: "Orbital dan nombor kuantum", sub: "n, ℓ, m: bentuk dalam kimia",
    body: `
      <p class="lede">Orbital ialah |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> yang dilukis dalam ruang. Bentuknya datang daripada <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, saiznya daripada <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>Keadaan s berbentuk sfera. 2p<sub><i>z</i></sub> lenyap pada satah θ = 90°: dua cuping di sepanjang <i>z</i>. 3d<sub><i>z</i>²</sub> lenyap pada dua kon pada θ = 54.7° dan 125.3°, tempat 3 cos<sup>2</sup>θ = 1: dua cuping dan satu gelang. Setiap orbital mempunyai ℓ nod sudut (satah atau kon) dan <i>n</i> − ℓ − 1 nod jejari, <i>n</i> − 1 kesemuanya.</p>
      <p>Awan dalam rajah masing-masing ialah ${M.CLOUD_N} titik, dilukis secara rawak daripada ketumpatan ini, pada skala berbeza (lihat bar). Keadaan <i>m</i> = ±1 ialah gelang mengelilingi <i>z</i>; ahli kimia menambahnya secara berpasangan untuk mendapatkan orbital p<sub><i>x</i></sub> dan p<sub><i>y</i></sub> yang nyata, salinan p<sub><i>z</i></sub> di sepanjang paksi lain.</p>
      <p>Dalam atom dengan lebih banyak elektron, label yang sama kekal, walaupun tenaga kini bergantung pada ℓ juga. Tambah spin elektron (<i>m<sub>s</sub></i> = ±½, bab 7) dan peraturan bahawa tiada dua elektron berkongsi keempat-empat nombor, dan petala memuatkan 2, 8, 18, 32: baris jadual berkala.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "Dua cuping dan satu gelang: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "Proton, paksi z dan bar skala bagi setiap awan. Proton terlalu kecil untuk dilihat pada skala ini.", facts: () => [["jejari proton", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "Keadaan dasar 1s: awan sfera, paling tumpat pada proton.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "Keadaan 2p dengan m = 0 (2p_z): dua cuping di sepanjang z, tiada apa-apa pada satah di antaranya.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "Keadaan 3d dengan m = 0 (3d_z²): dua cuping di sepanjang z dan satu gelang mengelilingi bahagian tengah, dipisahkan oleh dua kon sifar.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "Paksi z: arah yang komponen L-nya tajam.", facts: () => [] },
  cones: { text: "Bagi ℓ = 2, L hanya boleh terletak pada salah satu daripada lima kon, satu bagi setiap m. Setiap kon mempunyai panjang serong yang sama, √6 ħ.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "Vektor momentum sudut: panjang dan komponen z-nya tajam, komponen x dan y-nya tidak, dilukis sebagai putaran mengelilingi kon.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["sudut dengan z", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "Komponen z Lz = mħ, bilangan bulat ħ.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "Aras tenaga, dalam lajur mengikut ℓ (s, p, d, f). Dalam hidrogen tenaga bergantung pada n sahaja.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: di atasnya elektron tidak lagi terikat.", facts: () => [["tenaga pengionan", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "Elektron, melompat 1s → 4p → 3d → 2p → 1s: ℓ berubah satu pada setiap langkah.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "Foton: biru diserap, merah dipancarkan. Setiap satu membawa tepat tenaga antara dua aras, jadi panjang gelombangnya ialah λ = hc/ΔE.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "P(r) bagi 1s: satu puncak pada a₀.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "P(r) bagi 2s: bonggol dalam yang kecil, nod pada 2a₀, kemudian puncak utama.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "P(r) bagi 2p: satu puncak pada 4a₀, tiada nod.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "P(r) bagi 3d: satu puncak pada 9a₀, tiada nod.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "Kawasan berlorek: peluang menemui elektron 1s lebih dekat daripada r.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "Jarak paling mungkin (putus-putus, a₀) dan purata (padu, 1.5a₀) bagi 1s.", facts: () => [["paling mungkin", "1 a₀"], ['average', "1.5 a₀"]] },
};
