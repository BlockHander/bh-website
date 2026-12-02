// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { CENTER } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-12 ? '−' : '') + Math.abs(x).toFixed(n);
const t = s => tex.inline(s);
const cam = (k, dist, { az = 0, el = 4, dx = 0, dy = 0 } = {}) => ({ target: [CENTER[k][0] + dx, CENTER[k][1] + dy, 0], az, el, dist });
const pair = (a, b, dist, az = 0) => ({ target: [(CENTER[a][0] + CENTER[b][0]) / 2, (CENTER[a][1] + CENTER[b][1]) / 2, 0], az, el: 4, dist });

export const PAGES = [
  {
    kicker: "Bab 5", title: "Transformasi Laplace", sub: "mengubah kalkulus menjadi aljabar",
    body: `
      <p class="lede">Transformasi Laplace mengubah fungsi waktu <i>t</i> menjadi fungsi dari variabel baru <i>s</i>. Turunan menjadi perkalian dengan <i>s</i>, sehingga persamaan diferensial menjadi soal aljabar.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>Lembar atas menunjukkan ${t(String.raw`e^{-st}f(t)`)} untuk ${t(String.raw`f(t) = e^{t/2}`)}; luas merahnya adalah satu bilangan. Ubah <i>s</i> dan luasnya berubah: lembar bawah mencatat setiap luas sebagai tinggi. Kurva itulah transformasinya.</p>
      <p>Transformasi ini unggul di tempat bab sebelumnya kesulitan: gaya yang menyala dan padam (5.3), pukulan mendadak (5.4), dan respons terhadap masukan apa pun (5.5).</p>`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "Satu luas untuk setiap s",
  },
  {
    kicker: '5.1', title: "Definisi dan tabel", sub: "transformasi fungsi-fungsi yang lazim",
    body: `
      <p class="lede">Untuk ${t(String.raw`f(t) = e^{at}`)} integralnya adalah ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, yang berhingga hanya bila <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>Dengan <i>a</i> = ½ dan <i>s</i> = ${M.S_EX}, luas merahnya adalah ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. Saat <i>s</i> turun menuju ½, integran meluruh lebih lambat, luasnya membesar, dan di ½ luasnya menjadi tak hingga: garis putus-putus.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>Transformasi ini linear, dan perkalian dengan ${t('e^{at}')} menggesernya: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Integrasi parsial memberi aturan yang membuatnya berguna:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>Integralnya ada selama <i>f</i> kontinu sepotong-sepotong dan tumbuh tidak lebih cepat dari suatu ${t(String.raw`Ce^{at}`)}.</p>`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "Menyelesaikan masalah nilai awal", sub: "transformasikan, selesaikan, balikkan",
    body: `
      <p class="lede">Transformasikan persamaan beserta syarat awalnya, selesaikan untuk <i>Y</i>(<i>s</i>), lalu bacakan kembali <i>y</i>(<i>t</i>) dari tabel.</p>
      <p>Untuk ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Setiap bagian ada di tabel, sehingga</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>Syarat awal masuk sejak awal, sehingga tidak ada konstanta yang tersisa untuk dicocokkan. Akar-akar ${t(String.raw`s^2 - s - 2`)}, yaitu <b>kutub</b> dari <i>Y</i>, adalah akar persamaan karakteristik: setiap kutub <i>p</i> memberi suku ${t('e^{pt}')}. Kutub di 2 membuat solusi membesar; pada <i>t</i> = 2 nilainya ${f(M.yivp(2))}, hampir seluruhnya dari suku biru.</p>`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "Fungsi tangga", sub: "gaya yang menyala dan padam",
    body: `
      <p class="lede">Tangga satuan ${t('u_c(t)')} bernilai 0 sebelum <i>t</i> = <i>c</i> dan 1 sesudahnya. Pulsa yang menyala dari 1 sampai 4 adalah ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Menunda suatu fungsi sebesar <i>c</i> mengalikan transformasinya dengan ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>Untuk ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>dan ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} adalah transformasi dari ${t(String.raw`1 - e^{-t}`)}. Menggesernya sebesar 1 dan 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>Responsnya naik menuju 1 selama gaya menyala, mencapai ${f(M.ystep(M.OFF), 3)} pada <i>t</i> = 4, lalu meluruh. Satu rumus mencakup ketiga rentang waktu itu.</p>`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "Impuls", sub: "fungsi delta",
    body: `
      <p class="lede">Pukulan palu memberikan impuls berhingga dalam waktu hampir nol. Pukulan ideal pada <i>t</i> = <i>c</i> adalah <b>fungsi delta</b> δ(<i>t</i> − <i>c</i>): nol di mana-mana kecuali di <i>c</i>, dengan luas total 1.</p>
      <p>Ia adalah limit dari pulsa yang makin tinggi dan makin sempit dengan luas 1, dan transformasinya adalah limit dari transformasi pulsa-pulsa itu:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>Sebuah massa dengan ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, dalam keadaan diam, dihantam pada <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>Tidak terjadi apa-apa sampai pukulan itu. Lalu massa meninggalkan keadaan diam dengan kecepatan 1, sebesar impulsnya, dan berayun lalu menetap. Ia naik paling tinggi pada <i>t</i> = π + π/4, sebesar ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "Pukulan pada t = π",
  },
  {
    kicker: '5.5', title: "Konvolusi", sub: "respons terhadap masukan apa pun",
    body: `
      <p class="lede">Transformasi suatu hasil kali bukanlah hasil kali transformasi, tetapi transformasi suatu <b>konvolusi</b> memang demikian:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>Untuk ${t(String.raw`y'' + 2y' + 2y = g(t)`)} dari keadaan diam, ${t(String.raw`Y = H(s)G(s)`)} dengan <b>fungsi transfer</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Inversnya ${t(String.raw`h(t) = e^{-t}\sin t`)} adalah respons impuls dari 5.4, dan</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Bacalah sebagai jumlah pukulan: masukan pada setiap waktu τ sebelumnya adalah impuls kecil ${t(String.raw`g(\tau)\,d\tau`)}, dan pengaruhnya pada waktu <i>t</i> adalah ${t(String.raw`h(t - \tau)`)} kali impuls itu.</p>
      <p>Lembar atas menggeser respons yang dibalik ${t(String.raw`h(t - \tau)`)} sepanjang pulsa ${t(String.raw`g = u_1 - u_4`)}; luas merah hasil kali keduanya adalah <i>y</i>(<i>t</i>), yang diplot di bawah. Satu <i>h</i> memberi respons terhadap setiap masukan.</p>`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) dikali f(t) = e^(t/2): bersama-sama e^(−(s − ½)t), meluruh bila s > ½.", facts: s => [['s', ff(sAt(s))], ["laju peluruhan", ff(sAt(s) - M.A1)]] },
  area: { text: "Luas di bawahnya dari 0 sampai ∞. Nilainya adalah F(s).", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): setiap titik adalah satu luas dari lembar di atas.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "Pada s = ½ integran berhenti meluruh dan luasnya tak hingga. Transformasi hanya ada untuk s > ½.", facts: () => [['s', '½']] },
  sNow: { text: "s saat ini, dan luasnya sebagai tinggi.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "Suku dari kutub s = 2: koefisien 1/3, membesar.", facts: () => [["pada t = 2", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "Suku dari kutub s = −1: koefisien 2/3, meluruh.", facts: () => [["pada t = 2", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "Jumlahnya, yaitu solusinya: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "Suku yang meluruh (abu-abu) dan yang membesar (biru) ditumpuk pada t yang bergerak.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "Gayanya: 1 dari t = 1 sampai t = 4, selain itu 0.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "Seluruh solusi, dalam satu rumus.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "Respons seiring waktu berjalan: ia baru mulai saat gayanya mulai.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "Sebuah massa dengan y″ + 2y′ + 2y = δ(t − π), dalam keadaan diam.", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "Impuls pada t = π, digambar sebagai panah karena ia tidak punya tinggi, hanya luas: 1.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "Responsnya: nol, lalu e^(−(t−π)) sin(t − π).", facts: () => [["puncak pada", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "Pulsa masukan g.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): respons impuls yang dibalik, awalnya di τ = t.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ). Luasnya, ∫₀ᵗ h(t − τ)g(τ) dτ, adalah respons pada waktu t.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "y = h ∗ g untuk setiap t: respons terhadap pulsa.", facts: () => [["tertinggi pada", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "t saat ini dan luasnya, sebagai tinggi.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
