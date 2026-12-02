// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const vec = v => `⟨${v.map(x => g(x)).join(', ')}⟩`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const H = M.H90.map(r => r.map(x => +x.toFixed(9)));

export const PAGES = [
  {
    kicker: "Bab 2", title: "Matriks dan transformasi", sub: "setiap matriks ialah fungsi ruang",
    body: `
      <p class="lede">Bab 1 menggunakan matriks untuk menyimpan sistem. Bab ini membacanya dengan cara lain: matriks ialah mesin yang menerima satu vektor dan mengeluarkan vektor lain, ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)}. Apabila diberi setiap vektor pada satah serentak, ia menggerakkan seluruh satah.</p>
      <p>Rajah membawa kertas grid melalui tiga matriks secara berturutan: ricih, regangan, kemudian putaran. Walau bagaimanapun kertas itu ditolak, garisnya kekal lurus, garis selari kekal selari dan garis yang berjarak sama kekal berjarak sama, dan asalan tidak pernah bergerak. Itulah ciri <b>transformasi linear</b>.</p>
      <p>Anak panah merah dan biru ialah tempat dua vektor unit ${tex.inline(String.raw`\mathbf{e}_1 = ${cv([1, 0])}`)} dan ${tex.inline(String.raw`\mathbf{e}_2 = ${cv([0, 1])}`)} mendarat. Ia ialah lajur matriks, dan ia menentukan segala-galanya yang lain: setiap titik pada grid ialah sekian langkah satu vektor dan sekian langkah vektor yang satu lagi.</p>
      <p>Segala yang dilukis oleh komputer dalam 2D atau 3D, daripada fon hingga bingkai filem, diletakkan dengan cara ini, iaitu dengan mendarabkan koordinat dengan matriks.</p>`,
    cam: cam('open', 12.5, { az: -6, dy: 0.5 }), lit: 'oPaper', look: {}, scene: 'open',
    fig: "Satah, diricih, diregangkan dan diputar",
  },
  {
    kicker: '2.1', title: "Transformasi linear", sub: "hasil tambah dan gandaan dikekalkan",
    body: `
      <p class="lede">Satu <b>transformasi</b> <i>T</i> daripada ${tex.inline(String.raw`\mathbb{R}^n`)} ke ${tex.inline(String.raw`\mathbb{R}^m`)} menentukan bagi setiap vektor <b>x</b> dalam ${tex.inline(String.raw`\mathbb{R}^n`)} satu <b>imej</b> ${tex.inline(String.raw`T(\mathbf{x})`)} dalam ${tex.inline(String.raw`\mathbb{R}^m`)}. Ia <b>linear</b> apabila, bagi semua vektor dan skalar,</p>
      <div class="eq">${tex(String.raw`T(\mathbf{u} + \mathbf{v}) = T(\mathbf{u}) + T(\mathbf{v}), \qquad T(c\mathbf{u}) = cT(\mathbf{u})`)}</div>
      <p>Setiap transformasi matriks ${tex.inline(String.raw`T(\mathbf{x}) = A\mathbf{x}`)} ialah linear, kerana ${tex.inline(String.raw`A(\mathbf{u} + \mathbf{v}) = A\mathbf{u} + A\mathbf{v}`)} dan ${tex.inline(String.raw`A(c\mathbf{u}) = cA\mathbf{u}`)}. Pemetaan linear sentiasa menghantar <b>0</b> ke <b>0</b>, jadi ${tex.inline(String.raw`T(\mathbf{x}) = \mathbf{x} + ${cv([1, 0])}`)}, satu anjakan, bukan linear.</p>
      <p>Rajah mengenakan ${tex.inline(String.raw`A = ${mt(M.AL)}`)} pada ${tex.inline(String.raw`\mathbf{u} = ${cv(M.LU_)}`)}, ${tex.inline(String.raw`\mathbf{v} = ${cv(M.LV)}`)} dan hasil tambahnya ${tex.inline(cv(M.LW))}:</p>
      <div class="eq">${tex(String.raw`A\mathbf{u} = ${cv(M.AU)},\quad A\mathbf{v} = ${cv(M.AV)},\quad A(\mathbf{u} + \mathbf{v}) = ${cv(M.AW)} = A\mathbf{u} + A\mathbf{v}`)}</div>
      <p>Segi empat selari pada <b>u</b> dan <b>v</b> dibawa menjadi segi empat selari pada <i>A</i><b>u</b> dan <i>A</i><b>v</b>, pepenjurunya menjadi pepenjuru. Itulah yang dikatakan oleh kelinearan, dilukis: <b>pemetaan linear membawa segi empat selari menjadi segi empat selari</b>. Menggabungkan kedua-dua petua itu, ${tex.inline(String.raw`T(c_1\mathbf{v}_1 + \cdots + c_p\mathbf{v}_p) = c_1T(\mathbf{v}_1) + \cdots + c_pT(\mathbf{v}_p)`)}: pemetaan linear menghormati setiap gabungan linear. Jurutera memanggilnya <b>prinsip superposisi</b>.</p>`,
    cam: cam('lin', 12, { az: 5, dy: 0.4 }), lit: 'lW', look: {}, scene: 'lin',
    fig: "A(u + v) = Au + Av",
  },
  {
    kicker: '2.2', title: "Matriks bagi transformasi linear", sub: "lajurnya ialah imej e₁ dan e₂",
    body: `
      <p class="lede">Setiap vektor ialah gabungan vektor unit, ${tex.inline(String.raw`\mathbf{x} = x_1\mathbf{e}_1 + x_2\mathbf{e}_2`)}, jadi melalui kelinearan ${tex.inline(String.raw`T(\mathbf{x}) = x_1T(\mathbf{e}_1) + x_2T(\mathbf{e}_2)`)}. Mengetahui ke mana vektor unit pergi memberitahu ke mana segala-galanya pergi.</p>
      <p>Jadi setiap transformasi linear daripada ${tex.inline(String.raw`\mathbb{R}^n`)} ke ${tex.inline(String.raw`\mathbb{R}^m`)} ialah transformasi matriks, melalui <b>matriks piawai</b>nya</p>
      <div class="eq">${tex(String.raw`A = \begin{bmatrix} T(\mathbf{e}_1) & T(\mathbf{e}_2) & \cdots & T(\mathbf{e}_n) \end{bmatrix}`)}</div>
      <p>Untuk mencari matriks, tanyakan ke mana setiap vektor unit mendarat dan tulis jawapannya sebagai lajur. Empat matriks dalam rajah:</p>
      <ul>
        ${M.GALLERY.map(({ name, A }) => `<li><b>${name}</b>: ${tex.inline(mt(A.map(r => r.map(x => +x.toFixed(3)))))}</li>`).join('')}
      </ul>
      <p>Lajur putaran ialah ${tex.inline(String.raw`\langle \cos 60^\circ, \sin 60^\circ \rangle`)} dan ${tex.inline(String.raw`\langle -\sin 60^\circ, \cos 60^\circ \rangle`)}, jadi unsur tepatnya ialah ${tex.inline(String.raw`\tfrac12`)} dan ${tex.inline(String.raw`\pm\tfrac{\sqrt3}{2}`)}.</p>
      <p>Satu transformasi adalah <b>satu ke satu</b> jika tiada dua vektor berkongsi imej yang sama, yang bagi matriks bermakna lajurnya tak bersandar linear. Ia adalah <b>keseluruh</b> (onto) jika setiap vektor dalam ${tex.inline(String.raw`\mathbb{R}^m`)} ialah imej, yang bermakna lajurnya merentangkan ${tex.inline(String.raw`\mathbb{R}^m`)}. Unjuran itu bukan kedua-duanya: ia melepakkan satah ke atas paksi-<i>x</i>, menghantar ⟨1, 0⟩ dan ⟨1, 1⟩ ke tempat yang sama dan tiada apa pun dari luar paksi.</p>`,
    cam: cam('std', 15, { az: 3 }), lit: 'gshear', look: {}, scene: 'std',
    fig: "Empat matriks piawai, mengikut lajurnya",
  },
  {
    kicker: '2.3', title: "Operasi matriks", sub: "mendarab bermaksud melakukan satu, kemudian yang lain",
    body: `
      <p class="lede">Matriks yang sama saiz boleh ditambah unsur demi unsur dan didarab dengan skalar unsur demi unsur. Operasi yang menarik ialah hasil darab. Mengenakan <i>B</i>, kemudian <i>A</i>, menghantar <b>x</b> ke ${tex.inline(String.raw`A(B\mathbf{x})`)}; satu matriks yang melakukan kedua-duanya ialah <b>hasil darab</b> <i>AB</i>, yang lajurnya ialah <i>A</i> darab lajur <i>B</i>:</p>
      <div class="eq">${tex(String.raw`AB = \begin{bmatrix} A\mathbf{b}_1 & A\mathbf{b}_2 & \cdots & A\mathbf{b}_p \end{bmatrix}`)}</div>
      <p>Unsur demi unsur, ini ialah <b>petua baris–lajur</b>: unsur (<i>i</i>, <i>j</i>) bagi <i>AB</i> ialah baris <i>i</i> bagi <i>A</i> didarab titik dengan lajur <i>j</i> bagi <i>B</i>. <i>AB</i> wujud apabila <i>A</i> mempunyai lajur sebanyak baris <i>B</i>: <i>m</i> × <i>n</i> darab <i>n</i> × <i>p</i> ialah <i>m</i> × <i>p</i>.</p>
      <p>Susunan penting. Biarkan <i>A</i> memutar satah sebanyak 90° dan <i>B</i> mericihnya:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.PA)},\ B = ${mt(M.PB)}, \quad AB = ${mt(M.PAB)},\ BA = ${mt(M.PBA)}`)}</div>
      <p>Mericih kemudian memutar (<i>AB</i>, kiri) dan memutar kemudian mericih (<i>BA</i>, kanan) meninggalkan bendera di tempat yang berbeza. Secara amnya ${tex.inline(String.raw`AB \ne BA`)}, dan ${tex.inline(String.raw`AB = AC`)} tidak bermakna ${tex.inline(String.raw`B = C`)}. Apa yang benar: ${tex.inline(String.raw`A(BC) = (AB)C`)}, ${tex.inline(String.raw`A(B + C) = AB + AC`)}, dan matriks identiti <i>I</i> tidak mengubah apa-apa.</p>
      <p><b>Transpose</b> ${tex.inline(String.raw`A^T`)} menukar baris dan lajur, dan membalikkan hasil darab: ${tex.inline(String.raw`(AB)^T = B^TA^T`)}. Kuasa ialah hasil darab berulang: ${tex.inline(String.raw`A^k = A \cdots A`)}.</p>`,
    cam: cam('prod', 14, { az: 0, dy: 0.4 }), lit: 'pAB', look: {}, scene: 'prod',
    fig: "AB dan BA: dua gerakan yang sama, dalam dua susunan",
  },
  {
    kicker: '2.4', title: "Songsangan matriks", sub: "membatalkan sesuatu transformasi",
    body: `
      <p class="lede">Matriks segi empat sama <i>A</i> <b>boleh disongsangkan</b> apabila suatu matriks ${tex.inline('A^{-1}')} membatalkannya: ${tex.inline(String.raw`A^{-1}A = AA^{-1} = I`)}. Maka ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} mempunyai tepat satu penyelesaian bagi setiap <b>b</b>, ${tex.inline(String.raw`\mathbf{x} = A^{-1}\mathbf{b}`)}.</p>
      <p>Bagi matriks 2 × 2 ${tex.inline(String.raw`\begin{bmatrix} a & b \\ c & d \end{bmatrix}`)} dengan ${tex.inline(String.raw`ad - bc \ne 0`)}, tukar pepenjuru, negatifkan unsur yang lain dan bahagi dengan ${tex.inline("ad - bc")}. Matriks dalam rajah mempunyai ${tex.inline(`ad - bc = ${M.det(M.AI)}`)}:</p>
      <div class="eq">${tex(String.raw`A = ${mt(M.AI)}, \quad A^{-1} = ${mt(M.AII)}, \quad A^{-1}${cv(M.IB)} = ${cv(M.IX)}`)}</div>
      <p>Dalam rajah, <i>A</i> membawa bendera itu, dan titik <b>x</b> = ${vec(M.IX)} ke <b>b</b> = ${vec(M.IB)}; kemudian ${tex.inline('A^{-1}')} membawa kedua-duanya pulang.</p>
      <p>Bagi matriks yang lebih besar, turunkan baris <i>A</i> di sebelah <i>I</i>: jika <i>A</i> menurun kepada <i>I</i>, langkah yang sama menukar <i>I</i> kepada ${tex.inline('A^{-1}')}, dan jika tidak, <i>A</i> tidak mempunyai songsangan.</p>
      <div class="eq">${tex(String.raw`\left[\begin{array}{rrr|rrr} 1 & 0 & 1 & 1 & 0 & 0 \\ 0 & 1 & 1 & 0 & 1 & 0 \\ 1 & 1 & 0 & 0 & 0 & 1 \end{array}\right] \to \left[\begin{array}{rrr|rrr} 1 & 0 & 0 & \frac12 & -\frac12 & \frac12 \\ 0 & 1 & 0 & -\frac12 & \frac12 & \frac12 \\ 0 & 0 & 1 & \frac12 & \frac12 & -\frac12 \end{array}\right]`)}</div>
      <p>Songsangan membalikkan hasil darab, seperti menanggalkan stokin dan kasut: ${tex.inline(String.raw`(AB)^{-1} = B^{-1}A^{-1}`)}. Juga ${tex.inline(String.raw`(A^{-1})^{-1} = A`)} dan ${tex.inline(String.raw`(A^T)^{-1} = (A^{-1})^T`)}.</p>`,
    cam: cam('inv', 12, { az: -5, dy: 0.5 }), lit: 'nSolve', look: {}, scene: 'inv',
    fig: "A, kemudian A⁻¹ membawanya pulang",
  },
  {
    kicker: '2.5', title: "Teorem matriks boleh songsang", sub: "banyak soalan, satu jawapan",
    body: `
      <p class="lede">Bagi matriks segi empat sama <i>n</i> × <i>n</i> <i>A</i>, pernyataan berikut sama ada <b>semuanya benar atau semuanya palsu</b>:</p>
      <ul>
        <li><i>A</i> boleh disongsangkan.</li>
        <li><i>A</i> menurun baris kepada <i>I</i>; ia mempunyai <i>n</i> pangsi.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{0}`)} hanya mempunyai penyelesaian remeh; lajurnya tak bersandar linear; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} ialah satu ke satu.</li>
        <li>${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} mempunyai penyelesaian bagi setiap <b>b</b>; lajurnya merentangkan ${tex.inline(String.raw`\mathbb{R}^n`)}; ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} ialah keseluruh (onto).</li>
        <li>${tex.inline('A^T')} boleh disongsangkan; ${tex.inline(String.raw`\det A \ne 0`)} (Bab 3).</li>
      </ul>
      <p>Bagi matriks segi empat sama, maka, satu ke satu dan keseluruh berlaku bersama. Rajah menunjukkan rupa kegagalan. ${tex.inline(String.raw`S = ${mt(M.SG)}`)} mempunyai lajur pada satu garis, kerana ${tex.inline(String.raw`${cv([2, 1])} = 2${cv([1, 0.5])}`)}. Ia menghimpit seluruh satah ke garis itu (biru): setiap output ialah gandaan ⟨2, 1⟩, jadi ${tex.inline(String.raw`S\mathbf{x} = \mathbf{b}`)} tidak mempunyai penyelesaian bagi mana-mana <b>b</b> di luarnya.</p>
      <p>Dan ia bukan satu ke satu: setiap gandaan ${vec(M.SG_NULL)} (merah) mendarat pada <b>0</b>, kerana ${tex.inline(String.raw`S${cv(M.SG_NULL)} = ${cv(M.app(M.SG, M.SG_NULL))}`)}. Seluruh garis titik runtuh menjadi satu titik. Tiada apa-apa yang boleh meratakan semula satah itu: <i>S</i> tidak mempunyai songsangan.</p>`,
    cam: cam('imt', 12.5, { az: 4, dy: 0.2 }), lit: 'sNull', look: {}, scene: 'imt',
    fig: "Matriks singular melepakkan satah",
  },
  {
    kicker: '2.6', title: "Pemfaktoran LU", sub: "penghapusan, disimpan untuk digunakan semula",
    body: `
      <p class="lede">Penurunan baris tanpa pertukaran menulis <i>A</i> sebagai <i>LU</i>: <i>U</i> ialah bentuk eselon, segi tiga atas, dan <i>L</i> ialah segi tiga bawah dengan 1 pada pepenjurunya, yang menyimpan pengganda yang digunakan oleh penghapusan.</p>
      <div class="eq">${tex(String.raw`${mt(M.LA)} = ${mt(M.LL)}${mt(M.LUu)}`)}</div>
      <p>Di sini penghapusan menolak ${M.LL[1][0]} × baris 1 daripada baris 2, dan ${M.LL[1][0]} itu terletak dalam <i>L</i>. Sebagai transformasi, <i>A</i> = <i>LU</i> bermakna <i>U</i> bertindak dahulu (regangan dan ricih sepanjang paksi-<i>x</i>), kemudian <i>L</i> (ricih sepanjang paksi-<i>y</i>), seperti yang ditunjukkan oleh rajah.</p>
      <p>Untuk menyelesaikan ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} dengan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.LB)}`)}, selesaikan dua sistem segi tiga, setiap satu dengan penggantian:</p>
      <div class="eq">${tex(String.raw`L\mathbf{y} = \mathbf{b} \Rightarrow \mathbf{y} = ${cv(M.LY)}, \qquad U\mathbf{x} = \mathbf{y} \Rightarrow \mathbf{x} = ${cv(M.LX)}`)}</div>
      <p>Semak: ${tex.inline(String.raw`${mt(M.LA)}${cv(M.LX)} = ${cv(M.app(M.LA, M.LX))}`)}. Apa gunanya? Memfaktorkan matriks <i>n</i> × <i>n</i> memerlukan kira-kira ${tex.inline(String.raw`\tfrac23 n^3`)} operasi aritmetik, sekali sahaja; setiap <b>b</b> baharu kemudian hanya memerlukan kira-kira ${tex.inline('2n^2')}. Perisian kejuruteraan yang menyelesaikan sistem yang sama untuk beribu-ribu sebelah kanan (beban pada jambatan, input kepada litar) memfaktorkan sekali dan menggunakan semula <i>L</i> dan <i>U</i>.</p>`,
    cam: cam('lu', 13, { az: 5, dy: 0.9 }), lit: 'uPaper', look: {}, scene: 'lu',
    fig: "U dahulu, kemudian L: bersama-sama A",
  },
  {
    kicker: '2.7', title: "Matriks dalam grafik komputer", sub: "satu lagi koordinat, dan anjakan menjadi hasil darab",
    body: `
      <p class="lede">Matriks 2 × 2 boleh memutar, memantul, mericih dan meregang, tetapi tidak pernah menganjak: ia sentiasa mengekalkan asalan. Grafik memerlukan anjakan juga, jadi ia memberi setiap titik koordinat ketiga, 1. Dalam <b>koordinat homogen</b> ini, (<i>x</i>, <i>y</i>) ialah ${tex.inline(String.raw`(x, y, 1)`)}, dan anjakan sebanyak (<i>h</i>, <i>k</i>) ialah matriks:</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & h \\ 0 & 1 & k \\ 0 & 0 & 1 \end{bmatrix}${"\\begin{bmatrix} x \\\\ y \\\\ 1 \\end{bmatrix}"} = ${"\\begin{bmatrix} x + h \\\\ y + k \\\\ 1 \\end{bmatrix}"}`)}</div>
      <p>Kini setiap gerakan ialah matriks 3 × 3, dan satu jujukan gerakan ialah satu hasil darab. Untuk memutar bendera sebanyak ${M.HDEG}° pada titik (${M.HC.join(', ')}) dan bukan pada asalan: anjak (${M.HC.join(', ')}) ke asalan, putar, anjak kembali. Dibaca dari kanan ke kiri,</p>
      <div class="eq">${tex(String.raw`\begin{bmatrix} 1 & 0 & ${M.HC[0]} \\ 0 & 1 & ${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 0 & -1 & 0 \\ 1 & 0 & 0 \\ 0 & 0 & 1 \end{bmatrix}\begin{bmatrix} 1 & 0 & -${M.HC[0]} \\ 0 & 1 & -${M.HC[1]} \\ 0 & 0 & 1 \end{bmatrix} = ${mt(H)}`)}</div>
      <p>Semak satu bucu: bucu bendera di (3, 1) pergi ke ${tex.inline(String.raw`${mt(H)}${"\\begin{bmatrix} 3 \\\\ 1 \\\\ 1 \\end{bmatrix}"} = ${cv([...M.happ(M.H90, [3, 1]).map(v => +v.toFixed(9)), 1])}`)}, satu perempat putaran pada (2, 1).</p>
      <p>Grafik 3D menggunakan matriks 4 × 4 dengan cara yang sama, dengan koordinat keempat; cip grafik mendarabkan berjuta-juta titik dengannya pada setiap bingkai. Rajah dalam buku ini dilukis dengan cara itu.</p>`,
    cam: cam('homog', 12, { az: -5, dy: 0.5 }), lit: 'hFlag', look: {}, scene: 'homog',
    fig: "Putaran pada satu titik, sebagai satu hasil darab 3 × 3",
  },
];

