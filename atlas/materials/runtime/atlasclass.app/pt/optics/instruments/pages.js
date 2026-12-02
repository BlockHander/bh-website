// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const g = x => +x.toFixed(2) + '';
const O = M.MIC, T = M.TEL;

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "Instrumentos ópticos", sub: "o olho, lupas, microscópios e telescópios",
    body: `
      <p class="lede">Um instrumento óptico é um conjunto de poucas lentes arranjadas para que a última imagem caia onde um olho possa usá-la, maior, ou mais brilhante, ou ambos.</p>
      <p>Na figura, um telescópio recebe a luz paralela de uma estrela por uma objetiva de distância focal longa, a leva a um ponto e a envia por uma ocular de distância focal curta, de novo paralela, mas inclinada ${Math.abs(M.TEL_M)} vezes mais. Quando a estrela se desloca no céu, sua imagem se desloca oito vezes mais.</p>
      <p>Este capítulo começa pelo instrumento a que todos os outros servem, o olho, depois constrói a lupa, o microscópio composto e o telescópio a partir das lentes do Capítulo 3, e termina com o que limita todos eles: quanta luz entra e com que nitidez uma lente real consegue focalizá-la.</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telOut', look: {}, scene: 'telescope',
    fig: "Um telescópio refrator",
  },
  {
    kicker: '4.1', title: "O olho", sub: "uma lente que muda sua potência",
    body: `
      <p class="lede">O olho focaliza com dois elementos: a córnea curva, que faz cerca de dois terços do desvio, e o cristalino atrás dela. Tratado como uma única lente delgada com a retina ${M.RETINA} cm atrás (o <b>olho reduzido</b>), um olho relaxado focalizado no infinito tem potência</p>
      <div class="eq">${tex(String.raw`P = \frac{1}{${(M.RETINA / 100).toFixed(4)}\ \text{m}} = ${M.P_RELAXED.toFixed(1)}\ \text{D}`)}</div>
      <p>A distância da imagem é fixa, então, para focalizar objetos mais próximos, o olho precisa deixar o cristalino mais forte. Os músculos arredondam o cristalino: é a <b>acomodação</b>. Para focalizar no <b>ponto próximo</b> padrão de ${M.NEAR} cm, a potência precisa subir 1/${(M.NEAR / 100).toFixed(2)} m = ${M.ACCOMMODATION.toFixed(1)} di, para ${M.P_NEAR.toFixed(1)} di. Na figura, o objeto vem de longe até ${M.NEAR} cm e o cristalino engrossa para manter a imagem na retina.</p>
      <p>A faixa diminui com a idade, para cerca de 1 di aos 60 anos, e por isso os óculos de leitura chegam na meia-idade (<b>presbiopia</b>).</p>
      <p>Um olho <b>míope</b> é forte demais para o seu comprimento: não consegue focalizar além do seu <b>ponto remoto</b>. Com o ponto remoto a ${M.MYOPE.far} cm, uma lente divergente precisa fazer objetos distantes parecerem estar a ${M.MYOPE.far} cm, então <i>f</i> = ${f(M.MYOPE_F, 0)} cm e <i>P</i> = ${f(M.MYOPE_P, 1)} di. Um olho <b>hipermetrope</b> com ponto próximo a ${M.HYPER.near} cm precisa de uma lente convergente que coloque a imagem de uma página a ${M.NEAR} cm em ${M.HYPER.near} cm:</p>
      <div class="eq">${tex(String.raw`\frac{1}{f} = \frac{1}{${M.NEAR}} - \frac{1}{${M.HYPER.near}} \;\Rightarrow\; f = ${M.HYPER_F.toFixed(1)}\ \text{cm},\ P = +${M.HYPER_P.toFixed(1)}\ \text{D}`)}</div>
