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
    kicker: "Bab 2", title: "Wilayah Amerika Serikat", sub: "tanah, air, sumber daya, dan negara bagian",
    body: `
      <p class="lede">Amerika Serikat memiliki ${M.STATES} negara bagian. Para ahli geografi mengelompokkannya menjadi <b>wilayah</b>: daerah yang tempat-tempatnya memiliki kesamaan.</p>
      <p>Salah satu cara yang umum memakai ${M.REGIONS.length} wilayah: ${M.REGIONS.slice(0, -1).map(r => r.name).join(', ')} dan ${M.REGIONS.at(-1).name}. Negara bagian dalam satu wilayah letaknya berdekatan dan sering memiliki bentuk lahan, iklim, dan mata pencaharian yang sama.</p>
      ${rows(['region', 'states'], M.REGIONS.map(r => [r.name, String(r.states.length)]))}
      <p>Tidak semua buku menarik garis batas dengan cara yang sama. Ada yang memasukkan Delaware, Maryland, atau West Virginia ke wilayah lain. Alaska dan Hawaii, yang tidak ada di peta ini, termasuk wilayah Barat.</p>`,
    cam: MAPCAM('regions'), lit: 'region', look: {}, scene: 'regions',
    fig: "Kelima wilayah",
  },
  {
    kicker: '2.1 · Grade 4', title: "Pegunungan dan dataran", sub: "bentuk permukaan tanah",
    body: `
      <p class="lede"><b>Bentang alam</b> adalah bentuk alami permukaan tanah, seperti gunung, lembah, atau dataran.</p>
      <ul class="rules">
        <li><b>Pegunungan Rocky</b> membentang di wilayah Barat. Pegunungan ini tinggi dan terjal.</li>
        <li><b>Pegunungan Appalachian</b> membentang di wilayah Timur. Usianya jauh lebih tua, dan sudah terkikis sehingga lebih rendah dan lebih bulat.</li>
        <li><b>Great Plains</b> terletak di antara keduanya: tanah luas dan datar yang bagus untuk bertani dan beternak.</li>
        <li><b>Dataran pantai</b> yang rendah dan datar membentang di sepanjang Samudra Atlantik dan Teluk Meksiko.</li>
      </ul>
      <p>Pada gambar, tanah yang lebih tinggi tampak lebih menjulang.</p>`,
    cam: MAPCAM('land'), lit: 'mountains', look: {}, scene: 'land',
    fig: "Pegunungan dan dataran",
  },
  {
    kicker: "2.2 · Kelas 4", title: "Sungai, danau, dan pantai", sub: "di mana air berada",
    body: `
      <p class="lede"><b>Sungai Mississippi</b> berawal dari Danau Itasca di Minnesota dan mengalir ke selatan sampai Teluk Meksiko.</p>
      <p>Banyak sungai yang lebih kecil mengalir ke dalamnya. Perahu dan tongkang mengangkut hasil panen dan barang di sepanjang sungai itu.</p>
      <p>Kelima <b>Danau Besar</b> terletak di antara Amerika Serikat dan Kanada: Superior, Michigan, Huron, Erie, dan Ontario. Danau Michigan adalah satu-satunya yang seluruhnya berada di Amerika Serikat.</p>
      <p>Negara ini memiliki pantai di Samudra Pasifik, Samudra Atlantik, dan Teluk Meksiko. Banyak kota besar tumbuh di pantai, danau, dan sungai, tempat kapal bisa mencapainya.</p>`,
    cam: MAPCAM('land'), lit: 'river', look: {}, scene: 'land',
    fig: "Sungai Mississippi mengalir ke selatan",
  },
  {
    kicker: "2.3 · Kelas 4", title: "Sumber daya alam", sub: "apa yang diberikan tanah dan air kepada kita",
    body: `
      <p class="lede"><b>Sumber daya alam</b> adalah sesuatu dari alam yang dipakai manusia, seperti air, tanah, pohon, atau minyak.</p>
      <ul class="rules">
        <li>Sumber daya <b>terbarukan</b> tumbuh kembali atau diganti: hutan, tanaman pangan, ikan, angin, dan sinar matahari.</li>
        <li>Sumber daya <b>tak terbarukan</b> butuh jutaan tahun untuk terbentuk. Sekali dipakai, habis: minyak bumi, batu bara, dan gas alam.</li>
      </ul>
      <p>Setiap wilayah memakai apa yang dimilikinya. Texas, di ${R('southwest').name}, memompa lebih banyak minyak daripada negara bagian lain. Wyoming, di ${R('west').name}, menambang batu bara terbanyak. ${M.NAMES[res('Corn')[5]]} menanam jagung di tanah subur ${R('midwest').name}. Washington menghasilkan apel terbanyak. Maine terkenal dengan lobsternya.</p>`,
    cam: MAPCAM('res'), lit: 'nonrenew', look: {}, scene: 'res',
    fig: "Sumber daya dan asalnya",
  },
  {
    kicker: "2.4 · Kelas 4", title: "Negara bagian dan ibu kotanya", sub: "bagaimana setiap negara bagian ditata",
    body: `
      <p class="lede">Setiap negara bagian punya <b>ibu kota</b>: kota tempat pemerintahnya bersidang.</p>
      <p>Setiap negara bagian bekerja dengan cara yang hampir sama. Masing-masing punya konstitusi sendiri, seorang <b>gubernur</b> yang memimpinnya, <b>badan legislatif</b> yang membuat hukumnya, dan pengadilannya sendiri.</p>
      <p>Ibu kota tidak selalu menjadi kota terbesar:</p>
      ${rows(['state', 'capital', "kota terbesar"], M.CAPITALS.map(r => [M.NAMES[r[0]], r[1], r[4]]))}
      <p>Di Ohio, ibu kota dan kota terbesarnya sama: Columbus.</p>`,
    cam: MAPCAM('caps'), lit: 'state', look: {}, scene: 'caps',
    fig: "Sebuah negara bagian, ibu kotanya, dan kota terbesarnya",
  },
];

