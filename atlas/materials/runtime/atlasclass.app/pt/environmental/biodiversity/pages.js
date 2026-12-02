// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');
const pct = x => `${Math.round(x * 100)}%`;
const [A, B, C] = M.PLOTS.list, [NEAR, FAR] = M.ISLANDS, I = M.ISL, T = M.TOL, S = M.SEL, SEA = M.SEA, CK = M.CATSKILL;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.filter(n => n).forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };
const letters = ks => ks.map(j => 'ABCDE'[j]).join(', ');
const kept = [0, 1, 2, 3, 4].filter(j => M.shareAfter(j) > 0), lost = [0, 1, 2, 3, 4].filter(j => !M.shareAfter(j));

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "O mundo vivo: biodiversidade", sub: "variedade, seu valor e como ela muda",
    body: `
      <p class="lede">Biodiversidade é a variedade da vida: de genes dentro de uma população, de espécies dentro de uma comunidade e de hábitats em uma paisagem.</p>
      <p>A figura é um modelo de como as espécies se acumulam em ilhas. Novas espécies chegam do continente (em azul) e outras desaparecem (em vermelho). Em uma ilha grande perto do continente, os dois processos se equilibram em ${NEAR.S} espécies; em uma pequena e distante, em apenas ${FAR.S}.</p>
      <p>O capítulo começa com como a biodiversidade é medida, por que ela torna os ecossistemas resilientes e o que os ecossistemas dão de graça às pessoas. Depois pergunta o que limita onde cada espécie pode viver: ilhas, tolerância às condições e perturbações naturais, de tempestades a eras glaciais. Termina com como as populações se adaptam por seleção natural e como as comunidades se reconstroem após uma perturbação, por sucessão.</p>`,
    cam: { target: [ST.island + 0.4, 1.4, 0], az: 0, el: 30, dist: 34 }, lit: 'nearIsl', look: {}, scene: 'island',
    fig: "Espécies em ilhas",
  },
  {
    kicker: '2.1', title: "Introdução à biodiversidade", sub: "diversidade genética, de espécies e de hábitats",
    body: `
      <p class="lede">A biodiversidade existe em três níveis: a <b>diversidade genética</b> dentro de uma população, a <b>diversidade de espécies</b> dentro de uma comunidade e a <b>diversidade de hábitats</b> dentro de um ecossistema ou paisagem.</p>
      <p>A <b>riqueza de espécies</b> é o número de espécies diferentes. A <b>equitabilidade de espécies</b> é o quão uniformemente os indivíduos se distribuem entre elas, sua abundância relativa. Uma comunidade pode ser rica, mas desigual.</p>
      <p><b>A figura.</b> Estudantes contam três parcelas de 20 plantas, uma planta por vez. A e B têm a mesma riqueza, ${M.richness(A.counts)} espécies, mas as de A são equitativas (${A.counts.join(', ')}) e B é dominada por uma (${B.counts.join(', ')}). C é equitativa, mas tem apenas ${M.richness(C.counts)}. O índice de diversidade de Simpson combina riqueza e equitabilidade:</p>
      <div class="eq">${tex(String.raw`D = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(A.counts)} = ${F(M.simpson(A.counts))}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(B.counts)} = ${F(M.simpson(B.counts))}`)}</div>
      <p>C, equitativa mas com metade das espécies, tem nota ${F(M.simpson(C.counts))}. Aqui <i>n</i> é o número de indivíduos de uma espécie e <i>N</i> o número de indivíduos de todas. O índice é a probabilidade de que duas plantas escolhidas ao acaso sejam de espécies diferentes.</p>
      <p><b>Por que isso importa.</b> Ecossistemas com mais espécies têm mais chance de se recuperar de uma perturbação: se uma espécie é perdida, outras podem ocupar seu papel. Quando o hábitat é perdido, as espécies <b>especialistas</b>, que precisam de condições restritas ou de um único alimento, desaparecem primeiro, seguidas pelas <b>generalistas</b>. Espécies que precisam de grandes territórios, como lobos e grandes felinos, também declinam.</p>`,
    cam: { target: [ST.plots, 0.6, 0.2], az: 0, el: 34, dist: 38 }, lit: 'tally', look: {}, scene: 'plots',
    fig: "Contando três parcelas",
  },
  {
    kicker: '2.1', title: "Diversidade genética e gargalos", sub: "por que uma população pequena é frágil",
    body: `
      <p class="lede">Quanto mais geneticamente diversa é uma população, melhor ela pode responder a fatores de estresse ambiental, como uma nova doença, seca ou aumento da temperatura: alguns indivíduos provavelmente carregam alelos que ajudam a sobreviver.</p>
      <p>Um <b>gargalo populacional</b> é uma queda acentuada do tamanho de uma população, causada por um desastre, doença ou caça excessiva. Os poucos sobreviventes carregam apenas alguns dos alelos da população, e os alelos que lhes faltam são perdidos mesmo que a população se recupere.</p>
      <p><b>A figura.</b> ${M.BOT_N} indivíduos carregam ${M.ALLELES_BEFORE} alelos de um gene, de A a E (uma forma para cada), em números ${M.BOT.counts.join(', ')}. Um desastre mata todos, exceto ${M.SURV.length}, ao acaso. Os sobreviventes carregam os alelos ${letters(kept)}. Eles se reproduzem de volta a ${M.BOT_N}, mas cada um desses herda ${letters(kept)}: os alelos ${letters(lost)} se foram, embora ${letters(lost)} formassem ${pct((M.BOT.counts[lost[0]] + M.BOT.counts[lost[1]]) / M.BOT_N)} da população original.</p>
      <p><b>Um caso real.</b> Os elefantes-marinhos-do-norte foram caçados até talvez ${M.SEALS.low} animais por volta de ${M.SEALS.lowYear}. Protegidos, hoje somam mais de ${k(Math.floor(M.SEALS.now / 1e5) * 1e5)}, mas têm muito pouca variação genética, então uma única doença nova poderia ameaçar todos.</p>
      <p>As populações pequenas também perdem alelos por acaso de uma geração para a seguinte, e a endogamia torna mais comuns características recessivas prejudiciais. A conservação procura manter as populações grandes e conectadas.</p>`,
    cam: { target: [ST.bottle, 0.2, 0.3], az: 0, el: 40, dist: 30 }, lit: 'lost', look: {}, scene: 'bottle',
    fig: "Um gargalo populacional",
  },
  {
    kicker: '2.2', title: "Serviços ecossistêmicos", sub: "o que os ecossistemas fazem pelas pessoas",
    body: `
      <p class="lede">Os ecossistemas fornecem benefícios às pessoas, chamados de <b>serviços ecossistêmicos</b>. Eles se dividem em quatro categorias.</p>
      <table class="data">
        <tr><th>serviço</th><th>o que é</th><th>exemplos</th></tr>
        <tr><td>de provisão</td><td>bens retirados diretamente dos ecossistemas</td><td>alimento, água doce, madeira, fibras, medicamentos</td></tr>
        <tr><td>de regulação</td><td>benefícios da regulação de processos naturais</td><td>regulação do clima pelo armazenamento de carbono, controle de cheias, purificação da água e do ar</td></tr>
        <tr><td>culturais</td><td>benefícios não materiais</td><td>recreação, turismo, valor espiritual, estudo científico</td></tr>
        <tr><td>de suporte</td><td>processos dos quais todos os outros serviços dependem</td><td>ciclagem de nutrientes, formação do solo, produção primária, hábitat</td></tr>
      </table>
      <p>A polinização de lavouras por abelhas também é um serviço; algumas listas a classificam como de regulação, outras como de suporte.</p>
      <p><b>A figura.</b> A chuva cai sobre duas encostas. Na encosta com floresta, folhas, serapilheira e raízes retardam a água, e a maior parte penetra no solo (em azul), recarregando a água subterrânea e liberando-a devagar e filtrada. Neste modelo apenas ${pct(M.RAIN.runoff.forest)} escorre. Na encosta desmatada, ${pct(M.RAIN.runoff.cleared)} escorre, depressa, levando solo (em vermelho) para o riacho: enchentes, água barrenta, perda de solo fértil. O controle de cheias e a purificação da água pela floresta são serviços de regulação.</p>
      <p><b>Os serviços têm valor econômico.</b> A cidade de Nova York obtém sua água potável das montanhas Catskill. Na década de 1990, em vez de construir uma estação de filtração estimada em $${CK.plant[0]}–${CK.plant[1]} bilhões, a cidade gastou cerca de $${CK.protect} bilhões protegendo a bacia hidrográfica, deixando que as florestas e os solos limpassem a água.</p>
      <p>As atividades humanas, como o corte raso, a drenagem de áreas úmidas e a sobrepesca, perturbam os serviços ecossistêmicos, com consequências ecológicas e econômicas.</p>`,
    cam: { target: [ST.services + 0.4, 1.4, 0], az: 24, el: 22, dist: 36 }, lit: 'infil', look: {}, scene: 'services',
    fig: "Chuva em duas encostas",
  },
  {
    kicker: '2.3', title: "Biogeografia de ilhas", sub: "tamanho, distância e as espécies que uma ilha abriga",
    body: `
      <p class="lede">A <b>biogeografia de ilhas</b> estuda as relações ecológicas e a distribuição dos organismos em ilhas, e como suas comunidades se estruturam. Toda espécie em uma ilha chegou de outro lugar em algum momento, ou evoluiu de uma que chegou.</p>
      <p><b>O modelo de equilíbrio.</b> As espécies chegam a uma ilha a partir de um conjunto do continente, aqui de ${I.P} espécies. Quanto menos a ilha já tem, mais das chegadas são novas, então a <b>taxa de imigração</b> cai à medida que as espécies se acumulam. Quanto mais tem, mais há para desaparecer, então a <b>taxa de extinção</b> sobe. Onde as duas linhas se cruzam, as chegadas equilibram as perdas e o número de espécies se mantém estável, embora as espécies presentes continuem mudando.</p>
      <ul>
        <li><b>Distância:</b> uma ilha próxima recebe mais chegadas. Aqui a imigração começa em ${I.a.near} espécies novas por século perto e ${I.a.far} longe.</li>
        <li><b>Tamanho:</b> uma ilha grande tem mais hábitats e populações maiores, que têm menos chance de desaparecer. Aqui a taxa de extinção de cada espécie é de ${I.b.large} por século na ilha grande e ${I.b.small} na pequena.</li>
      </ul>
      <p>A ilha grande e próxima se estabiliza em ${NEAR.S} espécies; a pequena e distante, em ${FAR.S}. As outras combinações dão ${M.eqS(I.a.near, I.b.small)} cada.</p>
      <p><b>Espécies e área.</b> Na maioria dos casos, quanto maior a ilha, mais espécies ela tem. Dez vezes a área costuma abrigar cerca de ${Math.round(M.areaFactor(10))} vezes as espécies.</p>
      <p><b>Evolução em ilhas.</b> Com poucos competidores e alimento e território limitados, as espécies de ilhas muitas vezes evoluem para <b>especialistas</b>, e um único colonizador pode se irradiar em muitas espécies (<b>radiação adaptativa</b>), como os tentilhões de Darwin nas Galápagos. Esses especialistas ficam vulneráveis quando <b>espécies invasoras</b>, em geral generalistas, são introduzidas e os superam na competição.</p>
      <p>O modelo também se aplica a <b>ilhas de hábitat</b>: um fragmento de floresta cercado por terras agrícolas, um lago, o topo de uma montanha, um parque nacional.</p>`,
    cam: { target: [ST.island + 0.4, 1.8, -0.6], az: 0, el: 22, dist: 36 }, lit: 'immig', look: {}, scene: 'island',
    fig: "O modelo de equilíbrio",
  },
  {
    kicker: '2.4', title: "Tolerância ecológica", sub: "a faixa de condições que uma espécie consegue suportar",
    body: `
      <p class="lede">A <b>tolerância ecológica</b> é a faixa de condições, como temperatura, salinidade, velocidade da água e luz solar, que um organismo consegue suportar antes de sofrer dano ou morte.</p>
      <p>A tolerância se aplica tanto a indivíduos quanto a espécies. Dentro da <b>faixa ótima</b>, os organismos crescem e se reproduzem melhor, e a população é maior. Nas <b>zonas de estresse fisiológico</b> de cada lado, eles sobrevivem, mas crescem e se reproduzem menos, e são menos numerosos. Além dos limites, nas <b>zonas de intolerância</b>, eles morrem.</p>
      <p><b>A figura.</b> Um peixe de riacho hipotético. Sua faixa ótima é de ${T.s1}–${T.s2} °C; ele sofre estresse de ${T.lo} a ${T.s1} °C e de ${T.s2} a ${T.hi} °C, e não sobrevive abaixo de ${T.lo} °C nem acima de ${T.hi} °C. Os peixes no riacho abaixo do gráfico se agrupam onde a água mais lhes convém.</p>
      <p>Organismos fora de sua faixa ótima podem responder movendo-se, mudando de comportamento ou, ao longo de gerações, adaptando-se. Os limites de tolerância de uma espécie explicam grande parte de onde ela vive: os corais, por exemplo, vivem só onde a água é quente, clara e salgada o bastante, e <b>branqueiam</b>, expulsando as algas que os alimentam, quando a água fica mesmo cerca de 1 °C mais quente que o normal.</p>
      <p>O fator em menor oferta em relação às necessidades do organismo muitas vezes define o limite (um <b>fator limitante</b>): o fósforo em muitos lagos, a água em um deserto.</p>`,
    cam: { target: [ST.tol, 0.4, 0], az: 0, el: 12, dist: 31 }, lit: 'probe', look: {}, scene: 'tol',
    fig: "Uma curva de tolerância",
  },
  {
    kicker: '2.5', title: "Perturbações naturais nos ecossistemas", sub: "periódicas, episódicas e aleatórias, de dias a eras",
    body: `
      <p class="lede">As perturbações naturais podem mudar um ecossistema tanto quanto, ou mais do que, muitas causadas pelo ser humano. A erupção de 1980 do monte Santa Helena arrasou cerca de 600 km² de floresta em minutos.</p>
      <p>Os processos do sistema terrestre operam em muitas escalas de tempo e podem ser:</p>
      <ul>
        <li><b>periódicos</b>, repetindo-se em intervalos regulares: as marés, as estações do ano, os ciclos das eras glaciais;</li>
        <li><b>episódicos</b>, repetindo-se de modo irregular: secas, o El Niño a cada poucos anos, enchentes;</li>
        <li><b>aleatórios</b>, sem padrão: erupções vulcânicas, terremotos, o impacto de um meteorito.</li>
      </ul>
      <p><b>O clima ao longo do tempo geológico.</b> O clima da Terra mudou por muitas razões: variações em sua órbita, atividade vulcânica, o movimento dos continentes. Nas últimas várias centenas de milhares de anos, as eras glaciais vêm e vão mais ou menos a cada ${k(SEA.cycle)} anos.</p>
      <p><b>A figura.</b> À medida que os mantos de gelo crescem em terra, a água que eles retêm sai do oceano, e o nível do mar cai. No auge da última era glacial, cerca de ${k(SEA.lgm)} anos atrás, ele estava cerca de ${-SEA.low} m abaixo do atual. O fundo do estreito de Bering, entre a Ásia e o Alasca, fica a apenas cerca de ${-SEA.sill} m de profundidade, então virou terra seca, uma ponte com cerca de 1,000 km de largura. Animais e pessoas a atravessaram rumo à América do Norte; com o derretimento do gelo, o mar subiu e a inundou de novo.</p>
      <p>Grandes convulsões ambientais mudam os hábitats em áreas extensas, e a fauna responde migrando, a curto prazo (migrações sazonais) e a longo prazo (áreas de distribuição que se deslocam conforme o clima muda).</p>`,
    cam: { target: [ST.sea - 2.2, -0.8, 0], az: 0, el: 20, dist: 42 }, lit: 'animals', look: {}, scene: 'sea',
    fig: "A ponte terrestre de Bering",
  },
  {
    kicker: '2.6', title: "Adaptações", sub: "como as populações respondem a um ambiente em mudança",
    body: `
      <p class="lede">A seleção natural age sobre características hereditárias, fazendo as populações se adaptarem ao ambiente ao longo das gerações por meio de mudanças graduais no nível genético.</p>
      <p>Os indivíduos não se adaptam; as populações, sim. Os indivíduos variam, em parte porque carregam alelos diferentes. Aqueles cujas características se ajustam ao ambiente atual sobrevivem e se reproduzem mais e transmitem esses alelos, de modo que a geração seguinte tem mais deles.</p>
      <p><b>A figura.</b> Tentilhões hipotéticos, segundo os estudos de Peter e Rosemary Grant em Daphne Major, nas Galápagos, onde uma seca em 1977 deixou sobretudo sementes grandes e duras e os sobreviventes tinham bicos mais profundos. Aqui ${S.N} aves têm profundidade de bico média de ${F(S.mu0, 1)} mm. A cada geração, os ${pct(1 - M.SURVIVE)} de bico mais raso não conseguem quebrar as sementes e morrem de fome (em vermelho). Os sobreviventes têm em média ${F(M.S_DIFF)} mm a mais de profundidade. Como a característica é apenas parcialmente hereditária, seus descendentes (em azul) têm em média ${F(M.RESP)} mm a mais de profundidade que a geração de seus pais:</p>
      <table class="data">
        <tr><th>geração</th>${[0, 1, 2, 3, 4].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>profundidade média do bico (mm)</th>${[0, 1, 2, 3, 4].map(g => `<td>${F(M.meanAt(g))}</td>`).join('')}</tr>
      </table>
      <p>A mudança ambiental, súbita ou gradual, pode ameaçar a sobrevivência de uma espécie. Os indivíduos precisam mudar de comportamento, se deslocar ou morrer. Uma população só se adapta se existe variação hereditária e a mudança é lenta o bastante em relação ao seu tempo de geração. É por isso que bactérias e insetos, com gerações curtas e populações enormes, evoluem rapidamente resistência a antibióticos e pesticidas, enquanto espécies grandes e de reprodução lenta muitas vezes não conseguem acompanhar mudanças rápidas.</p>`,
    cam: { target: [ST.select + 0.6, -0.4, 0], az: 0, el: 6, dist: 29 }, lit: 'starve', look: {}, scene: 'select',
    fig: "Seleção sobre a profundidade do bico",
  },
  {
    kicker: '2.7', title: "Sucessão ecológica", sub: "sucessão primária, a partir da rocha nua",
    body: `
      <p class="lede">A <b>sucessão ecológica</b> é a mudança, ao longo do tempo, das espécies que compõem uma comunidade. Há dois tipos principais: primária e secundária.</p>
      <p>A <b>sucessão primária</b> ocorre onde não havia solo nem comunidade anterior: rocha deixada nua por uma geleira em recuo, um fluxo de lava resfriado, uma nova ilha vulcânica. Leva séculos ou mais.</p>
      <p><b>A figura.</b> As <b>espécies pioneiras</b>, líquenes e musgos (em vermelho), colonizam primeiro a rocha nua. Elas toleram condições duras, secas e pobres em nutrientes, e começam a formar solo: os ácidos dos líquenes intemperizam a rocha, e seus restos mortos acrescentam matéria orgânica. À medida que o solo se aprofunda, chegam gramíneas e ervas, depois arbustos, depois árvores de sol e, por fim, árvores tolerantes à sombra, cujas plântulas conseguem crescer à sombra das árvores acima delas. Cada etapa muda as condições de um modo que permite à seguinte assumir.</p>
      <p>Ao longo da sucessão, a <b>biomassa total</b> aumenta à medida que as plantas crescem. A <b>riqueza de espécies</b> (em azul) tende a atingir o pico nas etapas intermediárias, em que se sobrepõem espécies de várias etapas. A <b>produtividade primária líquida</b> é alta em comunidades jovens e de crescimento rápido e menor nas maduras, em que a respiração consome grande parte do que a fotossíntese produz.</p>
      <p>Membros pioneiros de espécies de sucessão inicial muitas vezes se deslocam para hábitats desocupados e, com o tempo, se adaptam às suas condições particulares, o que pode levar a novas espécies, como em ilhas recém-formadas.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 0, el: 16, dist: 38 }, lit: 'pioneers', look: { sec: 0 }, scene: 'succ',
    fig: "Sucessão primária",
  },
  {
    kicker: '2.7', title: "Sucessão secundária, espécies-chave e indicadoras", sub: "rebrota onde o solo permanece",
    body: `
      <p class="lede">A <b>sucessão secundária</b> ocorre onde uma perturbação removeu a comunidade, mas deixou o solo: depois de um incêndio, uma enchente, um furacão, uma extração de madeira ou um campo agrícola abandonado.</p>
      <p><b>A figura.</b> Um incêndio (tocos vermelhos) mata as plantas, mas o solo (bege) permanece, com suas sementes, raízes e nutrientes. Não há etapa de líquenes: gramíneas e ervas de crescimento rápido voltam em um ano, depois arbustos, depois árvores. A sucessão secundária é muito mais rápida que a primária, de décadas a cerca de ${M.SUCC.secondaryYears} anos até uma floresta madura, em vez de séculos ou mais.</p>
      <p>Uma perturbação reinicia a sucessão, e uma paisagem de manchas em diferentes etapas abriga mais hábitats, e mais espécies, do que uma floresta madura uniforme.</p>
      <p>As <b>espécies-chave</b> são espécies cujas atividades têm um papel importante na definição da estrutura da comunidade, desproporcional ao seu número. As lontras-marinhas comem ouriços-do-mar; onde as lontras foram eliminadas pela caça, os ouriços devoraram as florestas de algas (kelp), e as muitas espécies que se abrigavam nelas também se foram. Os castores, cujas represas transformam riachos em lagoas e áreas úmidas, são outro exemplo. Remover uma espécie-chave pode mudar drasticamente um ecossistema.</p>
      <p>As <b>espécies indicadoras</b> são plantas ou animais cuja presença, abundância, escassez ou composição química revela algo sobre a qualidade de seu ambiente. Os líquenes são sensíveis ao dióxido de enxofre, então sua ausência sugere ar poluído. As larvas de efemerópteros e de plecópteros precisam de água limpa e bem oxigenada, então encontrá-las em um riacho indica boa qualidade da água.</p>`,
    cam: { target: [ST.succ, 2.2, -0.6], az: 14, el: 16, dist: 38 }, lit: 'soil', look: { sec: 1 }, scene: 'succ',
    fig: "Sucessão secundária",
  },
];

const tal = (L, s) => M.tally(L.counts, M.counted(s.c));
const plotPlate = L => ({ text: `${L.name}: ${L.counts.filter(n => n).join(', ')} plantas de ${M.richness(L.counts)} espécies. ${L.counts[0] === 17 ? "Rica, mas desigual: uma espécie domina." : M.richness(L.counts) === 2 ? "Equitativa, mas com apenas duas espécies." : "Rica e equilibrada."}`,
  facts: s => [['richness', `${M.richness(L.counts)}`], ["índice de Simpson", F(M.simpson(L.counts))], ["contadas até agora", `${M.counted(s.c)} de 20`], ['tally', tal(L, s).slice(0, M.richness(L.counts)).join(' · ')]] });
const isl = (Ii, s) => [["espécies agora", `${M.onIsland(Ii, s.c)}`], ['equilibrium', `${Ii.S}`], ['turnover', `${M.turnover(Ii)} espécies por século`]];
const sec = () => [["primária, até a floresta", `~${k(M.SUCC.primaryYears)} anos ou mais`], ["secundária, até a floresta", `~${M.SUCC.secondaryYears} anos`]];
const sc = () => M.SUCC.now || 0, tNow = s => M.succT(s.c, sc());   // the scene's own setting: primary or secondary
export const PLATES = {
  sea: { text: "Mar aberto: a barreira que todo colonizador precisa atravessar, voando, nadando, à deriva ou sendo transportado.", facts: () => [] },
  mainland: { text: `O continente: a fonte de colonizadores, com ${I.P} espécies neste modelo.`, facts: () => [["reservatório de espécies", `${I.P}`]] },
  immig: { text: "Imigração: novas espécies chegando. A taxa cai conforme a ilha se enche, pois mais espécies que chegam já estão presentes, e é maior em uma ilha próxima do continente.", facts: () => [["ilha próxima e vazia", `${I.a.near} por século`], ["ilha distante e vazia", `${I.a.far} por século`]] },
  extinct: { text: "Extinção: espécies desaparecendo da ilha. A taxa aumenta com o número de espécies presentes e é maior em uma ilha pequena, cujas populações são menores.", facts: () => [["por espécie, ilha grande", `${I.b.large} por século`], ["por espécie, ilha pequena", `${I.b.small} por século`]] },
  equil: { text: "Onde a imigração é igual à extinção, o número de espécies se mantém estável, enquanto as próprias espécies continuam se renovando.", facts: () => M.ISLANDS.map(Ii => [Ii.name.toLowerCase(), `${Ii.S} species`]) },
  nearIsl: { text: "Próxima e grande: muitas chegadas e poucas extinções, por isso abriga muitas espécies.", facts: s => isl(NEAR, s) },
  farIsl: { text: "Distante e pequena: poucas chegadas e extinções frequentes, por isso abriga poucas espécies.", facts: s => isl(FAR, s) },
  counter: { text: "Um estudante registra cada planta, uma a uma. Contar cada indivíduo dá tanto a riqueza quanto a equitabilidade.", facts: s => [["plantas contadas", `${M.counted(s.c)} de 20`]] },
  tally: { text: "A contagem: uma coluna por espécie. Colunas de mesma altura indicam uma comunidade equitativa; uma coluna alta indica que há dominância.", facts: s => M.PLOTS.list.map(L => [L.name, tal(L, s).join(' · ')]) },
  plotA: plotPlate(A), plotB: plotPlate(B), plotC: plotPlate(C),
  trays: { text: "A mesma população antes do desastre (à esquerda) e depois de se recuperar (à direita). O estreitamento é o gargalo.", facts: () => [] },
  pop: { text: `A população antes: ${M.BOT_N} indivíduos, ${M.ALLELES_BEFORE} alelos de um gene, representados por formas.`, facts: () => M.BOT.counts.map((n, j) => [`allele ${'ABCDE'[j]}`, `${n}`]) },
  lost: { text: `Um desastre mata todos, exceto ${M.SURV.length}. Quais sobrevivem é questão de acaso, não de quais alelos são os melhores.`, facts: s => [['alive', `${M.botAlive(s.c)}`]] },
  young: { text: `A população volta a crescer até ${M.BOT_N}, mas cada novo indivíduo herda o alelo de um sobrevivente: ${letters(lost)} desaparecem para sempre.`, facts: () => [["alelos antes", `${M.ALLELES_BEFORE}`], ["alelos depois", `${M.ALLELES_AFTER}`], ...kept.map(j => [`allele ${'ABCDE'[j]}`, pct(M.shareAfter(j))])] },
  forest: { text: "As folhas amortecem a queda da chuva, a serrapilheira cobre o solo e as raízes abrem canais nele, por isso a maior parte da água se infiltra.", facts: () => [['runoff', pct(M.RAIN.runoff.forest)]] },
  cleared: { text: "Com as árvores cortadas, a chuva atinge o solo nu, sela sua superfície e escorre morro abaixo, levando solo consigo.", facts: () => [['runoff', pct(M.RAIN.runoff.cleared)]] },
  stream: { text: "O riacho recebe o escoamento: depois do desmatamento, ele enche mais rápido e fica barrento.", facts: () => [] },
  infil: { text: "A água que se infiltra no solo é filtrada e liberada lentamente para riachos e poços: controle de enchentes e purificação da água, serviços de regulação.", facts: () => [["infiltração, floresta", pct(1 - M.RAIN.runoff.forest)], ["infiltração, desmatada", pct(1 - M.RAIN.runoff.cleared)]] },
  runoff: { text: "O escoamento sobre o solo nu erode a camada superficial do solo (vermelho) e a leva até os riachos.", facts: () => [["escoamento, floresta", pct(M.RAIN.runoff.forest)], ["escoamento, desmatada", pct(M.RAIN.runoff.cleared)]] },
  optimal: { text: "A faixa ótima: condições em que o peixe cresce e se reproduz melhor.", facts: () => [['range', `${T.s1}–${T.s2} °C`]] },
  stress: { text: "Zonas de estresse fisiológico: o peixe sobrevive, mas cresce e se reproduz menos, por isso há menos indivíduos.", facts: () => [["lado frio", `${T.lo}–${T.s1} °C`], ["lado quente", `${T.s2}–${T.hi} °C`]] },
  intol: { text: "Zonas de intolerância: além dos limites de tolerância, o peixe morre.", facts: () => [['below', `${T.lo} °C`], ['above', `${T.hi} °C`]] },
  tcurve: { text: "Abundância relativa em função da temperatura: um patamar na faixa ótima, caindo pelas zonas de estresse até zero nos limites.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ["abundância relativa", pct(M.perf(t))]]; } },
  probe: { text: "A temperatura lida, variando do frio ao quente e voltando.", facts: s => { const t = M.probeT(s.c); return [['temperature', `${F(t, 1)} °C`], ['zone', M.zone(t)]]; } },
  fish: { text: `${T.fish} peixes de uma espécie. A maioria está na faixa ótima; menos nas zonas de estresse; nenhum além dos limites.`, facts: () => [["na faixa ótima", `${M.FISH_T.filter(t => t >= T.s1 && t <= T.s2).length}`], ["nas zonas de estresse", `${M.FISH_T.filter(t => t < T.s1 || t > T.s2).length}`]] },
  land: { text: `Ásia e Alasca, em corte. O fundo do Estreito de Bering está a apenas cerca de ${-SEA.sill} m abaixo do nível do mar atual.`, facts: () => [["fundo do estreito", `−${-SEA.sill} m`]] },
  ocean: { text: "O oceano: a água que evaporou dele e caiu como neve sobre a terra fica armazenada nas calotas de gelo, e por isso o nível do mar cai.", facts: s => [["nível do mar", `${F(M.seaLevel(s.c), 0)} m`]] },
  ice: { text: "As calotas de gelo sobre a terra crescem durante um período glacial e derretem no interglacial quente que se segue.", facts: s => [["parcela de gelo glacial", pct(M.iceShare(s.c))]] },
  animals: { text: "Animais atravessando enquanto a ponte de terra está seca: uma migração de longo prazo possibilitada por uma mudança natural.", facts: s => [["nível do mar", `${F(M.seaLevel(s.c), 0)} m`], ['bridge', M.bridgeOpen(s.c) ? 'dry' : 'flooded']] },
  gen: { text: `As profundidades de bico desta geração, ${S.N} aves em classes de ${S.bin} mm.`, facts: s => [['generation', `${M.selStage(s.c).g}`], ['mean', `${F(M.meanAt(M.selStage(s.c).g))} mm`]] },
  starve: { text: "Seleção: na seca restam apenas sementes duras, e as aves de bico menos profundo não conseguem quebrá-las.", facts: () => [['survive', pct(M.SURVIVE)], ["média dos sobreviventes, acima do conjunto", `${F(M.S_DIFF)} mm`]] },
  kids: { text: "Os descendentes dos sobreviventes. A profundidade do bico é em parte herdável, por isso eles se deslocam apenas parte do caminho em direção à média dos sobreviventes.", facts: () => [['heritability', `${S.h2}`], ["deslocamento por geração", `${F(M.RESP)} mm`]] },
  beak: { text: "O bico de um tentilhão, tão profundo quanto a média desta geração.", facts: s => [['generation', `${M.selStage(s.c).g}`]] },
  rock: { text: "Rocha nua: sem solo, sem sementes. Onde começa a sucessão primária.", facts: () => [] },
  soil: { text: "O solo se forma a partir da rocha intemperizada e dos restos de cada etapa. Depois de um incêndio ou de uma enchente ele permanece, por isso a sucessão secundária começa com solo.", facts: s => [["profundidade atual", `${pct(M.soilDepth(tNow(s), sc()) / M.SUCC.soil)} do maduro`]] },
  ...Object.fromEntries(M.GROUPS.map(G => [G.key, { text: {
    pioneers: "Espécies pioneiras: líquens e musgos que colonizam a rocha nua, a intemperizam e iniciam o solo.",
    grasses: "Gramíneas e ervas: plantas de crescimento rápido, que gostam de sol e precisam de algum solo.",
    shrubs: "Arbustos: plantas lenhosas que sombreiam as gramíneas.",
    pines: "Árvores que gostam de sol, como os pinheiros: crescem rápido sob sol pleno, mas suas próprias plântulas não crescem à sombra delas.",
    hardwoods: "Árvores tolerantes à sombra, como carvalhos, bordos e faias: suas plântulas crescem sob o dossel, por isso persistem como uma floresta madura.",
  }[G.key], facts: s => [['abundance', pct(M.groupOn(G, tNow(s), sc()))]] }])),
  burn: { text: "Um incêndio: mata as plantas, mas deixa o solo, as sementes e as raízes, de modo que a comunidade se regenera por sucessão secundária.", facts: () => sec() },
  curves: { text: "A biomassa total (preto) aumenta ao longo da sucessão. A riqueza de espécies (azul) atinge o pico onde várias etapas se sobrepõem.", facts: s => [['stage', M.stageName(tNow(s), sc())], ['biomass', pct(M.biomass(tNow(s), sc()))]] },
};
