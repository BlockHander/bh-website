// Regions of the United States, page by page: text on the left; for the figure the camera, the one lit thing and which
// scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const R = k => M.REGIONS.find(r => r.key === k);
const res = w => M.RESOURCES.find(r => r[0] === w);
const MAPCAM = which => ({ target: at(which, -96, 36.5), az: 0, el: 56, dist: 72 });

export const PAGES = [
  {
    kicker: "Bab 2", title: "Wilayah Amerika Syarikat", sub: "tanah, air, sumber dan negeri",
    body: `
      <p class="lede">Amerika Syarikat mempunyai ${M.STATES} negeri. Ahli geografi mengumpulkannya dalam <b>wilayah</b>: kawasan yang tempat-tempatnya mempunyai persamaan.</p>
      <p>Satu cara biasa menggunakan ${M.REGIONS.length} wilayah: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} dan ${M.REGIONS.at(-1).name}. Negeri dalam sesebuah wilayah berdekatan antara satu sama lain dan selalunya berkongsi bentuk muka bumi, iklim dan cara mencari rezeki.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>Tidak semua buku melukis sempadan dengan cara yang sama. Ada yang meletakkan Delaware, Maryland atau West Virginia dalam wilayah yang berbeza. Alaska dan Hawaii, yang tiada pada peta ini, berada di West.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "Lima wilayah",
  },
  {
    kicker: '2.1 · Grade 4', title: "Gunung dan dataran", sub: "bentuk muka bumi",
    body: `
      <p class="lede"><b>Bentuk muka bumi</b> ialah rupa semula jadi sesuatu tanah, seperti gunung, lembah atau dataran.</p>
      <ul class="rules">
        <li><b>Banjaran Rocky</b> melalui bahagian Barat. Banjaran ini tinggi dan bergerigi.</li>
        <li><b>Banjaran Appalachian</b> melalui bahagian Timur. Banjaran ini jauh lebih tua, dan telah terhakis menjadi lebih rendah dan lebih bulat.</li>
        <li><b>Great Plains</b> terletak di antara kedua-duanya: tanah yang luas dan rata, sesuai untuk pertanian dan penternakan.</li>
        <li><b>Dataran pantai</b> yang rendah dan rata terbentang di sepanjang Lautan Atlantik dan Teluk Mexico.</li>
      </ul>
      <p>Dalam rajah itu, tanah yang lebih tinggi kelihatan lebih tegak.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "Banjaran gunung dan dataran",
  },
  {
    kicker: "2.2 · Gred 4", title: "Sungai, tasik dan pantai", sub: "di mana air berada",
    body: `
      <p class="lede"><b>Sungai Mississippi</b> bermula di Tasik Itasca di Minnesota dan mengalir ke selatan sehingga Teluk Mexico.</p>
      <p>Banyak sungai yang lebih kecil mengalir ke dalamnya. Bot dan tongkang membawa hasil tanaman dan barangan di sepanjangnya.</p>
      <p>Lima <b>Great Lakes</b> terletak di antara Amerika Syarikat dan Kanada: Superior, Michigan, Huron, Erie dan Ontario. Tasik Michigan ialah satu-satunya yang sepenuhnya berada di Amerika Syarikat.</p>
      <p>Negara ini mempunyai pantai di Lautan Pasifik, Lautan Atlantik dan Teluk Mexico. Banyak bandar raya besar berkembang di tepi pantai, tasik dan sungai, tempat kapal dapat sampai.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "Sungai Mississippi mengalir ke selatan",
  },
  {
    kicker: "2.3 · Gred 4", title: "Sumber asli", sub: "apa yang diberikan oleh tanah dan air kepada kita",
    body: `
      <p class="lede"><b>Sumber asli</b> ialah sesuatu daripada alam yang digunakan oleh manusia, seperti air, tanah, pokok atau minyak.</p>
      <ul class="rules">
        <li>Sumber <b>boleh diperbaharui</b> tumbuh semula atau diganti: hutan, tanaman, ikan, angin dan cahaya matahari.</li>
        <li>Sumber <b>tidak boleh diperbaharui</b> mengambil masa berjuta-juta tahun untuk terbentuk. Setelah digunakan, ia habis: minyak, arang batu dan gas asli.</li>
      </ul>
      <p>Setiap wilayah menggunakan apa yang ada padanya. Texas, di ${R('southwest').name}, mengepam lebih banyak minyak daripada negeri lain. Wyoming, di ${R('west').name}, melombong arang batu paling banyak. ${M.NAMES[res('Corn')[5]]} menanam jagung di atas tanah yang subur di ${R('midwest').name}. Washington menanam paling banyak epal. Maine terkenal dengan udang karang.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "Sumber dan dari mana ia datang",
  },
  {
    kicker: "2.4 · Gred 4", title: "Negeri dan ibu negeri", sub: "bagaimana setiap negeri diatur",
    body: `
      <p class="lede">Setiap negeri mempunyai <b>ibu negeri</b>: bandar raya tempat kerajaannya bersidang.</p>
      <p>Setiap negeri berfungsi dengan cara yang hampir sama. Ia mempunyai perlembagaan sendiri, seorang <b>gabenor</b> yang memimpinnya, <b>badan perundangan</b> yang membuat undang-undangnya, dan mahkamahnya sendiri.</p>
      <p>Ibu negeri tidak selalunya bandar raya terbesar:</p>
      ${rows(['state', 'capital', "bandar raya terbesar"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>Di Ohio, ibu negeri dan bandar raya terbesar adalah sama: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "Sebuah negeri, ibu negerinya dan bandar rayanya yang terbesar",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `Amerika Syarikat: ${M.STATES} negeri.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "Wilayah yang dinamakan dalam rajah, disorot merah.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "Tanah Amerika Syarikat, dengan tanah yang lebih tinggi kelihatan lebih tegak.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "Banjaran Rocky di Barat dan Banjaran Appalachian di Timur, dengan Great Plains di antaranya.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "Sungai Mississippi: dari Tasik Itasca, Minnesota, ke selatan sehingga Teluk Mexico.", facts: () => [['starts', "Tasik Itasca, Minnesota"], ['ends', "Teluk Mexico"]] },
  resmap: { text: "Dari mana sebahagian sumber asli datang.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "Tidak boleh diperbaharui: minyak dan arang batu mengambil masa berjuta-juta tahun untuk terbentuk.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "Boleh diperbaharui: tanaman, pokok dan ikan tumbuh semula jika digunakan dengan berhati-hati.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "Lima puluh negeri, masing-masing dengan ibu negeri.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "Sebuah negeri, dengan pin di ibu negerinya.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "Bandar raya terbesar negeri itu, mengikut bilangan penduduk.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["bandar raya terbesar", r[4]]]; } },
};
