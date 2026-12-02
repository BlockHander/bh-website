// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const k = x => Math.round(x).toLocaleString('en-US');
const F = (x, n = 1) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const A = Object.fromEntries(M.AGES.map(a => [a.key, a]));
const EV = Object.fromEntries(M.EVENTS);

export const PAGES = [
  {
    kicker: "Capítulo 4", title: "A história da Terra", sub: "como ler a idade das rochas e 4.5 bilhões de anos de mudança",
    body: `      <p class="lede">A Terra tem cerca de ${M.EARTH_AGE} bilhões de anos. Ninguém estava lá para ver sua formação, então como sabemos? As rochas marcam o tempo: alguns dos átomos presos nelas decaem a uma taxa constante e conhecida, como a areia que escorre numa ampulheta.</p>
      <p>A figura mostra esse relógio. Uma bandeja contém 100 átomos radioativos “pais” (vermelhos). Cada um decai em um átomo “filho” (azul) num momento aleatório, mas, em média, metade deles desaparece depois de uma <b>meia-vida</b>, metade do que resta depois da seguinte, e assim por diante. Conte os pais e os filhos numa rocha e você pode ler há quanto tempo ela se formou.</p>
      <p>Este capítulo usa esse relógio para datar a Terra e o Sistema Solar, para mostrar que o assoalho oceânico é jovem enquanto partes dos continentes são antigas, para apresentar a escala de tempo geológico e para traçar como a vida e o planeta mudaram um ao outro.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'parent', look: {}, scene: 'decay',
    fig: "Átomos decaindo",
  },
  {
    kicker: '4.1', title: "Datação radiométrica", sub: "o decaimento radioativo como relógio",
    body: `      <p class="lede">Um isótopo radioativo <b>pai</b> decai em um isótopo estável <b>filho</b>. Ninguém pode dizer quando um único átomo vai decair, mas um grande número deles decai a uma taxa constante e previsível, definida pela <b>meia-vida</b>: o tempo para que metade dos átomos pais decaia. Calor, pressão e química não a alteram.</p>
      <table class="data">
        <tr><th>pai</th><th>filho</th><th>meia-vida</th></tr>
        ${M.ISOTOPES.map(([p, d, t, u]) => `<tr><td>${p}</td><td>${d}</td><td>${t.toLocaleString('en-US')} ${u}</td></tr>`).join('')}
      </table>
      <p>Depois de <i>n</i> meias-vidas, a fração de pai que resta é ${tex.inline(String.raw`(1/2)^n`)}: metade, um quarto, um oitavo. <b>A figura</b> roda ${M.DECAY.halves} meias-vidas com ${M.DECAY.n} átomos; as contagens oscilam em torno da curva suave porque cada átomo decai ao acaso.</p>
      <p><b>Lendo o relógio.</b> Quando um mineral cristaliza, ele aprisiona átomos pais mas (nos minerais certos) nenhum filho. Dali em diante, todo átomo filho nele já foi um pai. Se uma rocha tem 3 átomos filhos para cada pai, resta um quarto do pai original: ${tex.inline(String.raw`(1/2)^2`)}, então passaram-se ${EX1n()} meias-vidas. Em geral,</p>
      <div class="eq">${tex(String.raw`t = T_{1/2} \times \log_2\!\left(1 + \frac{D}{P}\right)`)}</div>
      <p><b>Exemplo</b> (hipotético). Um zircão tem 1 átomo de chumbo-206 para cada 7 de urânio-238: ${tex.inline(String.raw`t = ${M.EX2.T} \times \log_2(8/7) \approx ${F(M.EX2_AGE, 2)}`)} bilhões de anos.</p>
      <p>Cada isótopo serve a uma faixa de idades: urânio para as rochas mais antigas, potássio–argônio para camadas vulcânicas e carbono-14 para o que já foi vivo, até cerca de 50,000 anos. Os geólogos conferem um método com outro e com a ordem das camadas de rocha.</p>`,
    cam: { target: [ST.decay - 0.6, -0.6, 0], az: 0, el: 22, dist: 36 }, lit: 'halving', look: {}, scene: 'decay',
    fig: "Meias-vidas",
  },
  {
    kicker: '4.2', title: "A idade da Terra", sub: "datada a partir de meteoritos, da Lua e de cristais antigos",
    body: `      <p class="lede">A superfície da Terra é constantemente refeita, então nenhuma rocha sobrevive desde o seu nascimento. A idade do planeta vem do restante do Sistema Solar, que se formou ao mesmo tempo, e das partes mais antigas da Terra que restam.</p>
      <p><b>A figura</b> mostra a coisa datada mais antiga de cada lugar (bilhões de anos):</p>
      <table class="data">
        ${M.AGES.map(a => `<tr><td>${a.what}</td><td>${a.age}</td></tr>`).join('')}
      </table>
      <p><b>Os meteoritos</b> são entulho que sobrou do nascimento do Sistema Solar, nunca fundido nem reciclado. Seus grãos mais antigos têm ${A.cai.age} bilhões de anos, e os isótopos de chumbo em meteoritos e em rochas da Terra dão a idade da Terra: ${M.EARTH_AGE} ± ${M.EARTH_ERR} bilhões de anos. Clair Patterson obteve esse número pela primeira vez em 1956.</p>
      <p><b>A Lua e Marte</b> não têm tectônica de placas e a Lua não tem clima, então suas superfícies conservam rochas e crateras antigas do início do Sistema Solar, quando os impactos eram muito mais comuns. As amostras da Apollo chegam a ${A.moon.age} bilhões de anos.</p>
      <p><b>Na Terra</b>, a rocha mais antiga, o Gnaisse Acasta, tem ${A.acasta.age} bilhões de anos, mas minúsculos cristais de zircão em rochas mais jovens da Austrália têm ${A.zircon.age} bilhões de anos. A química deles sugere que já havia água líquida naquela época.</p>
      <p><b>Por que tão pouco da Terra é tão antigo:</b> a tectônica de placas leva o assoalho oceânico para dentro do manto, e o intemperismo e a erosão desgastam a rocha e a reconstroem, então a maior parte da superfície da Terra é muito mais jovem que o planeta. O assoalho oceânico nunca tem mais de cerca de ${M.OLDEST_FLOOR} milhões de anos (página 4.3).</p>`,
    cam: { target: [ST.age, 0.4, 0], az: 0, el: 6, dist: 34 }, lit: 'earth', look: {}, scene: 'age',
    fig: "As coisas mais antigas, datadas",
  },
  {
    kicker: '4.3', title: "Assoalho oceânico jovem, continentes antigos", sub: "idades das rochas como evidência da tectônica de placas",
    body: `      <p class="lede">Datar rochas pelo globo mostra um padrão. O assoalho oceânico é mais jovem nas dorsais meso-oceânicas e fica cada vez mais velho, do mesmo modo nos dois lados, em direção aos continentes. Em nenhum lugar ele tem mais de cerca de ${M.OLDEST_FLOOR} milhões de anos. Os continentes, porém, guardam rochas de até 4 bilhões de anos.</p>
      <p><b>A figura.</b> A crosta nova se forma na dorsal (vermelha) e é levada para longe dos dois lados, como duas esteiras. A idade de um testemunho de sondagem cresce com a distância até a dorsal. Com uma taxa de expansão de ${M.FLOOR.halfRate} cm por ano em cada lado (hipotética),</p>
      <div class="eq">${tex(String.raw`t = \frac{d}{v} = \frac{${k(M.EDGE_KM)}\ \text{km} \times 10^5\ \text{cm/km}}{${M.FLOOR.halfRate}\ \text{cm/yr}} \approx ${F(M.EDGE_AGE)}\ \text{million years}`)}</div>
      <p>para uma crosta a ${k(M.EDGE_KM)} km da dorsal. Idades que crescem de modo uniforme com a distância significam que o fundo do mar se expandiu a uma taxa constante.</p>
      <p><b>Por que a diferença?</b> A crosta oceânica é de basalto denso. Onde encontra outra placa, ela afunda de volta no manto numa zona de subducção, então o assoalho oceânico velho está sempre sendo destruído. A crosta continental é mais espessa e mais leve, flutuante demais para afundar, então sobrevive, e pedaços de crosta muito antiga (crátons) ficam no coração dos continentes.</p>
      <p>Junto com as faixas magnéticas em imagem de espelho de cada lado das dorsais e com o sedimento que fica mais espesso longe delas, essas idades foram uma evidência-chave da tectônica de placas na década de 1960 (capítulo 5).</p>`,
    cam: { target: [ST.seafloor + 0.8, 0, 0], az: 14, el: 16, dist: 33 }, lit: 'drill', look: {}, scene: 'seafloor',
    fig: "O assoalho oceânico envelhecendo ao se afastar de uma dorsal",
  },
  {
    kicker: '4.4', title: "Tempo profundo", sub: "a escala de tempo geológico num relógio de 24 horas",
    body: `      <p class="lede">Os geólogos dividem a história da Terra em <b>éons</b>, depois eras, períodos e épocas, marcados sobretudo por mudanças nas rochas e nos fósseis que elas contêm, e datados por métodos radiométricos.</p>
      <table class="data">
        <tr><th>éon</th><th>bilhões de anos atrás</th></tr>
        ${M.EONS.map(e => `<tr><td>${e.name}</td><td>${e.from}–${e.to}</td></tr>`).join('')}
      </table>
      <p><b>A figura</b> espreme todos os ${M.EARTH_AGE} bilhões de anos num único dia, então cada hora vale cerca de ${k(M.MYR_PER_HOUR)} milhões de anos:</p>
      <table class="data">
        <tr><th>evento</th><th>hora no relógio</th></tr>
        ${M.EVENTS.slice(1).map(([n, ga]) => `<tr><td>${n}</td><td>${M.hm(M.clockH(ga))}</td></tr>`).join('')}
      </table>
      <p>Durante a maior parte do dia, a vida foi de células únicas. Os animais só aparecem por volta das 9 da noite, os dinossauros se extinguem cerca de ${Math.round(60 * (24 - M.clockH(EV['dinosaurs die out'])))} minutos antes da meia-noite, e nossa espécie chega nos últimos ${F(M.HUMAN_S)} segundos.</p>
      <p>O Fanerozoico (“vida visível”) é dividido por extinções em massa, como a do fim do Permiano, há ${EV['end-Permian extinction'] * 1000} milhões de anos, quando a maioria das espécies do mar desapareceu, e o impacto do asteroide há ${EV['dinosaurs die out'] * 1000} milhões de anos que acabou com os dinossauros.</p>`,
    cam: { target: [ST.clock, 0, 0], az: 0, el: 6, dist: 38 }, lit: 'hand', look: {}, scene: 'clock',
    fig: "A história da Terra num dia",
  },
  {
    kicker: '4.5', title: "A vida e a Terra mudam juntas", sub: "como os seres vivos refizeram o ar, os oceanos e a terra",
    body: `      <p class="lede">A vida não apenas se adaptou à Terra; ela a mudou, e essas mudanças moldaram o que veio depois. Os geólogos chamam isso de <b>coevolução</b> dos sistemas da Terra e da vida.</p>
      <p><b>Oxigênio.</b> O ar da Terra primitiva quase não tinha oxigênio livre. As cianobactérias, células únicas que fazem fotossíntese, já liberavam oxigênio há pelo menos ${M.GOE[0]} bilhões de anos, e seus tapetes em camadas deixaram fósseis chamados <b>estromatólitos</b>, alguns com cerca de ${M.STROMATOLITE} bilhões de anos. No início, o oxigênio foi consumido enferrujando o ferro dissolvido, que se depositou como <b>formações ferríferas bandadas</b>. Entre cerca de ${M.GOE[0]} e ${M.GOE[1]} bilhões de anos atrás, o oxigênio começou a se acumular no ar: o <b>Grande Evento de Oxidação</b>. <b>A figura</b> traça a subida (esquemática: os níveis exatos são discutidos); hoje o ar tem ${M.O2_NOW}% de oxigênio.</p>
      <p><b>O que veio depois.</b> O oxigênio permitiu a formação do ozônio no alto da atmosfera, protegendo a superfície da luz ultravioleta; tornou possíveis as células de grande demanda de energia dos animais, que se diversificaram rapidamente na explosão cambriana, há cerca de ${EV['Cambrian explosion'] * 1000} milhões de anos.</p>
      <p><b>As plantas em terra</b>, desde cerca de ${EV['plants on land'] * 1000} milhões de anos atrás, mudaram a própria terra: as raízes quebraram a rocha em <b>solo</b>, desaceleraram a erosão e mudaram o modo como os rios correm, e a expansão das florestas retirou dióxido de carbono do ar, esfriando o clima. Seus restos soterrados viraram carvão.</p>
      <p>A retroalimentação funciona nos dois sentidos hoje: os recifes de calcário construídos pelos corais, o carbono armazenado nos solos e o oxigênio que respiramos são todos feitos pela vida, e as mudanças no clima e na química do oceano, por sua vez, decidem quais seres vivos prosperam.</p>`,
    cam: { target: [ST.oxygen, -0.2, 0], az: 0, el: 4, dist: 28 }, lit: 'o2', look: {}, scene: 'oxygen',
    fig: "O oxigênio no ar ao longo do tempo",
  },
];
function EX1n() { return Math.round(Math.log2(1 + M.EX1.dp)); }

export const PLATES = {
  // 4.1
  tray: { text: "Cem átomos de um isótopo radioativo. A figura passa por quatro meias-vidas e depois recomeça.", facts: s => { const n = M.halvesAt(s.c); return [['half-lives', F(n, 2)], ["pais restantes", `${M.parentsAt(n)}`]]; } },
  parent: { text: "Átomos pais: núcleos instáveis que vão decair. Cada um tem a mesma chance de decair a qualquer momento.", facts: s => [['left', `${M.parentsAt(M.halvesAt(s.c))} of ${M.DECAY.n}`]] },
  daughter: { text: "Átomos filhos: o produto estável. Numa rocha fechada, eles se acumulam enquanto o pai desaparece.", facts: s => [['made', `${M.DECAY.n - M.parentsAt(M.halvesAt(s.c))}`]] },
  halving: { text: "A fração de pai que resta cai pela metade a cada meia-vida: (1/2)ⁿ.", facts: () => [['1', '50%'], ['2', '25%'], ['3', '12.5%'], ['4', '6.25%']].map(([n, p]) => [`after ${n}`, p]) },
  // 4.2
  ...Object.fromEntries(M.AGES.map(a => [a.key, { text: `${a.what[0].toUpperCase() + a.what.slice(1)}.`, facts: () => [['age', `${a.age} bilhões de anos`], ['from', a.where]] }])),
  // 4.3
  crust: { text: "Crosta oceânica, afastando-se da dorsal para os dois lados. As faixas são degraus iguais de idade.", facts: () => [['spreading', `${M.FLOOR.halfRate} cm/ano de cada lado`]] },
  ridge: { text: "Uma dorsal meso-oceânica, onde a crosta nova se forma: o assoalho oceânico mais jovem.", facts: () => [['age', '0']] },
  sea: { text: "O oceano acima. A crosta mais velha esfriou e encolheu, então o mar é mais profundo sobre ela.", facts: () => [] },
  cont: { text: "Crosta continental: granito espesso e leve, que flutua alto e resiste à subducção.", facts: () => [["rocha mais antiga", `${A.acasta.age} bilhões de anos`]] },
  drill: { text: "Um testemunho de sondagem do fundo do mar. O basalto na sua base dá a idade da crosta.", facts: s => { const km = M.probeKm(s.c); return [["da dorsal", `${k(km)} km`], ['age', `${F(M.ageAt(km))} milhões de anos`]]; } },
  // 4.4
  ...Object.fromEntries(M.EONS.map(e => [e.key, { text: `O éon ${e.name}.`, facts: () => [['from', `${e.from} bilhões de anos atrás`], ['to', `${e.to || 'today'}${e.to ? " bilhões de anos atrás" : ''}`], ["no relógio", `${M.hm(M.clockH(e.from))} to ${M.hm(M.clockH(e.to))}`]] }])),
  events: { text: "Marcos da história da Terra, colocados segundo sua idade.", facts: () => M.EVENTS.slice(1).map(([n, ga]) => [n, M.hm(M.clockH(ga))]) },
  hand: { text: "O ponteiro vai da formação da Terra à meia-noite até hoje na meia-noite seguinte.", facts: s => { const h = M.clockNow(s.c); return [['time', M.hm(h)], ["bilhões de anos atrás", F(M.EARTH_AGE * (1 - h / 24), 2)]]; } },
  // 4.5
  o2: { text: "O oxigênio na atmosfera, como parcela dos 20.95% de hoje. Um esquema: as reconstruções publicadas divergem, sobretudo entre 2 e 0.6 bilhão de anos atrás.", facts: s => { const g = M.oxyGa(s.c); return [["bilhões de anos atrás", F(g, 2)], ['oxygen', `${Math.round(100 * M.o2At(g))}% de hoje`]]; } },
  goe: { text: "O Grande Evento de Oxidação: o oxigênio produzido pelas cianobactérias finalmente superou o que as rochas e o ferro dissolvido conseguiam absorver.", facts: () => [['when', `${M.GOE[0]}–${M.GOE[1]} bilhões de anos atrás`]] },
  life: { text: "Marcos da história da vida que mudaram o planeta.", facts: () => [['stromatolites', `${M.STROMATOLITE} bilhões de anos atrás`], ['plants on land', `${EV['plants on land'] * 1000} milhões de anos atrás`]] },
};
