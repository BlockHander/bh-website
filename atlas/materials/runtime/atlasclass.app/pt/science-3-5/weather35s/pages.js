// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js. Kickers name the page and the grade.
import * as M from './model.js';
import { ST } from './world.js';

const rows = (head, list) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${list.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2);
const MONTH = ["janeiro", "fevereiro", "março", "abril", "maio", "junho", "julho", "agosto", "setembro", "outubro", "novembro", "dezembro"];

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Tempo e clima", sub: "medir o céu e encontrar seus padrões",
    body: `
      <p class="lede">O <b>tempo</b> é como o ar está em um lugar e em um momento: quente ou frio, úmido ou seco, calmo ou com vento.</p>
      <p>Os cientistas medem o tempo todos os dias e procuram padrões. Os padrões ajudam a prever como o tempo costuma ser.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: -12, el: 10, dist: 46 }, lit: 'thermo1', look: {}, scene: 'station',
    fig: "Uma estação meteorológica",
  },
  {
    kicker: '3.1 · Grade 3', title: "Medir o tempo", sub: "instrumentos que leem o ar",
    body: `
      <p class="lede">Uma <b>estação meteorológica</b> tem instrumentos que medem o tempo.</p>
      <ul class="rules">
        <li><b>Termômetro:</b> mede a temperatura, o quanto o ar está quente, em graus (°F).</li>
        <li><b>Pluviômetro:</b> junta chuva e neve para você medir quanto caiu, em polegadas.</li>
        <li><b>Biruta:</b> aponta a direção de onde vem o vento.</li>
        <li><b>Anemômetro:</b> as conchas dele giram mais rápido quando o vento é mais forte.</li>
      </ul>
      <p>Na figura, um dia passa (leituras inventadas). O ar esquenta de ${M.DAY.low} °F para ${M.DAY.high} °F. Uma nuvem passa à tarde e despeja ${M.DAY.rain} polegadas de chuva. O vento sopra do ${M.DAY.from}.</p>`,
    cam: { target: [ST.station, 3.4, 0], az: 16, el: 10, dist: 42 }, lit: 'gauge1', look: {}, scene: 'station',
    fig: "Um dia na estação",
  },
  {
    kicker: '3.2 · Grade 3', title: "Dados do tempo em um gráfico", sub: "padrões que ajudam a prever",
    body: `
      <p class="lede">O tempo muda de um dia para o outro. Mas, se você o registrar por muitos anos, aparecem padrões.</p>
      <p>O gráfico de barras mostra quanta chuva e neve (derretida) cai em Chicago em um mês normal. É uma média de ${M.NORMAL_YEARS} anos.</p>
      ${rows(['', 'month', 'normal'], [['wettest', MONTH[M.WETTEST], `${f2(M.PRECIP[M.WETTEST])} in`], ['driest', MONTH[M.DRIEST], `${f2(M.PRECIP[M.DRIEST])} in`],
        ['warmest', MONTH[M.WARMEST], `${f1(M.TEMP[M.WARMEST])} °F`], ['coldest', MONTH[M.COLDEST], `${f1(M.TEMP[M.COLDEST])} °F`]])}
      <p>O padrão permite prever: planeje um piquenique em Chicago para ${MONTH[M.WARMEST]}, e muito provavelmente estará quente. Um ano inteiro traz cerca de ${M.YEAR_PRECIP} polegadas.</p>
      <p class="small">Normais de 1991–2020, National Weather Service, escritório de Chicago.</p>`,
    cam: { target: [ST.year, 3.6, 0], az: 0, el: 8, dist: 44 }, lit: 'month2', look: {}, scene: 'year',
    fig: "A chuva de Chicago, mês a mês",
  },
  {
    kicker: "3.3 · 3º ano", title: "Climas ao redor do mundo", sub: "o tempo habitual de um lugar",
    body: `
      <p class="lede">O <b>clima</b> é o tempo habitual de um lugar ao longo de muitos anos. O tempo é um dia; o clima é o padrão.</p>
      <p>Os lugares perto do equador recebem a luz do Sol mais direta, então são quentes. Os lugares perto dos polos recebem a luz do Sol inclinada, então são frios.</p>
      ${rows(['climate', 'where', "como é"], M.CLIMATES)}
      <p>Os seres vivos se adaptam ao seu clima. Os ursos-polares têm pelo grosso para o frio. Os cactos guardam água para o deserto seco.</p>`,
    cam: { target: [ST.globe - 1, 0, 0], az: 10, el: 6, dist: 46 }, lit: 'tropics3', look: {}, scene: 'globe',
    fig: "As zonas climáticas da Terra",
  },
  {
    kicker: "3.4 · 3º ano", title: "Ficar seguro diante do tempo", sub: "projetos que reduzem os danos",
    body: `
      <p class="lede">As pessoas não podem impedir tempestades, mas podem criar maneiras de reduzir o dano que elas causam.</p>
      ${rows(['hazard', "projetos que ajudam"], M.HAZARDS)}
      <p>Na figura, uma chuva forte faz o rio subir. O <b>dique</b>, uma longa parede de terra, mantém a água longe da cidade. Um raio atinge o alto <b>para-raios</b>, e um fio o leva com segurança até o chão, em vez de passar pela casa.</p>
      <p>As previsões e os alertas do tempo também ajudam: dão tempo para as pessoas se prepararem ou chegarem a um lugar seguro.</p>`,
    cam: { target: [ST.hazard - 0.5, 3.6, 0], az: -14, el: 12, dist: 48 }, lit: 'levee4', look: {}, scene: 'hazard',
    fig: "Um dique e um para-raios",
  },
];

export const PLATES = {
  ground1: { text: "Um lugar aberto, para que prédios e árvores não bloqueiem o vento nem a chuva.", facts: () => [] },
  thermo1: { text: "Um termômetro. O líquido vermelho sobe quando o ar esquenta.", facts: s => [['now', `${Math.round(M.tempAt(s.c))} °F`], ['low', `${M.DAY.low} °F`], ['high', `${M.DAY.high} °F`]] },
  gauge1: { text: "Um pluviômetro. A água lá dentro mostra quanta chuva caiu.", facts: s => [["chuva até agora", `${M.rainAt(s.c).toFixed(1)} in`]] },
  pole1: { text: "Um poste alto segura os instrumentos do vento no vento aberto.", facts: () => [] },
  vane1: { text: "Uma biruta. A seta dela aponta para o lugar de onde vem o vento.", facts: () => [["vento vindo do", `the ${M.DAY.from}`]] },
  cups1: { text: "Um anemômetro. Quanto mais forte o vento, mais rápido as conchas dele giram.", facts: () => [] },
  cloud1: { text: "Uma nuvem de chuva passando à tarde.", facts: s => [['raining', M.raining(s.c) > 0.5 ? 'yes' : 'no']] },
  wind1: { text: `O vento, soprando do ${M.DAY.from}.`, facts: () => [] },
  axis2: { text: "O gráfico: os meses na base, as polegadas na lateral.", facts: () => [] },
  bars2: { text: "A chuva e a neve normais de Chicago em cada mês, 1991–2020 (National Weather Service).", facts: () => [["ano inteiro", `${M.YEAR_PRECIP} in`], ['wettest', M.MONTHS[M.WETTEST]], ['driest', M.MONTHS[M.DRIEST]]] },
  month2: { text: "O mês que está sendo desenhado.", facts: s => { const m = M.monthAt(s.c); return [['month', M.MONTHS[m]], ["chuva e neve", `${f2(M.PRECIP[m])} in`], ['temperature', `${f1(M.TEMP[m])} °F`]]; } },
  tropics3: { text: "A zona tropical, perto do equador: quente o ano todo.", facts: () => [["a partir do equador", `até ${M.TILT}°`]] },
  northT3: { text: "A zona temperada norte: verões quentes e invernos frios. A maior parte dos Estados Unidos fica aqui.", facts: () => [] },
  southT3: { text: "A zona temperada sul.", facts: () => [] },
  northP3: { text: "A zona polar norte, em volta do Ártico: fria o ano todo.", facts: () => [] },
  southP3: { text: "A zona polar sul: a Antártida, o continente mais frio, ventoso e seco.", facts: () => [] },
  sun3: { text: "A luz do Sol chega em linha reta perto do equador e inclinada perto dos polos.", facts: () => [] },
  land4: { text: "Terra baixa ao lado de um rio, onde uma cidade foi construída.", facts: () => [] },
  river4: { text: "O rio. Depois de uma chuva forte, ele sobe.", facts: s => [['level', M.flood(s.c) > 0.5 ? 'flooding' : 'normal']] },
  levee4: { text: "Um dique: uma longa parede de terra que mantém a água da enchente longe da cidade.", facts: () => [] },
  house4: { text: "Uma casa, mantida seca pelo dique e segura pelo para-raios.", facts: () => [] },
  rod4: { text: "Um para-raios, com um fio descendo até o chão.", facts: () => [] },
  bolt4: { text: "O raio atinge o para-raios alto e desce pelo fio até o chão.", facts: () => [] },
  storm4: { text: "Uma nuvem de tempestade trazendo chuva forte e raios.", facts: () => [] },
};
