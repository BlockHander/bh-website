// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const F = (x, n = 2) => (x < -5e-4 ? '−' : '') + Math.abs(x).toFixed(n);
const k = x => x.toLocaleString('en-US');                       // 20,000
const pct = x => `${Math.round(x * 100)}%`;
const E = M.levelEnergy, L = M.LOGI, X = M.EXPO, B = M.BOTTLE, Q = M.QUADS;
// the sum of squared shares, grouped: 4(5/20)^2, (17/20)^2 + 3(1/20)^2
const share = ns => { const N = ns.reduce((a, b) => a + b, 0), c = new Map(); ns.forEach(n => c.set(n, (c.get(n) || 0) + 1)); const t = [...c].map(([n, m]) => `${m > 1 ? m : ''}(${n}/${N})^2`); return t.length > 1 ? `\\left[${t.join(' + ')}\\right]` : t[0]; };

export const PAGES = [
  {
    kicker: "Capítulo 8", title: "Ecologia", sub: "energia e populações nas comunidades",
    body: `
      <p class="lede">A ecologia estuda como os organismos interagem entre si e com o ambiente, e como a energia e a matéria se movem entre eles.</p>
      <p>A pirâmide da figura é um ecossistema modelo. Os produtores captam ${k(E(0))} kcal de energia por metro quadrado a cada ano. Apenas cerca de um décimo disso chega aos herbívoros que se alimentam deles, um décimo da energia deles chega aos carnívoros, e assim por diante. O restante deixa cada nível como calor (em vermelho).</p>
      <p>O capítulo sobe pelos níveis de organização. Um <b>indivíduo</b> responde ao ambiente e equilibra um orçamento de energia. Uma <b>população</b>, os indivíduos de uma espécie em uma área, cresce até os recursos se esgotarem. Uma <b>comunidade</b>, todas as populações de uma área, é moldada pela forma como as espécies se alimentam, competem e ajudam umas às outras. Um <b>ecossistema</b> acrescenta as partes não vivas: água, solo, ar, luz.</p>
      <p>As últimas páginas perguntam o que mantém um ecossistema estável e o que acontece quando ele é perturbado.</p>`,
    cam: { target: [ST.pyr + 1.6, 0.2, 0], az: 26, el: 16, dist: 36 }, lit: 'heat', look: {}, scene: 'pyr',
    fig: "Energia através de um ecossistema",
  },
  {
    kicker: '8.1', title: "Respostas ao ambiente", sub: "comportamento e fisiologia que respondem a um sinal",
    body: `
      <p class="lede">Os organismos detectam mudanças no ambiente e respondem, por meio do comportamento ou da fisiologia, de maneiras que tendem a mantê-los vivos e se reproduzindo.</p>
      <p>As plantas também respondem. No <b>fototropismo</b>, um caule cresce em direção à luz; no <b>fotoperiodismo</b>, uma planta floresce quando a noite atinge certa duração. Entre os animais, uma <b>taxia</b> é um movimento orientado em direção a um estímulo ou para longe dele, como uma mariposa voando até uma luz. Uma <b>cinese</b> muda apenas a velocidade ou a taxa de giro de um movimento sem direção. Ser ativo à noite (<b>noturno</b>) ou de dia (<b>diurno</b>) e a resposta de luta ou fuga também são respostas.</p>
      <p><b>A figura.</b> Tatuzinhos-de-jardim em uma câmara de escolha andam rápido e quase em linha reta no papel seco, e devagar, virando com frequência, no papel úmido. Nenhum deles mira a umidade. Cada um simplesmente se demora ali, cerca de ${pct(M.MOIST_FRACTION)} do tempo neste modelo, e assim a metade úmida se enche. Isso é uma cinese.</p>
      <p><b>Testando o resultado.</b> Após 10 minutos, uma turma conta ${M.COUNT.moist} de ${M.COUNT.moist + M.COUNT.dry} tatuzinhos no lado úmido. A hipótese nula, sem preferência, prevê ${M.EXPECTED} e ${M.EXPECTED}:</p>
      <div class="eq">${tex(String.raw`\chi^2 = \sum \frac{(o-e)^2}{e} = \frac{(${M.COUNT.moist}-${M.EXPECTED})^2}{${M.EXPECTED}} + \frac{(${M.COUNT.dry}-${M.EXPECTED})^2}{${M.EXPECTED}} = ${F(M.CHI2, 1)}`)}</div>
      <p>Com duas categorias, há 1 grau de liberdade, e o valor crítico em <i>p</i> = 0.05 é ${M.CRIT.df1}. Como ${F(M.CHI2, 1)} > ${M.CRIT.df1}, rejeita-se a hipótese nula: os tatuzinhos não estão distribuídos ao acaso.</p>
      <p><b>Comunicação.</b> Os animais trocam informações por sinais visuais, sonoros, táteis, elétricos e químicos (um <b>feromônio</b> é um sinal químico). A dança do requebrado de uma abelha indica às companheiras de ninho onde há alimento; um grito de alarme avisa de um predador. Os sinais mudam o comportamento de quem os recebe.</p>
      <p><b>Comportamento e aptidão.</b> A seleção natural favorece comportamentos inatos e aprendidos que aumentam a sobrevivência e o sucesso reprodutivo. O comportamento cooperativo, como suricatos se revezando como sentinelas, ajuda a população a sobreviver.</p>
    `,
    cam: { target: [ST.bugs, 0, 0.2], az: 8, el: 46, dist: 17 }, lit: 'bugs', look: {}, scene: 'bugs',
    fig: "Tatuzinhos em uma câmara de escolha",
  },
  {
    kicker: '8.2', title: "Balanços de energia", sub: "endotérmicos, ectotérmicos e tamanho corporal",
    body: `
      <p class="lede">Todo organismo precisa de energia para manter suas células organizadas, crescer e se reproduzir. Com o tempo, a energia que ele absorve deve cobrir a energia que gasta.</p>
      <p>Os <b>endotérmicos</b> (aves e mamíferos) mantêm a temperatura corporal estável com o calor do próprio metabolismo. Os <b>ectotérmicos</b> (a maioria dos peixes, anfíbios, répteis e invertebrados) não têm aquecimento interno eficiente e tiram calor do ambiente, como um lagarto tomando sol sobre uma pedra. Com a mesma massa corporal, um ectotérmico precisa de muito menos comida, mas fica lento quando está frio.</p>
      <p><b>Tamanho do corpo.</b> A taxa metabólica por unidade de massa corporal diminui à medida que a massa aumenta: um animal pequeno tem mais superfície para cada grama de corpo, perde calor mais rápido e precisa queimar combustível mais rápido para repô-lo. A curva é um ajuste empírico para mamíferos, ${M.KLEIBER.a}<i>M</i><sup>${M.KLEIBER.b}</sup> watts para o corpo todo, ou seja, ${M.KLEIBER.a}<i>M</i><sup>−0.25</sup> watts por quilograma:</p>
      <table class="data">
        <tr><th>animal</th><th>massa</th><th>corpo todo</th><th>por kg</th></tr>
        ${M.ANIMALS.map(([n, m]) => `<tr><td>${n}</td><td>${k(m)} kg</td><td>${+M.bmr(m).toPrecision(2)} W</td><td>${F(M.perKg(m), 2)} W/kg</td></tr>`).join('')}
      </table>
      <p>Um elefante gasta muito mais energia no total do que um camundongo, mas cada quilograma de camundongo gasta ${Math.round(M.perKg(0.02) / M.perKg(4000))} vezes mais do que um quilograma de elefante. As setas vermelhas na figura mostram o calor de cada quilograma.</p>
      <p><b>Ganho ou perda líquida.</b> Um organismo que absorve mais energia do que gasta armazena o excesso, como gordura ou amido, e cresce. Um que absorve menos queima suas reservas e perde massa; se isso continuar, ele morre. A reprodução é cara, então muitos organismos só se reproduzem quando há energia em abundância, em uma estação específica.</p>`,
    cam: { target: [ST.meta + 0.2, 0, 0], az: -10, el: 6, dist: 36 }, lit: 'mheat', look: {}, scene: 'meta',
    fig: "Taxa metabólica por quilograma",
  },
  {
    kicker: '8.2', title: "A energia flui pelos níveis tróficos", sub: "cerca de um décimo é repassado, o resto se perde como calor",
    body: `
      <p class="lede">Na maioria dos ecossistemas, a energia entra como luz solar, passa de organismo a organismo como alimento e sai como calor. Ela flui em um só sentido; não circula.</p>
      <p>Os <b>autótrofos</b> (produtores) captam energia do mundo físico: os organismos fotossintetizantes, da luz, e as bactérias e arqueias <b>quimiossintetizantes</b>, em fontes hidrotermais do fundo do mar, por exemplo, de substâncias químicas inorgânicas. Os <b>heterótrofos</b> (consumidores) obtêm energia comendo outros organismos. Os <b>decompositores</b>, como fungos e bactérias, degradam matéria morta e resíduos.</p>
      <p>Cada etapa de alimentação é um <b>nível trófico</b>. Uma <b>cadeia alimentar</b> segue um caminho de alimentação; uma <b>teia alimentar</b> mostra todos eles.</p>
      <table class="data">
        <tr><th>nível</th><th>energia armazenada (kcal/m²/ano)</th></tr>
        ${M.LEVELS.map((v, i) => `<tr><td>${v.name}</td><td>${k(E(i))}</td></tr>`).join('')}
      </table>
      <p>Apenas cerca de ${pct(M.EFF)} da energia de um nível se torna biomassa no seguinte. O restante é usado na respiração celular e perdido como calor, ou nunca é comido, ou não é digerido e passa para os decompositores. Os cubos da figura têm volumes em escala: cada um é um décimo do que está abaixo. O nível do topo recebe ${E(3) / E(0) * 100}% do que os produtores armazenaram, e por isso as cadeias alimentares raramente têm mais de quatro ou cinco níveis.</p>
      <p>A <b>produtividade primária</b> é a taxa em que os produtores armazenam energia. A produtividade primária <b>bruta</b> é tudo o que a fotossíntese capta; a produtividade primária <b>líquida</b> é o que sobra após a respiração dos próprios produtores, PPL = PPB − R, e é o que os consumidores podem comer.</p>
      <p><b>Exemplo.</b> Dois frascos de água de lagoa começam com ${F(B.initial, 1)} mg/L de O<sub>2</sub> dissolvido. Após um dia, o mantido na luz marca ${F(B.light, 1)} mg/L e o mantido no escuro marca ${F(B.dark, 1)} mg/L. No escuro há apenas respiração: R = ${F(B.initial, 1)} − ${F(B.dark, 1)} = ${F(M.RESP, 1)}. Na luz, a produtividade líquida é ${F(B.light, 1)} − ${F(B.initial, 1)} = ${F(M.NET_P, 1)}. Então PPB = ${F(M.NET_P, 1)} + ${F(M.RESP, 1)} = ${F(M.GROSS_P, 1)} mg de O<sub>2</sub>/L por dia.</p>`,
    cam: { target: [ST.pyr + 1.4, 0.0, 0], az: 16, el: 12, dist: 33 }, lit: 'passed', look: {}, scene: 'pyr',
    fig: "Uma pirâmide de energia",
  },
  {
    kicker: '8.2', title: "Ciclos da matéria", sub: "carbono, nitrogênio, fósforo e água",
    body: `
      <p class="lede">A energia flui por um ecossistema e se perde, mas seus átomos permanecem. Carbono, nitrogênio, fósforo e água se movem entre seres vivos e reservatórios não vivos repetidamente: são os <b>ciclos biogeoquímicos</b>.</p>
      <p>O <b>carbono</b> está em todo carboidrato, lipídio, proteína e ácido nucleico. A fotossíntese retira CO<sub>2</sub> do ar e o transforma em açúcar (em preto, na figura); os consumidores o obtêm comendo. A respiração celular, de produtores, consumidores e decompositores, o devolve como CO<sub>2</sub>. O oceano dissolve CO<sub>2</sub> e o libera (em azul). A queima de combustíveis fósseis devolve, em décadas, carbono que ficou enterrado por milhões de anos (em vermelho), e por isso o CO<sub>2</sub> atmosférico aumenta.</p>
      <p>O <b>nitrogênio</b> está nas proteínas e nos ácidos nucleicos. O ar tem 78% de N<sub>2</sub>, que a maioria dos organismos não consegue usar. A <b>fixação do nitrogênio</b> por bactérias, algumas delas nos nódulos das raízes de leguminosas, transforma N<sub>2</sub> em amônia (NH<sub>3</sub>, como NH<sub>4</sub><sup>+</sup> no solo). A <b>nitrificação</b>, feita por outras bactérias, transforma amônio em nitrato (NO<sub>3</sub><sup>−</sup>). As plantas absorvem amônio e nitrato; os decompositores devolvem amônio a partir da matéria morta (<b>amonificação</b>); a <b>desnitrificação</b> por bactérias devolve N<sub>2</sub> ao ar.</p>
      <p>O <b>fósforo</b> está nos ácidos nucleicos, no ATP e nos fosfolipídios. Ele não tem fase gasosa importante: entra nos ecossistemas como fosfato liberado pelo intemperismo das rochas, passa pelas teias alimentares e se deposita em sedimentos que voltam a ser rocha. O processo é lento, por isso o fósforo costuma limitar o crescimento.</p>
      <p>A <b>água</b> evapora de oceanos e lagos e transpira das folhas, condensa-se e cai como precipitação, e retorna como escoamento superficial e água subterrânea.</p>
      <table class="data">
        <tr><th>ciclo</th><th>principal reservatório</th><th>para os seres vivos</th></tr>
        <tr><td>carbono</td><td>CO<sub>2</sub> atmosférico, oceano, rocha</td><td>fotossíntese</td></tr>
        <tr><td>nitrogênio</td><td>N<sub>2</sub> atmosférico</td><td>fixação, depois absorção</td></tr>
        <tr><td>fósforo</td><td>rocha e sedimento</td><td>absorção de fosfato</td></tr>
        <tr><td>água</td><td>oceano</td><td>absorção pelas raízes</td></tr>
      </table>`,
    cam: { target: [ST.carbon + 0.3, -0.5, 0], az: 6, el: 14, dist: 32 }, lit: 'burn', look: {}, scene: 'carbon',
    fig: "O ciclo do carbono",
  },
  {
    kicker: '8.3', title: "Crescimento populacional", sub: "recursos ilimitados, crescimento exponencial",
    body: `
      <p class="lede">Uma população é o conjunto de indivíduos de uma espécie que vive em uma área. Ela cresce por nascimentos e diminui por mortes (e por migração, deixada de lado aqui).</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = B - D`)}</div>
      <p>em que <i>N</i> é o tamanho da população e <i>B</i> e <i>D</i> são os nascimentos e as mortes por unidade de tempo. Com alimento e espaço ilimitados e sem doenças, cada indivíduo contribui à taxa mais alta da espécie, a <b>taxa máxima de crescimento per capita</b> <i>r</i><sub>max</sub>:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N`)}</div>
      <p>A taxa de crescimento é proporcional ao tamanho: quanto mais indivíduos, mais rápido surgem outros. Isso é o <b>crescimento exponencial</b>, uma curva em forma de J. Na figura, a reta vermelha é a inclinação da curva, <i>dN</i>/<i>dt</i>. Ela fica mais inclinada à medida que <i>N</i> aumenta.</p>
      <p><b>A figura.</b> ${X.N0} indivíduos com <i>r</i><sub>max</sub> = ${X.r} por ano. Depois de ${X.tMax} anos, há ${k(Math.round(M.expN(X.tMax)))}. Cada ponto à direita representa dez indivíduos.</p>
      <p><b>Exemplo.</b> Quando esta população chega a ${M.EXPO_EX.N}:</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = ${M.EXPO_EX.r} \times ${M.EXPO_EX.N} = ${M.EXPO_EX.r * M.EXPO_EX.N}\ \text{individuals per year}`)}</div>
      <p>O crescimento exponencial ocorre quando os recursos são abundantes: bactérias em caldo novo, uma espécie recém-chegada a um habitat vazio, uma população se recuperando após uma queda brusca. Ele nunca dura.</p>`,
    cam: { target: [ST.expo + 0.3, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'etan', look: {}, scene: 'expo',
    fig: "Crescimento exponencial",
  },
  {
    kicker: '8.4', title: "A densidade limita o crescimento", sub: "o modelo logístico e a capacidade de suporte",
    body: `
      <p class="lede">Conforme uma população cresce, cada indivíduo recebe menos alimento, espaço e abrigo. O crescimento desacelera e para na <b>capacidade de suporte</b> <i>K</i>, a maior população que o habitat consegue sustentar.</p>
      <div class="eq">${tex(String.raw`\frac{dN}{dt} = r_{\max} N \, \frac{K - N}{K}`)}</div>
      <p>O fator (<i>K</i> − <i>N</i>)/<i>K</i> é a fração da capacidade ainda não utilizada. Perto de <i>N</i> = 0, ele é próximo de 1 e o crescimento é quase exponencial; em <i>N</i> = <i>K</i>, ele vale 0; acima de <i>K</i>, é negativo e a população diminui. A curva tem forma de S: <b>crescimento logístico</b>.</p>
      <p><b>A figura.</b> O mesmo início de 8.3, ${L.N0} indivíduos com <i>r</i><sub>max</sub> = ${L.r}, agora com <i>K</i> = ${L.K}. A curva cinza é o crescimento exponencial com o mesmo <i>r</i><sub>max</sub>.</p>
      <table class="data">
        <tr><th><i>N</i></th>${M.LOGI_EX.map(([N]) => `<td>${N}</td>`).join('')}</tr>
        <tr><th><i>dN</i>/<i>dt</i> por ano</th>${M.LOGI_EX.map(([, r]) => `<td>${+r.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>O crescimento é mais rápido em <i>N</i> = <i>K</i>/2 = ${L.K / 2}: ${L.r} × ${L.K / 2} × ½ = ${M.MAX_RATE} por ano.</p>
      <p><b>Fatores dependentes da densidade</b> ficam mais fortes à medida que a população se torna mais densa: competição por alimento e locais de nidificação, predação, doenças e parasitas que passam de hospedeiro para hospedeiro e o acúmulo de resíduos. Eles mantêm a população perto de <i>K</i>. <b>Fatores independentes da densidade</b> atingem a população qualquer que seja a densidade: uma geada, uma seca, um incêndio, uma enchente.</p>`,
    cam: { target: [ST.logi + 0.6, -0.2, 0], az: -6, el: 4, dist: 37 }, lit: 'lcurve', look: {}, scene: 'logi',
    fig: "Crescimento logístico",
  },
  {
    kicker: '8.5', title: "Ecologia de comunidades", sub: "como as espécies afetam umas às outras",
    body: `
      <p class="lede">Uma comunidade é o conjunto de todas as populações que vivem em uma área. Sua estrutura é formada pelas espécies que ela abriga, pela quantidade de cada uma e pelo modo como interagem.</p>
      <table class="data">
        <tr><th>interação</th><th>espécie 1</th><th>espécie 2</th><th>exemplo</th></tr>
        ${M.INTERACTIONS.map(([n, a, b, e]) => `<tr><td>${n}</td><td>${a}</td><td>${b}</td><td>${e}</td></tr>`).join('')}
      </table>
      <p>(+ beneficiada, − prejudicada, 0 não afetada.) No <b>mutualismo</b>, ambas ganham; no <b>comensalismo</b>, uma ganha e a outra não é afetada. Predação, herbivoria e parasitismo alimentam uma espécie à custa da outra.</p>
      <p><b>Competição.</b> Duas espécies que precisam exatamente do mesmo recurso limitado não podem coexistir por muito tempo: uma exclui a outra (<b>exclusão competitiva</b>). Espécies que se sobrepõem costumam dividir o recurso, alimentando-se em alturas ou horários diferentes, e assim coexistem (<b>partição de recursos</b>).</p>
      <p><b>Predador e presa.</b> Quando as presas são abundantes, os predadores se alimentam bem e seu número aumenta. Mais predadores comem mais presas, e as presas diminuem. Com pouco para comer, os predadores diminuem, e as presas se recuperam. Na figura, as presas (preto) atingem o pico no ano ${M.PP.period / 4}; os predadores (vermelho) atingem o pico ${M.PP.period / 4} anos depois, um quarto do ciclo de ${M.PP.period} anos de atraso.</p>
      <p>As interações moldam uma comunidade mais do que qualquer espécie isolada: um predador pode manter sob controle um competidor superior e, assim, permitir que mais espécies persistam.</p>`,
    cam: { target: [ST.pp + 0.2, -0.2, 0], az: -6, el: 4, dist: 30 }, lit: 'pred', look: {}, scene: 'pp',
    fig: "Ciclos de predador e presa",
  },
  {
    kicker: '8.6', title: "Biodiversidade", sub: "por que muitas espécies tornam um ecossistema mais robusto",
    body: `
      <p class="lede">Ecossistemas com mais biodiversidade costumam ser mais resilientes: resistem melhor a doenças, secas ou outras mudanças e se recuperam delas melhor do que os ecossistemas simples.</p>
      <p><b>Medindo a diversidade.</b> A diversidade depende de quantas espécies existem e de quão uniformemente os indivíduos se distribuem entre elas. O <b>índice de diversidade de Simpson</b> combina os dois fatores:</p>
      <div class="eq">${tex(String.raw`\text{SDI} = 1 - \sum \left(\frac{n}{N}\right)^2`)}</div>
      <p>em que <i>n</i> é o número de indivíduos de uma espécie e <i>N</i> é o total de todas as espécies. Ele vai de 0 (uma espécie) até perto de 1 (muitas espécies em números iguais).</p>
      <p><b>A figura.</b> Duas parcelas, cada uma com 20 plantas das mesmas 4 espécies.</p>
      <div class="eq">${tex(String.raw`\text{A: } 1 - ${share(Q.even)} = ${F(M.SDI_EVEN)}`)}</div>
      <div class="eq">${tex(String.raw`\text{B: } 1 - ${share(Q.uneven)} = ${F(M.SDI_UNEVEN)}`)}</div>
      <p>Uma praga mata a espécie vermelha. A parcela A mantém ${pct(M.standing(Q.even, 1))} de suas plantas; a parcela B, dominada por essa espécie, mantém ${pct(M.standing(Q.uneven, 1))}. A diversidade genética dentro de uma população funciona do mesmo modo: uma lavoura de plantas geneticamente idênticas pode ser destruída por uma única doença.</p>
      <p><b>Espécies-chave.</b> Algumas espécies têm um efeito muito maior do que seu número sugere. As lontras-marinhas comem ouriços-do-mar, que pastam nas algas kelp; onde as lontras foram caçadas até desaparecer, os ouriços se multiplicaram e devastaram as florestas de kelp, e as muitas espécies que viviam nelas desapareceram juntas. Quando uma <b>espécie-chave</b> é removida, o ecossistema muitas vezes entra em colapso.</p>
      <p>Os produtores, na base de toda teia alimentar, e fatores abióticos como água, nutrientes e temperatura também determinam quanta diversidade um ecossistema pode abrigar.</p>`,
    cam: { target: [ST.div, 0.1, 0], az: 0, el: 34, dist: 26 }, lit: 'blight', look: {}, scene: 'div',
    fig: "Diversidade e uma praga",
  },
  {
    kicker: '8.7', title: "Perturbações nos ecossistemas", sub: "invasores, mudanças humanas e eventos naturais",
    body: `
      <p class="lede">Um ecossistema moldado ao longo de muito tempo pode mudar rapidamente quando algo novo chega ou as condições se alteram.</p>
      <p><b>Espécies invasoras.</b> Uma espécie levada para um lugar novo pode encontrar recursos e nenhum predador, parasita ou competidor que a mantenha sob controle como em sua terra de origem. Ela cresce exponencialmente e toma conta de um nicho. Os mexilhões-zebra, nativos da região dos mares Negro e Cáspio, chegaram aos Grandes Lagos na água de lastro dos navios, na década de 1980. Eles filtram o fitoplâncton da água, deixando menos para o zooplâncton e para os mexilhões nativos, e se fixam nas conchas dos mexilhões nativos e os sufocam.</p>
      <p><b>A figura</b> mostra uma teia de lago modelo: à medida que o invasor vermelho cresce, o fitoplâncton diminui, os mexilhões nativos quase desaparecem e a perda sobe pela teia até os peixes.</p>
      <p><b>A atividade humana</b> muda os ambientes mais rápido do que muitas populações conseguem se adaptar: habitats destruídos ou fragmentados, sobre-exploração, poluição e mudança climática.</p>
      <p><b>Eutrofização.</b> Fertilizantes e esgoto levam nitrogênio e fósforo a lagos e costas. As algas proliferam e depois morrem; os decompositores que as degradam consomem o oxigênio dissolvido; peixes e outros animais morrem sufocados. O resultado é uma “zona morta” hipóxica.</p>
      <p><b>Biomagnificação.</b> Uma toxina persistente, como o DDT ou o metilmercúrio, é armazenada na gordura em vez de ser excretada. Cada consumidor come muitas presas e retém a toxina delas, de modo que a concentração aumenta a cada nível trófico e é mais alta nos predadores de topo. O DDT afinou as cascas dos ovos de águias e pelicanos.</p>
      <p><b>Eventos naturais</b> também causam perturbações: erupções vulcânicas, El Niño, enchentes e incêndios e, ao longo do tempo geológico, o movimento dos continentes e impactos de asteroides que causaram extinções em massa. Depois de cada um, as linhagens sobreviventes se diversificaram nos nichos esvaziados.</p>`,
    cam: { target: [ST.web + 0.5, -0.6, 0], az: -8, el: 6, dist: 27 }, lit: 'zebra', look: {}, scene: 'web',
    fig: "Um invasor em uma teia alimentar",
  },
];

