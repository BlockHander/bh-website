// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Partículas e o cosmos", sub: "as menores coisas e as maiores",
    body: `
      <p class="lede">Na década de 1930, a matéria parecia simples: prótons, nêutrons, elétrons, fótons. Então os raios cósmicos e os aceleradores revelaram centenas de novas partículas. A ordem por trás delas, elaborada entre 1960 e 1975, é o <b>Modelo Padrão</b>: doze partículas de matéria, quatro tipos de portadores de força e o bóson de Higgs.</p>
      <p>A figura o apresenta como uma tabela. Os quarks (em cima) se ligam em prótons e nêutrons; os léptons (abaixo) incluem o elétron e os neutrinos; os portadores de força (à direita) fazem o empurrar e o puxar. Cada coluna é uma <b>geração</b>, cópias mais pesadas da primeira. Tudo ao seu redor é feito da primeira coluna.</p>
      <p>O capítulo termina no outro extremo: a gravidade, que o Modelo Padrão deixa de fora e que a relatividade geral de Einstein descreve, e o universo em expansão que ela governa.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'quarks', look: {}, scene: 'model',
    fig: "O Modelo Padrão",
  },
  {
    kicker: '7.1', title: "O Modelo Padrão", sub: "quarks, léptons e portadores de força",
    body: `
      <p class="lede">A matéria é feita de duas famílias de partículas. Os <b>quarks</b> vêm em seis sabores, com cargas +2/3 <i>e</i> (up, charm, top) ou −1/3 <i>e</i> (down, strange, bottom). Eles nunca são vistos sozinhos: ficam unidos em trios (prótons, nêutrons) ou como par quark e antiquark (píons). Os <b>léptons</b> são o elétron, o múon e o tau, mais pesados, e três neutrinos de massa quase nula. Toda partícula tem uma antipartícula.</p>
      <p>As forças agem pela troca de <b>bósons</b>: fótons no eletromagnetismo, glúons na força forte que liga os quarks, e os W e Z na força fraca por trás do decaimento beta. O <b>bóson de Higgs</b>, encontrado no CERN em 2012, é o sinal do campo que dá massa aos W, Z, quarks e léptons carregados.</p>
      <p><b>Exemplo.</b> Um próton é uud: carga 2/3 + 2/3 − 1/3 = +1. Um nêutron é udd: 2/3 − 1/3 − 1/3 = 0. As massas dos três quarks somam apenas cerca de ${f(M.P_QUARKS, 0)} MeV, ${f(M.P_FRAC * 100, 0)}% dos 938 MeV do próton. O resto é a energia do campo de glúons e do movimento dos quarks: a maior parte da sua massa é a energia <i>E</i>/<i>c</i><sup>2</sup> aprisionada dentro de prótons e nêutrons.</p>`,
    cam: { target: [ST.model - 1.0, -0.6, 0], az: 0, el: 4, dist: 32 }, lit: 'proton', look: {}, scene: 'model',
    fig: "Um próton é uud",
  },
  {
    kicker: '7.2', title: "Leis de conservação", sub: "o que toda reação precisa equilibrar",
    body: `
      <p class="lede">Quais reações acontecem é determinado em grande parte pelo que elas precisam conservar. Além da energia, da quantidade de movimento e da carga elétrica, estas grandezas se conservam em toda reação já observada:</p>
      <p><b>Número bariônico</b>: +1 para cada próton, nêutron e outra partícula de três quarks, −1 para cada antibárion. <b>Número leptônico</b>: +1 para cada lépton, −1 para cada antilépton (e, na prática, contado separadamente para os tipos elétron, múon e tau, exceto quando os neutrinos oscilam).</p>
      <p><b>Exemplo.</b> Um nêutron livre vive cerca de ${M.N_LIFE} s e então decai:</p>
      <div class="eq">${tex(String.raw`n \to p + e^- + \bar\nu_e, \qquad Q = (939.565 - 938.272 - 0.511)\ \text{MeV} = ${M.N_Q.toFixed(3)}\ \text{MeV}`)}</div>
      <p>Carga: 0 → +1 − 1 + 0. Número bariônico: 1 → 1. Número leptônico: 0 → 0 + 1 − 1, e é por isso que o neutrino precisa ser um <i>anti</i>neutrino.</p>
      <p>Um próton poderia liberar energia ao virar um pósitron e um píon, conservando a carga e a energia. Isso violaria o número bariônico, e nunca foi visto: tanques de água observados por anos mostram que os prótons duram mais de ${f(M.P_LIFE / 1e34, 1)} × 10<sup>34</sup> anos.</p>`,
    cam: { target: [ST.conserve + 0.2, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'ledger', look: {}, scene: 'conserve',
    fig: "Um nêutron decai, e todas as contagens se equilibram",
  },
  {
    kicker: '7.3', title: "A força fraca", sub: "como um quark muda de sabor",
    body: `
      <p class="lede">O decaimento beta é a força fraca em ação. Dentro de um nêutron, um quark down se transforma em um quark up emitindo um bóson W<sup>−</sup>, que logo se torna um elétron e um antineutrino:</p>
      <div class="eq">${tex(String.raw`d \to u + W^-, \qquad W^- \to e^- + \bar\nu_e`)}</div>
      <p>O nêutron (udd) virou um próton (uud). Só a força fraca pode mudar o sabor de um quark.</p>
      <p>Por que “fraca”? O W é massivo, ${f(M.MW / 1000, 1)} GeV/<i>c</i><sup>2</sup>, cerca de 86 massas de próton. Uma força transportada por uma partícula de massa <i>m</i> alcança apenas cerca de ħ/<i>mc</i>, já que tomar emprestada a energia <i>mc</i><sup>2</sup> só é permitido por um instante. Para o W:</p>
      <div class="eq">${tex(String.raw`r \approx \frac{\hbar c}{mc^2} = \frac{197.3\ \text{MeV}\cdot\text{fm}}{${M.MW}\ \text{MeV}} = ${M.RANGE_W.toFixed(4)}\ \text{fm}`)}</div>
      <p>um milésimo da largura de um próton. As duas partículas precisam quase se tocar, o que torna os processos fracos raros e lentos: daí os 15 minutos do nêutron. Yukawa usou o mesmo raciocínio em 1935 para prever o píon a partir do alcance da força nuclear, de cerca de 1.4 fm: ħ<i>c</i>/1.4 fm ≈ 140 MeV, a massa do píon.</p>`,
    cam: { target: [ST.weak - 0.4, 0.2, 0], az: 0, el: 4, dist: 31 }, lit: 'wboson', look: {}, scene: 'weak',
    fig: "Um quark down se torna um quark up",
  },
  {
    kicker: '7.4', title: "Gravidade e tempo", sub: "a relatividade geral, medida",
    body: `
      <p class="lede">O <b>princípio da equivalência</b> de Einstein: em uma sala pequena e fechada, você não consegue distinguir se está em repouso em um campo gravitacional ou acelerando no espaço vazio. Assim, tudo o que um foguete acelerado faz à luz, a gravidade também deve fazer. A luz deve se curvar perto de uma massa (1.75 segundo de arco na borda do Sol, observado no eclipse de 1919), e relógios mais baixos no campo gravitacional devem andar mais devagar.</p>
      <p>Perto da superfície da Terra, um relógio a uma altura <i>h</i> maior anda mais rápido por</p>
      <div class="eq">${tex(String.raw`\frac{\Delta f}{f} = \frac{gh}{c^2}`)}</div>
      <p><b>Exemplo.</b> Em 1959, Pound e Rebka enviaram raios gama para cima na torre de ${M.PR.h} m de Harvard: <i>gh</i>/<i>c</i><sup>2</sup> = (9.81)(${M.PR.h})/(${(M.C / 1e8).toFixed(3)} × 10<sup>8</sup>)<sup>2</sup> = ${f(M.PR_SHIFT * 1e15, 2)} × 10<sup>−15</sup>. Eles mediram esse valor, com precisão de 10%.</p>
      <p>O GPS precisa das duas relatividades todos os dias. Os relógios dos satélites, a 20,200 km de altura, andam mais rápido ${f(M.GPS_GR, 1)} μs por dia porque a gravidade ali é mais fraca, e mais devagar ${f(-M.GPS_SR, 1)} μs porque se movem a ${f(M.GPS_V / 1000, 2)} km/s (capítulo 1). Resultado: +${f(M.GPS_NET, 1)} μs por dia. Sem correção, isso deslocaria as posições em cerca de ${f(M.GPS_KM, 0)} km a mais a cada dia; os relógios são construídos para marcar o tempo mais devagar e compensar.</p>`,
    cam: { target: [ST.gravity - 0.4, -0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'clocks', look: {}, scene: 'gravity',
    fig: "Relógios mais altos andam mais rápido",
  },
  {
    kicker: '7.5', title: "O universo em expansão", sub: "A lei de Hubble e o fundo cósmico",
    body: `
      <p class="lede">Em 1929, Edwin Hubble descobriu que as galáxias distantes estão todas se afastando, mais rápido quanto mais longe estão:</p>
      <div class="eq">${tex(String.raw`v = H_0\,d, \qquad H_0 \approx ${M.H0}\ \text{km/s per Mpc}`)}</div>
      <p>(1 megaparsec = 3.26 milhões de anos-luz.) O próprio espaço está se expandindo: toda distância cresce pelo mesmo fator, então toda galáxia vê as outras se afastarem, e não há centro.</p>
      <p><b>Exemplo.</b> Uma galáxia a ${M.EX5.d} Mpc de distância se afasta a (${M.H0})(${M.EX5.d}) = ${M.EX5_V.toLocaleString('en-US')} km/s, um desvio para o vermelho <i>z</i> ≈ <i>v</i>/<i>c</i> = ${f(M.EX5_Z, 3)}. Se voltarmos a expansão a essa taxa, tudo estava junto há 1/<i>H</i><sub>0</sub> = ${f(M.HUBBLE_T, 1)} bilhões de anos, perto da idade medida de 13.8 bilhões de anos: o <b>Big Bang</b>.</p>
      <p>O universo primitivo, quente, deixou um brilho. Cerca de 380,000 anos após o Big Bang, a cerca de 3000 K, ele se tornou transparente, e essa luz foi esticada cerca de ${(Math.round((M.CMB_Z + 1) / 100) * 100).toLocaleString("en-US")} vezes desde então. Ela chega hoje como a <b>radiação cósmica de fundo em micro-ondas</b>, um corpo negro quase perfeito a ${M.CMB_T} K com pico em ${f(M.CMB_PEAK, 2)} mm (a lei de Wien do capítulo 4), descoberta em 1965.</p>
      <p>O que a expansão revela é humilhante: a matéria comum é cerca de 5% da energia do universo; a matéria escura, cerca de 27%; e cerca de 68% é “energia escura”, que está acelerando a expansão. O que elas são ainda é desconhecido.</p>`,
    cam: { target: [ST.cosmos - 0.3, -0.2, 0], az: 0, el: 4, dist: 33 }, lit: 'hubble', look: {}, scene: 'cosmos',
    fig: "O dobro da distância, o dobro da velocidade",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
export const PLATES = {
  quarks: { text: "Os seis quarks: up e down (primeira geração), charm e strange, top e bottom.", facts: s => { const k = M.smIndex(s.c); return [['now', M.QUARKS[k][1]], ['mass', M.QUARKS[k][2]], ['charge', M.QUARKS[k][3]]]; } },
  leptons: { text: "Os seis léptons: elétron, múon, tau e seus neutrinos.", facts: s => { const k = M.smIndex(s.c); return [['now', M.LEPTONS[k][1].replace(/<[^>]+>/g, '')], ['mass', M.LEPTONS[k][2]], ['charge', M.LEPTONS[k][3]]]; } },
  bosons: { text: "Os portadores de força e o bóson de Higgs.", facts: () => M.BOSONS.map(b => [b[1], b[2]]) },
  proton: { text: "Um próton: dois quarks up e um down, trocando glúons (vermelho). Quarks nunca são encontrados sozinhos.", facts: () => [['charge', '+1'], ["massas dos quarks", `≈ ${M.P_QUARKS.toFixed(0)} MeV`], ['proton', "938.3 MeV"]] },
  neutron: { text: "Um nêutron livre. Dentro de um núcleo estável, ele pode viver para sempre; sozinho, decai.", facts: () => [["vida média", `${M.N_LIFE} s`]] },
  products: { text: "O próton, o elétron e o antineutrino em que o nêutron se transforma.", facts: () => [['Q', `${M.N_Q.toFixed(3)} MeV`]] },
  ledger: { text: "Carga, número bariônico e número leptônico, antes e depois: tudo se equilibra.", facts: () => [] },
  forbidden: { text: "Decaimento do próton em um pósitron e um píon: permitido pela carga e pela energia, proibido pelo número bariônico, nunca observado.", facts: () => [["vida do próton", `> ${(M.P_LIFE / 1e34).toFixed(1)} × 10³⁴ anos`]] },
  hadron: { text: "Os três quarks do nêutron. Um quark down (aceso quando muda) se torna um quark up.", facts: s => [['now', M.wkU(s.c) > M.WK.hit ? "uud: próton" : "udd: nêutron"]] },
  diagram: { text: "Um diagrama de Feynman do decaimento. O tempo corre para cima; cada vértice conserva a carga.", facts: () => [] },
  wboson: { text: "O bóson W⁻, levando a carga −1 do quark para o elétron e o antineutrino.", facts: () => [['mass', `${(M.MW / 1000).toFixed(1)} GeV`], ['range', `${M.RANGE_W.toFixed(4)} fm`]] },
  tower: { text: "Raios gama enviados para cima na torre chegam com frequência menor, por gh/c². O deslocamento está desenhado 10¹⁴ vezes maior.", facts: () => [['h', `${M.PR.h} m`], ['Δf/f', `${(M.PR_SHIFT * 1e15).toFixed(2)} × 10⁻¹⁵`]] },
  earth: { text: "A Terra, em escala com a órbita do GPS.", facts: () => [['radius', "6371 km"]] },
  orbit: { text: "A órbita de um satélite GPS, a 26,560 km do centro da Terra.", facts: () => [['speed', `${(M.GPS_V / 1000).toFixed(2)} km/s`], ['period', `${M.GPS_T.toFixed(2)} h`]] },
  clocks: { text: "Quanto um relógio de GPS adianta em relação a um relógio no solo a cada dia.", facts: () => [["gravidade (RG)", `+${M.GPS_GR.toFixed(1)} μs`], ["velocidade (RR)", `${M.GPS_SR.toFixed(1)} μs`], ['net', `+${M.GPS_NET.toFixed(1)} μs`]] },
  galaxies: { text: "Galáxias, todas se afastando enquanto o espaço se expande. Cada uma vê o mesmo padrão.", facts: s => [["fator de escala", M.csA(s.c).toFixed(2)]] },
  arrowsv: { text: "Velocidades de afastamento em relação a nós, cada uma proporcional à distância.", facts: () => [] },
  hubble: { text: "A lei de Hubble: velocidade de recessão em função da distância, uma reta de inclinação H₀.", facts: () => [['H₀', `${M.H0} km/s/Mpc`], ['1/H₀', `${M.HUBBLE_T.toFixed(1)} Ganos`], ["a 100 Mpc", `${M.EX5_V} km/s`]] },
};
