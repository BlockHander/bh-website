// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and
// what is shown. Every number and every program comes from model.js.
import * as M from './model.js';
import { ST } from './world.js';
import { esc } from '../cs.js';

const code = lines => `<pre class="code">${lines.map(esc).join('\n')}</pre>`;
const neg = v => `${v}`.replace('-', '−');
const list = a => `[${a.map(neg).join(', ')}]`;
const pc = v => `${Math.round(v * 100)}%`;
const supN = n => `2<sup>${n}</sup>`;
const B = M.B2D, D = M.D2B, R = M.RLE, L = M.LOSSY, C = M.CORR, Mt = M.META, Cl = M.CLEAN, Bi = M.BIAS, F = M.FILTER, Ch = M.CHART, [PA, PB] = M.PASSES;
const b2dTable = `<table class="data"><tr><th>posição</th>${M.PV(8).map((_, i) => `<td>${7 - i}</td>`).join('')}</tr>
  <tr><th>valor posicional</th>${M.PV(8).map((pv, i) => `<td>${supN(7 - i)} = ${pv}</td>`).join('')}</tr>
  <tr><th>bit</th>${[...B.bits].map(b => `<td>${b}</td>`).join('')}</tr></table>`;
const d2bTable = `<table class="data"><tr><th>valor posicional</th><th>restante</th><th>cabe?</th><th>bit</th><th>sobra</th></tr>
  ${D.steps.map(s => `<tr><td>${s.pv}</td><td>${s.rem}</td><td>${s.fits ? 'yes' : 'no'}</td><td>${+s.fits}</td><td>${s.after}</td></tr>`).join('')}</table>`;
const N26 = 26, CA = M.fromBin(M.CMP.a), CB = M.fromBin(M.CMP.b), cmpPos = 7 - M.CMP.at;
const half = Math.floor(Bi.max / 2);

