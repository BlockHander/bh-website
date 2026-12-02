// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number comes from model.js.
import * as M from './model.js';
import { ST, MY } from './world.js';
import { tex } from '../engine/tex.js';

const f1 = x => x.toFixed(1), f2 = x => x.toFixed(2), f3 = x => x.toFixed(3);
const n = M.POP.n, ph = "<i>p̂</i>";
const lic = g => M.ALL.filter(i => M.gradeOf(i) === g && M.LIC[i]).length;
const FRAME_LIC = M.FRAME.filter(i => M.LIC[i]).length;
const SHOWN = M.TRIPLES.slice(0, M.DIG.show), FIRST = SHOWN.filter(x => x.why === 'use').map(x => x.v);
const groups5 = M.DIGITS.slice(0, 3 * M.DIG.show).match(/.{1,5}/g);
const pad3 = v => String(v).padStart(3, '0');
const [SA, SB, SC] = M.STRIPS;
const R_LO = Math.min(...M.RDIFFS), R_HI = Math.max(...M.RDIFFS);
const CAF_FIRST = M.PAIR_ORDER.first;
const BL_D = M.BLOCK.drinkers, BL_N = M.BLOCK.n - M.BLOCK.drinkers;

export const PAGES = [
  {
    kicker: "Capítulo 3", title: "Coleta de dados", sub: "amostras, experimentos e viés",
    body: `
      <p class="lede">O que os dados podem dizer depende de como foram coletados. Uma boa amostra permite falar por toda uma população; um bom experimento permite falar sobre causa e efeito.</p>
      <p>A figura mostra uma escola com ${M.N} estudantes, uma bola para cada um. As escuras têm carteira de motorista: ${M.COUNT} deles, uma proporção de ${M.P}. Quem faz uma pesquisa não conheceria esse número. Perguntaria a uma amostra.</p>
      <p>Um computador sorteia ${n} estudantes ao acaso (em vermelho), e a proporção deles com carteira, ${ph}, cai no gráfico de pontos. Cada amostra dá uma resposta diferente, mas as respostas se acumulam em torno da verdade.</p>
      <p>Este capítulo trata de obter dados em que você possa confiar: como escolher quem medir, as maneiras como uma amostra dá errado, como planejar um experimento e quais conclusões cada tipo de estudo permite.</p>`,
    cam: { target: [ST.pop, 0.6, 0], az: 0, el: 4, dist: 40 }, lit: 'sample', look: {}, scene: 'pop',
    fig: "Amostrando uma escola",
  },
  {
    kicker: '3.1', title: "Introdução à estatística", sub: "os dados que coletamos dizem a verdade?",
    body: `
      <p class="lede">Os dados variam. Duas amostras aleatórias da mesma população dão respostas diferentes, e a estatística é o estudo dessa variação.</p>
      <p>As ${M.KPOP} amostras de ${n} deram valores de ${ph} de ${f2(M.PH_LO)} a ${f2(M.PH_HI)}. Nenhuma foi feita errada: isso é a <b>variabilidade amostral</b>, a variação casual das amostras aleatórias. Os valores se centram em ${f3(M.PH_MEAN)}, perto do valor verdadeiro ${M.P}, e seu desvio padrão é ${f3(M.PH_SD)}.</p>
      <p>Portanto, a resposta de uma amostra é uma estimativa, não a verdade. Antes de confiar em um número, pergunte como ele foi produzido:</p>
      <table class="data">
        <tr><th>pergunta</th><th>por que importa</th></tr>
        <tr><td>Quem foi medido e como foi escolhido?</td><td>Só uma amostra aleatória fala pela população.</td></tr>
        <tr><td>Foi imposto um tratamento, e quem decidiu quem o recebia?</td><td>Só a atribuição aleatória mostra causa e efeito.</td></tr>
        <tr><td>O que foi medido e como foi perguntado?</td><td>Uma pergunta tendenciosa ou uma medição ruim engana, não importa como a amostra foi escolhida.</td></tr>
        <tr><td>O acaso sozinho poderia explicar o resultado?</td><td>Sempre há alguma variação; um padrão precisa ser maior do que o acaso produziria.</td></tr>
      </table>
      <p>As duas primeiras são deste capítulo. A última é o resto do curso: saber se um resultado é maior do que a variação aleatória produziria plausivelmente.</p>`,
    cam: { target: [ST.pop, -2.7, 0], az: 0, el: 3, dist: 31 }, lit: 'dotplot', look: {}, scene: 'pop',
    fig: "Cada amostra, uma resposta diferente",
  },
  {
    kicker: '3.2', title: "Introdução ao planejamento de um estudo", sub: "população, amostra e censo",
    body: `
      <p class="lede">A <b>população</b> é todo o grupo sobre o qual você quer saber. A <b>amostra</b> é a parte dela que você de fato mede.</p>
      <p>Nomeie a população com exatidão: “todos os ${M.N} estudantes desta escola”, não “adolescentes”. Uma conclusão só alcança a população que foi amostrada.</p>
      <p>Um <b>censo</b> mede todos os membros da população. Para uma escola é possível; para um país é lento e caro, e para algumas perguntas é impossível (testar todas as lâmpadas até queimarem não deixa nenhuma para vender). Uma amostra bem escolhida é mais barata e rápida, e em geral basta.</p>
      <p>Um <b>parâmetro</b> é um número que descreve a população; uma <b>estatística</b> descreve uma amostra e serve para estimar o parâmetro:</p>
      <div class="eq">${tex(String.raw`p = \frac{${M.COUNT}}{${M.N}} = ${M.P} \qquad \hat{p} = \frac{${Math.round(M.PHATS[0] * n)}}{${n}} = ${f2(M.PHATS[0])}\ \text{(sample 1)}`)}</div>
      <p>Os parâmetros costumam ser desconhecidos e fixos; as estatísticas são conhecidas e variam de amostra para amostra. As proporções são <i>p</i> e ${ph}; as médias são μ e <i>x̄</i>.</p>
      <p><b>Generalizar.</b> Um resultado só pode ser estendido de uma amostra para uma população se a amostra foi escolhida ao acaso dessa população. Dados de quem estava à mão descrevem apenas essas pessoas.</p>`,
    cam: { target: [ST.pop - 0.5, 4.9, 0], az: 0, el: 3, dist: 37 }, lit: 'population', look: {}, scene: 'pop',
    fig: "A população",
  },
  {
    kicker: '3.2', title: "Estudos observacionais e experimentos", sub: "observar ou intervir",
    body: `
      <p class="lede">Um <b>estudo observacional</b> registra o que os sujeitos já fazem, sem mudar nada. Um <b>experimento</b> impõe deliberadamente um <b>tratamento</b> e mede a resposta.</p>
      <p>Tomar café antes de uma prova ajuda? Os mesmos ${M.OBS.n} estudantes são agrupados duas vezes. As bolas escuras dormiram 8 horas ou mais.</p>
      <p><b>Em cima: observacional.</b> Os estudantes escolheram. Quem está cansado busca café, então o grupo do café tem ${M.OBS_COUNTS.obs[0]} de 12 bem descansados e o outro grupo ${M.OBS_COUNTS.obs[1]} de 12. Se os grupos têm notas diferentes, é pelo café ou pelo sono? Não dá para saber.</p>
      <p>O sono é uma <b>variável de confusão</b>: está associado à variável explicativa (café) e afeta a resposta (a nota), então os dois efeitos não podem ser separados.</p>
      <p><b>Embaixo: experimento.</b> Um sorteio decidiu, e o sono não teve voz: ${M.OBS_COUNTS.exp[0]} e ${M.OBS_COUNTS.exp[1]} bem descansados. A atribuição aleatória tende a equilibrar entre os grupos todas as outras variáveis, as que você conhece e as que não conhece.</p>
      <p>Assim, um estudo observacional pode mostrar uma <b>associação</b>, nunca causa e efeito. Um estudo <b>retrospectivo</b> olha registros do passado; um <b>prospectivo</b> acompanha os sujeitos adiante e registra ao longo do tempo. Pesquisas amostrais também são estudos observacionais.</p>
      <p>A regra do capítulo inteiro: generalizar para uma população exige <b>amostragem aleatória</b>; concluir causa e efeito exige <b>atribuição aleatória</b>.</p>`,
    cam: { target: [ST.obs, 0.0, 0], az: 0, el: 3, dist: 41 }, lit: 'obsStudy', look: {}, scene: 'obs',
    fig: "Escolhidos ou atribuídos ao acaso",
  },
  {
    kicker: '3.3', title: "Amostragem aleatória e coleta de dados", sub: "a amostra aleatória simples",
    body: `
      <p class="lede">Uma <b>amostra aleatória simples</b> (AAS) de tamanho <i>n</i> é escolhida de modo que todo conjunto de <i>n</i> indivíduos da população tenha a mesma chance de ser a amostra.</p>
      <p><b>Com uma tabela de dígitos aleatórios:</b></p>
      <p>1. <b>Rotule</b> cada estudante com um número diferente de três dígitos, de 001 a ${M.N}.<br>2. <b>Leia</b> os dígitos de três em três.<br>3. <b>Pule</b> 000, os números acima de ${M.N} e as repetições, até ${n} estudantes serem escolhidos.</p>
      <table class="data"><tr>${groups5.map(g => `<td>${g}</td>`).join('')}</tr></table>
      <table class="data">
        <tr><th>dígitos</th>${SHOWN.map(x => `<td>${x.t}</td>`).join('')}</tr>
        <tr><th></th>${SHOWN.map(x => `<td>${x.why === 'use' ? '✓' : x.why === 'repeat' ? 'rep.' : '–'}</td>`).join('')}</tr>
      </table>
      <p>Os primeiros ${FIRST.length} estudantes escolhidos são ${FIRST.map(pad3).join(', ')}. Seguindo pela tabela, ${M.TRIPLES.length} grupos de três dão todos os ${n}. Nesta amostra, ${Math.round(M.SRS_PHAT * n)} de ${n} têm carteira: ${ph} = ${f2(M.SRS_PHAT)}.</p>
      <p><b>Com um gerador de números aleatórios:</b> gere números inteiros de 1 a ${M.N}, ignorando repetições, até ter ${n}. Ou escreva cada nome em um papel idêntico, misture bem em um chapéu e sorteie ${n}.</p>
      <p>Amostras de pessoas são feitas <b>sem reposição</b>: depois de escolhido, um estudante não pode ser escolhido de novo. Sortear <b>com reposição</b> devolve cada um, então ele poderia sair duas vezes.</p>
      <p>Em uma AAS, a chance de cada estudante ser escolhido é <i>n</i>/<i>N</i> = ${n}/${M.N} = ${n / M.N}. Chances iguais para os indivíduos não bastam, porém: os métodos da próxima página dão a cada estudante a mesma ${n / M.N}, mas nem todo conjunto de ${n} é possível.</p>`,
    cam: { target: [ST.methods - 0.6, MY.srs + 0.7, 0], az: 0, el: 3, dist: 36 }, lit: 'srs', look: {}, scene: 'srs',
    fig: "Uma amostra aleatória simples",
  },
  {
    kicker: '3.3', title: "Amostras estratificadas, por conglomerados e sistemáticas", sub: "o acaso, passo a passo",
    body: `
      <p class="lede">Outros métodos aleatórios usam o acaso em etapas. Cada um pode ser mais barato que uma AAS, ou mais preciso.</p>
      <p><b>Amostra aleatória estratificada.</b> Divida a população em grupos de indivíduos semelhantes, os <b>estratos</b>; tome uma AAS de cada um e junte todas. Aqui os estratos são as séries, com ${M.STRAT_N} estudantes de cada uma.</p>
      <table class="data">
        <tr><th>série</th>${M.POP.grades.map(g => `<td>${g}</td>`).join('')}</tr>
        <tr><th>com carteira de habilitação</th>${M.POP.grades.map((_, g) => `<td>${lic(g)} de ${M.PER}</td>`).join('')}</tr>
      </table>
      <p>Os estratos devem ser homogêneos por dentro e diferentes entre si, como as séries aqui. Assim cada série recebe a sua parte da amostra, e a estimativa varia menos de amostra para amostra do que uma AAS do mesmo tamanho. Esta deu ${ph} = ${f2(M.STRAT_PHAT)}.</p>
      <p><b>Amostra por conglomerados.</b> Divida a população em grupos, em geral por local (salas, ruas, caixas): os <b>conglomerados</b>. Escolha alguns conglomerados ao acaso e tome todos os que estão neles. Aqui, ${M.CLUSTER.take} dos ${M.POP.cols} grupos de orientação, com todos os ${M.CL_IDX.length} estudantes deles: ${ph} = ${f3(M.CL_PHAT)}. Os conglomerados funcionam melhor quando cada um é heterogêneo, como uma pequena cópia da população; o ganho deles é o custo, uma visita por conglomerado.</p>
      <p>Não confunda: uma amostra estratificada toma <b>alguns de cada</b> estrato; uma amostra por conglomerados toma <b>todos de alguns</b> conglomerados.</p>
      <p><b>Amostra aleatória sistemática.</b> Tome um indivíduo a cada <i>k</i> de uma lista, com início aleatório entre os primeiros <i>k</i>. Aqui <i>k</i> = ${M.N}/${n} = ${M.SYS.k}, e o início é ${M.SYS.start}: estudantes ${M.SYS_LABELS.slice(0, 3).join(', ')}, …, ${M.SYS_LABELS.at(-1)}, dando ${ph} = ${f2(M.SYS_PHAT)}. É rápida e funciona bem, a menos que a lista repita um padrão a cada <i>k</i> posições.</p>
    `,
    cam: { target: [ST.methods, -3.3, 0], az: 0, el: 3, dist: 55 }, lit: 'strat', look: {}, scene: 'strat',
    fig: "Estratos, conglomerados, um a cada 10",
  },
  {
    kicker: '3.4', title: "Problemas possíveis na amostragem", sub: "os tipos de viés",
    body: `
      <p class="lede">Um método de amostragem é <b>viesado</b> se favorece sistematicamente alguns resultados: em muitas amostras, sua estatística erra o parâmetro sempre na mesma direção.</p>
      <p>O portal da escola lista apenas os anos 10 a 12; o 9º ano ainda não está nele. A lista da qual a amostra é realmente sorteada é o <b>cadastro amostral</b>, e deixar parte da população fora dele é a <b>cobertura insuficiente</b>. Na lista, ${FRAME_LIC} de ${M.FRAME.length} têm carteira de motorista, ${f3(M.P_FRAME)} contra ${M.P} na escola toda, então amostras dessa lista superestimam a proporção.</p>
      <table class="data">
        <tr><th>viés</th><th>como acontece</th></tr>
        <tr><td>cobertura insuficiente</td><td>parte da população tem menos chance (ou nenhuma) de ser escolhida</td></tr>
        <tr><td>resposta voluntária</td><td>as pessoas se escolhem sozinhas (enquete on-line, ligação ao vivo); quem tem opiniões fortes, muitas vezes negativas, responde mais</td></tr>
        <tr><td>conveniência</td><td>escolhem-se os mais fáceis de alcançar: uma pesquisa distribuída no estacionamento da escola encontra principalmente motoristas</td></tr>
        <tr><td>não resposta</td><td>pessoas escolhidas não são encontradas ou não querem responder, e são diferentes de quem responde</td></tr>
        <tr><td>viés de resposta</td><td>as respostas não são verdadeiras: mentir sobre comportamentos constrangedores, querer agradar o entrevistador, errar de memória</td></tr>
        <tr><td>formulação da pergunta</td><td>uma pergunta tendenciosa ou confusa conduz a resposta: “Você não concorda que…”</td></tr>
      </table>
      <p>A não resposta é um problema de quem foi escolhido mas não responde; a resposta voluntária é de quem nunca foi escolhido e respondeu mesmo assim.</p>
      <p>No exame, nomeie o viés, explique como ele surge nesse contexto e diga para que lado ele empurra a estimativa e por quê.</p>`,
    cam: { target: [ST.bias - 0.6, 7.0, 0], az: 0, el: 3, dist: 36 }, lit: 'frame', look: {}, scene: 'bias',
    fig: "Um cadastro que deixa pessoas de fora",
  },
  {
    kicker: '3.4', title: "Viés e variabilidade", sub: "fora do alvo e dispersos",
    body: `
      <p class="lede">Viés e variabilidade são falhas diferentes. O viés é uma falha do método; a variabilidade amostral existe em toda amostra aleatória.</p>
      <p>Quarenta amostras por cada método, com o parâmetro <i>p</i> = ${M.P} em azul:</p>
      <table class="data">
        <tr><th>método</th><th>média de ${ph}</th><th>DP de ${ph}</th></tr>
        ${M.STRIPS.map(S => `<tr><td>${S.name}</td><td>${f3(S.m)}</td><td>${f3(S.s)}</td></tr>`).join('')}
      </table>
      <p><b>Em cima:</b> centradas em <i>p</i>: sem viés, mas as respostas se dispersam. <b>No meio</b> (vermelho): sorteadas da lista do portal, centram-se perto de ${f2(SB.m)}. Todas as amostras erram na mesma direção; isso é viés. <b>Embaixo:</b> amostras de ${SC.n}, centradas em <i>p</i> e com menos da metade da dispersão das amostras de ${SA.n}.</p>
      <p>Uma amostra aleatória maior reduz a variabilidade. Não faz nada pelo viés: ${SC.n} estudantes da lista do portal se centrariam perto de ${f3(M.P_FRAME)} do mesmo jeito, só que de modo mais concentrado. A cura do viés é um método melhor; a cura da variabilidade é uma amostra maior.</p>
      <p>Um erro comum: “a amostra era pequena demais, então era viesada”. Uma amostra aleatória pequena é variável, não viesada.</p>
    `,
    cam: { target: [ST.bias, -6.6, 0], az: 0, el: 3, dist: 41 }, lit: 'stripB', look: {}, scene: 'bias',
    fig: "Viesado, variável, ambos, nenhum",
  },
  {
    kicker: '3.5', title: "Introdução ao delineamento de experimentos", sub: "unidades, tratamentos, fatores e resposta",
    body: `
      <p class="lede">Um experimento faz algo com seus sujeitos de propósito e mede como eles respondem.</p>
      <p>A cafeína acelera as reações? ${M.EXP.n} voluntários tomam cada um uma pílula, esperam e então apertam uma tecla quando uma luz pisca.</p>
      <table class="data">
        <tr><th>termo</th><th>significado</th><th>aqui</th></tr>
        <tr><td><b>unidades experimentais</b></td><td>aquilo a que os tratamentos são aplicados; as pessoas são <b>sujeitos</b></td><td>os ${M.EXP.n} voluntários</td></tr>
        <tr><td><b>fator</b> (variável explicativa)</td><td>o que o pesquisador modifica</td><td>cafeína</td></tr>
        <tr><td><b>níveis</b></td><td>os valores em que um fator é fixado</td><td>uma pílula de cafeína, um placebo</td></tr>
        <tr><td><b>tratamento</b></td><td>a condição que uma unidade recebe: um nível de cada fator</td><td>2 tratamentos</td></tr>
        <tr><td><b>variável resposta</b></td><td>o que é medido em cada unidade</td><td>tempo de reação (ms)</td></tr>
      </table>
      <p>Com dois fatores, os tratamentos são as combinações de seus níveis: cafeína (sim, não) e sono (4 h, 8 h) dariam 2 × 2 = 4 tratamentos.</p>
      <p>Os voluntários foram embaralhados em dois grupos de ${M.EXP.n / 2}: um <b>delineamento completamente aleatorizado</b>. O <b>grupo controle</b> tomou o placebo; ele mostra o que acontece sem o tratamento. Tempos médios de reação: cafeína ${f1(M.MCAF)} ms, placebo ${f1(M.MPLA)} ms.</p>
      <p>Os voluntários não são uma amostra aleatória de ninguém: os experimentos quase sempre usam quem aceita participar. Isso limita até onde o resultado alcança (3.7).</p>
    `,
    cam: { target: [ST.exp, 1.8, 0], az: 0, el: 3, dist: 37 }, lit: 'units', look: {}, scene: 'exp',
    fig: "O experimento da cafeína",
  },
  {
    kicker: '3.5', title: "Os princípios do delineamento de experimentos", sub: "comparação, atribuição aleatória, controle, replicação",
    body: `
      <p class="lede">Um experimento bem planejado se apoia em quatro princípios.</p>
      <p><b>1. Comparação.</b> Pelo menos dois tratamentos, ou um tratamento e um grupo controle. O tempo de reação após a cafeína não significa nada sem o tempo de reação sem ela.</p>
      <p><b>2. Atribuição aleatória.</b> As unidades são atribuídas aos tratamentos pelo acaso. Isso equilibra entre os grupos as outras variáveis que afetam a resposta (sono, idade, prática), de modo que uma diferença que sobra se deve ao tratamento ou ao acaso, não à <b>confusão</b>.</p>
      <p><b>3. Controle.</b> Mantenha todo o resto igual para todas as unidades: o mesmo horário, a mesma tela, as mesmas instruções. Isso remove fontes de variação e de confusão.</p>
      <p><b>4. Replicação.</b> Unidades suficientes em cada grupo para que as diferenças causadas pelo acaso tendam a se compensar. Um voluntário por grupo poderia mostrar qualquer coisa.</p>
      <p><b>Placebo e cegamento.</b> As pessoas reagem ao simples fato de serem tratadas: o <b>efeito placebo</b>. Um <b>placebo</b> é um tratamento falso que parece igual ao verdadeiro, de modo que os dois grupos esperam o mesmo. Em um experimento <b>simples-cego</b>, os sujeitos (ou quem os mede) não sabem quem recebeu o quê; em um <b>duplo-cego</b>, nenhum dos dois sabe.</p>
      <p><b>Descrevendo a atribuição aleatória</b> (tarefa frequente em provas): numere os voluntários de 1 a ${M.EXP.n}, escreva os números em papeizinhos idênticos, misture-os em um chapéu e sorteie ${M.EXP.n / 2}; esses recebem cafeína, os demais, o placebo. Diga como, com o quê e quem recebe o quê.</p>
    `,
    cam: { target: [ST.exp, 2.0, 0], az: 0, el: 3, dist: 36 }, lit: 'groups', look: {}, scene: 'exp',
    fig: "Atribuídos por sorteio",
  },
  {
    kicker: '3.6', title: "Escolhendo um delineamento experimental", sub: "delineamentos completamente aleatorizados e em blocos aleatorizados",
    body: `
      <p class="lede">Um <b>delineamento completamente aleatorizado</b> atribui todas as unidades aos tratamentos ao acaso. Um <b>delineamento em blocos aleatorizados</b> primeiro separa as unidades em <b>blocos</b> de unidades semelhantes e depois atribui ao acaso dentro de cada bloco.</p>
      <p>Quem toma café regularmente pode mal responder a mais uma dose. Se, por acaso, a maioria deles cair no grupo da cafeína, o efeito pareceria menor. Então formamos blocos pelo hábito de tomar café:</p>
      <table class="data">
        <tr><th>bloco</th><th>unidades</th><th>cafeína</th><th>placebo</th></tr>
        <tr><td>quem toma café</td><td>${BL_D}</td><td>${BL_D / 2}</td><td>${BL_D / 2}</td></tr>
        <tr><td>quem não toma</td><td>${BL_N}</td><td>${BL_N / 2}</td><td>${BL_N / 2}</td></tr>
      </table>
      <p>Cada bloco é um pequeno experimento completamente aleatorizado, e os tratamentos são comparados dentro de cada bloco. A variação causada pelo hábito de tomar café é retirada da comparação, então o efeito do tratamento é estimado com mais precisão.</p>
      <p>Forme blocos por uma variável que você espera que afete a resposta. O bloqueio está para os experimentos como a estratificação está para as amostras: primeiro agrupe unidades semelhantes, depois use o acaso dentro de cada grupo. Os blocos são formados antes da atribuição aleatória, e um bloco não é um tratamento.</p>
      <p>“Controle o que puder, bloqueie o que não puder controlar, aleatorize o resto.”</p>
    `,
    cam: { target: [ST.block, 1.5, 0], az: 0, el: 3, dist: 35 }, lit: 'blocks', look: {}, scene: 'block',
    fig: "Formar blocos e depois aleatorizar",
  },
  {
    kicker: '3.6', title: "Delineamento em pares emparelhados", sub: "blocos de dois",
    body: `
      <p class="lede">Um <b>delineamento de pares emparelhados</b> compara dois tratamentos em pares de unidades muito semelhantes, ou em uma mesma unidade que recebe os dois tratamentos.</p>
      <p>Aqui, cada um dos ${M.PAIRS.n} voluntários é testado duas vezes, uma após cada pílula, em dias diferentes. O lançamento de uma moeda decide a ordem: ${CAF_FIRST} tomaram cafeína primeiro e ${M.PAIRS.n - CAF_FIRST} tomaram o placebo primeiro. As pessoas ficam mais rápidas com a prática, então uma ordem fixa misturaria o efeito da cafeína com o efeito da prática; aleatorizar a ordem equilibra isso.</p>
      <table class="data">
        <tr><th>voluntário</th>${M.PAIR_DATA.map((_, j) => `<td>${j + 1}</td>`).join('')}</tr>
        <tr><th>cafeína</th>${M.PAIR_DATA.map(p => `<td>${p.caf}</td>`).join('')}</tr>
        <tr><th>placebo</th>${M.PAIR_DATA.map(p => `<td>${p.pla}</td>`).join('')}</tr>
        <tr><th>diferença</th>${M.PAIR_DATA.map(p => `<td>${p.d}</td>`).join('')}</tr>
      </table>
      <p>A análise usa as <b>diferenças</b>, placebo menos cafeína, uma por voluntário: média de ${f1(M.PD_MEAN)} ms, desvio padrão de ${f1(M.PD_SD)} ms. Cada voluntário serve como seu próprio controle, então as grandes diferenças entre as pessoas no tempo de reação desaparecem.</p>
      <p>Os pares também podem ser duas unidades muito parecidas: gêmeos, duas metades de um campo, dois alunos com a mesma nota. Nesse caso, o lançamento de uma moeda decide qual do par recebe cada tratamento.</p>
`,
    cam: { target: [ST.pairs, 2.2, 0], az: 0, el: 3, dist: 33 }, lit: 'subjects', look: {}, scene: 'pairs',
    fig: "Cada voluntário, duas vezes",
  },
  {
    kicker: '3.7', title: "Inferência e experimentos", sub: "a diferença é estatisticamente significativa?",
    body: `
      <p class="lede">Uma diferença entre grupos de tratamento é <b>estatisticamente significativa</b> quando é grande demais para ser explicada de forma plausível apenas pelo acaso da atribuição aleatória.</p>
      <p>No experimento da cafeína (3.5):</p>
      <div class="eq">${tex(String.raw`\bar{x}_{\text{placebo}} - \bar{x}_{\text{caffeine}} = ${f1(M.MPLA)} - ${f1(M.MCAF)} = ${f1(M.DIFF)}\ \text{ms}`)}</div>
      <p>Mesmo que a cafeína não fizesse nada, os dois grupos de ${M.EXP.n / 2} diferiam um pouco, dependendo de quem caiu onde. Quanto? Suponha que cada voluntário teria o mesmo tempo de reação com qualquer pílula. Distribua os ${M.EXP.n} tempos de novo, ao acaso, em dois grupos de ${M.EXP.n / 2} e calcule a diferença de médias. Faça isso ${M.RAND.R} vezes.</p>
      <p>Só o acaso produziu diferenças de ${f1(R_LO)} a ${f1(R_HI)} ms, centradas perto de 0; ${M.AS_BIG === 0 ? 'none' : M.AS_BIG} das ${M.RAND.R} foram tão grandes quanto ${f1(M.DIFF)} ms. Portanto, uma diferença desse tamanho é muito improvável de ocorrer só por acaso: é estatisticamente significativa e dá evidência convincente de que a cafeína reduz o tempo de reação de voluntários como estes.</p>
      <p>Significativa quer dizer “não plausivelmente acaso”, e não “grande” ou “importante”. E uma diferença que não é significativa não mostra que o tratamento não tem efeito; o estudo pode ser pequeno demais para detectá-lo.</p>
`,
    cam: { target: [ST.rand, 0.4, 0], az: 0, el: 3, dist: 34 }, lit: 'randDist', look: {}, scene: 'rand',
    fig: "O que o acaso sozinho faz",
  },
  {
    kicker: '3.7', title: "O alcance da inferência", sub: "o que o delineamento de um estudo permite concluir",
    body: `
      <p class="lede">A seleção aleatória permite generalizar para a população de onde veio a amostra. A atribuição aleatória permite concluir causa e efeito. Cada uma tem a sua função.</p>
      <table class="data">
        <tr><th></th><th>atribuição aleatória</th><th>sem atribuição aleatória</th></tr>
        <tr><th>seleção aleatória</th><td>causa e efeito, para a população</td><td>apenas associação, para a população</td></tr>
        <tr><th>sem seleção aleatória</th><td>causa e efeito, para unidades como as estudadas</td><td>apenas associação, para os estudados</td></tr>
      </table>
      <p><b>O experimento da cafeína</b> (aceso): voluntários, atribuídos aleatoriamente. A cafeína causou as reações mais rápidas, mas só para pessoas como esses voluntários.</p>
      <p><b>A pesquisa sobre a carteira de motorista</b>: uma AAS da escola, sem tratamento. A proporção da amostra estima a da escola; nada sobre causa.</p>
      <p><b>O estudo do café em que os alunos escolheram</b> (3.2): nenhum dos dois. Mostra uma associação entre esses alunos, que o sono pode explicar.</p>
      <p>Erros comuns: afirmar que um experimento aleatorizado com voluntários vale para todos; afirmar causa a partir de uma grande pesquisa aleatória. Uma amostra grande não substitui a atribuição aleatória, e a atribuição aleatória não substitui a seleção aleatória.</p>
`,
    cam: { target: [ST.scope + 0.2, 0.2, 0], az: 0, el: 3, dist: 40 }, lit: 'scopeAsg', look: {}, scene: 'scope',
    fig: "Seleção e atribuição",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const popNow = s => { const st = M.popAt(M.clk(s, 'pop')); return Math.min(st.k, M.KPOP - 1); };
const shown = (key, s) => M.shownOf(key, M.clk(s, key));
const scopeText = {
  scopeBoth: "Uma amostra aleatória, atribuída aleatoriamente aos tratamentos: o delineamento mais forte. Uma diferença significativa mostra causa e efeito, e a conclusão se estende à população amostrada.",
  scopeSel: "Uma amostra aleatória, sem tratamentos impostos (uma pesquisa). Os resultados se generalizam para a população, mas só mostram uma associação.",
  scopeAsg: "Voluntários, atribuídos aleatoriamente: a maioria dos experimentos. Uma diferença significativa mostra causa e efeito, mas só para unidades como as do estudo.",
  scopeNone: "Voluntários, grupos como surgem: nada aleatório. Os dados descrevem apenas esses sujeitos e mostram apenas associação.",
};
export const PLATES = {
  population: { text: `Todos os alunos da escola, uma bola para cada um: a população. As bolas escuras têm carteira de motorista. O parâmetro p é a proporção deles: ${M.COUNT}/${M.N}.`,
    facts: () => [['students', `${M.N}`], ["com carteira de habilitação", `${M.COUNT}`], ['p', `${M.P}`]] },
  sample: { text: `Os ${n} alunos desta amostra, com os que têm carteira primeiro. Todo conjunto de ${n} alunos tinha a mesma chance de ser o sorteado.`,
    facts: s => { const k = popNow(s); return [['sample', `${k + 1}`], ["com carteira de habilitação", `${Math.round(M.PHATS[k] * n)} of ${n}`], ['p̂', f2(M.PHATS[k])]]; } },
  dotplot: { text: "Um ponto para o p̂ de cada amostra. Eles se espalham em torno de p por acaso: variabilidade amostral.", facts: () => [['samples', `${M.KPOP}`], ["média de p̂", f3(M.PH_MEAN)], ["DP de p̂", f3(M.PH_SD)]] },
  param: { text: "O parâmetro: a proporção da escola inteira com carteira. Fixo e, na prática, desconhecido.", facts: () => [['p', `${M.P}`]] },
  obsStudy: { text: "Os alunos escolheram por conta própria. Os cansados escolheram café, então o sono está misturado com o café: uma variável de confusão.", facts: () => [["bem descansados, com café", `${M.OBS_COUNTS.obs[0]} de 12`], ["bem descansados, sem café", `${M.OBS_COUNTS.obs[1]} de 12`]] },
  expStudy: { text: "Um embaralhamento aleatório escolheu. O sono fica mais ou menos equilibrado entre os grupos, então não pode explicar uma diferença entre eles.", facts: () => [["bem descansados, com café", `${M.OBS_COUNTS.exp[0]} de 12`], ["bem descansados, sem café", `${M.OBS_COUNTS.exp[1]} de 12`]] },
  srs: { text: `Alunos numerados de 001 a ${M.N}, escolhidos lendo dígitos aleatórios de três em três, ignorando repetições e números fora do intervalo.`, facts: s => [['chosen', `${M.SRS_IDX.slice(0, shown('srs', s)).length} of ${n}`], ['p̂', f2(M.SRS_PHAT)]] },
  strat: { text: `Uma AAS de ${M.STRAT_N} dentro de cada série. Ter carteira varia muito entre as séries, então isso deixa a estimativa mais estável que uma AAS.`, facts: () => M.POP.grades.map((g, k) => [`grade ${g}`, `${M.STRAT[k].filter(i => M.LIC[i]).length} de ${M.STRAT_N} com carteira`]) },
  cluster: { text: `${M.CLUSTER.take} grupos de orientação escolhidos ao acaso, com todos os seus alunos incluídos. Cada grupo tem dois alunos de cada série, então cada um é uma pequena cópia da escola.`, facts: () => [['groups', M.CL_GROUPS.map(g => g + 1).join(', ')], ['students', `${M.CL_IDX.length}`], ['p̂', f3(M.CL_PHAT)]] },
  sys: { text: `Um início aleatório entre os primeiros ${M.SYS.k}, depois um aluno a cada ${M.SYS.k} na lista.`, facts: () => [['start', `${M.SYS.start}`], ['k', `${M.SYS.k}`], ['p̂', f2(M.SYS_PHAT)]] },
  frame: { text: "A lista da qual as amostras são sorteadas. Faltam os alunos do 9º ano: sub-cobertura. Eles nunca podem ser escolhidos, e poucos dirigem.", facts: () => [["na lista", `${M.FRAME.length} of ${M.N}`], ["proporção com carteira de habilitação", f3(M.P_FRAME)], ["toda a escola", `${M.P}`]] },
  stripA: { text: "Amostras de 20 da escola inteira: centradas em p (não viesadas), mas dispersas.", facts: () => [["média de p̂", f3(SA.m)], ['SD', f3(SA.s)]] },
  stripB: { text: "Amostras de 20 da lista do portal: ficam centradas alto demais. Viés: toda amostra erra do mesmo jeito.", facts: () => [["média de p̂", f3(SB.m)], ['SD', f3(SB.s)], ["proporção da lista", f3(M.P_FRAME)]] },
  stripC: { text: "Amostras de 80 da escola inteira: ainda centradas em p e menos dispersas. Uma amostra aleatória maior reduz a variabilidade, não o viés.", facts: () => [["média de p̂", f3(SC.m)], ['SD', f3(SC.s)]] },
  biasParam: { text: "O parâmetro que as amostras tentam acertar.", facts: () => [['p', `${M.P}`]] },
  units: { text: `As unidades experimentais: ${M.EXP.n} voluntários. Cada um recebe um tratamento ao acaso e é medido.`, facts: () => [['subjects', `${M.EXP.n}`], ['caffeine', `${M.EXP.n / 2}`], ['placebo', `${M.EXP.n / 2}`]] },
  groups: { text: "Os dois grupos de tratamento, formados por um embaralhamento aleatório. O grupo do placebo é o grupo de controle.", facts: () => [['treatments', "cafeína, placebo"], ["unidades em cada grupo", `${M.EXP.n / 2}`]] },
  responses: { text: "A variável resposta, o tempo de reação, de cada voluntário, por grupo; as linhas são as médias dos grupos.", facts: () => [["média da cafeína", `${f1(M.MCAF)} ms`], ["média do placebo", `${f1(M.MPLA)} ms`], ['difference', `${f1(M.DIFF)} ms`]] },
  blocks: { text: "Os voluntários primeiro separados por hábito de café (escuro: bebedores regulares), depois divididos ao acaso dentro de cada bloco: à esquerda cafeína, à direita placebo.", facts: () => [["quem toma café", `${BL_D / 2} + ${BL_D / 2}`], ['non-drinkers', `${BL_N / 2} + ${BL_N / 2}`]] },
  subjects: { text: "Cada coluna é um voluntário, testado duas vezes. Vermelho: cafeína, azul: placebo. O lançamento de uma moeda definiu a ordem.", facts: () => [["cafeína primeiro", `${CAF_FIRST}`], ["placebo primeiro", `${M.PAIRS.n - CAF_FIRST}`]] },
  pdiffs: { text: "Tempo do placebo menos tempo da cafeína para cada voluntário. Em sua maioria positivos: mais rápidos com cafeína.", facts: () => [["diferença entre as médias", `${f1(M.PD_MEAN)} ms`], ['SD', `${f1(M.PD_SD)} ms`]] },
  shuffle: { text: "Os 24 tempos de reação, inalterados, distribuídos de novo ao acaso em dois grupos de 12 (vermelho e azul). As linhas são as médias dos dois grupos.", facts: s => { const st = M.randAt(M.clk(s, 'rand')); return [['reshuffle', st.held ? "como atribuído" : `${Math.min(st.k, M.RAND.R - 1) + 1}`]]; } },
  randDist: { text: "As diferenças de médias produzidas só pelo acaso, um ponto por reembaralhamento. Centradas perto de 0.", facts: () => [['reshuffles', `${M.RAND.R}`], ['range', `${f1(R_LO)} a ${f1(R_HI)} ms`], ["tão grande quanto o observado", `${M.AS_BIG}`]] },
  observed: { text: "A diferença que o experimento realmente encontrou. Além de quase tudo que o acaso sozinho produziu: estatisticamente significativa.", facts: () => [['observed', `${f1(M.DIFF)} ms`]] },
  ...Object.fromEntries(M.SCOPE.map(c => [c.key, { text: scopeText[c.key], facts: () => [["generalizar para a população", c.sel ? 'yes' : 'no'], ["causa e efeito", c.asg ? 'yes' : 'no']] }])),
};