const n0 = s => M.invasion(s.c);
const node = key => M.NODES.find(n => n.key === key);
const rel = (key, s) => pct(M.size(node(key), n0(s)));
export const PLATES = {
  chamber: { text: "Uma câmara de escolha: uma bandeja com papel-filtro úmido de um lado e seco do outro. Os bichinhos podem cruzar livremente.", facts: () => [['bugs', `${M.CHAMBER.n}`]] },
  moist: { text: "A metade úmida. Os tatuzinhos-de-jardim (isópodes) respiram com brânquias que precisam ficar úmidas, então lugares úmidos ajudam na sobrevivência.", facts: s => [["bugs aqui agora", `${M.onMoist(s.c)}`]] },
  bugs: { text: "Cada bichinho anda ao acaso. No papel úmido, ele fica mais lento e vira mais; no papel seco, acelera. Como permanece onde está úmido, passa a maior parte do tempo ali: uma cinesia, não uma taxia.", facts: s => [["lado úmido", `${M.onMoist(s.c)}`], ["lado seco", `${M.CHAMBER.n - M.onMoist(s.c)}`], ["tempo no lado úmido, cada tatuzinho", pct(M.MOIST_FRACTION)]] },
  mcurve: { text: "Taxa metabólica basal por quilograma de mamíferos, em função da massa corporal em escala logarítmica. Mamíferos pequenos queimam combustível muito mais rápido por quilograma.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["por kg", `${F(M.perKg(m))} W/kg`]]; } },
  body: { text: "O corpo cresce com sua massa, e sua produção total de calor também cresce, mas mais devagar que a massa.", facts: s => { const m = 10 ** M.metaLog(s.c); return [['mass', `${+m.toPrecision(2)} kg`], ["corpo inteiro", `${+M.bmr(m).toPrecision(2)} W`]]; } },
  mheat: { text: "Calor perdido por cada quilograma. Um corpo pequeno tem mais superfície por quilograma, perde calor mais rápido e precisa produzi-lo mais rápido.", facts: s => [["por kg", `${F(M.perKg(10 ** M.metaLog(s.c)))} W/kg`]] },
  ...Object.fromEntries(M.LEVELS.map((v, i) => [v.key, { text: `${v.name} (${v.eg}). ${i ? `Eles recebem cerca de ${pct(M.EFF)} da energia armazenada pelo nível abaixo.` : "Eles capturam energia luminosa e a armazenam em moléculas orgânicas."}`, facts: () => [["energia armazenada", `${k(E(i))} kcal/m²/yr`], ["fração dos produtores", `${+(E(i) / E(0) * 100).toPrecision(2)}%`]] }])),
  sun: { text: "A luz solar. Os produtores capturam apenas uma pequena parte da luz que os atinge; essa parte capturada é a base da pirâmide.", facts: () => [] },
  heat: { text: "Cerca de 90% da energia de cada nível nunca chega ao seguinte: é usada na respiração e perdida como calor, ou acaba em matéria não consumida ou não digerida, destinada aos decompositores.", facts: () => [["perdida a cada etapa", pct(1 - M.EFF)]] },
  passed: { text: "Cerca de 10% da energia de cada nível se torna biomassa no nível acima.", facts: () => [["transferida a cada etapa", pct(M.EFF)]] },
  atm: { text: "O dióxido de carbono no ar. A fotossíntese o remove; a respiração e a combustão o devolvem.", facts: () => [] },
  soil: { text: "Folhas mortas, madeira, corpos e resíduos. Os decompositores devolvem o carbono ao ar como CO₂ por meio da respiração.", facts: () => [] },
  ocean: { text: "O oceano dissolve o CO₂ do ar e o libera; ele guarda muito mais carbono que a atmosfera.", facts: () => [] },
  fossil: { text: "Carvão, petróleo e gás: restos de organismos soterrados por milhões de anos. Queimá-los lança CO₂ no ar mais depressa do que o ciclo o remove.", facts: () => [] },
  plants: { text: "Os produtores fixam o CO₂ em açúcar pela fotossíntese e liberam parte dele de volta pela própria respiração celular.", facts: () => [] },
  animals: { text: "Os consumidores obtêm carbono no alimento, eliminam parte como CO₂ pela respiração e deixam o restante nos dejetos e, por fim, no próprio corpo.", facts: () => [] },
  photo: { text: "Carbono entrando nos seres vivos: fotossíntese a partir do ar e alimentação, do produtor ao consumidor.", facts: () => [] },
  resp: { text: "A respiração celular de produtores, consumidores e decompositores devolve carbono ao ar como CO₂. A matéria morta leva carbono ao solo.", facts: () => [] },
  exchange: { text: "O CO₂ se dissolve na água do mar onde o ar tem mais e sai onde a água tem mais.", facts: () => [] },
  burn: { text: "Combustão de combustíveis fósseis: carbono armazenado por milhões de anos devolvido ao ar em décadas.", facts: () => [] },
  ecurve: { text: `Crescimento exponencial a partir de ${X.N0} indivíduos, com r_max = ${X.r} por ano: N = ${X.N0}e^(${X.r}t).`, facts: s => { const t = M.expT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.expN(t))}`]]; } },
  etan: { text: "A inclinação da curva, dN/dt = r_max N. Ela cresce em proporção a N.", facts: s => { const N = M.expN(M.expT(s.c)); return [['N', `${Math.round(N)}`], ['dN/dt', `${Math.round(X.r * N)} por ano`]]; } },
  epop: { text: "A própria população. Cada ponto representa dez indivíduos.", facts: s => [['N', `${Math.round(M.expN(M.expT(s.c)))}`]] },
  lexp: { text: "Crescimento exponencial com o mesmo r_max, para comparação. Os dois só concordam enquanto N está muito abaixo de K.", facts: () => [] },
  lK: { text: `A capacidade de suporte, K = ${L.K}: a maior população que o habitat consegue sustentar.`, facts: () => [['K', `${L.K}`], ['K/2', `${L.K / 2}`]] },
  lcurve: { text: "Crescimento logístico: quase exponencial no início, mais rápido em K/2, estabilizando em K.", facts: s => { const t = M.logT(s.c); return [['t', `${F(t, 1)} yr`], ['N', `${Math.round(M.logN(t))}`]]; } },
  ltan: { text: "A taxa de crescimento dN/dt = r_max N (K − N)/K: pequena no início, máxima em K/2, nula em K.", facts: s => { const N = M.logN(M.logT(s.c)); return [['N', `${Math.round(N)}`], ["(K − N)/K", F((L.K - N) / L.K)], ['dN/dt', `${F(M.logRate(N), 1)} por ano`]]; } },
  lpop: { text: "A população. Cada ponto representa dez indivíduos.", facts: s => [['N', `${Math.round(M.logN(M.logT(s.c)))}`]] },
  prey: { text: "As presas. Aumentam quando os predadores são escassos e despencam quando os predadores são muitos.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['prey', `${Math.round(M.prey(t))}`]]; } },
  pred: { text: "Os predadores. O número deles acompanha o das presas, um quarto de ciclo depois.", facts: s => { const t = M.ppT(s.c); return [['year', F(t, 1)], ['predators', `${Math.round(M.pred(t))}`]]; } },
  quadA: { text: `Parcela A: ${Q.even.join(', ')} plantas de quatro espécies. Números parecidos dão um índice de Simpson alto.`, facts: s => [["índice de Simpson", F(M.SDI_EVEN)], ["plantas em pé", pct(M.standing(Q.even, M.blight(s.c)))]] },
  quadB: { text: `Parcela B: ${Q.uneven.join(', ')}. As mesmas quatro espécies, mas uma domina, então o índice é baixo.`, facts: s => [["índice de Simpson", F(M.SDI_UNEVEN)], ["plantas em pé", pct(M.standing(Q.uneven, M.blight(s.c)))]] },
  blight: { text: `A espécie vermelha, atingida por uma doença que mata só ela. Onde é uma de quatro espécies equilibradas, perde-se pouco; onde domina, perde-se a maior parte da parcela.`, facts: s => [['wilted', pct(M.blight(s.c))]] },
  ...Object.fromEntries(M.NODES.map(n => [n.key, { text: {
    phyto: "Fitoplâncton: os produtores do lago. Os mexilhões-zebra o filtram da água.",
    zoo: "O zooplâncton se alimenta do fitoplâncton; com menos alimento, há menos zooplâncton.",
    native: "Os mexilhões nativos também filtram o fitoplâncton. Perdem o alimento para o invasor e ficam sufocados quando os mexilhões-zebra se fixam em suas conchas.",
    zebra: "Mexilhões-zebra: introduzidos, sem predadores, parasitas ou competidores que os contenham, crescem exponencialmente.",
    smallfish: "Peixes pequenos comem zooplâncton, então a perda chega a eles um nível acima.",
    bigfish: "O walleye, um predador de topo, come peixes pequenos: a perda chega a ele por último e com menor intensidade.",
  }[n.key], facts: s => n.key === 'zebra' ? [["abundância (do seu pico)", pct(n0(s))]] : [["tamanho em relação a antes da invasão", rel(n.key, s)]] }])),
  links: { text: "Cada ligação aponta do que é comido para quem come, como o fluxo de energia.", facts: () => [] },
};
