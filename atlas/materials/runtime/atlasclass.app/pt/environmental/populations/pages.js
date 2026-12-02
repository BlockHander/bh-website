// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 1,000
const pct = x => `${Math.round(x * 100)}%`;
const G = M.GROW, O = M.OVER, N = M.NIGER;
const R = c => M.rni(c.cbr, c.cdr);
const country = name => M.COUNTRIES.find(c => c.name === name);
const US = country("Estados Unidos"), JP = country("Japão");
const GROW_N = M.GROW_EX.N;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Populações", sub: "como as populações crescem, se estabilizam, entram em colapso e mudam",
    body: `
      <p class="lede">Uma população é o conjunto de todos os indivíduos de uma espécie que vivem numa área. Seu tamanho muda por nascimentos, mortes e movimentos de entrada e saída, e o ambiente define até onde ela pode crescer.</p>
      <p>O capítulo começa pelas estratégias: espécies com nichos estreitos ou amplos, espécies que geram muitos filhotes ou poucos, e as curvas de sobrevivência que decorrem disso. Depois passa aos limites: a capacidade de suporte, o excesso e o declínio, e as curvas de crescimento em J e em S, com recursos abundantes ou escassos.</p>
      <p>A segunda metade aplica as mesmas ideias às pessoas. A figura mostra três diagramas modelo de estrutura etária, com cada faixa etária subindo uma faixa por vez: uma base larga indica uma população em crescimento, uma base estreita, uma população em redução. As últimas páginas medem a fecundidade, as taxas de natalidade e mortalidade, a taxa de crescimento natural e o tempo de duplicação, e acompanham um país ao longo da transição demográfica.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 8, el: 10, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Três populações, três futuros",
  },
  {
    kicker: '3.1', title: "Espécies generalistas e especialistas", sub: "nichos amplos, nichos estreitos e um mundo em mudança",
    body: `
      <p class="lede">O <b>nicho</b> de uma espécie é seu papel e as condições de que precisa: o que come, onde vive, as temperaturas que tolera. Alguns nichos são amplos, outros estreitos.</p>
      <p><b>As espécies especialistas</b> têm um nicho estreito. Precisam de um alimento ou habitat particular e o usam bem. O panda-gigante come quase só bambu; o coala come folhas de eucalipto. Num ambiente estável, o especialista se sai bem, porque quase nada compete com ele por aquilo em que é melhor.</p>
      <p><b>As espécies generalistas</b> têm um nicho amplo. Guaxinins, ratos, coiotes e baratas comem muitos alimentos e vivem em muitos habitats, inclusive nas cidades. Nenhuma perda isolada os deixa sem comida.</p>
      <p><b>A figura.</b> Duas espécies modelo compartilham dez tipos de alimento. A especialista (vermelho) obtém ${pct(Math.max(...M.DIET.spec))} de sua dieta de um só alimento; a generalista distribui a dieta pelos dez. Então uma mortandade elimina a maior parte do alimento de que a especialista depende (os blocos azuis diminuem). No pior momento, a especialista só encontra ${pct(M.FOOD_LOW.spec)} de seu alimento habitual e seu número cai junto; a generalista ainda encontra ${pct(M.FOOD_LOW.gen)}.</p>
      <p><b>Quem se sai melhor?</b> Os especialistas são favorecidos quando as condições permanecem iguais; os generalistas são favorecidos quando o ambiente muda, seja por uma seca, uma doença nova ou o ser humano derrubando uma floresta. É por isso que os especialistas têm mais probabilidade de se tornar ameaçados e os generalistas, de se tornar espécies invasoras bem-sucedidas.</p>`,
    cam: { target: [ST.niche - 0.2, -0.6, 0], az: -6, el: 8, dist: 42 }, lit: 'spec', look: {}, scene: 'niche',
    fig: "Uma especialista e uma generalista",
  },
  {
    kicker: '3.2', title: "Espécies de estratégia K e de estratégia r", sub: "muitos filhotes deixados ao acaso, ou poucos criados com cuidado",
    body: `
      <p class="lede">A estratégia reprodutiva de uma espécie é uma troca: a energia destinada à reprodução pode gerar muitos descendentes pequenos ou poucos grandes.</p>
      <p><b>As espécies de estratégia r</b> (r de taxa de crescimento) produzem muitos descendentes pequenos, amadurecem cedo e dão pouco ou nenhum cuidado parental, de modo que a maioria dos descendentes morre jovem. Muitas se reproduzem uma só vez. Suas populações crescem rápido depois de uma perturbação e muitas vezes ultrapassam o limite e entram em colapso. Insetos, camundongos, ervas daninhas, ostras e muitos peixes têm estratégia r.</p>
      <p><b>As espécies de estratégia K</b> (K de capacidade de suporte) produzem poucos descendentes grandes, amadurecem tarde, reproduzem-se várias vezes na vida e investem muito no cuidado parental. Suas populações se mantêm perto da capacidade de suporte e são fortes competidoras quando os recursos são limitados. Elefantes, baleias, grandes primatas e seres humanos têm estratégia K.</p>
      <p><b>A figura.</b> Em uma estação modelo, o genitor de estratégia r libera ${M.RK.r.young} filhotes e os abandona; a maioria é comida ou morre de fome, e ${M.RK.r.live} vivem. O genitor de estratégia K cria ${M.RK.K.young} filhotes ao seu lado, e os dois sobrevivem.</p>
      <p><b>Perturbação.</b> Uma população de espécie de estratégia K se recupera devagar de uma perda, por isso essas espécies correm mais risco com a mudança do habitat, a caça excessiva e as espécies invasoras. As espécies de estratégia r se recuperam rápido, e muitas espécies invasoras têm estratégia r. A maioria das espécies fica em algum ponto entre os dois extremos.</p>
      <table class="data">
        <tr><th></th><th>estratégia r</th><th>estratégia K</th></tr>
        <tr><td>descendentes</td><td>muitos, pequenos</td><td>poucos, grandes</td></tr>
        <tr><td>cuidado parental</td><td>pouco ou nenhum</td><td>muito</td></tr>
        <tr><td>maturidade</td><td>precoce</td><td>tardia</td></tr>
        <tr><td>população</td><td>explode e colapsa</td><td>fica perto de K</td></tr>
      </table>`,
    cam: { target: [ST.rk, 0.2, 0], az: 0, el: 34, dist: 40 }, lit: 'ryoung', look: {}, scene: 'rk',
    fig: "Uma estação reprodutiva, duas estratégias",
  },
  {
    kicker: '3.3', title: "Curvas de sobrevivência", sub: "quantos indivíduos de uma coorte ainda estão vivos em cada idade",
    body: `
      <p class="lede">Uma <b>curva de sobrevivência</b> acompanha uma coorte, um grupo nascido ao mesmo tempo, e mostra quantos ainda estão vivos em cada idade. O número de vivos é desenhado em escala logarítmica, de modo que degraus iguais para baixo significam frações iguais perdidas.</p>
      <p>Cada curva modelo começa com ${k(M.SURV.born)} nascidos e termina com 1 na longevidade máxima.</p>
      <p><b>Tipo I</b> (azul): a maioria sobrevive até a velhice e depois morre num curto intervalo. A morte vem tarde, como nos seres humanos e nos elefantes, espécies com poucos filhotes e muito cuidado parental.</p>
      <p><b>Tipo II</b> (preto): uma fração constante morre em cada idade, de modo que, em escala logarítmica, a linha é reta. Muitas aves canoras e alguns lagartos se aproximam disso.</p>
      <p><b>Tipo III</b> (vermelho): a maioria morre muito jovem, e os poucos que chegam à idade adulta vivem muito. Ostras, tartarugas-marinhas e a maioria dos peixes liberam um número enorme de ovos ou filhotes sem nenhum cuidado.</p>
      <p>Com 10% da longevidade, ${M.HALF[0]} da coorte do Tipo I está viva, ${M.HALF[1]} da do Tipo II e apenas ${M.HALF[2]} da do Tipo III.</p>
      <p><b>Ligando as ideias.</b> As espécies de estratégia K tendem a ter curvas do Tipo I e as de estratégia r, curvas do Tipo III. As curvas reais mudam com as condições: a sobrevivência humana se aproxima do Tipo I conforme melhoram os cuidados de saúde, o saneamento e a nutrição.</p>`,
    cam: { target: [ST.surv + 0.2, -0.4, 0], az: -4, el: 6, dist: 34 }, lit: 'three', look: {}, scene: 'surv',
    fig: "Curvas de sobrevivência",
  },
  {
    kicker: '3.4', title: "Capacidade de suporte", sub: "excesso, esgotamento de recursos e declínio",
    body: `
      <p class="lede">A <b>capacidade de suporte</b> (<i>K</i>) de um ambiente é a maior população de uma espécie que ele consegue sustentar, definida por seu alimento, água, espaço e outros recursos.</p>
      <p>Quando uma população cresce além de <i>K</i>, ela está em <b>excesso populacional</b>. Usa os recursos mais rápido do que eles se renovam, o que degrada o ambiente: o alimento sofre sobrepastejo, a água é poluída, o solo é erodido.</p>
      <p>Um grande efeito do excesso é o <b>declínio abrupto</b>: uma queda acentuada, muitas vezes grave, da população, quando a falta de recursos traz fome, doença ou conflito.</p>
      <p><b>A figura.</b> Uma população modelo começa em ${O.N0} com <i>K</i> = ${k(O.K)}. Seus nascimentos respondem à superlotação com alguns anos de atraso, e por isso ela continua crescendo além de <i>K</i>, até cerca de ${k(Math.round(M.PEAK.N / 10) * 10)} no ano ${Math.round(M.PEAK.t)}. Seu estoque de alimento (azul) é consumido até ${pct(M.FOOD_MIN)} do intocado. Ela então declina para cerca de ${Math.round(M.TROUGH.N / 10) * 10} no ano ${Math.round(M.TROUGH.t)} e oscila em ciclos cada vez menores em torno de <i>K</i> enquanto o alimento se recompõe.</p>
      <p><b>Um caso real.</b> Em ${M.MATTHEW[0][0]}, ${M.MATTHEW[0][1]} renas foram soltas na Ilha de São Mateus, no Alasca, que não tinha lobos. Chegaram a cerca de ${k(M.MATTHEW[1][1])} em ${M.MATTHEW[1][0]} e a cerca de ${k(M.MATTHEW[2][1])} em ${M.MATTHEW[2][0]}, quando já haviam consumido em excesso o líquen de que viviam no inverno. Depois do inverno rigoroso de 1963–64, restavam apenas ${M.MATTHEW[3][1]} em ${M.MATTHEW[3][0]}. Sem seu líquen, a ilha passou a sustentar muito menos renas do que antes.</p>`,
    cam: { target: [ST.over + 0.2, -0.3, 0], az: -4, el: 6, dist: 34 }, lit: 'overN', look: {}, scene: 'over',
    fig: "Excesso e declínio abrupto",
  },
  {
    kicker: '3.5', title: "Crescimento populacional e disponibilidade de recursos", sub: "a curva em J, a curva em S e a dependência da densidade",
    body: `
      <p class="lede">O crescimento populacional é limitado por fatores ambientais, acima de tudo pelos recursos e pelo espaço disponíveis. Os recursos são finitos em qualquer escala.</p>
      <p><b>Crescimento exponencial.</b> Quando os recursos são abundantes, cada indivíduo gera descendentes na mesma taxa, de modo que, quanto mais indivíduos, mais rápido a população cresce. Representada em função do tempo, a população forma uma <b>curva em J</b>. Nenhuma população real consegue mantê-la por muito tempo.</p>
      <p><b>Crescimento logístico.</b> Conforme a população cresce, cada indivíduo recebe uma parcela menor de alimento, água e espaço. Os nascimentos diminuem e as mortes aumentam, e o crescimento desacelera até a população se estabilizar na capacidade de suporte. Representado em função do tempo, forma uma <b>curva em S</b>:</p>
      <div class="eq">${tex(String.raw`\frac{\Delta N}{\Delta t} = rN\left(1 - \frac{N}{K}\right)`)}</div>
      <p>em que <i>r</i> é a taxa de crescimento per capita sem superlotação. Na figura, <i>r</i> = ${G.r} por ano e <i>K</i> = ${G.K}. Com <i>N</i> = ${GROW_N}, a população cresce ${G.r} × ${GROW_N} × (1 − ${GROW_N}/${G.K}) = ${M.GROW_EX.rate.toFixed(0)} indivíduos por ano. O gráfico da direita mostra o crescimento por indivíduo caindo em linha reta de ${G.r} até zero em <i>K</i>.</p>
      <p><b>Os fatores dependentes da densidade</b> agem com mais força quando a população fica superlotada: competição por alimento, água e território, propagação de doenças, predadores. <b>Os fatores independentes da densidade</b> atingem a população qualquer que seja a densidade: tempestades, incêndios, ondas de calor, secas, enchentes.</p>
      <p><b>Uma base de recursos em redução.</b> Quando os recursos diminuem, tendem a ser repartidos de forma mais desigual, e o resultado é mais mortes, menos nascimentos, ou ambos.</p>`,
    cam: { target: [ST.grow - 0.4, -0.4, 0], az: -4, el: 6, dist: 44 }, lit: 'scurve', look: {}, scene: 'grow',
    fig: "Curva em J e curva em S",
  },
  {
    kicker: '3.6', title: "Diagramas de estrutura etária", sub: "os nascimentos passados de uma população e seu futuro",
    body: `
      <p class="lede">Um <b>diagrama de estrutura etária</b> (uma pirâmide etária) mostra quantas pessoas há em cada faixa etária, com os homens à esquerda e as mulheres à direita. Seu formato diz se uma população está crescendo, estável ou diminuindo.</p>
      <p><b>Crescimento rápido</b> (uma pirâmide de base larga): cada nova geração de crianças é maior que a anterior. Muitos países da África subsaariana e do sul da Ásia têm esse formato.</p>
      <p><b>Crescimento lento ou estável</b> (lados retos): cada geração de crianças é quase tão grande quanto a anterior; os lados só se estreitam na velhice.</p>
      <p><b>Declínio</b> (mais estreita na base do que no meio): nascem menos crianças do que no passado. Japão e Itália têm esse formato.</p>
      <p><b>A figura.</b> Três populações modelo com a mesma sobrevivência, mas nascimentos diferentes. As barras sobem uma faixa de 5 anos por ciclo: a faixa vermelha são as crianças mais novas, as faixas azuis são as idades de 15–44, as pessoas que terão os próximos filhos. No modelo de crescimento rápido, ${pct(M.YOUNG[0])} das pessoas têm menos de 15 anos e ${pct(M.OLD[0])} têm 65 ou mais; no de declínio, ${pct(M.YOUNG[2])} e ${pct(M.OLD[2])}.</p>
      <p><b>Inércia demográfica.</b> Uma base larga significa um grande grupo prestes a chegar à idade de ter filhos, e por isso uma população de crescimento rápido continua crescendo por décadas mesmo que cada mulher tenha menos filhos. Uma base estreita significa uma força de trabalho em redução sustentando um número crescente de idosos.</p>`,
    cam: { target: [ST.ages, -0.2, 0], az: 0, el: 6, dist: 44 }, lit: 'rapid', look: {}, scene: 'ages',
    fig: "Três diagramas de estrutura etária",
  },
  {
    kicker: '3.7', title: "Taxa de fecundidade total", sub: "o número médio de filhos por mulher",
    body: `
      <p class="lede">A <b>taxa de fecundidade total</b> (TFR) é o número médio de filhos que uma mulher de uma população teria ao longo da vida às taxas de natalidade atuais.</p>
      <p><b>A fecundidade de reposição</b> é a TFR em que cada geração repõe exatamente a si mesma. É de cerca de ${M.REPLACE} onde a mortalidade infantil é baixa: dois filhos para repor os pais, mais um pouco porque algumas crianças morrem antes de ter filhos e nascem ligeiramente mais meninos que meninas. É maior onde a mortalidade infantil é alta.</p>
      <p><b>A figura.</b> Cada ponto é uma mulher e cada linha, uma geração, a partir de ${M.TFR.start} mulheres. Com TFR ${M.REPLACE}, cada geração tem o mesmo tamanho. Com TFR ${M.TFR.cases[0].tfr}, ela diminui para ${Math.round(M.women(M.TFR.cases[0].tfr, 2))} em duas gerações; com TFR ${M.TFR.cases[2].tfr}, cresce para ${Math.round(M.women(M.TFR.cases[2].tfr, 2))}.</p>
      <table class="data">
        <tr><th>país</th><th>TFR</th><th>fonte</th></tr>
        ${M.TFR_REAL.map(([c, t, s]) => `<tr><td>${c}</td><td>${t}</td><td>${s}</td></tr>`).join('')}
      </table>
      <p><b>O que reduz a TFR:</b> acesso das mulheres à educação, planejamento familiar e contracepção, idade mais tardia na primeira gravidez, mulheres trabalhando fora de casa e políticas governamentais (a política do filho único da China, 1980–2015). <b>O que a aumenta:</b> crianças trabalhando em fazendas ou cuidando dos pais na velhice, normas culturais ou religiosas e alta mortalidade infantil.</p>
      <p>A <b>taxa de mortalidade infantil</b> é o número de bebês que morrem antes do primeiro aniversário por 1,000 nascidos vivos. Onde ela é alta, as famílias tendem a ter mais filhos; conforme cai, a TFR geralmente cai também.</p>`,
    cam: { target: [ST.tfr - 0.9, -0.8, 0], az: 0, el: 8, dist: 42 }, lit: 'tfr_high', look: {}, scene: 'tfr',
    fig: "Gerações em três taxas de fecundidade",
  },
  {
    kicker: '3.8', title: "Dinâmica da população humana", sub: "taxas de natalidade e mortalidade, crescimento natural e tempo de duplicação",
    body: `
      <p class="lede">O crescimento e o declínio da população humana são definidos por quatro taxas: natalidade, mortalidade, imigração e emigração. As taxas de natalidade e mortalidade dependem do acesso à educação, ao planejamento familiar, aos cuidados de saúde e à nutrição.</p>
      <p>A <b>taxa bruta de natalidade</b> (CBR) e a <b>taxa bruta de mortalidade</b> (CDR) são os nascimentos e as mortes por 1,000 pessoas por ano. A <b>taxa de crescimento natural</b> (RNI) subtrai uma da outra e se escreve como porcentagem:</p>
      <div class="eq">${tex(String.raw`\text{RNI}\ (\%) = \frac{\text{CBR} - \text{CDR}}{10}`)}</div>
      <p>A taxa de crescimento total também conta a migração: (nascimentos + imigrantes) − (mortes + emigrantes), dividido pela população.</p>
      <p><b>Tempo de duplicação.</b> Uma população que cresce a uma porcentagem constante dobra em cerca de 70 dividido por essa porcentagem, a <b>regra dos 70</b>:</p>
      <div class="eq">${tex(String.raw`t_{\text{double}} \approx \frac{70}{\text{annual growth rate (\%)}}`)}</div>
      <table class="data">
        <tr><th>2023</th><th>CBR</th><th>CDR</th><th>RNI</th><th>tempo de duplicação</th></tr>
        ${M.COUNTRIES.map(c => `<tr><td>${c.name}</td><td>${c.cbr.toFixed(1)}</td><td>${c.cdr.toFixed(1)}</td><td>${F(R(c), 2)}%</td><td>${R(c) > 0 ? `${k(Math.round(M.double70(R(c))))} yr` : 'shrinking'}</td></tr>`).join('')}
      </table>
      <p><b>Exemplo.</b> Níger: (${N.cbr} − ${N.cdr}) / 10 = ${M.NIGER_RNI}%, e 70 / ${M.NIGER_RNI} ≈ ${Math.round(M.NIGER_DBL)} anos. A figura enche uma população a essa taxa: os nascimentos (vermelho) superam em muito as mortes, e ela dobra três vezes em ${Math.round(3 * M.NIGER_DBL)} anos. A RNI dos Estados Unidos é de apenas ${F(R(US), 2)}%; sua população cresce mais rápido do que isso por causa da imigração. A do Japão é ${F(R(JP), 2)}%: mais mortes que nascimentos, e por isso, sem migração, ele diminui.</p>
      <p><b>Limites.</b> O crescimento da população humana é afetado por <b>fatores independentes da densidade</b> (grandes tempestades, incêndios, ondas de calor, secas) e por <b>fatores dependentes da densidade</b> (acesso a água e ar limpos, alimento, transmissão de doenças, território). Thomas Malthus argumentou em 1798 que a população superaria sua oferta de alimentos. O mundo passou de 8 bilhões de pessoas em 2022, e quantas pessoas a Terra consegue sustentar depende de quanto cada pessoa usa.</p>`,
    cam: { target: [ST.rni - 0.2, -0.2, 0], az: 4, el: 8, dist: 40 }, lit: 'dcurve', look: {}, scene: 'rni',
    fig: "Nascimentos, mortes e tempo de duplicação",
  },
  {
    kicker: '3.9', title: "Transição demográfica", sub: "as taxas de mortalidade caem primeiro, as de natalidade vêm depois",
    body: `
      <p class="lede">O <b>modelo da transição demográfica</b> descreve como as taxas de natalidade e mortalidade mudam à medida que um país se desenvolve economicamente, em quatro estágios.</p>
      <p><b>Estágio 1, pré-industrial.</b> As taxas de natalidade e mortalidade são ambas altas (cerca de ${Math.round(M.cbr(0))} e ${Math.round(M.cdr(0))} por 1,000 no modelo). Doenças, fome e saneamento precário mantêm as mortes altas; a população cresce devagar.</p>
      <p><b>Estágio 2, transicional.</b> Melhor oferta de alimentos, água limpa, saneamento e medicina reduzem a taxa de mortalidade, mas as taxas de natalidade continuam altas. A diferença entre elas (vermelho) é maior aqui, cerca de ${Math.round(M.GAP_MAX.gap)} por 1,000, uma taxa de crescimento de ${F(M.GAP_MAX.gap / 10, 1)}% ao ano, e a população cresce mais rápido.</p>
      <p><b>Estágio 3, industrial.</b> A taxa de natalidade cai: as pessoas se mudam para as cidades, as crianças vão à escola em vez de trabalhar, as mulheres ganham educação e emprego e a contracepção se difunde. O crescimento desacelera.</p>
      <p><b>Estágio 4, pós-industrial.</b> As taxas de natalidade e mortalidade são ambas baixas (cerca de ${Math.round(M.cbr(4))} e ${Math.round(M.cdr(4))} por 1,000). A população é estável ou diminui devagar, e muitas pessoas são idosas. Alguns países, como o Japão, têm uma taxa de natalidade abaixo da de mortalidade.</p>
      <p>A população (azul) sobe de forma acentuada nos estágios 2 e 3; o país modelo termina cerca de ${Math.round(M.dtmPop(4))} vezes maior do que começou. Os países em desenvolvimento, em sua maioria nos estágios 2 e 3, tendem a crescer mais rápido do que os países desenvolvidos no estágio 4.</p>`,
    cam: { target: [ST.dtm + 0.2, -0.1, 0], az: -4, el: 6, dist: 34 }, lit: 'gap', look: {}, scene: 'dtm',
    fig: "A transição demográfica",
  },
];

const tfrCase = key => M.TFR.cases.find(c => c.key === key);
const gens = tfr => Array.from({ length: M.TFR.gens }, (_, n) => Math.round(M.women(tfr, n))).join(' → ');
const pyr = key => M.AGES.pops.findIndex(p => p.key === key);
export const PLATES = {
  spec: { text: "A dieta da especialista: a maior parte vem de um só tipo de alimento. Ela o aproveita bem e fica indefesa sem ele.", facts: s => [["parcela do alimento principal", pct(Math.max(...M.DIET.spec))], ["alimento habitual que ela encontra agora", pct(M.food('spec', M.dieOff(s.c)))]] },
  gen: { text: "A dieta da generalista: distribuída por muitos alimentos, de modo que perder um lhe custa pouco.", facts: s => [["parcela do alimento principal", pct(Math.max(...M.DIET.gen))], ["alimento habitual que ela encontra agora", pct(M.food('gen', M.dieOff(s.c)))]] },
  food: { text: "Dez tipos de alimento. Uma mortandade atinge os alimentos de que a especialista depende, e depois eles se recompõem.", facts: s => [['die-off', pct(M.dieOff(s.c))]] },
  specpop: { text: "As especialistas, tantas quantas o alimento delas sustenta.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('spec', M.dieOff(s.c)))}`]] },
  genpop: { text: "As generalistas, tantas quantas o alimento delas sustenta.", facts: s => [['animals', `${Math.round(M.NICHE.full * M.food('gen', M.dieOff(s.c)))}`]] },
  rpar: { text: "Um genitor de estratégia r: amadurece cedo, gera muitos filhotes pequenos e os abandona.", facts: () => [["filhotes por estação", `${M.RK.r.young}`]] },
  kpar: { text: "Um genitor de estratégia K: amadurece tarde, gera poucos filhotes grandes e os cria.", facts: () => [["filhotes por estação", `${M.RK.K.young}`]] },
  ryoung: { text: "Muitos filhotes pequenos sem cuidado: a maioria é comida ou morre de fome.", facts: s => [["vivos agora", `${M.rAlive(s.c)} of ${M.RK.r.young}`], ["sobrevivem à estação", `${M.RK.r.live}`]] },
  kyoung: { text: "Poucos filhotes grandes, alimentados e protegidos: a maioria sobrevive.", facts: () => [["sobrevivem à estação", `${M.RK.K.live} of ${M.RK.K.young}`]] },
  ...Object.fromEntries(M.SURV.types.map((T, i) => [T.key, { text: `${T.name}: ${["a maioria vive até a velhice e morre tarde", "uma fração constante morre em cada idade", "a maioria morre jovem; os poucos sobreviventes vivem muito"][i]}. Exemplos: ${T.eg}.`, facts: s => { const a = M.survAge(s.c); return [['age', `${Math.round(a)}% da longevidade`], ['alive', `${k(Math.round(M.survivors(T.k, a)))} of ${k(M.SURV.born)}`]]; } }])),
  overK: { text: "A capacidade de suporte: a maior população que o habitat consegue sustentar.", facts: () => [['K', k(O.K)]] },
  overN: { text: "A população ultrapassa K porque seus nascimentos respondem à superlotação com atraso, e depois declina quando o alimento acaba.", facts: s => { const t = M.overT(s.c); return [['year', F(t, 1)], ['N', k(Math.round(M.overN(t)))], ['peak', `${k(Math.round(M.PEAK.N))} no ano ${F(M.PEAK.t, 1)}`]]; } },
  overF: { text: "O estoque de alimento, como parcela do intocado. Uma população acima de K o consome mais rápido do que ele se recompõe: degradação ambiental.", facts: s => [["estoque de alimento", pct(M.overF(M.overT(s.c)))], ['lowest', pct(M.FOOD_MIN)]] },
  jcurve: { text: `Crescimento exponencial a partir de ${G.N0} com r = ${G.r} por ano: a curva em J de uma população com recursos ilimitados.`, facts: () => [] },
  growK: { text: `A capacidade de suporte, K = ${G.K}.`, facts: () => [['K', `${G.K}`]] },
  scurve: { text: "Crescimento logístico: quase exponencial enquanto os recursos são abundantes, desacelerando quando escasseiam, estabilizando-se em K.", facts: s => { const t = M.growT(s.c); return [['year', F(t, 1)], ['N', `${Math.round(M.sN(t))}`]]; } },
  srate: { text: "O crescimento por indivíduo cai conforme a população fica superlotada: dependência da densidade.", facts: s => { const n = M.sN(M.growT(s.c)); return [['N', `${Math.round(n)}`], ["taxa per capita", `${F(M.perCap(n), 3)} por ano`]]; } },
  ...Object.fromEntries(M.AGES.pops.map((p, i) => [p.key, { text: `${p.name}: ${["cada novo grupo de crianças maior que o anterior", "cada novo grupo de crianças do mesmo tamanho que o anterior", "cada novo grupo de crianças menor que o anterior"][i]}. Vermelho: as crianças mais novas; azul: idades 15–44.`, facts: () => [["menos de 15", pct(M.YOUNG[pyr(p.key)])], ["65 anos ou mais", pct(M.OLD[pyr(p.key)])]] }])),
  ...Object.fromEntries(['low', 'rep', 'high'].map(key => [`tfr_${key}`, { text: `Taxa de fecundidade total (TFR) ${tfrCase(key).tfr}. Cada ponto é uma mulher; cada linha, uma geração.`, facts: () => [["mulheres por geração", gens(tfrCase(key).tfr)]] }])),
  tank: { text: "A população como um estoque: os nascimentos entram, as mortes saem. O nível sobe na taxa de crescimento natural.", facts: s => [['population', `${F(M.dblN(M.dblT(s.c)), 2)} × o início`]] },
  births: { text: `Nascimentos à taxa bruta de natalidade do Níger em 2023, ${N.cbr} por 1,000 pessoas por ano.`, facts: () => [['CBR', `${N.cbr} por 1,000`]] },
  deaths: { text: `Mortes à taxa bruta de mortalidade do Níger em 2023, ${N.cdr} por 1,000 pessoas por ano.`, facts: () => [['CDR', `${N.cdr} por 1,000`]] },
  dcurve: { text: `Um crescimento de ${M.NIGER_RNI}% ao ano dobra a população a cada ${Math.round(M.NIGER_DBL)} anos, aproximadamente: ×2, ×4, ×8.`, facts: s => { const t = M.dblT(s.c); return [['year', F(t, 1)], ['population', `${F(M.dblN(t), 2)} × o início`]]; } },
  cbr: { text: "A taxa bruta de natalidade: alta até as pessoas irem para as cidades, educarem seus filhos e usarem planejamento familiar.", facts: s => [['now', `${F(M.cbr(M.dtmX(s.c)), 1)} por 1,000`]] },
  cdr: { text: "A taxa bruta de mortalidade: cai primeiro, com melhor alimentação, água limpa, saneamento e medicina.", facts: s => [['now', `${F(M.cdr(M.dtmX(s.c)), 1)} por 1,000`]] },
  gap: { text: "Taxa de natalidade menos taxa de mortalidade: a taxa de crescimento natural. Maior no estágio 2.", facts: s => { const x = M.dtmX(s.c); return [['stage', `${M.stageOf(x) + 1}`], ['RNI', `${F(M.rni(M.cbr(x), M.cdr(x)), 2)}%`]]; } },
  dpop: { text: "A população, em sua própria escala: cresce mais rápido enquanto a diferença é grande.", facts: s => [['population', `${F(M.dtmPop(M.dtmX(s.c)), 1)} × o início`]] },
};
