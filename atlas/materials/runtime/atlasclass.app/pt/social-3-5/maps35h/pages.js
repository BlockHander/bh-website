// Maps and the five themes, page by page: text on the left; for the figure on the right the camera, the one lit thing
// and which scene's readout shows. Every number and place comes from model.js.
import * as M from './model.js';
import { ST, mapPt } from './world.js';

const at = (which, lon, lat, y = 0) => { const [x, z] = mapPt(which, lon, lat); return [x, y, z]; };
const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Mapas e os cinco temas", sub: "ler um mapa e cinco jeitos de ver um lugar",
    body: `
      <p class="lede">Um <b>mapa</b> é um desenho de um lugar visto de cima.</p>
      <p>Este mapa mostra os Estados Unidos. O norte fica no alto. A <b>rosa dos ventos</b> mostra os quatro <b>pontos cardeais</b>: norte, leste, sul e oeste.</p>
      <p>Entre eles ficam os <b>pontos colaterais</b>: nordeste, sudeste, sudoeste e noroeste. Veja o ponteiro vermelho dizer o nome de cada um, na sua vez.</p>`,
    cam: { target: at('cover', -95, 36.5), az: 0, el: 58, dist: 84 }, lit: 'rose', look: { grid: 0 }, scene: 'cover',
    fig: "Os Estados Unidos e uma rosa dos ventos",
  },
  {
    kicker: "1.1 · 3º ano", title: "As partes de um mapa", sub: "título, rosa dos ventos, legenda e escala",
    body: `
      <p class="lede">A maioria dos mapas tem as mesmas partes. Cada parte ajuda você a ler o mapa.</p>
      <ul class="rules">
        <li><b>Título</b>: diz o que o mapa mostra.</li>
        <li><b>Rosa dos ventos</b>: mostra as direções.</li>
        <li><b>Legenda</b>, ou <b>chave do mapa</b>: diz o que cada símbolo significa.</li>
        <li><b>Escala</b>: diz a que distância as coisas estão de verdade.</li>
      </ul>
      <p>Neste mapa da cidade, a legenda diz que o prédio de telhado escuro é a escola. A pessoa sai de casa e anda ${M.EAST1} quarteirões para o leste e depois ${M.NORTH1} quarteirões para o norte para chegar lá.</p>`,
    cam: { target: [ST.town + 2.2, 0, 0.6], az: 0, el: 50, dist: 50 }, lit: 'walk', look: { grid: 0 }, scene: 'town',
    fig: "Um mapa de cidade: o caminho até a escola",
  },
  {
    kicker: "1.2 · 3º ano", title: "Escala e distância", sub: "qual é a distância de verdade?",
    body: `
      <p class="lede">Um mapa é muito menor que o lugar que ele mostra. A <b>escala</b> diz quanto menor.</p>
      <p>Neste mapa, um comprimento da barra de escala vale ${M.SCALE.miles} milhas. Coloque a barra de Millbrook até Pine Hill. Ela cabe ${M.SCALE.lengths} vezes.</p>
      <div class="eq">${M.SCALE.lengths} × ${M.SCALE.miles} milhas = ${M.MILES2} milhas</div>
      <p>Então as cidades ficam a cerca de ${M.MILES2} milhas uma da outra. Uma estrada com curvas é mais longa que a linha reta entre elas.</p>`,
    cam: { target: [ST.scale, 0, 0.4], az: 0, el: 46, dist: 42 }, lit: 'ruler', look: { grid: 0 }, scene: 'scale',
    fig: "Medindo com uma barra de escala",
  },
  {
    kicker: '1.3 · Grade 3', title: "Continentes e oceanos", sub: "os maiores pedaços de terra e de água",
    body: `
      <p class="lede">A Terra tem sete <b>continentes</b> e cinco <b>oceanos</b>.</p>
      <p>Os continentes, do maior para o menor, são ${M.CONTINENTS.slice(0, -1).join(', ')} e ${M.CONTINENTS.at(-1)}. A Antártida, em volta do Polo Sul, fica abaixo da borda de baixo deste mapa.</p>
      <p>Os oceanos, do maior para o menor, são o ${M.OCEANS.slice(0, -1).join(', ')} e ${M.OCEANS.at(-1)}. Cerca de 71 por cento da superfície da Terra é água.</p>
      <p>Os Estados Unidos ficam na América do Norte. A figura acende um continente de cada vez.</p>`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'cont', look: { grid: 0 }, scene: 'world',
    fig: "Os continentes e os oceanos",
  },
  {
    kicker: "1.4 · 4º ano", title: "Latitude e longitude", sub: "uma grade que dá um endereço a cada lugar",
    body: `
      <p class="lede">As linhas de <b>latitude</b> e de <b>longitude</b> formam uma grade sobre a Terra. Cada lugar tem um ponto nela.</p>
      <ul class="rules">
        <li>As linhas de <b>latitude</b> vão de leste a oeste. Elas dizem a que distância ao norte ou ao sul do <b>equador</b> um lugar está. O equador é 0°.</li>
        <li>As linhas de <b>longitude</b> vão de norte a sul. Elas dizem a que distância a leste ou a oeste do <b>meridiano de Greenwich</b> um lugar está. O meridiano de Greenwich é 0° e passa por Londres.</li>
      </ul>
      <p>O equador divide a Terra nos <b>hemisférios</b> Norte e Sul. O meridiano de Greenwich ajuda a dividi-la nos hemisférios Oeste e Leste.</p>
      ${rows(['city', 'latitude', 'longitude'], M.CITIES.map(c => [c.name, M.fmtLat(c.lat), M.fmtLon(c.lon)]))}`,
    cam: { target: at('world', 10, 12), az: 0, el: 62, dist: 150 }, lit: 'city', look: { grid: 1 }, scene: 'world',
    fig: "O equador, o meridiano de Greenwich e quatro cidades",
  },
  {
    kicker: "1.5 · 3º ano", title: "Os cinco temas da geografia", sub: "cinco jeitos de olhar para um lugar",
    body: `
      <p class="lede">Os geógrafos fazem cinco tipos de perguntas sobre um lugar. Esses são os <b>cinco temas da geografia</b>.</p>
      <ul class="rules">
        <li><b>Localização</b>: onde fica? Uma localização exata é como um endereço. Uma localização relativa compara: a cidade fica a leste do rio.</li>
        <li><b>Lugar</b>: como ele é? Morros e rios são características físicas. Casas e estradas são características humanas.</li>
        <li><b>Interação entre as pessoas e o ambiente</b>: como as pessoas e a terra mudam umas às outras? Os agricultores aram os campos. As pessoas constroem uma ponte para atravessar um rio.</li>
        <li><b>Movimento</b>: como pessoas, mercadorias e ideias viajam? De caminhão, de barco, por telefone.</li>
        <li><b>Região</b>: que área tem algo em comum? As fazendas a leste do rio formam uma região agrícola.</li>
      </ul>`,
    cam: { target: [ST.themes, 0.4, 0.2], az: 0, el: 36, dist: 50 }, lit: 'themes', look: { grid: 0 }, scene: 'themes',
    fig: "Um vale de rio, um tema de cada vez",
  },
];

