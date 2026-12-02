// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f = (x, n = 2) => (x < -1e-9 ? '−' : '') + Math.abs(x).toFixed(n);
const big = x => Math.round(x).toLocaleString('en-US');
const nm = m => f(m * 1e9, 0);

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Observando as células", sub: "microscópios, resolução e fracionamento",
    body: `
      <p class="lede">Quase tudo o que uma célula faz acontece em uma escala pequena demais para ser vista. A biologia celular é, antes de tudo, a história dos instrumentos que permitiram olhar.</p>
      <p>Robert Hooke deu o nome de “células” aos compartimentos da cortiça em 1665. Antonie van Leeuwenhoek viu bactérias vivas poucos anos depois, com uma única lente. Em 1839, Matthias Schleiden e Theodor Schwann concluíram que todas as plantas e animais são feitos de células, e em 1855 Rudolf Virchow acrescentou que toda célula vem de outra célula.</p>
      <p>Este capítulo trata de como as células são vistas e desmontadas: qual é o tamanho das coisas dentro de uma célula, por que um microscópio óptico não mostra nada muito menor que um quinto de micrômetro, como marcadores fluorescentes iluminam um só tipo de proteína, como os elétrons superam o limite e como uma centrífuga separa por tamanho as partes de uma célula rompida.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: -8, el: 8, dist: 31 }, lit: 'things', look: {}, scene: 'scale',
    fig: "De uma membrana a um óvulo",
  },
  {
    kicker: '1.1', title: "A escala das células", sub: "de nanômetros a micrômetros",
    body: `
      <p class="lede">As células e o que há dentro delas abrangem cinco potências de dez. Uma régua que dá a mesma largura a cada potência de dez, uma <b>escala logarítmica</b>, é o único jeito de colocá-las lado a lado.</p>
      <table class="data">
        <tr><th>coisa</th><th>tamanho típico</th><th></th></tr>
        ${M.THINGS.map(t => `<tr><td>${t.name}</td><td>${M.fmtSize(t.size)}</td><td>${t.note}</td></tr>`).join('')}
      </table>
      <p>As unidades: 1 milímetro (mm) = 1,000 micrômetros (µm), e 1 µm = 1,000 nanômetros (nm). Cerca de ${big(M.RBC_PER_MM)} glóbulos vermelhos postos lado a lado cobrem um milímetro.</p>
      <p>Cada instrumento tem um menor detalhe que consegue separar, sua <b>resolução</b>. As barras abaixo da régua os mostram: o olho nu cerca de ${M.fmtSize(M.LIMITS[0][1])}, o microscópio óptico cerca de ${M.fmtSize(M.LIMITS[1][1])}, o microscópio eletrônico cerca de ${M.fmtSize(M.LIMITS[2][1])} em um corte biológico. Assim, um microscópio óptico mostra células, núcleos e as organelas maiores, enquanto ribossomos, membranas e vírus exigem elétrons.</p>
      <p>A maioria das células é pequena por um motivo: tudo o que uma célula absorve ou elimina atravessa sua superfície, e o volume cresce mais depressa que a superfície. As bactérias têm alguns micrômetros de comprimento; a maioria das células animais tem de 10 a 30 µm de diâmetro.</p>`,
    cam: { target: [ST.scale, 0.3, 0], az: 0, el: 3, dist: 29 }, lit: 'things', look: {}, scene: 'scale',
    fig: "Uma régua logarítmica de células",
  },
  {
    kicker: '1.2', title: "O limite do microscópio óptico", sub: "difração e resolução",
    body: `
      <p class="lede">Uma lente não consegue focalizar a luz em um ponto. A luz que passa pela abertura circular da lente se espalha por difração, e por isso cada ponto de uma amostra forma a imagem de um pequeno disco brilhante com anéis fracos em volta, um <b>padrão de Airy</b>.</p>
      <p>Dois pontos só podem ser distinguidos enquanto seus discos não se sobrepõem demais. A regra usual, o <b>critério de Rayleigh</b>, toma como limite o ponto em que o centro de um disco cai sobre o primeiro anel escuro do outro:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61\,\lambda}{\mathrm{NA}}, \qquad \mathrm{NA} = n \sin\theta`)}</div>
      <p>em que λ é o comprimento de onda e NA a <b>abertura numérica</b> da lente: o índice de refração <i>n</i> entre a lente e a amostra vezes o seno do semiângulo θ do cone de luz que a lente recolhe. Uma boa objetiva de imersão em óleo (óleo, <i>n</i> = ${M.RES.oil}) chega a NA = ${M.RES.NA}. Para luz verde de ${nm(M.RES.lambda)} nm:</p>
      <div class="eq">${tex(String.raw`d = \frac{0.61 \times ${nm(M.RES.lambda)}\ \text{nm}}{${M.RES.NA}} \approx ${nm(M.D_LIMIT)}\ \text{nm}`)}</div>
      <p>Uma lente seca (ar, NA ${0.95}) dá ${nm(M.D_DRY)} nm. Na figura, os dois pontos deslizam um em direção ao outro: na distância de Rayleigh, a imagem somada (vermelha) ainda tem uma queda de ${f(M.DIP_RAYLEIGH * 100, 0)}% entre seus dois picos; mais perto, a queda desaparece e os dois pontos são vistos como um só.</p>
      <p>A ampliação não resolve isso. Uma imagem maior de um borrão é um borrão maior: “ampliação vazia”. Só um comprimento de onda menor ou uma abertura maior reduz <i>d</i>. Os métodos de superresolução (STED, PALM, STORM, premiados com o Nobel de Química de 2014) contornam o limite ligando e desligando moléculas fluorescentes de modo que vizinhas nunca brilhem ao mesmo tempo.</p>`,
    cam: { target: [ST.res, 0, 0], az: 0, el: 3, dist: 27 }, lit: 'airySum', look: {}, scene: 'res',
    fig: "Dois pontos, resolvidos e não resolvidos",
  },
  {
    kicker: '1.3', title: "Fluorescência", sub: "iluminando um só tipo de molécula",
    body: `
      <p class="lede">Uma molécula fluorescente absorve luz de uma cor e, alguns nanossegundos depois, emite luz de comprimento de onda maior. Ver apenas a cor emitida mostra onde está essa molécula, contra um fundo escuro.</p>
      <p>A proteína fluorescente verde (GFP), da água-viva <i>Aequorea victoria</i>, tornou isso rotina. Seu gene pode ser fundido ao gene de qualquer proteína, de modo que uma célula viva produz sua própria cópia marcada. A forma comum, a EGFP, absorve melhor em ${M.FLUOR.ex} nm (azul) e emite melhor em ${M.FLUOR.em} nm (verde). Osamu Shimomura, Martin Chalfie e Roger Tsien dividiram por ela o Prêmio Nobel de Química de 2008.</p>
      <p>O fóton emitido tem menos energia que o absorvido, porque parte dela se perde enquanto a molécula relaxa nesse intervalo. Com <i>E</i> = <i>hc</i>/λ e <i>hc</i> = ${M.HC} eV·nm:</p>
      <div class="eq">${tex(String.raw`E_{${M.FLUOR.ex}} = \frac{${M.HC}}{${M.FLUOR.ex}} = ${f(M.eV(M.FLUOR.ex))}\ \text{eV}, \qquad E_{${M.FLUOR.em}} = ${f(M.eV(M.FLUOR.em))}\ \text{eV}`)}</div>
      <p>A diferença de ${M.STOKES} nm entre os picos é o <b>deslocamento de Stokes</b>. É ele que permite ao microscópio separar as duas cores: um cubo de filtros deixa passar ${M.FILTER.ex.join('–')} nm até a amostra e só ${M.FILTER.em.join('–')} nm de volta ao olho ou à câmera, por meio de um espelho que reflete abaixo de ${M.FILTER.mirror} nm e deixa passar acima.</p>
      <p>Um microscópio <b>confocal</b> acrescenta um pequeno orifício que bloqueia a luz de cima e de baixo do plano focal, de modo que pode tomar cortes ópticos de uma célula espessa e empilhá-los em 3D. Anticorpos com corantes fluorescentes (imunofluorescência) marcam proteínas em células fixadas da mesma maneira.</p>`,
    cam: { target: [ST.fluor, 0, 0], az: 0, el: 3, dist: 26 }, lit: 'emit', look: {}, scene: 'fluor',
    fig: "Os espectros da GFP e o cubo de filtros",
  },
  {
    kicker: '1.4', title: "O microscópio eletrônico", sub: "um comprimento de onda menor",
    body: `
      <p class="lede">Os elétrons se comportam como ondas, com comprimento de onda de de Broglie λ = <i>h</i>/<i>p</i>. Acelerados por uma voltagem alta, seu comprimento de onda é milhares de vezes menor que o da luz.</p>
      <p>Um elétron acelerado por uma voltagem <i>V</i> tem momento dado por sua energia cinética <i>eV</i>; a 100 kV ele vai a cerca de metade da velocidade da luz, de modo que se inclui um pequeno termo relativístico:</p>
      <div class="eq">${tex(String.raw`\lambda = \frac{h}{\sqrt{2 m_e e V\left(1 + \frac{eV}{2 m_e c^2}\right)}} = ${f(M.L100 * 1e12)}\ \text{pm at } ${M.EM.kV}\ \text{kV}`)}</div>
      <p>(Sem a correção, ${f(M.L100C * 1e12)} pm.) Isso é cerca de ${big(M.RATIO / 1000)},000 vezes menor que a luz de ${nm(M.RES.lambda)} nm. As lentes de elétrons são bobinas cujos campos magnéticos desviam o feixe, e são bem menos perfeitas que o vidro, de modo que suas aberturas são minúsculas. Um microscópio eletrônico de transmissão real resolve cerca de ${f(M.EM_RES * 1e9, 1)} nm em um corte biológico: mil vezes melhor que a luz, não cem mil.</p>
      <table class="data">
        <tr><th>método</th><th>o que mostra</th></tr>
        <tr><td>ME de transmissão (MET)</td><td>elétrons atravessando um corte fino, de 50–100 nm de espessura, corado com metais pesados (ósmio, urânio, chumbo)</td></tr>
        <tr><td>ME de varredura (MEV)</td><td>elétrons espalhados por uma superfície revestida de metal: superfícies com aparência 3D</td></tr>
        <tr><td>crio-ME</td><td>moléculas não coradas congeladas em gelo fino; milhares de imagens combinadas em um mapa 3D (Prêmio Nobel de 2017)</td></tr>
      </table>
      <p>A coluna é mantida sob vácuo, já que o ar espalharia o feixe, e por isso as amostras precisam ser fixadas ou congeladas: o microscópio eletrônico não vê células vivas. Os melhores mapas de crio-ME chegam hoje a cerca de ${f(M.CRYO_RES * 1e10, 1)} Å, o bastante para situar átomos isolados.</p>`,
    cam: { target: [ST.em, 0, 0], az: -14, el: 6, dist: 24 }, lit: 'beam', look: {}, scene: 'em',
    fig: "Um microscópio eletrônico de transmissão",
  },
  {
    kicker: '1.5', title: "Desmontando as células", sub: "centrifugação diferencial",
    body: `
      <p class="lede">Para descobrir o que uma organela faz, purifique-a. As células são rompidas (homogeneizadas) em uma solução açucarada tamponada, e uma centrífuga separa os pedaços pela rapidez com que afundam.</p>
      <p>Um rotor em rotação empurra o conteúdo de um tubo para fora, como se a gravidade fosse milhares de vezes mais forte. A <b>força centrífuga relativa</b> é ω²<i>r</i>/<i>g</i>. Com <i>r</i> em centímetros e a velocidade em rotações por minuto:</p>
      <div class="eq">${tex(String.raw`\text{RCF} = 1.118 \times 10^{-5}\; r\,(\text{rpm})^2 = 1.118\times10^{-5} \times ${M.SPIN.r} \times ${big(M.SPIN.rpm)}^2 = ${big(M.RCF)} \times g`)}</div>
      <p>As partículas grandes e densas chegam primeiro ao fundo. A <b>centrifugação diferencial</b> gira o homogenato, despeja o líquido acima do sedimento (o sobrenadante) e o gira mais forte e por mais tempo:</p>
      <table class="data">
        <tr><th>rotação</th><th>tempo</th><th>sedimento</th></tr>
        ${M.STEPS.map(s => `<tr><td>${big(s.g)} × <i>g</i></td><td>${s.time}</td><td>${s.pellet}</td></tr>`).join('')}
      </table>
      <p>Cada sedimento é enriquecido, não puro. Uma etapa adicional, a <b>centrifugação em gradiente de densidade</b>, deposita a amostra sobre um gradiente de sacarose e a gira até que cada partícula se assente onde a solução tem a mesma densidade que ela. Albert Claude, Christian de Duve e George Palade dividiram o Prêmio Nobel de 1974 por fracionar células desse modo e com o microscópio eletrônico; de Duve descobriu os lisossomos e os peroxissomos, Palade o caminho das proteínas secretadas.</p>
      <p>A velocidade com que uma partícula afunda, dividida pela aceleração, é seu <b>coeficiente de sedimentação</b> em svedbergs (S, 10<sup>−13</sup> s): um ribossomo eucariótico é 80S, suas subunidades 60S e 40S. Os valores de S não se somam, porque o afundamento depende da forma e também da massa.</p>`,
    cam: { target: [ST.spin, 0, 0], az: 0, el: 3, dist: 29 }, lit: 'tubes', look: {}, scene: 'spin',
    fig: "Quatro rotações, quatro sedimentos",
  },
];