`,
    cam: { target: [ST.eye - 1.7, 0, 0], az: 0, el: 6, dist: 42 }, lit: 'eyeLens', look: {}, scene: 'eye',
    fig: "O olho se acomoda",
  },
  {
    kicker: '4.2', title: "A lupa", sub: "mais ângulo, não mais tamanho",
    body: `
      <p class="lede">O que define o tamanho aparente de algo é o ângulo que ele ocupa no olho. Aproximá-lo aumenta o ângulo, mas o olho não consegue focalizar mais perto que ${M.NEAR} cm. Uma lente convergente permite chegar mais perto mesmo assim.</p>
      <p>Coloque o objeto no foco da lente e os raios saem paralelos: um olho relaxado vê uma imagem virtual no infinito, ocupando o ângulo <i>h</i>/<i>f</i> em vez de <i>h</i>/${M.NEAR} cm. O <b>aumento angular</b> é</p>
      <div class="eq">${tex(String.raw`m_\theta = \frac{${M.NEAR}\ \text{cm}}{f} = \frac{${M.NEAR}}{${M.MAG.f}} = ${M.MAG_INF}`)}</div>
      <p>Mova o objeto um pouco para dentro de <i>F</i>, para ${M.MAG_SO_NEAR.toFixed(2)} cm, e a imagem virtual se aproxima para ${M.NEAR} cm, o mais perto que o olho consegue focalizar; o aumento sobe para 1 + ${M.NEAR}/<i>f</i> = ${M.MAG_NEAR}. Na figura, o objeto desliza entre ${M.MAG_SO_NEAR.toFixed(2)} e ${M.MAG.far} cm, e os raios tracejados levam a uma imagem grande e direita entre ${M.NEAR} e ${f(-M.imageAt(M.MAG.f, M.MAG.far), 0)} cm da lente, do lado do objeto. Afaste o objeto até <i>F</i> e essa imagem recua para o infinito.</p>
      <p>Uma distância focal menor amplia mais, mas lentes simples fortes distorcem muito; lupas práticas param em cerca de 10×. Além disso, duas lentes funcionam melhor.</p>
`,
    cam: { target: [ST.magnifier - 6.3, 0, 0], az: 0, el: 6, dist: 46 }, lit: 'magImage', look: {}, scene: 'magnifier',
    fig: "Uma lupa",
  },
  {
    kicker: '4.3', title: "O microscópio composto", sub: "dois estágios de ampliação",
    body: `
      <p class="lede">A <b>objetiva</b> de um microscópio, uma lente de distância focal curta, forma uma imagem real, invertida e ampliada de uma amostra colocada logo além do seu foco. A <b>ocular</b>, uma lupa, amplia essa imagem mais uma vez.</p>
      <p>Na figura, a objetiva tem <i>f</i> = ${O.fo} cm e a amostra está a ${O.so} cm, então a primeira imagem se forma em</p>
      <div class="eq">${tex(String.raw`s_i = \frac{1}{1/${O.fo} - 1/${O.so}} = ${M.MIC_SI.toFixed(0)}\ \text{cm}, \qquad m_o = -\frac{${M.MIC_SI.toFixed(0)}}{${O.so}} = ${f(M.MIC_MO, 0)}`)}</div>
      <p>A ocular (<i>f</i> = ${O.fe} cm) é posicionada com essa imagem no seu foco, a ${M.MIC_X.toFixed(1)} cm da objetiva, de modo que a luz sai paralela e a ocular acrescenta ${M.NEAR}/${O.fe} = ${M.MIC_ME}×. O total é o produto, ${f(M.MIC_M, 0)}.</p>
      <p>Num instrumento real, a primeira imagem fica a um <b>comprimento de tubo</b> <i>L</i> padrão além do foco da objetiva, o que dá</p>
      <div class="eq">${tex(String.raw`M = -\frac{L}{f_o}\cdot\frac{${M.NEAR}\ \text{cm}}{f_e} = -\frac{${M.LAB.L}}{${M.LAB.fo}}\cdot\frac{${M.NEAR}}{${M.LAB.fe}} = ${f(M.LAB_M, 0).replace('−', '-')}`)}</div>
      <p>para um tubo de ${M.LAB.L * 10} mm, uma objetiva de ${M.LAB.fo * 10} mm (marcada 40×) e uma ocular de ${M.LAB.fe * 10} mm (10×). Mais que cerca de 1000× de ampliação não revela mais detalhes: a difração (Capítulo 6) borra tudo que seja mais fino que cerca de metade do comprimento de onda da luz.</p>
