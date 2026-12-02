// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Bab 1", title: "Peta dan lima tema", sub: "membaca peta, dan lima cara melihat sesuatu tempat",
    body: `
      <p class="lede"><b>Peta</b> ialah lukisan sesuatu tempat yang dilihat dari atas.</p>
      <p>Peta ini menunjukkan Amerika Syarikat. Utara berada di bahagian atas. <b>Ros kompas</b> menunjukkan empat <b>arah mata angin utama</b>: utara, timur, selatan dan barat.</p>
      <p>Di antaranya terdapat <b>arah perantaraan</b>: timur laut, tenggara, barat daya dan barat laut. Perhatikan penunjuk merah menyebut setiap satu secara bergilir.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "Amerika Syarikat dan ros kompas",
  },
  {
    kicker: "1.1 · Gred 3", title: "Bahagian peta", sub: "tajuk, ros kompas, kekunci dan skala",
    body: `
      <p class="lede">Kebanyakan peta mempunyai bahagian yang sama. Setiap bahagian membantu anda membaca peta.</p>
      <ul class="rules">
        <li><b>Tajuk</b>: memberitahu apa yang ditunjukkan oleh peta.</li>
        <li><b>Ros kompas</b>: menunjukkan arah.</li>
        <li><b>Kekunci</b>, atau <b>lagenda</b>: memberitahu maksud setiap simbol.</li>
        <li><b>Skala</b>: memberitahu jarak sebenar antara sesuatu.</li>
      </ul>
      <p>Pada peta bandar ini, kekunci menyatakan bangunan yang berbumbung gelap ialah sekolah. Pejalan kaki itu keluar dari rumah dan berjalan ${M.EAST1} blok ke timur, kemudian ${M.NORTH1} blok ke utara, untuk sampai ke sana.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "Peta bandar: perjalanan ke sekolah",
  },
  {
    kicker: "1.2 · Gred 3", title: "Skala dan jarak", sub: "sebenarnya berapa jauh?",
    body: `
      <p class="lede">Peta jauh lebih kecil daripada tempat yang ditunjukkannya. <b>Skala</b> memberitahu anda berapa kali ganda ia lebih kecil.</p>
      <p>Pada peta ini, satu panjang bar skala mewakili ${M.SCALE.miles} batu. Letakkan bar itu dari Millbrook ke Pine Hill. Ia muat ${M.SCALE.lengths} kali.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} batu = ${M.MILES2} batu</div>
      <p>Jadi, jarak antara kedua-dua bandar itu kira-kira ${M.MILES2} batu. Jalan yang berliku lebih panjang daripada garis lurus antara kedua-duanya.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "Mengukur dengan bar skala",
  },
  {
    kicker: '1.3 · Grade 3', title: "Benua dan lautan", sub: "bahagian daratan dan perairan yang paling besar",
    body: `
      <p class="lede">Bumi mempunyai tujuh <b>benua</b> dan lima <b>lautan</b>.</p>
      <p>Benua, dari yang terbesar hingga yang terkecil, ialah ${M.CONTINENTS.slice(0, -1).join(', ')} dan ${M.CONTINENTS.at(-1)}. Antartika, di sekitar Kutub Selatan, berada di bawah bahagian bawah peta ini.</p>
      <p>Lautan, dari yang terbesar hingga yang terkecil, ialah ${M.OCEANS.slice(0, -1).join(', ')} dan ${M.OCEANS.at(-1)}. Kira-kira 71 peratus permukaan Bumi ialah air.</p>
      <p>Amerika Syarikat terletak di Amerika Utara. Rajah itu menyorot satu benua pada satu masa.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "Benua dan lautan",
  },
  {
    kicker: "1.4 · Gred 4", title: "Latitud dan longitud", sub: "grid yang memberi setiap tempat sebuah alamat",
    body: `
      <p class="lede">Garis <b>latitud</b> dan <b>longitud</b> membentuk grid di atas Bumi. Setiap tempat mempunyai kedudukan pada grid itu.</p>
      <ul class="rules">
        <li>Garis <b>latitud</b> menjurus ke timur dan barat. Garis ini memberitahu sejauh mana sesuatu tempat ke utara atau selatan <b>khatulistiwa</b>. Khatulistiwa ialah 0°.</li>
        <li>Garis <b>longitud</b> menjurus ke utara dan selatan. Garis ini memberitahu sejauh mana sesuatu tempat ke timur atau barat <b>meridian perdana</b>. Meridian perdana ialah 0° dan melalui London.</li>
      </ul>
      <p>Khatulistiwa membahagikan Bumi kepada <b>Hemisfera</b> Utara dan Selatan. Meridian perdana membantu membahagikannya kepada Hemisfera Barat dan Timur.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "Khatulistiwa, meridian perdana dan empat bandar raya",
  },
  {
    kicker: "1.5 · Tahun 3", title: "Lima tema geografi", sub: "lima cara melihat sesuatu tempat",
    body: `
      <p class="lede">Ahli geografi bertanya lima jenis soalan tentang sesuatu tempat. Inilah <b>lima tema geografi</b>.</p>
      <ul class="rules">
        <li><b>Lokasi</b>: di mana letaknya? Lokasi mutlak seperti alamat. Lokasi relatif membuat perbandingan: bandar itu terletak di timur sungai.</li>
        <li><b>Tempat</b>: bagaimana keadaannya? Bukit dan sungai ialah ciri fizikal. Rumah dan jalan ialah ciri manusia.</li>
        <li><b>Interaksi manusia–persekitaran</b>: bagaimana manusia dan tanah saling mengubah? Petani membajak ladang. Orang membina jambatan untuk menyeberangi sungai.</li>
        <li><b>Pergerakan</b>: bagaimana manusia, barangan dan idea bergerak? Dengan lori, dengan bot, dengan telefon.</li>
        <li><b>Wilayah</b>: kawasan mana yang mempunyai persamaan? Ladang di timur sungai membentuk wilayah pertanian.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "Lembah sungai, satu tema pada satu masa",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "Amerika Syarikat, dilihat dari atas. Utara berada di bahagian atas kebanyakan peta.", facts: () => [["bahagian atas peta", 'north']] },
  rose: { text: "Ros kompas menunjukkan arah. Penunjuk merah menyebut setiap satu secara bergilir.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "U, T, S, B"], ['intermediate', "TL, TG, BD, BL"]]; } },
  town: { text: "Sebuah bandar rekaan. Jalan menjurus ke timur dan barat; lebuh menjurus ke utara dan selatan.", facts: () => [["blok melintang", String(M.TOWN.cols - 1)]] },
  river: { text: "Air dilukis dengan warna biru pada kebanyakan peta.", facts: () => [['symbol', "garis biru"]] },
  school: { text: "Sekolah: kekunci menunjukkan simbolnya, bangunan berbumbung gelap.", facts: () => [["dari rumah", `${M.EAST1} ke timur, ${M.NORTH1} ke utara`]] },
  key: { text: "Kekunci, atau lagenda, memberitahu maksud setiap simbol pada peta.", facts: () => [['symbols', "rumah, sekolah, taman, sungai"]] },
  bar: { text: "Bar skala: setiap panjang padanya mewakili satu blok.", facts: () => [["1 panjang", "1 blok"]] },
  rose1: { text: "Ros kompas. Utara berada di atas, jadi timur berada di sebelah kanan.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `Perjalanan ke sekolah: ${M.EAST1} blok ke timur, kemudian ${M.NORTH1} blok ke utara.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} daripada ${M.EAST1} blok`], ['north', `${Math.floor(w.y + 1e-6)} daripada ${M.NORTH1} blok`]]; } },
  county: { text: "Peta daerah dengan dua bandar rekaan.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `Pada peta ini satu panjang bar skala mewakili ${M.SCALE.miles} batu.`, facts: () => [["1 panjang", `${M.SCALE.miles} miles`]] },
  ruler: { text: "Bar skala diletakkan bersambung dari satu bandar ke bandar yang lain.", facts: s => { const n = M.laid2(c(s)); return [["panjang diletakkan", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "Seluruh dunia, dipipihkan di atas kertas. Glob menunjukkannya tanpa regangan.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "Benua ialah salah satu daripada tujuh kawasan daratan terbesar di Bumi.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "Khatulistiwa: latitud 0°, garis di tengah-tengah antara Kutub Utara dan Kutub Selatan.", facts: () => [['latitude', '0°']] },
  meridian: { text: "Meridian perdana: longitud 0°. Ia melalui Greenwich, di London.", facts: () => [['longitude', '0°']] },
  city: { text: "Latitud dan longitud sesebuah bandar raya: tempat dua garisnya bersilang.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "Lembah sungai rekaan: bukit, sungai, bandar, jalan dan ladang.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "Lima tema geografi. Benda berwarna merah tergolong dalam tema yang sedang dibaca.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
