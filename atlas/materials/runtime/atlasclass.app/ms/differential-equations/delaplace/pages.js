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
    kicker: "Bab 5", title: "Jelmaan Laplace", sub: "menukar kalkulus kepada algebra",
    body: `
      <p class="lede">Jelmaan Laplace menukar fungsi masa <i>t</i> kepada fungsi pemboleh ubah baharu <i>s</i>. Terbitan menjadi pendaraban dengan <i>s</i>, jadi persamaan pembezaan menjadi masalah algebra.</p>
      <div class="eq">${tex(String.raw`F(s) = \mathcal{L}\{f\}(s) = \int_0^\infty e^{-st} f(t)\,dt`)}</div>
      <p>Helaian atas menunjukkan ${t(String.raw`e^{-st}f(t)`)} untuk ${t(String.raw`f(t) = e^{t/2}`)}; luas merahnya ialah satu nombor. Ubah <i>s</i> dan luas berubah: helaian bawah merekodkan setiap luas sebagai ketinggian. Lengkung itu ialah jelmaan.</p>
      <p>Jelmaan ini bersinar di tempat bab terakhir bergelut: paksaan yang dihidupkan dan dimatikan (5.3), hentaman mengejut (5.4), dan sambutan kepada sebarang input (5.5).</p>
`,
    cam: pair('defT', 'defS', 23, 12), lit: 'area', look: {}, scene: 'def',
    fig: "Satu luas bagi setiap s",
  },
  {
    kicker: '5.1', title: "Takrif dan jadual", sub: "jelmaan fungsi yang biasa",
    body: `
      <p class="lede">Bagi ${t(String.raw`f(t) = e^{at}`)} kamiran ialah ${t(String.raw`\int_0^\infty e^{-(s - a)t}\,dt`)}, yang terhingga hanya apabila <i>s</i> &gt; <i>a</i>:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{e^{at}\} = \frac{1}{s - a}, \qquad s > a`)}</div>
      <p>Dengan <i>a</i> = ½ dan <i>s</i> = ${M.S_EX}, luas merah ialah ${t(String.raw`1/1.5`)} = ${f(M.F_EX, 4)}. Apabila <i>s</i> turun menghampiri ½ kamiran itu mereput lebih perlahan, luas bertambah, dan pada ½ ia menjadi tak terhingga: garis putus-putus.</p>
      <table class="data">
        <tr><th><i>f</i>(<i>t</i>)</th><td>1</td><td>${t('t^n')}</td><td>${t('e^{at}')}</td><td>${t(String.raw`\sin bt`)}</td><td>${t(String.raw`\cos bt`)}</td></tr>
        <tr><th><i>F</i>(<i>s</i>)</th><td>${t(String.raw`\frac1s`)}</td><td>${t(String.raw`\frac{n!}{s^{n+1}}`)}</td><td>${t(String.raw`\frac{1}{s - a}`)}</td><td>${t(String.raw`\frac{b}{s^2 + b^2}`)}</td><td>${t(String.raw`\frac{s}{s^2 + b^2}`)}</td></tr>
      </table>
      <p>Jelmaan ini linear, dan mendarab dengan ${t('e^{at}')} menganjakkannya: ${t(String.raw`\mathcal{L}\{e^{at}f\} = F(s - a)`)}. Pengamiran separa memberikan petua yang menjadikannya berguna:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{y'\} = sY - y(0), \qquad \mathcal{L}\{y''\} = s^2Y - sy(0) - y'(0)`)}</div>
      <p>Kamiran itu wujud apabila <i>f</i> selanjar secara cebis demi cebis dan tidak bertambah lebih pantas daripada sesetengah ${t(String.raw`Ce^{at}`)}.</p>
`,
    cam: pair('defT', 'defS', 22), lit: 'transform', look: {}, scene: 'def',
    fig: "L{e^(t/2)} = 1/(s − ½)",
  },
  {
    kicker: '5.2', title: "Menyelesaikan masalah nilai awal", sub: "jelmakan, selesaikan, songsangkan",
    body: `
      <p class="lede">Jelmakan persamaan itu, termasuk syarat awal, selesaikan untuk <i>Y</i>(<i>s</i>), kemudian baca <i>y</i>(<i>t</i>) semula daripada jadual.</p>
      <p>Bagi ${t(String.raw`y'' - y' - 2y = 0,\ y(0) = 1,\ y'(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`\begin{aligned} (s^2Y - s) - (sY - 1) - 2Y &= 0 \\ (s^2 - s - 2)\,Y &= s - 1 \\ Y &= \frac{s - 1}{(s - 2)(s + 1)} = \frac{1/3}{s - 2} + \frac{2/3}{s + 1} \end{aligned}`)}</div>
      <p>Setiap bahagian ada dalam jadual, jadi</p>
      <div class="eq">${tex(String.raw`y = \tfrac13 e^{2t} + \tfrac23 e^{-t}`)}</div>
      <p>Syarat awal dimasukkan pada permulaan, jadi tiada pemalar tinggal untuk dipadankan. Punca ${t(String.raw`s^2 - s - 2`)}, iaitu <b>kutub</b> bagi <i>Y</i>, ialah punca persamaan cirian: setiap kutub <i>p</i> memberikan sebutan ${t('e^{pt}')}. Kutub pada 2 menjadikan penyelesaian bertambah; menjelang <i>t</i> = 2 ia ialah ${f(M.yivp(2))}, hampir semuanya daripada sebutan biru.</p>
