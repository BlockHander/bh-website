// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const S = M.SS;
const sci = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} × 10<sup>${e}</sup>`; };
const st = (x, n = 2) => { const e = Math.floor(Math.log10(Math.abs(x))); return `${(x / 10 ** e).toFixed(n)} \\times 10^{${e}}`; };
const g532 = [1, 2, 3, 4].map(m => M.orderAngle(m, 532));

export const PAGES = [
  {
    kicker: "Capítulo 6", title: "Difração", sub: "fendas, aberturas e redes",
    body: `
      <p class="lede">A luz que passa por uma borda ou por uma abertura se espalha para dentro da sombra. É a mesma interferência do Capítulo 5, agora entre as ondas de todos os pontos de uma só abertura, e ela impõe um limite rígido à nitidez de qualquer imagem.</p>
      <p>Na figura, uma rede com centenas de fendas por milímetro separa a luz branca: em linha reta, todas as cores ficam juntas; de cada lado, cada cor sai num ângulo próprio, o azul desviado menos e o vermelho mais, repetido ordem após ordem. Quanto mais próximas as fendas, mais abertos os leques.</p>
      <p>Este capítulo parte da imagem de Huygens para a propagação das ondas, calcula o padrão de uma fenda e de uma lente circular, e termina com as redes e a difração de raios X, que revela o espaçamento dos átomos.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'orders', look: {}, scene: 'grating',
    fig: "Uma rede espalha a luz em ordens",
  },
  {
    kicker: '6.1', title: "Princípio de Huygens", sub: "cada ponto, uma nova fonte",
    body: `
      <p class="lede">Christiaan Huygens (1678): cada ponto de uma frente de onda age como fonte de pequenas ondas esféricas, e a frente de onda um instante depois é a superfície que toca todas elas.</p>
      <p>Numa onda livre isso apenas reconstrói a mesma crista plana. Numa abertura em um anteparo, as ondas das bordas não têm nada ao lado que as endireite, e as cristas depois da abertura se curvam para dentro da sombra: <b>difração</b>. Fresnel acrescentou depois que as ondas interferem, o que dá as direções claras e escuras da próxima página.</p>
      <p>O quanto a onda se espalha depende da abertura <i>a</i> em comparação com o comprimento de onda. A primeira direção de escuridão está em</p>
      <div class="eq">${tex(String.raw`\sin\theta = \frac{\lambda}{a}`)}</div>
      <p>Na figura, a abertura se estreita de ${M.HUY.hi}λ para ${M.HUY.lo}λ e as linhas tracejadas passam de ±${M.spreadOf(M.HUY.hi).toFixed(0)}° para ±${M.spreadOf(M.HUY.lo).toFixed(0)}°. Uma porta (cerca de um metro) tem 2 milhões de comprimentos de onda da luz de largura, então a luz passa quase sem se espalhar e forma uma sombra nítida; o som, com comprimentos de onda perto de um metro, se espalha ao redor da porta. Essa diferença é o motivo de a óptica geométrica funcionar para a luz em tamanhos do dia a dia.</p>
`,
    cam: { target: [ST.huygens + 2.2, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'spread', look: {}, scene: 'huygens',
    fig: "Uma onda se espalhando por uma abertura",
  },
  {
    kicker: '6.2', title: "A fenda simples", sub: "escuro onde as duas metades da fenda se cancelam",
    body: `
      <p class="lede">Divida uma fenda de largura <i>a</i> em duas metades. No ângulo em que um raio da borda de cima percorre λ a mais que um da borda de baixo, cada onda da metade de cima tem uma parceira na metade de baixo meio comprimento de onda atrás, e elas se cancelam aos pares: escuridão.</p>
      <div class="eq">${tex(String.raw`a\sin\theta = m\lambda, \qquad m = \pm 1, \pm 2, \ldots \quad \text{(dark)}`)}</div>
      <p>Somando todas as ondas, obtemos a intensidade:</p>
      <div class="eq">${tex(String.raw`I = I_0\left(\frac{\sin\beta}{\beta}\right)^{2}, \qquad \beta = \frac{\pi a \sin\theta}{\lambda}`)}</div>
      <p>A faixa clara central vai até a primeira franja escura de cada lado, então num anteparo a uma distância <i>L</i> ela tem largura <b>2λ<i>L</i>/<i>a</i></b>, o dobro das faixas laterais; a primeira faixa lateral tem apenas ${(M.SIDE1 * 100).toFixed(1)}% do brilho do centro. Com luz de hélio-neônio (${S.lam} nm), uma fenda de ${S.ex.toFixed(2)} mm e um anteparo a ${S.L.toFixed(2)} m, o centro tem ${M.SS_W.toFixed(1)} mm de largura.</p>
      <p>Na figura, a fenda se estreita de ${S.hi} mm para ${S.lo} mm e o padrão se alarga: quanto mais estreita a abertura, mais larga a luz. Essa relação inversa, entre o tamanho de uma abertura e o ângulo em que sua luz se espalha, é o coração da difração. As franjas de uma fenda dupla (Capítulo 5) são a trama fina deste padrão: a largura da fenda define o envelope, o espaçamento define as franjas dentro dele.</p>
`,
    cam: { target: [ST.single, 3.8, 0], az: 0, el: 6, dist: 34 }, lit: 'central', look: {}, scene: 'single',
    fig: "O padrão da fenda simples",
  },
  {
    kicker: '6.3', title: "Aberturas circulares e resolução", sub: "o critério de Rayleigh",
    body: `
      <p class="lede">Uma lente ou um espelho é uma abertura circular. Uma fonte pontual distante vista através dela não forma uma imagem pontual, mas um <b>padrão de Airy</b>, um disco brilhante com anéis fracos, cujo primeiro anel escuro está em</p>
      <div class="eq">${tex(String.raw`\sin\theta = 1.22\,\frac{\lambda}{D}`)}</div>
      <p>O 1.22 vem da forma circular: é o primeiro zero da função de Bessel <i>J</i><sub>1</sub>, ${M.FIRST_ZERO}, dividido por π.</p>
      <p>Duas fontes pontuais, como duas estrelas ou dois pontos numa página, só podem ser distinguidas se seus discos de Airy não se fundirem. Critério de Lord Rayleigh: elas estão <b>no limite de resolução</b> quando o centro de uma cai sobre o primeiro anel escuro da outra. A soma então tem um vale de cerca de ${(73.5).toFixed(1)}% entre os picos. Na figura, a separação varia de ${M.AI.lo} a ${M.AI.hi} vezes esse limite.</p>
      <p>A pupila do olho, com ${M.EYE.D * 1000} mm de diâmetro, em luz verde (${M.EYE.lam * 1e9} nm):</p>
      <div class="eq">${tex(String.raw`\theta = 1.22\,\frac{${M.EYE.lam * 1e9} \times 10^{-9}\ \text{m}}{${M.EYE.D} \ \text{m}} = ${st(M.EYE_TH)}\ \text{rad}`)}</div>
      <p>cerca de ${(M.EYE_TH * 180 / Math.PI * 60).toFixed(2)} minutos de arco, próximo da acuidade real do olho. O espelho de ${M.HUBBLE.D} m do Telescópio Espacial Hubble chega a ${sci(M.HUBBLE_TH)} rad, ${(M.HUBBLE_TH * M.RAD2ARCSEC).toFixed(3)} segundos de arco: telescópios maiores veem detalhes mais finos e também luz mais fraca. O mesmo limite restringe os microscópios a cerca de meio comprimento de onda e define o tamanho do ponto de laser que lê um disco Blu-ray.</p>
`,
    cam: { target: [ST.airy, 1.6, 0], az: 0, el: 6, dist: 34 }, lit: 'sumAiry', look: {}, scene: 'airy',
    fig: "O critério de Rayleigh",
  },
  {
    kicker: '6.4', title: "Redes de difração", sub: "muitas fendas, direções nítidas",
    body: `
      <p class="lede">Uma <b>rede</b> é um número enorme de fendas (ou ranhuras) igualmente espaçadas, a uma distância <i>d</i> uma da outra. As ondas de todas elas estão em fase apenas onde as vizinhas diferem por um número inteiro de comprimentos de onda:</p>
      <div class="eq">${tex(String.raw`d\sin\theta = m\lambda`)}</div>
      <p>a mesma condição de duas fendas, mas com milhares de fontes as linhas claras ficam muito estreitas e a luz entre elas quase se cancela por completo. Uma rede de ${M.GR.lpmm} linhas por mm tem <i>d</i> = ${M.dOf(M.GR.lpmm).toFixed(0)} nm. A luz de um laser verde (532 nm) sai dela a ${g532[0].toFixed(1)}° na primeira ordem, ${g532[1].toFixed(1)}° na segunda e ${g532[2].toFixed(1)}° na terceira; uma quarta exigiria sen θ > 1, então não existe.</p>
      <p>Cada comprimento de onda tem seu próprio ângulo, então uma rede é um espectrômetro, mais linear e mais dispersivo que um prisma. Na figura, o espaçamento diminui de ${M.GR.lo} para ${M.GR.hi} linhas por mm e as ordens coloridas se afastam.</p>
      <p>O quanto dois comprimentos de onda podem ser próximos e ainda assim separados é o <b>poder de resolução</b>, o número de linhas iluminadas, <i>N</i>, vezes a ordem:</p>
      <div class="eq">${tex(String.raw`R = \frac{\lambda}{\Delta\lambda} = mN`)}</div>
      <p>Separar as duas linhas amarelas do sódio, ${M.NA_D[0]} e ${M.NA_D[1]} nm, exige <i>R</i> ≈ ${M.NA_R.toFixed(0)}: pelo menos ${M.linesNeeded(1)} linhas na primeira ordem. O brilho de arco-íris de um CD ou DVD é o espaçamento de suas trilhas agindo como uma rede de reflexão.</p>
`,
    cam: { target: [ST.grating + 4, 0, 0], az: 0, el: 6, dist: 40 }, lit: 'gAngle', look: {}, scene: 'grating',
    fig: "Uma rede de difração",
  },
  {
    kicker: '6.5', title: "Difração de raios X", sub: "um cristal como rede",
    body: `
      <p class="lede">Os raios X têm comprimentos de onda próximos de 0.1 nm, o espaçamento dos átomos num sólido. Os planos de átomos de um cristal refletem, cada um, um pouco do feixe de raios X, e as reflexões se somam apenas nos ângulos em que estão em fase.</p>
      <p>O raio que se reflete no plano seguinte percorre um caminho extra de 2<i>d</i> sen θ, em que θ é o ângulo rasante medido a partir dos planos. Para haver reflexão forte, isso precisa ser um número inteiro de comprimentos de onda, a <b>condição de Bragg</b> (W. H. e W. L. Bragg, 1913):</p>
      <div class="eq">${tex(String.raw`2d\sin\theta = m\lambda`)}</div>
      <p>O sal-gema tem uma célula cúbica de ${M.NACL.a.toFixed(3)} nm de lado, com uma família de planos separados por ${M.NACL.d.toFixed(3)} nm. Raios X Kα do cobre (λ = ${M.CU_KA} nm) se refletem neles em</p>
      <div class="eq">${tex(String.raw`\theta_1 = \sin^{-1}\frac{${M.CU_KA}}{2(${M.NACL.d.toFixed(3)})} = ${M.braggAngle(1).toFixed(2)}^\circ, \qquad \theta_2 = ${M.braggAngle(2).toFixed(2)}^\circ`)}</div>
      <p>Na figura, o ângulo do feixe varia de ${M.BR.lo}° a ${M.BR.hi}°, e o desvio (vermelho) cresce até um comprimento de onda inteiro em ${M.braggAngle(1).toFixed(1)}°. Ao contrário, os ângulos medidos dão os espaçamentos, e os espaçamentos dão a estrutura: foi assim que se descobriu o arranjo dos átomos no sal, nos metais e, em 1953, a dupla hélice do DNA.</p>
`,
    cam: { target: [ST.bragg, -0.4, 0], az: 0, el: 6, dist: 42 }, lit: 'extra', look: {}, scene: 'bragg',
    fig: "Reflexão de Bragg",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const fx = (s, k, fn) => fn(M.T(s, k));
const deg = x => `${x.toFixed(1)}°`;
export const PLATES = {
  gap: { text: "Uma abertura num anteparo, com poucos comprimentos de onda de largura. Ela se estreita e se alarga ao longo do ciclo.", facts: s => fx(s, 'huygens', c => [['a', `${M.gapOf(c).toFixed(1)} λ`]]) },
  plane: { text: "Uma onda plana chegando: cristas retas, separadas por um comprimento de onda.", facts: () => [] },
  spread: { text: "As cristas depois da abertura: retas no meio, curvando-se em cada borda para dentro da sombra.", facts: s => fx(s, 'huygens', c => [["primeiro escuro em", `±${deg(M.spreadOf(M.gapOf(c)))}`]]) },
  wavelets: { text: "Ondas de Huygens de pontos ao longo da abertura. Cada uma se espalha como um semicírculo; a nova crista toca todas.", facts: () => [] },
  slitPattern: { text: "A intensidade num anteparo a 1 m, para luz de hélio-neônio através de uma fenda.", facts: s => fx(s, 'single', c => [['a', `${M.slitA(c).toFixed(3)} mm`], ['λ', `${S.lam} nm`]]) },
  darks: { text: "As primeiras franjas escuras, onde a sen θ = ±λ: as duas metades da fenda se cancelam.", facts: s => fx(s, 'single', c => [['at', `±${M.darkY(1, M.slitA(c)).toFixed(2)} mm`]]) },
  central: { text: "A faixa clara central, com largura 2λL/a: o dobro de cada faixa lateral.", facts: s => fx(s, 'single', c => [['width', `${M.centralWidth(M.slitA(c)).toFixed(1)} mm`]]) },
  starA: { text: "A imagem da primeira fonte pontual: um disco de Airy e seus anéis fracos.", facts: () => [["primeiro anel escuro", "sen θ = 1.22 λ/D"]] },
  starB: { text: "A imagem da segunda fonte, de mesma forma, deslocada pela separação angular entre elas.", facts: s => fx(s, 'airy', c => [['separation', `${M.sepOf(c).toFixed(2)} × 1.22λ/D`]]) },
  sumAiry: { text: "As duas intensidades somadas: o que um detector ou a retina recebe. Abaixo do limite de Rayleigh, o vale entre os picos desaparece.", facts: s => fx(s, 'airy', c => { const sep = M.sepOf(c), dx = sep * M.FIRST_ZERO, mid = 2 * M.airy(dx / 2), peak = 1 + M.airy(dx); return [["vale entre os picos", `${(mid / peak * 100).toFixed(0)}% do pico`]]; }) },
  grating: { text: "Uma rede de difração: muitas fendas paralelas, igualmente espaçadas.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return [["linhas por mm", lp.toFixed(0)], ['d', `${M.dOf(lp).toFixed(0)} nm`]]; }) },
  beamIn: { text: "Luz branca, aqui três cores: azul 450 nm, verde 532 nm, vermelho 650 nm.", facts: () => [] },
  orders: { text: "As ordens. Todas as cores passam direto na ordem 0; em cada ordem superior, cada cor sai em seu próprio ângulo.", facts: s => fx(s, 'grating', c => { const lp = M.gratingLines(c); return M.GR.lam.map(l => [`${l} nm, m = 1`, deg(M.orderAngle(1, l, lp))]); }) },
  gAngle: { text: "O ângulo de primeira ordem para a luz verde, onde sen θ = λ/d.", facts: s => fx(s, 'grating', c => [['θ₁', deg(M.orderAngle(1, 532, M.gratingLines(c)))]]) },
  crystal: { text: `Sal-gema, planos de átomos separados por ${M.NACL.d.toFixed(3)} nm (sódio e cloro se alternam).`, facts: () => [['d', `${M.NACL.d.toFixed(3)} nm`]] },
  xIn: { text: `Raios X Kα do cobre, λ = ${M.CU_KA} nm.`, facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))]]) },
  xOut: { text: "As reflexões em planos sucessivos. Elas se somam fortemente apenas quando em fase.", facts: s => fx(s, 'bragg', c => { const p = M.braggPath(M.braggTheta(c)); return [["2d sen θ", `${p.toFixed(2)} λ`], ["em fase", Math.abs(p - Math.round(p)) < 0.05 && Math.round(p) > 0 ? 'yes' : 'no']]; }) },
  extra: { text: "O caminho extra do raio de baixo: d sen θ na entrada e d sen θ na saída.", facts: s => fx(s, 'bragg', c => [["2d sen θ", `${(2 * M.NACL.d * Math.sin(M.braggTheta(c) * Math.PI / 180)).toFixed(4)} nm`]]) },
  glance: { text: "O ângulo rasante θ, medido a partir dos planos (e não da normal, como na óptica em geral).", facts: s => fx(s, 'bragg', c => [['θ', deg(M.braggTheta(c))], ["m = 1 em", deg(M.braggAngle(1))]]) },
};
