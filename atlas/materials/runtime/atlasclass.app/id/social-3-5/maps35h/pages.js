// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Peta dan lima tema", sub: "membaca peta, dan lima cara melihat suatu tempat",
    body: `
      <p class="lede"><b>Peta</b> adalah gambar suatu tempat yang dilihat dari atas.</p>
      <p>Peta ini menunjukkan Amerika Serikat. Utara ada di bagian atas. <b>Mawar kompas</b> menunjukkan empat <b>arah mata angin utama</b>: utara, timur, selatan, dan barat.</p>
      <p>Di antaranya ada <b>arah mata angin antara</b>: timur laut, tenggara, barat daya, dan barat laut. Perhatikan penunjuk merah menyebutkan satu per satu.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "Amerika Serikat dan mawar kompas",
  },
  {
    kicker: "1.1 · Kelas 3", title: "Bagian-bagian peta", sub: "judul, mawar kompas, legenda, dan skala",
    body: `
      <p class="lede">Kebanyakan peta punya bagian yang sama. Setiap bagian membantumu membaca peta.</p>
      <ul class="rules">
        <li><b>Judul</b>: memberi tahu apa yang ditunjukkan peta.</li>
        <li><b>Mawar kompas</b>: menunjukkan arah.</li>
        <li><b>Legenda</b>, atau <b>kunci peta</b>: memberi tahu arti setiap simbol.</li>
        <li><b>Skala</b>: memberi tahu seberapa jauh jarak sebenarnya antara dua benda.</li>
      </ul>
      <p>Pada peta kota ini, legenda menyebutkan bahwa bangunan beratap gelap adalah sekolah. Orang yang berjalan itu berangkat dari rumah dan menempuh ${M.EAST1} blok ke timur, lalu ${M.NORTH1} blok ke utara, untuk sampai ke sana.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "Peta kota: perjalanan ke sekolah",
  },
  {
    kicker: "1.2 · Kelas 3", title: "Skala dan jarak", sub: "seberapa jauh sebenarnya?",
    body: `
      <p class="lede">Peta jauh lebih kecil daripada tempat yang ditunjukkannya. <b>Skala</b> memberi tahu seberapa kecil.</p>
      <p>Pada peta ini, satu panjang batang skala mewakili ${M.SCALE.miles} mil. Letakkan batang itu dari Millbrook ke Pine Hill. Batang itu muat ${M.SCALE.lengths} kali.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} mil = ${M.MILES2} mil</div>
      <p>Jadi kedua kota itu berjarak sekitar ${M.MILES2} mil. Jalan yang berkelok lebih panjang daripada garis lurus di antara keduanya.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "Mengukur dengan batang skala",
  },
  {
    kicker: '1.3 · Grade 3', title: "Benua dan samudra", sub: "daratan dan perairan terbesar",
    body: `
      <p class="lede">Bumi punya tujuh <b>benua</b> dan lima <b>samudra</b>.</p>
      <p>Benua, dari yang terbesar sampai yang terkecil, adalah ${M.CONTINENTS.slice(0, -1).join(', ')} dan ${M.CONTINENTS.at(-1)}. Antartika, di sekitar Kutub Selatan, ada di bawah tepi bawah peta ini.</p>
      <p>Samudra, dari yang terbesar sampai yang terkecil, adalah Samudra ${M.OCEANS.slice(0, -1).join(', ')} dan ${M.OCEANS.at(-1)}. Sekitar 71 persen permukaan Bumi adalah air.</p>
      <p>Amerika Serikat ada di Amerika Utara. Gambar ini menyorot satu benua setiap kali.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "Benua dan samudra",
  },
  {
    kicker: "1.4 · Kelas 4", title: "Garis lintang dan garis bujur", sub: "kisi yang memberi setiap tempat sebuah alamat",
    body: `
      <p class="lede">Garis <b>lintang</b> dan <b>bujur</b> membentuk kisi di atas Bumi. Setiap tempat punya titik di kisi itu.</p>
      <ul class="rules">
        <li>Garis <b>lintang</b> membentang ke timur dan barat. Garis ini menunjukkan seberapa jauh suatu tempat di utara atau selatan <b>khatulistiwa</b>. Khatulistiwa adalah 0°.</li>
        <li>Garis <b>bujur</b> membentang ke utara dan selatan. Garis ini menunjukkan seberapa jauh suatu tempat di timur atau barat <b>meridian utama</b>. Meridian utama adalah 0° dan melewati London.</li>
      </ul>
      <p>Khatulistiwa membagi Bumi menjadi <b>belahan bumi</b> utara dan selatan. Meridian utama membantu membaginya menjadi belahan bumi barat dan timur.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "Khatulistiwa, meridian utama, dan empat kota",
  },
  {
    kicker: "1.5 · Kelas 3", title: "Lima tema geografi", sub: "lima cara memandang suatu tempat",
    body: `
      <p class="lede">Ahli geografi mengajukan lima jenis pertanyaan tentang suatu tempat. Inilah <b>lima tema geografi</b>.</p>
      <ul class="rules">
        <li><b>Lokasi</b>: di mana tempat itu? Lokasi tepat seperti alamat. Lokasi relatif membandingkan: kota itu ada di timur sungai.</li>
        <li><b>Tempat</b>: seperti apa tempat itu? Bukit dan sungai adalah ciri fisik. Rumah dan jalan adalah ciri buatan manusia.</li>
        <li><b>Interaksi manusia dan lingkungan</b>: bagaimana manusia dan alam saling mengubah? Petani membajak ladang. Orang membangun jembatan untuk menyeberangi sungai.</li>
        <li><b>Pergerakan</b>: bagaimana orang, barang, dan gagasan berpindah? Dengan truk, dengan perahu, dengan telepon.</li>
        <li><b>Wilayah</b>: daerah mana yang memiliki kesamaan? Pertanian di timur sungai membentuk wilayah pertanian.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "Lembah sungai, satu tema setiap kali",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "Amerika Serikat, dilihat dari atas. Utara ada di bagian atas kebanyakan peta.", facts: () => [["bagian atas peta", 'north']] },
  rose: { text: "Mawar kompas menunjukkan arah. Penunjuk merah menyebutkan satu per satu.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "U, T, S, B"], ['intermediate', "TL, TG, BD, BL"]]; } },
  town: { text: "Sebuah kota rekaan. Jalan membentang ke timur dan barat; avenue membentang ke utara dan selatan.", facts: () => [["blok melintang", String(M.TOWN.cols - 1)]] },
  river: { text: "Air digambar dengan warna biru pada kebanyakan peta.", facts: () => [['symbol', "garis biru"]] },
  school: { text: "Sekolah: legenda menunjukkan simbolnya, bangunan beratap gelap.", facts: () => [["dari rumah", `${M.EAST1} ke timur, ${M.NORTH1} ke utara`]] },
  key: { text: "Legenda, atau kunci peta, memberi tahu arti setiap simbol pada peta.", facts: () => [['symbols', "rumah, sekolah, taman, sungai"]] },
  bar: { text: "Batang skala: setiap panjang di batang ini mewakili satu blok.", facts: () => [["1 panjang", "1 blok"]] },
  rose1: { text: "Mawar kompas. Utara ada di atas, jadi timur ada di kanan.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `Perjalanan ke sekolah: ${M.EAST1} blok ke timur, lalu ${M.NORTH1} blok ke utara.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} dari ${M.EAST1} blok`], ['north', `${Math.floor(w.y + 1e-6)} dari ${M.NORTH1} blok`]]; } },
  county: { text: "Peta kabupaten dengan dua kota rekaan.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `Pada peta ini satu panjang batang skala mewakili ${M.SCALE.miles} mil.`, facts: () => [["1 panjang", `${M.SCALE.miles} miles`]] },
  ruler: { text: "Batang skala diletakkan ujung ke ujung dari satu kota ke kota lainnya.", facts: s => { const n = M.laid2(c(s)); return [["panjang yang diletakkan", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "Seluruh dunia, dipipihkan di atas kertas. Globe menunjukkannya tanpa peregangan.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "Benua adalah salah satu dari tujuh daratan terbesar di Bumi.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "Khatulistiwa: lintang 0°, garis yang berada di tengah antara Kutub Utara dan Kutub Selatan.", facts: () => [['latitude', '0°']] },
  meridian: { text: "Meridian utama: bujur 0°. Garis ini melewati Greenwich, di London.", facts: () => [['longitude', '0°']] },
  city: { text: "Lintang dan bujur sebuah kota: tempat kedua garisnya berpotongan.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "Lembah sungai rekaan: bukit, sungai, kota, jalan, dan pertanian.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "Lima tema geografi. Benda-benda merah adalah bagian dari tema yang sedang dibaca.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