`,
    cam: { target: [ST.microscope + 7.2, 0, 0], az: 0, el: 6, dist: 44 }, lit: 'micRays', look: {}, scene: 'microscope',
    fig: "Um microscópio composto",
  },
  {
    kicker: '4.4', title: "O telescópio", sub: "ampliando ângulos",
    body: `
      <p class="lede">Uma estrela está, na prática, no infinito: sua luz chega como raios paralelos, inclinados pelo ângulo θ da estrela. A objetiva de um telescópio os leva a um ponto no seu plano focal, a uma distância <i>f</i><sub>o</sub> tg θ do eixo.</p>
      <p>A ocular compartilha esse plano focal (o tubo tem comprimento <i>f</i><sub>o</sub> + <i>f</i><sub>e</sub>), então a luz sai dela paralela de novo, num novo ângulo θ′ com tg θ′ = (<i>f</i><sub>o</sub>/<i>f</i><sub>e</sub>) tg θ. O aumento angular é</p>
      <div class="eq">${tex(String.raw`M = -\frac{f_o}{f_e} = -\frac{${T.fo}}{${T.fe}} = ${f(M.TEL_M, 0).replace('−', '-')}`)}</div>
      <p>O sinal de menos: um telescópio <b>kepleriano</b>, de duas lentes convergentes, mostra o céu de cabeça para baixo. Na figura, a estrela se desloca entre ${f(T.lo)}° e ${f(T.hi)}°, e a luz que sai varia entre ${f(M.telOut(T.hi))}° e ${f(M.telOut(T.lo))}°. Um telescópio <b>galileano</b> usa uma ocular divergente colocada antes do foco, dando uma imagem direita, como nos binóculos de teatro.</p>
      <p>Um pequeno refrator com objetiva de ${M.SCOPE.fo} mm e ocular de ${M.SCOPE.fe} mm amplia ${M.SCOPE_M}×: a Lua cheia, com cerca de ${M.MOON}° de diâmetro, ocupa ${(M.MOON * M.SCOPE_M).toFixed(0)}° do campo de visão. A ampliação, porém, não é o mais importante. A principal função de um telescópio é coletar luz, o que cresce com a área da objetiva, e resolver detalhes, o que cresce com seu diâmetro (Capítulo 6).</p>
