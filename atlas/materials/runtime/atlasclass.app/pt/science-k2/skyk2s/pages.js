// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// which scene's readout shows. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';

const cam = (k, dist, { dx = 0, dy = 0, az = 0, el = 8 } = {}) => ({ target: [ST[k] + dx, dy, 0], az, el, dist });
const winter = M.HOURS5[11], summer = M.HOURS5[5];

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Padrões no céu", sub: "o Sol, a Lua e as estrelas",
    body: `
      <p class="lede">Toda manhã o Sol nasce. Toda tarde ele se põe.</p>
      <p>Ele nasce no <b>leste</b>. Fica alto no céu ao meio-dia. Ele se põe no <b>oeste</b>.</p>
      <p>O céu tem padrões. As coisas acontecem de novo e de novo, e assim sabemos o que vem depois.</p>
      <p class="note">Nunca olhe direto para o Sol. Isso pode machucar os seus olhos.</p>`,
    cam: cam('open', 34, { dy: 2.6 }), lit: 'sun0', look: {}, scene: 'open',
    fig: "O caminho do Sol em um dia",
  },
  {
    kicker: "6.1 · 1º ano", title: "Sombras ao longo do dia", sub: "comprida, curta, comprida",
    body: `
      <p class="lede">Uma estaca está ao sol. A sombra dela aponta para longe do Sol.</p>
      <p>De manhã o Sol está baixo. A sombra é comprida.</p>
      <p>Ao meio-dia o Sol está alto. A sombra é curta.</p>
      <p>À tarde o Sol está baixo de novo. A sombra é comprida de novo, mas agora aponta para o outro lado.</p>`,
    cam: cam('shadow', 31, { dy: 2.4 }), lit: 'shadow1', look: {}, scene: 'shadow',
    fig: "A sombra de uma estaca ao longo do dia",
  },
  {
    kicker: '6.2 · Grade 1', title: "Dia e noite", sub: "a Terra gira",
    body: `
      <p class="lede">O Sol ilumina uma metade da Terra. Essa metade tem dia. A outra metade tem noite.</p>
      <p>A Terra dá uma volta completa a cada ${M.HOURS} horas. Enquanto ela gira, a sua casa entra na luz e depois sai dela.</p>
      <p>Por isso parece que o Sol nasce e se põe. Na verdade é a Terra que gira.</p>`,
    cam: cam('spin', 32, { dy: 0.8, dx: -1.6, el: 14 }), lit: 'you2', look: {}, scene: 'spin',
    fig: "A Terra gira do dia para a noite",
  },
  {
    kicker: "6.3 · 1º ano", title: "As formas da Lua", sub: "um padrão a cada mês",
    body: `
      <p class="lede">A Lua parece mudar de forma. Mas ela não muda de verdade.</p>
      <p>O Sol sempre ilumina metade da Lua. Quando a Lua gira em volta da Terra, vemos mais ou menos da metade iluminada.</p>
      <p>Ela vai de uma fina <b>Lua crescente</b>, a uma <b>meia-lua</b>, a uma <b>Lua cheia</b> redonda, e volta. Leva cerca de ${M.MONTH} dias. Depois começa de novo.</p>`,
    cam: cam('moon', 30, { dy: 1.6 }), lit: 'moon3', look: {}, scene: 'moon',
    fig: "As formas da Lua em um mês",
  },
  {
    kicker: "6.4 · 1º ano", title: "Stars", sub: "sempre no céu",
    body: `
      <p class="lede">À noite você vê muitas estrelas. De dia, não.</p>
      <p>As estrelas continuam lá de dia. A luz do Sol é tão forte que as esconde.</p>
      <p>O Sol também é uma estrela. É a estrela mais perto de nós.</p>`,
    cam: cam('stars', 31, { dy: 3.0 }), lit: 'stars4', look: {}, scene: 'stars',
    fig: "As estrelas aparecem à noite",
  },
  {
    kicker: "6.5 · 1º ano", title: "Dias longos, dias curtos", sub: "a luz do dia ao longo do ano",
    body: `
      <p class="lede">Alguns dias têm mais luz do dia do que outros.</p>
      <p>As barras mostram as horas de luz do dia em Chicago num dia de cada mês.</p>
      <p>Em dezembro há só cerca de ${winter} horas de luz do dia. Em junho há cerca de ${summer} horas.</p>
      <p>Os dias de inverno são curtos. Os dias de verão são longos. O padrão volta todo ano.</p>`,
    cam: cam('year', 32, { dy: 2.8, dx: -0.3 }), lit: 'chart5', look: {}, scene: 'year',
    fig: "Horas de luz do dia em Chicago",
  },
];

// breakdowns, one per assembly in world.js
export const PLATES = {
  land0: { text: "Olhamos para o sul. O leste fica à esquerda. O oeste fica à direita.", facts: () => [['sunrise', 'east'], ['sunset', 'west']] },
  sun0: { text: "Sobe no leste, desce no oeste.", facts: s => [['time', M.clockText(s.c)], ["parte do dia", M.part(s.c)]] },
  post1: { text: "Ela bloqueia a luz do Sol e faz uma sombra.", facts: () => [['height', `${M.POST} m`]] },
  sun1: { text: "Baixo de manhã e à tarde, alto ao meio-dia.", facts: s => [["altura no céu", M.night(s.c) ? 'down' : `${Math.round(M.alt(s.c))}°`]] },
  shadow1: { text: "Comprida quando o Sol está baixo. Curta quando está alto.", facts: s => [['time', M.clockText(s.c)], ['shadow', M.night(s.c) || !isFinite(M.shadow(s.c)) ? '—' : `${M.shadow(s.c).toFixed(1)} m`]] },
  sun2: { text: "Ele ilumina a metade da Terra que está virada para ele.", facts: () => [['lights', "metade da Terra"]] },
  earth2: { text: "Ela gira uma vez por dia.", facts: () => [["uma volta", `${M.HOURS} hours`]] },
  you2: { text: "Sua casa gira para o dia, depois para a noite.", facts: s => [['now', M.facing2(s.c) ? 'day' : 'night']] },
  row3: { text: "As formas vêm em ordem, depois recomeçam.", facts: () => [["todas as formas", `cerca de ${M.MONTH} dias`]] },
  moon3: { text: "Vemos mais ou menos da metade iluminada dela.", facts: s => [['shape', M.PHASES[M.phase3(s.c)]], ["dias desde a Lua nova", `${M.day3(s.c)}`]] },
  sky4: { text: "Claro de dia. Escuro à noite.", facts: s => [['now', M.dark4(s.c) > 0.6 ? 'night' : 'day']] },
  stars4: { text: "Estão sempre lá. Escondidas pela luz do Sol de dia.", facts: () => [["estrelas desenhadas", `${M.STARS}`]] },
  sun4: { text: "A estrela mais próxima. A luz dele esconde as outras.", facts: () => [] },
  chart5: { text: "Mais luz do dia no verão, menos no inverno.", facts: s => [[M.MONTHS[M.month5(s.c)], `cerca de ${M.HOURS5[M.month5(s.c)]} horas`], ["dezembro", `cerca de ${winter} horas`], ["junho", `cerca de ${summer} horas`]] },
};