const c = s => s.c;
export const PLATES = {
  usmap: { text: "Os Estados Unidos vistos de cima. O norte fica no alto da maioria dos mapas.", facts: () => [["o alto do mapa", 'north']] },
  rose: { text: "A rosa dos ventos mostra as direções. O ponteiro vermelho diz o nome de cada uma, na sua vez.", facts: s => { const d = M.DIRS[M.dirAt(c(s)).k]; return [['pointing', `${d[0]} (${d[1]})`], ['cardinal', "N, L, S, O"], ['intermediate', "NE, SE, SO, NO"]]; } },
  town: { text: "Uma cidade inventada. As ruas vão de leste a oeste; as avenidas vão de norte a sul.", facts: () => [["quarteirões de largura", String(M.TOWN.cols - 1)]] },
  river: { text: "A água é desenhada em azul na maioria dos mapas.", facts: () => [['symbol', "linha azul"]] },
  school: { text: "A escola: a legenda mostra o símbolo dela, um prédio de telhado escuro.", facts: () => [["a partir de casa", `${M.EAST1} a leste, ${M.NORTH1} ao norte`]] },
  key: { text: "A legenda diz o que cada símbolo do mapa significa.", facts: () => [['symbols', "casa, escola, parque, rio"]] },
  bar: { text: "A barra de escala: cada comprimento dela vale um quarteirão.", facts: () => [["1 comprimento", "1 quarteirão"]] },
  rose1: { text: "A rosa dos ventos. O norte é para cima, então o leste é para a direita.", facts: () => [['up', 'north'], ['right', 'east']] },
  walk: { text: `O caminho até a escola: ${M.EAST1} quarteirões para o leste e depois ${M.NORTH1} quarteirões para o norte.`, facts: s => { const w = M.walker(c(s)); return [['east', `${Math.floor(w.x + 1e-6)} de ${M.EAST1} quarteirões`], ['north', `${Math.floor(w.y + 1e-6)} de ${M.NORTH1} quarteirões`]]; } },
  county: { text: "Um mapa de condado com duas cidades inventadas.", facts: () => [['towns', "Millbrook, Pine Hill"]] },
  bar2: { text: `Neste mapa, um comprimento da barra de escala vale ${M.SCALE.miles} milhas.`, facts: () => [["1 comprimento", `${M.SCALE.miles} miles`]] },
  ruler: { text: "A barra de escala colocada de ponta a ponta de uma cidade até a outra.", facts: s => { const n = M.laid2(c(s)); return [["comprimentos colocados", `${n} of ${M.SCALE.lengths}`], ['distance', `${n * M.SCALE.miles} miles`]]; } },
  world: { text: "O mundo inteiro, achatado no papel. Um globo mostra sem esticar.", facts: () => [['continents', String(M.CONTINENTS.length)], ['oceans', String(M.OCEANS.length)]] },
  cont: { text: "Um continente é uma das sete maiores áreas de terra da Terra.", facts: s => [['lit', M.contAt(c(s))], ['largest', M.CONTINENTS[0]], ['smallest', M.CONTINENTS.at(-1)]] },
  equator: { text: "O equador: latitude 0°, a linha que fica no meio do caminho entre os polos Norte e Sul.", facts: () => [['latitude', '0°']] },
  meridian: { text: "O meridiano de Greenwich: longitude 0°. Ele passa por Greenwich, em Londres.", facts: () => [['longitude', '0°']] },
  city: { text: "A latitude e a longitude de uma cidade: onde as duas linhas dela se cruzam.", facts: s => { const cy = M.CITIES[M.cityAt(c(s)).k]; return [['city', cy.name], ['latitude', M.fmtLat(cy.lat)], ['longitude', M.fmtLon(cy.lon)]]; } },
  valley: { text: "Um vale de rio inventado: morros, um rio, uma cidade, uma estrada e fazendas.", facts: () => [['themes', String(M.THEMES.length)]] },
  themes: { text: "Os cinco temas da geografia. As coisas vermelhas pertencem ao tema que está sendo lido.", facts: s => { const t = M.THEMES[M.themeAt(c(s))]; return [['theme', t[0]], ['asks', t[1]]]; } },
};