export const PAGES = [
  {
    kicker: "Capítulo 2", title: "Dados", sub: "bits, compressão e informação",
    body: `
      <p class="lede">Tudo o que um computador guarda, um número, um nome, uma foto, uma música, é, no fundo, um padrão de bits.</p>
      <p>Um <b>bit</b> (abreviação de <b>dígito binário</b>, do inglês “binary digit”) é 0 ou 1. Os dispositivos computacionais representam os dados de forma <b>digital</b>: os componentes de mais baixo nível de qualquer valor são bits.</p>
      <p>A figura conta em binário. Cada bloco é um bit, com o lado de papel para 0 e o lado vermelho para 1, sob o seu valor posicional, ${M.PV(8).join(', ')}. Cada passo soma 1: o bit mais à direita muda, e onde quer que um 1 vire 0 o vai-um se propaga uma casa para a esquerda, como quando ${M.toBin(7, 8)} (7) vira ${M.toBin(8, 8)} (8).</p>
      <p>Os programas guardam valores de dados em <b>variáveis</b>, em <b>listas</b> de itens ou como <b>constantes</b> isoladas, passam esses valores como entrada para procedimentos e os recebem de volta como saída. Qualquer que seja a forma, os valores são armazenados como bits, e os programas os traduzem para uma forma que as pessoas conseguem ler.</p>
      <p>Este capítulo é a Grande Ideia 2 do AP Computer Science Principles, Dados, 17–22% da prova de múltipla escolha: números binários (2.1), compressão de dados (2.2), extração de informação dos dados (2.3) e uso de programas com dados (2.4).</p>`,
    cam: { target: [ST.count, 0, 0], az: -10, el: 8, dist: 32 }, lit: 'tiles', look: {}, scene: 'count',
    fig: "Contando em binário",
  },
  {
    kicker: '2.1', title: "Um padrão, muitos significados", sub: "bits agrupados em abstrações",
    body: `
      <p class="lede">Um <b>byte</b> tem 8 bits. Sozinho, um byte não significa nada: o significado dele depende do que o programa que o lê considera que ele seja.</p>
      <p>A <b>abstração</b> é o processo de reduzir a complexidade concentrando-se na ideia principal. Ao esconder detalhes irrelevantes para a questão em foco e reunir detalhes relacionados e úteis, a abstração permite pensar na ideia em vez de pensar nos bits.</p>
      <p>Os bits são agrupados para representar abstrações, entre elas (mas não só) <b>números</b>, <b>caracteres</b> e <b>cor</b>. A figura lê um byte, <code>${M.BYTE.bits}</code>, de três maneiras:</p>
      <table class="data"><tr><th>lido como</th><th>significa</th></tr>
        <tr><td>um número binário</td><td>${M.BYTE.v}</td></tr>
        <tr><td>um caractere (código ASCII e Unicode ${M.BYTE.v})</td><td>a letra ${M.BYTE.char}</td></tr>
        <tr><td>o brilho de um pixel, de 0 (preto) a 255 (branco)</td><td>um cinza escuro</td></tr></table>
      <p>Assim, <b>a mesma sequência de bits pode representar tipos de dados diferentes em contextos diferentes</b>. Uma imagem colorida costuma guardar três desses números por pixel, um para vermelho, um para verde e um para azul: 3 bytes, 24 bits.</p>`,
    cam: { target: [ST.abstr, 0.2, 0], az: -8, el: 8, dist: 34 }, lit: 'byte', look: {}, scene: 'abstr',
    fig: "Um byte, três leituras",
  },
  {
    kicker: '2.1', title: "De binário para decimal", sub: "valores posicionais, numerados a partir de 0 na direita",
    body: `
      <p class="lede">As bases numéricas, entre elas a binária e a decimal, são usadas para representar dados. O <b>decimal</b> (base 10) usa apenas os dígitos 0–9; o <b>binário</b> (base 2) usa apenas 0 e 1.</p>
      <p>Como no decimal, a <b>posição</b> de um dígito define o seu valor: o valor numérico é o dígito vezes o <b>valor posicional</b> da sua posição. O valor posicional é a base elevada à potência da posição, e as posições são numeradas a partir do <b>0 na extrema direita</b>, aumentando de 1 em 1 para a esquerda. No decimal, 305 = 3 × 10<sup>2</sup> + 0 × 10<sup>1</sup> + 5 × 10<sup>0</sup>.</p>
      <p>No binário, cada casa vale o dobro da que está à sua direita. Para <code>${B.bits}</code>:</p>
      ${b2dTable}
      <p>Some os valores posicionais onde o bit é 1: ${B.terms.join(' + ')} = <b>${B.v}</b>. Um bit 0 não soma nada. A figura lê da esquerda para a direita; cada 1 deixa cair o seu valor posicional na soma.</p>`,
    cam: { target: [ST.b2d, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'b2dsum', look: {}, scene: 'b2d',
    fig: `${B.bits} em decimal`,
  },
  {
    kicker: '2.1', title: "De decimal para binário", sub: "pegue o maior valor posicional que cabe",
    body: `
      <p class="lede">Para escrever um número inteiro positivo em binário, trabalhe do maior valor posicional para baixo: onde o valor posicional cabe no que sobra, escreva 1 e subtraia-o; onde não cabe, escreva 0.</p>
      <p>Para ${D.v} com oito bits:</p>
      ${d2bTable}
      <p>Então ${D.v} = <code>${D.bits}</code>: ${D.steps.filter(s => s.fits).map(s => s.pv).join(' + ')} = ${D.v}. Zeros à esquerda não mudam nada, portanto <code>${D.bits}</code> e <code>${D.bits.replace(/^0+/, '')}</code> são o mesmo número.</p>
      <p>Um segundo método: divida por 2 repetidamente e leia os restos do último ao primeiro. ${D.div.map(d => `${d.n} ÷ 2 = ${d.q} resto ${d.r}`).join('; ')}. Lendo de baixo para cima: <code>${D.div.map(d => d.r).reverse().join('')}</code>.</p>
      <p>Na figura, a barra azul é o que sobra de ${D.v}; cada 1 arranca o seu valor posicional da barra e deixa o seu bloco vermelho.</p>`,
    cam: { target: [ST.d2b, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'd2brem', look: {}, scene: 'd2b',
    fig: `${D.v} em binário`,
  },
  {
    kicker: '2.1', title: "n bits, 2ⁿ valores", sub: "e comparação de números binários",
    body: `
      <p class="lede">Um bit tem 2 padrões. Cada bit extra dobra a quantidade: cada padrão antigo uma vez com um 0 na frente e outra com um 1. Portanto <b><i>n</i> bits têm 2<sup><i>n</i></sup> padrões</b>.</p>
      <p>A figura os constrói: ${[1, 2, 3, 4].map(n => n > 1 ? `${n} bits, ${M.VALUES(n)}` : `1 bit, ${M.VALUES(1)}`).join('; ')}. Um byte tem 2<sup>8</sup> = ${M.VALUES(8)} padrões, os números inteiros de 0 a ${M.VALUES(8) - 1}. O maior número de <i>n</i> bits é formado só por 1s: 2<sup><i>n</i></sup> − 1.</p>
      <p>Quantos bits são necessários para dar a cada uma de ${N26} letras o seu próprio padrão? 2<sup>${M.bitsFor(N26) - 1}</sup> = ${M.VALUES(M.bitsFor(N26) - 1)} é pouco; 2<sup>${M.bitsFor(N26)}</sup> = ${M.VALUES(M.bitsFor(N26))} é suficiente: <b>${M.bitsFor(N26)} bits</b>.</p>
      <p><b>Comparar e ordenar.</b> Dê aos dois números a mesma quantidade de bits (complete com zeros à esquerda) e percorra da esquerda para a direita. A primeira posição em que diferem decide: o número que tem o 1 ali é o maior, porque esse único valor posicional vale mais que todas as casas à sua direita juntas (2<sup><i>p</i></sup> &gt; 2<sup><i>p</i></sup> − 1).</p>
      <p><code>${M.CMP.a}</code> e <code>${M.CMP.b}</code> diferem pela primeira vez na posição ${cmpPos}, a casa dos ${2 ** cmpPos}, onde o primeiro tem o 1: ${CA} &gt; ${CB}, quaisquer que sejam os bits seguintes.</p>`,
    cam: { target: [ST.double - 0.6, -0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'patterns', look: {}, scene: 'double',
    fig: "Cada bit dobra os padrões",
  },
  {
    kicker: '2.1', title: "Os limites de uma quantidade fixa de bits", sub: "estouro e erro de arredondamento",
    body: `
      <p class="lede">Em muitas linguagens de programação, os inteiros são representados por uma quantidade fixa de bits. Isso limita o intervalo dos valores inteiros e as contas feitas com eles, e pode causar <b>estouro (overflow)</b> ou outros erros.</p>
      <p>O contador da figura (hipotético) tem ${M.REG.bits} bits: guarda de 0 a ${M.REG.max}. Somar 1 a ${M.REG.max} (<code>${M.toBin(M.REG.max, 4)}</code>) exige um quinto bit; o vai-um não tem para onde ir, e o contador mostra 0. Isso é estouro.</p>
      <p>Outras linguagens oferecem uma abstração em que o tamanho dos inteiros é limitado apenas pelo tamanho da memória do computador. <b>A linguagem da folha de referência da prova é uma delas</b>: seus inteiros não estouram.</p>
      <p>Os números reais (com parte fracionária) também são armazenados em uma quantidade fixa de bits, o que limita o seu intervalo e as contas feitas com eles e pode causar <b>erro de arredondamento</b> e outros erros: <b>alguns números reais são armazenados apenas de forma aproximada</b>. Com ${M.FRAC.bits} bits de fração (a figura, hipotética), existem apenas múltiplos de 1/${2 ** M.FRAC.bits} = ${M.FRAC.q}; ${M.TENTH.x} é armazenado como ${M.TENTH.st}, com diferença de ${M.TENTH.err.toFixed(3)}.</p>
      <p>As linguagens reais usam muito mais bits, então o erro é bem menor, mas não desaparece: em muitas delas, <code>0.1 + 0.2</code> resulta em <code>${M.POINT3}</code>. Os limites específicos de intervalo dos números reais estão fora do escopo do curso e da prova.</p>`,
    cam: { target: [ST.limits, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'reg', look: {}, scene: 'limits',
    fig: "Estouro e erro de arredondamento",
  },
  {
    kicker: '2.1', title: "Dados analógicos, amostrados", sub: "uma aproximação digital",
    body: `
      <p class="lede">Os <b>dados analógicos</b> têm valores que mudam de forma contínua, e não em intervalos discretos, ao longo do tempo: a altura e o volume de uma música, as cores de uma pintura, a posição de um velocista durante uma corrida.</p>
      <p>Um computador guarda bits, então só consegue aproximar dados analógicos. Usar dados digitais para aproximar dados analógicos do mundo real é um exemplo de <b>abstração</b>.</p>
      <p>Os dados analógicos podem ser aproximados digitalmente com grande proximidade por <b>amostragem</b>: medir os valores do sinal analógico em intervalos regulares, chamados de <b>amostras</b>. Cada amostra é medida para se descobrir os bits exatos necessários para armazená-la.</p>
      <p>A figura amostra o mesmo sinal suave duas vezes. Primeiro ${PA.n} amostras, cada uma arredondada para um de ${PA.levels} níveis (${PA.b} bits): ${PA.n} × ${PA.b} = ${PA.total} bits, uma escada grosseira. Depois ${PB.n} amostras com ${PB.levels} níveis (${PB.b} bits): ${PB.n} × ${PB.b} = ${PB.total} bits, e a escada acompanha a curva mais de perto (a distância média até o sinal cai ${pc(1 - PB.err / PA.err)}).</p>
      <p>Mais amostras e mais bits por amostra dão uma aproximação melhor, e custam mais bits para armazenar ou enviar. Nenhuma quantidade finita de amostras a torna exata.</p>`,
    cam: { target: [ST.sample, 0, 0], az: -8, el: 6, dist: 35 }, lit: 'samples', look: {}, scene: 'sample',
    fig: "Amostrando um sinal suave",
  },
  {
    kicker: '2.2', title: "Compressão sem perdas", sub: "menor, e de volta exatamente",
    body: `
      <p class="lede">A <b>compressão de dados</b> pode reduzir o tamanho (o número de bits) dos dados transmitidos ou armazenados. Um algoritmo <b>sem perdas</b> geralmente consegue reduzi-lo e ainda garante a reconstrução completa dos dados originais.</p>
      <p>A fileira da figura tem ${R.before} pixels, um byte cada: ${R.before} bytes (hipotético). A <b>codificação por comprimento de sequência</b> (“run-length encoding”) guarda cada sequência de uma cor como uma contagem e uma cor: <code>${R.code}</code>, ${R.runs.length} sequências × 2 bytes = ${R.after} bytes.</p>
      <p>A decodificação escreve ${R.runs.map(r => `${r.n} ${M.COLOUR[r.c]}`).join(', ')}: exatamente a fileira original, pixel por pixel. Nada se perdeu, portanto <b>menos bits não significa necessariamente menos informação</b>.</p>
      <p>A quantidade de redução de tamanho depende tanto da <b>quantidade de redundância</b> nos dados originais quanto do <b>algoritmo de compressão</b> aplicado. Sequências longas comprimem bem. Uma fileira que alterna as cores a cada pixel (<code>${R.alt.slice(0, 6)}…</code>) tem ${R.alt.length} sequências de 1: codificada, ocupa ${R.altAfter} bytes, mais que os ${R.alt.length} do começo.</p>`,
    cam: { target: [ST.rle, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'runs', look: {}, scene: 'rle',
    fig: "Codificação por comprimento de sequência",
  },
  {
    kicker: '2.2', title: "Compressão com perdas", sub: "menor ainda, mas só uma aproximação",
    body: `
      <p class="lede">Um algoritmo <b>com perdas</b> pode reduzir bastante o número de bits armazenados ou enviados, mas permite reconstruir apenas uma <b>aproximação</b> do original.</p>
      <p>Os ${L.v.length} pixels da figura (brilhos hipotéticos, um byte cada) guardam apenas a média de cada par: ${L.kept.length} bytes, metade do tamanho. A decodificação dá a cada pixel a média do seu par: ${L.changed} dos ${L.v.length} voltam diferentes, em até ${L.maxErr}. Os fantasmas cinzentos são os originais, e nada nos ${L.kept.length} bytes consegue trazê-los de volta: os pares ${L.v[0]}, ${L.v[1]} e ${L.kept[0]}, ${L.kept[0]} têm ambos média ${L.kept[0]}.</p>
      <p>Os algoritmos com perdas costumam reduzir o número de bits <b>mais</b> que os sem perdas. Qual escolher depende da situação:</p>
      <table class="data"><tr><th>o que mais importa</th><th>escolha típica</th></tr>
        <tr><td>qualidade, ou a capacidade de reconstruir o original exatamente (um arquivo de programa, um documento de texto)</td><td>sem perdas</td></tr>
        <tr><td>minimizar o tamanho dos dados ou o tempo de transmissão (vídeo em streaming em uma conexão lenta)</td><td>com perdas</td></tr></table>`,
    cam: { target: [ST.lossy, 0.4, 0], az: -8, el: 6, dist: 33 }, lit: 'approx', look: {}, scene: 'lossy',
    fig: "Tirando a média de pares de pixels",
  },
  {
    kicker: '2.3', title: "Informação a partir de dados", sub: "padrões, e o que eles não provam",
    body: `
      <p class="lede">A <b>informação</b> é o conjunto de fatos e padrões extraídos dos dados. Os dados oferecem oportunidades de identificar tendências, estabelecer conexões e resolver problemas.</p>
      <p>A figura mostra ${C.n} dias hipotéticos em uma cidade de praia: sorvetes vendidos contra casos de queimadura de sol. Quando um sobe, o outro também: uma forte <b>correlação</b> (o coeficiente de correlação <i>r</i> = ${C.r.toFixed(2)}; 1 seria uma reta perfeita).</p>
      <p>Sorvete não causa queimadura de sol. Pinte os dias pela temperatura e o motivo aparece: os ${C.hotN} dias quentes (vermelhos, ${C.hot} °C ou mais) trazem mais sorvete e mais sol. <b>Uma correlação encontrada nos dados não indica necessariamente que existe uma relação de causa e efeito</b>; é preciso mais pesquisa para entender a natureza exata da relação.</p>
      <p>Aqui, só os registros de vendas não poderiam mostrar isso. Muitas vezes, uma única fonte não contém os dados necessários para chegar a uma conclusão, e dados de várias fontes (vendas, atendimentos em postos de saúde, registros do tempo) precisam ser <b>combinados</b>.</p>`,
    cam: { target: [ST.corr, 0, 0], az: -8, el: 6, dist: 33 }, lit: 'points', look: {}, scene: 'corr',
    fig: "Correlacionado, não causal",
  },
  {
    kicker: '2.3', title: "Metadados", sub: "dados sobre dados",
    body: `
      <p class="lede">Os <b>metadados</b> são dados sobre dados. A foto é o dado; seus metadados podem incluir a data de criação, o tamanho do arquivo, as dimensões e as etiquetas.</p>
      <p><b>Alterações e exclusões feitas nos metadados não mudam os dados primários.</b> Na figura, a etiqueta “pôr do sol” é excluída; nenhum dos ${Mt.w * Mt.h} pixels muda.</p>
      <p>Os metadados servem para <b>encontrar, organizar e gerenciar</b> informações: uma biblioteca de fotos pode listar todas as fotos tiradas em ${Mt.date}, ou todas as marcadas com “praia”, sem olhar para um único pixel. Os metadados aumentam o uso eficaz dos dados ao fornecer informação adicional, e permitem que os dados sejam estruturados e organizados.</p>
      <p>Na prova, um cenário apresenta os dados e os metadados coletados e pergunta o que se pode descobrir. Pergunte o que cada campo registra. Uma biblioteca com apenas datas e etiquetas consegue responder “quantas fotos foram tiradas em junho?”, mas não “onde esta foto foi tirada?”: nenhum campo registra um lugar.</p>`,
    cam: { target: [ST.meta, 0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'tag', look: {}, scene: 'meta',
    fig: "Uma foto e seus metadados",
  },
  {
    kicker: '2.3', title: "Limpeza de dados", sub: "uniformes, sem mudar o significado",
    body: `
      <p class="lede">Os conjuntos de dados trazem desafios, seja qual for o tamanho: a necessidade de <b>limpar</b> os dados, dados <b>incompletos</b>, dados <b>inválidos</b> e a necessidade de <b>combinar</b> fontes de dados. A capacidade de processar dados depende das capacidades dos usuários e de suas ferramentas.</p>
      <p>Dependendo de como os dados foram coletados, eles podem não ser uniformes. Quando os usuários digitam em um campo aberto, a maneira de abreviar, escrever e usar maiúsculas varia de usuário para usuário. O formulário de inscrição da figura (hipotético) tem ${Cl.before} grafias diferentes de ${Cl.after} cidades.</p>
      <p>A <b>limpeza</b> torna os dados uniformes sem mudar o seu significado, substituindo todas as abreviações, grafias e usos de maiúsculas equivalentes pela mesma palavra: ${Cl.changed} entradas são reescritas, e ${Cl.before} grafias viram ${Cl.after}. Agora um programa que conta inscrições por cidade conta corretamente.</p>
      <p>A limpeza não consegue inventar o que falta. Uma linha não tem idade (incompleta) e outra informa ${Cl.rows.find(r => Cl.flag(r) === 'invalid')[1]} (inválida); elas são sinalizadas, para serem verificadas ou deixadas de fora da análise, e não adivinhadas.</p>`,
    cam: { target: [ST.clean, -0.2, 0], az: -8, el: 6, dist: 33 }, lit: 'table', look: {}, scene: 'clean',
    fig: "Limpando um formulário de campo aberto",
  },
  {
    kicker: '2.3', title: "Viés e escala", sub: "mais dados não são dados melhores",
    body: `
      <p class="lede">Os problemas de <b>viés</b> costumam ser criados pelo tipo ou pela fonte dos dados coletados. <b>O viés não é eliminado simplesmente coletando mais dados.</b></p>
      <p>A pesquisa da figura (hipotética) só alcança o lado esquerdo da população, digamos, quem lê um determinado site. Na população inteira, ${pc(Bi.pop)} têm a opinião vermelha. Depois de ${half} respostas, a pesquisa diz ${pc(M.biasShare(half))}; depois de ${Bi.max}, ${pc(M.biasShare(Bi.max))}. O dobro de respostas, o mesmo retrato errado, porque todas as respostas vêm da mesma fonte não representativa.</p>
      <p>O tamanho ainda importa: o tamanho de um conjunto de dados afeta a quantidade de informação que se pode extrair dele. Mas <b>conjuntos de dados grandes são difíceis de processar em um único computador</b> e podem exigir <b>sistemas paralelos</b>, muitos processadores trabalhando ao mesmo tempo em partes dos dados.</p>
      <p>A <b>escalabilidade</b> dos sistemas é uma consideração importante ao trabalhar com conjuntos de dados, pois a capacidade computacional de um sistema afeta como os conjuntos de dados podem ser processados e armazenados.</p>`,
    cam: { target: [ST.bias, -0.2, 0], az: -8, el: 8, dist: 32 }, lit: 'reach', look: {}, scene: 'bias',
    fig: "Uma pesquisa que alcança só parte das pessoas",
  },
  {
    kicker: '2.4', title: "Filtrando e transformando", sub: "programas que processam listas",
    body: `
      <p class="lede">Os programas podem ser usados para processar dados e obter informação. As <b>ferramentas de busca</b> são úteis para encontrar informação com eficiência, e os <b>sistemas de filtragem de dados</b> são ferramentas importantes para encontrar informação e reconhecer padrões nos dados.</p>
      <p>A <b>filtragem</b> mantém apenas os elementos que atendem a uma condição, como manter só os números positivos de uma lista, ou só os estudantes que se inscreveram na banda:</p>
      ${code(M.FILTER_CODE)}
      <p>A figura executa o código com a linha em execução em vermelho. Cada <code>n</code> é testado; só os que têm <code>n &gt; 0</code> são acrescentados. <code>positives</code> termina como ${list(F.out)}; o 0 não é mantido, porque <code>0 &gt; 0</code> é falso.</p>
      <p>A <b>transformação</b> muda cada elemento, como dobrar todos os elementos de uma lista, ou acrescentar o e-mail do responsável a cada registro de estudante. Com <code>doubled ← []</code> antes:</p>
      ${code(M.DOUBLE_CODE)}
      <p><code>doubled</code> termina como ${list(F.doubled)}. Entender algo novo pode vir de traduzir e transformar dados, e <b>padrões podem surgir quando os dados são transformados</b> por programas. Quem programa também usa programas para filtrar e limpar dados.</p>`,
    cam: { target: [ST.filter - 0.1, 0.4, 0], az: -6, el: 4, dist: 37 }, lit: 'data', look: {}, scene: 'filter',
    fig: "Filtrando uma lista",
  },
  {
    kicker: '2.4', title: "Combinando e visualizando", sub: "um número a partir de muitos, e um gráfico",
    body: `
      <p class="lede"><b>Combinar ou comparar</b> dados reduz muitos valores a uma resposta: somar uma lista de números, ou encontrar o estudante com a maior média. A <b>visualização</b> mostra um conjunto de dados como um gráfico ou outra representação visual.</p>
      <p>Um clube registra as inscrições de ${Ch.weeks.length} semanas (hipotético): <code>signups ← ${list(Ch.weeks)}</code>.</p>
      ${code(M.CHART_CODE)}
      <p>Ele exibe <code>${Ch.total} ${Ch.most}</code>: ${Ch.weeks.length} semanas, ${Ch.total} inscrições no total, ${Ch.most} na melhor semana. <code>most</code> começa em <code>signups[1]</code>, o primeiro valor, e não em 0, de modo que continuaria funcionando mesmo que todos os valores fossem negativos. Enquanto roda, a figura desenha cada semana como uma barra: o gráfico se forma à medida que os dados são lidos.</p>
      <p>Tabelas, diagramas, texto e outras ferramentas visuais podem ser usados para comunicar o entendimento e o conhecimento obtidos a partir dos dados. Programas como as <b>planilhas</b> ajudam a organizar e encontrar tendências nas informações com eficiência.</p>
      <p>Os programas são usados de modo <b>iterativo e interativo</b>: veja o gráfico, faça uma nova pergunta, filtre ou transforme de novo. Combinar fontes de dados, <b>agrupar</b> dados (“clustering”, reunir itens parecidos) e <b>classificar</b> dados (separar itens em categorias) fazem parte do uso de programas para obter entendimento e conhecimento a partir dos dados.</p>`,
    cam: { target: [ST.chart - 0.5, 0, 0], az: -6, el: 4, dist: 38 }, lit: 'bars', look: {}, scene: 'chart',
    fig: "Um total, o maior valor e um gráfico",
  },
];

export const PLATES = {
  rail: { text: "No binário, cada posição vale o dobro da que está à sua direita: 2<sup>0</sup> = 1 na direita, até 2<sup>7</sup> = 128 na esquerda de um byte.", facts: () => [['places', M.PV(8).join(', ')], ["soma dos oito", M.VALUES(8) - 1]] },
  tiles: { text: "Oito bits, um byte. Contando para cima, o bit mais à direita muda a cada passo; um 1 que vira 0 gera um vai-um para a casa seguinte, de modo que os vai-uns se propagam para a esquerda.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['bits', M.toBin(c.v, 8)], ['value', c.v], ["bits que mudaram", [...M.toBin(c.v ^ c.prev, 8)].filter(b => b === '1').length]]; } },
  value: { text: "O valor decimal é a soma dos valores posicionais onde o bit é 1: os mesmos dados, traduzidos para as pessoas lerem.", facts: s => { const c = M.countAt(M.U(s, 'count')); return [['binary', M.toBin(c.v, 8)], ['decimal', c.v]]; } },
  byte: { text: "Oito bits. O padrão, por si só, não diz se é um número, uma letra ou uma cor: quem decide é o programa que o lê.", facts: () => [['bits', M.BYTE.bits], ['bytes', 1]] },
  asnum: { text: "Lido com valores posicionais binários, o byte é um número inteiro.", facts: () => [['value', `${M.PV(8).filter((_, i) => M.BYTE.bits[i] === '1').join(' + ')} = ${M.BYTE.v}`]] },
  aschar: { text: "Os códigos de caracteres dão um número a cada caractere. No ASCII, e no Unicode, que o estende, o código da letra A maiúscula é 65.", facts: () => [['code', M.BYTE.v], ['character', M.BYTE.char]] },
  ascol: { text: "Lido como um brilho de 0 (preto) a 255 (branco), o byte é um pixel cinza. Os pixels coloridos costumam usar três bytes: vermelho, verde e azul.", facts: () => [['brightness', `${M.BYTE.v} de 255`]] },
  b2dbits: { text: "O número binário sendo convertido. As posições são numeradas a partir de 0 na direita.", facts: () => [['bits', B.bits], ["bits 1", B.terms.length]] },
  reader: { text: "Uma posição de cada vez: o bit vezes o seu valor posicional. Um 0 não contribui com nada.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return c.i >= 0 && c.i < 8 ? [['position', 7 - c.i], ["valor posicional", M.PV(8)[c.i]], ['bit', B.bits[c.i]]] : [['position', '—']]; } },
  b2dsum: { text: "O valor decimal: os valores posicionais dos bits 1, somados.", facts: s => { const c = M.scanAt(M.U(s, 'b2d')); return [["soma até agora", M.b2dSum(c.i, c.p)], ['final', B.v]]; } },
  d2bbits: { text: "Os bits sendo escritos, do maior valor posicional para baixo.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [["escrito até agora", D.bits.slice(0, Math.max(0, Math.min(8, c.i + (c.p > 0.6 ? 1 : 0))))], ['result', D.bits]]; } },
  d2brem: { text: "O que falta escrever. Cada valor posicional que cabe é subtraído dele; quando chega a 0, todos os bits restantes são 0.", facts: s => { const c = M.scanAt(M.U(s, 'd2b')); return [['remaining', M.d2bRem(c.i, c.p)], ["começou em", D.v]]; } },
  patterns: { text: "Todos os padrões de 1, 2, 3 e 4 bits. Cada coluna é a anterior duas vezes, uma com um 0 na frente e outra com um 1, então a quantidade dobra.", facts: () => [1, 2, 3, 4].map(n => [n > 1 ? `${n} bits` : "1 bit", `${M.VALUES(n)} patterns`]) },
  reg: { text: `Um contador hipotético com ${M.REG.bits} bits fixos: valores de 0 a ${M.REG.max}, nada além disso.`, facts: s => { const r = M.regAt(M.U(s, 'limits')); return [['bits', M.toBin(r.v, 4)], ['value', r.v], ['largest', M.REG.max]]; } },
  nobit: { text: `${M.REG.max} + 1 = ${M.REG.max + 1} precisa de um quinto bit. Não há nenhum, então o vai-um se perde e o contador marca 0: estouro (overflow).`, facts: () => [[`${M.REG.max} + 1 precisa de`, `${M.toBin(M.REG.max + 1, 5)} (5 bits)`], ['stored', M.toBin(0, 4)]] },
  fline: { text: `Com ${M.FRAC.bits} bits de fração, só múltiplos de ${M.FRAC.q} podem ser armazenados, as marcas da escala.`, facts: () => [['step', M.FRAC.q], ["valores de 0 a 1", 2 ** M.FRAC.bits + 1]] },
  ftrue: { text: "O número real que queríamos armazenar.", facts: s => [["valor verdadeiro", M.fracX(M.U(s, 'limits')).toFixed(4)]] },
  fstored: { text: "O valor mais próximo que os bits conseguem guardar. A diferença é o erro de arredondamento.", facts: s => { const x = M.fracX(M.U(s, 'limits')); return [['stored', M.stored(x).toFixed(3)], ["erro de arredondamento", Math.abs(M.stored(x) - x).toFixed(4)]]; } },
  wave: { text: "Um sinal analógico: seu valor muda de forma contínua, sem degraus.", facts: () => [['kind', 'analog']] },
  samples: { text: "Amostras: o sinal medido em intervalos regulares, cada uma arredondada para o nível mais próximo que os bits permitem. A escada é a aproximação digital.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['samples', P.n], ["bits por amostra", P.b], ['levels', P.levels], ["total de bits", P.total]]; } },
  scanner: { text: "O amostrador faz uma medição por intervalo, em passos regulares.", facts: s => { const P = M.PASSES[M.sampleAt(M.U(s, 'sample')).k]; return [['interval', `1/${P.n} do sinal`]]; } },
  row: { text: `${R.before} pixels, um byte cada (hipotético). Sequências longas de uma cor são redundância que a compressão pode remover.`, facts: () => [['pixels', R.before], ['bytes', R.before]] },
  runs: { text: "Cada sequência guardada como uma contagem e uma cor. A decodificação repete cada cor o número de vezes da contagem: exatamente a fileira original.", facts: () => [['encoded', R.code], ['bytes', R.after], ['lossless', 'yes']] },
  lbase: { text: "Pixels em uma fileira; a altura de uma barra é o brilho do pixel.", facts: () => [['pixels', L.v.length]] },
  orig: { text: "Os brilhos originais, mantidos aqui só como fantasmas cinzentos para comparação. Os dados comprimidos não os guardam mais.", facts: () => [['values', L.v.join(', ')]] },
  approx: { text: "Uma média guardada por par; na decodificação, os dois pixels de um par recebem a média.", facts: () => [['stored', L.kept.join(', ')], ['bytes', `${L.v.length} → ${L.kept.length}`], ["pixels alterados", L.changed], ["maior alteração", L.maxErr]] },
  points: { text: `${C.n} dias hipotéticos. Os dias vermelhos tiveram ${C.hot} °C ou mais, os azuis foram mais frescos.`, facts: s => [["dias mostrados", M.corrAt(M.U(s, 'corr')).k], ["dias quentes", C.hotN]] },
  trend: { text: "A tendência: mais sorvete, mais queimadura de sol. Uma correlação, não uma causa: o calor leva aos dois.", facts: () => [['r', C.r.toFixed(2)]] },
  image: { text: "Os dados primários: os pixels da foto.", facts: () => [['pixels', Mt.w * Mt.h], ["dados de pixels", `${Mt.bytes} bytes (3 por pixel)`]] },
  tag: { text: "Dados sobre a foto: nome, data, tamanho e etiquetas. Editá-los ou excluí-los não mexe nos pixels.", facts: s => [['tags', M.metaAt(M.U(s, 'meta')).edit < 0.5 ? Mt.tags0 : Mt.tags1], ["pixels alterados", 0]] },
  table: { text: "Entradas digitadas em campos abertos: a mesma cidade escrita, abreviada e com maiúsculas de várias maneiras.", facts: s => { const n = Math.min(Cl.rows.length, Math.floor(M.cleanAt(M.U(s, 'clean')).done + 0.5)); return [["linhas limpas", `${n} of ${Cl.rows.length}`], ["grafias antes", Cl.before], ['after', Cl.after]]; } },
  flags: { text: "Um valor ausente (incompleto) e um impossível (inválido). A limpeza os sinaliza; não inventa um valor.", facts: () => Cl.rows.filter(r => Cl.flag(r)).map(r => [r[0], `idade “${r[1]}”: ${Cl.flag(r)}`]) },
  sweep: { text: "A passada de limpeza troca cada grafia equivalente por uma palavra padrão. O significado não muda.", facts: () => [["entradas reescritas", Cl.changed]] },
  pop: { text: "A população inteira (hipotética). Cada ponto é uma pessoa; vermelho e azul são duas opiniões.", facts: () => [['people', Bi.dots.length], ['red', pc(Bi.pop)]] },
  reach: { text: "As únicas pessoas que a pesquisa alcança. Por mais que respondam, a amostra vem da mesma fonte, então o viés permanece.", facts: s => { const n = M.biasAt(M.U(s, 'bias')).n; return [['answers', n], ["vermelhos nas respostas", n ? pc(M.biasShare(n)) : '—'], ["vermelhos na população", pc(Bi.pop)]]; } },
  data: { text: "A lista sendo filtrada. FOR EACH visita seus itens em ordem, do primeiro ao último.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['data', list(F.data)], ['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  out: { text: "O resultado: só os itens para os quais n > 0 foi verdadeiro, na ordem original.", facts: s => [['positives', list(F.out.slice(0, M.filterAt(M.U(s, 'filter')).n))]] },
  nvar: { text: "A variável do laço: cada item de data, um de cada vez, uma cópia do seu valor.", facts: s => { const a = M.filterAt(M.U(s, 'filter')); return [['n', a.i >= 0 ? neg(F.data[a.i]) : '—']]; } },
  bars: { text: "O gráfico: uma barra por semana, desenhada à medida que o programa lê cada valor.", facts: s => [["semanas desenhadas", Math.floor(M.chartAt(M.U(s, 'chart')).bars)], ['data', list(Ch.weeks)]] },
  most: { text: "O maior valor visto até agora. Cada novo valor é comparado com ele e o substitui se for maior.", facts: s => [['most', Ch.weeks[M.chartAt(M.U(s, 'chart')).best]]] },
  vars: { text: "total soma todos os valores; most guarda o maior. Duas maneiras de combinar muitos valores em um.", facts: s => { const a = M.chartAt(M.U(s, 'chart')); return [['total', a.total], ['most', Ch.weeks[a.best]]]; } },
};
