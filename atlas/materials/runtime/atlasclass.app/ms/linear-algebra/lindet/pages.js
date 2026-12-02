// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const n = (x, d = 3) => String(+x.toFixed(d) || 0);
const NL = String.raw` \\ `;
const mt = A => String.raw`\begin{bmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{bmatrix}`;
const dt = A => String.raw`\begin{vmatrix} ${A.map(r => r.map(x => n(x)).join(' & ')).join(NL)} \end{vmatrix}`;
const cv = v => String.raw`\begin{bmatrix} ${v.map(x => n(x)).join(NL)} \end{bmatrix}`;
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const P = (k, s) => M.phase(k, s);
const A = M.A3;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Penentu", sub: "sejauh mana matriks meregangkan ruang",
    body: `
      <p class="lede">Matriks segi empat sama mempunyai satu nombor yang menyatakan sejauh mana ia meregangkan ruang: <b>penentu</b>nya. Kenakan ${tex.inline(String.raw`A = ${mt(A)}`)} pada kubus unit dan kubus itu menjadi kotak condong, satu <b>parallelepiped</b>, dengan lajur <i>A</i> sebagai tepinya. Isi padunya ialah ${tex.inline(String.raw`|\det A| = ${M.D3}`)}.</p>
      <p>Setiap kawasan, bukan sahaja kubus itu, isi padunya didarab dengan faktor yang sama: bola berisi padu 2 menjadi bola herot berisi padu ${2 * M.D3}. Pada satah, penentu 2 × 2 mendarabkan luas.</p>
      <p>Tanda menyatakan sama ada matriks mengekalkan orientasi ruang (positif) atau menjadikannya imej cermin (negatif). Penentu 0 pula menyatakan bahawa matriks memampatkan ruang menjadi leper, iaitu tepat pada ketika ia tidak boleh disongsangkan. Ujian itu, ${tex.inline(String.raw`\det A \ne 0`)}, menyertai senarai teorem matriks boleh songsang.</p>`,
    cam: cam('open', 11, { az: -30, el: 18, dy: 0.2 }), lit: 'oBox', look: {}, scene: 'open',
    fig: "Kubus unit menjadi kotak berisi padu 5",
  },
  {
    kicker: '3.1', title: "Penentu 2 × 2 sebagai luas", sub: "ad − bc, dipotong daripada segi empat tepat",
    body: `
      <p class="lede">Bagi ${tex.inline(String.raw`A = \begin{bmatrix} a & b \\ c & d \end{bmatrix}`)}, ${tex.inline(String.raw`\det A = ad - bc`)}, dan ${tex.inline(String.raw`|\det A|`)} ialah luas segi empat selari pada lajur ${tex.inline(String.raw`\langle a, c\rangle`)} dan ${tex.inline(String.raw`\langle b, d\rangle`)}.</p>
      <p>Rajah menyemaknya untuk ${tex.inline(String.raw`A = ${mt(M.AR)}`)}. Segi empat tepat di sekeliling segi empat selari ialah ${tex.inline(`(a + b)(c + d) = ${M.BOX[0]} \\times ${M.BOX[1]} = ${M.BOX[0] * M.BOX[1]}`)}. Di luar segi empat selari terdapat dua segi tiga berluas ${tex.inline(String.raw`\tfrac12 ac`)}, dua berluas ${tex.inline(String.raw`\tfrac12 bd`)} dan dua segi empat tepat kecil berluas <i>bc</i>:</p>
      <div class="eq">${tex(String.raw`(a + b)(c + d) - ac - bd - 2bc = ad - bc`)}</div>
      <p>Dengan nombor ini, ${tex.inline(`${M.BOX[0] * M.BOX[1]} - ${M.PIECE_SUM} = ${M.ARD} = 3(2) - 1(1)`)}. Mengembangkan sebelah kiri membuktikan rumus itu untuk mana-mana segi empat selari dalam kedudukan ini.</p>
      <p>Tatatanda: penentu juga ditulis dengan garis lurus, ${tex.inline(String.raw`${dt(M.AR)} = ${M.ARD}`)}. Transformasi matriks ${tex.inline(String.raw`\mathbf{x} \mapsto A\mathbf{x}`)} mendarabkan setiap luas dengan ${tex.inline(String.raw`|\det A|`)}: ia menghantar segi empat sama unit kepada segi empat selari ini, dan sebarang bentuk boleh ditiling oleh segi empat sama yang amat kecil.</p>`,
    cam: cam('area', 11.5, { az: 4, dy: 0.2 }), lit: 'aPar', look: {}, scene: 'area',
    fig: "ad − bc: segi empat tepat, tolak bucunya",
  },
  {
    kicker: '3.2', title: "Kembangan kofaktor", sub: "penentu bagi sebarang saiz",
    body: `
      <p class="lede">Penentu <i>n</i> × <i>n</i> dibina daripada penentu (<i>n</i> − 1) × (<i>n</i> − 1). Buang baris <i>i</i> dan lajur <i>j</i> bagi <i>A</i> untuk mendapat <b>minor</b> ${tex.inline('A_{ij}')}; <b>kofaktor</b> ialah ${tex.inline(String.raw`C_{ij} = (-1)^{i+j}\det A_{ij}`)}, dengan tanda berselang-seli seperti papan dam. Kemudian, sepanjang baris pertama,</p>
      <div class="eq">${tex(String.raw`\det A = a_{11}C_{11} + a_{12}C_{12} + \cdots + a_{1n}C_{1n}`)}</div>
      <p>Bagi matriks pembuka:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} ${dt(A)} &= ${A[0][0]}${dt(M.minor(A, 0, 0))} - ${A[0][1]}${dt(M.minor(A, 0, 1))} + ${A[0][2]}${dt(M.minor(A, 0, 2))} \\ &= ${A[0][0]}(${M.COF[0]}) - ${A[0][1]}(${-M.COF[1]}) + 0 = ${M.D3} \end{aligned}`)}</div>
      <p>Mengembangkan sepanjang mana-mana baris atau lajur memberikan nombor yang sama, jadi pilih yang paling banyak sifar. Bagi matriks <b>segi tiga</b>, mengembangkan menuruni lajur pertama berulang kali hanya meninggalkan hasil darab pepenjuru: ${tex.inline(String.raw`\det\begin{bmatrix} 2 & 7 & 1 \\ 0 & 3 & 5 \\ 0 & 0 & 4 \end{bmatrix} = 2 \cdot 3 \cdot 4 = 24`)}.</p>
      <p>Kembangan kofaktor ialah satu takrif, bukan satu kaedah: penentu 25 × 25 mempunyai ${tex.inline("25! \\approx 1.6 \\times 10^{25}")} sebutan. Penurunan baris (halaman seterusnya) memerlukan kira-kira ${tex.inline(String.raw`\tfrac23 n^3`)} operasi, lebih kurang sepuluh ribu bagi <i>n</i> = 25.</p>
      <p>Dalam rajah, tepi ketiga kotak itu menggelongsor selari dengan tepi pertamanya. Kotak itu condong, tetapi isi padunya kekal ${M.D3}: menambah gandaan satu lajur kepada lajur lain tidak pernah mengubah penentu.</p>`,
    cam: cam('cof', 11, { az: -34, el: 16, dy: 0.2 }), lit: 'cBox', look: {}, scene: 'cof',
    fig: "Kotak itu condong; isi padunya kekal 5",
  },
  {
    kicker: '3.3', title: "Sifat penentu", sub: "kesan operasi baris",
    body: `
      <p class="lede">Setiap operasi baris mengubah penentu dengan cara yang tetap:</p>
      <ul>
        <li><b>Penggantian</b> (tambah gandaan satu baris kepada baris lain): tiada perubahan.</li>
        <li><b>Pertukaran</b> (tukar dua baris): tanda berbalik.</li>
        <li><b>Penskalaan</b> satu baris dengan <i>k</i>: penentu didarab dengan <i>k</i>.</li>
      </ul>
      <p>Oleh sebab ${tex.inline(String.raw`\det A^T = \det A`)}, perkara yang sama berlaku bagi operasi lajur, seperti yang ditunjukkan oleh rajah. Bermula daripada ${tex.inline(String.raw`${mt(M.PR)}`)}, ia menggantikan lajur kedua dengan dirinya tolak ⅓ lajur pertama. Segi empat selari itu diricih sehingga tegak, dan luasnya kekal ${M.det2(M.PR)}. Kemudian ia menggandakan lajur kedua, dan luasnya menjadi dua kali ganda kepada ${g(M.det2(M.PR_SCALED))}.</p>
      <p>Itulah cara praktikal untuk mengira: turunkan baris kepada bentuk eselon <i>U</i>, dengan hanya menggunakan penggantian dan pertukaran, dan kemudian ${tex.inline(String.raw`\det A = (-1)^r \cdot (\text{product of the diagonal of } U)`)}, dengan <i>r</i> ialah bilangan pertukaran.</p>
      <div class="eq">${tex(String.raw`${dt([[1, 2, 3], [2, 5, 7], [1, 3, 5]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 1, 2]])} = ${dt([[1, 2, 3], [0, 1, 1], [0, 0, 1]])} = 1`)}</div>
      <p>Ini juga menerangkan fakta utama: penurunan baris tidak pernah menjadikan penentu bukan sifar kepada 0 atau sebaliknya, jadi <b>A boleh disongsangkan tepat apabila det A ≠ 0</b>. Matriks yang mempunyai dua baris yang sama, satu baris sifar, atau lajur yang bersandar mempunyai penentu 0. Perhatikan juga ${tex.inline(String.raw`\det(kA) = k^n \det A`)} bagi matriks <i>n</i> × <i>n</i>: setiap baris diskalakan.</p>`,
    cam: cam('props', 11.5, { az: -4, dy: 0.5 }), lit: 'pPar', look: {}, scene: 'props',
    fig: "Penggantian mengekalkan luas; penskalaan menggandakannya",
  },
  {
    kicker: '3.4', title: "Penentu bagi hasil darab", sub: "faktor regangan didarabkan",
    body: `
      <p class="lede">Bagi matriks segi empat sama yang sama saiz,</p>
      <div class="eq">${tex(String.raw`\det(AB) = (\det A)(\det B)`)}</div>
      <p>Jika dilihat sebagai peregangan, ini tidak menghairankan. <i>AB</i> mengenakan <i>B</i>, kemudian <i>A</i>. <i>B</i> mendarabkan setiap luas dengan ${tex.inline(String.raw`|\det B|`)}, kemudian <i>A</i> mendarab dengan ${tex.inline(String.raw`|\det A|`)}. Dalam rajah,</p>
      <div class="eq">${tex(String.raw`B = ${mt(M.PB)},\ \det B = ${M.det2(M.PB)}; \quad A = ${mt(M.PA)},\ \det A = ${M.det2(M.PA)}; \quad AB = ${mt(M.PAB)},\ \det AB = ${M.det2(M.PAB)}`)}</div>
      <p>Segi empat sama unit menjadi segi empat selari berluas ${M.det2(M.PB)}, kemudian satu lagi berluas ${M.det2(M.PAB)}.</p>
      <p>Akibatnya: ${tex.inline(String.raw`\det(A^{-1}) = 1/\det A`)}, kerana ${tex.inline(String.raw`\det A \cdot \det A^{-1} = \det I = 1`)}; dan ${tex.inline(String.raw`\det(A^k) = (\det A)^k`)}. Tetapi hasil tambah tidak berkelakuan begitu: ${tex.inline(String.raw`\det(A + B)`)} biasanya bukan ${tex.inline(String.raw`\det A + \det B`)}. Contohnya ${tex.inline(String.raw`\det I + \det I = 2`)}, sedangkan ${tex.inline(String.raw`\det(2I) = 4`)} bagi matriks 2 × 2.</p>`,
    cam: cam('prod', 12, { az: 4, dy: 0.4 }), lit: 'mSq', look: {}, scene: 'prod',
    fig: "Luas ×2, kemudian ×3: ×6 keseluruhannya",
  },
  {
    kicker: '3.5', title: "Orientasi: penentu negatif", sub: "imej cermin",
    body: `
      <p class="lede">Luas tidak pernah negatif, tetapi penentu boleh negatif. Tanda itu merekodkan <b>orientasi</b>. Bergerak daripada lajur pertama ke lajur kedua secara lawan arah jam, seperti daripada <b>e</b>₁ ke <b>e</b>₂, memberikan penentu positif; ikut arah jam, penentu negatif.</p>
      <p>Rajah menggelongsorkan matriks identiti ke arah pantulan ${tex.inline(String.raw`${mt(M.REF)}`)} melalui matriks ${tex.inline(String.raw`\begin{bmatrix} 1 - 2t & 0 \\ 0 & 1 \end{bmatrix}`)}. Penentu jatuh daripada 1 melalui 0, ketika bendera dihimpit menjadi satu garis menegak, ke −1, ketika bendera muncul semula dengan bacaan terbalik. Laluan matriks yang berterusan dari satu orientasi ke orientasi yang lain mesti melalui penentu 0: tiada cara untuk menukar tangan kiri menjadi tangan kanan dengan hanya meregang dan memutar.</p>
      <p>Menukar dua lajur menukar susunan tepi, jadi ia membalikkan tanda. Dalam tiga dimensi, tanda menyatakan sama ada lajur membentuk set berorientasi tangan kanan, seperti ${tex.inline(String.raw`\mathbf{e}_1, \mathbf{e}_2, \mathbf{e}_3`)}, atau tangan kiri. <b>Hasil darab silang</b> dalam fizik datang dari sini: ${tex.inline(String.raw`\mathbf{u} \cdot (\mathbf{v} \times \mathbf{w}) = \det[\,\mathbf{u}\ \mathbf{v}\ \mathbf{w}\,]`)}, satu isi padu bertanda.</p>`,
    cam: cam('orient', 10.5, { az: 0, dy: 0.7 }), lit: 'rFlag', look: {}, scene: 'orient',
    fig: "Melalui penentu 0 ke imej cermin",
  },
  {
    kicker: '3.6', title: "Petua Cramer", sub: "penyelesaian sebagai nisbah penentu",
    body: `
      <p class="lede">Bagi matriks <i>n</i> × <i>n</i> <i>A</i> yang boleh disongsangkan, penyelesaian ${tex.inline(String.raw`A\mathbf{x} = \mathbf{b}`)} mempunyai unsur</p>
      <div class="eq">${tex(String.raw`x_i = \frac{\det A_i(\mathbf{b})}{\det A}`)}</div>
      <p>dengan ${tex.inline(String.raw`A_i(\mathbf{b})`)} ialah <i>A</i> yang lajur <i>i</i>nya digantikan dengan <b>b</b>. Bagi ${tex.inline(String.raw`A = ${mt(M.CA)}`)} dan ${tex.inline(String.raw`\mathbf{b} = ${cv(M.CB)}`)}:</p>
      <div class="eq">${tex(String.raw`x_1 = \frac{${dt(M.CA1)}}{${dt(M.CA)}} = \frac{${M.CD1}}{${M.CD}} = ${M.CD1 / M.CD}, \qquad x_2 = \frac{${dt(M.CA2)}}{${M.CD}} = \frac{${M.CD2}}{${M.CD}} = ${M.CD2 / M.CD}`)}</div>
      <p>Rajah menunjukkan sebabnya, bagi ${tex.inline('x_1')}. Segi empat selari biru pada ${tex.inline(String.raw`\mathbf{a}_1, \mathbf{a}_2`)} berluas det <i>A</i>. Regangkan sisi pertamanya kepada ${tex.inline(String.raw`x_1\mathbf{a}_1`)} dan luasnya didarab dengan ${tex.inline('x_1')}. Kemudian gelongsorkan sisi itu sepanjang ${tex.inline(String.raw`\mathbf{a}_2`)} sehingga mencapai ${tex.inline(String.raw`\mathbf{b} = x_1\mathbf{a}_1 + x_2\mathbf{a}_2`)}: satu ricihan, yang mengekalkan luas. Jadi segi empat selari pada <b>b</b> dan ${tex.inline(String.raw`\mathbf{a}_2`)}, yang luasnya ${tex.inline(String.raw`\det A_1(\mathbf{b})`)}, ialah ${tex.inline('x_1')} kali segi empat selari biru itu.</p>
      <p>Petua Cramer ialah alat yang baik untuk sistem 2 × 2 dan 3 × 3 dan untuk pembuktian: ia menunjukkan bagaimana penyelesaian berubah apabila unsur berubah. Bagi sistem besar, ia terlalu perlahan; komputer menurunkan baris. Apabila dikenakan pada lajur <i>I</i>, ia memberikan <b>rumus adjugat</b> ${tex.inline(String.raw`A^{-1} = \tfrac{1}{\det A}\operatorname{adj} A`)}, yang bagi 2 × 2 ialah petua biasa tukar-dan-negatifkan.</p>`,
    cam: cam('cramer', 12.5, { az: 4, dy: 0.9 }), lit: 'kB', look: {}, scene: 'cramer',
    fig: "x₁ sebagai nisbah luas",
  },
];

const mstr = X => `[[${X.map(r => r.map(x => g(x, 2)).join(', ')).join('], [')}]]`;
const vol = X => g(M.det3(X), 2);
export const PLATES = {
  oBox: { text: "Kubus unit yang dibawa oleh A: kotak pada tiga lajur A. Isi padunya bertambah daripada 1 kepada |det A| = 5.", facts: s => { const X = M.openAt(P('open', s)); return [["isi padu sekarang", vol(X)], ["det A", `${M.D3}`]]; } },
  oBoxCols: { text: "Imej e₁, e₂, e₃: lajur A ⟨2, 0, 1⟩, ⟨1, 2, 0⟩, ⟨0, 1, 1⟩ pada kekuatan penuh.", facts: () => [0, 1, 2].map(j => [`column ${j + 1}`, `⟨${M.col(A, j).join(', ')}⟩`]) },
  aPar: { text: "Segi empat selari pada ⟨3, 1⟩ dan ⟨1, 2⟩. Luasnya ialah 3·2 − 1·1 = 5.", facts: () => [['ad', '6'], ['bc', '1'], ['area', `${M.ARD}`]] },
  aCols: { text: "Dua lajur A: ⟨a, c⟩ dan ⟨b, d⟩.", facts: () => [["⟨a, c⟩", '⟨3, 1⟩'], ["⟨b, d⟩", '⟨1, 2⟩']] },
  aBox: { text: "Segi empat tepat yang memuatkan segi empat selari itu, (a + b) darab (c + d).", facts: () => [['size', `${M.BOX[0]} × ${M.BOX[1]}`], ['area', `${M.BOX[0] * M.BOX[1]}`]] },
  aCut: { text: "Apa yang terletak di luar segi empat selari: empat segi tiga dan dua segi empat sama, 7 unit persegi keseluruhannya.", facts: () => M.PIECES.map((p, k) => [`${p.kind === 'tri' ? 'triangle' : 'square'} ${k + 1}`, g(p.area)]) },
  cBox: { text: "Kotak pada lajur A, dengan lajur ketiga digantikan dengan a₃ + s·a₁. Condong sepanjang satu tepi mengekalkan tapak dan tinggi, maka isi padunya juga.", facts: s => [['volume', vol(M.cofAt(P('cof', s)))]] },
  cBoxCols: { text: "Lajur; lajur ketiga menggelongsor selari dengan lajur pertama.", facts: s => { const X = M.cofAt(P('cof', s)); return [["lajur ketiga", `⟨${M.col(X, 2).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  pGhost: { text: "Segi empat selari bagi [[3, 1], [1, 2]] sebelum sebarang operasi lajur.", facts: () => [['area', '5']] },
  pPar: { text: "Segi empat selari bagi matriks pada ketika ini.", facts: s => { const X = M.propsAt(P('props', s)); return [['matrix', mstr(X)], ['det', g(M.det2(X), 2)], ['step', M.propsStage(P('props', s))]]; } },
  pCols: { text: "Lajur pertama ⟨3, 1⟩ ditetapkan; lajur kedua diricih sehingga tegak, kemudian digandakan.", facts: s => { const X = M.propsAt(P('props', s)); return [["lajur 2", `⟨${M.col(X, 1).map(v => g(v, 2)).join(', ')}⟩`]]; } },
  mUnit: { text: "Segi empat sama unit, luas 1.", facts: () => [['area', '1']] },
  mSq: { text: "Segi empat sama unit di bawah B, kemudian di bawah A juga. Luasnya ialah hasil darab dua faktor regangan itu.", facts: s => [["luas kini", g(M.det2(M.prodAt(P('prod', s))), 2)], ["det B", `${M.det2(M.PB)}`], ["det AB", `${M.det2(M.PAB)}`]] },
  rGhost: { text: "Bendera sebelum ini: dibaca dari kiri ke kanan, tiang di sebelah kiri.", facts: () => [['det', '1']] },
  rFlag: { text: "Bendera di bawah [[1 − 2t, 0], [0, 1]]. Pada t = ½ ia ialah satu garis (det 0); pada t = 1 ia ialah imej cermin (det −1).", facts: s => [['det', g(M.det2(M.orientAt(P('orient', s))), 2)]] },
  rCols: { text: "Lajur pertama bergerak daripada ⟨1, 0⟩ melalui ⟨0, 0⟩ ke ⟨−1, 0⟩: arah putaran daripadanya ke lajur kedua bertukar daripada lawan arah jam kepada ikut arah jam.", facts: s => [["lajur 1", `⟨${g(M.orientAt(P('orient', s))[0][0], 2)}, 0⟩`]] },
  kA: { text: "Segi empat selari pada lajur A, luas det A = 5.", facts: () => [['a₁', '⟨2, 1⟩'], ['a₂', '⟨1, 3⟩'], ['area', `${M.CD}`]] },
  kB: { text: "Sisi pertamanya diregangkan kepada x₁a₁ = 2a₁, kemudian digelongsorkan sepanjang a₂ ke b. Regangan menggandakan luas; gelongsor mengekalkannya.", facts: s => { const v = M.cramerSide(P('cramer', s)); return [["sisi pertama", `⟨${v.map(x => g(x, 2)).join(', ')}⟩`], ['area', g(M.det2([[v[0], M.CA[0][1]], [v[1], M.CA[1][1]]]), 2)]]; } },
  kb: { text: "b = 2a₁ + a₂: sebelah kanan sistem itu.", facts: () => [['x₁', `${M.CX[0]}`], ['x₂', `${M.CX[1]}`]] },
  kCols: { text: "a₂, tepi yang dikongsi oleh kedua-dua segi empat selari.", facts: () => [['a₂', '⟨1, 3⟩']] },
};