`,
    cam: { target: [ST.telescope + 6.8, 0, 0], az: 0, el: 6, dist: 54 }, lit: 'telImage', look: {}, scene: 'telescope',
    fig: "Um telescópio refrator",
  },
  {
    kicker: '4.5', title: "Aberturas e aberrações", sub: "números f e por que uma lente só não basta",
    body: `
      <p class="lede">Um <b>diafragma</b>, a íris de uma objetiva de câmera ou a pupila do olho, limita o feixe de raios que uma lente aceita. Seu diâmetro <i>D</i> define o <b>número f</b>:</p>
      <div class="eq">${tex(String.raw`N = \frac{f}{D}`)}</div>
      <p>A luz que chega a cada ponto da imagem é proporcional à área do diafragma sobre a área da imagem, ou seja, a <i>D</i>²/<i>f</i>², isto é, a 1/<i>N</i>². Os diafragmas de câmera avançam de √2 em √2: ${M.STOPS.map(n => `<i>f</i>/${n}`).join(', ')}. Cada passo reduz a luz à metade; de <i>f</i>/2.8 para <i>f</i>/4 a reduz por (4/2.8)² = ${M.lightRatio(2.8, 4).toFixed(2)}. Uma abertura menor também dá maior profundidade de campo, pois os cones de luz são mais estreitos.</p>
      <p>Uma lente real tem <b>aberrações</b>. Seus raios das bordas focalizam antes dos raios do centro (aberração esférica, como no espelho do Capítulo 2), e ela dispersa a luz. Uma única lente de vidro flint do Capítulo 1, com <i>f</i> = ${M.AP.f} cm em luz amarela, focaliza a luz azul em</p>
      <div class="eq">${tex(String.raw`f_F = f_d\,\frac{n_d - 1}{n_F - 1} = ${M.F_BLUE.toFixed(2)}\ \text{cm}`)}</div>
      <p>e a vermelha em ${M.F_RED.toFixed(2)} cm, ${(M.LCA * 10).toFixed(1)} mm de distância: é a <b>aberração cromática</b>, franjas coloridas em volta de cada borda. Na figura, o diafragma abre e fecha; os focos coloridos ficam no lugar, mas o borrão entre eles cresce com <i>D</i>. A solução é o <b>dubleto acromático</b>, uma lente convergente de vidro crown colada a uma divergente mais fraca de vidro flint, cujas dispersões se cancelam em dois comprimentos de onda. Chester Moor Hall fez o primeiro na década de 1730; John Dollond o patenteou em 1758.</p>
