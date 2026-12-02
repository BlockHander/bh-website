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
    kicker: "Bab 7", title: "Sistem elektronik", sub: "menginderai, memutuskan, bertindak",
    body: `
      <p class="lede">Lampu tidur, termostat, ponsel, dan penyedot debu robot semuanya melakukan tiga hal yang sama: mereka merasakan sesuatu, memutuskan apa yang harus dilakukan, dan bertindak.</p>
      <p>Bab ini memandang produk elektronik sebagai <b>sistem</b> masukan, proses, dan keluaran, dengan atau tanpa <b>umpan balik</b>. Bab ini membangun masukan dari <b>sensor</b> dalam <b>pembagi tegangan</b>, menyakelar beban dengan <b>transistor</b>, mengambil keputusan dengan <b>gerbang logika</b> dan <b>mikrokontroler</b> (masukan <b>ADC</b> dan keluaran <b>PWM</b>-nya), menggerakkan <b>aktuator</b> (dengan resistor yang dibutuhkan setiap LED), dan menyuplai semuanya dari <b>baterai</b>.</p>
      <p>Bab ini ditutup dengan merancang pengendali loop tertutup untuk kipas rumah kaca.</p>`,
    cam: { target: [ST.ipo, 2.4, 0], az: 10, el: 12, dist: 58 }, lit: 'b_process', look: {}, scene: 'ipo',
    fig: "Masukan, proses, keluaran",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sistem dan kendali", sub: "masukan, proses, keluaran; loop terbuka dan tertutup",
    body: `
      <p class="lede"><b>Sistem</b> digambarkan sebagai blok-blok: <b>masukan</b> (sensor atau sakelar) mengubah perubahan di dunia menjadi sinyal listrik; <b>proses</b> memutuskan apa yang harus dilakukan; <b>keluaran</b> (aktuator) bertindak pada dunia.</p>
      ${tbl(['control', "cara kerjanya", 'examples'], M.LOOPS.map(([n, d, e]) => [`<b>${n}</b>`, d, e]))}
      <p>Pemanggang roti <b>loop terbuka</b> memanas selama waktu yang ditetapkan apa pun yang terjadi pada rotinya: sederhana dan murah, tetapi tidak dapat mengoreksi dirinya. Termostat <b>loop tertutup</b> mengukur ruangan dan menyakelar pemanas untuk menjaganya pada suhu yang ditetapkan: keluarannya <b>diumpan balik</b> ke masukan.</p>
      <p>Loop tertutup lebih mahal (sebuah sensor, pemrosesan lebih banyak) tetapi mampu menghadapi gangguan seperti pintu yang dibiarkan terbuka. Pada gambar, sinyal pertama-tama mengalir sekali melalui blok-blok (loop terbuka), lalu berputar lagi melalui jalur umpan balik (loop tertutup).</p>`,
    cam: { target: [ST.ipo, 2.2, 0], az: 0, el: 8, dist: 56 }, lit: 'feedback', look: {}, scene: 'ipo',
    fig: "Lingkar terbuka, lalu lingkar tertutup",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Pembagi potensial", sub: "mengubah hambatan menjadi tegangan",
    body: `
      <p class="lede">Kebanyakan sensor mengubah <b>hambatannya</b>, tetapi rangkaian proses membutuhkan <b>tegangan</b> yang berubah. Dua resistor yang dipasang seri pada sebuah sumber membagi tegangannya dengan perbandingan hambatan keduanya: sebuah <b>pembagi tegangan</b>.</p>
      <div class="eq">${tex(String.raw`V_\text{out} = V_\text{in}\times\frac{R_2}{R_1 + R_2}`)}</div>
      <p>dengan <i>V</i><sub>out</sub> diambil pada <i>R</i><sub>2</sub>, resistor bawah. Dengan sumber ${D.vin} V, <i>R</i><sub>1</sub> = ${D.r1} kΩ dan <i>R</i><sub>2</sub> = ${D.r2} kΩ:</p>
      <div class="eq">${tex(String.raw`V_\text{out} = ${D.vin}\times\frac{${D.r2}}{${D.r1} + ${D.r2}} = ${f(D.vout, 2)}\ \text{V}`)}</div>
      <p>Pada gambar, <i>R</i><sub>2</sub> adalah resistor variabel yang diubah dari ${M.DIV_R2[0]} sampai ${M.DIV_R2[1]} kΩ. Semakin besar dibandingkan <i>R</i><sub>1</sub>, semakin besar bagiannya dari sumber: <i>V</i><sub>out</sub> naik dari ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[0]), 2)} V menjadi ${f(M.vdiv(D.vin, D.r1, M.DIV_R2[1]), 2)} V. Ketika keduanya sama, <i>V</i><sub>out</sub> adalah setengah dari sumber.</p>`,
    cam: { target: [ST.divider - 0.5, 3.8, 0], az: 0, el: 6, dist: 42 }, lit: 'meter', look: {}, scene: 'divider',
    fig: "Pembagi potensial dan keluarannya",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Sensor", sub: "LDR, termistor, dan sakelar",
    body: `
      <p class="lede">Pasang sebuah sensor dalam pembagi tegangan dan tegangan keluarannya mengikuti dunia.</p>
      <p><b>Resistor peka cahaya</b> (light-dependent resistor, LDR) turun dari sekitar ${L.dark} kΩ dalam gelap menjadi sekitar ${L.bright} kΩ dalam cahaya terang. Dengan LDR di bawah resistor ${L.rf} kΩ, pada sumber ${L.vin} V:</p>
      <div class="eq">${tex(String.raw`\text{bright: } ${L.vin}\times\frac{${L.bright}}{${L.rf}+${L.bright}} = ${f(L.vBright, 2)}\ \text{V}, \qquad \text{dark: } ${L.vin}\times\frac{${L.dark}}{${L.rf}+${L.dark}} = ${f(L.vDark, 2)}\ \text{V}`)}</div>
      <p>jadi <i>V</i><sub>out</sub> tinggi dalam gelap: masukan sebuah lampu tidur. Tukar keduanya dan tegangan itu tinggi dalam cahaya.</p>
      <p>Hambatan <b>termistor NTC</b> turun ketika ia menghangat: ${N.r25} kΩ pada 25 °C, ${f(M.ntcR(50), 2)} kΩ pada 50 °C. Dipasang di atas resistor ${N.rf} kΩ, <i>V</i><sub>out</sub> naik bersama suhu, dari ${f(M.ntcV(25), 2)} V menjadi ${f(M.ntcV(50), 2)} V: masukan alarm kebakaran atau pengendali kipas.</p>
      ${tbl(['switch', "cara pengoperasiannya"], M.SWITCHES.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p>Sakelar hanya memberi dua keadaan, hidup dan mati: masukan digital. Pembagi memberi sebuah rentang: masukan analog.</p>`,
    cam: { target: [ST.sensors + 0.3, 3.8, 0], az: 0, el: 6, dist: 46 }, lit: 'ldr', look: {}, scene: 'sensors',
    fig: "LDR dalam pembagi potensial",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Transistor sebagai saklar", sub: "arus kecil yang menyalakan arus besar",
    body: `
      <p class="lede">Pembagi tegangan sebuah sensor hanya dapat menyuplai arus yang sangat kecil, terlalu sedikit untuk menyalakan lampu atau memutar motor. <b>Transistor</b> memakai arus kecil itu untuk menyakelar arus yang lebih besar.</p>
      <p>Pada <b>transistor bipolar NPN</b>, arus yang mengalir ke dalam <b>basis</b> (B) memungkinkan arus hingga <i>h</i><sub>FE</sub> kali lebih besar mengalir dari <b>kolektor</b> (C) ke <b>emitor</b> (E). Di bawah sekitar ${Tr.vbe} V pada basis, tidak ada arus basis yang mengalir dan transistor mati.</p>
      <p>Di sini sumber ${Tr.vs} V menggerakkan LED merah (${Tr.vf} V) melalui resistor ${Tr.rl} Ω. Saat menyala penuh (sekitar ${Tr.vce} V tersisa pada transistor), LED menarik</p>
      <div class="eq">${tex(String.raw`I_C = \frac{${Tr.vs} - ${Tr.vf} - ${Tr.vce}}{${Tr.rl}} = ${f(Tr.isat, 1)}\ \text{mA}`)}</div>
      <p>Dengan <i>h</i><sub>FE</sub> = ${Tr.hfe}, dibutuhkan arus basis ${f(Tr.ibNeed, 3)} mA, yang melalui resistor basis ${Tr.rb} kΩ membutuhkan</p>
      <div class="eq">${tex(String.raw`V_\text{in} = ${Tr.vbe} + ${f(Tr.ibNeed, 3)}\ \text{mA}\times${Tr.rb}\ \text{k}\Omega = ${f(Tr.vinNeed, 2)}\ \text{V}`)}</div>
      <p>Di atas itu transistor <b>jenuh</b> (saturated): sebuah sakelar tertutup. Tegangan ${f(L.vDark, 2)} V dari pembagi LDR dalam gelap lebih dari cukup. <b>MOSFET</b> melakukan pekerjaan yang sama hanya dengan disakelar oleh tegangan, dengan hampir tanpa arus masukan, dan cocok untuk beban besar seperti motor.</p>`,
    cam: { target: [ST.transistor - 2, 3.8, 0], az: 0, el: 6, dist: 48 }, lit: 'npn', look: {}, scene: 'transistor',
    fig: "Transistor yang menyalakan LED",
  },
  {
    kicker: "A3.4 · IB Design Technology HL", title: "Gerbang logika", sub: "keputusan dari 1 dan 0",
    body: `
      <p class="lede">Sinyal digital punya dua keadaan: <b>1</b> (tinggi, hidup) dan <b>0</b> (rendah, mati). <b>Gerbang logika</b> menggabungkannya. <b>Tabel kebenaran</b> mendaftar keluaran untuk setiap kombinasi masukan.</p>
      ${tbl(['A', 'B', 'AND', 'OR', 'NAND', 'NOR', 'XOR'], M.INPUTS.map(([a, b]) => [a, b, M.GATES.AND(a, b), M.GATES.OR(a, b), M.GATES.NAND(a, b), M.GATES.NOR(a, b), M.GATES.XOR(a, b)].map(String)))}
      ${tbl(['A', 'NOT'], tt(M.GATES.NOT, false))}
      <p><b>AND</b> bernilai 1 hanya jika kedua masukan 1; <b>OR</b> jika salah satunya 1; <b>NOT</b> membalikkan. <b>NAND</b> dan <b>NOR</b> adalah AND dan OR yang diikuti NOT; <b>XOR</b> bernilai 1 jika masukannya berbeda.</p>
      <p>Gerbang digabungkan untuk membuat sebuah keputusan. Lampu dalam mobil menyala jika pintu pengemudi ATAU pintu penumpang terbuka; mesin press hanya bekerja jika pelindung tertutup DAN tombol ditekan; alarm berbunyi jika (pintu terbuka ATAU jendela pecah) DAN alarm diaktifkan. Logika apa pun dapat dibangun hanya dari gerbang NAND, begitulah cara chip dibuat.</p>`,
    cam: { target: [ST.logic + 0.4, 2.4, 0], az: 0, el: 6, dist: 40 }, lit: 'g_AND', look: {}, scene: 'logic',
    fig: "Gerbang AND, OR, dan NOT",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Mikrokontroler", sub: "proses yang dapat diprogram; ADC dan PWM",
    body: `
      <p class="lede"><b>Mikrokontroler</b> adalah komputer kecil dalam satu chip, dengan prosesor, memori, dan pin masukan/keluaran. Perilakunya adalah sebuah program, sehingga satu chip murah menggantikan papan penuh gerbang, dan rancangan diubah dengan menulis ulang kode.</p>
      <p><b>Pengubah analog-ke-digital</b> (analog-to-digital converter, ADC) membaca tegangan sebagai bilangan. ADC ${A.bits} bit dengan acuan ${A.vref} V membagi 0 sampai ${A.vref} V menjadi 2<sup>${A.bits}</sup> = ${A.levels} tingkat, sekitar ${f(A.step, 2)} mV masing-masing. Tegangan ${f(A.vin, 2)} V dari pembagi terbaca sebagai</p>
      <div class="eq">${tex(String.raw`\frac{${f(A.vin, 2)}}{${A.vref}}\times${A.levels - 1} \approx ${A.read}`)}</div>
      <p>Keluaran mikrokontroler bersifat digital, hidup atau mati. Untuk meredupkan LED atau memperlambat motor, ia memakai <b>modulasi lebar pulsa</b> (pulse-width modulation, PWM): ia menyakelar keluaran hidup dan mati dengan cepat dan mengubah <b>siklus kerja</b> (duty cycle), yaitu pecahan setiap periode saat ia hidup. Pada ${P.f} Hz setiap periode berlangsung ${P.period} ms; siklus kerja ${r0(P.duty * 100)}% berarti hidup selama ${P.on} ms pada tiap periode, dengan rata-rata</p>
      <div class="eq">${tex(String.raw`V_\text{avg} = ${r0(P.duty * 100)}\%\times${P.v}\ \text{V} = ${f(P.avg, 2)}\ \text{V}`)}</div>
      <p>LED berkedip terlalu cepat untuk terlihat, sehingga tampak lebih redup; kelembaman motor menghaluskan pulsa menjadi kecepatan yang lebih rendah. Sedikit daya terbuang, karena sakelar selalu hidup penuh atau mati penuh.</p>`,
    cam: { target: [ST.micro + 0.2, 3.6, 0], az: 0, el: 6, dist: 50 }, lit: 'pwm', look: {}, scene: 'micro',
    fig: "PWM: siklus kerja dan tegangan rata-rata",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Aktuator", sub: "motor, servo, dan LED",
    body: `
      ${tbl(['actuator', "fungsinya"], M.ACTUATORS.map(([n, d]) => [`<b>${n}</b>`, d]))}
      <p><b>LED</b> membutuhkan <b>resistor seri</b>: begitu tegangan majunya tercapai, arusnya naik tajam dan LED terbakar. Resistor menanggung sisa tegangan sumber dan menentukan arusnya. Agar LED merah (${Le.vf} V) bekerja pada ${Le.i} mA dari sumber ${Le.vs} V:</p>
      <div class="eq">${tex(String.raw`R = \frac{V_s - V_f}{I} = \frac{${Le.vs} - ${Le.vf}}{${Le.i / 1000}} = ${r0(Le.r)}\ \Omega`)}</div>
      <p>Resistor tersedia dalam nilai-nilai yang dianjurkan (deret E12), jadi pilih nilai di atasnya, ${Le.e12} Ω, yang menjaga arus dengan aman di bawah maksimum: ${f(Le.i2, 1)} mA, dan resistor itu mendisipasi <i>I</i>²<i>R</i> = ${f(Le.p, 3)} W, tidak masalah untuk resistor ¼ W.</p>
      <p><b>Servo</b> hobi menahan sudut yang ditentukan oleh pulsa yang dikirim setiap 20 ms: pada gambar pulsa ${M.SERVO.min} ms adalah 0° dan ${M.SERVO.max} ms adalah ${M.SERVO.deg}°, sehingga ${f((M.SERVO.min + M.SERVO.max) / 2, 1)} ms memusatkannya pada ${r0(M.servoDeg((M.SERVO.min + M.SERVO.max) / 2))}°. Motor, solenoid, dan relai menarik arus besar dan menghasilkan lonjakan tegangan ketika dimatikan, sehingga digerakkan melalui transistor dengan dioda pelindung.</p>`,
    cam: { target: [ST.actuators - 1, 3.2, 0], az: 0, el: 6, dist: 48 }, lit: 'rseries', look: {}, scene: 'actuators',
    fig: "LED dengan resistornya; sebuah servo",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Sumber daya", sub: "baterai, kapasitas, dan umur",
    body: `
      <p class="lede">Produk portabel bekerja dari <b>sel</b>; <b>baterai</b> adalah beberapa sel yang digabungkan. Sel yang disusun <b>seri</b> menjumlahkan tegangannya; sel yang disusun <b>paralel</b> mempertahankan tegangan dan menjumlahkan kapasitasnya.</p>
      ${tbl(['cell', 'voltage', 'type', "kapasitas tipikal (mAh)"], M.CELLS.map(([n, v, t, c]) => [n, `${v} V`, t, `${c}`]))}
      <p>Empat sel AA ${Pk.v} V yang disusun seri memberi ${Pk.n} × ${Pk.v} = ${Pk.V} V, tetap pada ${Pk.mah} mAh. <b>Kapasitas</b> dalam mAh adalah arus × waktu, sehingga perangkat yang menarik ${Pk.i} mA bekerja selama</p>
      <div class="eq">${tex(String.raw`t = \frac{\text{capacity}}{\text{current}} = \frac{${Pk.mah}\ \text{mAh}}{${Pk.i}\ \text{mA}} = ${Pk.hours}\ \text{h}`)}</div>
      <p>(lebih singkat dalam praktik: kapasitas turun pada arus tinggi dan di tempat dingin). Energi yang tersimpan adalah ${Pk.V} V × ${Pk.mah / 1000} Ah = ${Pk.wh} Wh.</p>
      <p>Memilih sumber daya berarti menimbang tegangan, kapasitas, ukuran dan massa, biaya, apakah dapat diisi ulang, keselamatan (sel Li-ion membutuhkan rangkaian pelindung), dan pembuangan. Listrik jaringan melalui adaptor cocok untuk produk tetap; sel surya dengan baterai isi ulang cocok untuk produk luar ruangan.</p>`,
    cam: { target: [ST.power + 2.5, 4, 0], az: 0, el: 6, dist: 50 }, lit: 'packv', look: {}, scene: 'power',
    fig: "Sel-sel seri, dan baterai yang terkuras",
  },
  {
    kicker: "B3.4 · IB Design Technology HL", title: "Memilih sistem elektronik", sub: "pengendali kipas rumah kaca",
    body: `
      <p class="lede">Rumah kaca tidak boleh terlalu panas. Pengendali loop tertutup menyalakan kipas ketika terlalu panas dan mematikannya lagi ketika sudah dingin.</p>
      <ul>
        <li><b>Masukan</b>: termistor NTC di atas resistor ${N.rf} kΩ, pada ${N.vin} V. Pada ${Fa.on} °C termistor bernilai ${f(Fa.r, 2)} kΩ dan <i>V</i><sub>out</sub> = ${N.vin} × ${N.rf} ÷ (${f(Fa.r, 2)} + ${N.rf}) = ${f(Fa.v, 2)} V.</li>
        <li><b>Proses</b>: mikrokontroler membacanya dengan ADC ${A.bits} bit sebagai ${Fa.adc}, dan pada ${Fa.off} °C sebagai ${Fa.adcOff}.</li>
        <li><b>Keluaran</b>: sebuah MOSFET (atau relai, untuk kipas listrik jaringan) yang menyakelar kipas.</li>
      </ul>
      <p>Jika kipas hidup dan mati pada satu suhu, ia akan berkedip hidup-mati setiap kali udara berada di dekat suhu itu. Jadi program memakai dua ambang, <b>hidup pada ${Fa.on} °C, mati pada ${Fa.off} °C</b>, selisih yang disebut <b>histeresis</b>. Gambar ini memplot suhu yang naik ketika kipas mati dan turun ketika kipas hidup, di antara kedua garis.</p>
      <p>Mikrokontroler dipilih daripada rangkaian tetap berupa komparator dan transistor karena ambangnya dapat diubah lewat kode, ia dapat mencatat data atau menambah layar, dan harganya murah. Rangkaian analog murni lebih sederhana dibuat dan disertifikasi. Bagaimanapun, perancang memeriksa rentang sensor, arus aktuator, catu daya, dan lingkungan produk (lembap, panas).</p>`,
    cam: { target: [ST.choose, 4.4, 0], az: 0, el: 6, dist: 52 }, lit: 'temp', look: {}, scene: 'choose',
    fig: "Suhu rumah kaca yang dijaga di antara dua ambang",
  },
];