`,
    cam: cam('ivp', 22, { az: -5 }), lit: 'ivpNow', look: {}, scene: 'ivp',
    fig: "y = ⅓e^(2t) + ⅔e^(−t)",
  },
  {
    kicker: '5.3', title: "Fungsi langkah", sub: "paksaan yang dihidupkan dan dimatikan",
    body: `
      <p class="lede">Langkah unit ${t('u_c(t)')} ialah 0 sebelum <i>t</i> = <i>c</i> dan 1 selepasnya. Denyut yang hidup dari 1 hingga 4 ialah ${t(String.raw`u_1(t) - u_4(t)`)}.</p>
      <p>Melewatkan fungsi sebanyak <i>c</i> mendarab jelmaannya dengan ${t('e^{-cs}')}:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{u_c(t)\,f(t - c)\} = e^{-cs}F(s), \qquad \mathcal{L}\{u_c\} = \frac{e^{-cs}}{s}`)}</div>
      <p>Bagi ${t(String.raw`y' + y = u_1(t) - u_4(t),\ y(0) = 0`)}:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-s} - e^{-4s}}{s(s + 1)}, \qquad \frac{1}{s(s + 1)} = \frac1s - \frac{1}{s + 1}`)}</div>
      <p>dan ${t(String.raw`\tfrac1s - \tfrac{1}{s+1}`)} ialah jelmaan bagi ${t(String.raw`1 - e^{-t}`)}. Menganjakkannya sebanyak 1 dan 4:</p>
      <div class="eq">${tex(String.raw`y = u_1(t)\left(1 - e^{-(t-1)}\right) - u_4(t)\left(1 - e^{-(t-4)}\right)`)}</div>
      <p>Sambutan menaik menghampiri 1 semasa paksaan hidup, mencapai ${f(M.ystep(M.OFF), 3)} pada <i>t</i> = 4, kemudian mereput. Satu rumus meliputi ketiga-tiga tempoh masa itu.</p>
