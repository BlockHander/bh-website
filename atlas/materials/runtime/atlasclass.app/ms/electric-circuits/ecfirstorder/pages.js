// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const { CAP, IND, RC, RL, ST, SQ } = M;
const [PA, PB] = M.PAIR;

export const PAGES = [
  {
    kicker: "Bab 6", title: "Litar tertib pertama", sub: "kapasitor, pearuh dan eksponen",
    body: `
      <p class="lede">Perintang bertindak balas serta-merta: ubah voltan dan arus berubah seketika. Kapasitor dan pearuh tidak. Kapasitor menyimpan tenaga dalam medan elektrik dan pearuh dalam medan magnet, dan tenaga yang tersimpan tidak boleh berubah dalam masa sifar. Maka apabila suis dihidupkan, litar yang mengandungi salah satunya mengambil masa untuk mantap, dan caranya mantap sentiasa lengkung yang sama: eksponen.</p>
      <p>Rajah menutup suis yang menyambung ${ST.Vs} V, melalui ${ST.R / 1e3} kΩ, kepada kapasitor ${ST.C * 1e6} µF yang menyimpan ${ST.V0} V. Voltan kapasitor naik menuju ${ST.Vs} V, pantas pada mulanya kemudian semakin perlahan, dan berada dalam lingkungan 5% daripada nilai akhir selepas ${g(3 * M.TAU_ST)} ms.</p>
      <p>Litar dengan satu kapasitor atau satu pearuh (selepas menggabungkan yang boleh digabungkan) diperihalkan oleh persamaan pembezaan tertib pertama: <b>litar tertib pertama</b>. Bab ini merangkumi:</p>
      <ul class="rules">
        <li><b>kapasitor</b> dan <b>pearuh</b>, serta gabungan siri dan selari;</li>
        <li><b>sambutan semula jadi</b> litar RC dan RL, dan <b>pemalar masa</b>;</li>
        <li><b>sambutan langkah</b>, dan jalan pintas yang menyelesaikan mana-mana litar tertib pertama;</li>
        <li>kapasitor yang disuap <b>gelombang segi empat sama</b>.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Kapasitor mengecas melalui perintang",
  },
  {
    kicker: '6.1', title: "Kapasitor", sub: "i = C dv/dt",
    body: `
      <p class="lede">Kapasitor ialah dua konduktor yang dipisahkan oleh penebat. Voltan <i>v</i> merentasinya meletakkan cas +<i>q</i> pada satu plat dan −<i>q</i> pada plat yang satu lagi, secara berkadar: <i>q</i> = <i>Cv</i>. Pemalar <i>C</i> ialah <b>kapasitans</b>, dalam farad (F); nilai praktikal berjulat daripada pikofarad hingga milifarad.</p>
      <p>Arus ialah kadar cas tiba, maka membezakan <i>q</i> = <i>Cv</i>:</p>
      <div class="eq">${tex(String.raw`i = C\,\frac{dv}{dt}`)}</div>
      <p>Dalam rajah, sumber memacu ${CAP.C * 1e6} µF dengan voltan yang menaik daripada 0 ke ${CAP.Vp} V dalam ${CAP.T / 2} ms dan kembali. Semasa naik, <i>dv</i>/<i>dt</i> = ${CAP.Vp} V / ${CAP.T / 2} ms = ${g(CAP.Vp / (CAP.T / 2 / 1000))} V/s, maka <i>i</i> = ${tex.inline(String.raw`10^{-6}`)} × ${g(CAP.Vp / (CAP.T / 2 / 1000))} = ${g(M.CAP_I)} mA; semasa turun ia ialah −${g(M.CAP_I)} mA. Arus bergantung pada betapa pantas voltan <i>berubah</i>, bukan pada voltan itu sendiri.</p>
      <p>Tiga akibat:</p>
      <ul class="rules">
        <li>Voltan malar bermakna tiada arus: <b>dalam DC mantap, kapasitor ialah litar terbuka</b>.</li>
        <li>Lonjakan voltan secara tiba-tiba memerlukan arus tak terhingga, maka <b>voltan kapasitor tidak boleh berubah serta-merta</b>.</li>
        <li>Tenaga yang tersimpan ialah ${tex.inline(String.raw`w = \tfrac12 Cv^2`)}: ${g(M.CAP_W)} µJ pada ${CAP.Vp} V. Kapasitor unggul menyimpan tenaga dan memulangkannya; ia tidak pernah melesapkan sebarang tenaga.</li>
      </ul>`,
    cam: cam('capacitor', 25, { az: 6, dx: -0.2 }), lit: 'caWaves', look: {}, scene: 'capacitor',
    fig: "Kapasitor dipacu oleh tanjakan",
  },
  {
    kicker: '6.2', title: "Pearuh", sub: "v = L di/dt",
    body: `
      <p class="lede">Pearuh ialah gegelung dawai. Arus melaluinya menghasilkan medan magnet, dan medan yang berubah mengaruhkan voltan merentasi gegelung (hukum Faraday) yang menentang perubahan itu:</p>
      <div class="eq">${tex(String.raw`v = L\,\frac{di}{dt}`)}</div>
      <p>Pemalar <i>L</i> ialah <b>kearuhan</b>, dalam henry (H); nilai praktikal berjulat daripada nanohenry hingga henry. Segala-galanya tentang pearuh mencerminkan kapasitor, dengan voltan dan arus bertukar tempat.</p>
      <p>Dalam rajah, sumber memacu arus melalui ${IND.L * 1e3} mH yang menaik daripada 0 ke ${IND.Ip} A dalam ${IND.T / 2} ms dan kembali. Semasa naik, <i>v</i> = ${IND.L} H × (${IND.Ip} A / ${IND.T / 2} ms) = ${g(M.IND_V)} V; semasa turun, −${g(M.IND_V)} V.</p>
      <ul class="rules">
        <li>Arus malar bermakna tiada voltan: <b>dalam DC mantap, pearuh ialah litar pintas</b>.</li>
        <li><b>Arus pearuh tidak boleh berubah serta-merta</b>; itu memerlukan voltan tak terhingga. Putuskan litar pearuh secara tiba-tiba dan voltan melonjak sehingga ada sesuatu yang berbunga api: percikan dalam gegelung pencucuhan kereta dan sebab geganti membawa diod merentasi gegelungnya.</li>
        <li>Tenaga yang tersimpan ialah ${tex.inline(String.raw`w = \tfrac12 Li^2`)}: ${g(M.IND_W)} mJ pada ${IND.Ip} A.</li>
      </ul>
      ${rows(['', 'capacitor', 'inductor'], [['law', "<i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i>", "<i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i>"], ['energy', "½<i>Cv</i>²", "½<i>Li</i>²"], ["dalam DC mantap", "litar terbuka", "litar pintas"], ["tidak boleh melonjak", 'voltage', 'current']])}`,
    cam: cam('inductor', 25, { az: -6, dx: -0.2 }), lit: 'inWaves', look: {}, scene: 'inductor',
    fig: "Pearuh dipacu oleh tanjakan",
  },
  {
    kicker: '6.3', title: "Siri dan selari", sub: "peraturannya terbalik untuk kapasitor",
    body: `
      <p class="lede">Kapasitor secara <b>selari</b> berkongsi satu voltan, maka casnya bertambah: <i>q</i> = (<i>C</i><sub>1</sub> + <i>C</i><sub>2</sub>)<i>v</i>. Kapasitans selari bertambah seperti rintangan siri:</p>
      <div class="eq">${tex(String.raw`C_{eq} = C_1 + C_2 = ${PA} + ${PB} = ${M.SUMP}\ \mu\text{F}`)}</div>
      <p>Kapasitor secara <b>siri</b> membawa arus yang sama, maka menyimpan cas yang sama, dan voltannya bertambah: <i>v</i> = <i>q</i>/<i>C</i><sub>1</sub> + <i>q</i>/<i>C</i><sub>2</sub>. Salingan bertambah, seperti rintangan selari:</p>
      <div class="eq">${tex(String.raw`\frac{1}{C_{eq}} = \frac{1}{C_1} + \frac{1}{C_2}, \qquad C_{eq} = \frac{${PA}\times${PB}}{${PA}+${PB}} = ${g(M.RECIP)}\ \mu\text{F}`)}</div>
      <p>Dua kapasitor secara siri sentiasa menghasilkan nilai kurang daripada yang lebih kecil. Pearuh bergabung seperti perintang, kerana <i>v</i> = <i>L</i> d<i>i</i>/d<i>t</i> berkadar dengan <i>L</i> sama seperti <i>v</i> = <i>Ri</i> berkadar dengan <i>R</i>:</p>
      ${rows(['', 'series', 'parallel'], [["perintang, pearuh", 'add', "salingan bertambah"], ['capacitors', "salingan bertambah", 'add'], [`${PA} dan ${PB} µF`, `${g(M.RECIP)} µF`, `${M.SUMP} µF`], [`${PA} dan ${PB} mH`, `${M.SUMP} mH`, `${g(M.RECIP)} mH`]])}
      <p>Dengan setiap kapasitor (atau pearuh) digabungkan menjadi satu, litar dengan perintang dan sumber serta satu unsur itu ialah tertib pertama.</p>`,
    cam: cam('combine', 21, { az: 4 }), lit: 'coSeries', look: {}, scene: 'combine',
    fig: "Kapasitor secara selari dan siri",
  },
  {
    kicker: '6.4', title: "Sambutan semula jadi RC", sub: "v = V₀e^(−t/τ)",
    body: `
      <p class="lede">Kapasitor yang dicas kepada ${RC.V0} V dihidupkan pada <i>t</i> = 0 ke atas perintang. Tanpa sumber, litar berjalan menggunakan tenaga tersimpannya; cara ia berbuat demikian ialah <b>sambutan semula jadi</b>nya.</p>
      <p>KCL pada nod atas: arus kapasitor tambah arus perintang ialah sifar.</p>
      <div class="eq">${tex(String.raw`C\frac{dv}{dt} + \frac{v}{R} = 0 \quad\Rightarrow\quad v(t) = V_0\,e^{-t/\tau}, \qquad \tau = RC`)}</div>
      <p><b>Pemalar masa</b> di sini ialah τ = ${RC.R / 1e3} kΩ × ${RC.C * 1e6} µF = ${g(M.TAU_RC)} ms. Ia mempunyai makna yang jelas: selepas setiap τ voltan didarab dengan 1/<i>e</i> ≈ 0.368. Cerun permulaan, jika diteruskan, akan mencapai sifar selepas tepat satu τ (biru).</p>
      ${rows(["<i>t</i>", 'τ', '2τ', '3τ', '4τ', '5τ'], [["<i>v</i>/<i>V</i><sub>0</sub>", ...M.FRACS.map(x => g(x, 4))], ["<i>v</i> (V)", ...M.FRACS.map(x => g(RC.V0 * x, 2))]])}
      <p>Eksponen tidak pernah mencapai sifar, tetapi selepas 5τ (${g(M.T4)} ms) ia kurang daripada 1% daripada nilai permulaan, dan jurutera menganggap fana itu selesai.</p>
      <p>Arusnya ialah <i>v</i>/<i>R</i>: ${g(M.iRC(0))} mA pada permulaan, mereput dengan τ yang sama. Kesemua ${g(M.W_RC)} mJ yang dipegang oleh kapasitor (½<i>CV</i><sub>0</sub>²) berakhir sebagai haba dalam perintang. <i>R</i> atau <i>C</i> yang lebih besar bermakna pereputan yang lebih perlahan.</p>`,
    cam: cam('rcnat', 25, { az: 6, dx: -0.2 }), lit: 'rnTau', look: {}, scene: 'rcnat',
    fig: "Kapasitor menyahcas melalui perintang",
  },
  {
    kicker: '6.5', title: "Sambutan semula jadi RL", sub: "i = I₀e^(−t/τ), τ = L/R",
    body: `
      <p class="lede">Pearuh yang membawa ${RL.I0} A dibiarkan pada <i>t</i> = 0 untuk memacu arusnya melalui perintang ${RL.R} Ω. Arusnya tidak boleh melonjak, maka ia bermula pada ${RL.I0} A dan semakin susut.</p>
      <p>KVL mengelilingi gelung: voltan pearuh tambah voltan perintang ialah sifar.</p>
      <div class="eq">${tex(String.raw`L\frac{di}{dt} + Ri = 0 \quad\Rightarrow\quad i(t) = I_0\,e^{-t/\tau}, \qquad \tau = \frac{L}{R}`)}</div>
      <p>Di sini τ = ${RL.L * 1e3} mH / ${RL.R} Ω = ${g(M.TAU_RL)} ms. Perhatikan perbezaan daripada RC: rintangan yang <b>lebih besar</b> menjadikan pereputan RL <b>lebih pantas</b>, kerana ia menyurutkan tenaga pearuh dengan lebih cepat untuk arus yang sama.</p>
      <p>Voltan perintang, <i>Ri</i>, bermula pada ${g(RL.R * RL.I0)} V. Voltan pearuh ialah negatifnya: pearuh bertindak sebagai sumber, menolak arusnya terus mengalir sementara medannya runtuh. Kesemua ${g(M.W_RL)} mJ yang tersimpan (½<i>LI</i><sub>0</sub>²) dilesapkan dalam perintang.</p>
      <p>Setiap sambutan semula jadi litar tertib pertama mempunyai bentuk yang sama, ${tex.inline(String.raw`x(t) = x(0)\,e^{-t/\tau}`)}, dengan τ = <i>RC</i> atau <i>L</i>/<i>R</i>, dengan <i>R</i> ialah rintangan Thévenin yang dilihat oleh kapasitor atau pearuh.</p>`,
    cam: cam('rlnat', 25, { az: -6, dx: -0.2 }), lit: 'lnCurve', look: {}, scene: 'rlnat',
    fig: "Arus pearuh mereput melalui perintang",
  },
  {
    kicker: '6.6', title: "Sambutan langkah", sub: "permulaan, penghujung dan τ",
    body: `
      <p class="lede">Pada <i>t</i> = 0 suis menyambung sumber ${ST.Vs} V, melalui ${ST.R / 1e3} kΩ, kepada kapasitor ${ST.C * 1e6} µF yang sudah menyimpan ${ST.V0} V. Pengenaan sumber DC secara tiba-tiba ialah <b>langkah</b>, dan hasilnya ialah <b>sambutan langkah</b>.</p>
      <p>Setiap litar tertib pertama dengan sumber DC mempunyai penyelesaian yang sama. Cari tiga nombor:</p>
      <ol class="rules">
        <li><b>Permulaan</b>, <i>v</i>(0). Voltan kapasitor tidak boleh melonjak: <i>v</i>(0) = ${ST.V0} V.</li>
        <li><b>Penghujung</b>, <i>v</i>(∞). Lama selepas itu, kapasitor ialah litar terbuka, tiada arus mengalir dan <i>v</i>(∞) = ${ST.Vs} V.</li>
        <li><b>Pemalar masa</b>, dengan sumber dimatikan: τ = <i>RC</i> = ${g(M.TAU_ST)} ms.</li>
      </ol>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + \big[v(0) - v(\infty)\big]\,e^{-t/\tau} = ${ST.Vs} - ${ST.Vs - ST.V0}\,e^{-t/${g(M.TAU_ST)}\,\text{ms}}\ \text{V}`)}</div>
      <p>Sambutan bergerak daripada permulaan ke penghujung, merangkumi 63.2% daripada jurang dalam setiap τ. Arusnya ialah (${ST.Vs} − <i>v</i>)/<i>R</i>: ${g(M.iST(0))} mA pada permulaan, mereput kepada sifar.</p>
      <p>Bilakah <i>v</i> mencapai 6 V? Selesaikan ${ST.Vs} − ${ST.Vs - ST.V0}e<sup>−<i>t</i>/τ</sup> = 6: e<sup>−<i>t</i>/τ</sup> = ½, maka <i>t</i> = τ ln 2 = ${g(M.T_HALF, 1)} ms.</p>
      <p>Langkah yang sama berkesan untuk arus pearuh (permulaannya tidak boleh melonjak; pada penghujung ia ialah litar pintas) dan untuk mana-mana voltan atau arus dalam litar, kerana semuanya berkongsi satu τ.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'stCurve', look: {}, scene: 'step',
    fig: "Sambutan langkah litar RC",
  },
  {
    kicker: '6.7', title: "Gelombang segi empat sama ke dalam RC", sub: "langkah demi langkah",
    body: `
      <p class="lede">Gelombang segi empat sama ialah rentetan langkah: ${SQ.V} V untuk seketika, kemudian 0 V, kemudian ${SQ.V} V lagi. Suapkannya ke litar RC dan setiap separuh ialah sambutan langkah, bermula di tempat yang ditinggalkan oleh yang sebelumnya.</p>
      <p>Di sini setiap separuh berlangsung ${SQ.half}τ. Itu tidak cukup lama untuk selesai (selepas 2τ hanya ${g((1 - Math.exp(-2)) * 100, 1)}% daripada jurang dilalui), maka kapasitor tidak pernah mencapai 0 V atau ${SQ.V} V. Selepas beberapa kitaran pertama ia mantap menjadi ayunan tetap antara <i>V<sub>L</sub></i> yang rendah dan <i>V<sub>H</sub></i> yang tinggi. Setiap separuh mesti membawa satu kepada yang lain:</p>
      <div class="eq">${tex(String.raw`V_H = ${SQ.V} + (V_L - ${SQ.V})\,e^{-2}, \qquad V_L = V_H\,e^{-2}`)}</div>
      <div class="eq">${tex(String.raw`V_H = \frac{${SQ.V}}{1 + e^{-2}} = ${f(M.SQ_HI)}\ \text{V}, \qquad V_L = ${f(M.SQ_LO)}\ \text{V}`)}</div>
      <p>Bandingkan separuh kala dengan τ untuk membaca bentuknya:</p>
      <ul class="rules">
        <li><b>Separuh jauh lebih panjang daripada τ:</b> kapasitor mencapai setiap aras; output ialah gelombang segi empat sama dengan sudut yang membulat.</li>
        <li><b>Separuh jauh lebih pendek daripada τ:</b> kapasitor hampir tidak bergerak sebelum input berbalik; output ialah segi tiga kecil di sekitar purata input, ${SQ.V / 2} V. Litar telah melicinkan input: <b>penapis laluan rendah</b>, subjek Bab 9.</li>
      </ul>
      <p>Idea yang sama, pemalar masa berbanding masa input, mengawal suis yang dinyahlantun, pengecasan denyar kamera dan tepi setiap isyarat digital pada papan litar.</p>`,
    cam: cam('square', 25, { az: -6, dx: -0.2 }), lit: 'sqOut', look: {}, scene: 'square',
    fig: "Litar RC yang disuap gelombang segi empat sama",
  },
];

const r = (x, n = 2) => f(x, n);
const tRC = c => M.cursor(c, 50), tRL = c => M.cursor(c, 25), tST = c => M.cursor(c, 500);
export const PLATES = {
  opCircuit: { text: "Sumber, suis, perintang dan kapasitor dalam satu gelung.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  opCurve: { text: "Voltan kapasitor selepas suis ditutup: menghampiri voltan sumber secara eksponen.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v_C', `${r(M.vST(t))} V`]]; } },
  caCircuit: { text: "Sumber voltan memacu kapasitor. Titik merah: cas bergerak masuk dan keluar daripada plat.", facts: () => [['C', `${CAP.C * 1e6} µF`]] },
  caWaves: { text: "Biru: voltan, segi tiga. Merah: arus, gelombang segi empat sama. i mengikut cerun v.", facts: s => { const t = M.scroll1(s.c); return [['v', `${r(M.triV(t))} V`], ['i', `${r(M.capI(t))} mA`]]; } },
  inCircuit: { text: "Sumber arus memacu pearuh.", facts: () => [['L', `${IND.L * 1e3} mH`]] },
  inWaves: { text: "Biru: arus, segi tiga. Merah: voltan, gelombang segi empat sama. v mengikut cerun i.", facts: s => { const t = M.scroll2(s.c); return [['i', `${r(M.triI(t))} A`], ['v', `${r(M.indV(t))} V`]]; } },
  coParallel: { text: "Kapasitor secara selari: kapasitans bertambah.", facts: () => [['C_eq', `${M.SUMP} µF`]] },
  coSeries: { text: "Kapasitor secara siri: salingan bertambah.", facts: () => [['C_eq', `${g(M.RECIP)} µF`]] },
  rnCircuit: { text: "Kapasitor bercas dihidupkan ke atas perintang. Titik-titik menjadi perlahan apabila arus susut.", facts: () => [['V₀', `${RC.V0} V`], ["τ = RC", `${g(M.TAU_RC)} ms`]] },
  rnCurve: { text: "Voltan kapasitor mereput.", facts: s => { const t = tRC(s.c); return [['t', `${r(t, 1)} ms`], ['v', `${r(M.vRC(t))} V`], ['i', `${r(M.iRC(t))} mA`]]; } },
  rnTau: { text: "Satu pemalar masa: voltan jatuh kepada 1/e daripada permulaannya, tempat cerun permulaan akan mencapai sifar.", facts: () => [['τ', `${g(M.TAU_RC)} ms`], ['v(τ)', `${r(M.vRC(M.TAU_RC))} V`]] },
  lnCircuit: { text: "Arus pearuh dipaksa melalui perintang.", facts: () => [['I₀', `${RL.I0} A`], ["τ = L/R", `${g(M.TAU_RL)} ms`]] },
  lnCurve: { text: "Arus pearuh mereput.", facts: s => { const t = tRL(s.c); return [['t', `${r(t, 1)} ms`], ['i', `${r(M.iRL(t))} A`], ['v_L', `${r(M.vRL(t), 1)} V`]]; } },
  stCircuit: { text: "Sumber DC dihidupkan ke atas litar RC.", facts: () => [['τ', `${g(M.TAU_ST)} ms`]] },
  stEnds: { text: "Permulaan (voltan kapasitor sebelum itu) dan penghujung (kapasitor ialah litar terbuka).", facts: () => [['v(0)', `${ST.V0} V`], ['v(∞)', `${ST.Vs} V`]] },
  stCurve: { text: "Sambutan langkah: dari permulaan ke penghujung, 63% daripada jurang yang tinggal setiap τ.", facts: s => { const t = tST(s.c); return [['t', `${r(t, 0)} ms`], ['v', `${r(M.vST(t))} V`], ['i', `${r(M.iST(t))} mA`]]; } },
  sqCircuit: { text: "Litar RC dipacu oleh gelombang segi empat sama.", facts: () => [["separuh kala", `${SQ.half}τ`]] },
  sqIn: { text: "Input: 10 V dan 0 V bergilir-gilir.", facts: s => [['v_in', `${M.sqIn(M.scroll7(s.c) + 1e-9)} V`]] },
  sqOut: { text: "Voltan kapasitor: lengkok eksponen antara dua aras yang menjadi mantapnya.", facts: () => [['V_H', `${r(M.SQ_HI)} V`], ['V_L', `${r(M.SQ_LO)} V`]] },
};
