// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tbl } from '../dt.js';
import { tex } from '../engine/tex.js';

const f = M.f, r0 = M.r0, D = M.DIV, L = M.LDR, N = M.NTC, Tr = M.TR, A = M.ADC, P = M.PWM, Le = M.LED, Pk = M.PACK, Fa = M.FAN;
const cap = s => s[0].toUpperCase() + s.slice(1);
const tt = (fn, two = true) => (two ? M.INPUTS : [[0], [1]]).map(r => [...r.map(String), String(fn(...r))]);

export const PAGES = [
  {
    kicker: "Bab 7", title: "Sistem elektronik", sub: "mengesan, memutuskan, bertindak",
    body: `
      <p class="lede">Lampu malam, termostat, telefon dan penyedut hampagas robot semuanya melakukan tiga perkara yang sama: mereka mengesan sesuatu, memutuskan apa yang perlu dibuat, dan bertindak.</p>
      <p>Bab ini menganggap produk elektronik sebagai <b>sistem</b> input, proses dan output, dengan atau tanpa <b>suap balik</b>. Ia membina input daripada <b>penderia</b> dalam <b>pembahagi keupayaan</b>, menyuis beban dengan <b>transistor</b>, membuat keputusan dengan <b>get logik</b> dan <b>mikropengawal</b> (input <b>ADC</b> dan output <b>PWM</b> mereka), memacu <b>penggerak</b> (dengan perintang yang diperlukan oleh setiap LED), dan membekalkan kuasa kepada semuanya daripada <b>bateri</b>.</p>
      <p>Ia berakhir dengan mereka bentuk pengawal gelung tertutup untuk kipas rumah hijau.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "Input, proses, output",
  },
  {
    kicker: "A3.4 · IB Teknologi Reka Bentuk HL", title: "Sistem dan kawalan", sub: "input, proses, output; gelung terbuka dan gelung tertutup",
    body: `
      <p class="lede"><b>Sistem</b> dilukis sebagai blok: <b>input</b> (penderia atau suis) menukar perubahan di dunia menjadi isyarat elektrik; <b>proses</b> memutuskan apa yang perlu dilakukan; <b>output</b> (penggerak) bertindak ke atas dunia.</p>
      ${tbl(['control', "cara ia berfungsi", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Pemanggang roti <b>gelung terbuka</b> memanaskan untuk masa yang ditetapkan walau apa pun yang berlaku pada roti: mudah dan murah, tetapi tidak dapat membetulkan dirinya. Termostat <b>gelung tertutup</b> mengukur bilik dan menyuis pemanas untuk mengekalkannya pada suhu yang ditetapkan: output <b>disuap balik</b> kepada input.</p>
      <p>Gelung tertutup lebih mahal (penderia, lebih banyak pemprosesan) tetapi menangani gangguan seperti pintu yang dibiarkan terbuka. Dalam rajah, isyarat mula-mula melalui blok sekali (gelung terbuka), kemudian sekali lagi melalui laluan suap balik (gelung tertutup).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "Gelung terbuka, kemudian gelung tertutup",
  },
  {
    kicker: "A3.4 · IB Teknologi Reka Bentuk HL", title: "Pembahagi keupayaan", sub: "menukarkan rintangan kepada voltan",
    body: `
      <p class="lede">Kebanyakan penderia mengubah <b>rintangan</b>nya, tetapi litar proses memerlukan <b>voltan</b> yang berubah. Dua perintang secara siri merentas bekalan membahagikan voltannya mengikut nisbah rintangannya: <b>pembahagi keupayaan</b>.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>dengan <i>V</i><sub>out</sub> diambil merentas <i>R</i><sub>2</sub>, perintang bawah. Dengan bekalan ${D.vin} V, <i>R</i><sub>1</sub> = ${D.r1} kΩ dan <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>Dalam rajah, <i>R</i><sub>2</sub> ialah perintang boleh laras yang disapu daripada ${M.DIV_R2[0]} hingga ${M.DIV_R2[1]} kΩ. Semakin besar ia berbanding <i>R</i><sub>1</sub>, semakin besar bahagiannya daripada bekalan: <i>V</i><sub>out</sub> naik daripada ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V kepada ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. Apabila keduanya sama, <i>V</i><sub>out</sub> ialah separuh bekalan.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "Satu pembahagi keupayaan dan outputnya",
  },
  {
    kicker: "A3.4 · IB Teknologi Reka Bentuk HL", title: "Pengesan", sub: "LDR, termistor dan suis",
    body: `
      <p class="lede">Letakkan penderia dalam pembahagi keupayaan dan voltan outputnya mengikut keadaan dunia.</p>
      <p><b>Perintang peka cahaya</b> (LDR) jatuh daripada kira-kira ${L.dark} kΩ dalam gelap kepada kira-kira ${L.bright} kΩ dalam cahaya terang. Dengan LDR di bawah perintang ${L.rf} kΩ, pada bekalan ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>jadi <i>V</i><sub>out</sub> tinggi dalam gelap: input lampu malam. Tukar kedua-duanya dan ia tinggi dalam cahaya.</p>
      <p>Rintangan <b>termistor NTC</b> jatuh apabila ia dipanaskan: ${N.r25} kΩ pada 25 °C, ${f(M.ntcR(50), 2)} kΩ pada 50 °C. Diletakkan di atas di atas perintang ${N.rf} kΩ, <i>V</i><sub>out</sub> naik dengan suhu, daripada ${f(M.ntcV(25), 2)} V kepada ${f(M.ntcV(50), 2)} V: input penggera kebakaran atau pengawal kipas.</p>
      ${tbl(['switch', "cara ia dikendalikan"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Suis hanya memberi dua keadaan, hidup dan mati: input digital. Pembahagi memberi satu julat: input analog.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "Satu LDR dalam pembahagi keupayaan",
  },
  {
    kicker: "A3.4 · IB Teknologi Reka Bentuk HL", title: "Transistor sebagai suis", sub: "arus kecil menyuis arus besar",
    body: `
      <p class="lede">Pembahagi penderia hanya dapat membekalkan arus yang sangat kecil, terlalu sedikit untuk menyalakan lampu atau memutar motor. <b>Transistor</b> menggunakan arus kecil itu untuk menyuis arus yang lebih besar.</p>
      <p>Dalam <b>transistor dwikutub NPN</b>, arus yang mengalir ke dalam <b>tapak</b> (B) membolehkan arus sehingga <i>h</i><sub>FE</sub> kali lebih besar mengalir dari <b>pengumpul</b> (C) ke <b>pemancar</b> (E). Di bawah kira-kira ${Tr.vbe} V pada tapak, tiada arus tapak mengalir dan transistor mati.</p>
      <p>Di sini bekalan ${Tr.vs} V memacu LED merah (${Tr.vf} V) melalui perintang ${Tr.rl} Ω. Dalam keadaan hidup sepenuhnya (kira-kira ${Tr.vce} V tinggal merentas transistor), LED mengambil</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>Dengan <i>h</i><sub>FE</sub> = ${Tr.hfe}, itu memerlukan arus tapak ${f(Tr.ibNeed, 3)} mA, yang melalui perintang tapak ${Tr.rb} kΩ memerlukan</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>Melebihi itu, transistor <b>tepu</b>: suis yang tertutup. ${f(L.vDark, 2)} V pembahagi LDR dalam gelap sudah mencukupi. <b>MOSFET</b> melakukan kerja yang sama disuis oleh voltan sahaja, dengan arus input yang hampir tiada, dan sesuai untuk beban besar seperti motor.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "Satu transistor menyuis sebuah LED",
  },
  {
    kicker: "A3.4 · IB Teknologi Reka Bentuk HL", title: "Get logik", sub: "keputusan daripada 1 dan 0",
    body: `
      <p class="lede">Isyarat digital mempunyai dua keadaan: <b>1</b> (tinggi, hidup) dan <b>0</b> (rendah, mati). <b>Get logik</b> menggabungkannya. <b>Jadual kebenaran</b> menyenaraikan output bagi setiap gabungan input.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> ialah 1 hanya jika kedua-dua input ialah 1; <b>OR</b> jika salah satu; <b>NOT</b> menyongsangkan. <b>NAND</b> dan <b>NOR</b> ialah AND dan OR diikuti NOT; <b>XOR</b> ialah 1 jika input berbeza.</p>
      <p>Get digabungkan untuk membuat keputusan. Lampu dalam kereta menyala jika pintu pemandu ATAU pintu penumpang dibuka; mesin tekan hanya beroperasi jika pengadang ditutup DAN butang ditekan; penggera berbunyi jika (pintu terbuka ATAU tingkap pecah) DAN penggera ditetapkan. Mana-mana logik boleh dibina daripada get NAND sahaja, dan begitulah cip dibuat.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "Get AND, OR dan NOT",
  },
  {
    kicker: "B3.4 · IB Teknologi Reka Bentuk HL", title: "Pengawal mikro", sub: "proses boleh atur cara; ADC dan PWM",
    body: `
      <p class="lede"><b>Mikropengawal</b> ialah komputer kecil pada satu cip, dengan pemproses, memori dan pin input/output. Kelakuannya ialah atur cara, jadi satu cip murah menggantikan papan get, dan reka bentuk diubah dengan menulis semula kod.</p>
      <p><b>Penukar analog ke digital</b> (ADC) membaca voltan sebagai nombor. ADC ${A.bits}-bit dengan rujukan ${A.vref} V membahagikan 0 hingga ${A.vref} V kepada 2<sup>${A.bits}</sup> = ${A.levels} aras, kira-kira ${f(A.step, 2)} mV setiap satu. ${f(A.vin, 2)} V pembahagi dibaca sebagai</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>Output mikropengawal adalah digital, hidup atau mati. Untuk memalapkan LED atau memperlahankan motor, ia menggunakan <b>pemodulatan lebar denyut</b> (PWM): ia menyuis output hidup dan mati dengan pantas dan mengubah <b>kitar tugas</b>, pecahan setiap tempoh yang ia hidup. Pada ${P.f} Hz setiap tempoh berlangsung ${P.period} ms; kitar tugas ${r0(P.duty * 100)}% hidup selama ${P.on} ms daripada setiap tempoh, purata</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>LED berkelip terlalu pantas untuk dilihat, jadi ia kelihatan lebih malap; inersia motor melicinkan denyut menjadi kelajuan yang lebih rendah. Sedikit kuasa terbazir, kerana suis sentiasa hidup sepenuhnya atau mati sepenuhnya.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: kitar tugas dan voltan purata",
  },
  {
    kicker: "B3.4 · IB Teknologi Reka Bentuk HL", title: "Penggerak", sub: "motor, servo dan LED",
    body: `
      ${tbl(['actuator', "apa yang dilakukannya"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b> memerlukan <b>perintang siri</b>: sebaik sahaja voltan hadapannya dicapai, arusnya meningkat curam dan ia terbakar. Perintang mengambil baki bekalan dan menetapkan arus. Supaya LED merah (${Le.vf} V) berjalan pada ${Le.i} mA daripada ${Le.vs} V:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>Perintang datang dalam nilai pilihan (siri E12), jadi pilih nilai seterusnya yang lebih tinggi, ${Le.e12} Ω, yang mengekalkan arus dengan selamat di bawah maksimum: ${f(Le.i2, 1)} mA, dan perintang melesapkan <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, tidak mengapa untuk perintang ¼ W.</p>
      <p><b>Servo</b> hobi mengekalkan sudut yang ditetapkan oleh denyut yang dihantar setiap 20 ms: dalam rajah, denyut ${M.SERVO.min} ms ialah 0° dan ${M.SERVO.max} ms ialah ${M.SERVO.deg}°, jadi ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms memusatkannya pada ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Motor, solenoid dan geganti menarik arus besar dan menghasilkan lonjakan voltan apabila dimatikan, jadi ia dipacu melalui transistor dengan diod pelindung.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "Satu LED dengan perintangnya; satu servo",
  },
  {
    kicker: "B3.4 · IB Teknologi Reka Bentuk HL", title: "Sumber kuasa", sub: "bateri, kapasiti dan hayat",
    body: `
      <p class="lede">Produk mudah alih berjalan daripada <b>sel</b>; <b>bateri</b> ialah beberapa sel bersama. Sel secara <b>siri</b> menambah voltannya; sel secara <b>selari</b> mengekalkan voltan dan menambah kapasitinya.</p>
      ${tbl(['cell', 'voltage', 'type', "kapasiti lazim (mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>Empat sel AA ${Pk.v} V secara siri memberi ${Pk.n} × ${Pk.v} = ${Pk.V} V, masih pada ${Pk.mah} mAj. <b>Kapasiti</b> dalam mAj ialah arus × masa, jadi peranti yang menarik ${Pk.i} mA berjalan selama</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(kurang dalam praktik: kapasiti jatuh pada arus tinggi dan dalam cuaca sejuk). Tenaga yang tersimpan ialah ${Pk.V} V × ${Pk.mah / 1000} Aj = ${Pk.wh} Wj.</p>
      <p>Memilih sumber mempertimbangkan voltan, kapasiti, saiz dan jisim, kos, sama ada ia boleh dicas semula, keselamatan (sel Li-ion memerlukan litar perlindungan) dan pelupusan. Kuasa elektrik utama melalui penyesuai sesuai untuk produk tetap; sel suria dengan bateri boleh dicas semula sesuai untuk produk luar.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "Sel secara sesiri, dan bateri yang kehabisan",
  },
  {
    kicker: "B3.4 · IB Teknologi Reka Bentuk HL", title: "Memilih sistem elektronik", sub: "pengawal kipas rumah hijau",
    body: `
      <p class="lede">Rumah hijau tidak boleh terlalu panas. Pengawal gelung tertutup menghidupkan kipas apabila terlalu panas dan mematikannya semula apabila sudah sejuk.</p>
      <ul>
      <li><b>Input</b>: termistor NTC di atas perintang ${N.rf} kΩ, pada ${N.vin} V. Pada ${Fa.on} °C termistor ialah ${f(Fa.r, 2)} kΩ dan <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
      <li><b>Proses</b>: mikropengawal membacanya dengan ADC ${A.bits}-bitnya sebagai ${Fa.adc}, dan pada ${Fa.off} °C sebagai ${Fa.adcOff}.</li>
      <li><b>Output</b>: MOSFET (atau geganti, untuk kipas elektrik utama) yang menyuis kipas.</li>
      </ul>
      <p>Jika kipas hidup dan mati pada satu suhu, ia akan berkelip hidup dan mati setiap kali udara berhampiran suhu itu. Jadi atur cara menggunakan dua ambang, <b>hidup pada ${Fa.on} °C, mati pada ${Fa.off} °C</b>, jurang yang dipanggil <b>histerisis</b>. Rajah memplot suhu yang naik dengan kipas mati dan turun dengan kipas hidup, di antara dua garis itu.</p>
      <p>Mikropengawal dipilih berbanding litar tetap pembanding dan transistor kerana ambang boleh diubah dalam kod, ia boleh merekod data atau menambah paparan, dan kosnya rendah. Litar analog tulen lebih mudah dibina dan disahkan. Dalam kedua-dua cara, pereka bentuk menyemak julat penderia, arus penggerak, bekalan kuasa dan persekitaran produk (lembap, panas).</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "Suhu rumah hijau dikekalkan antara dua ambang",
  },
];

export const PLATES = {
  b_input: { text: "Input: penderia atau suis menukar perubahan di dunia menjadi isyarat.", facts: () => [['examples', "LDR, termistor, suis, mikrofon"]] },
  b_process: { text: "Proses: memutuskan apa yang output patut lakukan.", facts: () => [['examples', "transistor, get logik, mikropengawal"]] },
  b_output: { text: "Output: penggerak bertindak ke atas dunia.", facts: () => [['examples', "motor, LED, buzer, pemanas"]] },
  signal: { text: "Isyarat bergerak dari blok ke blok.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "Suap balik: output diukur dan disuap balik, supaya sistem dapat membetulkan dirinya.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "terbuka: tiada" : 'closed']] },
  battery: { text: "Bekalan.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "Litar siri: arus yang sama mengalir melalui kedua-dua perintang.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, perintang tetap di atas.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, perintang boleh ubah di bawah.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out, merentas R2: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "Bekalan.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "Perintang tetap di bahagian atas pembahagi.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "Perintang peka cahaya: rintangannya jatuh apabila cahaya bertambah.", facts: s => [["R sekarang", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "Cahaya yang jatuh pada LDR.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "V_out merentas LDR: tinggi dalam gelap, rendah dalam cahaya.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "Transistor NPN: arus tapak menyuis arus pengumpul.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "Litar pengumpul: bekalan, perintang, LED, transistor.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "LED, dinyalakan oleh arus pengumpul.", facts: () => [["hidup sepenuhnya", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "Voltan input dan perintang tapak.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["hidup sepenuhnya melebihi", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `Get ${n}.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "Mikropengawal: pemproses, memori dan pin input/output pada satu cip.", facts: () => [['ADC', `${A.bits}-bit, ${A.levels} aras`]] },
  pled: { text: "LED dipacu oleh PWM: kecerahannya mengikut kitar tugas.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "Isyarat PWM: frekuensi tetap, kitar tugas berubah.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "Voltan purata: kitar tugas × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "Litar LED: bekalan, perintang siri, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "Perintang siri menetapkan arus LED.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["dipilih (E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "Sebuah LED merah.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "Servo: sudutnya ditetapkan oleh lebar denyut kawalannya.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "Julat sudut servo.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "Sel AA secara sesiri: voltan bertambah.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "Voltan pek.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "Cas yang tinggal apabila peranti menarik arus yang stabil.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "Suhu rumah hijau: naik dengan kipas mati, turun dengan kipas hidup.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `Kipas hidup pada ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `Kipas mati pada ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "Kipas, output sistem.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "Manik termistor NTC: penderia sistem.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
