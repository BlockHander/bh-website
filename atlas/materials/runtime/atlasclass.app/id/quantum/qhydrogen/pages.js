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
    kicker: "Bab 6", title: "Atom hidrogen", sub: "satu proton, satu elektron, diselesaikan secara eksak",
    body: `
      <p class="lede">Hidrogen adalah satu-satunya atom yang diselesaikan secara eksak oleh mekanika kuantum. Pada 1926 Erwin Schrödinger memasukkan tarikan Coulomb proton ke dalam persamaan barunya, dan keluarlah tingkat energi Bohr, tanpa orbit ad hoc ala Bohr, bersama dengan bentuk keadaan-keadaannya, yaitu <b>orbital</b>.</p>
      <p>Gambar memperlihatkan tiga di antaranya sebagai awan titik: setiap titik adalah tempat elektron mungkin ditemukan, diambil secara acak dari |ψ|<sup>2</sup>. Keadaan dasar 1s berbentuk bola, 2p memiliki dua cuping, dan 3d<sub><i>z</i>²</sub> memiliki dua cuping dan satu cincin. Masing-masing berputar perlahan mengelilingi sumbunya, sebagai pengingat bahwa ketiganya berdimensi tiga.</p>
      <p>Setiap keadaan ditentukan oleh tiga bilangan bulat: <i>n</i> (energi dan ukuran), ℓ (momentum sudut dan bentuk), dan <i>m</i> (orientasi). Bab ini mencari dari mana bilangan-bilangan itu berasal, dan apa yang dijelaskannya: spektrum hidrogen dan susunan tabel periodik.</p>`,
    cam: ORB_CAM, lit: 'p2', look: {}, scene: 'orbitals',
    fig: "Tiga keadaan satu elektron",
  },
  {
    kicker: '6.1', title: "Potensial sentral", sub: "memisahkan r dari sudut-sudut",
    body: `
      <p class="lede">Elektron merasakan tarikan Coulomb proton, yang hanya bergantung pada jarak <i>r</i>:</p>
      <div class="eq">${tex(String.raw`V(r) = -\frac{e^2}{4\pi\varepsilon_0\,r}`)}</div>
      <p>Untuk potensial apa pun yang hanya bergantung pada <i>r</i>, persamaan Schrödinger dalam koordinat bola dapat dipisahkan. Setiap keadaan stasioner adalah bagian radial dikalikan bagian sudut:</p>
      <div class="eq">${tex(String.raw`\psi_{n\ell m}(r, \theta, \phi) = R_{n\ell}(r)\,Y_\ell^m(\theta, \phi)`)}</div>
      <p>Bagian sudutnya, yaitu <b>harmonik bola</b> <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, sama untuk setiap potensial sentral (6.2). Hanya persamaan radial yang mengenal <i>V</i>. Dengan <i>u</i> = <i>rR</i>, persamaan itu menjadi soal satu dimensi, seperti pada bab 3, dalam <b>potensial efektif</b>:</p>
      <div class="eq">${tex(String.raw`-\frac{\hbar^2}{2m}\frac{d^2u}{dr^2} + \Big[V(r) + \frac{\hbar^2\,\ell(\ell+1)}{2mr^2}\Big]u = Eu`)}</div>
      <p>Suku tambahan itu adalah <b>penghalang sentrifugal</b>: semakin besar momentum sudut, semakin kuat ia mendorong elektron menjauh dari inti. Menyelesaikannya memberikan keadaan dasar dan panjang alami atom, yaitu <b>jari-jari Bohr</b>:</p>
      <div class="eq">${tex(String.raw`\psi_{100} = \frac{e^{-r/a_0}}{\sqrt{\pi a_0^3}}, \qquad a_0 = \frac{4\pi\varepsilon_0\hbar^2}{m_e e^2} = ${M.A0.toFixed(4)}\ \text{nm}`)}</div>
      <p>Secara ketat, proton ikut bergerak. Memakai <b>massa tereduksi</b> μ = <i>m</i><sub>e</sub><i>m</i><sub>p</sub>/(<i>m</i><sub>e</sub> + <i>m</i><sub>p</sub>) sebagai pengganti <i>m</i><sub>e</sub> menurunkan setiap energi dengan faktor ${M.MU_RED.toFixed(5)}. Koreksi itu ada dalam setiap angka di bab ini.</p>`,
    cam: { target: [ST.orbitals - 5.6, -0.1, 0], az: 0, el: 8, dist: 15 }, lit: 's1', look: {}, scene: 'orbitals',
    fig: "Keadaan dasar, 1s",
  },
  {
    kicker: '6.2', title: "Momentum sudut", sub: "L² dan satu komponen, tidak pernah ketiganya",
    body: `
      <p class="lede">Momentum sudut <b>L</b> = <b>r</b> × <b>p</b> menjadi tiga operator yang tidak komut: [<i>L̂<sub>x</sub></i>, <i>L̂<sub>y</sub></i>] = <i>i</i>ħ<i>L̂<sub>z</sub></i>, dan demikian pula dalam urutan siklik. Jadi tidak ada keadaan dengan vektor <b>L</b> yang tertentu. Yang dapat tajam bersama adalah panjangnya dan satu komponen, yang menurut kesepakatan adalah <i>L<sub>z</sub></i>:</p>
      <div class="eq">${tex(String.raw`\hat L^2\,Y_\ell^m = \ell(\ell+1)\hbar^2\,Y_\ell^m, \qquad \hat L_z\,Y_\ell^m = m\hbar\,Y_\ell^m`)}</div>
      <p>dengan ℓ = 0, 1, 2, … dan <i>m</i> = −ℓ, …, ℓ: 2ℓ + 1 nilai. Gambar menunjukkan ℓ = 2. Panjangnya √(ℓ(ℓ + 1)) ħ = √6 ħ = ${M.L_MAG.toFixed(3)}ħ, tetapi <i>L<sub>z</sub></i> hanya dapat bernilai 2ħ, ħ, 0, −ħ, atau −2ħ. Jadi <b>L</b> berada pada salah satu dari lima kerucut, pada sudut tertentu terhadap <i>z</i>, dengan komponen <i>x</i> dan <i>y</i>-nya tak pasti (digambarkan sebagai <b>L</b> yang berputar mengelilingi kerucut).</p>
      <div class="eq">${tex(String.raw`\cos\theta = \frac{m}{\sqrt{\ell(\ell+1)}}: \quad \theta = ${M.CONES.map(c => c.deg.toFixed(1)).join(String.raw`^\circ,\ `)}^\circ`)}</div>
      <p>Bahkan <i>m</i> = ℓ membuat <b>L</b> menyimpang ${M.CONES[0].deg.toFixed(1)}° dari sumbu: bila ia sejajar <i>z</i>, <i>L<sub>x</sub></i> dan <i>L<sub>y</sub></i> akan diketahui sama-sama nol, yang dilarang oleh komutator. Huruf s, p, d, f untuk ℓ = 0, 1, 2, 3 berasal dari deskripsi garis spektrum pada abad ke-19: tajam (sharp), utama (principal), baur (diffuse), dasar (fundamental).</p>`,
    cam: { target: [ST.angmom + 0.5, -0.5, 0], az: 22, el: 14, dist: 28 }, lit: 'lvec', look: {}, scene: 'angmom',
    fig: "Lima kerucut untuk ℓ = 2",
  },
  {
    kicker: '6.3', title: "Tingkat energi dan spektrum", sub: "Eₙ = −13.6 eV/n²",
    body: `
      <p class="lede">Persamaan radial memiliki solusi yang dapat dinormalisasi hanya pada</p>
      <div class="eq">${tex(String.raw`E_n = -\frac{m_e e^4}{2(4\pi\varepsilon_0)^2\hbar^2}\,\frac{1}{n^2} = -\frac{13.6\ \text{eV}}{n^2}, \qquad n = 1, 2, 3, \ldots`)}</div>
      <p>dengan ℓ = 0 sampai <i>n</i> − 1. Energi hanya bergantung pada <i>n</i>, sehingga tingkat <i>n</i> memuat <i>n</i><sup>2</sup> keadaan (2<i>n</i><sup>2</sup> bila spin dihitung). Dengan massa tereduksi, <i>E</i><sub>1</sub> = −${M.ION.toFixed(3)} eV, yaitu energi ionisasi hidrogen yang terukur. Pada gambar, tingkat-tingkat berdiri dalam kolom menurut ℓ.</p>
      <p>Lompatan antartingkat memancarkan atau menyerap satu foton yang membawa selisihnya, yang memberikan <b>rumus Rydberg</b> (ditemukan dari garis-garis spektrum pada 1888):</p>
      <div class="eq">${tex(String.raw`\frac{1}{\lambda} = R_{\text{H}}\Big(\frac{1}{n_f^2} - \frac{1}{n_i^2}\Big), \qquad R_{\text{H}} = 1.0968\times10^{7}\ \text{m}^{-1}`)}</div>
      <p>Lompatan turun ke <i>n</i> = 1 adalah deret <b>Lyman</b> ultraviolet, ke <i>n</i> = 2 deret <b>Balmer</b> tampak (Hα ${nm(M.H_A)} nm, merah; Hβ ${nm(M.H_B)} nm), ke <i>n</i> = 3 deret <b>Paschen</b> inframerah. (Panjang gelombang di sini dalam vakum; di udara Hα adalah 656.3 nm.)</p>
      <p>Tidak setiap lompatan terjadi. Foton membawa satu satuan momentum sudut, sehingga pada transisi biasa (dipol listrik) ℓ berubah tepat satu: <b>Δℓ = ±1</b>. Gambar mengikuti satu elektron: foton ultraviolet ${nm(M.ABS_41)} nm mengangkatnya dari 1s ke 4p; ia jatuh ke 3d (${nm(M.PA_A)} nm, Paschen α), ke 2p (${nm(M.H_A)} nm, Hα), dan ke 1s (${nm(M.LY_A)} nm, Lyman α). Keadaan 2s tidak punya keadaan lebih rendah yang berbeda satu ℓ, sehingga ia hidup sekitar 0.12 s, sekitar 80 juta kali lebih lama daripada 2p (1.6 ns).</p>
      <p>Efek yang lebih halus membelah tingkat-tingkat ini sedikit: relativitas dan kopling spin–orbit (<b>struktur halus</b>, sebesar α<sup>2</sup> ≈ 5 × 10<sup>−5</sup> dari energi, dengan α ≈ 1/${(1 / M.ALPHA_FS).toFixed(0)}), dan kemagnetan proton, yang pembelahan 1s sebesar 5.9 × 10<sup>−6</sup> eV menghasilkan garis radio 21 cm yang memetakan hidrogen di seluruh galaksi.</p>`,
    cam: LEV_CAM, lit: 'photons6', look: {}, scene: 'levels',
    fig: "Naik satu foton, turun tiga",
  },
  {
    kicker: '6.4', title: "Fungsi gelombang radial", sub: "seberapa jauh elektron berada",
    body: `
      <p class="lede">Peluang menemukan elektron di antara <i>r</i> dan <i>r</i> + <i>dr</i>, ke arah mana pun, adalah rapat probabilitas radial, yang memperhitungkan luas setiap kulit:</p>
      <div class="eq">${tex(String.raw`P(r)\,dr = r^2\,|R_{n\ell}(r)|^2\,dr, \qquad R_{10} = \frac{2}{a_0^{3/2}}\,e^{-r/a_0}`)}</div>
      <p>Untuk 1s, puncaknya di <i>r</i> = <i>a</i><sub>0</sub>, jari-jari Bohr, tetapi rata-ratanya lebih jauh, karena ekornya yang panjang:</p>
      <div class="eq">${tex(String.raw`\langle r\rangle = \frac{a_0}{2}\big[3n^2 - \ell(\ell+1)\big] = 1.5\,a_0 \ \text{for 1s}`)}</div>
      <p>Daerah yang diarsir adalah peluang menemukan elektron dalam jarak <i>r</i>. Dalam satu jari-jari Bohr nilainya 1 − 5<i>e</i><sup>−2</sup> = ${M.IN_A0.toFixed(3)}: elektron lebih sering berada di luar daripada di dalam.</p>
      <p>Setiap <i>R</i><sub><i>n</i>ℓ</sub> memiliki <i>n</i> − ℓ − 1 <b>simpul radial</b>, bola tempat elektron tidak pernah ditemukan: 2s memiliki satu, di <i>r</i> = ${M.NODE_2S}<i>a</i><sub>0</sub>. Keadaan dengan ℓ = <i>n</i> − 1 tidak memilikinya, dan puncaknya di <i>n</i><sup>2</sup><i>a</i><sub>0</sub> (4<i>a</i><sub>0</sub> untuk 2p, 9<i>a</i><sub>0</sub> untuk 3d): jari-jari orbit Bohr, sebagai jarak yang paling mungkin. Atom membesar sebagai <i>n</i><sup>2</sup>: pada keadaan <i>n</i> = 100, hidrogen selebar sekitar satu mikrometer.</p>`,
    cam: { target: [ST.radial - 0.6, -0.4, 0], az: 0, el: 4, dist: 27 }, lit: 'inside', look: {}, scene: 'radial',
    fig: "Paling mungkin di a₀, rata-rata 1.5 a₀",
  },
  {
    kicker: '6.5', title: "Orbital dan bilangan kuantum", sub: "n, ℓ, m: bentuk-bentuk dalam kimia",
    body: `
      <p class="lede">Orbital adalah |ψ<sub><i>n</i>ℓ<i>m</i></sub>|<sup>2</sup> yang digambar dalam ruang. Bentuknya berasal dari <i>Y</i><sub>ℓ</sub><sup><i>m</i></sup>, ukurannya dari <i>R</i><sub><i>n</i>ℓ</sub>.</p>
      <div class="eq">${tex(String.raw`|\psi_{100}|^2 \propto e^{-2r/a_0}, \quad |\psi_{210}|^2 \propto r^2e^{-r/a_0}\cos^2\theta, \quad |\psi_{320}|^2 \propto r^4e^{-2r/3a_0}(3\cos^2\theta - 1)^2`)}</div>
      <p>Keadaan s berbentuk bola. 2p<sub><i>z</i></sub> lenyap pada bidang θ = 90°: dua cuping sepanjang <i>z</i>. 3d<sub><i>z</i>²</sub> lenyap pada dua kerucut di θ = 54.7° dan 125.3°, tempat 3 cos<sup>2</sup>θ = 1: dua cuping dan satu cincin. Setiap orbital memiliki ℓ simpul sudut (bidang atau kerucut) dan <i>n</i> − ℓ − 1 simpul radial, seluruhnya <i>n</i> − 1.</p>
      <p>Awan pada gambar masing-masing terdiri atas ${M.CLOUD_N} titik, diambil secara acak dari rapat-rapat ini, pada skala yang berbeda (lihat batang skala). Keadaan <i>m</i> = ±1 adalah cincin mengelilingi <i>z</i>; ahli kimia menjumlahkannya berpasangan untuk mendapatkan orbital p<sub><i>x</i></sub> dan p<sub><i>y</i></sub> yang real, salinan p<sub><i>z</i></sub> sepanjang sumbu lain.</p>
      <p>Pada atom dengan lebih banyak elektron, label yang sama tetap berlaku, meskipun energinya kini juga bergantung pada ℓ. Tambahkan spin elektron (<i>m<sub>s</sub></i> = ±½, bab 7) dan aturan bahwa tidak ada dua elektron yang memiliki keempat bilangan yang sama, maka kulit-kulit memuat 2, 8, 18, 32: baris-baris tabel periodik.</p>`,
    cam: { target: [ST.orbitals + 4.6, -0.1, 0], az: 0, el: 8, dist: 18 }, lit: 'd3', look: {}, scene: 'orbitals',
    fig: "Dua cuping dan satu cincin: 3d",
  },
];