const c = s => s.c;
export const PLATES = {
  regmap: { text: `Amerika Serikat: ${M.STATES} negara bagian.`, facts: () => [['states', String(M.STATES)], ['regions', String(M.REGIONS.length)]] },
  region: { text: "Wilayah yang disebut pada gambar, disorot merah.", facts: s => { const r = M.REGIONS[M.regionAt(c(s))]; return [['region', r.name], ['states', String(r.states.length)]]; } },
  landmap: { text: "Tanah Amerika Serikat, dengan tanah yang lebih tinggi tampak lebih menjulang.", facts: () => [['ranges', M.RANGES.length + ' shown']] },
  mountains: { text: "Pegunungan Rocky di Barat dan Appalachian di Timur, dengan Great Plains di antaranya.", facts: () => M.RANGES.map(r => ['range', r.name]) },
  river: { text: "Sungai Mississippi: dari Danau Itasca, Minnesota, ke selatan sampai Teluk Meksiko.", facts: () => [['starts', "Danau Itasca, Minnesota"], ['ends', "Teluk Meksiko"]] },
  resmap: { text: "Asal beberapa sumber daya alam.", facts: () => [['shown', String(M.RESOURCES.length)]] },
  nonrenew: { text: "Tak terbarukan: minyak bumi dan batu bara butuh jutaan tahun untuk terbentuk.", facts: () => M.RESOURCES.filter(r => r[1] === 'nonrenewable').map(r => [r[0], M.NAMES[r[5]]]) },
  renew: { text: "Terbarukan: tanaman pangan, pohon, dan ikan tumbuh kembali jika dimanfaatkan dengan hati-hati.", facts: () => M.RESOURCES.filter(r => r[1] === 'renewable').map(r => [r[0], M.NAMES[r[5]]]) },
  capmap: { text: "Kelima puluh negara bagian, masing-masing dengan ibu kota.", facts: () => [['states', String(M.STATES)]] },
  state: { text: "Satu negara bagian, dengan penanda di ibu kotanya.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [['state', M.NAMES[r[0]]], ['capital', r[1]]]; } },
  city: { text: "Kota terbesar negara bagian itu, menurut jumlah penduduk.", facts: s => { const r = M.CAPITALS[M.capAt(c(s))]; return [["kota terbesar", r[4]]]; } },
};