`,
    cam: { target: [ST.aperture + 6, 0, 0], az: 0, el: 6, dist: 34 }, lit: 'stop', look: {}, scene: 'aperture',
    fig: "Um diafragma e a aberração cromática",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const cm = x => `${f(x)} cm`, deg = x => `${f(x, 2)}°`;
const fx = (s, k, fn) => fn(M.T(s, k));
export const PLATES = {
  globe: { text: `O olho, desenhado como olho reduzido: uma lente com a retina ${M.RETINA} cm atrás dela.`, facts: () => [["da lente à retina", cm(M.RETINA)]] },
  retina: { text: "A retina, a camada sensível à luz no fundo do olho. A imagem precisa cair nela para ficar nítida.", facts: () => [["distância da imagem", cm(M.RETINA)]] },
  eyeLens: { text: "A potência de focalização do olho, córnea e cristalino juntos. Seus músculos arredondam o cristalino para somar potência para objetos próximos.", facts: s => fx(s, 'eye', c => { const V = M.eyeV(c); return [['object', Number.isFinite(M.eyeS(V)) ? cm(M.eyeS(V)) : "bem longe"], ['power', `${(M.P_RELAXED + V).toFixed(1)} D`]]; }) },
  eyeRays: { text: "Raios de um ponto bem à frente. Quanto mais perto o ponto, mais eles se espalham ao chegar, e mais a lente precisa desviá-los.", facts: s => fx(s, 'eye', c => [["abertura do feixe (vergência)", `${M.eyeV(c).toFixed(2)} D`]]) },
  magLens: { text: `Uma lupa, f = +${M.MAG.f} cm.`, facts: () => [['f', cm(M.MAG.f)], ["imagem em ∞", `${M.MAG_INF}×`], ["imagem a 25 cm", `${M.MAG_NEAR}×`]] },
  magObject: { text: `O objeto, com ${M.MAG.h} cm de altura, deslizando entre F e ${M.MAG_SO_NEAR.toFixed(2)} cm.`, facts: s => fx(s, 'magnifier', c => [["<i>s</i><sub>o</sub>", cm(M.magSo(c))]]) },
  magImage: { text: "A imagem virtual: direita, ampliada e distante o bastante para o olho focalizar.", facts: s => fx(s, 'magnifier', c => { const so = M.magSo(c), si = M.imageAt(M.MAG.f, so); return [["<i>s</i><sub>i</sub>", Math.abs(si) > 1e4 ? '∞' : cm(si)], ["aumento angular", `${(M.NEAR / M.MAG.f + (Math.abs(si) > 1e4 ? 0 : M.NEAR / Math.abs(si))).toFixed(2)}×`]]; }) },
  magRays: { text: "Dois raios da ponta: um paralelo ao eixo, saindo pelo F distante; um pelo centro, em linha reta. Prolongados para trás, eles se encontram na imagem virtual.", facts: () => [] },
  objective: { text: `A objetiva, f = ${O.fo} cm. Ela forma uma imagem real, invertida e ampliada da amostra.`, facts: () => [["<i>f</i><sub>o</sub>", cm(O.fo)], ["<i>m</i><sub>o</sub>", f(M.MIC_MO, 0)]] },
  eyepiece: { text: `A ocular, f = ${O.fe} cm, a ${M.MIC_X.toFixed(1)} cm da objetiva: uma lupa para a primeira imagem.`, facts: () => [["<i>f</i><sub>e</sub>", cm(O.fe)], ["<i>m</i><sub>e</sub>", `${M.MIC_ME}×`]] },
  specimen: { text: `A amostra, a ${O.so} cm à frente da objetiva, logo além do seu foco.`, facts: () => [["<i>s</i><sub>o</sub>", cm(O.so)]] },
  micImage: { text: "A primeira imagem, real, no foco da ocular.", facts: () => [['at', cm(M.MIC_SI)], ['size', `${Math.abs(M.MIC_MO)}× a amostra, invertida`]] },
  micRays: { text: "Três raios do topo da amostra. Eles se cruzam na primeira imagem e saem da ocular paralelos, para um olho relaxado.", facts: () => [['total', `${f(M.MIC_M, 0)}×`]] },
  telObjective: { text: `A objetiva, f = ${T.fo} cm.`, facts: () => [["<i>f</i><sub>o</sub>", cm(T.fo)]] },
  telEyepiece: { text: `A ocular, f = ${T.fe} cm, a ${T.fo + T.fe} cm atrás da objetiva.`, facts: () => [["<i>f</i><sub>e</sub>", cm(T.fe)], ['M', f(M.TEL_M, 0)]] },
  telImage: { text: "A imagem da estrela, um ponto no plano focal que as duas lentes compartilham.", facts: s => fx(s, 'telescope', c => [['height', cm(T.fo * Math.tan(M.telA(c) * Math.PI / 180))]]) },
  telIn: { text: "Luz paralela de uma estrela distante, chegando num pequeno ângulo.", facts: s => fx(s, 'telescope', c => [['θ', deg(M.telA(c))]]) },
  telOut: { text: "A luz que sai da ocular, paralela de novo num ângulo maior do outro lado do eixo: a imagem é invertida.", facts: s => fx(s, 'telescope', c => [['θ′', deg(-M.telOut(M.telA(c)))], ["tg θ′ / tg θ", f(M.TEL_M, 0)]]) },
  apLens: { text: `Uma única lente de vidro flint denso, f = ${M.AP.f} cm em luz amarela.`, facts: () => [["f (azul)", cm(M.F_BLUE)], ["f (vermelho)", cm(M.F_RED)]] },
  stop: { text: "O diafragma. Abri-lo até o diâmetro D deixa entrar luz proporcional a D², ou seja, a 1/N².", facts: s => fx(s, 'aperture', c => { const D = M.apD(c); return [['D', cm(D)], ['N', `f/${M.fNumber(D).toFixed(1)}`]]; }) },
  apRed: { text: "Luz vermelha. O vidro a desvia menos, então ela focaliza mais longe.", facts: () => [['focus', cm(M.F_RED)]] },
  apBlue: { text: "Luz azul. O vidro a desvia mais, então ela focaliza mais perto.", facts: () => [['focus', cm(M.F_BLUE)], ["vermelho − azul", cm(M.LCA)]] },
};