export const PLATES = {
  nuclei: { text: "Proton, sumbu z, dan batang skala untuk setiap awan. Proton terlalu kecil untuk terlihat pada skala ini.", facts: () => [["jari-jari proton", "0.84 fm"], ['a₀', `${M.A0.toFixed(4)} nm`]] },
  s1: { text: "Keadaan dasar 1s: awan bola, paling rapat di proton.", facts: () => [["n, ℓ, m", '1, 0, 0'], ['E', `${M.LEV[0].toFixed(2)} eV`], ['⟨r⟩', "1.5 a₀"]] },
  p2: { text: "Keadaan 2p dengan m = 0 (2p_z): dua cuping sepanjang z, tidak ada apa-apa pada bidang di antaranya.", facts: () => [["n, ℓ, m", '2, 1, 0'], ['E', `${M.LEV[1].toFixed(2)} eV`], ['⟨r⟩', "5 a₀"]] },
  d3: { text: "Keadaan 3d dengan m = 0 (3d_z²): dua cuping sepanjang z dan satu cincin di tengah, dipisahkan oleh dua kerucut bernilai nol.", facts: () => [["n, ℓ, m", '3, 2, 0'], ['E', `${M.LEV[2].toFixed(2)} eV`], ['⟨r⟩', "10.5 a₀"]] },
  zaxis: { text: "Sumbu z: arah yang membuat komponen L tajam.", facts: () => [] },
  cones: { text: "Untuk ℓ = 2, L hanya dapat berada pada salah satu dari lima kerucut, satu untuk setiap m. Setiap kerucut memiliki panjang sisi miring yang sama, √6 ħ.", facts: () => M.CONES.map(c => [`m = ${c.m}`, `${c.deg.toFixed(1)}°`]) },
  lvec: { text: "Vektor momentum sudut: panjangnya dan komponen z-nya tajam, komponen x dan y-nya tidak, digambarkan sebagai putaran mengelilingi kerucut.", facts: s => { const m = M.angM(s.c); return [['|L|', `${M.L_MAG.toFixed(3)} ħ`], ['m', `${m}`], ["sudut terhadap z", `${M.coneAngle(2, m).toFixed(1)}°`]]; } },
  lz: { text: "Komponen z, Lz = mħ, bilangan bulat kali ħ.", facts: s => [["Lz", `${M.angM(s.c)} ħ`]] },
  levels6: { text: "Tingkat energi, dalam kolom menurut ℓ (s, p, d, f). Pada hidrogen, energi hanya bergantung pada n.", facts: () => M.LEV.slice(0, 4).map((e, i) => [`n = ${i + 1}`, `${e.toFixed(3)} eV`]) },
  ionize: { text: "E = 0: di atasnya elektron tidak lagi terikat.", facts: () => [["energi ionisasi", `${M.ION.toFixed(3)} eV`]] },
  electron6: { text: "Elektron yang melompat 1s → 4p → 3d → 2p → 1s: ℓ berubah satu pada setiap langkah.", facts: s => { const t = M.specAt(s.c); return [['now', `${t.from[0]}${'spdf'[t.from[1]]} → ${t.to[0]}${'spdf'[t.to[1]]}`]]; } },
  photons6: { text: "Foton-foton: biru diserap, merah dipancarkan. Masing-masing membawa tepat energi di antara dua tingkat, sehingga panjang gelombangnya λ = hc/ΔE.", facts: s => { const t = M.specAt(s.c), dE = Math.abs(M.hEr(t.from[0]) - M.hEr(t.to[0])); return [['ΔE', `${dE.toFixed(3)} eV`], ['λ', `${nm(M.HC / dE)} nm`]]; } },
  r1s: { text: "P(r) untuk 1s: satu puncak di a₀.", facts: () => [['peak', "1 a₀"], ['⟨r⟩', "1.5 a₀"]] },
  r2s: { text: "P(r) untuk 2s: gundukan kecil di dalam, simpul di 2a₀, lalu puncak utama.", facts: () => [['node', "2 a₀"], ['⟨r⟩', "6 a₀"]] },
  r2p: { text: "P(r) untuk 2p: satu puncak di 4a₀, tanpa simpul.", facts: () => [['peak', "4 a₀"], ['⟨r⟩', "5 a₀"]] },
  r3d: { text: "P(r) untuk 3d: satu puncak di 9a₀, tanpa simpul.", facts: () => [['peak', "9 a₀"], ['⟨r⟩', "10.5 a₀"]] },
  inside: { text: "Daerah yang diarsir: peluang menemukan elektron 1s lebih dekat daripada r.", facts: s => { const r = M.radR(s.c); return [['r', `${r.toFixed(2)} a₀`], ['P(closer)', M.cumP(1, 0, r).toFixed(3)]]; } },
  mean1s: { text: "Jarak yang paling mungkin (putus-putus, a₀) dan rata-rata (garis penuh, 1.5a₀) untuk 1s.", facts: () => [["paling mungkin", "1 a₀"], ['average', "1.5 a₀"]] },
};