export const PLATES = {
  b_input: { text: "Masukan: sensor atau sakelar mengubah perubahan di dunia menjadi sinyal.", facts: () => [['examples', "LDR, termistor, sakelar, mikrofon"]] },
  b_process: { text: "Proses: memutuskan apa yang harus dilakukan keluaran.", facts: () => [['examples', "transistor, gerbang logika, mikrokontroler"]] },
  b_output: { text: "Keluaran: aktuator bertindak pada dunia.", facts: () => [['examples', "motor, LED, bel, pemanas"]] },
  signal: { text: "Sinyal yang berpindah dari blok ke blok.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? 'open' : 'closed']] },
  feedback: { text: "Umpan balik: keluaran diukur lalu diumpan balik, sehingga sistem dapat mengoreksi dirinya.", facts: s => [['loop', M.U(s, 'ipo') < 0.5 ? "terbuka: tidak ada" : 'closed']] },
  battery: { text: "Catu daya.", facts: () => [['V_in', `${D.vin} V`]] },
  dwires: { text: "Rangkaian seri: arus yang sama mengalir melalui kedua resistor.", facts: s => [['current', `${f(D.vin / (D.r1 + M.r2At(M.U(s, 'divider'))), 3)} mA`]] },
  r1: { text: "R1, resistor tetap di atas.", facts: () => [['R1', `${D.r1} kΩ`]] },
  r2: { text: "R2, resistor variabel di bawah.", facts: s => [['R2', `${f(M.r2At(M.U(s, 'divider')), 1)} kΩ`]] },
  meter: { text: "V_out, pada R2: V_in × R2 ÷ (R1 + R2).", facts: s => [['V_out', `${f(M.vdiv(D.vin, D.r1, M.r2At(M.U(s, 'divider'))), 2)} V`]] },
  supply5: { text: "Catu daya.", facts: () => [['V_in', `${L.vin} V`]] },
  rfixed: { text: "Resistor tetap di bagian atas pembagi.", facts: () => [['R', `${L.rf} kΩ`]] },
  ldr: { text: "Resistor peka cahaya: hambatannya turun ketika cahaya bertambah.", facts: s => [["R sekarang", `${f(M.ldrR(M.lightAt(M.U(s, 'sensors'))), 1)} kΩ`], ['range', `${L.bright}–${L.dark} kΩ`]] },
  lamp: { text: "Cahaya yang jatuh pada LDR.", facts: s => [['light', `${r0(100 * M.lightAt(M.U(s, 'sensors')))}%`]] },
  vldr: { text: "V_out pada LDR: tinggi dalam gelap, rendah dalam cahaya.", facts: s => [['V_out', `${f(M.vdiv(L.vin, L.rf, M.ldrR(M.lightAt(M.U(s, 'sensors')))), 2)} V`]] },
  npn: { text: "Transistor NPN: arus basis menyakelar arus kolektor.", facts: s => { const v = M.vinAt(M.U(s, 'transistor')), { ib, ic } = M.trAt(v); return [['V_in', `${f(v, 2)} V`], ['I_B', `${f(ib, 3)} mA`], ['I_C', `${f(ic, 1)} mA`]]; } },
  twires: { text: "Rangkaian kolektor: sumber, resistor, LED, transistor.", facts: () => [['supply', `${Tr.vs} V`], ['resistor', `${Tr.rl} Ω`]] },
  tled: { text: "LED, dinyalakan oleh arus kolektor.", facts: () => [["menyala penuh", `${f(Tr.isat, 1)} mA`]] },
  tin: { text: "Tegangan masukan dan resistor basis.", facts: () => [['R_B', `${Tr.rb} kΩ`], ["menyala penuh di atas", `${f(Tr.vinNeed, 2)} V`]] },
  ...Object.fromEntries(['AND', 'OR', 'NOT'].map(n => [`g_${n}`, { text: `Gerbang ${n}.`, facts: s => { const [a, b] = M.logicAt(M.U(s, 'logic')); return n === 'NOT' ? [['A', `${a}`], ['Q', `${M.GATES.NOT(a)}`]] : [['A', `${a}`], ['B', `${b}`], ['Q', `${M.GATES[n](a, b)}`]]; } }])),
  mcu: { text: "Mikrokontroler: prosesor, memori, dan pin masukan/keluaran dalam satu chip.", facts: () => [['ADC', `${A.bits} bit, ${A.levels} tingkat`]] },
  pled: { text: "LED yang digerakkan PWM: kecerahannya mengikuti siklus kerja.", facts: s => [['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  pwm: { text: "Sinyal PWM: frekuensi tetap, siklus kerja berubah-ubah.", facts: s => [['frequency', `${P.f} Hz`], ['period', `${P.period} ms`], ['duty', `${r0(100 * M.dutyAt(M.U(s, 'micro')))}%`]] },
  avg: { text: "Tegangan rata-rata: siklus kerja × 5 V.", facts: s => [['average', `${f(P.v * M.dutyAt(M.U(s, 'micro')), 2)} V`]] },
  ledckt: { text: "Rangkaian LED: sumber, resistor seri, LED.", facts: () => [['supply', `${Le.vs} V`]] },
  rseries: { text: "Resistor seri menentukan arus LED.", facts: () => [['calculated', `${r0(Le.r)} Ω`], ["dipilih (E12)", `${Le.e12} Ω`], ['power', `${f(Le.p, 3)} W`]] },
  red_led: { text: "Sebuah LED merah.", facts: () => [['V_f', `${Le.vf} V`], ['I', `${f(Le.i2, 1)} mA`]] },
  servo: { text: "Servo: sudutnya ditentukan oleh lebar pulsa kendalinya.", facts: s => { const ms = M.pulseAt(M.U(s, 'actuators')); return [['pulse', `${f(ms, 2)} ms`], ['angle', `${r0(M.servoDeg(ms))}°`]]; } },
  dial: { text: "Rentang sudut servo.", facts: () => [['range', `0–${M.SERVO.deg}°`]] },
  cells: { text: "Sel AA seri: tegangannya dijumlahkan.", facts: s => [['cells', `${M.cellsAt(M.U(s, 'power'))}`]] },
  packv: { text: "Tegangan paket baterai.", facts: s => [['V', `${f(Pk.v * M.cellsAt(M.U(s, 'power')), 1)} V`], ['capacity', `${Pk.mah} mAh`]] },
  drain: { text: "Muatan yang tersisa saat perangkat menarik arus tetap.", facts: () => [['current', `${Pk.i} mA`], ['life', `${Pk.hours} h`]] },
  temp: { text: "Suhu rumah kaca: naik ketika kipas mati, turun ketika kipas hidup.", facts: s => [['now', `${f(M.tempAt(M.U(s, 'choose')), 1)} °C`], ['fan', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  ontemp: { text: `Kipas menyala pada ${Fa.on} °C.`, facts: () => [['V_out', `${f(Fa.v, 2)} V`], ['ADC', `${Fa.adc}`]] },
  offtemp: { text: `Kipas mati pada ${Fa.off} °C.`, facts: () => [['V_out', `${f(Fa.voff, 2)} V`], ['ADC', `${Fa.adcOff}`]] },
  fan: { text: "Kipas, keluaran sistem.", facts: s => [['state', M.fanOn(M.U(s, 'choose')) ? 'on' : 'off']] },
  bead: { text: "Manik termistor NTC: sensor sistem ini.", facts: s => [['R', `${f(M.ntcR(M.tempAt(M.U(s, 'choose'))), 2)} kΩ`]] },
};
