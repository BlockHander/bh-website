// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const { SP, ST, TH, DS } = M;

export const PAGES = [
  {
    kicker: "Bab 4", title: "Teorem litar", sub: "superposisi, Thévenin, Norton dan kuasa maksimum",
    body: `
      <p class="lede">Selalunya hanya satu bahagian litar yang penting: beban di hujungnya, peranti yang disambungkan kepadanya. Teorem litar membolehkan anda menggantikan segala yang lain dengan sesuatu yang jauh lebih ringkas yang berkelakuan sama pada terminal.</p>
      <p>Di sebelah kiri, sumber ${TH.Vs} V dan tiga perintang memacu beban melalui terminal a dan b. Di sebelah kanan, sumber ${g(M.VTH)} V di belakang satu perintang ${g(M.RTH)} Ω. Sambungkan beban ${M.RL_EX} Ω yang sama kepada mana-mana satu dan ia mendapat ${g(M.iLoad(M.RL_EX))} A yang sama: dari terminal, kedua-duanya tidak dapat dibezakan. Yang di sebelah kanan ialah <b>setara Thévenin</b> bagi yang di sebelah kiri.</p>
      <p>Semua ini bersandar pada <b>kelinearan</b>. Litar yang dibina daripada perintang, sumber bersandar linear dan sumber tak bersandar mempunyai keluaran yang linear terhadap sumbernya, dan itu memberikan:</p>
      <ul class="rules">
        <li><b>superposisi</b>: cari kesan setiap sumber secara bersendirian, kemudian tambahkan;</li>
        <li><b>penjelmaan sumber</b>: tukar sumber voltan dan perintang siri kepada sumber arus dan perintang selari;</li>
        <li><b>teorem Thévenin</b> dan <b>teorem Norton</b>: mana-mana rangkaian dua terminal yang linear ialah satu sumber dan satu perintang;</li>
        <li><b>pemindahan kuasa maksimum</b>: beban yang mendapat kuasa paling banyak daripada rangkaian.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4 }), lit: 'opThev', look: {}, scene: 'open',
    fig: "Sebuah rangkaian dan setaranya",
  },
  {
    kicker: '4.1', title: "Superposisi", sub: "satu sumber pada satu masa",
    body: `
      <p class="lede">Dalam litar linear, mana-mana voltan atau arus ialah hasil tambah sumbangan setiap sumber tak bersandar yang bertindak secara bersendirian.</p>
      <p>Untuk membiarkan satu sumber bertindak sendirian, <b>matikan</b> yang lain: sumber voltan yang ditetapkan pada 0 V ialah <b>litar pintas</b>; sumber arus yang ditetapkan pada 0 A ialah <b>litar terbuka</b>. Sumber bersandar tidak pernah dimatikan; ia kekal, dikawal oleh apa-apa yang menjadi sandarannya.</p>
      <p>Litar ini mempunyai sumber ${SP.Vs} V dan sumber ${SP.Is} A. Bagi voltan <i>v</i> merentasi ${SP.R2} Ω:</p>
      <ul class="rules">
        <li>${SP.Vs} V sahaja (sumber ${SP.Is} A dibuka): pembahagi, <i>v</i>′ = ${SP.Vs} × ${SP.R2}/(${SP.R1} + ${SP.R2}) = ${g(M.V_VS)} V;</li>
        <li>${SP.Is} A sahaja (sumber ${SP.Vs} V dipintaskan): ${SP.Is} A ke dalam ${SP.R1} ∥ ${SP.R2} = ${g(SP.R1 * SP.R2 / (SP.R1 + SP.R2))} Ω, jadi <i>v</i>″ = ${g(M.V_IS)} V;</li>
        <li>bersama: <i>v</i> = ${g(M.V_VS)} + ${g(M.V_IS)} = <b>${g(M.V_BOTH)} V</b>.</li>
      </ul>
      <p>Semak dengan analisis nod: ${tex.inline(String.raw`\frac{v - ${SP.Vs}}{${SP.R1}} + \frac{v}{${SP.R2}} = ${SP.Is}`)} memberikan <i>v</i> = ${g(M.V_BOTH)} V.</p>
      <p><b>Kuasa tidak boleh disuperposisikan.</b> Ia bergantung pada kuasa dua voltan atau arus. Perintang ${SP.R2} Ω menyerap ${g(M.V_BOTH)}²/${SP.R2} = ${g(M.P_BOTH, 1)} W, bukan ${g(M.V_VS)}²/${SP.R2} + ${g(M.V_IS)}²/${SP.R2} = ${g(M.P_PARTS, 1)} W. Tambahkan voltan atau arus dahulu, kemudian cari kuasa.</p>
      <p>Superposisi berguna apabila sumbernya berlainan jenis: pincang arus terus tambah isyarat kecil dalam penguat, atau sumber pada frekuensi yang berbeza (Bab 8).</p>`,
    cam: cam('superpos', 22, { az: 5 }), lit: 'spBoth', look: {}, scene: 'superpos',
    fig: "Setiap sumber bersendirian, kemudian kedua-duanya",
  },
  {
    kicker: '4.2', title: "Penjelmaan sumber", sub: "sumber voltan siri ⇄ sumber arus selari",
    body: `
      <p class="lede">Sumber voltan <i>v<sub>s</sub></i> secara siri dengan perintang <i>R</i> boleh digantikan dengan sumber arus <i>i<sub>s</sub></i> = <i>v<sub>s</sub></i>/<i>R</i> secara selari dengan <i>R</i> yang sama, dan sebaliknya. Tiada apa di luar yang dapat membezakannya.</p>
      <p>Sebabnya: sambungkan mana-mana beban <i>R<sub>L</sub></i>. Di sebelah kiri voltan beban ialah pembahagi, ${tex.inline(String.raw`v_s\frac{R_L}{R + R_L}`)}. Di sebelah kanan ia ialah ${tex.inline(String.raw`i_s\,(R \parallel R_L) = \frac{v_s}{R}\cdot\frac{RR_L}{R + R_L}`)}, sama sahaja. Dalam rajah, ${ST.Vs} V di belakang ${ST.R} Ω menjadi ${g(M.ST_I)} A di sebelah ${ST.R} Ω; pada <i>R<sub>L</sub></i> = 3 Ω kedua-duanya memberikan ${g(M.vLoadV(3))} V.</p>
      <p>Perkara yang perlu diperhatikan:</p>
      <ul class="rules">
        <li>anak panah sumber arus menunjuk ke arah terminal + sumber voltan;</li>
        <li>kesetaraan itu berlaku untuk apa yang di luar; di dalam, kedua-duanya melesapkan kuasa yang berbeza (tanpa apa-apa disambungkan, litar kiri tidak melesapkan apa-apa, litar kanan melesapkan ${g(M.ST_I ** 2 * ST.R)} W dalam perintangnya);</li>
        <li>sumber unggul tanpa perintang (<i>R</i> = 0 atau ∞) tidak boleh dijelmakan.</li>
      </ul>
      <p>Penjelmaan berulang boleh meruntuhkan tangga sumber dan perintang menjadi satu sumber, selalunya lebih cepat daripada menulis persamaan nod.</p>`,
    cam: cam('transform', 21, { az: -5 }), lit: 'stLoad', look: {}, scene: 'transform',
    fig: "Dua sumber setara",
  },
  {
    kicker: '4.3', title: "Teorem Thévenin", sub: "mana-mana rangkaian linear ialah sumber di belakang perintang",
    body: `
      <p class="lede">Dilihat dari dua terminal, mana-mana rangkaian linear setara dengan sumber voltan <i>V</i><sub>Th</sub> secara siri dengan perintang <i>R</i><sub>Th</sub> (Léon Charles Thévenin, 1883).</p>
      <ul class="rules">
        <li><b><i>V</i><sub>Th</sub></b> ialah <b>voltan litar terbuka</b> pada terminal. Tanpa apa-apa disambungkan, tiada arus mengalir dalam ${TH.R3} Ω, jadi <i>V</i><sub>Th</sub> ialah voltan pembahagi: ${TH.Vs} × ${TH.R2}/(${TH.R1} + ${TH.R2}) = <b>${g(M.VTH)} V</b>.</li>
        <li><b><i>R</i><sub>Th</sub></b> ialah rintangan yang dilihat pada terminal dengan setiap sumber tak bersandar dimatikan. Pintaskan sumber ${TH.Vs} V: ${TH.R1} ∥ ${TH.R2} + ${TH.R3} = <b>${g(M.RTH_DIRECT)} Ω</b>.</li>
      </ul>
      <p>Ukuran ketiga mengaitkan kedua-duanya: pintaskan terminal dan <b>arus litar pintas</b> <i>i</i><sub>sc</sub> = ${g(M.ISC)} A mengalir, jadi <i>R</i><sub>Th</sub> = <i>V</i><sub>Th</sub>/<i>i</i><sub>sc</sub> = ${g(M.VTH)}/${g(M.ISC)} = ${g(M.RTH)} Ω. Mana-mana dua daripada ketiga-tiganya memberikan yang ketiga.</p>
      <p>Graf menunjukkan mengapa satu sumber dan satu perintang sudah memadai. Apa-apa beban yang disambungkan, voltan dan arus terminal terletak pada satu garis lurus, ${tex.inline(String.raw`v_{ab} = ${g(M.VTH)} - ${g(M.RTH)}\,i`)}, dari titik litar terbuka ke titik litar pintas. Rangkaian linear hanya dapat menghasilkan garis lurus, dan garis lurus mempunyai dua nombor: pintasannya (<i>V</i><sub>Th</sub>) dan kecerunannya (−<i>R</i><sub>Th</sub>). Beban menetapkan titik kendalian, iaitu tempat garisnya sendiri <i>v</i> = <i>R<sub>L</sub>i</i> bersilang.</p>
      <p>Dengan beban ${M.RL_EX} Ω: <i>i</i> = ${g(M.VTH)}/(${g(M.RTH)} + ${M.RL_EX}) = ${g(M.iLoad(M.RL_EX))} A, tanpa menyelesaikan rangkaian itu semula.</p>`,
    cam: cam('thevenin', 25, { az: 6 }), lit: 'thLine', look: {}, scene: 'thevenin',
    fig: "Sebuah rangkaian dan garis terminalnya",
  },
  {
    kicker: '4.4', title: "Teorem Norton", sub: "atau sumber arus di sebelah perintang",
    body: `
      <p class="lede">Rangkaian yang sama juga ialah sumber arus <i>i</i><sub>N</sub> secara selari dengan perintang <i>R</i><sub>N</sub> (Edward Norton, 1926). Ia ialah penjelmaan sumber bagi setara Thévenin:</p>
      <div class="eq">${tex(String.raw`i_N = i_{\text{sc}} = \frac{V_{\text{Th}}}{R_{\text{Th}}} = \frac{${g(M.VTH)}}{${g(M.RTH)}} = ${g(M.ISC)}\ \text{A} \qquad R_N = R_{\text{Th}} = ${g(M.RTH)}\ \Omega`)}</div>
      <p>Arus Norton ialah arus yang mengalir melalui litar pintas merentasi terminal. Dalam rajah, litar pintas merentasi setiap bentuk membawa ${g(M.ISC)} A. Dalam bentuk Thévenin ia dihadkan oleh perintang siri; dalam bentuk Norton, litar pintas mengambil semua arus sumber, dan tiada yang melalui ${g(M.RTH)} Ω di sebelahnya.</p>
      <p>Pilihan bergantung pada kemudahan. Thévenin sesuai untuk beban secara siri, dan pemikiran sumber voltan (bateri, keluaran penguat); Norton sesuai untuk beban secara selari, dan pemikiran sumber arus (pengumpul transistor, fotodiod).</p>
      <p>Untuk mencari salah satu, gunakan mana-mana dua daripada <i>v</i><sub>oc</sub>, <i>i</i><sub>sc</sub> dan <i>R</i><sub>Th</sub> yang paling mudah. Mematikan sumber hanya berfungsi apabila setiap sumber tak bersandar; halaman seterusnya mengendalikan sumber bersandar.</p>`,
    cam: cam('norton', 21, { az: -5 }), lit: 'noNorton', look: {}, scene: 'norton',
    fig: "Bentuk Thévenin dan Norton",
  },
  {
    kicker: '4.5', title: "Setara dengan sumber bersandar", sub: "kaedah sumber ujian",
    body: `
      <p class="lede">Sumber bersandar tidak boleh dimatikan, kerana nilainya terikat kepada bahagian litar yang lain. Untuk mencari <i>R</i><sub>Th</sub>, matikan hanya sumber tak bersandar, kemudian pacu terminal dengan <b>sumber ujian</b> dan ukur sambutannya:</p>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{v_T}{i_T}`)}</div>
      <p>Rangkaian dalam rajah ialah perintang ${DS.R} Ω dengan sumber arus terkawal arus di sebelahnya, yang menyuapkan ${DS.beta}<i>i<sub>x</sub></i> kembali ke terminal a. Kenakan <i>v<sub>T</sub></i> = ${DS.vT} V:</p>
      <ul class="rules">
        <li>perintang mengambil <i>i<sub>x</sub></i> = ${DS.vT}/${DS.R} = ${g(M.DS_IX, 3)} A;</li>
        <li>sumber bersandar membekalkan sendiri ${DS.beta}<i>i<sub>x</sub></i> = ${g(DS.beta * M.DS_IX, 3)} A daripadanya;</li>
        <li>sumber ujian membekalkan bakinya: <i>i<sub>T</sub></i> = ${g(M.DS_IX, 3)} − ${g(DS.beta * M.DS_IX, 3)} = ${g(M.DS_IT, 3)} A.</li>
      </ul>
      <div class="eq">${tex(String.raw`R_{\text{Th}} = \frac{${DS.vT}}{${g(M.DS_IT, 3)}} = ${g(M.DS_RTH)}\ \Omega`)}</div>
      <p>Perintang ${DS.R} Ω kelihatan seperti ${g(M.DS_RTH)} Ω dari luar: sumber bersandar melakukan separuh kerjanya. Suap balik melalui sumber bersandar boleh menjadikan rintangan kelihatan lebih besar, lebih kecil, atau malah negatif, dan beginilah penguat membentuk galangan yang dipersembahkannya. Tanpa sumber tak bersandar di dalam, <i>V</i><sub>Th</sub> = 0.</p>`,
    cam: cam('dependent', 15, { az: 6 }), lit: 'dsTest', look: {}, scene: 'dependent',
    fig: "Sumber ujian pada rangkaian bersandar",
  },
  {
    kicker: '4.6', title: "Pemindahan kuasa maksimum", sub: "beban yang mengambil paling banyak",
    body: `
      <p class="lede">Rangkaian dengan setara Thévenin <i>V</i><sub>Th</sub>, <i>R</i><sub>Th</sub> menyampaikan kepada beban <i>R<sub>L</sub></i></p>
      <div class="eq">${tex(String.raw`p_L = i^2R_L = \left(\frac{V_{\text{Th}}}{R_{\text{Th}} + R_L}\right)^2 R_L`)}</div>
      <p>Beban yang sangat kecil mendapat arus besar tetapi voltan kecil; beban yang sangat besar, voltan besar tetapi arus kecil. Di antara keduanya terdapat puncak. Menetapkan <i>dp<sub>L</sub></i>/<i>dR<sub>L</sub></i> = 0 memberikan</p>
      <div class="eq">${tex(String.raw`R_L = R_{\text{Th}} \qquad p_{\max} = \frac{V_{\text{Th}}^2}{4R_{\text{Th}}}`)}</div>
      <p>Bagi rangkaian dalam bab ini, beban yang mengambil paling banyak ialah <b>${g(M.RTH)} Ω</b>, dan ia mendapat ${g(M.VTH)}²/(4 × ${g(M.RTH)}) = <b>${g(M.PMAX)} W</b>. Pada kedua-dua sisinya kuasa menurun: ${g(M.pLoad(2), 2)} W pada 2 Ω, ${g(M.pLoad(32), 2)} W pada 32 Ω.</p>
      <p>Pada puncak, beban dan <i>R</i><sub>Th</sub> membawa arus yang sama dan rintangan yang sama, jadi kuasa mereka sama: hanya <b>separuh</b> daripada kuasa sumber sampai kepada beban. Pemadanan sesuai apabila isyarat lemah dan setiap mikrowatt bernilai (antena dan penerimanya, peringkat audio); ia tidak sesuai untuk penghantaran kuasa. Grid kuasa menjalankan bebannya pada rintangan yang jauh lebih tinggi daripada rintangan sumber, supaya kebanyakan kuasa sampai (kecekapan <i>R<sub>L</sub></i>/(<i>R</i><sub>Th</sub> + <i>R<sub>L</sub></i>), ${g(100 * M.eff(32), 1)}% pada 32 Ω di sini).</p>`,
    cam: cam('maxpower', 23, { az: -5 }), lit: 'mpCurve', look: {}, scene: 'maxpower',
    fig: "Kuasa beban melawan rintangan beban",
  },
];