`,
    cam: cam('step', 21, { az: 5 }), lit: 'stepNow', look: {}, scene: 'step',
    fig: "y′ + y = u₁(t) − u₄(t)",
  },
  {
    kicker: '5.4', title: "Impuls", sub: "fungsi delta",
    body: `
      <p class="lede">Hentaman tukul menyampaikan impuls terhingga dalam masa yang hampir tiada. Hentaman unggul pada <i>t</i> = <i>c</i> ialah <b>fungsi delta</b> δ(<i>t</i> − <i>c</i>): sifar di mana-mana kecuali pada <i>c</i>, dengan jumlah luas 1.</p>
      <p>Ia ialah had denyut yang semakin tinggi dan sempit dengan luas 1, dan jelmaannya ialah had jelmaan denyut itu:</p>
      <div class="eq">${tex(String.raw`\mathcal{L}\{\delta(t - c)\} = e^{-cs}`)}</div>
      <p>Jisim dengan ${t(String.raw`y'' + 2y' + 2y = \delta(t - \pi)`)}, pada rehat, dihentam pada <i>t</i> = π:</p>
      <div class="eq">${tex(String.raw`Y = \frac{e^{-\pi s}}{(s + 1)^2 + 1} \quad\Rightarrow\quad y = u_\pi(t)\,e^{-(t - \pi)}\sin(t - \pi)`)}</div>
      <p>Tiada apa-apa berlaku sehingga hentaman. Kemudian jisim meninggalkan rehat dengan halaju 1, saiz impuls itu, lalu berayun dan menetap. Ia naik paling tinggi pada <i>t</i> = π + π/4, kepada ${t(String.raw`e^{-\pi/4}/\sqrt2`)} ≈ ${f(M.IMP_PEAK, 3)}.</p>
`,
    cam: cam('impulse', 22, { az: 8, dx: -1.6, dy: 0.8 }), lit: 'delta', look: {}, scene: 'impulse',
    fig: "Hentaman pada t = π",
  },
  {
    kicker: '5.5', title: "Konvolusi", sub: "sambutan kepada sebarang input",
    body: `
      <p class="lede">Jelmaan hasil darab bukan hasil darab jelmaan, tetapi jelmaan <b>konvolusi</b> ialah:</p>
      <div class="eq">${tex(String.raw`(h * g)(t) = \int_0^t h(t - \tau)\,g(\tau)\,d\tau, \qquad \mathcal{L}\{h * g\} = H(s)\,G(s)`)}</div>
      <p>Bagi ${t(String.raw`y'' + 2y' + 2y = g(t)`)} dari rehat, ${t(String.raw`Y = H(s)G(s)`)} dengan <b>fungsi pindah</b> ${t(String.raw`H = \frac{1}{s^2 + 2s + 2}`)}. Songsangannya ${t(String.raw`h(t) = e^{-t}\sin t`)} ialah sambutan impuls dalam 5.4, dan</p>
      <div class="eq">${tex(String.raw`y(t) = \int_0^t e^{-(t - \tau)}\sin(t - \tau)\;g(\tau)\,d\tau`)}</div>
      <p>Bacalah sebagai hasil tambah hentaman: input pada setiap masa terdahulu τ ialah impuls kecil ${t(String.raw`g(\tau)\,d\tau`)}, dan kesannya pada masa <i>t</i> ialah ${t(String.raw`h(t - \tau)`)} kali ganda daripadanya.</p>
      <p>Helaian atas menggelongsorkan sambutan terbalik ${t(String.raw`h(t - \tau)`)} sepanjang denyut ${t(String.raw`g = u_1 - u_4`)}; luas merah hasil darab keduanya ialah <i>y</i>(<i>t</i>), diplot di bawah. Satu <i>h</i> memberikan sambutan kepada setiap input.</p>