export const PLATES = {
  ruler: { text: "Uma escala logarítmica: cada passo marcado é dez vezes o anterior, de modo que um nanômetro e um milímetro cabem em uma só régua.", facts: () => [["extremidade esquerda", "1 nm"], ["extremidade direita", "1 mm"], ['span', "um milhão de vezes"]] },
  things: { text: "Cada coisa fica em seu tamanho típico; a seta as visita em ordem, da menor para a maior.", facts: s => { const t = M.THINGS[M.thingAt(s.c)]; return [["à vista", t.name.replace(/<[^>]+>/g, '')], ['size', M.fmtSize(t.size)], ['note', t.note]]; } },
  limits: { text: "Cada barra vai do menor detalhe que um instrumento separa até um milímetro: o que ele consegue mostrar.", facts: () => M.LIMITS.map(([n, m]) => [n, M.fmtSize(m)]) },
  airyA: { text: "Cada ponto forma uma imagem em padrão de Airy: um disco central e anéis fracos. Seu primeiro anel escuro está a uma distância de Rayleigh.", facts: s => [['separation', `${f(M.sepAt(s.c))} distâncias de Rayleigh`], ["Distância de Rayleigh", `${nm(M.D_LIMIT)} nm (λ ${nm(M.RES.lambda)} nm, NA ${M.RES.NA})`]] },
  airySum: { text: "As duas imagens se somam. Enquanto há uma queda entre dois picos, os pontos são resolvidos; mais perto que a distância de Rayleigh, ela se preenche.", facts: s => [['dip', `${f(M.dip(M.sepAt(s.c)) * 100, 0)}%`], ["queda no limite", `${f(M.DIP_RAYLEIGH * 100, 0)}%`]] },
  excite: { text: "Quanto a EGFP absorve cada comprimento de onda, com pico no azul.", facts: () => [['peak', `${M.FLUOR.ex} nm`], ["energia do fóton", `${f(M.eV(M.FLUOR.ex))} eV`]] },
  emit: { text: "A luz que a EGFP devolve, em comprimento de onda maior e energia menor.", facts: () => [['peak', `${M.FLUOR.em} nm`], ["energia do fóton", `${f(M.eV(M.FLUOR.em))} eV`], ["Deslocamento de Stokes", `${M.STOKES} nm`]] },
  filters: { text: "O filtro de excitação deixa a faixa azul chegar à célula; o filtro de emissão deixa só a faixa verde chegar à câmera.", facts: () => [['in', `${M.FILTER.ex.join('–')} nm`], ['out', `${M.FILTER.em.join('–')} nm`]] },
  gfp: { text: "GFP: uma lata de onze fitas β com o cromóforo emissor de luz, formado por três de seus próprios aminoácidos, dentro.", facts: () => [['from', "Aequorea victoria"], ['size', "238 aminoácidos"]] },
  gun: { text: "Um cátodo aquecido ou de emissão de campo libera elétrons; o ânodo os acelera por 100 kV.", facts: () => [['wavelength', `${f(M.L100 * 1e12)} pm`], ["em relação à luz verde", `${big(M.RATIO)} × menor`]] },
  lenses: { text: "Bobinas cujos campos magnéticos focalizam o feixe: a condensadora sobre a amostra, a objetiva e a projetora em uma imagem ampliada.", facts: () => [['resolution', `≈ ${f(M.EM_RES * 1e9, 1)} nm em um corte`]] },
  specimen: { text: "Um corte fixado e incluído, fino o bastante para os elétrons passarem, corado com metais pesados que os espalham.", facts: () => [['thickness', "50–100 nm"], ['stains', "ósmio, urânio, chumbo"]] },
  screen: { text: "Onde faltam elétrons espalhados, a imagem é escura: um negativo da coloração.", facts: () => [['detector', "tela fluorescente ou câmera"]] },
  beam: { text: "Elétrons em voo, focalizados por cada lente; a coluna está sob vácuo para que o ar não os espalhe.", facts: () => [['voltage', `${M.EM.kV} kV`], ['speed', "cerca de metade da velocidade da luz"]] },
  rotor: { text: "O rotor lança os tubos para fora; seu conteúdo sente ω²r/g vezes a gravidade, e o sedimento se compacta na extremidade externa.", facts: () => [['radius', `${M.SPIN.r} cm`], ['speed', `${big(M.SPIN.rpm)} rpm`], ['RCF', `${big(M.RCF)} × g`]] },
  tubes: { text: "O sobrenadante de cada rotação segue para uma rotação mais forte e mais longa; cada sedimento contém partículas menores que o anterior.", facts: s => { const st = M.STEPS[M.stepAt(s.c)]; return [['spin', `${big(st.g)} × g, ${st.time}`], ['pellet', st.pellet]]; } },
};
