// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const pct = x => `${Math.round(100 * x)}%`;

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "O Big Bang", sub: "a evidência de que o universo começou quente, denso e em expansão",
    body: `      <p class="lede">Há cerca de ${M.AGE} bilhões de anos, o universo era extremamente quente e denso, e desde então ele se expande e esfria. Essa é a <b>teoria do Big Bang</b>, que se apoia em três linhas principais de evidência.</p>
      <p>Primeiro, a luz de galáxias distantes é esticada em direção ao vermelho, e quanto mais longe a galáxia, mais ela é esticada: as galáxias estão se afastando e o espaço está se expandindo. Segundo, o céu inteiro brilha fracamente em micro-ondas, os restos resfriados do calor do universo primitivo. Terceiro, as estrelas e os gases mais antigos são quase só hidrogênio e hélio, exatamente na proporção que o universo primitivo quente deveria ter produzido.</p>
      <p>A figura mostra a primeira: uma folha de galáxias se afastando. Escolha qualquer uma delas como origem (vermelha), e todas as outras se afastam dela, mais depressa quanto mais longe estão.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'home', look: {}, scene: 'expand',
    fig: "Um universo em expansão",
  },
  {
    kicker: '2.1', title: "A luz de galáxias distantes", sub: "espectros e o quanto suas linhas se deslocam",
    body: `      <p class="lede">Se você espalhar a luz de uma estrela num espectro, ele é cruzado por linhas escuras onde os átomos absorvem comprimentos de onda específicos. Cada elemento tem seu próprio padrão, como um código de barras, então as linhas mostram do que uma estrela ou galáxia é feita.</p>
      <p><b>A figura.</b> A faixa de cima é o hidrogênio em laboratório, com suas linhas nos comprimentos de onda de repouso: Hα em ${M.LINES[0][1]} nm, Hβ em ${M.LINES[1][1]} nm e assim por diante. A faixa de baixo é uma galáxia. Seu padrão é o mesmo, então é o mesmo hidrogênio, mas todas as linhas estão em comprimentos de onda maiores. A luz foi esticada em direção à extremidade vermelha: um <b>desvio para o vermelho</b>.</p>
      <p>O deslocamento é medido por</p>
      <div class="eq">${tex(String.raw`z = \frac{\lambda_{\text{seen}} - \lambda_{\text{rest}}}{\lambda_{\text{rest}}}`)}</div>
      <p>e todas as linhas de uma galáxia têm o mesmo <i>z</i>. Para galáxias que não estão muito longe, a velocidade com que a galáxia se afasta de nós é cerca de ${tex.inline(String.raw`v \approx cz`)}.</p>
      <p><b>Exemplo</b> (uma galáxia hipotética). O Hα, que está em ${M.EX.rest} nm no laboratório, é visto em ${M.EX.seen} nm:</p>
      <div class="eq">${tex(String.raw`z = \frac{${M.EX.seen} - ${M.EX.rest}}{${M.EX.rest}} = ${M.EX_Z.toFixed(4)}`)}</div>
      <div class="eq">${tex(String.raw`v \approx ${M.EX_Z.toFixed(4)} \times ${k(M.C_KMS)}\ \text{km/s} \approx ${k(M.EX_V)}\ \text{km/s}`)}</div>
      <p>Algumas galáxias próximas, como Andrômeda, têm desvio para o azul: estão se aproximando de nós. Mas quase todas as galáxias além do nosso grupo local têm desvio para o vermelho.</p>`,
    cam: { target: [ST.spectra - 1.6, 0, 0], az: 0, el: 4, dist: 34 }, lit: 'shift', look: {}, scene: 'spectra',
    fig: "Um espectro deslocado para o vermelho",
  },
  {
    kicker: '2.2', title: "A lei de Hubble", sub: "quanto mais longe a galáxia, mais depressa ela se afasta",
    body: `      <p class="lede">Em 1929, Edwin Hubble, apoiando-se nos desvios para o vermelho medidos por Vesto Slipher e nas distâncias obtidas pelo método de Henrietta Leavitt para estrelas variáveis, representou num gráfico as velocidades das galáxias em função de suas distâncias. Os pontos caíram sobre uma reta passando pela origem.</p>
      <div class="eq">${tex(String.raw`v = H_0\, d`)}</div>
      <p>O coeficiente angular <i>H</i><sub>0</sub> é a <b>constante de Hubble</b>. As distâncias até as galáxias são medidas em megaparsecs (1 Mpc ≈ ${(M.MPC_LY / 1e6).toFixed(2)} milhões de anos-luz), e as medições atuais dão <i>H</i><sub>0</sub> entre cerca de ${M.H0_LO} e ${M.H0_HI} km/s por Mpc; este capítulo usa ${M.H0}. (O próprio valor de Hubble era próximo de ${M.H_1929}: suas distâncias eram pequenas demais.)</p>
      <p><b>Exemplo.</b> A galáxia da página 2.1, afastando-se a cerca de ${k(M.EX_V)} km/s, está a cerca de ${k(M.EX_V)} ÷ ${M.H0} ≈ ${k(M.EX_D)} Mpc, aproximadamente ${k(M.EX_D * M.MPC_LY / 1e6)} milhões de anos-luz.</p>
      <p><b>Rodando o filme ao contrário.</b> Se todas as galáxias se movem com a sua velocidade desde sempre, o tempo desde que estavam juntas é a distância dividida pela velocidade, <i>d</i>/<i>v</i> = 1/<i>H</i><sub>0</sub>, igual para todas:</p>
      <div class="eq">${tex(String.raw`\frac{1}{H_0} = \frac{${(M.MPC_KM / 1e19).toFixed(3)} \times 10^{19}\ \text{km}}{${M.H0}\ \text{km/s}} \approx ${F(M.AGE_H)}\ \text{Gyr}`)}</div>
      <p>A expansão não foi constante (a gravidade a desacelerou, e a energia escura a acelerou nos últimos bilhões de anos), mas o cálculo cuidadoso dá um valor próximo: cerca de ${M.AGE} bilhões de anos.</p>`,
    cam: { target: [ST.hubble, 0, 0], az: 0, el: 4, dist: 33 }, lit: 'fit', look: {}, scene: 'hubble',
    fig: "A lei de Hubble",
  },
  {
    kicker: '2.3', title: "Um universo em expansão", sub: "sem centro, sem borda: o próprio espaço se estica",
    body: `      <p class="lede">A lei de Hubble não significa que estamos no centro. É exatamente o que você veria de <i>qualquer</i> galáxia se o próprio espaço estiver se expandindo de modo uniforme.</p>
      <p><b>A figura.</b> Uma grade de galáxias numa folha que se estica até que toda distância dobre. Uma galáxia que estava a um passo da origem acaba a dois passos: moveu-se um passo. Uma galáxia a dois passos acaba a quatro: moveu-se dois passos no mesmo tempo, então foi duas vezes mais rápido. A velocidade é proporcional à distância, que é a lei de Hubble. Faça qualquer outra galáxia de origem e as setas parecem as mesmas.</p>
      <p>Pense em uvas-passas numa massa de pão que cresce, ou em pontos num balão que se enche: nenhuma passa é o centro, e cada uma vê todas as outras se afastarem.</p>
      <p>O desvio para o vermelho vem desse esticamento. A luz que viaja pelo espaço em expansão é esticada junto com ele, então quanto mais tempo ela viaja, mais seu comprimento de onda cresce. As próprias galáxias, e as estrelas e planetas nelas, são mantidas unidas pela gravidade e não se expandem.</p>
      <p><b>O Big Bang</b> não foi uma explosão num ponto do espaço. Foi o estado quente e denso de todo o espaço, em toda parte ao mesmo tempo, há cerca de ${M.AGE} bilhões de anos.</p>`,
    cam: { target: [ST.expand, 0, 0], az: 0, el: 52, dist: 30 }, lit: 'gals', look: {}, scene: 'expand',
    fig: "Cada galáxia se afastando de todas as outras",
  },
  {
    kicker: '2.4', title: "A radiação cósmica de fundo em micro-ondas", sub: "o brilho residual do universo primitivo quente",
    body: `      <p class="lede">Em 1965, Arno Penzias e Robert Wilson encontraram um fraco chiado de micro-ondas vindo igualmente de todas as direções do céu. Era o calor residual do Big Bang, previsto anos antes: a <b>radiação cósmica de fundo em micro-ondas</b> (CMB).</p>
      <p><b>De onde ela vem.</b> Durante seus primeiros ${k(M.REC_YR)} anos, mais ou menos, o universo foi uma névoa luminosa de partículas carregadas que espalhavam a luz. Quando esfriou até cerca de ${k(M.T_REC)} K, elétrons e núcleos se juntaram em átomos, a névoa se dissipou e a luz ficou livre. Desde então o universo se expandiu cerca de ${k(Math.round(M.STRETCH / 100) * 100)} vezes, e essa luz foi esticada junto com ele:</p>
      <div class="eq">${tex(String.raw`T_{\text{today}} = \frac{${k(M.T_REC)}\ \text{K}}{${k(Math.round(M.STRETCH / 100) * 100)}} \approx ${M.T_CMB}\ \text{K}`)}</div>
      <p><b>A figura</b> mostra o espectro de um corpo incandescente a cada temperatura (um <b>corpo negro</b>). À medida que o universo esfria, a curva desliza para comprimentos de onda maiores, pela lei de Wien ${tex.inline(String.raw`\lambda_{\text{peak}} = b/T`)}, do infravermelho próximo a ${k(M.T_REC)} K até as micro-ondas de hoje, com pico perto de ${M.peakMM(M.T_CMB).toFixed(2)} mm. Em 1990, o satélite COBE mediu o espectro da CMB e verificou que ele coincide quase perfeitamente com o de um corpo negro a ${M.T_CMB} K.</p>
      <p>A CMB é igual em todas as direções até cerca de 1 parte em ${k(M.RIPPLE)}. Essas pequenas ondulações são as sementes das galáxias e dos aglomerados que a gravidade construiu depois.</p>`,
    cam: { target: [ST.cmb, 0, 0], az: 0, el: 4, dist: 30 }, lit: 'today', look: {}, scene: 'cmb',
    fig: "A radiação de fundo esfriando",
  },
  {
    kicker: '2.5', title: "Os primeiros elementos", sub: "três quartos de hidrogênio, um quarto de hélio",
    body: `      <p class="lede">Nos primeiros minutos, o universo estava quente o bastante para que prótons e nêutrons se fundissem, mas esfriava tão depressa que a fusão parou depois de cerca de ${M.BBN.end} minutos. Quase nada mais pesado que o hélio teve tempo de se formar.</p>
      <p>Por volta de ${M.BBN.minutes} minutos, quando os núcleos já podiam sobreviver, havia cerca de um nêutron para cada sete prótons. Quase todos os nêutrons ficaram então presos no hélio-4 (2 prótons e 2 nêutrons). <b>A figura</b> toma ${M.NP.n} nêutrons e ${M.NP.p} prótons: os ${M.NP.n} nêutrons se juntam a ${M.NP.n} prótons num núcleo de hélio, e ${M.NP.p - M.NP.n} prótons sobram como hidrogênio. Em massa,</p>
      <div class="eq">${tex(String.raw`\text{helium} = \frac{4}{${M.NP.n + M.NP.p}} = ${pct(M.HE_MASS).replace('%', '\\%')}, \qquad \text{hydrogen} = ${pct(1 - M.HE_MASS).replace('%', '\\%')}`)}</div>
      <p>Contando por átomos em vez de massa, é cerca de 1 hélio para cada ${Math.round(1 / M.HE_NUM)} hidrogênios, já que um núcleo de hélio é quatro vezes mais pesado.</p>
      <p><b>A evidência.</b> Nuvens de gás e as estrelas mais antigas, que se formaram antes de muitas estrelas terem acrescentado seus próprios elementos, têm cerca de ${pct(1 - M.OBS_HE)} de hidrogênio e ${pct(M.OBS_HE)} de hélio em massa, com um traço de lítio, exatamente como prevê a teoria do Big Bang. Tudo o que é mais pesado foi feito depois, nas estrelas (capítulo 1).</p>
      <p>Juntos, os desvios para o vermelho das galáxias, a radiação cósmica de fundo em micro-ondas e as quantidades dos elementos mais leves apontam para a mesma história: um universo que começou quente e denso há cerca de ${M.AGE} bilhões de anos e vem se expandindo e esfriando desde então.</p>`,
    cam: { target: [ST.abund + 0.2, 0, 0], az: 0, el: 6, dist: 36 }, lit: 'helium', look: {}, scene: 'abund',
    fig: "Os primeiros minutos",
  },
];

export const PLATES = {
  // 2.1
  lab: { text: "As linhas visíveis do hidrogênio medidas em laboratório, onde o gás não está se movendo: seus comprimentos de onda de repouso.", facts: () => M.LINES.map(([n, l]) => [n, `${l} nm`]) },
  galaxy: { text: "As mesmas linhas na luz de uma galáxia distante, todas deslocadas para comprimentos de onda maiores, mais vermelhos.", facts: s => [["Hα visto em", `${F(M.shifted(M.LINES[0][1], M.zAt(s.c)))} nm`]] },
  shift: { text: "O desvio para o vermelho z: a variação de comprimento de onda de cada linha dividida pelo seu comprimento de onda de repouso. Todas as linhas de uma galáxia dão o mesmo z.", facts: s => { const z = M.zAt(s.c); return [['z', z.toFixed(3)], ["velocidade de afastamento ≈ cz", `${k(z * M.C_KMS)} km/s`]]; } },
  far: { text: "Uma galáxia se afastando de nós: sua luz chega esticada a comprimentos de onda maiores.", facts: () => [] },
  // 2.2
  data: { text: "Cada ponto é uma galáxia: sua distância (pelo brilho de estrelas ou supernovas de potência conhecida) e sua velocidade (pelo desvio para o vermelho). Dados hipotéticos.", facts: () => [['galaxies', `${M.SURVEY.length}`]] },
  fit: { text: "A melhor reta passando pela origem. Seu coeficiente angular é a constante de Hubble.", facts: () => [['H₀', `${M.H0} km/s por Mpc`], ['1/H₀', `${F(M.AGE_H)} bilhões de anos`]] },
  probe: { text: "Uma galáxia sobre a reta: sua velocidade é H₀ vezes sua distância.", facts: s => { const d = M.hubD(s.c); return [['distance', `${k(d)} Mpc`], ['speed', `${k(M.H0 * d)} km/s`]]; } },
  // 2.3
  space: { text: "Uma fatia bidimensional do espaço, se esticando de modo uniforme em toda parte.", facts: s => [["distâncias ×", F(M.scale(s.c), 2)]] },
  gals: { text: "Galáxias levadas para longe umas das outras à medida que o espaço se estica. Cada seta é proporcional à distância da galáxia até a origem.", facts: () => [] },
  home: { text: "Origem: qualquer galáxia. De cada uma, todas as outras se afastam, mais depressa quanto mais longe estão.", facts: () => [] },
  // 2.4
  spectrum: { text: "O espectro de um corpo negro na temperatura que o universo tinha então. Mais quente significa pico em comprimentos de onda menores.", facts: s => { const T = M.tempAt(s.c); return [['temperature', `${T >= 10 ? k(T) : T.toFixed(2)} K`], ['peak', `${M.peakMM(T) < 0.01 ? `${F(M.peakMM(T) * 1000, 2)} μm` : `${F(M.peakMM(T), 2)} mm`}`]]; } },
  today: { text: "A radiação cósmica de fundo em micro-ondas como medida hoje: um corpo negro quase perfeito.", facts: () => [['temperature', `${M.T_CMB} K`], ['peak', `${M.peakMM(M.T_CMB).toFixed(2)} mm`]] },
  // 2.5
  particles: { text: "Prótons e nêutrons livres nos primeiros minutos. Um nêutron livre decai em cerca de 15 minutos, então os que sobraram foram logo presos no hélio.", facts: () => [["nêutrons : prótons", `${M.NP.n} : ${M.NP.p}`]] },
  helium: { text: "Um núcleo de hélio-4: dois prótons e dois nêutrons, ligados com firmeza suficiente para sobreviver.", facts: () => [["parcela em massa", pct(M.HE_MASS)]] },
  share: { text: "A mistura resultante em massa, que coincide com o observado nos gases e estrelas mais antigos.", facts: () => [['hydrogen', pct(1 - M.HE_MASS)], ['helium', pct(M.HE_MASS)]] },
};