const mstr = A => `[[${A.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const cur = (k, s, f) => mstr(f(P(k, s)));
export const PLATES = {
  oPaper: { text: "Kertas grid, dibawa oleh matriks pada ketika ini. Garis kekal lurus, selari dan berjarak sama; asalan kekal di tempatnya.", facts: s => [['matrix', cur('open', s, u => M.chain(u, M.OPEN))]] },
  oPaperCols: { text: "Imej e₁ (merah) dan e₂ (biru): lajur pertama dan kedua matriks itu.", facts: s => { const A = M.chain(P('open', s), M.OPEN); return [["lajur 1", vec([A[0][0], A[1][0]].map(v => +v.toFixed(2)))], ["lajur 2", vec([A[0][1], A[1][1]].map(v => +v.toFixed(2)))]]; } },
  lGrid: { text: "Grid dibawa oleh A = [[2, −1], [1, 1]], membesar daripada I dan kembali.", facts: s => [["matriks kini", cur('lin', s, u => M.lerpM(M.I2, M.AL, M.hold(u)))]] },
  lGhost: { text: "u = ⟨1, 1⟩, v = ⟨1, −1⟩ dan u + v = ⟨2, 0⟩ sebelum A bertindak.", facts: () => [['u', vec(M.LU_)], ['v', vec(M.LV)], ["u + v", vec(M.LW)]] },
  lU: { text: "Imej u: A⟨1, 1⟩ = ⟨2 − 1, 1 + 1⟩.", facts: () => [["Au", vec(M.AU)]] },
  lV: { text: "Imej v: A⟨1, −1⟩ = ⟨2 + 1, 1 − 1⟩.", facts: () => [["Av", vec(M.AV)]] },
  lW: { text: "Imej u + v. Ia ialah pepenjuru segi empat selari pada Au dan Av: A(u + v) = Au + Av.", facts: () => [['A(u + v)', vec(M.AW)], ["Au + Av", vec(M.add(M.AU, M.AV))]] },
  ...Object.fromEntries(M.GALLERY.flatMap(({ key, name, A }) => [[`g${key}`, { text: `${name}. Its columns are where e₁ and e₂ land.`, facts: () => [['matrix', mstr(A)], ['det', g(M.det(A), 3)]] }],
    [`g${key}Cols`, { text: "T(e₁) berwarna merah dan T(e₂) berwarna biru: baca sebagai lajur.", facts: () => [['T(e₁)', vec([A[0][0], A[1][0]].map(v => +v.toFixed(3)))], ['T(e₂)', vec([A[0][1], A[1][1]].map(v => +v.toFixed(3)))]] }]])),
  pAB: { text: "AB: ricih dahulu (B), kemudian putar (A). Baca hasil darab dari kanan ke kiri.", facts: () => [['AB', mstr(M.PAB)]] },
  pABCols: { text: "Lajur hasil darab setakat ini.", facts: s => { const A = M.prodAt(P('prod', s), M.PB, M.PA); return [["matriks kini", mstr(A)]]; } },
  pBA: { text: "BA: putar dahulu (A), kemudian ricih (B). Matriks yang berbeza, jadi tempat yang berbeza.", facts: () => [['BA', mstr(M.PBA)]] },
  pBACols: { text: "Lajur hasil darab setakat ini.", facts: s => [["matriks kini", mstr(M.prodAt(P('prod', s), M.PA, M.PB))]] },
  nPaper: { text: "Kertas di bawah A = [[2, 1], [1, 1]], kemudian di bawah A⁻¹ = [[1, −1], [−1, 2]], yang mengembalikannya.", facts: s => [["matriks kini", cur('inv', s, M.invAt)], ["det A", g(M.det(M.AI))]] },
  nPaperCols: { text: "Lajur matriks pada ketika ini.", facts: s => [["matriks kini", cur('inv', s, M.invAt)]] },
  nSolve: { text: "x = ⟨1, 1⟩ ialah satu-satunya vektor dengan Ax = b = ⟨3, 2⟩; A⁻¹ mencarinya daripada b.", facts: () => [['b', vec(M.IB)], ['A⁻¹b', vec(M.IX)]] },
  sDots: { text: "Kekisi 5 × 5 titik, dibawa oleh S = [[1, 2], [½, 1]]. Setiap satu mendarat pada garis melalui ⟨2, 1⟩.", facts: s => [["matriks kini", cur('imt', s, M.imtAt)], ["det kini", g(M.det(M.imtAt(P('imt', s))), 3)]] },
  sNull: { text: "Gandaan ⟨−2, 1⟩. S menghantar setiap satunya ke 0: ⟨−2 + 2, −1 + 1⟩.", facts: () => [["S⟨−2, 1⟩", vec(M.app(M.SG, M.SG_NULL))]] },
  sCol: { text: "Garis gandaan ⟨2, 1⟩, tempat setiap output S mendarat. Vektor di luarnya tidak pernah dicapai.", facts: () => [["S⟨1, 0⟩", vec(M.app(M.SG, [1, 0]))], ["S⟨0, 1⟩", vec(M.app(M.SG, [0, 1]))]] },
  uPaper: { text: "Kertas melalui U, kemudian L. Hasil darabnya ialah A = [[2, 1], [4, 5]].", facts: s => [["matriks kini", cur('lu', s, M.luAt)]] },
  uPaperCols: { text: "Lajur matriks pada ketika ini; pada akhirnya, lajur A ⟨2, 4⟩ dan ⟨1, 5⟩.", facts: s => [["matriks kini", cur('lu', s, M.luAt)]] },
  hFlag: { text: "Bendera, diputar pada (2, 1) oleh satu matriks 3 × 3 T(2, 1) R T(−2, −1).", facts: s => [['angle', `${g(M.homogDeg(P('homog', s)), 1)}°`]] },
  hPivot: { text: "Titik tempat putaran berlaku. Ia kekal di tempatnya: dianjak ke 0, diputar (0 kekal 0), dianjak kembali.", facts: () => [['pivot', '(2, 1)']] },
  hOrigin: { text: "Asalan. Matriks 2 × 2 hanya boleh berputar pada asalan; koordinat homogen berputar pada mana-mana titik.", facts: () => [["(0, 0) pergi ke", `(${M.happ(M.H90, [0, 0]).map(v => g(v)).join(', ')})`]] },
};