`,
    cam: pair('convTau', 'convY', 23, -6), lit: 'product', look: {}, scene: 'conv',
    fig: "y = h ∗ g",
  },
];

const ff = (x, n = 2) => f(x, n);
const sAt = s => M.defS(M.clk(s, 'def'));
export const PLATES = {
  integrand: { text: "e^(−st) kali f(t) = e^(t/2): bersama e^(−(s − ½)t), mereput apabila s > ½.", facts: s => [['s', ff(sAt(s))], ["kadar reputan", ff(sAt(s) - M.A1)]] },
  area: { text: "Luas di bawahnya dari 0 hingga ∞. Nilainya ialah F(s).", facts: s => [['area', ff(M.Fdef(sAt(s)), 4)]] },
  transform: { text: "F(s) = 1/(s − ½): setiap titik ialah satu luas daripada helaian di atas.", facts: () => [['F(2)', ff(M.F_EX, 4)]] },
  pole: { text: "Pada s = ½ kamiran berhenti mereput dan luasnya tak terhingga. Jelmaan wujud hanya untuk s > ½.", facts: () => [['s', '½']] },
  sNow: { text: "s semasa, dan luas sebagai ketinggian.", facts: s => [['s', ff(sAt(s))], ['F(s)', ff(M.Fdef(sAt(s)), 4)]] },
  ivpA: { text: "Sebutan daripada kutub s = 2: pekali 1/3, bertambah.", facts: () => [["pada t = 2", ff(Math.exp(4) / 3, 3)]] },
  ivpB: { text: "Sebutan daripada kutub s = −1: pekali 2/3, mereput.", facts: () => [["pada t = 2", ff(2 / 3 * Math.exp(-2), 4)]] },
  ivpSol: { text: "Hasil tambahnya, penyelesaian: y(0) = 1/3 + 2/3 = 1, y′(0) = 2/3 − 2/3 = 0.", facts: () => [['y(2)', ff(M.yivp(2), 3)]] },
  ivpNow: { text: "Sebutan yang mereput (kelabu) dan yang bertambah (biru) disusun pada t yang bergerak.",
    facts: s => { const t = M.grow(M.clk(s, 'ivp'), M.IVP_T); return [['t', ff(t)], ['⅔e^(−t)', ff(2 / 3 * Math.exp(-t), 3)], ['⅓e^(2t)', ff(Math.exp(2 * t) / 3, 3)]]; } },
  pulse: { text: "Paksaan: 1 dari t = 1 hingga t = 4, 0 selainnya.", facts: () => [['on', '1'], ['off', '4']] },
  stepSol: { text: "Keseluruhan penyelesaian, dalam satu rumus.", facts: () => [['y(4)', ff(M.ystep(4), 4)], ['y(10)', ff(M.ystep(10), 4)]] },
  stepNow: { text: "Sambutan apabila masa berjalan: ia bermula hanya apabila paksaan bermula.", facts: s => { const t = M.grow(M.clk(s, 'step'), M.STEP_T); return [['t', ff(t)], ['y', ff(M.ystep(t), 3)]]; } },
  kicked: { text: "Jisim dengan y″ + 2y′ + 2y = δ(t − π), pada rehat.", facts: s => [['y', ff(M.yimp(M.grow(M.clk(s, 'impulse'), M.IMP_T)), 3)]] },
  delta: { text: "Impuls pada t = π, dilukis sebagai anak panah kerana ia tiada ketinggian, hanya luas: 1.", facts: () => [['at', "t = π"], ['area', '1']] },
  impSol: { text: "Sambutan: sifar, kemudian e^(−(t−π)) sin(t − π).", facts: () => [["puncak pada", `t = ${ff(M.IMP_PEAK_T, 3)}`], ['peak', ff(M.IMP_PEAK, 3)]] },
  input: { text: "Denyut input g.", facts: () => [['g', "u₁(τ) − u₄(τ)"]] },
  flipped: { text: "h(t − τ): sambutan impuls yang dipusingkan, permulaannya pada τ = t.", facts: s => [['t', ff(M.convT(M.clk(s, 'conv')))]] },
  product: { text: "h(t − τ)g(τ). Luasnya, ∫₀ᵗ h(t − τ)g(τ) dτ, ialah sambutan pada masa t.", facts: s => [['area', ff(M.conv(M.convT(M.clk(s, 'conv'))), 4)]] },
  convSol: { text: "y = h ∗ g untuk setiap t: sambutan kepada denyut.", facts: () => [["tertinggi pada", `t ≈ ${ff(M.CONV_MAX[0], 2)}`], ['highest', ff(M.CONV_MAX[1], 3)]] },
  convNow: { text: "t semasa dan luasnya, sebagai ketinggian.", facts: s => { const t = M.convT(M.clk(s, 'conv')); return [['t', ff(t)], ['y', ff(M.conv(t), 4)]]; } },
};
