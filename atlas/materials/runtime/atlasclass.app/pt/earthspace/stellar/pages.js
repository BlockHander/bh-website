// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
// 4.26 × 10⁹ as HTML, and as TeX
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const sciT = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const pct = (x, n = 2) => `${(100 * x).toFixed(n)}%`;
const S = M.SUN;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "O Sol e as estrelas", sub: "como as estrelas brilham, quanto duram e o que produzem",
    body: `      <p class="lede">Quase toda a energia que move o tempo, os oceanos e a vida na Terra vem de uma estrela. O Sol brilha porque, no fundo do seu núcleo, núcleos de hidrogênio se fundem em hélio e uma pequena parte da massa deles vira energia.</p>
      <p>A figura abre o Sol. Seu <b>núcleo</b> (vermelho) é onde ocorre a fusão, a cerca de ${S.core} milhões de kelvin. A energia produzida ali segue um caminho longo e lento para fora: pela <b>zona radiativa</b>, onde a luz é absorvida e reemitida várias vezes (o caminho errante do fóton azul), e depois pela <b>zona convectiva</b>, onde o gás quente sobe, esfria na superfície e afunda de novo.</p>
      <p>Este capítulo acompanha essa energia do núcleo até a Terra e depois se amplia: por quanto tempo o Sol pode continuar brilhando, como as outras estrelas se comparam a ele e como as estrelas constroem os elementos químicos de que são feitos os planetas e as pessoas.</p>`,
    cam: { target: [ST.core + 4.6, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'core', look: {}, scene: 'core',
    fig: "Dentro do Sol",
  },
  {
    kicker: '1.1', title: "A fusão no núcleo do Sol", sub: "quatro núcleos de hidrogênio entram, um núcleo de hélio e energia saem",
    body: `      <p class="lede">No núcleo, a temperatura e a pressão são tão altas que os núcleos de hidrogênio (prótons) colidem com força suficiente para se fundir. Por uma sequência de etapas chamada <b>cadeia próton–próton</b>, quatro deles se tornam um núcleo de hélio-4, liberando energia, dois pósitrons e dois neutrinos.</p>
      <p>O núcleo de hélio tem um pouco menos de massa do que os quatro prótons que o formaram. Usando massas atômicas,</p>
      <div class="eq">${tex(String.raw`4(${M.MASS.H}) - ${M.MASS.He} = ${M.DM.toFixed(6)}\ \text{u}`)}</div>
      <p>o que é ${pct(M.DM_FRAC)} da massa inicial. A equação ${tex.inline(String.raw`E = mc^2`)} de Einstein diz que essa massa que falta virou energia: ${M.DM.toFixed(6)} u × ${M.U_MEV} MeV/u = ${F(M.E_MEV)} MeV para cada núcleo de hélio produzido.</p>
      <p><b>Quanta massa o Sol perde?</b> O Sol emite <i>L</i> = ${sci(S.L)} watts (joules por segundo). Dividindo por ${tex.inline(String.raw`c^2`)}, com <i>c</i> = ${sci(M.C, 3)} m/s,</p>
      <div class="eq">${tex(String.raw`\frac{\Delta m}{\Delta t} = \frac{L}{c^2} \approx ${sciT(M.LOSS)}\ \text{kg/s}`)}</div>
      <p>Então o Sol transforma cerca de ${k(M.LOSS / 1e9)} bilhões de quilogramas de massa em energia a cada segundo. Como só ${pct(M.DM_FRAC)} da massa do hidrogênio se perde, ele precisa fundir cerca de ${sci(M.FUSED, 1)} kg de hidrogênio por segundo. Mesmo assim, o Sol é tão massivo (${sci(S.M)} kg) que isso mal o afeta.</p>
      <p><b>Saindo.</b> A energia deixa o núcleo como luz de alta energia. Na zona radiativa, o gás é tão denso que a luz percorre uma distância minúscula antes de ser absorvida e reemitida numa direção aleatória, então a energia leva muitos milhares de anos para atravessá-la. Nos ${pct(1 - S.radR, 0)} externos do raio, a convecção leva a energia até a <b>fotosfera</b>, a superfície visível, a cerca de ${k(S.surface)} K.</p>`,
    cam: { target: [ST.core + 8.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'fuse', look: {}, scene: 'core',
    fig: "Hidrogênio se fundindo em hélio",
  },
  {
    kicker: '1.2', title: "A luz do Sol chegando à Terra", sub: "a mesma energia espalhada por esferas cada vez maiores",
    body: `      <p class="lede">O Sol envia sua energia igualmente em todas as direções. A uma distância <i>d</i>, essa energia se espalha por uma esfera de área ${tex.inline(String.raw`4\pi d^2`)}, então a energia que chega a cada metro quadrado diminui como ${tex.inline(String.raw`1/d^2`)}: a <b>lei do inverso do quadrado</b>.</p>
      <p><b>A figura.</b> A luz que passa por um quadrado à distância <i>d</i> cobre 4 quadrados a 2<i>d</i> e 9 quadrados a 3<i>d</i>. Com o dobro da distância, um quarto da energia por metro quadrado; com o triplo, um nono.</p>
      <p>À distância da Terra, 1 unidade astronômica (AU) ou ${sci(M.AU, 3)} m, a energia por metro quadrado voltado para o Sol, com <i>L</i> = ${sci(S.L)} W, é</p>
      <div class="eq">${tex(String.raw`S = \frac{L}{4\pi d^2} \approx ${k(M.SOLAR)}\ \text{W/m}^2`)}</div>
      <p>Essa é a <b>constante solar</b>, medida acima da atmosfera. A mesma lei dá a dos outros planetas:</p>
      <table class="data">
        <tr><th>planeta</th><th>distância (AU)</th><th>luz solar (W/m²)</th></tr>
        ${M.PLANETS.map(([n, d]) => `<tr><td>${n}</td><td>${d}</td><td>${k(M.flux(d))}</td></tr>`).join('')}
      </table>
      <p>A luz atravessa 1 AU em ${k(M.LIGHT_S)} segundos, cerca de ${F(M.LIGHT_S / 60)} minutos: vemos o Sol como ele era ${F(M.LIGHT_S / 60)} minutos atrás.</p>
      <p><b>Ela é constante?</b> Quase. A emissão do Sol sobe e desce apenas cerca de ${M.CYCLE.swing}% ao longo do <b>ciclo de manchas solares</b> de aproximadamente ${M.CYCLE.years} anos, quando sua superfície fica mais e menos ativa. As erupções solares e as partículas do <b>vento solar</b> ainda podem perturbar satélites, rádio e redes elétricas e produzir as auroras.</p>`,
    cam: { target: [ST.flux - 2, 0, 0], az: 30, el: 16, dist: 34 }, lit: 'light', look: {}, scene: 'flux',
    fig: "A lei do inverso do quadrado",
  },
  {
    kicker: '1.3', title: "O tempo de vida do Sol", sub: "cerca de 10 bilhões de anos de hidrogênio, depois uma gigante, depois uma anã",
    body: `      <p class="lede">A vida de uma estrela é uma disputa entre a gravidade, que a puxa para dentro, e a pressão do gás quente, que empurra para fora. A fusão mantém o núcleo quente o bastante para segurar a gravidade, enquanto o núcleo tiver hidrogênio para fundir.</p>
      <p><b>A figura</b> percorre a vida do Sol numa linha do tempo:</p>
      <table class="data">
        <tr><th>fase</th><th>bilhões de anos</th></tr>
        ${M.STAGES.map(s => `<tr><td>${s.name}</td><td>${s.t0}–${s.t1}</td></tr>`).join('')}
      </table>
      <p>O Sol se formou há cerca de ${S.age} bilhões de anos a partir de uma nuvem colapsando de gás e poeira, então está um pouco antes da metade de sua vida de cerca de ${S.life} bilhões de anos na <b>sequência principal</b>. À medida que o hélio se acumula no núcleo, o núcleo lentamente se contrai e esquenta, e o Sol fica mais brilhante: o jovem Sol emitia apenas cerca de ${Math.round(M.YOUNG * 100)}% da energia que emite hoje.</p>
      <p>Em cerca de ${S.life - S.age > 5 ? 'five' : F(S.life - S.age)} bilhões de anos, o hidrogênio do núcleo vai acabar. O núcleo vai se contrair e as camadas externas vão inchar numa <b>gigante vermelha</b> com cerca de ${M.GIANT_R} vezes o raio atual, perto da órbita da Terra. O núcleo então fundirá hélio em carbono e oxigênio por algum tempo. Por fim, as camadas externas se afastam como uma concha brilhante (uma nebulosa planetária), deixando uma <b>anã branca</b>: um núcleo de cerca de ${M.DWARF.mass} massas solares, ${M.DWARF.size}, que esfria lentamente.</p>
      <p><b>A evidência.</b> Não podemos observar uma estrela viver por bilhões de anos. Em vez disso, os astrônomos observam milhares de estrelas flagradas em fases diferentes e as comparam com modelos construídos a partir da física do gás, da gravidade e da fusão, conferidos com a massa, o tamanho e o brilho do próprio Sol e com os neutrinos do seu núcleo.</p>`,
    cam: { target: [ST.life, -0.4, 0], az: 0, el: 8, dist: 36 }, lit: 'star', look: {}, scene: 'life',
    fig: "A vida do Sol, esquema",
  },
  {
    kicker: '1.4', title: "Estrelas de todas as massas", sub: "o diagrama de Hertzsprung–Russell",
    body: `      <p class="lede">Se você representar as estrelas por temperatura da superfície e luminosidade (potência total, em Sóis), elas não se espalham ao acaso. A maioria cai numa faixa, a <b>sequência principal</b>: estrelas fundindo hidrogênio em seus núcleos. Esse gráfico é o <b>diagrama de Hertzsprung–Russell (H-R)</b>.</p>
      <p>A temperatura corre de trás para a frente, com o quente à esquerda, e a luminosidade está numa escala em que cada linha vale dez vezes a de baixo. Acima da sequência principal estão as gigantes e as <b>supergigantes</b>, enormes e brilhantes, mas frias (Betelgeuse); abaixo estão as <b>anãs brancas</b>, quentes, mas minúsculas e fracas (Sirius B).</p>
      <p><b>A massa decide.</b> Ao longo da sequência principal, as estrelas mais massivas são mais quentes e muito mais luminosas. Uma regra prática é ${tex.inline(String.raw`L \approx M^{${M.MS.exp}}`)} (em Sóis). O tempo de vida de uma estrela é seu combustível (∝ <i>M</i>) dividido pela rapidez com que o queima (∝ <i>L</i>):</p>
      <div class="eq">${tex(String.raw`t \approx ${M.MS.lifeSun}\ \text{Gyr} \times \frac{M}{L} = ${M.MS.lifeSun}\ \text{Gyr} \times M^{-2.5}`)}</div>
      <p>(Gyr: um bilhão de anos.)</p>
      <table class="data">
        <tr><th>massa (Sóis)</th><th>luminosidade (Sóis)</th><th>tempo de vida</th></tr>
        ${M.LIFE_EX.map(r => `<tr><td>${r.m}</td><td>${r.L < 10 ? F(r.L, 2) : k(r.L)}</td><td>${r.t >= 1 ? `${F(r.t)} bilhões de anos` : `${k(r.t * 1000)} milhões de anos`}</td></tr>`).join('')}
      </table>
      <p>Uma estrela com 10 vezes a massa do Sol queima cerca de ${k(M.lum(10))} vezes mais brilhante e dura apenas cerca de ${k(M.msLife(10) * 1000)} milhões de anos. As menores anãs vermelhas vão brilhar por muito mais tempo do que o universo existe até agora.</p>
      <p><b>O modo como terminam</b> também depende da massa. Estrelas como o Sol viram anãs brancas. Estrelas acima de cerca de ${M.SN_MIN} massas solares terminam numa <b>supernova</b>, deixando uma estrela de nêutrons ou um buraco negro.</p>`,
    cam: { target: [ST.hr, 0.2, 0], az: 0, el: 4, dist: 34 }, lit: 'probe', look: {}, scene: 'hr',
    fig: "O diagrama H-R",
  },
  {
    kicker: '1.5', title: "De onde vêm os elementos", sub: "feitos no Big Bang, nas estrelas e em suas explosões",
    body: `      <p class="lede">O Big Bang produziu quase só hidrogênio e hélio, com um traço de lítio. Quase todos os outros elementos, o carbono em você, o oxigênio que você respira, o ferro no seu sangue, foram feitos depois dentro das estrelas: a <b>nucleossíntese estelar</b>.</p>
      <p><b>Do hélio ao carbono.</b> Quando o núcleo de uma estrela fica sem hidrogênio, ele se contrai e esquenta até que o hélio possa se fundir. Três núcleos de hélio-4 (partículas alfa) se juntam em carbono-12, o <b>processo triplo-alfa</b> da figura:</p>
      <div class="eq">${tex(String.raw`3(${M.MASS.He}) - ${M.C12} = ${M.DM3.toFixed(6)}\ \text{u}`)}</div>
      <p>Essa massa vira ${M.E3_MEV.toFixed(2)} MeV de energia. Somar outro núcleo de hélio ao carbono produz oxigênio.</p>
      <p><b>Camadas.</b> Uma estrela com mais de cerca de ${M.SN_MIN} vezes a massa do Sol vai além. Cada vez que um combustível acaba, o núcleo se contrai, esquenta e começa a fundir as cinzas da etapa anterior, enquanto os combustíveis anteriores continuam queimando em camadas ao redor dele, como as camadas de uma cebola: hidrogênio, hélio, carbono, oxigênio e neônio, silício e, no centro, ferro.</p>
      <p><b>Por que o ferro é o fim.</b> Os núcleos de ferro e níquel são os mais fortemente ligados de todos (cerca de ${M.BIND.Fe56} MeV por núcleon para o ferro-56). Fundir núcleos mais leves em direção a eles libera energia; fundir ferro em algo mais pesado consome energia. Sem energia para sustentá-lo, um núcleo de ferro de cerca de ${M.CHANDRA} massas solares colapsa em menos de um segundo e a estrela explode como uma <b>supernova</b>.</p>
      <p><b>Mais pesados que o ferro.</b> Os elementos além do ferro se formam quando os núcleos capturam nêutrons: lentamente nas estrelas gigantes (o processo s) e rapidamente nas supernovas e nas colisões de estrelas de nêutrons (o processo r), a fonte de grande parte do ouro, da platina e do urânio da Terra. As explosões e os ventos estelares espalham tudo isso pelo espaço, onde é reunido em novas estrelas e planetas.</p>
      <p><b>A evidência</b> está na luz das estrelas: cada elemento absorve e emite seu próprio conjunto de comprimentos de onda, então o <b>espectro</b> de uma estrela mostra de que ela é feita. As estrelas velhas têm menos elementos pesados do que as jovens, como o Sol, que se formou de gás já enriquecido por gerações anteriores.</p>`,
    cam: { target: [ST.nucleo + 4.8, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'alpha', look: {}, scene: 'nucleo',
    fig: "Camadas de uma estrela massiva",
  },
];

export const PLATES = {
  // 1.1
  core: { text: "O núcleo do Sol, até cerca de um quarto de seu raio. Só aqui ele é quente e denso o bastante para o hidrogênio se fundir.", facts: () => [['temperature', `${S.core} milhões de K`], ["massa em energia", `${sci(M.LOSS)} kg/s`]] },
  radiate: { text: "A zona radiativa. A energia se move para fora como luz, absorvida e reemitida em direções aleatórias, então leva muitos milhares de anos para atravessar.", facts: () => [['extent', `${S.coreR}–${S.radR} do raio`]] },
  convect: { text: "A zona convectiva. O gás aquecido por baixo sobe, cede seu calor na superfície e afunda de novo, em células que aparecem na superfície como grânulos.", facts: () => [['surface', `${k(S.surface)} K`]] },
  photon: { text: "O caminho de um fóton, desenhado muito mais curto que o real: uma caminhada aleatória para fora do núcleo, depois uma carona para cima pela convecção, depois 8 minutos até a Terra.", facts: () => [["Do Sol à Terra", `${F(M.LIGHT_S / 60)} minutes`]] },
  fuse: { text: "A reação líquida da cadeia próton–próton: quatro prótons se tornam um núcleo de hélio-4 (dois prótons, dois nêutrons), e a massa perdida é liberada como energia.", facts: () => [["massa perdida", pct(M.DM_FRAC)], ["energia por He", `${F(M.E_MEV)} MeV`]] },
  // 1.2
  sunball: { text: "O Sol irradia igualmente em todas as direções, então sua potência total se espalha por uma esfera ao redor dele.", facts: () => [['luminosity', `${sci(S.L)} W`]] },
  squares: { text: "A mesma luz atravessa 1 quadrado a d, 4 a 2d e 9 a 3d: a energia por quadrado cai como 1/d².", facts: () => [["a 2d", '1/4'], ["a 3d", '1/9']] },
  light: { text: "A luz mantém sua energia ao viajar; ela apenas se espalha por uma área maior.", facts: () => [["na Terra", `${k(M.SOLAR)} W/m²`]] },
  // 1.3
  timeline: { text: "A vida do Sol em bilhões de anos, de uma nuvem em colapso a uma anã branca que esfria.", facts: () => [["idade hoje", `${S.age} bilhões de anos`]] },
  proto: { text: "Uma protoestrela: uma nuvem de gás e poeira colapsando sob a gravidade, esquentando ao encolher, até que o núcleo chegue a milhões de kelvin e a fusão comece.", facts: () => [] },
  main: { text: "A sequência principal: hidrogênio se fundindo de modo estável no núcleo. É a maior parte da vida de uma estrela.", facts: () => [['length', `cerca de ${S.life} bilhões de anos`]] },
  giant: { text: "Uma gigante vermelha: sem o hidrogênio do núcleo, o núcleo se contrai e as camadas externas incham e esfriam.", facts: () => [['radius', `cerca de ${M.GIANT_R} × o de hoje`]] },
  dwarf: { text: "Uma anã branca: o núcleo que sobrou, que não se funde mais, brilhando só pelo calor acumulado.", facts: () => [['mass', `cerca de ${M.DWARF.mass} Sóis`]] },
  today: { text: "Onde o Sol está agora.", facts: () => [['age', `${S.age} bilhões de anos`]] },
  star: { text: "O tamanho do Sol ao longo da vida, esquemático: a gigante vermelha está desenhada muito menor do que será.", facts: () => [] },
  // 1.4
  mainseq: { text: "As estrelas que fundem hidrogênio em seus núcleos ficam ao longo desta faixa, das anãs vermelhas frias e fracas (embaixo, à direita) às estrelas azuis quentes e brilhantes (no alto, à esquerda).", facts: () => [["regra prática", "L ≈ M^3.5"]] },
  stars: { text: "Seis estrelas reais, com valores de catálogo arredondados.", facts: () => M.STARS.map(s => [s.name, `${k(s.T)} K, ${s.L < 1 ? s.L : k(s.L)} L☉`]) },
  probe: { text: "Uma estrela da sequência principal com a massa indicada: as mais pesadas são mais quentes, muito mais brilhantes e vivem muito menos.", facts: s => { const m = M.hrM(s.c); return [['mass', `${F(m, 2)} Sóis`], ['luminosity', `${m < 2 ? F(M.lum(m), 2) : k(M.lum(m))} Sóis`], ['lifetime', `${F(M.msLife(m), M.msLife(m) < 1 ? 3 : 1)} bilhões de anos`]]; } },
  // 1.5
  ...Object.fromEntries(M.SHELLS.map(s => [s.key, { text: `A camada de ${s.name}, ${s.key === 'sFe' ? "o núcleo" : 'fusing'}: ${s.fuses}.`, facts: () => [['element', s.el]] }])),
  alpha: { text: "Três núcleos de hélio-4 formam um núcleo de carbono-12; a massa perdida é liberada como energia.", facts: () => [["massa perdida", `${M.DM3.toFixed(6)} u`], ['energy', `${M.E3_MEV.toFixed(2)} MeV`]] },
};
