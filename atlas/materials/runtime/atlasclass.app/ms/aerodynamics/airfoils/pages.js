// Chapter 2, page by page: airfoils and lift. What an airfoil is, the pressure round it, how it turns the air, where
// circulation comes from, the lift curve and the pitching moment. Every number from model.js (thin-airfoil theory and
// exact Joukowski flows).
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';
import { chart, sample } from '../chart.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const d = a => a / M.DEG;
const cp = M.cpCurves();

export const PAGES = [
  {
    kicker: "Bab 2", title: "Aerofoil dan daya angkat", sub: "bentuk keratan sayap",
    body: `
      <p class="lede">Potong sayap dari depan ke belakang dan keratannya ialah <b>aerofoil</b>: <b>pinggir depan</b> yang bulat, <b>pinggir belakang</b> yang tajam, dan bentuk di antaranya yang sedikit tebal dan sedikit melengkung.</p>
      <p><b>Garis kord</b> menyambung pinggir depan dan pinggir belakang; panjangnya ialah kord <i>c</i>. Di tengah antara permukaan atas dan bawah terletak <b>garis lengkung purata</b>; sejauh mana ia melengkung di atas kord ialah <b>lengkungan</b>. <b>Sudut serangan</b> α diukur dari angin relatif ke kord.</p>
      <p>NACA (pendahulu NASA) mengkatalogkan aerofoil dengan digit. Dalam siri empat digit, NACA ${M.NACA.name} bermaksud:</p>
      <table class="data">
        <tr><td>2</td><td>lengkungan maksimum ${f(M.NACA.m * 100, 0)}% daripada kord</td></tr>
        <tr><td>4</td><td>pada ${f(M.NACA.p * 100, 0)}% daripada kord dari pinggir depan</td></tr>
        <tr><td>12</td><td>ketebalan maksimum ${f(M.NACA.t * 100, 0)}% daripada kord (di sini pada ${f(M.TMAX.x * 100, 0)}%)</td></tr>
      </table>
      <p>Keratan simetri (NACA 0012) tidak mempunyai lengkungan dan tidak menghasilkan daya angkat pada α = 0. Lengkungan membolehkan keratan menghasilkan daya angkat pada sudut sifar: teori aerofoil nipis meletakkan <b>sudut daya angkat sifar</b> bagi 2412 pada α<sub>L0</sub> = ${f(d(M.AL0), 2)}°.</p>
      <p class="hintline">Keratan ini berada pada ${6}°. Klik padanya untuk melihat nilainya.</p>`,
    cam: { target: at('naca', 0.0, 1.55), az: -4, el: 4, dist: 9.5 }, lit: 'naca', scene: 'naca', look: {},
    fig: "NACA 2412",
  },
  {
    kicker: '2.1', title: "Tekanan pada permukaan", sub: "dari mana daya angkat datang",
    body: `
      <p class="lede">Udara hanya boleh menolak sayap dalam dua cara: dengan tekanan, tegak lurus pada permukaan, dan dengan geseran, di sepanjangnya. Bagi daya angkat, tekanan hampir segala-galanya.</p>
      <p>Tekanan ditulis sebagai <b>pekali tekanan</b>, perubahan daripada tekanan aliran bebas dalam unit tekanan dinamiknya:</p>
      <div class="eq">${tex(String.raw`C_p = \frac{p - p_\infty}{q_\infty} = 1 - \left(\frac{V}{V_\infty}\right)^2`)}</div>
      <p>(bentuk kedua ialah bentuk Bernoulli, untuk aliran laju rendah). <i>C<sub>p</sub></i> = 1 di tempat udara berhenti; ia negatif di mana-mana udara mengalir lebih laju daripada aliran bebas. Di atas keratan ini pada ${d(M.JOUK.alpha).toFixed(0)}°, udara meluru mengelilingi hidung dan permukaan atas: <i>C<sub>p</sub></i> jatuh kepada ${f(M.CP_MIN, 2)}. Di bawah, udara diperlahankan dan menolak ke atas sedikit.</p>
      <p>Kebanyakan daya angkat ialah <b>sedutan</b> di atas. Jumlahkan <i>C<sub>p</sub></i> di sekeliling permukaan dan hasilnya ialah pekali daya angkat ${f(M.liftFromPressure().cl, 3)}.</p>
      <div class="charts">${chart({ x0: 0, x1: 1, y0: -1, y1: 2.2, flipY: true, xlabel: 'x/c', ylabel: "−Cp (sedutan ke atas)", label: "Pekali tekanan di sepanjang kord: puncak sedutan yang besar berhampiran hidung pada permukaan atas, tekanan positif yang kecil di bawah", h: 160, ylabels: ['2.2', '−1'],
        series: [{ pts: cp.up, tag: [0.35, -cp.up.find(p => p[0] > 0.35)[1] + 0.25, 'upper'] }, { pts: cp.lo, cls: 'trend', tag: [0.6, -cp.lo.find(p => p[0] > 0.6)[1] - 0.15, 'lower'] }] })}</div>
      <p class="hintline">Anak panah merah menarik ke luar (sedutan); anak panah dakwat menolak ke dalam. Panjang anak panah ialah |<i>C<sub>p</sub></i>|.</p>`,
    cam: { target: at('pressure', -0.3, 1.8), az: -4, el: 6, dist: 13 }, lit: 'pressure', scene: 'pressure', look: {},
    fig: "Sedutan di atas, tekanan di bawah",
  },
  {
    kicker: '2.2', title: "Memesongkan udara", sub: "aliran ke bawah, dan bahagian atas yang mendahului",
    body: `
      <p class="lede">Perhatikan garis masa merah: barisan ketulan udara yang dilepaskan serentak jauh di hadapan sayap. Di sayap, barisan itu berpecah. Ketulan di atas bukan sekadar mengejar ketulan di bawah; ia sampai ke pinggir belakang <b>dahulu</b>, dan tidak pernah bertemu jirannya yang lama lagi.</p>
      <p>Jadi cerita popular, bahawa udara di atas mesti bertemu semula dengan udara di bawah di pinggir belakang dan oleh itu mesti lebih laju, adalah salah: tiada apa yang menyebabkan mereka bertemu. Udara lebih laju di atas kerana keratan itu membengkokkan aliran, dan medan tekanan yang membengkokkannya ialah medan yang sama yang mengangkat.</p>
      <p>Di belakang sayap, garis arus condong ke bawah: sayap telah memberi udara momentum ke bawah, iaitu <b>aliran ke bawah</b>. Menurut hukum ketiga Newton, udara menolak sayap ke atas. Gambaran tekanan dan gambaran momentum ialah daya angkat yang sama, dikira dalam dua cara.</p>`,
    cam: { target: at('turning', 0.3, 1.6), az: 0, el: 5, dist: 23 }, lit: 'turning', scene: 'turning', look: {},
    fig: "Garis masa berpecah di sayap",
  },
  {
    kicker: '2.3', title: "Edaran", sub: "teorem Kutta–Joukowski",
    body: `
      <p class="lede">Putarkan silinder dalam aliran dan ia menarik udara bersamanya: aliran di satu sisi dilajukan, di sisi lain diperlahankan. Beza tekanan menolaknya ke sisi, iaitu <b>kesan Magnus</b> yang membengkokkan lintasan bola yang berputar.</p>
      <p>Jumlah pusaran ialah <b>edaran</b> Γ, kamiran garis halaju mengelilingi mana-mana gelung yang menutup jasad. <b>Teorem Kutta–Joukowski</b> menyatakan bahawa daya angkat seunit rentang pada <i>mana-mana</i> jasad dua dimensi dalam aliran unggul bergantung pada Γ sahaja:</p>
      <div class="eq">${tex(String.raw`L' = \rho_\infty V_\infty \Gamma, \qquad \Gamma = \oint \mathbf V \cdot d\mathbf s`)}</div>
      <p>Keratan sayap menghasilkan daya angkat kerana aliran di sekelilingnya membawa edaran. Contoh sebenar: kord ${M.KJ.c} m pada ${M.KJ.V} m/s di aras laut dengan <i>c<sub>l</sub></i> = ${M.KJ.cl} menghasilkan <i>L</i>′ = <i>q</i><sub>∞</sub><i>c c<sub>l</sub></i> = ${f(M.KJ.L, 0)} N setiap meter rentang, jadi Γ = ${f(M.KJ.gamma, 0)} m²/s.</p>
      <p>Teori unggul yang sama meramalkan <b>tiada daya seret</b> langsung (paradoks d’Alembert): daya seret memerlukan kelikatan, Bab 3.</p>
      <p class="hintline">Dua titik merah ialah tempat udara berhenti pada silinder; putaran menarik kedua-duanya ke bawah.</p>`,
    cam: { target: at('cylinder', 0, 1.8), az: -4, el: 6, dist: 17 }, lit: 'cylinder', scene: 'cylinder', look: {},
    fig: "Silinder berputar dalam aliran",
  },
  {
    kicker: '2.4', title: "Syarat Kutta", sub: "bagaimana sayap memilih edarannya",
    body: `
      <p class="lede">Aliran unggul membenarkan keratan mempunyai sebarang edaran. Tanpa edaran (kiri), udara yang datang di sepanjang bahagian bawah berpusing mengelilingi pinggir belakang yang tajam ke titik genangan di atas. Pusingan itu memerlukan laju tak terhingga, dan udara sebenar, yang agak likat, tidak dapat melakukannya.</p>
      <p>Sebaliknya, aliran menetap supaya ia meninggalkan pinggir belakang yang tajam dengan licin dari kedua-dua permukaan. Itulah <b>syarat Kutta</b>, dan ia menentukan Γ:</p>
      <div class="eq">${tex(String.raw`\text{flow leaves the trailing edge smoothly} \;\Rightarrow\; \Gamma \;\Rightarrow\; c_l`)}</div>
      <p>Bagi keratan ini pada ${d(M.JOUK.alpha).toFixed(0)}°, ia memberi <i>c<sub>l</sub></i> = ${f(M.J.cl, 3)}. Apabila sayap mula bergerak, aliran seketika memang mengelilingi pinggir itu, menumpahkan <b>pusaran permulaan</b> yang dibawa pergi ke hilir, dan meninggalkan edaran yang sama dan bertentangan terikat pada sayap.</p>
      <p class="hintline">Kiri: Γ = 0, tiada daya angkat. Kanan: edaran Kutta. Titik merah: titik genangan.</p>`,
    cam: { target: at('kutta', 0, 1.9), az: 0, el: 5, dist: 18 }, lit: 'kutta', scene: 'kutta', look: {},
    fig: "Tanpa dan dengan syarat Kutta",
  },
  {
    kicker: '2.5', title: "Lengkung daya angkat", sub: "pekali daya angkat melawan sudut serangan",
    body: `
      <p class="lede">Daya angkat seunit rentang ditulis sebagai pekali darab tekanan dinamik dan kord:</p>
      <div class="eq">${tex(String.raw`L' = q_\infty\, c\, c_l, \qquad c_l = 2\pi(\alpha - \alpha_{L0})`)}</div>
      <p><b>Teori aerofoil nipis</b> memberi garis lurus itu: kecerunan 2π setiap radian, ${f(2 * Math.PI * M.DEG, 3)} setiap darjah, bagi setiap keratan nipis, dan ofset yang ditetapkan oleh lengkungannya. Bagi 2412, <i>c<sub>l</sub></i> = ${f(M.clThin(0), 3)} pada α = 0 dan ${f(M.clThin(5 * M.DEG), 3)} pada 5°.</p>
      <p>Keratan sebenar mengikut garis itu sehingga, pada sudut tinggi, udara tidak lagi dapat mengikut permukaan atas dan tercerai daripadanya: <b>stall</b>. Daya angkat berhenti meningkat dan jatuh, dan daya seret melonjak. Aerofoil biasa mengalami stall sekitar 12° hingga 18°, pada <i>c<sub>l</sub></i> hampir 1.2 hingga 1.8, bergantung pada bentuk dan nombor Reynolds.</p>
      <p class="hintline">Lengkung tebal ialah ilustrasi: garis teori hingga ${d(M.LIFT.a1).toFixed(0)}°, membulat ke <i>c</i><sub><i>l</i>,max</sub> = ${f(M.CL_MAX, 2)} pada ${d(M.LIFT.aS).toFixed(0)}°, kemudian stall.</p>`,
    cam: { target: at('liftcurve', 0.8, 1.9), az: -4, el: 4, dist: 27 }, lit: 'liftcurve', scene: 'liftcurve', look: {},
    fig: "Daya angkat melawan sudut serangan",
  },
  {
    kicker: '2.6', title: "Momen dan pusat tekanan", sub: "tempat daya angkat bertindak",
    body: `
      <p class="lede">Tekanan juga memulas keratan. Di manakah anak panah daya angkat patut dilukis? Di mana-mana, jika momen disertakan; pilihan yang memudahkan ialah titik yang momen tentangnya tidak berubah dengan α, iaitu <b>pusat aerodinamik</b>. Teori aerofoil nipis meletakkannya pada <b>suku kord</b>:</p>
      <div class="eq">${tex(String.raw`c_{m,c/4} = \frac{\pi}{4}(A_2 - A_1) = \text{const}`)}</div>
      <p>Bagi 2412, teori memberi ${f(M.CM4, 3)}: pulasan kecil hidung ke bawah, pada setiap sudut. (Keratan simetri tidak mempunyainya.)</p>
      <p>Titik tempat daya angkat sahaja akan memberi momen yang betul, iaitu <b>pusat tekanan</b>, memang bergerak:</p>
      <div class="eq">${tex(String.raw`\frac{x_{cp}}{c} = \frac14 - \frac{c_{m,c/4}}{c_l}`)}</div>
      <p>Pada 2°, ia berada di ${f(M.xcp(2 * M.DEG), 3)}<i>c</i>; pada 8°, ${f(M.xcp(8 * M.DEG), 3)}<i>c</i>. Ia bergerak ke depan apabila daya angkat bertambah dan jauh ke belakang apabila daya angkat jatuh ke sifar. Itulah sebabnya pereka menggunakan pusat aerodinamik.</p>`,
    cam: { target: at('moment', -0.6, 1.7), az: -4, el: 5, dist: 12 }, lit: 'moment', scene: 'moment', look: {},
    fig: "Daya angkat pada c/4, dan pusat tekanan yang bergerak",
  },
];

export const PLATES = {
  naca: { text: `Garis luar NACA 2412 dibina daripada garis lengkungnya dan bentuk ketebalan piawai yang diletakkan padanya secara serenjang. Teori aerofoil nipis hanya memerlukan garis lengkung untuk memberi sudut daya angkat sifar dan momen.`,
    facts: () => [["lengkungan maksimum", `${f(M.NACA.m * 100, 0)}% c pada ${f(M.NACA.p * 100, 0)}% c`], ["ketebalan maksimum", `${f(M.TMAX.t * 100, 1)}% c pada ${f(M.TMAX.x * 100, 0)}% c`], ["sudut daya angkat sifar α_L0", `${f(d(M.AL0), 2)}°`], ["c_m tentang c/4", f(M.CM4, 3)]] },
  pressure: { text: `Setiap anak panah ialah pekali tekanan pada satu titik, serenjang dengan permukaan. Menjumlahkannya, diuraikan melintang angin, memberi daya angkat; di sepanjang angin ia saling membatalkan dengan tepat dalam aliran unggul, jadi tiada daya seret.`,
    facts: () => { const r = M.liftFromPressure(); return [["sudut serangan", `${d(M.JOUK.alpha).toFixed(0)}°`], ["puncak sedutan C_p", f(M.CP_MIN, 2)], ["c_l daripada tekanan", f(r.cl, 4)], ["c_l daripada 2Γ/(V∞c)", f(M.J.cl, 4)], ["c_d daripada tekanan", f(Math.abs(r.cd), 4)]]; } },
  turning: { text: `Ketulan merah dilepaskan dalam barisan menegak. Di atas ia mendahului, di bawah ia ketinggalan, dan di belakang keratan, garis arus condong ke bawah: aliran ke bawah yang membawa momentum yang sayap berikan kepada udara.`,
    facts: () => [["sudut serangan", `${d(M.JOUK.alpha).toFixed(0)}°`], ['c_l', f(M.J.cl, 3)], ["adakah ketulan atas dan bawah bertemu semula?", 'no']] },
  cylinder: { text: `Putaran membawa udara mengelilingi: lebih laju di atas, lebih perlahan di bawah, jadi tekanan di atas lebih rendah. Titik genangan menggelongsor ke bawah silinder. Daya angkat ialah ρVΓ dan menunjuk 90° daripada angin, ke arah sisi tempat putaran searah dengan aliran.`,
    facts: () => [["Γ / (V R)", f(M.CYL.gamma / M.CYL.R, 2)], ["titik genangan", `${f(Math.asin(M.CYL_SIN) / M.DEG, 1)}° di bawah paksi`], ["pekali daya angkat pada garis pusat", f(M.CYL_CL, 2)]] },
  kutta: { text: `Di kiri, dengan Γ = 0, titik genangan berada di permukaan atas berhampiran pinggir belakang, dan aliran dari bawah memusing pinggir tajam untuk sampai kepadanya. Di kanan, edaran telah memindahkan titik itu ke pinggir belakang itu sendiri.`,
    facts: () => [["kiri: Γ", "0, jadi c_l = 0"], ["kanan: Γ / (V∞ R)", f(M.J.gamma / M.J.R, 3)], ["kanan: c_l", f(M.J.cl, 3)]] },
  liftcurve: { text: `Garis teori putus-putus naik 2π setiap radian selama-lamanya; lengkung keratan sebenar membulat dan jatuh ketika stall, apabila aliran terpisah daripada permukaan atas.`,
    facts: s => { const a = M.liftA(s.c); return [['α', `${f(d(a), 1)}°`], ["c_l aerofoil nipis", f(M.clThin(a), 3)], ["c_l ilustrasi", f(M.clModel(a), 3)], ['c_l,max', `${f(M.CL_MAX, 2)} pada ${d(M.LIFT.aS).toFixed(0)}°`]]; } },
  moment: { text: `Anak panah dakwat ialah daya angkat yang diletakkan pada suku kord, dengan momen hidung ke bawahnya yang tetap; yang merah ialah daya angkat yang sama diletakkan sendirian pada pusat tekanan, yang memberi momen yang sama dengan sendirinya.`,
    facts: s => { const a = M.momA(s.c); return [['α', `${f(d(a), 1)}°`], ['c_l', f(M.clThin(a), 3)], ['c_m,c/4', f(M.CM4, 4)], ["x_cp / c", f(M.xcp(a), 3)]]; } },
};
