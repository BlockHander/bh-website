// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every date and number comes from model.js.
import * as M from './model.js';
import { ST, camAt } from './world.js';

const bce = M.bce, k = M.k;
const red = s => `<span style="color:var(--red)">${s}</span>`, blue = s => `<span style="color:var(--blue)">${s}</span>`;
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(x => `<td>${x}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Antigo Egito e Kush", sub: "os reinos do Nilo",
    body: `
      <p class="lede">O Egito é quase todo deserto. Mas por ele corre ${blue("o Nilo")}, e ao longo de suas margens se estende uma estreita faixa de ${red("terras agrícolas férteis")}. Nessa faixa nasceu uma das civilizações que mais duraram no mundo.</p>
      <p>Os reis do Egito, os <b>faraós</b>, governaram por cerca de 3,000 anos. Construíram pirâmides e templos que ainda estão de pé, e seus escribas escreviam em <b>hieróglifos</b>. Rio acima, ao sul, na Núbia, surgiu outro grande reino: <b>Kush</b>, parceiro comercial e rival do Egito e, por um tempo, seu governante.</p>`,
    cam: { target: camAt(32, 24), az: 0, el: 62, dist: 60 }, lit: 'upper', look: { unite: 0, kush: 0 }, scene: 'map',
    fig: "O Nilo e seu vale",
  },
  {
    kicker: '3.1', title: "A dádiva do Nilo", sub: "cheia, terra negra e terra vermelha",
    body: `
      <p class="lede">O Nilo tem cerca de ${k(M.NILE_KM)} km de extensão, um dos dois rios mais longos da Terra. Ele corre para o <b>norte</b>, das montanhas da África Oriental até o mar Mediterrâneo.</p>
      <p>Todo verão, as chuvas bem ao sul faziam o rio subir e transbordar. Quando a água baixava, deixava uma camada de sedimento escuro e rico. O historiador grego Heródoto chamou o Egito de “a dádiva do rio”.</p>
      ${rows(['season', "o que aconteceu"], [["Akhet", "a cheia, de junho a setembro"], ["Peret", "plantio e crescimento no sedimento úmido"], ["Shemu", "colheita, com o rio baixo"]])}
      <p>Os egípcios chamavam suas terras agrícolas de <b>Kemet</b>, “a terra negra”, pela cor do solo, e o deserto ao redor de “a terra vermelha”. O deserto também protegia o Egito de invasores. Uma ferramenta chamada <b>shaduf</b>, uma vara com um balde, levava água do rio aos campos nos meses secos.</p>`,
    cam: { target: [ST.nile, 0.4, 0.4], az: 0, el: 30, dist: 26 }, lit: 'inundation', look: { unite: 0, kush: 0 }, scene: 'nile',
    fig: "O ano do Nilo",
  },
  {
    kicker: '3.2', title: "Os faraós e um Egito unido", sub: "O Alto e o Baixo Egito se tornam um só",
    body: `
      <p class="lede">No início havia dois reinos: ${red("Alto Egito")}, o longo vale ao sul, e ${blue("Baixo Egito")}, o amplo delta ao norte. (Eles são nomeados pelo rio: rio acima é “alto”.) Por volta de ${bce(M.UNITE)}, um rei do Alto Egito, lembrado como Narmer ou Menés, os uniu.</p>
      <p>Daí em diante, os reis do Egito usaram uma coroa dupla. Mais tarde foram chamados de <b>faraó</b>, que significa “grande casa”. Os egípcios acreditavam que o faraó era um deus na Terra, que mantinha a ordem e fazia o Nilo transbordar. Uma linha de governantes da mesma família é uma <b>dinastia</b>.</p>
      ${rows(["visto de cima", 'role'], M.CLASSES)}
      <p>A maioria dos egípcios era de agricultores. Pagavam impostos em colheitas e, quando o rio inundava seus campos, trabalhavam nas obras do faraó.</p>`,
    cam: { target: camAt(31.5, 27.6), az: 0, el: 62, dist: 36 }, lit: 'lower', look: { unite: 1, kush: 0 }, scene: 'map',
    fig: "Duas terras se tornam uma",
  },
  {
    kicker: '3.3', title: "A religião e o além", sub: "muitos deuses, múmias e a pesagem do coração",
    body: `
      <p class="lede">Os egípcios adoravam muitos deuses e acreditavam que a vida continuava depois da morte, em um além muito parecido com o próprio Egito.</p>
      ${rows(['god', 'who'], M.GODS)}
      <ul class="rules">
        <li>Para continuar vivo, o corpo precisava ser conservado. Os sacerdotes faziam uma <b>múmia</b>: retiravam os órgãos, secavam o corpo com um sal chamado natrão e o envolviam em linho. Isso levava cerca de ${M.MUMMY_DAYS} dias.</li>
        <li>As tumbas eram enchidas de comida, móveis e tesouros para a vida seguinte e pintadas com orações e feitiços.</li>
        <li>No além, o deus Anúbis pesava o ${red('heart')} do morto, que continha seus atos, contra ${blue("a pena de Ma’at")}, deusa da verdade. Um coração não mais pesado que a pena seguia para um além feliz.</li>
      </ul>`,
    cam: { target: [ST.pyr + 9.5, 1.6, 0], az: 0, el: 14, dist: 13 }, lit: 'heart', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "A pesagem do coração",
  },
  {
    kicker: '3.4', title: "As pirâmides", sub: "tumbas para os faraós",
    body: `
      <p class="lede">As pirâmides eram tumbas de faraós do Reino Antigo. A primeira, a pirâmide em degraus do rei Djoser, foi construída por volta de ${bce(M.DJOSER)}.</p>
      <p>A maior é a <b>Grande Pirâmide</b> de Gizé, construída para Quéops por volta de ${bce(M.KHUFU.y)}. Tinha cerca de ${M.KHUFU.h} metros de altura e uma base de cerca de ${M.KHUFU.base} metros de cada lado, feita de cerca de ${(M.KHUFU.blocks / 1e6).toFixed(1)} milhões de blocos de pedra. Durante quase 4,000 anos, nada construído por pessoas foi mais alto.</p>
      <ul class="rules">
        <li>Os construtores assentavam os blocos em camadas chamadas <b>fileiras</b>, arrastando-os por rampas em trenós de madeira (a figura mostra ${M.BUILD.courses} fileiras em vez de mais de 200).</li>
        <li>Pedras de revestimento brancas e lisas cobriram os degraus quando a obra ficou pronta.</li>
        <li>Os trabalhadores não eram escravos, como se pensava antes. Os especialistas estimam que ${k(M.KHUFU.workers[0])} a ${k(M.KHUFU.workers[1])} trabalhadores e agricultores pagos, alimentados com pão e cerveja, a construíram em cerca de 20 anos.</li>
      </ul>
      <p>Um projeto tão grande mostra o poder do faraó: planejá-lo e alimentar e organizar os trabalhadores exigia um governo forte.</p>`,
    cam: { target: [ST.pyr + 1, 1.4, 0.6], az: 24, el: 28, dist: 34 }, lit: 'course', look: { unite: 0, kush: 0 }, scene: 'pyr',
    fig: "Fiada por fiada",
  },
  {
    kicker: '3.5', title: "Hieróglifos e os três reinos", sub: "a escrita e 3,000 anos de história",
    body: `
      <p class="lede">Os escribas egípcios escreviam em <b>hieróglifos</b>, centenas de sinais em forma de desenho, na pedra e no <b>papiro</b>, um papel feito de juncos do Nilo.</p>
      <p>Por mais de mil anos, ninguém conseguiu lê-los. Então, em ${M.ROSETTA.found}, soldados franceses encontraram a <b>Pedra de Roseta</b>: um decreto de ${bce(M.ROSETTA.decree)} em ${M.ROSETTA.scripts.join(', ')}. Usando o grego, Jean-François Champollion decifrou os hieróglifos em ${M.ROSETTA.read}.</p>
      ${rows(['period', 'about', "conhecido por"], M.KINGDOMS.map(K => [K.name, `${bce(K.from)}–${bce(K.to)}`, K.what]))}
      <p>Entre os governantes do Reino Novo estavam <b>Hatshepsut</b> (por volta de ${bce(M.HATSHEPSUT.from)}–${bce(M.HATSHEPSUT.to)}), uma das poucas mulheres faraós, e <b>Ramsés II</b> (${bce(M.RAMSES.from)}–${bce(M.RAMSES.to)}), que construiu Abu Simbel.</p>`,
    cam: { target: [ST.time + 1.8, 1.2, 0], az: 0, el: 22, dist: 56 }, lit: 'rosetta', look: { unite: 0, kush: 0 }, scene: 'time',
    fig: "Três reinos e uma pedra",
  },
  {
    kicker: '3.6', title: "O reino de Kush", sub: "Núbia, rio acima",
    body: `
      <p class="lede">Ao sul do Egito, depois das corredeiras chamadas cataratas, ficava a <b>Núbia</b>. Ali o reino de ${red("Kush")} enriqueceu com ouro, marfim, ébano e o comércio ao longo do rio.</p>
      <ul class="rules">
        <li>O Egito e Kush comerciaram e lutaram por séculos. No Reino Novo, o Egito conquistou Kush, e os kushitas adotaram muitos costumes e deuses egípcios.</li>
        <li>Depois a situação se inverteu. Por volta de ${bce(M.KUSH.piye)}, o rei Piye, de Kush, marchou para o norte e conquistou ${blue("Egito")}. Reis kushitas governaram o Egito como faraós, a 25.ª dinastia, até que os assírios os empurraram para o sul, nos anos 600 a.C.</li>
        <li>Kush mudou sua capital para o sul, para <b>Méroe</b>, um centro de produção de ferro. Kush construiu mais pirâmides do que o Egito e desenvolveu sua própria escrita.</li>
      </ul>
      <p>Kush durou até cerca de ${M.KUSH.end} d.C., aproximadamente mil anos depois de deixar o Egito.</p>`,
    cam: { target: camAt(32, 23), az: 0, el: 62, dist: 56 }, lit: 'kush', look: { unite: 0, kush: 1 }, scene: 'map',
    fig: "Kush conquista o Egito",
  },
];

export const PLATES = {
  land: { text: "O nordeste da África: deserto dos dois lados do rio.", facts: () => [] },
  nile: { text: "O Nilo, correndo para o norte, até o Mediterrâneo.", facts: () => [['length', `cerca de ${k(M.NILE_KM)} km`]] },
  upper: { text: "Alto Egito: o vale longo e estreito ao sul, rio acima.", facts: () => [] },
  lower: { text: "Baixo Egito: o delta largo e úmido ao norte, onde o rio se divide antes do mar.", facts: s => [['now', M.united(s.c) > 0.5 ? "unido ao Alto Egito" : "um reino separado"], ['united', `about ${bce(M.UNITE)}`]] },
  egypt: { text: "O Egito, que Kush conquistou nos anos 700 a.C.", facts: () => [] },
  kush: { text: "Kush, na Núbia, ao sul do Egito: rico em ouro e, mais tarde, famoso pelo ferro.", facts: () => [["conquistou o Egito", `about ${bce(M.KUSH.piye)}`], ["durou até", `cerca de ${M.KUSH.end} d.C.`]] },
  places: { text: "Alguns dos grandes lugares do Nilo.", facts: () => M.PLACES.map(p => [p.name, p.what]) },
  desert: { text: "A terra vermelha: deserto que quase nunca vê chuva. Protegia o Egito de invasores.", facts: () => [] },
  blackland: { text: "A terra negra: Kemet, as terras agrícolas escuras ao longo do rio.", facts: () => [] },
  silt: { text: "Sedimento: lama deixada pela cheia, que renova o solo todo ano.", facts: () => [] },
  river: { text: "O Nilo em seu nível normal.", facts: () => [] },
  inundation: { text: "A cheia: o Nilo subia todo verão e cobria os campos.", facts: s => [['now', M.season(s.c)]] },
  crops: { text: "Trigo, cevada e linho, plantados no sedimento úmido conforme a cheia baixava.", facts: () => [] },
  shaduf: { text: "Um shaduf: uma vara longa sobre um poste, com um balde em uma ponta e um contrapeso na outra, para erguer água.", facts: () => [] },
  pyramid: { text: "A Grande Pirâmide de Quéops, em Gizé.", facts: () => [['built', `about ${bce(M.KHUFU.y)}`], ['height', `cerca de ${M.KHUFU.h} m`], ['base', `cerca de ${M.KHUFU.base} m de lado`], ['blocks', `cerca de ${(M.KHUFU.blocks / 1e6).toFixed(1)} milhões`]] },
  course: { text: "A fileira sendo assentada: uma camada de blocos, colocada antes da seguinte.", facts: s => [['course', `${Math.min(M.BUILD.courses, Math.floor(M.laid(s.c)) + 1)} de ${M.BUILD.courses} (desenhadas)`]] },
  ramp: { text: "Uma rampa de tijolos de barro e entulho, que subia conforme a pirâmide crescia. Equipes arrastavam cada bloco em um trenó.", facts: () => [] },
  scales: { text: "A pesagem do coração, do Livro dos Mortos: o deus Anúbis cuida da balança.", facts: () => [] },
  heart: { text: "O coração, que os egípcios acreditavam guardar os atos e os pensamentos de uma pessoa.", facts: () => [] },
  feather: { text: "A pena de Ma’at: verdade, justiça e ordem correta.", facts: () => [] },
  timeline: { text: "A história do Egito, a partir de cerca de 3200 a.C.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  kingdoms: { text: "Os Reinos Antigo, Médio e Novo: longos períodos de governo forte e unido.", facts: () => M.KINGDOMS.map(K => [K.name, `cerca de ${bce(K.from)}–${bce(K.to)}`]) },
  events: { text: "Alguns acontecimentos da história do Egito.", facts: () => M.EVENTS.map(e => [`${e.c ? 'about ' : ''}${bce(e.y)}`, e.text]) },
  cursor: { text: "O ano a que a linha do tempo chegou.", facts: s => [['year', bce(Math.round(M.tlYear(s.c) / 10) * 10)]] },
  rosetta: { text: "A Pedra de Roseta: um decreto escrito três vezes, em hieróglifos, demótico e grego.", facts: () => [['decree', bce(M.ROSETTA.decree)], ['found', `${M.ROSETTA.found}`], ['deciphered', `${M.ROSETTA.read}, por Champollion`]] },
};
