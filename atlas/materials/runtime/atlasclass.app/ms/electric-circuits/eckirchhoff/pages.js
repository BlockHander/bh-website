// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const L = M.LAD;

export const PAGES = [
  {
    kicker: "Bab 2", title: "Hukum Kirchhoff", sub: "arus pada nod, voltan mengelilingi gelung",
    body: `
      <p class="lede">Hukum Ohm memerihalkan satu unsur. Dua hukum dari tahun 1845, oleh Gustav Kirchhoff, memerihalkan cara unsur disambungkan: cas tidak longgok pada simpang, dan tenaga tidak diperoleh apabila mengelilingi laluan tertutup.</p>
      <p>Rajah ialah litar yang sentiasa dirujuk dalam bab ini, <b>tangga</b>: sumber ${L.V} V, kemudian ${L.R1} Ω secara siri, kemudian ${L.R2} Ω ke bawah ke bumi, ${L.R3} Ω merentasi, dan ${L.R4} Ω ke bawah. Voltan nodnya, dalam warna biru, ialah ${g(M.V1)}, ${g(M.V2)} dan ${g(M.V3)} V. Bahagian lain bab ini menunjukkan cara mencarinya.</p>
      <ul class="rules">
        <li><b>nod, cabang dan gelung</b>: kosa katanya;</li>
        <li><b>hukum arus Kirchhoff</b> (KCL) dan <b>hukum voltan</b> (KVL);</li>
        <li>perintang <b>siri</b> dan <b>selari</b>, serta <b>pembahagi voltan</b> dan <b>pembahagi arus</b>;</li>
        <li>mengurangkan rangkaian kepada satu <b>rintangan setara</b>, dan penjelmaan <b>Δ–Y</b> untuk rangkaian yang bukan siri mahupun selari.</li>
      </ul>`,
    cam: cam('open', 15, { az: -8, el: 4 }), lit: 'opLadder', look: {}, scene: 'open',
    fig: "Litar tangga",
  },
  {
    kicker: '2.1', title: "Nod, cabang dan gelung", sub: "istilah bagi cara litar disambungkan",
    body: `
      <p class="lede"><b>Cabang</b> ialah satu unsur dua terminal. <b>Nod</b> ialah titik tempat cabang bersambung; semua yang disambung oleh dawai unggul ialah satu nod, sepanjang mana pun dawai itu. <b>Gelung</b> ialah mana-mana laluan tertutup yang tidak melalui sesuatu nod dua kali.</p>
      <p>Tangga itu mempunyai <i>b</i> = ${M.COUNT.b} cabang (sumber dan empat perintang) dan <i>n</i> = ${M.COUNT.n} nod: 1, 2, 3 dan wayar bawah, yang kesemuanya satu nod. Nod bawah dipilih sebagai <b>bumi</b>, rujukan pada 0 V.</p>
      <p>Tidak setiap gelung memberikan maklumat baharu. Bilangan gelung <b>tak bersandar</b> ialah</p>
      <div class="eq">${tex(String.raw`l = b - n + 1 = ${M.COUNT.b} - ${M.COUNT.n} + 1 = ${M.LOOPS}`)}</div>
      <p>Dalam litar satah (litar yang dilukis tanpa wayar bersilang), gelung tak bersandar boleh diambil sebagai <b>mesh</b>, iaitu tingkap kosong pada lukisan: di sini dua gelung biru. Gelung luar mengelilingi seluruh tangga ialah gelung ketiga, tetapi ia hasil tambah kedua-dua mesh.</p>
      <p>Maka tangga itu mempunyai ${M.COUNT.n - 1} persamaan nod tak bersandar (satu bagi setiap nod kecuali rujukan) dan ${M.LOOPS} persamaan gelung tak bersandar: ${M.COUNT.b} kesemuanya, satu bagi setiap satu daripada ${M.COUNT.b} arus cabang yang tak diketahui.</p>`,
    cam: cam('nodes', 15, { az: 6 }), lit: 'ndNodes', look: {}, scene: 'nodes',
    fig: "Nod, cabang dan meshnya",
  },
  {
    kicker: '2.2', title: "Hukum arus Kirchhoff", sub: "apa yang mengalir masuk ke nod mengalir keluar",
    body: `
      <p class="lede"><b>KCL:</b> hasil tambah aljabar arus yang meninggalkan mana-mana nod ialah sifar. Setara dengannya, arus masuk sama dengan arus keluar.</p>
      <div class="eq">${tex(String.raw`\sum_{k} i_k = 0`)}</div>
      <p>Ia berlaku kerana cas terabadi dan nod tidak boleh menyimpannya. Dengan menganggap arus yang meninggalkan sebagai positif dan yang memasuki sebagai negatif, pada nod 2 tangga:</p>
      <div class="eq">${tex(String.raw`-${g(M.I1)} + ${g(M.I2)} + ${g(M.I3)} = 0`)}</div>
      <p>Arus ${g(M.I1)} A yang melalui ${L.R1} Ω berpecah: ${g(M.I2)} A ke bawah melalui ${L.R2} Ω dan ${g(M.I3)} A terus melalui ${L.R3} Ω. Dalam rajah, aliran cas dalam melalui ${L.R2} Ω dan aliran luar melalui ${L.R3} dan ${L.R4} Ω; kedua-duanya berkongsi sumber dan ${L.R1} Ω.</p>
      <p>KCL juga berlaku untuk mana-mana permukaan tertutup yang dilukis mengelilingi sebahagian litar (<b>supernod</b>): apa-apa yang merentasi sempadan berjumlah sifar. Mengelilingi nod 2 dan 3 bersama, ${g(M.I1)} A memasuki dan ${g(M.I2)} + ${g(M.I3)} A meninggalkan melalui ${L.R2} dan ${L.R4} Ω.</p>
      <p>Dua akibat: unsur secara <b>siri</b> (satu demi satu, tanpa apa-apa lagi pada nod di antaranya) membawa arus yang sama; dan sumber arus tidak boleh diletakkan secara siri dengan litar terbuka.</p>`,
    cam: cam('kcl', 15, { az: -6 }), lit: 'kclNode', look: {}, scene: 'kcl',
    fig: "Arus bertemu pada nod 2",
  },
  {
    kicker: '2.3', title: "Hukum voltan Kirchhoff", sub: "mengelilingi mana-mana gelung, voltan berjumlah sifar",
    body: `
      <p class="lede"><b>KVL:</b> hasil tambah aljabar voltan mengelilingi mana-mana gelung tertutup ialah sifar.</p>
      <div class="eq">${tex(String.raw`\sum_{k} v_k = 0`)}</div>
      <p>Ia berlaku kerana voltan ialah beza keupayaan: berjalan mengelilingi gelung dan anda berakhir di tempat anda bermula, pada keupayaan yang sama. Graf menjejaki keupayaan apabila pejalan biru bergerak ikut arah jam mengelilingi gelung luar: naik ${L.V} V melalui sumber, kemudian turun melalui setiap perintang.</p>
      <div class="eq">${tex(String.raw`-${L.V} + ${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} = 0`)}</div>
      <p>Susut setiap perintang ialah <i>iR</i>: ${g(M.I1)} A × ${L.R1} Ω = ${g(M.V1 - M.V2)} V, ${g(M.I3)} A × ${L.R3} Ω = ${g(M.V2 - M.V3)} V dan ${g(M.I3)} A × ${L.R4} Ω = ${g(M.V3)} V. Dawai unggul tidak menambah apa-apa: graf mendatar di sepanjangnya.</p>
      <p>Petua tanda memastikan hasil tambah tepat: semasa mengelilingi, tambah voltan apabila anda memasuki terminal − dan keluar melalui + (kenaikan), dan tolak apabila anda memasuki + dahulu (susutan). Kedua-dua arah mengelilingi gelung memberikan persamaan yang sama, dinegatifkan.</p>
      <p>Dua akibat: unsur secara <b>selari</b> (disambung antara dua nod yang sama) mempunyai voltan yang sama; dan sumber voltan tidak boleh diletakkan merentasi litar pintas.</p>`,
    cam: cam('kvl', 24, { az: 6, dx: -0.2 }), lit: 'kvlCurve', look: {}, scene: 'kvl',
    fig: "Berjalan mengelilingi gelung luar",
  },
  {
    kicker: '2.4', title: "Perintang siri dan pembahagi voltan", sub: "satu arus, voltan dikongsi",
    body: `
      <p class="lede">Perintang secara siri membawa satu arus <i>i</i>, maka KVL memberikan <i>v</i> = <i>iR</i><sub>1</sub> + <i>iR</i><sub>2</sub> + ⋯: ia bertindak sebagai satu perintang sebesar</p>
      <div class="eq">${tex(String.raw`R_{\text{eq}} = R_1 + R_2 + \cdots + R_N`)}</div>
      <p>Voltan sumber dikongsi secara berkadar dengan rintangan. Merentasi <i>R</i><sub>2</sub>:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{R_2}{R_1 + R_2}\,v_s`)}</div>
      <p>Ini ialah <b>pembahagi voltan</b>, salah satu hasil yang paling banyak digunakan dalam elektronik. Dengan <i>v<sub>s</sub></i> = ${M.DIV.V} V, <i>R</i><sub>1</sub> = ${M.DIV.R1} kΩ dan <i>R</i><sub>2</sub> = ${M.DIV.R2} kΩ:</p>
      <div class="eq">${tex(String.raw`v_{\text{out}} = \frac{${M.DIV.R2}}{${M.DIV.R1} + ${M.DIV.R2}}(${M.DIV.V}) = ${g(M.VOUT)}\ \text{V}`)}</div>
      <p>Dalam rajah <i>R</i><sub>2</sub> disapu daripada ${g(0.25)} hingga 10 kΩ. <i>v</i><sub>out</sub> ialah separuh daripada sumber apabila <i>R</i><sub>2</sub> = <i>R</i><sub>1</sub>, dan menghampiri keseluruhannya apabila <i>R</i><sub>2</sub> bertambah. Potensiometer (perintang dengan sesentuh gelongsor) ialah pembahagi yang nisbahnya ditetapkan dengan tangan.</p>
      <p>Rumus ini menganggap tiada apa-apa yang menarik arus daripada output. Beban merentasi <i>R</i><sub>2</sub> adalah selari dengannya dan merendahkan <i>v</i><sub>out</sub>; Bab 4 menunjukkan cara mengambil kira perkara itu.</p>`,
    cam: cam('divider', 23, { az: -6 }), lit: 'dvCurve', look: {}, scene: 'divider',
    fig: "Pembahagi dan outputnya",
  },
  {
    kicker: '2.5', title: "Perintang selari dan pembahagi arus", sub: "satu voltan, arus dikongsi",
    body: `
      <p class="lede">Perintang secara selari berkongsi satu voltan <i>v</i>, maka KCL memberikan <i>i</i> = <i>v</i>/<i>R</i><sub>1</sub> + <i>v</i>/<i>R</i><sub>2</sub> + ⋯. Konduktans bertambah:</p>
      <div class="eq">${tex(String.raw`\frac{1}{R_{\text{eq}}} = \frac{1}{R_1} + \frac{1}{R_2} + \cdots \qquad R_1 \parallel R_2 = \frac{R_1R_2}{R_1 + R_2}`)}</div>
      <p>Nilai setara sentiasa lebih kecil daripada perintang terkecil dalam kumpulan itu. Arus masuk dikongsi secara berkadar dengan <b>konduktans</b>, maka perintang yang lebih kecil mengambil bahagian yang lebih besar. Bagi dua perintang:</p>
      <div class="eq">${tex(String.raw`i_1 = \frac{R_2}{R_1 + R_2}\,i \qquad i_2 = \frac{R_1}{R_1 + R_2}\,i`)}</div>
      <p>Perhatikan silangnya: <i>i</i><sub>1</sub> mempunyai <i>R</i><sub>2</sub> di atas. Dalam rajah, ${M.CDIV.I} A memasuki ${M.CDIV.Ra} Ω ∥ ${M.CDIV.Rb} Ω = ${g(M.CDIV_REQ)} Ω, maka voltannya ialah ${g(M.CDIV_V)} V dan</p>
      <div class="eq">${tex(String.raw`i_{${M.CDIV.Ra}\Omega} = \frac{${M.CDIV.Rb}}{${M.CDIV.Ra} + ${M.CDIV.Rb}}(${M.CDIV.I}) = ${g(M.IA)}\ \text{A} \qquad i_{${M.CDIV.Rb}\Omega} = ${g(M.IB)}\ \text{A}`)}</div>
      <p>Konduktans dua kali ganda, arus dua kali ganda: aliran cas merah bergerak dua kali lebih laju daripada yang biru.</p>`,
    cam: cam('cdivider', 15, { az: 6 }), lit: 'cdA', look: {}, scene: 'cdivider',
    fig: "Pembahagi arus",
  },
  {
    kicker: '2.6', title: "Rintangan setara", sub: "mengurangkan rangkaian siri–selari",
    body: `
      <p class="lede">Rangkaian yang dibina hanya daripada gabungan siri dan selari boleh diringkaskan, satu langkah demi satu langkah, menjadi satu perintang. Bermula dari hujung yang paling jauh daripada sumber.</p>
      <ol class="rules">
        <li><i>R</i><sub>3</sub> dan <i>R</i><sub>4</sub> membawa arus yang sama: siri, ${L.R3} + ${L.R4} = ${M.R34} Ω.</li>
        <li>${M.R34} Ω itu dan <i>R</i><sub>2</sub> berkongsi nod 2 dan bumi: selari, ${L.R2} ∥ ${M.R34} = ${g(M.R234)} Ω.</li>
        <li>Itu dan <i>R</i><sub>1</sub>: siri, ${L.R1} + ${g(M.R234)} = <b>${g(M.REQ)} Ω</b>.</li>
      </ol>
      <p>Sumber melihat ${g(M.REQ)} Ω, maka ia membekalkan ${L.V}/${g(M.REQ)} = ${g(M.I1)} A. Kini kembangkan semula, menggunakan pembahagi:</p>
      <ul class="rules">
        <li>nod 2 berada pada ${g(M.I1)} × ${g(M.R234)} = ${g(M.V2)} V (atau melalui pembahagi, ${L.V} × ${g(M.R234)}/${g(M.REQ)});</li>
        <li>pembahagi arus membahagikan ${g(M.I1)} A kepada ${g(M.I2)} A melalui ${L.R2} Ω dan ${g(M.I3)} A melalui ${L.R3} dan ${L.R4} Ω;</li>
        <li>nod 3 berada pada ${g(M.I3)} × ${L.R4} = ${g(M.V3)} V.</li>
      </ul>
      <p>Ini ialah nombor yang disemak oleh KCL dan KVL pada halaman sebelumnya. Apabila rangkaian tidak boleh dikurangkan dengan cara ini (jambatan, misalnya), gunakan penjelmaan Δ–Y pada halaman seterusnya, atau kaedah sistematik Bab 3.</p>`,
    cam: cam('reduce', 26, { az: -4 }), lit: 'rdEq', look: {}, scene: 'reduce',
    fig: "Tangga, dikurangkan dalam tiga langkah",
  },
  {
    kicker: '2.7', title: "Penjelmaan delta–wai", sub: "apabila perintang bukan siri dan bukan selari",
    body: `
      <p class="lede">Tiga perintang yang disambung dalam segi tiga (<b>Δ</b>, atau pi) antara nod a, b dan c boleh diganti dengan tiga perintang yang disambung pada titik tengah (<b>Y</b>, atau tee) tanpa mengubah apa-apa yang dilihat dari nod-nod itu.</p>
      <p>Namakan setiap perintang Δ mengikut nod yang dihadapinya: <i>R<sub>a</sub></i> terletak antara b dan c. Kemudian setiap lengan Y ialah hasil darab dua perintang Δ di sebelah nodnya dibahagi hasil tambah ketiga-tiganya:</p>
      <div class="eq">${tex(String.raw`R_1 = \frac{R_bR_c}{R_a + R_b + R_c} \quad R_2 = \frac{R_cR_a}{R_a + R_b + R_c} \quad R_3 = \frac{R_aR_b}{R_a + R_b + R_c}`)}</div>
      <p>Bagi Δ ${M.DELTA.Ra}, ${M.DELTA.Rb} dan ${M.DELTA.Rc} Ω (hasil tambah ${M.DELTA.Ra + M.DELTA.Rb + M.DELTA.Rc} Ω): <i>R</i><sub>1</sub> = ${g(M.Y.R1)}, <i>R</i><sub>2</sub> = ${g(M.Y.R2)}, <i>R</i><sub>3</sub> = ${g(M.Y.R3)} Ω.</p>
      <p>Semaknya dari a dan b. Dalam Δ, <i>R<sub>c</sub></i> selari dengan <i>R<sub>a</sub></i> + <i>R<sub>b</sub></i>: ${M.DELTA.Rc} ∥ ${M.DELTA.Ra + M.DELTA.Rb} = ${g(M.RAB_DELTA)} Ω. Dalam Y, <i>R</i><sub>1</sub> + <i>R</i><sub>2</sub> = ${g(M.RAB_Y)} Ω. Sama.</p>
      <p>Sebaliknya, Y ke Δ, membahagi: setiap perintang Δ ialah hasil tambah hasil darab berpasangan lengan Y dibahagi lengan Y yang bertentangan dengannya, ${tex.inline(String.raw`R_a = (R_1R_2 + R_2R_3 + R_3R_1)/R_1`)}. Rangkaian seimbang paling mudah: Δ tiga perintang <i>R</i> yang sama ialah Y <i>R</i>/3 (${M.EQUAL.R} Ω menjadi ${M.EQUAL.Y} Ω).</p>
      <p>Penjelmaan ini membuka kunci litar jambatan, seperti jambatan Wheatstone yang digunakan untuk mengukur rintangan yang tidak diketahui: gantikan satu Δ di dalamnya dengan Y dan rangkaian menjadi siri–selari.</p>`,
    cam: cam('deltay', 23, { az: 5 }), lit: 'dyY', look: {}, scene: 'deltay',
    fig: "Δ dan Y setaranya",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opLadder: { text: "Satu sumber dan empat perintang. Biru: voltan setiap nod di atas bumi.", facts: () => [["nod 1", `${g(M.V1)} V`], ["nod 2", `${g(M.V2)} V`], ["nod 3", `${g(M.V3)} V`]] },
  ndBranches: { text: "Setiap unsur ialah satu cabang: sumber dan empat perintang.", facts: () => [["cabang b", `${M.COUNT.b}`]] },
  ndNodes: { text: "Titik merah menandakan nod. Dua yang di bawah berada pada satu wayar, maka ia satu nod: bumi.", facts: () => [["nod n", `${M.COUNT.n}`], ["persamaan KCL", `${M.COUNT.n - 1}`]] },
  ndLoops: { text: "Dua mesh. Persamaan KVL keduanya tak bersandar; persamaan mana-mana gelung lain ialah hasil tambahnya.", facts: () => [["b − n + 1", `${M.LOOPS}`]] },
  kclLadder: { text: "Dua aliran cas: yang dalam melalui R₂, yang luar melalui R₃ dan R₄.", facts: () => [["melalui R₁", `${g(M.I1)} A`]] },
  kclNode: { text: "Nod 2. Apa yang tiba melalui R₁ meninggalkan melalui R₂ dan R₃.", facts: () => [['in', `${g(M.I1)} A`], ['out', `${g(M.I2)} + ${g(M.I3)} A`], ["jumlah yang meninggalkan", '0']] },
  kclArrows: { text: "Arah rujukan bagi tiga arus pada nod 2.", facts: () => [['i₁', `${g(M.I1)} A`], ['i₂', `${g(M.I2)} A`], ['i₃', `${g(M.I3)} A`]] },
  kvlLadder: { text: "Gelung luar: melalui sumber, R₁, R₃ dan R₄.", facts: () => [['drops', `${g(M.V1 - M.V2)} + ${g(M.V2 - M.V3)} + ${g(M.V3)} V`], ['source', `${L.V} V`]] },
  kvlWalker: { text: "Pejalan bergerak ikut arah jam mengelilingi gelung luar sekali setiap larian.", facts: s => [["keupayaan di sini", `${r(M.walkV(M.walkS(s.c)))} V`]] },
  kvlCurve: { text: "Keupayaan terhadap jarak yang dilalui: naik melalui sumber, turun melalui setiap perintang, mendatar di sepanjang wayar. Ia berakhir di tempat ia bermula.", facts: () => [['rise', `${L.V} V`], ["jumlah susut", `${g(M.V1)} V`]] },
  kvlNow: { text: "Keupayaan pejalan, di atas bumi.", facts: s => [['potential', `${r(M.walkV(M.walkS(s.c)))} V`]] },
  dvSrc: { text: "Sumber merentasi pasangan siri.", facts: () => [['v_s', `${M.DIV.V} V`]] },
  dvR1: { text: "Perintang tetap.", facts: () => [['R₁', `${M.DIV.R1} kΩ`]] },
  dvR2: { text: "Perintang yang disapu. Bahagiannya daripada 24 V ialah R₂/(R₁ + R₂).", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  dvOut: { text: "Terminal output, merentasi R₂. Tiada apa-apa disambungkan, maka tiada arus ditarik.", facts: s => [['v_out', `${r(M.vout(M.r2(s.c)))} V`]] },
  dvCurve: { text: "v_out terhadap R₂. Separuh sumber pada R₂ = R₁; ia tidak pernah mencapai 24 V.", facts: s => { const x = M.r2(s.c); return [['R₂', `${r(x)} kΩ`], ['v_out', `${r(M.vout(x))} V`]]; } },
  cdSrc: { text: "Sumber arus unggul: 6 A, walau apa pun voltannya.", facts: () => [['i', `${M.CDIV.I} A`], ["v merentasinya", `${g(M.CDIV_V)} V`]] },
  cdA: { text: "Perintang yang lebih kecil, maka bahagian yang lebih besar.", facts: () => [['R', `${M.CDIV.Ra} Ω`], ['i', `${g(M.IA)} A`]] },
  cdB: { text: "Rintangan dua kali ganda, arus separuh.", facts: () => [['R', `${M.CDIV.Rb} Ω`], ['i', `${g(M.IB)} A`]] },
  cdWires: { text: "Kedua-dua perintang berada antara dua nod yang sama.", facts: () => [['v', `${g(M.CDIV_V)} V`], ['R_eq', `${g(M.CDIV_REQ)} Ω`]] },
  rdFull: { text: "Peringkat 1: tangga seperti yang dibina.", facts: () => [["R₁ … R₄", `${L.R1}, ${L.R2}, ${L.R3}, ${L.R4} Ω`]] },
  rdSeries: { text: "Peringkat 2: R₃ dan R₄ secara siri.", facts: () => [["R₃ + R₄", `${M.R34} Ω`]] },
  rdPar: { text: "Peringkat 3: itu secara selari dengan R₂.", facts: () => [[`${L.R2} ∥ ${M.R34}`, `${g(M.R234)} Ω`]] },
  rdEq: { text: "Peringkat 4: satu perintang. Sumber melihat R_eq dan membekalkan V/R_eq.", facts: () => [['R_eq', `${g(M.REQ)} Ω`], ['i', `${g(M.I1)} A`]] },
  dyDelta: { text: "Δ: setiap perintang dinamakan mengikut nod yang bertentangan dengannya.", facts: () => [['R_a', `${M.DELTA.Ra} Ω`], ['R_b', `${M.DELTA.Rb} Ω`], ['R_c', `${M.DELTA.Rc} Ω`]] },
  dyY: { text: "Y setara. Setiap lengan ialah hasil darab dua perintang Δ di sebelah nodnya, dibahagi hasil tambah.", facts: () => [['R₁', `${g(M.Y.R1)} Ω`], ['R₂', `${g(M.Y.R2)} Ω`], ['R₃', `${g(M.Y.R3)} Ω`]] },
  dyNodes: { text: "Tiga terminal. Antara mana-mana dua, Δ dan Y mengukur nilai yang sama.", facts: () => [["R_ab (Δ)", `${g(M.RAB_DELTA)} Ω`], ["R_ab (Y)", `${g(M.RAB_Y)} Ω`]] },
};
