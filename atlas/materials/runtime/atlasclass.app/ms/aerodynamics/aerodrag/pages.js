// Chapter 3, page by page: drag. Pressure drag and skin friction; the boundary layer; laminar and turbulent friction;
// separation; streamlining; the drag crisis. Every number from model.js.
import * as M from './model.js';
import { tex } from '../engine/tex.js';
import { ST } from './world.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const e = (x, n = 2) => { const p = Math.floor(Math.log10(x)); return `${(x / 10 ** p).toFixed(n)} × 10<sup>${p}</sup>`; };
const at = (k, dx = 0, dy = 0, dz = 0) => [ST[k] + dx, dy, dz];
const P = M.PLATE;

export const PAGES = [
  {
    kicker: "Bab 3", title: "Seretan", sub: "daya seret tekanan dan geseran kulit",
    body: `
      <p class="lede">Aliran unggul, tanpa kelikatan, tidak memberi sebarang daya seret kepada jasad. Udara sebenar agak melekit, dan kelekitan itu menghasilkan daya seret dalam dua cara.</p>
      <p><b>Geseran kulit</b>: udara bergesel di sepanjang permukaan. <b>Daya seret tekanan</b> (atau daya seret bentuk): aliran tercerai di belakang jasad dan meninggalkan legaran dengan tekanan yang kekal rendah, jadi tolakan di hadapan tidak diseimbangkan oleh tolakan di belakang.</p>
      <p>Plat segi empat sama 1 m yang sama dalam angin ${P.V} m/s di aras laut (<i>q</i> = ${f(P.q, 1)} Pa):</p>
      <table class="data">
        <tr><th></th><th>kebanyakannya</th><th>daya seret</th></tr>
        <tr><td>menghadap</td><td>tekanan, <i>C<sub>D</sub></i> ≈ ${P.CD_NORMAL}</td><td>${f(P.Dn, 1)} N</td></tr>
        <tr><td>menyisi</td><td>geseran, kedua-dua muka</td><td>${f(P.Df, 3)} N</td></tr>
      </table>
      <p>Kira-kira ${Math.round(P.ratio / 10) * 10} kali lebih kecil apabila menyisi. Daya seret ditulis seperti daya angkat, pekali darab tekanan dinamik darab luas:</p>
      <div class="eq">${tex(String.raw`D = q_\infty S\, C_D`)}</div>
      <p class="hintline">Anak panah daya seret: menghadap 8 cm setiap newton; menyisi, sepuluh kali lebih panjang daripada itu supaya kelihatan.</p>`,
    cam: { target: at('kinds', 0.4, 1.5), az: -18, el: 12, dist: 16 }, lit: 'kinds', scene: 'kinds', look: {},
    fig: "Plat yang sama, menghadap dan menyisi",
  },
  {
    kicker: '3.1', title: "Lapisan sempadan", sub: "tempat kelikatan bertindak",
    body: `
      <p class="lede">Udara yang menyentuh permukaan melekat padanya: lajunya di situ ialah sifar (<b>syarat tanpa gelincir</b>). Agak jauh ke luar, udara bergerak pada laju aliran bebas penuh. Lapisan nipis di antaranya, tempat laju meningkat daripada sifar, ialah <b>lapisan sempadan</b>, dan hampir semua geseran berlaku di dalamnya.</p>
      <p>Pada plat rata, lapisan ini bermula daripada sifar di pinggir depan dan menebal ke hilir. Apabila lamina, ketebalannya (hingga 99% laju aliran bebas) ialah, menurut Blasius,</p>
      <div class="eq">${tex(String.raw`\delta \approx \frac{5.0\,x}{\sqrt{Re_x}}, \qquad Re_x = \frac{\rho V x}{\mu}`)}</div>
      <p>jadi ia bertambah mengikut √<i>x</i>. Di sepanjang plat 1 m pada ${P.V} m/s, ia hanya mencapai ${f(M.deltaLam(1) * 1000, 1)} mm di pinggir belakang (<i>Re</i> = ${e(P.Re)}). Rajah melukisnya 40 kali lebih tebal.</p>
      <p>Di luar lapisan itu, aliran hampir unggul, sebab itulah teori tak likat dalam bab yang lalu betul tentang daya angkat. Di dalamnya, tegasan ricih dinding τ<sub><i>w</i></sub> = μ(∂<i>u</i>/∂<i>y</i>) pada dinding ialah geseran kulit.</p>
      <p class="hintline">Anak panah biru: laju pada setiap ketinggian. Probe merah menggelongsor sambil mengukur δ.</p>`,
    cam: { target: at('layer', 0, 1.0), az: -10, el: 8, dist: 13.5 }, lit: 'layer', scene: 'layer', look: {},
    fig: "Lapisan sempadan di sepanjang plat",
  },
  {
    kicker: '3.2', title: "Lamina dan gelora", sub: "lapisan licin, kemudian pusaran",
    body: `
      <p class="lede">Berhampiran pinggir depan, lapisan sempadan bersifat <b>lamina</b>: lapisan udara yang licin menggelongsor antara satu sama lain. Lebih jauh, gangguan kecil membesar dan lapisan menjadi <b>gelora</b>, penuh dengan pusaran. Pada plat licin, perubahan itu, iaitu <b>peralihan</b>, berlaku pada kira-kira <i>Re<sub>x</sub></i> = ${e(M.RE_CRIT, 0)}; kekasaran atau aliran yang terganggu menyebabkannya berlaku lebih awal.</p>
      <p>Lapisan gelora lebih tebal, dan pusarannya membawa udara laju turun ke arah dinding, jadi profilnya lebih penuh di situ dan geserannya lebih kuat. Pekali geseran bagi seluruh plat sepanjang <i>L</i>:</p>
      <div class="eq">${tex(String.raw`C_f = \frac{1.328}{\sqrt{Re_L}}\ \ \text{laminar}, \qquad C_f \approx \frac{0.074}{Re_L^{1/5}}\ \ \text{turbulent}`)}</div>
      <p>Pada <i>Re<sub>L</sub></i> = 10⁶: ${f(M.cfLam(1e6) * 1000, 2)} × 10⁻³ bagi lamina berbanding ${f(M.cfTurb(1e6) * 1000, 2)} × 10⁻³ bagi gelora, iaitu ${f(M.cfTurb(1e6) / M.cfLam(1e6), 1)} kali ganda. Plat licin sebenar bersifat lamina hingga titik peralihan dan gelora selepasnya (titik merah).</p>`,
    cam: { target: at('cf', 0.8, 2.0), az: -6, el: 5, dist: 21 }, lit: 'cf', scene: 'cf', look: {},
    fig: "Geseran melawan nombor Reynolds",
  },
  {
    kicker: '3.3', title: "Pemisahan aliran", sub: "apabila aliran tercerai",
    body: `
      <p class="lede">Di belakang jasad, tekanan meningkat semula: <b>kecerunan tekanan songsang</b>. Aliran bebas mempunyai momentum untuk mendakinya; udara perlahan jauh di dalam lapisan sempadan tidak. Ia terhenti, berbalik arah, dan aliran <b>terpisah</b> daripada permukaan, meninggalkan legaran yang lebar dan bergolak.</p>
      <p>Dalam aliran unggul (kiri), tekanan di sekeliling silinder ialah <i>C<sub>p</sub></i> = 1 − 4 sin²θ, sama di depan dan di belakang, jadi tolakan saling membatalkan: <i>c<sub>d</sub></i> = 0.</p>
      <p>Dalam aliran sebenar pada nombor Reynolds biasa (kanan), lapisan terpisah berhampiran θ = ${f(M.CYL.sep / Math.PI * 180, 0)}° dan seluruh bahagian belakang berada dalam legaran pada <i>C<sub>p</sub></i> ≈ ${f(M.CYL.cpBase, 1)}. Bahagian depan masih menolak dan bahagian belakang kini menarik. Pengamiran tekanan yang dipermudah ini memberi <i>c<sub>d</sub></i> = ${f(M.CD_REAL, 2)}, hampir dengan ≈ ${M.CD_CYL_MEASURED} yang diukur bagi silinder panjang:</p>
      <div class="eq">${tex(String.raw`c_d = \tfrac12 \oint C_p \cos\theta\, d\theta`)}</div>
      <p>Pemisahan aliran juga yang menyebabkan sayap stall: melepasi sudut stall, lapisan meninggalkan permukaan atas.</p>`,
    cam: { target: at('separation', 0.6, 1.8), az: -4, el: 8, dist: 21 }, lit: 'separation', scene: 'separation', look: {},
    fig: "Aliran unggul dan aliran terpisah di sekeliling silinder",
  },
  {
    kicker: '3.4', title: "Bentuk beralur", sub: "biarkan tekanan pulih",
    body: `
      <p class="lede">Penawar bagi daya seret tekanan ialah ekor yang panjang dan meruncing perlahan. Tekanan kemudian boleh meningkat cukup perlahan supaya lapisan sempadan kekal melekat hampir hingga ke hujung, dan bahagian belakang ditolak ke hadapan hampir sekuat bahagian depan ditolak ke belakang.</p>
      <p>Pertukarannya ialah permukaan lebih luas, jadi geseran lebih banyak; tetapi geseran jauh lebih kecil. Topang yang beralur baik akhirnya mempunyai daya seret yang lebih kurang sama dengan dawai bulat yang ketebalannya kira-kira satu persepuluh daripadanya, itulah sebabnya topang dan dawai pada kapal terbang awal diberi bentuk beralur, dan sebabnya aerofoil kelihatan seperti itu.</p>
      <p>Bagi keratan sayap, kedua-dua jenis digabungkan sebagai <b>daya seret profil</b>, <i>c<sub>d</sub></i>: geseran ditambah daya seret tekanan daripada pemisahan aliran. Daya angkat membawa satu lagi jenis pada sayap sebenar yang terhingga (Bab 4).</p>`,
    cam: { target: at('streamline', 0.4, 1.6), az: -6, el: 8, dist: 16 }, lit: 'streamline', scene: 'streamline', look: {},
    fig: "Topang dan dawai, daya seret hampir sama",
  },
  {
    kicker: '3.5', title: "Krisis daya seret", sub: "mengapa bola golf berlekuk",
    body: `
      <p class="lede">Pekali daya seret sfera licin berada hampir ${f(M.cdSmooth(1e5), 2)} pada julat nombor Reynolds yang luas, kemudian, pada kira-kira <i>Re</i> = 3 × 10⁵, jatuh kepada kira-kira suku. Inilah <b>krisis daya seret</b>.</p>
      <p>Di bawahnya, lapisan sempadan lamina terpisah awal, di hadapan titik terlebar sfera, meninggalkan legaran yang lebar. Di atasnya, lapisan menjadi gelora dahulu. Pusaran lapisan gelora terus membekalkan momentum kepada dinding, jadi ia melekat pada permukaan jauh melepasi titik terlebar; legaran mengecil dan daya seret tekanan berkurang, walaupun geseran bertambah.</p>
      <p>Lekuk memicu lapisan menjadi gelora lebih awal. Bola golf (${f(M.GOLF.d * 1000, 1)} mm) yang dipukul pada ${M.GOLF.V} m/s mempunyai <i>Re</i> = ${e(M.GOLF.Re)}, di bawah krisis sfera licin tetapi di atas krisis bola berlekuk, jadi lekuknya mengurangkan daya seret kira-kira separuh dan bola terbang jauh lebih jauh.</p>
      <p class="hintline">Lengkung ialah lakaran kecenderungan yang diukur, bukan data. Legaran kelabu mengecil selepas krisis.</p>`,
    cam: { target: at('crisis', -0.4, 2.0), az: -6, el: 5, dist: 20 }, lit: 'crisis', scene: 'crisis', look: {},
    fig: "Daya seret sfera melawan nombor Reynolds",
  },
];

