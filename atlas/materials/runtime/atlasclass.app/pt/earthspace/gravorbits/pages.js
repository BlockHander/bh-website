// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
// by position, not by name: the translated build renames the planets
const [MERCURY, VENUS, EARTH, MARS] = M.PLANETS;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Órbitas e gravidade", sub: "como planetas, luas e satélites se movem, e por quê",
    body: `      <p class="lede">Os planetas não se movem em círculos com velocidade constante. No início dos anos 1600, Johannes Kepler, trabalhando a partir das observações cuidadosas de Marte feitas por Tycho Brahe, encontrou três regras que todo planeta segue. Décadas depois, Isaac Newton mostrou que as três vêm de uma única causa: a gravidade.</p>
      <p>A figura mostra um planeta numa órbita alongada. Ele passa veloz pelo Sol e se arrasta na extremidade distante, e ainda assim a linha do Sol ao planeta varre a mesma área em intervalos de tempo iguais: a cunha vermelha perto do Sol e a azul longe dele foram varridas, cada uma, em um décimo da órbita.</p>
      <p>As mesmas leis que regem o Sistema Solar colocam a Lua em sua órbita e mantêm os satélites no alto, e com elas podemos pesar o Sol.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'near', look: {}, scene: 'areas',
    fig: "Áreas iguais em tempos iguais",
  },
  {
    kicker: '3.1', title: "A primeira lei de Kepler", sub: "toda órbita é uma elipse com o Sol em um dos focos",
    body: `      <p class="lede">Uma <b>elipse</b> é a forma que se desenha com um laço de barbante em volta de dois alfinetes: a soma das distâncias aos dois alfinetes (os <b>focos</b>) permanece a mesma, ${tex.inline(String.raw`r_1 + r_2 = 2a`)}, onde <i>a</i> é o <b>semieixo maior</b>, metade da maior largura.</p>
      <p><b>A primeira lei de Kepler:</b> cada planeta se move numa elipse com o Sol em um dos focos. O outro foco está vazio. O ponto mais próximo é o <b>periélio</b>, a uma distância ${tex.inline(String.raw`a(1-e)`)}; o mais distante é o <b>afélio</b>, a ${tex.inline(String.raw`a(1+e)`)}.</p>
      <p>A <b>excentricidade</b> <i>e</i> mede o quanto a elipse é alongada, de 0 (um círculo) até perto de 1. A órbita da figura tem <i>e</i> = ${M.ELL.e}. As órbitas dos planetas reais são quase círculos:</p>
      <table class="data">
        <tr><th>órbita</th><th>excentricidade</th></tr>
        ${[VENUS, EARTH, MARS, MERCURY].map(p => `<tr><td>${p[0]}</td><td>${p[3]}</td></tr>`).join('')}
        <tr><td>Cometa Halley</td><td>${M.HALLEY.e}</td></tr>
      </table>
      <p><b>Exemplo.</b> A órbita da Terra tem <i>a</i> = 1 AU (${sci(M.AU, 3)} m) e <i>e</i> = ${EARTH[3]}. No periélio, no início de janeiro, ela está a ${F(M.EARTH_PERI, 3)} AU, cerca de ${F(M.PERI_KM)} milhões de km do Sol; no afélio, no início de julho, a ${F(M.EARTH_APH, 3)} AU, cerca de ${F(M.APH_KM)} milhões de km. Essa diferença de cerca de 3% não é o que causa as estações: a Terra está mais perto do Sol no inverno do Hemisfério Norte. As estações vêm da inclinação do eixo da Terra.</p>`,
    cam: { target: [ST.ellipse - 0.5, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'string', look: {}, scene: 'ellipse',
    fig: "Uma elipse e seus focos",
  },
  {
    kicker: '3.2', title: "A segunda lei de Kepler", sub: "áreas iguais em tempos iguais",
    body: `      <p class="lede"><b>A segunda lei de Kepler:</b> a linha do Sol a um planeta varre áreas iguais em intervalos de tempo iguais.</p>
      <p><b>A figura.</b> As duas cunhas são o que a linha varre em um décimo da órbita. Perto do Sol a linha é curta, então o planeta precisa percorrer um longo trecho da órbita para varrer essa área; longe, a linha é longa, então um trecho curto basta. Assim, um planeta se move mais depressa no periélio e mais devagar no afélio (a seta mostra sua velocidade).</p>
      <p>A razão entre sua velocidade mais rápida e a mais lenta é</p>
      <div class="eq">${tex(String.raw`\frac{v_{\text{perihelion}}}{v_{\text{aphelion}}} = \frac{r_{\text{aphelion}}}{r_{\text{perihelion}}} = \frac{1 + e}{1 - e}`)}</div>
      <p>Para a órbita da figura (<i>e</i> = ${M.AREA.e}), isso é ${F(M.SPEED_RATIO(M.AREA.e))}: quatro vezes mais rápido perto do Sol. Para a Terra é apenas ${F(M.EARTH_V_RATIO, 3)}, uma diferença de cerca de ${Math.round(100 * (M.EARTH_V_RATIO - 1))}%. Cometas em elipses longas contornam o Sol em semanas e passam décadas lá longe.</p>
      <p><b>Por quê.</b> A atração do Sol sempre aponta direto para o Sol, então pode acelerar ou frear um planeta, mas não consegue girá-lo em torno do Sol. Como resultado, o momento angular do planeta permanece o mesmo, e isso é áreas iguais em tempos iguais. Um planeta caindo para dentro, rumo ao periélio, acelera, assim como uma bola rolando ladeira abaixo.</p>`,
    cam: { target: [ST.areas + 1, 0, 0], az: 0, el: 4, dist: 36 }, lit: 'planet2', look: {}, scene: 'areas',
    fig: "Áreas iguais em tempos iguais",
  },
  {
    kicker: '3.3', title: "A terceira lei de Kepler", sub: "órbitas maiores levam mais tempo, segundo uma regra",
    body: `      <p class="lede"><b>A terceira lei de Kepler:</b> o quadrado do período orbital de um planeta é proporcional ao cubo de seu semieixo maior. Com <i>T</i> em anos e <i>a</i> em AU, para qualquer coisa que orbite o Sol,</p>
      <div class="eq">${tex(String.raw`T^2 = a^3`)}</div>
      <table class="data">
        <tr><th>planeta</th><th><i>a</i> (AU)</th><th><i>T</i> (anos)</th><th><i>T</i>² ÷ <i>a</i>³</th></tr>
        ${M.PLANETS.map(([n, a, T]) => `<tr><td>${n}</td><td>${a}</td><td>${T}</td><td>${F(T * T / a ** 3, 3)}</td></tr>`).join('')}
      </table>
      <p><b>A figura</b> representa esses valores em papel log-log, onde a lei vira uma reta de coeficiente angular 3/2 (já que log <i>T</i> = 1.5 log <i>a</i>). Todos os planetas estão sobre ela.</p>
      <p><b>Exemplo.</b> A órbita de Marte tem ${MARS[1]} AU de largura (seu semieixo maior), então seu ano dura ${tex.inline(String.raw`${MARS[1]}^{3/2} \approx ${F(M.third(MARS[1]), 2)}`)} anos terrestres, muito próximo do valor medido, ${MARS[2]}. Um asteroide orbitando a ${M.EX3.a} AU leva ${tex.inline(String.raw`${M.EX3.a}^{3/2} = ${M.third(M.EX3.a)}`)} anos.</p>
      <p>A regra vale para tudo o que orbita o mesmo corpo central: as luas de Júpiter seguem sua própria <i>T</i>² ∝ <i>a</i>³, com uma constante diferente, porque a constante depende da massa do corpo central (página 3.4).</p>`,
    cam: { target: [ST.third, 0.3, 0], az: 0, el: 4, dist: 29 }, lit: 'law', look: {}, scene: 'third',
    fig: "A terceira lei de Kepler",
  },
  {
    kicker: '3.4', title: "A lei da gravitação de Newton", sub: "uma força por trás das três leis",
    body: `      <p class="lede">Newton propôs que toda massa atrai toda outra massa com uma força proporcional às duas massas e inversamente proporcional ao quadrado da distância entre seus centros:</p>
      <div class="eq">${tex(String.raw`F = \frac{G M m}{r^2}, \qquad G = ${sciT(M.G, 3)}\ \text{N}\,\text{m}^2/\text{kg}^2`)}</div>
      <p><b>A figura.</b> As duas massas se puxam com forças iguais e opostas (terceira lei de Newton). À medida que se afastam, a força cai depressa: com o dobro da distância ela é um quarto, com o triplo é um nono, a curva abaixo.</p>
      <p><b>Exemplo.</b> O Sol (${sci(M.M_SUN, 3)} kg) e a Terra (${sci(M.M_EARTH, 3)} kg), a ${sci(M.AU, 3)} m de distância, se atraem com cerca de ${sci(M.F_SUN_EARTH)} N. Um estudante de ${M.W_EX.kg} kg na superfície da Terra, a ${k(M.R_E)} km do centro, é atraído com ${k(M.WEIGHT)} N: o seu peso.</p>
      <p><b>De Newton a Kepler.</b> Numa órbita circular, a gravidade fornece a força centrípeta, ${tex.inline(String.raw`GMm/r^2 = m v^2/r`)}, e a velocidade é a circunferência dividida pelo período, ${tex.inline(String.raw`v = 2\pi r/T`)}. Juntas, elas dão</p>
      <div class="eq">${tex(String.raw`T^2 = \frac{4\pi^2}{GM}\, r^3`)}</div>
      <p>que é a terceira lei de Kepler, com a constante determinada pela massa central <i>M</i>. Virando do avesso, toda órbita pesa o que ela contorna. A órbita da Terra (<i>r</i> = 1 AU, <i>T</i> = 1 ano = ${sci(M.YEAR, 3)} s) dá a massa do Sol:</p>
      <div class="eq">${tex(String.raw`M = \frac{4\pi^2 r^3}{G T^2} \approx ${sciT(M.M_SUN_CALC)}\ \text{kg}`)}</div>`,
    cam: { target: [ST.newton, -0.6, 0], az: 0, el: 4, dist: 26 }, lit: 'forces', look: {}, scene: 'newton',
    fig: "A gravidade entre duas massas",
  },
  {
    kicker: '3.5', title: "Satélites e luas", sub: "caindo ao redor da Terra",
    body: `      <p class="lede">Um satélite está sempre caindo em direção à Terra, mas se move para o lado tão depressa que a superfície da Terra se curva sob ele tão rápido quanto ele cai. Para uma órbita circular de raio <i>r</i> (medido do centro da Terra), a gravidade dá a velocidade e o período:</p>
      <div class="eq">${tex(String.raw`v = \sqrt{\frac{GM}{r}}, \qquad T = \frac{2\pi r}{v}`)}</div>
      <p>Para a Terra, <i>GM</i> = ${sci(M.GM_E, 3)} m³/s².</p>
      <p><b>Órbita baixa.</b> A Estação Espacial Internacional voa a cerca de ${M.ISS.alt} km de altura, então <i>r</i> = ${k(M.R_E)} + ${M.ISS.alt} = ${k(M.ISS_R)} km. Ela se move a ${F(M.ISS_V / 1000, 2)} km/s e dá a volta em ${F(M.ISS_T / 60)} minutos, cerca de ${F(M.SIDEREAL_DAY / M.ISS_T)} vezes por dia.</p>
      <p><b>Órbita geoestacionária.</b> Um satélite que dá uma volta por dia sideral (${k(M.SIDEREAL_DAY)} s), acima do equador e no sentido em que a Terra gira, fica sobre um mesmo ponto. A terceira lei de Kepler fixa seu raio:</p>
      <div class="eq">${tex(String.raw`r = \left(\frac{GM\,T^2}{4\pi^2}\right)^{1/3} \approx ${k(M.GEO_R)}\ \text{km}`)}</div>
      <p>cerca de ${k(M.GEO_ALT)} km acima da superfície. Satélites de meteorologia e de TV ficam ali, movendo-se a apenas ${F(M.GEO_V / 1000, 2)} km/s. <b>A figura</b> está em escala: a estação rasa logo acima da Terra enquanto o satélite geoestacionário gira com o ponto azul no equador.</p>
      <p>A Lua segue a mesma lei, a ${k(M.MOON.a)} km de distância, uma vez a cada ${M.MOON.T} dias. Órbitas mais altas são sempre mais lentas e levam mais tempo.</p>`,
    cam: { target: [ST.sats, 0, 0], az: 0, el: 8, dist: 46 }, lit: 'geo', look: {}, scene: 'sats',
    fig: "Duas órbitas ao redor da Terra, em escala",
  },
];

export const PLATES = {
  // 3.1
  orbit: { text: "Uma elipse, desenhada muito mais alongada que a de um planeta para que sua forma apareça.", facts: () => [['eccentricity', `${M.ELL.e}`]] },
  sun: { text: "O Sol fica em um dos focos da elipse. O outro foco é apenas um ponto no espaço.", facts: () => [] },
  planet: { text: "O planeta. Suas distâncias aos dois focos sempre somam o mesmo comprimento, 2a.", facts: s => { const p = M.kepler(M.frac(s.c / M.ELL.run), M.ELL.e), r1 = Math.hypot(p.x, p.y), r2 = Math.hypot(p.x + 2 * M.ELL.e, p.y); return [['r₁', `${F(r1, 2)} a`], ['r₂', `${F(r2, 2)} a`], ["r₁ + r₂", `${F(r1 + r2, 2)} a`]]; } },
  string: { text: "Um laço de barbante em volta de dois alfinetes desenha exatamente esta forma: o comprimento do barbante nunca muda.", facts: () => [] },
  // 3.2
  orbit2: { text: "Uma órbita com excentricidade 0.6, mais ou menos o formato da órbita de alguns cometas.", facts: () => [] },
  near: { text: "A área varrida em um décimo da órbita perto do periélio: raio curto, arco longo.", facts: () => [['time', "1/10 do período"]] },
  far: { text: "A área varrida em um décimo da órbita perto do afélio: raio longo, arco curto. A mesma área.", facts: () => [['time', "1/10 do período"]] },
  planet2: { text: "O planeta acelera ao cair em direção ao Sol e desacelera ao se afastar.", facts: s => { const r = M.rAt(M.frac(s.c / M.AREA.run), M.AREA.e); return [['distance', `${F(r, 2)} a`], ['speed', `${F(M.speed(r), 2)} × a média`]]; } },
  // 3.3
  law: { text: "T² = a³ (anos, AU). Em papel log-log é uma reta de coeficiente angular 3/2.", facts: () => [] },
  planets: { text: "Os oito planetas, cada um exatamente sobre a reta.", facts: () => M.PLANETS.map(([n, a, T]) => [n, `${a} AU, ${T} anos`]) },
  probe3: { text: "Qualquer corpo que orbite o Sol, de um asteroide próximo da Terra a um cometa distante.", facts: s => { const a = M.probeA(s.c); return [['a', `${F(a, 2)} AU`], ['T', `${F(M.third(a), 2)} yr`]]; } },
  // 3.4
  masses: { text: "Duas massas quaisquer. Cada uma sente uma atração do mesmo tamanho, em direção à outra.", facts: s => [['separation', `${F(M.rNow(s.c), 2)} × o início`]] },
  forces: { text: "As forças gravitacionais: iguais em intensidade, opostas em sentido, diminuindo como 1/r².", facts: s => [['force', `${F(1 / M.rNow(s.c) ** 2, 2)} × o início`]] },
  curve: { text: "F em função de r: uma curva do inverso do quadrado.", facts: () => [["a 2r", '1/4'], ["a 3r", '1/9']] },
  // 3.5
  earth: { text: "A Terra, desenhada em escala com as duas órbitas.", facts: () => [['radius', `${k(M.R_E)} km`], ['GM', `${sci(M.GM_E, 3)} m³/s²`]] },
  iss: { text: "A Estação Espacial Internacional, em órbita terrestre baixa.", facts: () => [['altitude', `cerca de ${M.ISS.alt} km`], ['speed', `${F(M.ISS_V / 1000, 2)} km/s`], ['period', `${F(M.ISS_T / 60)} min`]] },
  geo: { text: "Um satélite geoestacionário: uma órbita por dia sideral, então ele fica parado sobre um ponto do equador. (A figura mostra a estação dando " + M.ISS_LAPS + " voltas por dia; o valor real é cerca de " + F(M.SIDEREAL_DAY / M.ISS_T) + '.)', facts: () => [['radius', `${k(M.GEO_R)} km`], ['altitude', `${k(M.GEO_ALT)} km`], ['speed', `${F(M.GEO_V / 1000, 2)} km/s`]] },
};