const r = (x, n = 2) => f(x, n);
export const PLATES = {
  opNet: { text: "Rangkaian: satu sumber dan tiga perintang. Hanya terminal a dan b yang boleh dicapai.", facts: () => [["v litar terbuka", `${g(M.VTH)} V`], ["i litar pintas", `${g(M.ISC)} A`]] },
  opThev: { text: "Satu sumber dan satu perintang, dengan kelakuan terminal yang sama.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  opLoad: { text: "Beban yang sama pada setiap satu: arus yang sama mengalir.", facts: () => [['R_L', `${M.RL_EX} Ω`], ['i', `${g(M.iLoad(M.RL_EX))} A`]] },
  spBoth: { text: "Kedua-dua sumber bertindak.", facts: () => [['v', `${g(M.V_BOTH)} V`]] },
  spVs: { text: "Sumber voltan sahaja: sumber arus ialah litar terbuka.", facts: () => [['v′', `${g(M.V_VS)} V`]] },
  spIs: { text: "Sumber arus sahaja: sumber voltan ialah litar pintas.", facts: () => [['v″', `${g(M.V_IS)} V`]] },
  stSeries: { text: "Sumber voltan di belakang perintang siri.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  stParallel: { text: "Sumber yang dijelmakan: v_s/R di sebelah R yang sama.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadI(R))} V`]]; } },
  stLoad: { text: "Voltan beban sama pada kedua-dua sisi pada setiap R_L.", facts: s => { const R = M.loadT(s.c); return [['R_L', `${r(R)} Ω`], ['v_L', `${r(M.vLoadV(R))} V`]]; } },
  thNet: { text: "Rangkaian yang hendak diganti.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  thLoad: { text: "Beban, disapu daripada 0.6 hingga 60 Ω.", facts: s => { const R = M.loadTh(s.c); return [['R_L', `${r(R)} Ω`], ['i', `${r(M.iLoad(R))} A`]]; } },
  thLine: { text: "Setiap pasangan (i, v) terminal terletak pada garis ini. Pintasannya ialah V_Th, kecerunannya −R_Th.", facts: () => [["v pada i = 0", `${g(M.VTH)} V`], ["i pada v = 0", `${g(M.ISC)} A`]] },
  thOp: { text: "Garis beban bertemu garis terminal di sini.", facts: s => { const R = M.loadTh(s.c), i = M.iLoad(R); return [['i', `${r(i)} A`], ['v', `${r(M.vTerm(i))} V`]]; } },
  noThev: { text: "Bentuk Thévenin.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  noNorton: { text: "Bentuk Norton: sumber arus sama dengan arus litar pintas.", facts: () => [['i_N', `${g(M.ISC)} A`], ['R_N', `${g(M.RTH)} Ω`]] },
  noShort: { text: "Litar pintas merentasi terminal membawa arus yang sama dalam kedua-dua bentuk.", facts: () => [['i_sc', `${g(M.ISC)} A`]] },
  dsNet: { text: "Perintang dan sumber arus terkawal arus, tanpa sumber tak bersandar.", facts: () => [['R', `${DS.R} Ω`], ['gain', `${DS.beta}`]] },
  dsTest: { text: "Sumber ujian 1 V: arus yang dibekalkannya memberikan R_Th.", facts: () => [['v_T', `${DS.vT} V`], ['i_T', `${g(M.DS_IT, 3)} A`], ['R_Th', `${g(M.DS_RTH)} Ω`]] },
  dsIx: { text: "Arus pengawal, melalui perintang.", facts: () => [['i_x', `${g(M.DS_IX, 3)} A`]] },
  mpThev: { text: "Rangkaian, dipermudah kepada setara Théveninnya.", facts: () => [['V_Th', `${g(M.VTH)} V`], ['R_Th', `${g(M.RTH)} Ω`]] },
  mpLoad: { text: "Rintangan beban, disapu.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`], ['efficiency', `${r(100 * M.eff(R), 0)}%`]]; } },
  mpCurve: { text: "p_L melawan R_L: kecil pada kedua-dua sisi, puncak apabila beban sepadan dengan R_Th.", facts: s => { const R = M.loadP(s.c); return [['R_L', `${r(R)} Ω`], ['p_L', `${r(M.pLoad(R))} W`]]; } },
  mpPeak: { text: "Maksimum: R_L = R_Th, dan separuh kuasa hilang di dalam sumber.", facts: () => [['R_L', `${g(M.RTH)} Ω`], ['p_max', `${g(M.PMAX)} W`], ['efficiency', '50%']] },
};