export const PLATES = {
  kinds: { text: `Apabila menghadap, udara menimbun di hadapan (tekanan tinggi) dan berpusar dalam legaran di belakang (tekanan rendah). Apabila menyisi, udara hanya bergesel di sepanjang dua muka. Plat yang sama, angin yang sama, daya seret berbeza beratus-ratus kali ganda.`,
    facts: () => [["q pada 5 m/s", `${f(P.q, 2)} Pa`], ["menghadap: C_D q S", `${P.CD_NORMAL} × ${f(P.q, 2)} × 1 = ${f(P.Dn, 1)} N`], ["menyisi: 2 C_f q S", `2 × ${f(M.cfLam(P.Re), 5)} × ${f(P.q, 2)} = ${f(P.Df, 3)} N`], ['Re_L', e(P.Re)]] },
  layer: { text: `Setiap set anak panah ialah profil halaju di satu tempat: sifar di dinding, 5 m/s penuh di pinggir merah. Lapisan menebal ketika bergerak kerana daya seret dinding merebak ke luar melalui lebih banyak udara.`,
    facts: s => { const x = M.probeX(s.c); return [["probe pada x", `${f(x, 2)} m`], ['Re_x', e(M.reOf(M.PLATE.V, x))], ["δ = 5.0x/√Re_x", `${f(M.deltaLam(x) * 1000, 2)} mm`], ["ricih dinding τ_w", `${f(M.tauW(x), 4)} Pa`]]; } },
  cf: { text: `Lengkung biru ialah plat lamina, lengkung dakwat ialah plat yang gelora sejak pinggir depan. Plat licin sebenar bermula lamina; selepas peralihan ia berada sedikit di bawah lengkung gelora, sebanyak 1700/Re.`,
    facts: s => { const Re = M.cfRe(s.c); return [['Re_L', e(Re)], ["C_f lamina", `${f(M.cfLam(Re) * 1000, 3)} × 10⁻³`], ["C_f gelora", `${f(M.cfTurb(Re) * 1000, 3)} × 10⁻³`], ["plat licin", `${f(M.cfPlate(Re) * 1000, 3)} × 10⁻³`]]; } },
  separation: { text: `Anak panah menunjukkan C_p di sekeliling setiap silinder, merah di tempat ia sedutan. Di sebelah kiri, coraknya bersimetri cermin dari depan ke belakang: tiada daya seret. Di sebelah kanan, separuh belakang berada dalam legaran dengan sedutan hampir seragam, dan silinder ditarik ke hilir.`,
    facts: () => [["c_d unggul", f(Math.abs(M.CD_IDEAL), 3)], ["sudut pemisahan", `${f(M.CYL.sep / Math.PI * 180, 0)}°`], ["tekanan tapak C_p", f(M.CYL.cpBase, 1)], ["c_d dipermudah", f(M.CD_REAL, 2)], ["diukur, silinder panjang", `≈ ${M.CD_CYL_MEASURED}`]] },
  streamline: { text: `Udara topang meninggalkan ekornya dengan licin dan hampir tidak terganggu; dawai, walaupun kecil, meninggalkan legaran selebar dirinya. Anak panah merah yang sama: daya seret hampir sama.`,
    facts: () => [['strut', "melekat hampir hingga ke ekor; kebanyakannya geseran"], ['wire', "terpisah; kebanyakannya daya seret tekanan"], ["nisbah ketebalan untuk daya seret yang sama", `kira-kira ${M.STRUT.ratio} : 1`]] },
  crisis: { text: `Anak panah daya seret dan legaran mengikut lengkung sfera licin. Selepas krisis, lapisan gelora bertahan di belakang, legaran mengecil, dan daya seret jatuh kira-kira tiga perempat.`,
    facts: s => { const Re = M.crisisRe(s.c); return [["Re", e(Re)], ["C_D licin (lakaran)", f(M.cdSmooth(Re), 2)], ["C_D berlekuk (lakaran)", f(M.cdDimpled(Re), 2)], ["Re pukulan golf", e(M.GOLF.Re)]]; } },
};
