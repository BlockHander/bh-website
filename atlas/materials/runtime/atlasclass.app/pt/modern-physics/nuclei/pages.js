// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const split = (x, n) => { let e = Math.floor(Math.log10(Math.abs(x))), m = x / 10 ** e; if (+Math.abs(m).toFixed(n) >= 10) { e++; m /= 10; } return [m.toFixed(n), e]; };
const sci = (x, n = 2) => { const [m, e] = split(x, n); return `${m.replace('-', '−')} × 10<sup>${e < 0 ? '−' : ''}${Math.abs(e)}</sup>`; };
const ts = (x, n = 2) => { const [m, e] = split(x, n); return `${m}\\times 10^{${e}}`; };
const MS = M.MASS;
const lam = Math.LN2 / (M.RA.half * M.YEAR), NRA = M.NA / M.RA.A;

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Núcleos", sub: "tamanho, ligação, decaimento, fissão e fusão",
    body: `
      <p class="lede">Um núcleo é feito de prótons e nêutrons, chamados juntos de <b>núcleons</b>, mantidos pela força nuclear forte contra a repulsão elétrica dos prótons. Um núcleo se escreve <sup>A</sup>X: <i>Z</i> prótons, <i>N</i> nêutrons e número de massa <i>A</i> = <i>Z</i> + <i>N</i>.</p>
      <p>A figura mostra o único gráfico que organiza o capítulo: a energia de ligação por núcleon em função de <i>A</i>. Ela sobe abruptamente nos núcleos leves, tem pico perto do ferro e do níquel, em cerca de 8.8 MeV, e cai devagar em direção ao urânio. Os núcleos sobem essa curva sempre que podem. Os leves liberam energia ao se fundir, os pesados ao se dividir.</p>
      <p>No caminho: o tamanho dos núcleos, por que alguns se desfazem, a lei do decaimento radioativo e os números por trás da energia nuclear e das estrelas.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'curve', look: {}, scene: 'binding',
    fig: "Energia de ligação por núcleon",
  },
  {
    kicker: '6.1', title: "Tamanho e densidade", sub: "R = 1.2 fm A^(1/3)",
    body: `
      <p class="lede">Experimentos de espalhamento como o de Rutherford, feitos com partículas mais rápidas, medem o tamanho dos núcleos. Todo núcleo obedece a uma regra:</p>
      <div class="eq">${tex(String.raw`R = R_0A^{1/3}, \qquad R_0 = 1.2\ \text{fm}`)}</div>
      <p>com 1 fm = 10<sup>−15</sup> m. O volume ∝ <i>R</i><sup>3</sup> ∝ <i>A</i>: cada núcleon ocupa o mesmo espaço, como bolinhas empacotadas em um saco. A matéria nuclear é um líquido quase incompressível.</p>
      <p><b>Exemplo.</b> O ferro-56 tem <i>R</i> = 1.2 × 56<sup>1/3</sup> = ${f(M.radius(56), 2)} fm; o urânio-238, ${f(M.radius(238), 2)} fm. Todo núcleo tem a mesma densidade:</p>
      <div class="eq">${tex(String.raw`\rho = \frac{m_u}{\frac43\pi R_0^3} = \frac{1.66\times10^{-27}\ \text{kg}}{\frac43\pi(1.2\times10^{-15}\ \text{m})^3} = ${ts(M.DENS, 1)}\ \text{kg/m}^3`)}</div>
      <p>Uma colher de chá dela pesaria cerca de um bilhão de toneladas. As estrelas de nêutrons são feitas disso.</p>`,
    cam: { target: [ST.size - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'u238', look: {}, scene: 'size',
    fig: "Quatro núcleos em escala",
  },
  {
    kicker: '6.2', title: "Energia de ligação", sub: "a curva que define a energia nuclear",
    body: `
      <p class="lede">Um núcleo pesa menos do que seus prótons e nêutrons separados (capítulo 3). A diferença é a energia de ligação. Usando massas atômicas, de modo que os elétrons se cancelem,</p>
      <div class="eq">${tex(String.raw`B = \left(Zm_{\text{H}} + Nm_n - M\right)c^2, \qquad 1\ \text{u} = ${M.U}\ \text{MeV}/c^2`)}</div>
      <p><b>Exemplo.</b> Hélio-4: 2(${M.MH}) + 2(${M.MN}) − ${MS.He4} = ${f(2 * M.MH + 2 * M.MN - MS.He4, 6)} u, então <i>B</i> = ${f(M.HE_B, 1)} MeV, ou ${f(M.HE_B / 4, 2)} MeV por núcleon: incomumente firme para um núcleo tão leve.</p>
      <p>Por núcleon, <i>B</i>/<i>A</i> sobe rápido nos núcleos leves, onde cada núcleon acrescentado tem mais vizinhos aos quais se ligar, e tem pico no níquel-62 (${f(M.NI_BA, 3)} MeV) e no ferro-56 (${f(M.FE_BA, 3)} MeV). Depois disso, a repulsão entre os prótons, que alcança o núcleo inteiro enquanto a força forte só agarra os vizinhos próximos, vai vencendo aos poucos: o urânio-238 cai para ${f(M.perN(92, 238, MS.U238), 2)} MeV.</p>
      <p>A curva fica próxima da fórmula de Weizsäcker, que trata o núcleo como uma gota carregada: um termo de volume, menos um termo de superfície, menos a repulsão de Coulomb, menos uma penalidade para números desiguais de prótons e nêutrons.</p>`,
    cam: { target: [ST.binding - 0.6, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'iron', look: {}, scene: 'binding',
    fig: "O pico perto do ferro",
  },
  {
    kicker: '6.3', title: "Decaimento radioativo", sub: "N = N₀e^(−λt)",
    body: `
      <p class="lede">Um núcleo instável decai em um instante aleatório. Ele não envelhece: sua chance de decair no próximo segundo é um valor fixo λ, a <b>constante de decaimento</b>. Assim, uma amostra diminui exponencialmente e cai pela metade a cada <b>meia-vida</b>:</p>
      <div class="eq">${tex(String.raw`N = N_0e^{-\lambda t}, \qquad T_{1/2} = \frac{\ln 2}{\lambda}`)}</div>
      <p>A <b>atividade</b>, decaimentos por segundo, é <i>A</i> = λ<i>N</i>, medida em becquerels (1 Bq = 1 decaimento/s). Ela cai com a mesma meia-vida.</p>
      <p><b>Exemplo.</b> Um grama de rádio-226 (<i>T</i><sub>½</sub> = ${M.RA.half} anos) contém <i>N</i> = ${sci(NRA)} núcleos, com λ = ln 2/(${M.RA.half} × 3.156 × 10<sup>7</sup> s) = ${sci(lam)} s<sup>−1</sup>:</p>
      <div class="eq">${tex(String.raw`A = \lambda N = ${ts(M.RA_ACT)}\ \text{Bq}`)}</div>
      <p>cerca de um curie, que foi definido a partir do rádio. A <b>datação por carbono</b> usa o carbono-14 (<i>T</i><sub>½</sub> = ${M.C14.half} anos): os seres vivos mantêm uma proporção constante, e depois da morte ele decai. Um osso com 1/8 da atividade de um ser vivo tem três meias-vidas de idade, ${M.EX3_T.toLocaleString('en-US')} anos.</p>`,
    cam: { target: [ST.decay - 0.4, -0.4, 0], az: 0, el: 4, dist: 31 }, lit: 'law', look: {}, scene: 'decay',
    fig: "Metade resta após cada meia-vida",
  },
  {
    kicker: '6.4', title: "Alfa, beta e gama", sub: "três maneiras de decair, cada uma com seu Q",
    body: `
      <p class="lede">Um decaimento só pode ocorrer se os produtos pesarem menos que o núcleo original. A diferença de massa é a energia liberada, <i>Q</i>.</p>
      <p><b>Decaimento alfa</b>: um núcleo pesado expele um núcleo de <sup>4</sup>He. Para o urânio-238,</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{238}\text{U} &\to {}^{234}\text{Th} + \alpha \\ Q &= (${MS.U238} - ${MS.Th234} - ${MS.He4})(${M.U}) = ${M.QA.toFixed(2)}\ \text{MeV}\end{aligned}`)}</div>
      <p>A quantidade de movimento é dividida igualmente, então a alfa leve fica com a maior parte da energia: ${f(M.KA, 2)} MeV, sempre, uma linha nítida.</p>
      <p><b>Decaimento beta</b>: um nêutron se torna um próton, e um elétron e um antineutrino saem. O carbono-14 → nitrogênio-14 libera ${f(M.QB * 1000, 0)} keV. Com três produtos, a energia pode ser repartida de qualquer modo, então os elétrons saem com uma distribuição de energias até <i>Q</i>. Foi essa distribuição que levou Pauli, em 1930, a concluir que uma partícula invisível, o neutrino, levava o resto. (O decaimento β<sup>+</sup> transforma um próton em um nêutron e emite um pósitron.)</p>
      <p><b>Decaimento gama</b>: um núcleo deixado em um estado excitado cai para um mais baixo e emite um fóton, como faz um átomo, mas com um milhão de vezes mais energia. O cobalto-60 decai por beta em níquel-60, que então emite raios gama de ${M.CO60[0]} e ${M.CO60[1]} MeV.</p>`,
    cam: { target: [ST.modes, -0.4, 0], az: 0, el: 4, dist: 33 }, lit: 'beta', look: {}, scene: 'modes',
    fig: "Alfa, beta e gama",
  },
  {
    kicker: '6.5', title: "Fissão e fusão", sub: "subindo a curva pelas duas pontas",
    body: `
      <p class="lede">Um núcleo de urânio-235 que absorve um nêutron lento oscila, se estica e se divide em dois, liberando dois ou três nêutrons. Uma divisão típica:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}{}^{235}\text{U} + n &\to {}^{141}\text{Ba} + {}^{92}\text{Kr} + 3n \\ Q &= ${M.QF.toFixed(0)}\ \text{MeV}\end{aligned}`)}</div>
      <p>Os fragmentos radioativos liberam mais energia ao decair, cerca de 200 MeV no total por fissão: ${sci(M.FISS_JKG, 1)} J por quilograma, milhões de vezes o que a queima fornece. Os nêutrons liberados podem dividir mais núcleos, uma <b>reação em cadeia</b>, controlada em um reator.</p>
      <p>Na outra ponta, núcleos leves liberam energia ao se fundir. Os reatores de fusão em construção usam deutério e trítio:</p>
      <div class="eq">${tex(String.raw`{}^{2}\text{H} + {}^{3}\text{H} \to {}^{4}\text{He} + n, \qquad Q = ${M.QDT.toFixed(1)}\ \text{MeV}`)}</div>
      <p>A fusão é difícil porque os núcleos se repelem: eles precisam colidir com velocidade suficiente para chegar ao alcance da força forte, a temperaturas de cerca de 100 milhões de kelvin. O Sol consegue isso a 15 milhões de kelvin, devagar, por tunelamento (um efeito quântico). Sua cadeia próton–próton transforma quatro prótons em hélio-4, liberando ${f(M.QPP, 1)} MeV.</p>`,
    cam: { target: [ST.fission + 0.2, 0.2, 0], az: 0, el: 4, dist: 32 }, lit: 'fragments', look: {}, scene: 'fission',
    fig: "O urânio se divide; o hidrogênio se funde",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const sz = (A, nm) => ({ text: `${nm}, desenhado em escala com os outros: prótons cinza, nêutrons brancos.`, facts: () => [['A', `${A}`], ['R', `${M.radius(A).toFixed(2)} fm`]] });
export const PLATES = {
  he4: sz(4, 'Helium-4'), c12: sz(12, 'Carbon-12'), fe56: sz(56, 'Iron-56'), u238: sz(238, 'Uranium-238'),
  scalebar: { text: "Uma barra de escala de 5 fm. Um átomo é cerca de 100,000 vezes maior.", facts: () => [] },
  curve: { text: "Energia de ligação por núcleon pela fórmula de Weizsäcker, ao longo do vale dos núcleos estáveis.", facts: s => { const A = M.bcA(s.c); return [['A', A.toFixed(0)], ['B/A', `${M.semf(A).toFixed(2)} MeV`]]; } },
  data: { text: "Valores medidos, a partir de massas atômicas.", facts: () => M.NUC.filter(n => ['⁴He', '⁵⁶Fe', '²³⁸U'].includes(n[0])).map(([nm, Z, A, m]) => [nm, `${M.perN(Z, A, m).toFixed(3)} MeV`]) },
  iron: { text: "O pico da curva, perto de A = 60. Depois dele, nada pode liberar energia ao se transformar em outra coisa.", facts: () => [['⁶²Ni', `${M.NI_BA.toFixed(3)} MeV`], ['⁵⁶Fe', `${M.FE_BA.toFixed(3)} MeV`]] },
  arrows: { text: "A fusão sobe o lado esquerdo, íngreme; a fissão desce pela direita, em direção ao meio da curva.", facts: () => [] },
  sample: { text: "144 núcleos radioativos (azul). Cada um decai em um instante aleatório; os pontos cinza já decaíram.", facts: s => { const t = M.deT(s.c); return [['left', `${M.LIFE.filter(l => l > t).length}`], ['t', `${t.toFixed(2)} T½`]]; } },
  law: { text: "A lei exponencial: metade resta após uma meia-vida, um quarto após duas, e assim por diante.", facts: s => { const t = M.deT(s.c); return [["N/N₀ esperado", (2 ** -t).toFixed(3)]]; } },
  count: { text: "A contagem real da amostra. Aleatória, então oscila em torno da curva.", facts: s => { const t = M.deT(s.c); return [['N/N₀', (M.LIFE.filter(l => l > t).length / M.DE.n).toFixed(3)]]; } },
  alpha: { text: "Decaimento alfa: um núcleo de ⁴He sai com quase todo o Q.", facts: () => [['Q', `${M.QA.toFixed(2)} MeV`], ["Kα", `${M.KA.toFixed(2)} MeV`]] },
  beta: { text: "Decaimento beta: um nêutron se torna um próton; um elétron e um antineutrino dividem a energia.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  gammad: { text: "Decaimento gama: um núcleo excitado emite um fóton e se acomoda no estado fundamental.", facts: () => [['γ₁', `${M.CO60[0]} MeV`], ['γ₂', `${M.CO60[1]} MeV`]] },
  spectrum: { text: "A distribuição de energias dos elétrons no decaimento beta do carbono-14: contínua, de zero até Q.", facts: () => [['Q', `${(M.QB * 1000).toFixed(0)} keV`]] },
  uranium: { text: "Urânio-235 (desenhado com menos núcleons que os seus 235).", facts: () => [['Z', '92'], ['N', '143']] },
  neutrons: { text: "Nêutrons: um absorvido, dois ou três liberados.", facts: () => [] },
  fragments: { text: "Os dois fragmentos da fissão, empurrados para longe pela repulsão elétrica: a maior parte da energia é a energia cinética deles.", facts: () => [["Q (imediato)", `${M.QF.toFixed(0)} MeV`], ["total, com os decaimentos", "≈ 200 MeV"]] },
  fusion: { text: "Deutério e trítio se fundem em hélio-4 e um nêutron rápido.", facts: () => [['Q', `${M.QDT.toFixed(1)} MeV`], ['neutron', "14.1 MeV"], ['⁴He', "3.5 MeV"]] },
};
