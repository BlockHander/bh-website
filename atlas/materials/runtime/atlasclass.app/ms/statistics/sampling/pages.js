// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${+(100 * x).toFixed(1)}%`;
const D = M.DRAW, S = M.SIM, A = M.APPLE, P = M.PROP, PD = M.PD, X = M.XB, MD = M.MD;
const xbar = "<i>x̄</i>", phat = "<i>p̂</i>";
const lastSum = M.CLT_SUM[2], firstSum = M.CLT_SUM[0];

export const PAGES = [
  {
    kicker: "Bab 5", title: "Taburan pensampelan", sub: "bagaimana suatu statistik berubah",
    body: `
      <p class="lede">Statistik yang dikira daripada sampel rawak berubah daripada satu sampel ke satu sampel. <b>Taburan pensampelan</b> menunjukkan berapa besar perubahan itu dan apakah coraknya.</p>
      <p>Papan atas ialah populasi: bilangan buku yang dibaca oleh setiap pelajar di sebuah sekolah besar pada cuti lepas. Ia menjulur ke kanan, dengan min μ = ${M.MU.toFixed(2)} buku dan sisihan piawai σ = ${M.SIGMA.toFixed(2)} buku.</p>
      <p>Sepuluh pelajar dipilih secara rawak pada satu masa (merah). Min mereka, ${xbar}, ialah titik kon itu mengimbangi mereka, dan ia jatuh ke dalam plot titik di bawah. Selepas ${D.k} sampel, min-min itu mempunyai pusat ${M.DRAW_SUM.mean.toFixed(2)}, hampir dengan μ, dan sisihan piawai hanya ${M.DRAW_SUM.sd.toFixed(2)}. Longgokan mereka jauh lebih simetri daripada populasi.</p>
      <p>Bab ini tentang longgokan itu: mengapa sampel berbeza, apa yang dikatakan oleh model normal tentangnya, dan pusat, serakan serta bentuk taburan pensampelan bagi ${phat} dan ${xbar}, secara tunggal dan sebagai beza. Ia menjadi asas bagi setiap selang keyakinan dan ujian dalam unit seterusnya.</p>
    `,
    cam: { target: [ST.draw, -1.5, 0], az: 6, el: 6, dist: 38 }, lit: 'xbars', look: {}, scene: 'draw',
    fig: "Sampel demi sampel",
  },
  {
    kicker: '5.1', title: "Mengapa sampel saya tidak sama dengan sampel anda?", sub: "kebolehubahan pensampelan",
    body: `
      <p class="lede">Sampel rawak yang berbeza daripada populasi yang sama memberikan nilai statistik yang berbeza. Ini ialah <b>kebolehubahan pensampelan</b>, dan ia bukan satu kesilapan.</p>
      <p>${M.FIRST} sampel pertama berjumlah ${D.n} pelajar daripada pembuka bab, dan min mereka:</p>
      <div class="eq">${tex(String.raw`\bar{x} = \frac{\sum x_i}{n}`)}</div>
      <table class="data">
        <tr><th>sampel</th><th>buku dibaca</th><th>${xbar}</th></tr>
        ${M.FIRST_S.map((r, i) => `<tr><td>${i + 1}</td><td>${r.s.join(', ')}</td><td>${r.m.toFixed(1)}</td></tr>`).join('')}
      </table>
      <p>Tiada sampel yang tepat sama dengan min populasi, μ = ${M.MU.toFixed(2)}; setiap satu tersasar kerana kebetulan sahaja. Pelajar yang dipilih adalah rawak, maka statistiknya juga rawak.</p>
      <p>Variasi itu mempunyai corak. Merentasi banyak sampel, nilai ${xbar} berkelompok di sekitar μ, dan sampel yang lebih besar berkelompok dengan lebih rapat. Mengetahui corak itu membolehkan kita menyatakan sejauh mana hasil sampel mungkin menyimpang daripada nilai sebenar, dan sama ada sesuatu hasil itu mengejutkan.</p>
      <p>Pemilihan rawak menjadikan corak itu boleh diramal. Sampel mudah, seperti pelajar dalam satu kelas, boleh tersasar ke arah yang sama setiap kali, dan tiada rumus yang dapat menyatakan sejauh mana.</p>
    `,
    cam: { target: [ST.draw, -1.3, 0], az: 3, el: 5, dist: 36 }, lit: 'tray', look: {}, scene: 'draw',
    fig: "Sepuluh pelajar pada satu masa",
  },
  {
    kicker: '5.1', title: "Adakah ia hanya kebetulan?", sub: "menganggar kebarangkalian melalui simulasi",
    body: `
      <p class="lede"><b>Simulasi</b> meniru proses kebetulan berulang kali. Pecahan ulangan yang berlakunya sesuatu menganggar kebarangkaliannya.</p>
      <p>Majlis bandar mendakwa separuh pengundinya, <i>p</i> = ${S.p}, menyokong sebuah taman baharu. Dalam sampel rawak ${S.n} pengundi, ${S.obs} berkata ya: ${phat} = ${M.SIM_OBS.toFixed(3)}. Adakah itu lebih daripada yang mudah dihasilkan oleh kebetulan, jika dakwaan itu benar?</p>
      <p><b>Model.</b> Setiap pengundi berkata ya dengan kebarangkalian ${S.p} (lambungan syiling, atau digit rawak: 0–4 ya, 5–9 tidak). Satu percubaan ialah ${S.n} pengundi; rekodkan ${phat}. Ulang ${S.k} kali. Rajah menjalankannya: bola merah ialah ya.</p>
      <p><b>Hasil.</b> ${M.SIM_TAIL} daripada ${S.k} sampel simulasi memberikan ${phat} ≥ ${M.SIM_OBS.toFixed(3)}, maka kebarangkalian anggaran ialah ${M.SIM_TAIL}/${S.k} = ${M.SIM_EST.toFixed(2)}. (Nilai binomial tepat ialah ${M.SIM_EXACT.toFixed(3)}.)</p>
      <p><b>Kesimpulan.</b> Jika separuh pengundi menyokong taman itu, hasil sekurang-kurangnya setinggi ini hanya berlaku kira-kira ${Math.round(100 * M.SIM_EST)}% daripada masa. Itu luar biasa, maka sampel memberikan sedikit bukti bahawa lebih separuh menyokongnya. Ia tidak membuktikan dakwaan itu salah: hasil yang tidak mungkin memang berlaku.</p>
      <p>Larian kedua bagi ${S.k} akan memberikan bilangan yang sedikit berbeza. Lebih banyak ulangan memberikan anggaran kebarangkalian yang lebih baik.</p>
    `,
    cam: { target: [ST.sim, -1.5, 0], az: -4, el: 4, dist: 37 }, lit: 'simTail', look: {}, scene: 'sim',
    fig: "Jika tuntutan itu benar",
  },
  {
    kicker: '5.2', title: "Taburan normal, ditinjau semula", sub: "luas dan nilai potongan",
    body: `
      <p class="lede">Bagi taburan normal, kebarangkalian ialah luas di bawah lengkung. Piawaikan, kemudian cari luasnya.</p>
      <p>Berat epal daripada sebuah kebun adalah lebih kurang normal, dengan μ = ${A.mu} g dan σ = ${A.sigma} g. <b>Skor-z</b> menyatakan berapa sisihan piawai suatu nilai dari min:</p>
      <div class="eq">${tex(String.raw`z = \frac{x - \mu}{\sigma}`)}</div>
      <p><b>Satu luas.</b> Apakah perkadaran epal yang beratnya antara ${A.a} g dan ${A.b} g?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z_1 &= \frac{${A.a} - ${A.mu}}{${A.sigma}} = ${f(M.Z_A)} \\ z_2 &= \frac{${A.b} - ${A.mu}}{${A.sigma}} = ${f(M.Z_B)} \\ P(${A.a} < X < ${A.b}) &= P(${f(M.Z_A)} < Z < ${f(M.Z_B)}) \\ &= ${M.P_AB.toFixed(3)} \end{aligned}`)}</div>
      <p>Kira-kira ${pct(M.P_AB)} daripada epal (merah). Di atas ${A.b} g terdapat ${M.P_OVER_B.toFixed(3)} daripadanya.</p>
      <p><b>Satu nilai pemotongan.</b> Berapa berat sebiji epal supaya termasuk dalam 10% yang paling berat? Nilai z dengan luas 0.90 di bawahnya ialah ${f(M.Z_TOP)}, maka <i>x</i> = ${A.mu} + ${f(M.Z_TOP)} × ${A.sigma} = ${M.CUT.toFixed(1)} g (biru).</p>
      <p>Dalam peperiksaan, tunjukkan kerja: namakan taburan dan parameternya, sempadan dan luas yang dikehendaki, atau lakaran berlabel. Sintaks kalkulator sahaja, seperti normalcdf(…), tidak mendapat markah.</p>
    `,
    cam: { target: [ST.normal, -0.3, 0], az: -3, el: 3, dist: 31 }, lit: 'area', look: { calc: 1 }, scene: 'normal',
    fig: "Kebarangkalian sebagai luas",
  },
  {
    kicker: '5.2', title: "Parameter dan statistik", sub: "satu nombor tetap dan satu nombor rawak",
    body: `
      <p class="lede"><b>Parameter</b> memerihalkan populasi; <b>statistik</b> memerihalkan sampel. Statistik digunakan untuk menganggar parameter.</p>
      <table class="data">
        <tr><th></th><th>parameter</th><th>statistik</th></tr>
        <tr><td>min</td><td>μ</td><td>${xbar}</td></tr>
        <tr><td>sisihan piawai</td><td>σ</td><td><i>s</i></td></tr>
        <tr><td>perkadaran</td><td><i>p</i></td><td>${phat}</td></tr>
      </table>
      <p>Berat min semua epal kebun itu, μ = ${A.mu} g (biru), ialah parameter: satu nombor tetap, biasanya tidak diketahui. Sampel rawak ${M.APS.n} biji epal memberikan ${xbar} = ${M.APS_M[0].toFixed(1)} g dan <i>s</i> = ${M.APS_S[0].toFixed(1)} g: statistik. Sampel seterusnya memberikan ${xbar} = ${M.APS_M[1].toFixed(1)} g.</p>
      <p>Oleh sebab sampel itu rawak, statistik ialah pemboleh ubah rawak. Taburan kebarangkaliannya, iaitu nilai yang diambilnya merentasi semua sampel yang mungkin bersaiz sama, ialah <b>taburan pensampelan</b>nya.</p>
      <p>Untuk membezakannya: tanya sama ada nombor itu datang daripada seluruh populasi (parameter) atau daripada data yang ada (statistik). Parameter menggunakan huruf Yunani, atau <i>p</i>; statistik menggunakan huruf Roman, atau topi.</p>
    `,
    cam: { target: [ST.normal, -0.6, 0], az: 3, el: 3, dist: 31 }, lit: 'xbarMark', look: { sample: 1 }, scene: 'normal',
    fig: "μ kekal, x̄ bergerak",
  },
  {
    kicker: '5.3', title: "Teorem had memusat", sub: "min menjadi normal",
    body: `
      <p class="lede"><b>Teorem had memusat</b> (CLT): apabila <i>n</i> cukup besar, taburan pensampelan bagi ${xbar} adalah lebih kurang normal, walau apa pun bentuk populasi.</p>
      <p>Rajah mengambil ${M.CLT.k} sampel rawak bagi setiap saiz daripada populasi menjulur pada pembuka bab dan memplotkan min mereka:</p>
      <table class="data">
        <tr><th><i>n</i></th><th>min bagi ${xbar}</th><th>SP bagi ${xbar}</th><th>σ/√<i>n</i></th></tr>
        ${M.CLT_SUM.map(c => `<tr><td>${c.n}</td><td>${c.mean.toFixed(2)}</td><td>${c.sd.toFixed(2)}</td><td>${c.se.toFixed(2)}</td></tr>`).join('')}
      </table>
      <p>Tiga perkara benar serentak. Pusat kekal pada μ = ${M.MU.toFixed(2)}. Serakan mengecil seperti σ/√<i>n</i>. Dan bentuk berubah: pada <i>n</i> = ${firstSum.n} min-min masih menjulur ke kanan, pada <i>n</i> = ${lastSum.n} lengkung normal merah muat dengan rapat.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}}`)}</div>
      <p>Berapa besar yang cukup bergantung pada populasi: semakin menjulur ia, semakin besar <i>n</i> mesti. Petua AP ialah <i>n</i> ≥ 30.</p>
      <p>Kesilapan lazim: CLT adalah tentang taburan ${xbar}, bukan data. Sampel besar daripada populasi menjulur juga kelihatan menjulur; min banyak sampel sedemikianlah yang menimbun dalam bentuk normal.</p>
    `,
    cam: { target: [ST.clt, 0.4, 0], az: -3, el: 3, dist: 41 }, lit: 'n30', look: {}, scene: 'clt',
    fig: "Daripada menceng kepada normal",
  },
  {
    kicker: '5.4', title: "Anggaran titik pincang dan tak pincang", sub: "tujuan dan kepersisan",
    body: `
      <p class="lede">Statistik yang digunakan untuk menganggar parameter ialah <b>penganggar titik</b>. Ia <b>saksama</b> apabila min taburan pensampelannya sama dengan parameter.</p>
      <p>Setiap sasaran ialah satu penganggar. Mata sasaran biru ialah parameter; setiap damak ialah anggaran daripada satu sampel rawak.</p>
      <p><b>Pincang</b> berkaitan pusat. Dua penganggar atas berpusat pada mata sasaran: saksama. Dua yang bawah jatuh ke satu sisi, sampel demi sampel: berpincang.</p>
      <p><b>Kebolehubahan</b> berkaitan serakan: sejauh mana anggaran bertaburan dari satu sampel ke satu sampel. Dua di kiri kurang berubah, dua di kanan banyak. Penganggar terbaik (merah) mempunyai pincang rendah dan kebolehubahan rendah.</p>
      <p>${xbar} ialah penganggar saksama bagi μ dan ${phat} bagi <i>p</i>: dalam 5.3 ${xbar} berpusat pada μ pada setiap <i>n</i>. Maksimum sampel adalah berpincang bagi maksimum populasi: ia tidak boleh lebih besar, dan biasanya lebih kecil.</p>
      <p><b>Sampel yang lebih besar mengurangkan kebolehubahan, bukan pincang.</b> Daripada 5.3, SP bagi ${xbar} menurun daripada ${M.N_SMALL.sd.toFixed(2)} pada <i>n</i> = ${M.N_SMALL.n} kepada ${M.N_LARGE.sd.toFixed(2)} pada <i>n</i> = ${M.N_LARGE.n}. Tetapi kaedah berpincang, seperti tinjauan respons sukarela, kekal berpincang walau berapa ramai yang menjawabnya: ia hanya tersasar dengan lebih tepat.</p>
    `,
    cam: { target: [ST.targets, -0.2, 0], az: 0, el: 3, dist: 30 }, lit: 'tA', look: {}, scene: 'targets',
    fig: "Tujuan dan serakan",
  },
  {
    kicker: '5.5', title: "Taburan pensampelan bagi p̂", sub: "pusat p, serakan √(p(1 − p)/n)",
    body: `
      <p class="lede">Perkadaran sampel ${phat} mempunyai taburan pensampelan dengan min <i>p</i> dan sisihan piawai yang mengecil apabila <i>n</i> bertambah.</p>
      <p>Dalam sebuah daerah sekolah yang mempunyai ${P.N.toLocaleString('en-US')} pelajar, ${P.p * 100}% berjalan kaki ke sekolah (manik merah). Rajah mengambil sampel rawak ${P.n} pelajar dan menjatuhkan ${phat} setiap sampel ke dalam plot titik.</p>
      <div class="eq">${tex(String.raw`\begin{aligned} \mu_{\hat{p}} &= p = ${P.p} \\ \sigma_{\hat{p}} &= \sqrt{\frac{p(1-p)}{n}} \\ &= \sqrt{\frac{${P.p}(${f(1 - P.p)})}{${P.n}}} = ${M.PROP_SD.toFixed(4)} \end{aligned}`)}</div>
      <table class="data">
        <tr><th></th><th>min bagi ${phat}</th><th>SP bagi ${phat}</th></tr>
        <tr><td>${P.k} sampel simulasi</td><td>${M.PROP_SUM.mean.toFixed(3)}</td><td>${M.PROP_SUM.sd.toFixed(4)}</td></tr>
        <tr><td>rumus</td><td>${P.p}</td><td>${M.PROP_SD.toFixed(4)}</td></tr>
      </table>
      <p><b>Mentafsir SP.</b> Dalam sampel rawak ${P.n} pelajar daripada daerah ini, perkadaran sampel yang berjalan kaki lazimnya berbeza kira-kira ${M.PROP_SD.toFixed(3)} daripada perkadaran sebenar, ${P.p}.</p>
      <p>Oleh sebab <i>n</i> berada di bawah punca kuasa dua, saiz sampel empat kali ganda menjadikan SP separuh: sampel ${4 * P.n} akan memberikan ${(M.PROP_SD / 2).toFixed(4)}.</p>
    `,
    cam: { target: [ST.prop, -0.5, 0], az: 3, el: 4, dist: 35 }, lit: 'phats', look: {}, scene: 'prop',
    fig: "Senduk demi senduk",
  },
  {
    kicker: '5.5', title: "Apabila p̂ hampir normal", sub: "syarat 10% dan syarat bilangan besar",
    body: `      <p class="lede">Dua syarat membolehkan kita menggunakan formula dan model normal untuk ${phat}. Semak kedua-duanya, dalam konteks, sebelum sebarang pengiraan.</p>
      <p><b>Syarat 10%.</b> Apabila pensampelan tanpa pengembalian, pengambilan hampir bebas apabila <i>n</i> ≤ 10% daripada populasi. Di sini ${P.n} ≤ 0.10(${P.N.toLocaleString('en-US')}) = ${0.1 * P.N}, maka σ<sub>${phat}</sub> = ${M.PROP_SD.toFixed(4)} boleh digunakan.</p>
      <p><b>Syarat kiraan besar.</b> Taburan pensampelan hampir normal apabila <i>np</i> ≥ 10 dan <i>n</i>(1 − <i>p</i>) ≥ 10. Di sini ${P.n}(${P.p}) = ${M.PROP_NP} dan ${P.n}(${f(1 - P.p)}) = ${M.PROP_NQ}: kedua-duanya sekurang-kurangnya 10. Dengan kiraan yang lebih kecil, taburan menjadi pencong, menjauhi hujung yang lebih dekat, 0 atau 1.</p>
      <p><b>Satu kebarangkalian.</b> Berapakah kemungkinan satu sampel ${P.n} mempunyai sekurang-kurangnya ${P.cut * 100}% pelajar yang berjalan kaki?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{${P.cut} - ${P.p}}{${M.PROP_SD.toFixed(4)}} = ${f(M.PROP_Z)} \\ P(\hat{p} \ge ${P.cut}) &= P(Z \ge ${f(M.PROP_Z)}) = ${M.PROP_TAIL.toFixed(3)} \end{aligned}`)}</div>
      <p>Hujung yang berlorek. Dalam ${P.k} sampel simulasi, ${Math.round(M.PROP_SIMTAIL * P.k)} mempunyai ${phat} ≥ ${P.cut}: ${M.PROP_SIMTAIL.toFixed(2)}, hampir dengan model.</p>
      <p>Dalam keadaan ini gunakan <i>p</i>, parameter, bukan ${phat}: taburan pensampelan milik perkadaran sebenar.</p>`,
    cam: { target: [ST.prop, -0.8, 0], az: -3, el: 3, dist: 35 }, lit: 'phatCurve', look: { curve: 1 }, scene: 'prop',
    fig: "Model normal bagi p̂",
  },
  {
    kicker: '5.6', title: "Perbezaan perkadaran sampel", sub: "membandingkan dua kumpulan mengikut perkadaran",
    body: `      <p class="lede">Bagi dua sampel rawak yang tak bersandar, beza ${phat}<sub>1</sub> − ${phat}<sub>2</sub> mempunyai taburan pensampelannya sendiri, berpusat pada <i>p</i><sub>1</sub> − <i>p</i><sub>2</sub>.</p>
      <p>Daerah 1 ialah daerah 5.5: ${P.p * 100}% berjalan kaki; sampel bersaiz ${PD.n1}. Di daerah 2, ${PD.p2 * 100}% berjalan kaki; sampel bersaiz ${PD.n2}. Setiap pasangan sampel memberikan satu beza (bar merah), yang jatuh ke dalam plot titik.</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\hat{p}_1 - \hat{p}_2} &= p_1 - p_2 = ${f(M.PD_MU)} \\ \sigma_{\hat{p}_1 - \hat{p}_2} &= \sqrt{\frac{p_1(1-p_1)}{n_1} + \frac{p_2(1-p_2)}{n_2}} \\ &= \sqrt{\frac{${PD.p1}(${f(1 - PD.p1)})}{${PD.n1}} + \frac{${PD.p2}(${f(1 - PD.p2)})}{${PD.n2}}} = ${M.PD_SD.toFixed(4)}\end{aligned}`)}</div>
      <p>Varians ditambah, walaupun bagi satu beza: dua punca kebetulan yang tak bersandar menjadikan beza lebih berubah-ubah daripada salah satunya sahaja. Sisihan piawai tidak ditambah; varians yang ditambah.</p>
      <p><b>Syarat.</b> Sampel rawak yang tak bersandar; setiap satu kurang daripada 10% populasinya; dan keempat-empat kiraan sekurang-kurangnya 10: ${M.PD_COUNTS.map(c => +c.toFixed(1)).join(', ')}. Maka taburan pensampelan hampir normal.</p>
      <p><b>Satu kebarangkalian.</b> Berapa kerapkah sampel daerah 2 menunjukkan perkadaran yang lebih tinggi?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${f(M.PD_MU)}}{${M.PD_SD.toFixed(4)}} = ${f(M.PD_Z)} \\ P(\hat{p}_1 - \hat{p}_2 < 0) &= P(Z < ${f(M.PD_Z)}) = ${M.PD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Kira-kira ${Math.round(100 * M.PD_LESS0)}% daripada masa, walaupun daerah 1 sebenarnya mempunyai lebih ramai pejalan kaki. Dalam rajah, ${Math.round(M.PD_SIMLESS * PD.k)} daripada ${PD.k} beza jatuh di bawah 0.</p>`,
    cam: { target: [ST.pdiff, -0.9, 0], az: 3, el: 4, dist: 35 }, lit: 'diffs', look: {}, scene: 'pdiff',
    fig: "Dua sampel, satu perbezaan",
  },
  {
    kicker: '5.7', title: "Taburan pensampelan bagi x̄", sub: "pusat μ, serakan σ/√n",
    body: `      <p class="lede">Min sampel ${xbar} mempunyai taburan pensampelan dengan min μ dan sisihan piawai σ/√<i>n</i>.</p>
      <div class="eq">${tex(String.raw`\mu_{\bar{x}} = \mu \qquad \sigma_{\bar{x}} = \frac{\sigma}{\sqrt{n}} = \frac{${X.sigma}}{\sqrt{${X.n}}} = ${M.XB_SE}\ \text{g}`)}</div>
      <p>Bagi epal dusun, N(${X.mu}, ${X.sigma}), min berat sampel rawak ${X.n} mempunyai sisihan piawai ${M.XB_SE} g: lengkung merah, satu pertiga selebar populasi.</p>
      <p><b>Bentuk.</b> Jika populasi normal, ${xbar} normal bagi sebarang <i>n</i>. Jika tidak, TLP menjadikan ${xbar} hampir normal apabila <i>n</i> ≥ 30. Dengan sampel kecil daripada populasi pencong atau tidak diketahui, kedua-duanya tidak terpakai, dan pengiraan normal tidak wajar. Formula SD juga memerlukan syarat 10%.</p>
      <p><b>Satu kebarangkalian.</b> Satu epal melebihi ${X.cut} g mempunyai <i>z</i> = (${X.cut} − ${X.mu})/${X.sigma} = ${f(M.XB_Z1)}. Min ${X.n} epal melebihi ${X.cut} g mempunyai <i>z</i> = (${X.cut} − ${X.mu})/${M.XB_SE} = ${f(M.XB_Z)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} P(X > ${X.cut}) &= P(Z > ${f(M.XB_Z1)}) = ${M.XB_P1.toFixed(3)} \\ P(\bar{x} > ${X.cut}) &= P(Z > ${f(M.XB_Z)}) = ${M.XB_P.toFixed(3)} \end{aligned}`)}</div>
      <p>Satu epal yang berat adalah biasa; purata berat bagi ${X.n} epal tidak, kerana epal ringan dan berat dalam sampel saling mengimbangi. Kesilapan paling lazim ialah membahagi dengan σ apabila soalan tentang ${xbar}.</p>`,
    cam: { target: [ST.xbar, -0.4, 0], az: -3, el: 3, dist: 31 }, lit: 'xbarX', look: {}, scene: 'xbar',
    fig: "Lebih sempit sebanyak √n",
  },
  {
    kicker: '5.8', title: "Perbezaan min sampel", sub: "membandingkan dua kumpulan mengikut min",
    body: `      <p class="lede">Bagi sampel rawak tak bersandar daripada dua populasi, ${xbar}<sub>1</sub> − ${xbar}<sub>2</sub> mempunyai min μ<sub>1</sub> − μ<sub>2</sub>, dan variansnya ialah hasil tambah kedua-dua varians.</p>
      <p>Epal varieti A berat N(${MD.A.mu}, ${MD.A.sigma}) gram dan varieti B N(${MD.B.mu}, ${MD.B.sigma}). Ambil ${MD.A.n} epal A dan ${MD.B.n} epal B secara rawak dan bandingkan min mereka (bar merah pada papan atas).</p>
      <div class="eq">${tex(String.raw`\begin{aligned}\mu_{\bar{x}_1 - \bar{x}_2} &= \mu_1 - \mu_2 = ${MD.A.mu} - ${MD.B.mu} = ${M.MD_MU}\ \text{g} \\ \sigma_{\bar{x}_1 - \bar{x}_2} &= \sqrt{\frac{\sigma_1^2}{n_1} + \frac{\sigma_2^2}{n_2}} \\ &= \sqrt{\frac{${MD.A.sigma}^2}{${MD.A.n}} + \frac{${MD.B.sigma}^2}{${MD.B.n}}} = ${M.MD_SD.toFixed(2)}\ \text{g}\end{aligned}`)}</div>
      <p><b>Bentuk.</b> Kedua-dua populasi normal, maka bezanya normal. Jika tidak, setiap sampel memerlukan <i>n</i> ≥ 30 untuk TLP. Setiap sampel juga mesti kurang daripada 10% populasinya, dan sampel saling tak bersandar.</p>
      <p><b>Satu kebarangkalian.</b> Berapakah kemungkinan sampel B lebih berat secara purata?</p>
      <div class="eq">${tex(String.raw`\begin{aligned} z &= \frac{0 - ${M.MD_MU}}{${M.MD_SD.toFixed(2)}} = ${f(M.MD_Z)} \\ P(\bar{x}_A - \bar{x}_B < 0) &= P(Z < ${f(M.MD_Z)}) = ${M.MD_LESS0.toFixed(3)} \end{aligned}`)}</div>
      <p>Jarang: dengan saiz sampel ini, varieti yang lebih berat hampir selalu menunjukkan min yang lebih berat. Sampel yang lebih kecil akan menjadikan lengkung merah lebih lebar dan kawasan berlorek lebih besar.</p>`,
    cam: { target: [ST.mdiff, -0.4, 0], az: 3, el: 3, dist: 33 }, lit: 'mdiff', look: {}, scene: 'mdiff',
    fig: "Dua min, satu perbezaan",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const drawNow = s => M.drawAt(M.clk(s, 'draw'));
const landedSd = (vals, k) => k > 1 ? Math.sqrt(vals.slice(0, k).reduce((a, v, _, arr) => a + (v - arr.reduce((p, q) => p + q, 0) / k) ** 2, 0) / (k - 1)) : 0;
const avg = (vals, k) => k ? vals.slice(0, k).reduce((a, b) => a + b, 0) / k : 0;
export const PLATES = {
  pop: { text: `Setiap pelajar di sekolah, mengikut bilangan buku yang mereka baca musim panas lalu. Kebanyakan membaca sedikit; segelintir membaca banyak: pencong ke kanan. Minnya, μ (biru), ditarik ke kanan puncak oleh ekor yang panjang.`,
    facts: () => [['μ', `${M.MU.toFixed(2)} books`], ['σ', `${M.SIGMA.toFixed(2)} books`], ["tiada bacaan", `${M.POP.pct[0]}%`]] },
  tray: { text: `${D.n} pelajar dipilih secara rawak, setiap bola pada bilangan buku yang dibaca pelajar itu. Kon ialah min sampel, x̄: tempat sampel itu seimbang.`,
    facts: s => { const { i } = drawNow(s); return i < D.k ? [['sample', `${i + 1} of ${D.k}`], ['values', D.samples[i].join(', ')], ['x̄', M.DRAW_M[i].toFixed(1)]] : [['samples', `semua ${D.k} diambil`]]; } },
  xbars: { text: `Satu titik bagi setiap sampel: minnya. Titik-titik berpusat pada μ (biru) dan tersebar jauh lebih kecil daripada populasi: inilah taburan pensampelan bagi x̄, dibina satu sampel demi satu sampel.`,
    facts: s => { const { i } = drawNow(s); return [["min setakat ini", `${i}`], ["min mereka", i ? avg(M.DRAW_M, i).toFixed(2) : '–'], ["SD mereka", i > 1 ? landedSd(M.DRAW_M, i).toFixed(2) : '–'], ['σ/√n', M.DRAW_SE.toFixed(2)]]; } },
  flips: { text: `Satu sampel simulasi bagi ${S.n} pengundi, dibuat dengan dakwaan terbina dalam: setiap seorang menjawab ya (merah) dengan kebarangkalian ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return i < S.k ? [['trial', `${i + 1}`], ['yes', `${M.SIM_X[i]} of ${S.n}`], ['p̂', M.SIM_PH[i].toFixed(3)]] : [['trials', `${S.k}`]]; } },
  simDots: { text: `p̂ bagi setiap sampel simulasi. Inilah yang dihasilkan oleh kebetulan semata-mata apabila p = ${S.p}: titik-titik berpusat berhampiran ${S.p}.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')); return [["percubaan setakat ini", `${i}`], ["min p̂", i ? avg(M.SIM_PH, i).toFixed(3) : '–']]; } },
  simTail: { text: `Sampel simulasi yang sekurang-kurangnya sama ekstrem dengan yang sebenar (p̂ ≥ ${M.SIM_OBS.toFixed(3)}). Bahagiannya menganggar kebarangkalian keputusan sedemikian jika dakwaan itu benar.`,
    facts: s => { const { i } = M.simAt(M.clk(s, 'sim')), t = M.SIM_X.slice(0, i).filter(x => x >= S.obs).length; return [["pada atau melebihi", `${t} of ${i}`], ['estimate', i ? (t / i).toFixed(3) : '–'], ["tepat (binomial)", M.SIM_EXACT.toFixed(3)]]; } },
  apples: { text: `Berat satu epal yang dipilih secara rawak: hampir normal. Jumlah luas di bawah lengkung ialah 1.`, facts: () => [['μ', `${A.mu} g`], ['σ', `${A.sigma} g`]] },
  area: { text: `Epal antara ${A.a} g dan ${A.b} g. Bahagiannya ialah luas ini: piawaikan kedua-dua hujung dan cari luas di antaranya.`, facts: () => [['z', `${f(M.Z_A)} to ${f(M.Z_B)}`], ['area', M.P_AB.toFixed(3)]] },
  cut: { text: `10% epal terberat terletak di luar garis ini. Kerjakan secara terbalik: luas 0.90 di bawah memberikan z, kemudian x = μ + zσ.`, facts: () => [['z', f(M.Z_TOP)], ['cut-off', `${M.CUT.toFixed(1)} g`]] },
  sampleN: { text: `${M.APS.n} epal dipetik secara rawak, setiap bola pada beratnya. Sampel baharu setiap beberapa saat.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [["berat (g)", M.APS.samples[i].map(x => x.toFixed(1)).join(', ')]]; } },
  xbarMark: { text: `Min sampel: satu statistik. Ia berubah dengan setiap sampel, dan ia menganggar μ.`,
    facts: s => { const { i } = M.apsAt(M.clk(s, 'normal')); return [['x̄', `${M.APS_M[i].toFixed(1)} g`], ['s', `${M.APS_S[i].toFixed(1)} g`], ["x̄ − μ", `${f(M.APS_M[i] - A.mu, 1)} g`]]; } },
  muMark: { text: `Min populasi: satu parameter. Satu nombor tetap, sama walau sampel mana yang diambil.`, facts: () => [['μ', `${A.mu} g`]] },
  popC: { text: `Populasi pembukaan: pencong ke kanan. Setiap histogram di bawah dibina daripada sampelnya.`, facts: () => [['μ', M.MU.toFixed(2)], ['σ', M.SIGMA.toFixed(2)]] },
  ...Object.fromEntries(M.CLT_SUM.map((c, j) => [`n${c.n}`, {
    text: `${M.CLT.k} sampel rawak bersaiz ${c.n}, min mereka sebagai histogram, dengan lengkung normal bermin μ dan SD σ/√${c.n}. ${j === 0 ? "Masih menceng: n terlalu kecil." : j === 1 ? "Sudah hampir simetri." : "Lengkung normal sepadan: TLP sedang berfungsi."}`,
    facts: s => { const L = M.cltAt(M.clk(s, 'clt')); return [["sampel setakat ini", `${L}`], ["min bagi x̄", L ? avg(M.CLT_M[j], L).toFixed(2) : '–'], ["SD bagi x̄", L > 1 ? landedSd(M.CLT_M[j], L).toFixed(2) : '–'], ['σ/√n', c.se.toFixed(2)]]; },
  }])),
  ...Object.fromEntries(M.TG.list.map(t => [t.key, {
    text: `${t.title}. ${t.bias ? "Panah-panah berpusat jauh daripada parameter: setiap sampel tersasar ke arah yang sama." : "Panah berpusat pada parameter."} ${t.sd > 0.4 ? "Ia bertaburan luas: mana-mana satu anggaran mungkin jauh tersasar." : "Ia berkelompok rapat."}`,
    facts: s => [['samples', `${M.tgAt(M.clk(s, 'targets'))} of ${M.TG.darts}`], ['biased', t.bias ? 'yes' : 'no'], ['variability', t.sd > 0.4 ? 'high' : 'low']],
  }])),
  jar: { text: `Populasi, sebagai balang manik: merah untuk pelajar yang berjalan kaki ke sekolah. Balang itu mewakili semua ${P.N.toLocaleString('en-US')} pelajar.`, facts: () => [['p', `${P.p}`], ['N', P.N.toLocaleString('en-US')]] },
  scoop: { text: `Satu sampel rawak bagi ${P.n} pelajar. Perkadaran merahnya ialah p̂.`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return i < P.k ? [['sample', `${i + 1}`], ['walk', `${M.PROP_X[i]} of ${P.n}`], ['p̂', M.PROP_PH[i].toFixed(2)]] : [['samples', `${P.k}`]]; } },
  phats: { text: `p̂ bagi setiap sampel setakat ini: berpusat pada p (biru), dengan SD hampir √(p(1 − p)/n).`,
    facts: s => { const { i } = M.propAt(M.clk(s, 'prop')); return [["sampel setakat ini", `${i}`], ["min p̂", i ? avg(M.PROP_PH, i).toFixed(3) : '–'], ["SD p̂", i > 1 ? landedSd(M.PROP_PH, i).toFixed(4) : '–'], ['formula', M.PROP_SD.toFixed(4)]]; } },
  phatCurve: { text: `Model normal, N(p, √(p(1 − p)/n)), dibenarkan oleh syarat kiraan besar. Hujung berlorek ialah P(p̂ ≥ ${P.cut}).`, facts: () => [["np, n(1 − p)", `${M.PROP_NP}, ${M.PROP_NQ}`], ['z', f(M.PROP_Z)], ["P(p̂ ≥ " + P.cut + ')', M.PROP_TAIL.toFixed(3)]] },
  jars: { text: `Dua daerah, disampel secara tak bersandar. Perkadaran sebenar mereka berbeza sebanyak ${f(M.PD_MU)}.`, facts: () => [['p₁', `${PD.p1}`], ['p₂', `${PD.p2}`]] },
  pstrip: { text: `Satu pasangan sampel: p̂₁ (dakwat) dan p̂₂ (biru) pada skala yang sama. Bar merah di antara mereka ialah p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return i < PD.k ? [['p̂₁', f(PD.pairs[i][0])], ['p̂₂', f(PD.pairs[i][1])], ["p̂₁ − p̂₂", f(M.PD_D[i])]] : [['pairs', `${PD.k}`]]; } },
  diffs: { text: `Beza daripada setiap pasangan sampel setakat ini: taburan pensampelan bagi p̂₁ − p̂₂.`,
    facts: s => { const { i } = M.pdAt(M.clk(s, 'pdiff')); return [["pasangan setakat ini", `${i}`], ['mean', i ? f(avg(M.PD_D, i), 3) : '–'], ['SD', i > 1 ? landedSd(M.PD_D, i).toFixed(4) : '–'], ["SD formula", M.PD_SD.toFixed(4)]]; } },
  diffModel: { text: `Model normal bagi p̂₁ − p̂₂. Luas berlorek, di kiri 0, ialah kebarangkalian sampel daerah 2 lebih tinggi.`, facts: () => [['mean', f(M.PD_MU)], ['SD', M.PD_SD.toFixed(4)], ['P(< 0)', M.PD_LESS0.toFixed(3)]] },
  popX: { text: `Berat satu epal. Berlorek: epal yang melebihi ${X.cut} g.`, facts: () => [['σ', `${X.sigma} g`], [`P(X > ${X.cut})`, M.XB_P1.toFixed(3)]] },
  xbarX: { text: `Min berat ${X.n} epal: pusat yang sama, satu pertiga serakan. Berlorek: sampel yang minnya melebihi ${X.cut} g.`, facts: () => [['σ/√n', `${M.XB_SE} g`], ['z', f(M.XB_Z)], [`P(x̄ > ${X.cut})`, M.XB_P.toFixed(3)]] },
  sampleX: { text: `Satu sampel rawak bagi ${X.n} epal (dakwat) dan minnya (merah). Nilai-nilai bertaburan seperti populasi; min hampir tidak bergerak.`,
    facts: s => { const { i } = M.xbAt(M.clk(s, 'xbar')); return [['x̄', `${M.XB_M[i].toFixed(1)} g`], ["teringan, terberat", `${Math.min(...X.samples[i]).toFixed(1)}, ${Math.max(...X.samples[i]).toFixed(1)} g`]]; } },
  xbarA: { text: `Min sampel bagi ${MD.A.n} epal varieti A.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ bagi sampel A ini", `${MD.pairs[i][0].toFixed(1)} g`], ['SD', `${MD.A.se} g`]]; } },
  xbarB: { text: `Min sampel bagi ${MD.B.n} epal varieti B.`, facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["x̄ bagi sampel B ini", `${MD.pairs[i][1].toFixed(1)} g`], ['SD', `${MD.B.se} g`]]; } },
  mdiff: { text: `x̄<sub>A</sub> − x̄<sub>B</sub>: normal, kerana kedua-dua populasi normal. Titik-titik ialah beza yang dilihat setakat ini; luas berlorek ialah P(x̄<sub>A</sub> − x̄<sub>B</sub> &lt; 0).`,
    facts: s => { const { i } = M.mdAt(M.clk(s, 'mdiff')); return [["perbezaan ini", `${f(MD.pairs[i][0] - MD.pairs[i][1], 1)} g`], ['mean', `${M.MD_MU} g`], ['SD', `${M.MD_SD.toFixed(2)} g`], ['P(< 0)', M.MD_LESS0.toFixed(3)]]; } },
};
