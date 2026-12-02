// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js. Topic numbers follow the 2025 AP Biology framework (Unit 7).
import * as M from './model.js';
import { ST } from './world.js';
import { tex } from '../engine/tex.js';

const f2 = x => x.toFixed(2), f3 = x => x.toFixed(3), pc = x => `${Math.round(x * 100)}%`;
const Mo = M.MOTH, Dr = M.DRUG, A = M.ART;
const smallFix = M.DRIFT_SMALL.map(M.fixedAt), smallEnd = M.DRIFT_SMALL.map(l => l[M.DRIFT.gens]);
const largeEnd = M.DRIFT_LARGE.map(l => l[M.DRIFT.gens]);
const hx = M.hw(M.HWX_P), hc = M.hw(M.HWC_P);

export const PAGES = [
  {
    kicker: "Capítulo 7", title: "Seleção natural", sub: "como as populações mudam ao longo das gerações",
    body: `
      <p class="lede">Uma população evolui quando sua constituição genética muda de uma geração para a seguinte. A seleção natural é a mudança que resulta de algumas características hereditárias deixarem mais descendentes do que outras.</p>
      <p>Na figura, mariposas pousam em uma casca escurecida pela fuligem. As aves encontram as mariposas claras com facilidade e as comem; as escuras são difíceis de ver. As sobreviventes se reproduzem, e seus descendentes se parecem com elas. Geração após geração, a forma escura se espalha: ${M.MOTHS[0].n} de ${Mo.n} mariposas no início, ${M.MOTHS[Mo.gens].n} após ${Mo.gens} gerações.</p>
      <p>Nenhuma mariposa mudou de cor. A seleção age sobre indivíduos, mas é a <b>população</b> que evolui.</p>
      <p>Este capítulo trata de como a seleção funciona e sobre o que ela age, das outras forças que mudam as frequências alélicas (deriva, fluxo gênico, mutação), do modelo de Hardy–Weinberg para uma população que não está evoluindo, das evidências da evolução e da ancestralidade comum, de como se leem as árvores de parentesco, de como surgem novas espécies e de como a vida pode ter começado.</p>
    `,
    cam: { target: [ST.moths + 0.5, 0.3, 0], az: 10, el: 6, dist: 32 }, lit: 'moths', look: {}, scene: 'moths',
    fig: "Mariposas em casca escura",
  },
  {
    kicker: '7.1', title: "Introdução à seleção natural", sub: "variação, herança, superprodução, sucesso diferencial",
    body: `
      <p class="lede">A seleção natural decorre de quatro observações sobre qualquer população.</p>
      <table class="data">
        <tr><th>1</th><td>Os indivíduos <b>variam</b> em suas características.</td></tr>
        <tr><th>2</th><td>Parte dessa variação é <b>hereditária</b>: passa dos pais para os filhos pelos genes.</td></tr>
        <tr><th>3</th><td>Nascem mais descendentes do que podem sobreviver, então os indivíduos <b>competem</b> por recursos limitados.</td></tr>
        <tr><th>4</th><td>Os que têm características hereditárias mais adequadas ao ambiente sobrevivem e se reproduzem mais.</td></tr>
      </table>
      <p>Assim, as características hereditárias favorecidas se tornam mais comuns na geração seguinte. O <b>ambiente</b> decide quais características são favorecidas e, quando ele muda, a direção da seleção também muda.</p>
      <p><b>A mariposa-salpicada.</b> Na Inglaterra industrial, a fuligem escureceu os troncos das árvores e a forma escura se tornou comum. Quando a poluição do ar diminuiu, os troncos clarearam e a forma clara voltou.</p>
      <p><b>Um modelo.</b> Suponha que as aves comam ${pc(Mo.s)} das mariposas claras a cada geração e nenhuma das escuras. Se uma fração <i>f</i> é escura, a fração de escuras entre as sobreviventes é</p>
      <div class="eq">${tex(String.raw`f' = \frac{f}{f + (1-f)(1-${Mo.s})}`)}</div>
      <table class="data">
        <tr><th>geração</th>${[0, 2, 4, 6, 8].map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>escuras, esperado</th>${[0, 2, 4, 6, 8].map(g => `<td>${f2(M.MOTH_F[g])}</td>`).join('')}</tr>
        <tr><th>escuras, na figura</th>${[0, 2, 4, 6, 8].map(g => `<td>${M.MOTHS[g].n}/${Mo.n}</td>`).join('')}</tr>
      </table>
      <p>A seleção não é aleatória, mas a variação que ela separa surge por mutação aleatória. Uma mariposa não pode se tornar escura só porque ser escura ajudaria.</p>
    `,
    cam: { target: [ST.moths + 0.6, 0.3, 0], az: -12, el: 4, dist: 31 }, lit: 'freq', look: {}, scene: 'moths',
    fig: "A forma escura se espalha",
  },
  {
    kicker: '7.2', title: "A seleção natural age sobre os fenótipos", sub: "seleção direcional, estabilizadora e disruptiva",
    body: `
      <p class="lede">A seleção age sobre os <b>fenótipos</b>, as características que um organismo apresenta, e, por meio deles, sobre os genes que os produzem. Sua pressão vem do ambiente: predadores, clima, alimento, doenças, competidores.</p>
      <p>Em cada painel, o cinza é a distribuição da característica antes da seleção, o azul mostra quão bem cada valor da característica sobrevive e se reproduz, e o vermelho é a população após ${M.SEL.gens} gerações.</p>
      <table class="data">
        <tr><th>seleção</th><th>favorece</th><th>a população</th></tr>
        <tr><td><b>direcional</b></td><td>um extremo</td><td>a média se desloca em direção a ele</td></tr>
        <tr><td><b>estabilizadora</b></td><td>o meio</td><td>a variação diminui</td></tr>
        <tr><td><b>disruptiva</b></td><td>ambos os extremos</td><td>se divide em duas formas</td></tr>
      </table>
      <p><b>Direcional.</b> Depois que uma seca em Galápagos deixou principalmente sementes grandes e duras, os tentilhões-terrestres com bicos mais profundos sobreviveram melhor, e a profundidade média do bico na geração seguinte foi maior.</p>
      <p><b>Estabilizadora.</b> Bebês humanos com peso ao nascer muito baixo ou muito alto historicamente sobreviveram menos do que os de peso médio.</p>
      <p><b>Disruptiva.</b> Em um tentilhão africano, as aves de bico pequeno comem sementes moles e as de bico grande quebram sementes duras; os bicos médios não se saem bem em nenhuma das duas.</p>
      <p><b>A seleção sexual</b> favorece características que conquistam parceiros, como a cauda do pavão, mesmo quando elas dificultam a sobrevivência.</p>
    `,
    cam: { target: [ST.sel + 0.1, 0.65, 0], az: -6, el: 3, dist: 30 }, lit: 'directional', look: {}, scene: 'sel',
    fig: "Três maneiras de remodelar uma população",
  },
  {
    kicker: '7.3', title: "Seleção artificial", sub: "os humanos escolhem quem se reproduz",
    body: `
      <p class="lede">Na <b>seleção artificial</b>, as pessoas decidem quais indivíduos se reproduzem, escolhendo as características que desejam. O mecanismo é o mesmo da seleção natural; o agente seletivo é o ser humano.</p>
      <p>Um criador mantém como genitores os ${pc(A.keep)} mais altos de uma lavoura a cada geração. Na geração 0, a lavoura tem média de ${A.m0} cm; toda planta mantida tem pelo menos ${M.artCut(0).toFixed(1)} cm, e as plantas mantidas têm média de ${(A.m0 + M.ART_GAIN).toFixed(1)} cm. Seus descendentes têm média de ${M.ART_MEAN[1].toFixed(1)} cm: mais altos, mas menos altos que os pais, porque parte da variação na altura vinha do solo e da água, e não dos genes.</p>
      <table class="data">
        <tr><th>geração</th>${M.ART_MEAN.map((_, g) => `<td>${g}</td>`).join('')}</tr>
        <tr><th>altura média (cm)</th>${M.ART_MEAN.map(m => `<td>${m.toFixed(1)}</td>`).join('')}</tr>
      </table>
      <p>A seleção apenas separa a variação que já existe e é hereditária.</p>
      <p><b>Uma espécie selvagem, muitas culturas.</b> A mostarda selvagem, <i>Brassica oleracea</i>, foi melhorada até originar:</p>
      <table class="data">
        <tr><th>selecionada por</th><th>cultura</th></tr>
        <tr><td>folhas</td><td>couve</td></tr>
        <tr><td>gema terminal</td><td>repolho</td></tr>
        <tr><td>gemas laterais</td><td>couve-de-bruxelas</td></tr>
        <tr><td>flores e caules</td><td>brócolis</td></tr>
        <tr><td>caule</td><td>couve-rábano</td></tr>
      </table>
      <p>As raças de cães, todas descendentes dos lobos, são outro exemplo. Suas grandes diferenças surgiram em poucos milhares de anos.</p>
    `,
    cam: { target: [ST.art + 0.3, 0.45, 0], az: -8, el: 4, dist: 26 }, lit: 'chosen', look: {}, scene: 'art',
    fig: "Cruzando o quinto mais alto",
  },
  {
    kicker: '7.4', title: "Genética de populações", sub: "deriva, gargalos, fundadores e fluxo gênico",
    body: `
      <p class="lede">A evolução é uma mudança nas <b>frequências alélicas</b> de uma população. A seleção natural é uma causa; o acaso, a migração e a mutação são outras.</p>
      <p>A <b>mutação</b> é a fonte de novos alelos; é a matéria-prima de todas as outras causas.</p>
      <p>A <b>deriva genética</b> é uma mudança aleatória na frequência de um alelo de uma geração para a seguinte, porque quais indivíduos se reproduzem depende em parte do acaso. Ela é mais forte em populações pequenas. Na figura, todas as populações começam com <i>p</i> = ${M.DRIFT.p0}:</p>
      <table class="data">
        <tr><th></th><th><i>N</i> = ${M.DRIFT.small}</th><th><i>N</i> = ${M.DRIFT.large}</th></tr>
        <tr><td>alelo perdido ou fixado até a geração ${M.DRIFT.gens}</td><td>${M.nFixed(M.DRIFT_SMALL, M.DRIFT.gens)} de ${M.DRIFT.lines}</td><td>${M.nFixed(M.DRIFT_LARGE, M.DRIFT.gens)} de ${M.DRIFT.lines}</td></tr>
        <tr><td><i>p</i> na geração ${M.DRIFT.gens}</td><td>${smallEnd.join(', ')}</td><td>${f2(Math.min(...largeEnd))} a ${f2(Math.max(...largeEnd))}</td></tr>
      </table>
      <p>A deriva ignora a aptidão: um alelo prejudicial pode ser fixado e um útil pode ser perdido. Ela reduz a variação genética dentro de uma população.</p>
      <p>Dois casos de deriva. Um <b>gargalo populacional</b>: um desastre ou a caça excessiva reduz a população a poucos sobreviventes, cujos alelos podem não representar a população original. Um <b>efeito fundador</b>: poucos indivíduos colonizam um lugar novo, e a nova população carrega apenas os alelos deles.</p>
      <p>O <b>fluxo gênico</b> é o movimento de alelos entre populações por meio de indivíduos ou gametas que migram. Ele torna as populações mais parecidas.</p>`,
    cam: { target: [ST.drift + 0.3, 0.3, 0], az: -6, el: 3, dist: 25 }, lit: 'small', look: {}, scene: 'drift',
    fig: "Deriva em populações pequenas e grandes",
  },
  {
    kicker: '7.5', title: "Equilíbrio de Hardy–Weinberg", sub: "uma população que não está evoluindo",
    body: `
      <p class="lede">Para um gene com dois alelos, seja <i>p</i> a frequência de <i>A</i> e <i>q</i> a frequência de <i>a</i>. Então</p>
      <div class="eq">${tex(String.raw`\begin{gathered}p + q = 1 \\ p^2 + 2pq + q^2 = 1\end{gathered}`)}</div>
      <p>Se os gametas se combinam ao acaso, um descendente <i>AA</i> precisa de <i>A</i> dos dois pais, com probabilidade <i>p</i>²; <i>aa</i>, <i>q</i>²; <i>Aa</i>, <i>pq</i> de duas maneiras, 2<i>pq</i>. Esse é o quadrado da figura. As frequências alélicas permanecem inalteradas, geração após geração, se cinco condições forem satisfeitas:</p>
      <table class="data">
        <tr><td>população grande</td><td>sem deriva</td></tr>
        <tr><td>sem migração</td><td>sem fluxo gênico</td></tr>
        <tr><td>sem mutação</td><td>sem novos alelos</td></tr>
        <tr><td>acasalamento aleatório</td><td>sem escolha de parceiro</td></tr>
        <tr><td>sem seleção natural</td><td>aptidão igual</td></tr>
      </table>
      <p>Populações reais raramente atendem às cinco. A equação é um modelo nulo: uma população que se afasta dela está evoluindo.</p>
      <p><b>Exemplo.</b> Flores brancas são recessivas. Em uma população em equilíbrio, ${M.HWX.white} de ${M.HWX.n} plantas são brancas:</p>
      <div class="eq">${tex(String.raw`\begin{aligned}q^2 &= ${M.HWX.white / M.HWX.n} \;\Rightarrow\; q = ${f2(M.HWX_Q)} \\ p &= 1 - q = ${f2(M.HWX_P)} \\ 2pq &= 2(${f2(M.HWX_P)})(${f2(M.HWX_Q)}) = ${f2(hx.Aa)}\end{aligned}`)}</div>
      <p>Então cerca de ${Math.round(hx.Aa * M.HWX.n)} de ${M.HWX.n} plantas são roxas, mas portam o alelo branco, e ${Math.round(hx.AA * M.HWX.n)} são <i>AA</i>. Comece sempre por <i>q</i>²: o fenótipo recessivo é o único genótipo visto diretamente.</p>
      <p><b>Um teste.</b> Uma contagem encontra ${M.HWC.AA} <i>AA</i>, ${M.HWC.Aa} <i>Aa</i>, ${M.HWC.aa} <i>aa</i>. Então <i>p</i> = (2·${M.HWC.AA} + ${M.HWC.Aa})/${2 * M.HWC_N} = ${f2(M.HWC_P)}, e o equilíbrio prevê ${Math.round(hc.AA * M.HWC_N)}, ${Math.round(hc.Aa * M.HWC_N)}, ${Math.round(hc.aa * M.HWC_N)}. Há poucos heterozigotos: algo, como o acasalamento não aleatório, está agindo. Um teste do qui-quadrado diz se uma diferença é maior que o acaso.</p>`,
    cam: { target: [ST.hw + 0.1, -0.05, 0], az: 16, el: 8, dist: 23 }, lit: 'Aa', look: {}, scene: 'hw',
    fig: "p² + 2pq + q² = 1",
  },
  {
    kicker: '7.6', title: "Evidências da evolução", sub: "fósseis, anatomia, moléculas e geografia",
    body: `
      <p class="lede">A evolução é sustentada por vários tipos independentes de evidência que concordam entre si.</p>
      <p><b>Estruturas homólogas</b> têm a mesma origem, mas podem diferir na função. Na figura, os membros anteriores de um ser humano, um gato, uma baleia e um morcego são formados pelos mesmos ossos, na mesma ordem: um osso do braço, dois ossos do antebraço, ossos do punho, cinco dedos. Elas são parecidas porque foram herdadas de um ancestral comum, não porque as funções são parecidas.</p>
      <p><b>Estruturas análogas</b> têm funções parecidas, mas evoluíram de forma independente: as asas das aves e as dos insetos. Isso é <b>evolução convergente</b>, e não é evidência de parentesco próximo.</p>
      <p><b>Estruturas vestigiais</b> são remanescentes reduzidos de estruturas que eram funcionais nos ancestrais, como os pequenos ossos da pelve das baleias.</p>
      <p><b>Fósseis.</b> As camadas de rocha mais profundas geralmente são mais antigas, e seus fósseis mostram mudanças ao longo do tempo. A <b>datação radiométrica</b> fornece idades absolutas. O potássio-40 tem meia-vida de ${M.K40.half} bilhões de anos; uma rocha com ${pc(M.K40.left)} do seu potássio-40 restante passou por ${Math.log2(1 / M.K40.left)} meias-vidas, portanto tem cerca de ${M.K40_AGE} bilhões de anos.</p>
      <p><b>Evidência molecular.</b> Quanto mais parecidas são as sequências de DNA e de proteínas de duas espécies, mais recentemente elas compartilharam um ancestral. O citocromo c de humanos e de chimpanzés, uma proteína da cadeia transportadora de elétrons, tem sequência de aminoácidos idêntica.</p>
      <p><b>Biogeografia.</b> As espécies de ilhas se parecem mais com as do continente mais próximo, como em Galápagos.</p>`,
    cam: { target: [ST.limb + 0.6, 0.4, 0], az: -4, el: 3, dist: 31 }, lit: 'humerus', look: {}, scene: 'limb',
    fig: "Um só conjunto de ossos, quatro usos",
  },
  {
    kicker: '7.7', title: "Ancestralidade comum", sub: "o que toda célula viva compartilha",
    body: `
      <p class="lede">As características compartilhadas por todos os seres vivos são mais bem explicadas pela descendência de um ancestral comum.</p>
      <p><b>Os três domínios</b> (Bacteria, Archaea, Eukarya) compartilham:</p>
      <table class="data">
        <tr><td>DNA e RNA</td><td>carregam a informação genética</td></tr>
        <tr><td>o código genético</td><td>os mesmos códons especificam os mesmos aminoácidos, com poucas exceções</td></tr>
        <tr><td>ribossomos</td><td>traduzem o mRNA em proteína</td></tr>
        <tr><td>vias metabólicas centrais</td><td>a glicólise, por exemplo</td></tr>
        <tr><td>uma membrana plasmática</td><td>uma bicamada de fosfolipídios</td></tr>
      </table>
      <p>É por isso que um gene humano colocado em uma bactéria pode ser traduzido na proteína humana.</p>
      <p><b>Todos os eucariotos</b> também compartilham características que as bactérias não têm, evidência de que descendem de um único ancestral eucarioto:</p>
      <table class="data">
        <tr><td>organelas envoltas por membrana</td><td>núcleo, mitocôndrias</td></tr>
        <tr><td>cromossomos lineares</td><td>as bactérias têm um cromossomo circular</td></tr>
        <tr><td>genes que contêm íntrons</td><td>removidos do RNA antes da tradução</td></tr>
      </table>
      <p>Na figura, os pulsos vermelhos vão de um ancestral até cada célula: os ribossomos e o código que eles leem foram herdados, não inventados três vezes.</p>`,
    cam: { target: [ST.cells - 0.05, 0.35, 0], az: -4, el: 8, dist: 29 }, lit: 'ribo', look: {}, scene: 'cells',
    fig: "Três células, uma ancestralidade",
  },
  {
    kicker: '7.8', title: "A evolução continua", sub: "resistência, evoluindo diante dos nossos olhos",
    body: `
      <p class="lede">Todas as espécies continuam a evoluir. Isso pode ser visto em poucos anos quando as gerações são curtas e a seleção é forte.</p>
      <p><b>Resistência a antibióticos.</b> Uma cultura tem ${M.BUGS[0].n} células resistentes entre ${Dr.n}. Cada tratamento mata ${pc(Dr.kill)} das células suscetíveis e nenhuma das resistentes; as sobreviventes se dividem e voltam a encher a placa.</p>
      <table class="data">
        <tr><th>rodada</th>${M.DRUG_F.map((_, k) => `<td>${k}</td>`).join('')}</tr>
        <tr><th>resistentes, esperado</th>${M.DRUG_F.map(r => `<td>${pc(r)}</td>`).join('')}</tr>
        <tr><th>resistentes, na figura</th>${M.BUGS.map(b => `<td>${b.n}</td>`).join('')}</tr>
      </table>
      <p>O antibiótico não causa a resistência. Os alelos de resistência surgiram antes, por mutação aleatória; o medicamento os seleciona ao matar todo o resto.</p>
      <p>O mesmo acontece com insetos e pesticidas, ervas daninhas e herbicidas, células tumorais e quimioterapia, e o HIV e os antivirais. O vírus da gripe muda tão depressa que a vacina é refeita todo ano. Patógenos que evoluem para infectar novos hospedeiros causam <b>doenças emergentes</b>.</p>
      <p>O registro fóssil e os genomas registram a mesma mudança contínua em períodos mais longos.</p>`,
    cam: { target: [ST.dish, -0.35, 0.5], az: 0, el: 46, dist: 23 }, lit: 'colony', look: {}, scene: 'dish',
    fig: "Rodadas de antibiótico",
  },
  {
    kicker: '7.9', title: "Filogenia", sub: "lendo e construindo árvores evolutivas",
    body: `
      <p class="lede">Uma <b>árvore filogenética</b> ou <b>cladograma</b> é uma hipótese sobre como os grupos se relacionam por descendência.</p>
      <p>Cada <b>nó</b> é o ancestral comum mais recente de tudo o que vem depois dele. Quanto mais recente o nó compartilhado, mais próximos são os dois grupos. Girar ramos em torno de um nó não muda nada.</p>
      <p>Um <b>clado</b> é um ancestral e todos os seus descendentes. Os clados são definidos por <b>caracteres derivados compartilhados</b>, características que surgiram no ancestral comum deles. Aqui, cada barra vermelha marca onde uma característica surgiu:</p>
      <table class="data">
        <tr><th></th>${M.TAXA.map(t => `<th>${t}</th>`).join('')}</tr>
        ${M.TRAITS.map((tr, t) => `<tr><td>${tr}</td>${M.HAS[t].map(h => `<td>${h ? '+' : '–'}</td>`).join('')}</tr>`).join('')}
      </table>
      <p>O <b>grupo externo</b>, o anfioxo, não compartilha nenhuma dessas características; ele mostra qual estado é ancestral. Prefere-se a árvore mais simples, com menos mudanças (<b>parcimônia</b>).</p>
      <p>As árvores são construídas a partir da morfologia e, de modo mais confiável, de sequências de DNA e de proteínas. Um cladograma mostra apenas a ordem das ramificações; uma árvore filogenética pode ajustar o comprimento dos ramos ao tempo ou à quantidade de mudança. Um <b>relógio molecular</b> usa uma taxa constante de mutação para estimar quando as linhagens se separaram.</p>
      <p>Uma árvore não é uma escada: o leopardo não é mais evoluído que o atum. Todos os grupos vivos evoluíram pelo mesmo tempo.</p>`,
    cam: { target: [ST.tree - 0.4, 0.3, 0], az: -4, el: 3, dist: 29 }, lit: 'traits', look: {}, scene: 'tree',
    fig: "Um cladograma de vertebrados",
  },
  {
    kicker: '7.10', title: "Especiação", sub: "uma espécie se torna duas",
    body: `      <p class="lede">Pelo <b>conceito biológico de espécie</b>, uma espécie é um grupo cujos membros podem se cruzar na natureza e gerar descendentes viáveis e férteis, e não podem fazer isso com outros grupos.</p>
      <p>Uma nova espécie se forma quando as populações ficam <b>isoladas reprodutivamente</b>. Barreiras de isolamento:</p>
      <table class="data">
        <tr><th>pré-zigóticas</th><td>habitat, época de reprodução, comportamento de corte, encaixe mecânico, gametas que não se fundem</td></tr>
        <tr><th>pós-zigóticas</th><td>híbridos que não sobrevivem; híbridos estéreis (uma mula, de uma égua e um jumento); híbridos cujos descendentes falham</td></tr>
      </table>
      <p><b>Especiação alopátrica</b>, na figura: uma barreira geográfica divide uma população. Sem fluxo gênico, as metades divergem por mutação, deriva e seleção. Se deixam de se cruzar quando a barreira desaparece, são duas espécies.</p>
      <p><b>Especiação simpátrica</b> acontece sem barreira. Nas plantas, um erro na meiose pode produzir descendentes <b>poliploides</b> que não formam híbridos férteis com a espécie parental: uma nova espécie em uma geração.</p>
      <p><b>Ritmo.</b> No <b>gradualismo</b>, as espécies mudam de forma lenta e constante; no <b>equilíbrio pontuado</b>, longos períodos de estase são interrompidos por mudanças rápidas. A <b>radiação adaptativa</b> é o surgimento rápido de muitas espécies a partir de um ancestral, quando novos habitats ou recursos se abrem, como nos tentilhões de Galápagos.</p>`,
    cam: { target: [ST.spec, -0.9, 0.5], az: 4, el: 40, dist: 26.5 }, lit: 'barrier', look: {}, scene: 'spec',
    fig: "Uma barreira divide uma população",
  },
  {
    kicker: '7.11', title: "Variação e aptidão nas populações", sub: "a diversidade é o seguro de uma população",
    body: `      <p class="lede">A variação genética de uma população determina quão bem ela sobrevive a uma mudança ambiental. A seleção só pode favorecer alelos que já estão presentes.</p>
      <p>Na figura, uma praga atravessa dois campos. No campo de clones, todas as plantas têm o mesmo genótipo, e nenhuma sobrevive. No campo variado, ${M.RESIST_N} de ${M.PLOT_N} plantas têm resistência e permanecem para repovoá-lo.</p>
      <p>Isso aconteceu na Irlanda, na década de 1840. As batatas cultivadas eram propagadas como clones, e a praga da batata matou quase todas, causando fome.</p>
      <p><b>Aptidão</b> é o sucesso reprodutivo: o número de descendentes que um indivíduo deixa e que sobrevivem até se reproduzir, em relação aos outros. Não é força nem tempo de vida. A <b>aptidão relativa</b> divide o sucesso de cada genótipo pelo melhor:</p>
      <table class="data">
        <tr><th>genótipo</th>${Object.keys(M.FITX).map(g => `<td><i>${g}</i></td>`).join('')}</tr>
        <tr><th>descendentes</th>${Object.values(M.FITX).map(n => `<td>${n}</td>`).join('')}</tr>
        <tr><th>aptidão relativa</th>${Object.values(M.FITX_W).map(w => `<td>${f2(w)}</td>`).join('')}</tr>
      </table>
      <p>A aptidão depende do ambiente. Onde a malária é comum, pessoas heterozigotas para o alelo da anemia falciforme resistem à malária e têm a maior aptidão; onde ela está ausente, o mesmo alelo só traz custo. Essa <b>vantagem do heterozigoto</b> mantém os dois alelos na população.</p>`,
    cam: { target: [ST.blight, -0.55, 0.5], az: 0, el: 30, dist: 25 }, lit: 'diverse', look: {}, scene: 'blight',
    fig: "Uma praga em um campo de clones e em um campo variado",
  },
  {
    kicker: '7.12', title: "Origem da vida na Terra", sub: "de moléculas simples a células",
    body: `      <p class="lede">A Terra se formou há cerca de ${M.ORIGIN.earth} bilhões de anos. Sua superfície foi hostil demais para a vida até cerca de ${M.ORIGIN.hostile} bilhões de anos atrás, e a evidência fóssil mais antiga de vida tem cerca de ${M.ORIGIN.fossil} bilhões de anos.</p>
      <p><b>Moléculas orgânicas sem vida.</b> Em ${M.ORIGIN.year}, Stanley Miller e Harold Urey ferveram água e a levaram a um balão com metano (CH<sub>4</sub>), amônia (NH<sub>3</sub>) e hidrogênio (H<sub>2</sub>), passaram faíscas por ele como relâmpagos e resfriaram os produtos. Em uma semana, haviam se formado aminoácidos. Experimentos como esse mostram que monômeros orgânicos podem surgir de moléculas inorgânicas, havendo energia.</p>
      <p>Moléculas orgânicas também podem ter se formado perto de fontes hidrotermais no fundo do mar, ou chegado em meteoritos.</p>
      <p>Um modelo das etapas:</p>
      <table class="data">
        <tr><th>1</th><td>síntese abiótica de monômeros: aminoácidos, nucleotídeos</td></tr>
        <tr><th>2</th><td>os monômeros se unem em polímeros, por exemplo em rocha quente ou argila</td></tr>
        <tr><th>3</th><td>os polímeros são envolvidos por membranas: <b>protocélulas</b> com uma química interna</td></tr>
        <tr><th>4</th><td>moléculas autorreplicantes tornam a herança possível</td></tr>
      </table>
      <p><b>O mundo de RNA.</b> O RNA pode armazenar informação e catalisar reações (ribozimas), então pode ter sido o primeiro material genético, antes de o DNA e as proteínas assumirem esses papéis.</p>`,
    cam: { target: [ST.origin, 0.15, 0], az: -4, el: 3, dist: 28 }, lit: 'molecules', look: {}, scene: 'origin',
    fig: "O experimento de Miller–Urey",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const mothNow = s => { const { k, u, held } = M.mothAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const drugNow = s => { const { k, u, held } = M.drugAt(s.c); return held || u >= 0.72 ? k + 1 : k; };
const selFacts = k => s => { const u = M.selU(s.c); return [['generation', `${M.selGen(s.c)}`], ...(k === 'directional' ? [["deslocamento da média", `${f2(M.SEL.shift * u)} SD`]] : k === 'stabilizing' ? [['spread', `${f2(1 - (1 - M.SEL.narrow) * u)} × o início`]] : [["tem pico em", `±${f2(M.SEL.split * u)} DP`]])]; };
const hwFacts = s => { const G = M.hw(M.hwP(s.c)); return [['p', f2(G.p)], ['q', f2(G.q)], ['p²', f3(G.AA)], ['2pq', f3(G.Aa)], ['q²', f3(G.aa)]]; };
export const PLATES = {
  trunk: { text: "Casca escurecida pela fuligem. Nela, uma mariposa clara se destaca para a ave e uma escura não: o ambiente decide qual cor é favorecida.", facts: () => [["comidas a cada geração", `${pc(Mo.s)} de mariposas claras, nenhuma escura`]] },
  moths: { text: "A população. A cor é herdável; os descendentes têm a cor dos pais. As mariposas que ficam vermelhas são as claras que as aves encontram; os espaços se enchem com descendentes das sobreviventes.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ['dark', `${M.MOTHS[g].n} of ${Mo.n}`], ['light', `${Mo.n - M.MOTHS[g].n}`]]; } },
  freq: { text: "A fração de mariposas escuras em cada geração. Cinza: o que o modelo prevê. Vermelho: o que estas mariposas fizeram. O aumento é mais rápido quando as duas formas são comuns.", facts: s => { const g = mothNow(s); return [['generation', `${g}`], ["escuras, aqui", f2(M.MOTHS[g].n / Mo.n)], ["escuras, esperado", f2(M.MOTH_F[g])]]; } },
  fitness: { text: "Aptidão relativa de cada valor da característica: quão bem os indivíduos com ele sobrevivem e se reproduzem neste ambiente. A seleção remodela a população em direção às partes altas.", facts: () => [['scale', "topo do tabuleiro = maior aptidão"]] },
  before: { text: "A distribuição da característica no início: a maioria dos indivíduos perto do meio, alguns em cada extremo.", facts: () => [['shape', "curva em sino"]] },
  directional: { text: "Seleção direcional: um extremo é favorecido, então toda a distribuição se move nesse sentido.", facts: selFacts('directional') },
  stabilizing: { text: "Seleção estabilizadora: os valores intermediários são favorecidos e os dois extremos perdem, então a variação diminui em torno de uma média inalterada.", facts: selFacts('stabilizing') },
  disruptive: { text: "Seleção disruptiva: os dois extremos são favorecidos em relação ao meio, então a população se divide em duas formas.", facts: selFacts('disruptive') },
  crop: { text: "As alturas das plantas da lavoura na geração atual. A linha cinza mostra onde a lavoura começou.", facts: s => { const { k } = M.artAt(s.c); return [['generation', `${k}`], ['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["dispersão (DP)", `${A.sd} cm`]]; } },
  chosen: { text: `As ${pc(A.keep)} mais altas, mantidas como genitoras. Só elas se reproduzem; as demais são descartadas.`, facts: s => { const { k } = M.artAt(s.c); return [['cut-off', `${M.artCut(k).toFixed(1)} cm`], ["média dos pais", `${(M.ART_MEAN[k] + M.ART_GAIN).toFixed(1)} cm`], ["média da prole", `${M.ART_MEAN[Math.min(k + 1, A.gens)].toFixed(1)} cm`]]; } },
  mean: { text: "A altura média da lavoura. A cada geração ela aumenta pela metade da vantagem dos genitores, a metade herdável.", facts: s => { const { k } = M.artAt(s.c); return [['mean', `${M.ART_MEAN[k].toFixed(1)} cm`], ["ganho por geração", `${(A.pass * M.ART_GAIN).toFixed(1)} cm`]]; } },
  small: { text: `Seis populações de ${M.DRIFT.small} indivíduos (${2 * M.DRIFT.small} cópias do gene). Só o acaso faz p subir e descer até o alelo ser fixado (p = 1) ou perdido (p = 0).`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["fixado ou perdido", `${M.nFixed(M.DRIFT_SMALL, g)} of ${M.DRIFT.lines}`], ["primeiro na geração", `${Math.min(...smallFix)}`]]; } },
  large: { text: `Seis populações de ${M.DRIFT.large}. O mesmo acaso, distribuído por muito mais indivíduos, move p só um pouco.`, facts: s => { const g = Math.floor(M.driftGen(s.c)); return [['generation', `${g}`], ["intervalo de p", `${f2(Math.min(...M.DRIFT_LARGE.map(l => l[g])))} to ${f2(Math.max(...M.DRIFT_LARGE.map(l => l[g])))}`]]; } },
  pool: { text: "O pool gênico: frequências alélicas entre os gametas. Vermelho é A (p), azul é a (q); p + q = 1. No alto, os espermatozoides; na lateral, os óvulos.", facts: hwFacts },
  AA: { text: "Homozigoto dominante: um espermatozoide A encontra um óvulo A, p × p.", facts: hwFacts },
  Aa: { text: "Heterozigoto: espermatozoide A com óvulo a, ou espermatozoide a com óvulo A. Dois retângulos, pq cada: 2pq.", facts: hwFacts },
  aa: { text: "Homozigoto recessivo: q × q. É o único genótipo que se pode contar a olho quando a é recessivo, por isso os problemas começam aqui.", facts: hwFacts },
  humerus: { text: "O úmero: um osso do membro superior de todos esses mamíferos, seja qual for a função do membro.", facts: s => { const L = M.limbAt(s.c); return [['now', L.name], ['use', (L.u < 0.5 ? L.from : L.to).use]]; } },
  forearm: { text: "O rádio e a ulna: dois ossos do antebraço, longos na asa do morcego, curtos e largos na nadadeira da baleia.", facts: s => [['now', M.limbAt(s.c).name]] },
  wrist: { text: "Os carpos, os ossos do pulso, no mesmo lugar em todos os membros.", facts: s => [['now', M.limbAt(s.c).name]] },
  digits: { text: "Metacarpos e falanges: cinco dedos. Longos e afastados no morcego, onde sustentam a asa; curtos na pata do gato.", facts: s => [['now', M.limbAt(s.c).name]] },
  membrane: { text: "A membrana plasmática, uma bicamada de fosfolipídios, delimita todas as células. A célula vegetal e a bactéria também têm paredes celulares, feitas de materiais diferentes.", facts: () => [['in', "os três"]] },
  dna: { text: "O DNA é o material genético dos três. O único cromossomo da bactéria é circular e fica no citoplasma; os cromossomos lineares dos eucariotos ficam em um núcleo.", facts: () => [['DNA', "os três"], ['nucleus', "somente eucariontes"]] },
  organelles: { text: "Mitocôndrias, organelas envolvidas por membrana. Presentes em eucariotos, nunca em bactérias: evidência de que todos os eucariotos compartilham um ancestral.", facts: () => [['in', "células vegetais e animais"]] },
  ribo: { text: "Os ribossomos traduzem o mRNA em proteína em toda célula viva, lendo o mesmo código genético.", facts: () => [['bacterium', `${M.CELLS.ribo[0]} shown`], ['plant', `${M.CELLS.ribo[1]} shown`], ['animal', `${M.CELLS.ribo[2]} shown`]] },
  ancestor: { text: "O ancestral comum e as linhagens que partem dele. Os eucariotos compartilham um ancestral mais recente entre si do que com a bactéria.", facts: () => [["herdado por todos", "DNA, código, ribossomos, membrana"]] },
  dish: { text: "Uma placa de cultura com ágar. A cada rodada, o antibiótico é adicionado e depois removido, e as sobreviventes crescem de novo.", facts: () => [['cells', `${Dr.n}`]] },
  colony: { text: "As bactérias. As células cinzentas são suscetíveis; as vermelhas têm um alelo de resistência que surgiu antes por mutação. As células que se dividem passam seu tipo adiante.", facts: s => { const k = drugNow(s); return [['round', `${k}`], ['resistant', `${M.BUGS[k].n} of ${Dr.n}`], ['expected', pc(M.DRUG_F[k])]]; } },
  drug: { text: `O antibiótico mata ${pc(Dr.kill)} das células suscetíveis a cada rodada e nenhuma das resistentes. Ele seleciona; não provoca mutação.`, facts: () => [['kills', `${pc(Dr.kill)} das suscetíveis`]] },
  stem: { text: "A linhagem que leva ao leopardo e os nós onde outras linhagens se separam dela. Cada nó é um ancestral comum.", facts: s => [["tempo atingido", `${f2(M.treeS(s.c) / M.TREE.top)} do caminho`]] },
  outgroup: { text: "O anfioxo: um cordado sem coluna vertebral. Como grupo externo, não tem nenhuma das características derivadas, então mostra o estado ancestral de cada uma.", facts: () => [["características derivadas", "0 de 5"]] },
  branches: { text: "Os táxons nas pontas são grupos vivos. O atum e o leopardo são igualmente modernos; a árvore registra há quanto tempo as linhagens se separaram, não qual é superior.", facts: () => M.TAXA.slice(1).map((t, i) => [t, `${i + 1} de 5 características`]) },
  traits: { text: "Caracteres derivados compartilhados, cada um adquirido uma só vez no ramo abaixo do clado que o possui.", facts: () => M.TRAITS.map((t, i) => [t, M.TAXA.slice(i + 1).join(', ')]) },
  popA: { text: "A metade oeste. Sem fluxo gênico vindo do leste, suas próprias mutações, deriva e seleção a levam em um sentido (vermelho).", facts: s => [['now', M.specAt(s.c).phase]] },
  popB: { text: "A metade leste, mudando do seu próprio jeito (azul).", facts: s => [['now', M.specAt(s.c).phase]] },
  barrier: { text: "Um rio que os animais não conseguem atravessar: sem fluxo gênico. Quando ele desaparece, os dois grupos se encontram, mas não se cruzam mais: duas espécies.", facts: s => [['barrier', `${pc(M.specAt(s.c).wall)} up`], ['divergence', pc(M.specAt(s.c).div)]] },
  mono: { text: "Um campo de clones: todas as plantas têm o mesmo genótipo, então um patógeno que mata uma mata todas.", facts: () => [['resistant', `0 de ${M.PLOT_N}`]] },
  diverse: { text: "Um campo variado: genótipos diferentes. Alguns (azul) têm resistência, então a população sobrevive à praga.", facts: () => [['resistant', `${M.RESIST_N} of ${M.PLOT_N}`]] },
  blight: { text: "A frente do patógeno. Ele mata apenas plantas sem um alelo de resistência.", facts: s => [["pelos campos", pc(M.clamp01(M.blightAt(s.c).front))]] },
  ocean: { text: "O balão de ebulição representava o oceano primitivo. Aquecê-lo enviou vapor de água ao balão de gases.", facts: () => [['contents', 'water']] },
  atmosphere: { text: "O balão de gases: metano, amônia e hidrogênio com vapor de água, uma atmosfera redutora. As faíscas entre os eletrodos forneceram energia, como os relâmpagos.", facts: () => [['gases', "CH₄, NH₃, H₂, H₂O"], ['energy', "faíscas elétricas"]] },
  condenser: { text: "O condensador resfriou os gases para que a água e as novas moléculas voltassem a cair como líquido, como chuva.", facts: () => [['role', 'cooling']] },
  trap: { text: "Amostras foram coletadas aqui. Elas continham aminoácidos e outros compostos orgânicos que não estavam presentes no início.", facts: () => [['found', "aminoácidos"]] },
  molecules: { text: "Moléculas em circulação. Cinza: os gases iniciais e a água. Vermelho: moléculas orgânicas produzidas na faísca e levadas para a água.", facts: () => [['experiment', `${M.ORIGIN.year}`]] },
};
