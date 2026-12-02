// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { SPOT } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => { const a = Math.abs(x).toFixed(n); return (x < 0 && +a ? '−' : '') + a; };
const g = (x, n = 3) => { const r = +x.toFixed(n); return (r < 0 ? '−' : '') + Math.abs(r); };
const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 3 } = {}) => ({ target: [SPOT[k][0] + dx, SPOT[k][1] + dy, 0], az, el, dist: dist * 1.38 });
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const Lm = M.L * 1e3, Cu = M.C * 1e6;
const OV = M.coeffs(M.R_OVER), CR = M.coeffs(M.R_CRIT), UN = M.UND;
const ipk = R => Math.max(...Array.from({ length: 2001 }, (_, k) => Math.abs(M.iNat(R, k / 1000))));

export const PAGES = [
  {
    kicker: "Bab 7", title: "Litar tertib kedua", sub: "Litar RLC, redaman dan ayunan",
    body: `
      <p class="lede">Letakkan kapasitor dan pearuh dalam satu litar dan sesuatu yang baharu berlaku. Tenaga boleh berpindah ulang-alik antara keduanya, daripada medan elektrik kapasitor kepada medan magnet pearuh dan kembali, maka litar boleh <b>berayun</b>.</p>
      <p>Dalam rajah, kapasitor ${Cu} µF yang dicas kepada ${M.V0} V dihidupkan ke atas perintang ${M.R_UNDER} Ω dan pearuh ${Lm} mH secara siri. Voltan tidak hanya mereput seperti dalam litar RC: ia melepasi sifar, berayun kembali, dan semakin reda, kira-kira ${g(M.F_D, 2)} kitaran setiap milisaat.</p>
      <p>Dua unsur penyimpan tenaga memberikan persamaan pembezaan tertib kedua: <b>litar tertib kedua</b>. Bab ini merangkumi:</p>
      <ul class="rules">
        <li><b>persamaan cirian</b> litar RLC siri, dan dua puncanya;</li>
        <li>tiga jenis sambutan: <b>lampau redam</b>, <b>redam genting</b> dan <b>kurang redam</b>;</li>
        <li><b>sambutan langkah</b> dan lajakan;</li>
        <li>tenaga berpindah antara kapasitor dan pearuh.</li>
      </ul>`,
    cam: cam('open', 25, { az: -6, el: 4, dx: -0.2 }), lit: 'opCurve', look: {}, scene: 'open',
    fig: "Litar RLC siri yang berayun",
  },
  {
    kicker: '7.1', title: "Persamaan cirian", sub: "s² + 2αs + ω₀² = 0",
    body: `
      <p class="lede">Dalam litar RLC siri, satu arus <i>i</i> mengalir melalui semua komponen. KVL mengelilingi gelung, dengan <i>i</i> = <i>C</i> d<i>v</i>/d<i>t</i> bagi voltan kapasitor <i>v</i>:</p>
      <div class="eq">${tex(String.raw`LC\,\frac{d^2v}{dt^2} + RC\,\frac{dv}{dt} + v = 0`)}</div>
      <p>Cuba <i>v</i> = <i>Ae<sup>st</sup></i>, seperti bagi mana-mana persamaan linear dengan pekali malar. Setiap terbitan menghasilkan satu <i>s</i>, dan selepas membahagi, tinggal <b>persamaan cirian</b>:</p>
      <div class="eq">${tex(String.raw`s^2 + 2\alpha s + \omega_0^2 = 0, \qquad \alpha = \frac{R}{2L}, \quad \omega_0 = \frac{1}{\sqrt{LC}}`)}</div>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm \sqrt{\alpha^2 - \omega_0^2}`)}</div>
      <p><b>α</b> ialah <b>pekali pelembapan</b> dan <b>ω₀</b> ialah <b>frekuensi salunan</b>, kedua-duanya dalam s⁻¹ (rad/s). Dengan ${Lm} mH dan ${Cu} µF, ω₀ = 1/√(${tex.inline(String.raw`10^{-8}`)}) = ${g(M.W0 * 1000)} rad/s, walau berapa pun <i>R</i>.</p>
      <p>Rajah memplotkan dua punca pada <b>satah-s</b> apabila <i>R</i> disapu daripada 0 hingga ${M.R_MAX} Ω. Selagi α &lt; ω₀, punca kuasa dua adalah khayalan dan kedua-dua punca ialah pasangan kompleks pada bulatan berjejari ω₀. Pada α = ω₀ keduanya bertemu pada paksi nyata; seterusnya, keduanya berpisah di sepanjang paksi itu. Kedudukan punca menentukan segala-galanya:</p>
      ${rows(['', 'condition', 'roots', 'here'], [['overdamped', "α &gt; ω₀", "dua nyata", `<i>R</i> &gt; ${g(M.R_CRIT)} Ω`], ["redam genting", "α = ω₀", "satu nyata, berulang", `<i>R</i> = ${g(M.R_CRIT)} Ω`], ['underdamped', "α &lt; ω₀", "pasangan kompleks", `<i>R</i> &lt; ${g(M.R_CRIT)} Ω`]])}
      <p>Rintangan pemisah ialah <i>R</i> = 2√(<i>L</i>/<i>C</i>) = ${g(M.R_CRIT)} Ω.</p>`,
    cam: cam('roots', 25, { az: 6, dx: -0.2 }), lit: 'rtRoots', look: {}, scene: 'roots',
    fig: "Punca pada satah-s apabila R disapu",
  },
  {
    kicker: '7.2', title: "Terlebih lembap", sub: "dua punca nyata",
    body: `
      <p class="lede">Dengan <i>R</i> = ${M.R_OVER} Ω, α = ${M.R_OVER}/(2 × ${M.L}) = ${g(M.alphaOf(M.R_OVER) * 1000)} s⁻¹, lebih besar daripada ω₀. Punca-puncanya nyata:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = ${g((OV.s1 + OV.s2) * 500)} \pm \sqrt{${g(-(OV.s1 + OV.s2) * 500)}^2 - ${g(M.W0 * 1000)}^2} = ${g((OV.s1 + OV.s2) * 500)} \pm ${g((OV.s1 - OV.s2) * 500)}`)}</div>
      <p>jadi <i>s</i><sub>1</sub> = ${g(OV.s1 * 1000)} s⁻¹ dan <i>s</i><sub>2</sub> = ${g(OV.s2 * 1000)} s⁻¹. Sambutannya ialah dua eksponen yang mereput:</p>
      <div class="eq">${tex(String.raw`v(t) = A_1 e^{s_1 t} + A_2 e^{s_2 t}`)}</div>
      <p>Dua anu memerlukan dua syarat awal. Voltan kapasitor tidak boleh melonjak, jadi <i>v</i>(0) = ${M.V0} V. Arus pearuh juga tidak boleh melonjak, dan ia bermula pada sifar, jadi <i>i</i>(0) = <i>C</i> d<i>v</i>/d<i>t</i>(0) = 0:</p>
      <div class="eq">${tex(String.raw`A_1 + A_2 = ${M.V0}, \qquad s_1A_1 + s_2A_2 = 0`)}</div>
      <p>menghasilkan <i>A</i><sub>1</sub> = ${g(OV.A1, 2)} V dan <i>A</i><sub>2</sub> = ${g(OV.A2, 2)} V. Sebutan yang cepat lenyap dalam sebahagian kecil milisaat; sebutan yang perlahan, dengan pemalar masa 1/${g(-OV.s1 * 1000)} s = ${g(-1 / OV.s1)} ms, menentukan berapa lama masa yang diambil. Voltan menurun ke sifar tanpa melepasinya. Rintangan yang lebih besar menggerakkan <i>s</i><sub>1</sub> ke arah sifar dan menjadikannya lebih perlahan lagi.</p>`,
    cam: cam('over', 25, { az: -6, dx: -0.2 }), lit: 'ovCurve', look: {}, scene: 'over',
    fig: "Sambutan terlebih lembap",
  },
  {
    kicker: '7.3', title: "Lembap genting", sub: "satu punca berulang",
    body: `
      <p class="lede">Dengan <i>R</i> = ${g(M.R_CRIT)} Ω tepat, α = ω₀ = ${g(M.W0 * 1000)} s⁻¹ dan punca kuasa dua lenyap: kedua-dua punca ialah −α. Dua salinan satu eksponen bukanlah dua penyelesaian yang tak bersandar, dan yang kedua menjadi <i>te</i><sup>−α<i>t</i></sup>:</p>
      <div class="eq">${tex(String.raw`v(t) = (B_1 + B_2 t)\,e^{-\alpha t}`)}</div>
      <p>Daripada <i>v</i>(0) = ${M.V0} V, <i>B</i><sub>1</sub> = ${M.V0} V. Daripada d<i>v</i>/d<i>t</i>(0) = 0, <i>B</i><sub>2</sub> − α<i>B</i><sub>1</sub> = 0, jadi <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub> = ${g(CR.B2 * 1000)} V/s.</p>
      <p>Inilah kadar paling cepat voltan boleh kembali ke sifar tanpa melampaui: dengan rintangan yang lebih kecil ia akan melepasi sifar, dengan rintangan yang lebih besar ia akan terlebih lembap dan lebih perlahan. Arus mencapai puncak ${g(ipk(M.R_CRIT), 1)} mA, pada <i>t</i> = 1/α = ${g(1 / CR.a, 2)} ms.</p>
      <p>Pereka bentuk menyasarkan pelembapan hampir genting di mana lajakan membahayakan tetapi kelajuan penting: jarum meter yang patut mantap tanpa bergoyang, penyerap hentak kereta (sistem tertib kedua mekanikal), kepala cakera keras yang bergerak antara trek.</p>`,
    cam: cam('critical', 25, { az: 6, dx: -0.2 }), lit: 'crCurve', look: {}, scene: 'critical',
    fig: "Sambutan lembap genting",
  },
  {
    kicker: '7.4', title: "Kurang lembap", sub: "berayun",
    body: `
      <p class="lede">Dengan <i>R</i> = ${M.R_UNDER} Ω, α = ${g(UN.a * 1000)} s⁻¹ kurang daripada ω₀, dan punca-puncanya kompleks:</p>
      <div class="eq">${tex(String.raw`s_{1,2} = -\alpha \pm j\omega_d, \qquad \omega_d = \sqrt{\omega_0^2 - \alpha^2} = \sqrt{${g(M.W0 * 1000)}^2 - ${g(UN.a * 1000)}^2} = ${g(UN.wd * 1000)}\ \text{rad/s}`)}</div>
      <p>Menurut rumus Euler, <i>e</i><sup>±<i>j</i>ω<i><sub>d</sub>t</i></sup> bergabung menjadi kosinus dan sinus. Sambutannya ialah sinusoid pada <b>frekuensi terlembap</b> ω<sub><i>d</i></sub>, di dalam sampul yang mereput:</p>
      <div class="eq">${tex(String.raw`v(t) = e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Daripada syarat awal, <i>B</i><sub>1</sub> = ${M.V0} V dan <i>B</i><sub>2</sub> = α<i>B</i><sub>1</sub>/ω<sub><i>d</i></sub> = ${g(UN.B2)} V. Voltan berayun dengan tempoh 2π/ω<sub><i>d</i></sub> = ${g(M.T_D, 3)} ms (${g(M.F_D * 1000, 0)} Hz) manakala sampul (biru) mengecil sebagai <i>e</i><sup>−α<i>t</i></sup>, dengan faktor <i>e</i> setiap ${g(1 / UN.a, 3)} ms.</p>
      <p>Apabila <i>R</i> → 0, α → 0: ayunan tidak pernah padam dan ω<sub><i>d</i></sub> → ω₀. Litar LC unggul berayun selama-lamanya pada ω₀, prinsip bagi setiap penala radio.</p>
      ${rows(["<i>R</i>", 'type', "punca (s⁻¹)", "puncak |<i>i</i>|"], [[`${M.R_OVER} Ω`, 'over', `${g(OV.s1 * 1000)}, ${g(OV.s2 * 1000)}`, `${g(ipk(M.R_OVER), 1)} mA`], [`${g(M.R_CRIT)} Ω`, 'critical', `${g(-CR.a * 1000)} twice`, `${g(ipk(M.R_CRIT), 1)} mA`], [`${M.R_UNDER} Ω`, 'under', `${g(-UN.a * 1000)} ± <i>j</i>${g(UN.wd * 1000)}`, `${g(ipk(M.R_UNDER), 1)} mA`]])}`,
    cam: cam('under', 25, { az: -6, dx: -0.2 }), lit: 'unEnvelope', look: {}, scene: 'under',
    fig: "Sambutan kurang lembap",
  },
  {
    kicker: '7.5', title: "Sambutan langkah", sub: "nilai akhir tambah sambutan semula jadi",
    body: `
      <p class="lede">Pada <i>t</i> = 0 sumber ${M.VS} V disambungkan kepada litar RLC siri (<i>R</i> = ${M.R_UNDER} Ω) dengan kapasitor kosong dan tiada arus mengalir.</p>
      <p>Jawapannya ialah <b>nilai akhir</b> tambah sambutan semula jadi daripada tiga jenis yang sama:</p>
      <div class="eq">${tex(String.raw`v(t) = v(\infty) + e^{-\alpha t}\,(B_1\cos\omega_d t + B_2\sin\omega_d t)`)}</div>
      <p>Dalam arus terus mantap, kapasitor ialah litar terbuka dan pearuh ialah litar pintas, jadi tiada arus mengalir dan <i>v</i>(∞) = ${M.VS} V. Syarat awalnya ialah <i>v</i>(0) = 0 dan d<i>v</i>/d<i>t</i>(0) = <i>i</i>(0)/<i>C</i> = 0, menghasilkan <i>B</i><sub>1</sub> = −${M.VS} V dan <i>B</i><sub>2</sub> = −${g(UN.B2)} V.</p>
      <p>Voltan <b>melajak</b>. Puncak pertamanya tiba setengah ayunan selepas suis ditutup, pada π/ω<sub><i>d</i></sub> = ${g(M.T_PEAK, 3)} ms, iaitu</p>
      <div class="eq">${tex(String.raw`v_{peak} = ${M.VS}\,\big(1 + e^{-\alpha\pi/\omega_d}\big) = ${f(M.V_PEAK)}\ \text{V}`)}</div>
      <p>lajakan ${g(M.OVERSHOOT * 100, 1)}%. Buat seketika kapasitor menyimpan voltan yang lebih besar daripada voltan sumber: pearuh, yang membawa arus, terus menolak cas ke atasnya selepas voltan mencapai ${M.VS} V.</p>
      <p>Lajakan dan ayunan pada langkah ialah apa yang anda lihat pada osiloskop apabila tepi digital yang pantas memacu surih yang panjang: kearuhan dan kemuatan surih itu membentuk litar RLC kurang lembap.</p>`,
    cam: cam('step', 25, { az: 6, dx: -0.2 }), lit: 'spCurve', look: {}, scene: 'step',
    fig: "Sambutan langkah dengan lajakan",
  },
  {
    kicker: '7.6', title: "Tenaga berulang-alik", sub: "½Cv² ⇄ ½Li²",
    body: `
      <p class="lede">Ayunan itu ialah tenaga yang bergerak. Kembali kepada litar kurang lembap dalam 7.4: kapasitor bermula dengan ½<i>CV</i><sub>0</sub>² = ½ × ${tex.inline(String.raw`10^{-6}`)} × ${M.V0}² = ${g(M.W_TOTAL)} µJ dan pearuh tanpa tenaga.</p>
      <p>Apabila kapasitor discas, arus terbina dalam pearuh dan tenaga berpindah ke medan magnetnya (merah). Apabila voltan kapasitor melepasi sifar, semua tenaga yang tinggal berada dalam pearuh; arusnya kemudian terus mengalir dan mengecas kapasitor ke arah yang bertentangan (biru). Dua kali setiap ayunan, tenaga membuat perjalanan pergi balik.</p>
      <p>Pada setiap perjalanan perintang mengambil bahagiannya, ${tex.inline(String.raw`\int i^2R\,dt`)}, jadi jumlah (hitam) hanya menurun. Ia menurun paling cepat apabila arus paling besar dan berhenti seketika apabila arus sifar.</p>
      <p>Kualiti sesebuah resonator selalunya dinyatakan sebagai berapa kali ia berayun sebelum tenaganya habis. Nisbah itu, <b>faktor kualiti <i>Q</i></b>, muncul semula dalam Bab 9, tempat ia menentukan setajam mana litar tertala memilih satu frekuensi daripada banyak frekuensi.</p>
      ${rows(['', 'mechanical', 'electrical'], [['inertia', "jisim <i>m</i>", "kearuhan <i>L</i>"], ['spring', "kekukuhan <i>k</i>", "1/<i>C</i>"], ['friction', "pelembapan <i>b</i>", "rintangan <i>R</i>"], ["frekuensi tabii", "√(<i>k</i>/<i>m</i>)", "1/√(<i>LC</i>)"]])}
      <p>Jadual itu ialah persamaan yang sama dua kali: jisim pada spring dengan geseran ialah litar RLC siri.</p>`,
    cam: cam('energy', 16, { az: 5 }), lit: 'enTotal', look: {}, scene: 'energy',
    fig: "Tenaga dalam kapasitor dan pearuh",
  },
];

const r = (x, n = 2) => f(x, n);
const tt = c => M.cursor(c, M.T_END);
const nat = (R, label) => ({
  Circuit: { text: `Kapasitor ${Cu} µF yang bercas, ${R} Ω dan ${Lm} mH secara siri.`, facts: () => [['type', M.kind(R)], ['α', `${g(M.alphaOf(R) * 1000)} s⁻¹`], ['ω₀', `${g(M.W0 * 1000)} rad/s`]] },
  Others: { text: "Dua rintangan lain, sebagai perbandingan.", facts: () => [] },
  Curve: { text: label, facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vNat(R, t))} V`], ['i', `${r(M.iNat(R, t), 1)} mA`]]; } },
});
const pre = (k, o) => Object.fromEntries(Object.entries(o).map(([a, b]) => [k + a, b]));
export const PLATES = {
  ...pre('op', nat(M.R_UNDER, "Voltan kapasitor, berayun dan mereput.")),
  rtCircuit: { text: "Litar RLC siri, dengan rintangannya disapu.", facts: () => [['L', `${Lm} mH`], ['C', `${Cu} µF`]] },
  rtLocus: { text: "Laluan punca: mengelilingi bulatan berjejari ω₀ ketika kurang lembap, kemudian di sepanjang paksi nyata.", facts: () => [['ω₀', `${g(M.W0 * 1000)} rad/s`], ["R genting", `${g(M.R_CRIT)} Ω`]] },
  rtRoots: { text: "Dua punca bagi R sekarang.", facts: s => { const R = M.rSweep(s.c), k = M.roots(R); return [['R', `${r(R, 0)} Ω`], ['type', M.kind(R)], ['roots', k.im ? `${r(k.re[0] * 1000, 0)} ± j${r(k.im * 1000, 0)}` : `${r(k.re[0] * 1000, 0)}, ${r(k.re[1] * 1000, 0)}`]]; } },
  ...pre('ov', nat(M.R_OVER, "Terlebih lembap: kembali ke sifar dengan perlahan, tanpa melepasinya.")),
  ...pre('cr', nat(M.R_CRIT, "Lembap genting: kembali paling cepat tanpa lajakan.")),
  ...pre('un', nat(M.R_UNDER, "Kurang lembap: sinusoid terlembap.")),
  unEnvelope: { text: "Sampul e^(−αt) tempat ayunan itu berada di dalamnya.", facts: () => [['α', `${g(UN.a * 1000)} s⁻¹`], ['ω_d', `${g(UN.wd * 1000)} rad/s`]] },
  spCircuit: { text: "Sumber yang disambungkan kepada litar RLC siri.", facts: () => [['V_s', `${M.VS} V`], ['R', `${M.R_UNDER} Ω`]] },
  spFinal: { text: "Tempat voltan berakhir: voltan sumber.", facts: () => [['v(∞)', `${M.VS} V`]] },
  spCurve: { text: "Sambutan langkah: lajakan, kemudian berayun menurun ke nilai akhir.", facts: s => { const t = tt(s.c); return [['t', `${r(t, 3)} ms`], ['v', `${r(M.vStep(t))} V`], ['peak', `${r(M.V_PEAK)} V`]]; } },
  enC: { text: "Tenaga dalam medan elektrik kapasitor.", facts: s => [['½Cv²', `${r(M.wC(tt(s.c)), 1)} µJ`]] },
  enL: { text: "Tenaga dalam medan magnet pearuh.", facts: s => [['½Li²', `${r(M.wL(tt(s.c)), 1)} µJ`]] },
  enTotal: { text: "Jumlah: ia hanya menurun, kerana perintang menukarkan tenaga kepada haba.", facts: s => { const t = tt(s.c); return [['stored', `${r(M.wC(t) + M.wL(t), 1)} µJ`], ["haba setakat ini", `${r(M.W_TOTAL - M.wC(t) - M.wL(t), 1)} µJ`]]; } },
};
