// The chapter, page by page: text on the left, and for the figure on the right the camera, the one lit thing and the
// scene. Every number comes from model.js. Kestrel Bottles and every other business, town, survey and score here are
// hypothetical, made up to teach with.
import * as M from './model.js';
import { ST } from './world.js';

const $ = M.usd, pc = v => `${Math.round(100 * v)}%`, sgn = v => (v > 0 ? '+' : v < 0 ? '−' : '') + Math.abs(v);
const tbl = (head, rows) => `<table class="data"><tr>${head.map(h => `<th>${h}</th>`).join('')}</tr>${rows.map(r => `<tr>${r.map(c => `<td>${c}</td>`).join('')}</tr>`).join('')}</table>`;
const cap = s => s[0].toUpperCase() + s.slice(1);
const K = M.CO;
const scoreTable = tbl(['factor', M.TOWNS[0], M.TOWNS[1]], [...M.SCORES.map(r => [r.f, `${sgn(r.a)} (${r.why[0]})`, `${sgn(r.b)} (${r.why[1]})`]), ["<b>total</b>", `<b>${sgn(M.TOTAL[0])}</b>`, `<b>${sgn(M.TOTAL[1])}</b>`]]);
const orgTable = tbl(['', 'revenue', 'costs', "lucro ou superávit"], M.ORGS.map((o, i) => [`<b>${o.k}</b>`, $(o.rev), $(o.cost), $(M.PROFIT[i])]));
const ethicsTable = tbl(['stakeholder', ...M.OPTIONS.map((o, i) => (i ? "vender em silêncio" : 'recall'))], [...M.STAKE.map((k, i) => [`${k.k} (${k.in ? 'internal' : 'external'})`, ...M.OPTIONS.map(o => sgn(o.v[i]))]), ["<b>total</b>", ...M.NET.map(v => `<b>${sgn(v)}</b>`)]]);
const formTable = tbl(['', "quem decide", "proprietários com responsabilidade pessoal?", "acesso a financiamento"], M.FORMS.map(f => [`<b>${f.k}</b>`, f.control, f.shield ? 'no' : 'yes', f.funding >= 5 ? 'greatest' : 'limited']));
const supplierTable = tbl(['', "preço por tampa", "taxa de defeitos", "prazo de entrega", "principal risco"], M.SUPPLIERS.map(s => [`<b>${s.k}</b>`, $(s.cost), `${s.defect}%`, `${s.lead} days`, s.risk]));
const makeTable = tbl(['', "garrafas por dia", "por mês", "custo por garrafa"], M.MAKE.map(m => [`<b>${m.k}</b>`, m.per.toLocaleString('en-US'), (m.per * M.DAYS).toLocaleString('en-US'), $(m.cost)]));
const SB = M.SCALE.before, SA = M.SCALE.after;

export const PAGES = [
  {
    kicker: "Capítulo 1", title: "Empresas, concorrência e novas ideias", sub: "de um problema a um empreendimento",
    body: `
      <p class="lede">Toda empresa, de uma loja de bairro a uma corporação global, começa como uma ideia e só sobrevive vendendo produtos que resolvem os problemas dos clientes, atendem às suas necessidades ou satisfazem seus desejos.</p>
      <p>Este capítulo segue esse caminho: o que é uma empresa e como ela cria valor; como os mercados funcionam e como as empresas competem neles; as forças externas que tornam um mercado atraente ou arriscado; de onde vêm as novas ideias e como são testadas; a visão, as metas e a ética que orientam as decisões; como uma empresa se organiza; e como produz e entrega seus produtos.</p>
      <p>O <b>Business Canvas Project</b>, projeto do curso, desenvolvido ao longo das Unidades 1–4, pede que você desenvolva uma ideia de produto própria em seis componentes: ${M.CANVAS.slice(0, -1).join(', ').toLowerCase()} e ${M.CANVAS.at(-1).toLowerCase()}. A figura faz as sete entregas da Unidade 1 caírem sobre o canvas, uma de cada vez. No dia da prova, a primeira questão discursiva pede que você apresente esse produto e o defenda com suas próprias evidências.</p>
      <p>Um exemplo recorrente atravessa o capítulo: a <b>${K}</b>, uma startup hipotética que faz uma garrafa de água térmica, à prova de vazamentos, para estudantes.</p>`,
    cam: { target: [ST.canvas, 0, 0.8], az: 0, el: 58, dist: 60 }, lit: 'cards', look: {}, scene: 'canvas',
    fig: "O Business Canvas, Unidade 1",
  },
  {
    kicker: '1.1', title: "O que é uma empresa?", sub: "clientes, consumidores e adequação problema-solução",
    body: `
      <p class="lede">Uma <b>empresa</b> é uma organização que produz e distribui <b>produtos</b>: bens, serviços ou ambos. Pode ter qualquer tamanho, medido por seu alcance geográfico, seu número de funcionários ou sua receita, e pode atender os clientes pessoalmente ou de forma virtual.</p>
      <p>Um <b>cliente</b> é uma pessoa ou empresa que compra um bem ou serviço. Um <b>consumidor</b> é uma pessoa que o usa, tenha ou não comprado. Na figura, ${M.BUYER.customer} compra uma garrafa da ${K} e ${M.BUYER.consumer} a leva para a escola: o pai é o cliente, o filho é o consumidor.</p>
      <p>As empresas procuram os problemas, necessidades e desejos dos clientes, chamados de <b>oportunidades de mercado</b>, e desenvolvem bens e serviços para atendê-los. Um produto que responde à oportunidade alcança a <b>adequação problema-solução</b> (problem-solution fit).</p>
      <p>Nenhuma empresa consegue satisfazer todos os clientes em potencial. Ela precisa escolher em quais problemas, necessidades e desejos se concentrar e quais clientes atender. A ${K} avalia três grupos:</p>
      <ul>${M.GROUPS.map(g => `<li><b>${g.k}</b>: ${g.need}${g.served ? " (o grupo que ela escolhe)" : ''};</li>`).join('')}</ul>
      <p>Ela escolhe o primeiro, cujo problema sua tampa à prova de vazamentos resolve, e deixa os outros para os rivais.</p>`,
    cam: { target: [ST.fit - 0.4, 1.2, 0.6], az: 0, el: 20, dist: 82 }, lit: 'target', look: {}, scene: 'fit',
    fig: "Escolhendo quem atender",
  },
  {
    kicker: '1.1', title: "Criação e captura de valor", sub: "valor, preço e custo",
    body: `
      <p class="lede"><b>Valor</b> é o mérito ou benefício de um produto para seus clientes. Criá-lo e captá-lo são coisas diferentes.</p>
      <p>A <b>criação de valor</b> acontece quando uma empresa oferece um produto que responde aos problemas, necessidades e desejos dos clientes. Um estudante cujos livros ficam secos recebe algo pelo qual vale a pena pagar.</p>
      <p>A <b>captura de valor</b> acontece quando a empresa consegue cobrar dos clientes um preço maior pelo produto do que custou para produzi-lo. A figura empilha uma garrafa da ${K} (valores hipotéticos):</p>
      <ul>
        <li>custa ${$(M.VAL.cost)} para produzir (cinza);</li>
        <li>é vendida por ${$(M.VAL.price)}, então a empresa capta ${$(M.VAL.price)} − ${$(M.VAL.cost)} = <b>${$(M.CAPTURE)}</b> por garrafa (vermelho);</li>
        <li>um cliente típico a julga valer ${$(M.VAL.worth)}, então o cliente fica com ${$(M.VAL.worth)} − ${$(M.VAL.price)} = ${$(M.KEEP)} de valor acima do preço (azul).</li>
      </ul>
      <p>Uma empresa pode criar valor e não conseguir captá-lo: um produto que os clientes adoram, mas que custa mais para fazer do que eles aceitam pagar, cria valor mas não capta nenhum. Subir o preço capta mais, mas só enquanto os clientes ainda julgarem o produto mais valioso do que custa para eles.</p>`,
    cam: { target: [ST.value + 1.6, 4.4, 0], az: -8, el: 8, dist: 40 }, lit: 'capture', look: {}, scene: 'value',
    fig: "O valor de uma garrafa",
  },
  {
    kicker: '1.2', title: "Mercados e o preço de mercado", sub: "compradores e vendedores em troca voluntária",
    body: `
      <p class="lede">As empresas atuam em <b>mercados</b>, que podem ser locais, regionais ou globais. Um mercado é qualquer espaço físico ou virtual em que as empresas (os vendedores) interagem com seus clientes (os compradores).</p>
      <p>A troca em um mercado é <b>voluntária</b>: ninguém é obrigado a comprar ou vender. Cada negociação gera <b>receita</b> para o vendedor e cria valor para o comprador, que recebe um produto de que precisa ou que deseja.</p>
      <p>Os vendedores buscam preços mais altos, para ter lucro; os compradores buscam preços mais baixos, para economizar. Em um <b>mercado competitivo</b>, essas duas pressões se encontram e tendem a estabelecer um <b>preço de mercado predominante</b>.</p>
      <p>A figura é uma feira de produtores hipotética, com caixinhas de morangos. Os vendedores começam pedindo ${M.ASKS.map(a => $(a)).join(', ')}; os compradores começam oferecendo ${M.OFFERS.map(a => $(a)).join(', ')}. Um vendedor que pede muito acima dos outros não vende nada, e um comprador que oferece muito abaixo deles não compra nada, então os preços pedidos caem e as ofertas sobem até que as negociações aconteçam por cerca de <b>${$(M.PRICE)}</b>.</p>
      <p>A economia desenha esse encontro como curvas de oferta e demanda; desenhar esses gráficos está além desta prova, que pede que você explique a interação com palavras.</p>`,
    cam: { target: [ST.market + 0.6, 3.9, 0], az: 0, el: 8, dist: 48 }, lit: 'price', look: {}, scene: 'market',
    fig: "Um preço surge",
  },
  {
    kicker: '1.2', title: "Vantagem competitiva", sub: "quão competitivos são os mercados e como as empresas vencem neles",
    body: `
      <p class="lede"><b>Vantagem competitiva</b> é a capacidade de superar os <b>rivais</b> (outras empresas do mesmo mercado). Leva a uma <b>participação de mercado</b> maior e, potencialmente, a lucros maiores.</p>
      <p>Os mercados diferem em seu grau de competitividade, conforme o número de empresas e produtos rivais, até que ponto as empresas criam <b>produtos diferenciados</b> (com características distintivas) e com que facilidade os rivais podem oferecer produtos idênticos ou parecidos a um preço menor. Essa competitividade decide quais estratégias uma empresa usa. A figura envia uma empresa nova a quatro mercados:</p>
      <ul>
        <li><b>Commodities.</b> Os mercados de muitos produtos agrícolas e outras commodities tendem a ser altamente competitivos: trigo é trigo. As empresas ali buscam vantagem produzindo da forma mais eficiente possível, para cobrar o menor preço possível.</li>
        <li><b>Rivais diferenciados.</b> Onde os produtos diferem, as empresas mostram aos clientes que o seu é superior: maior qualidade, características exclusivas, melhor atendimento ao cliente, preços menores ou marketing mais eficaz.</li>
        <li><b>Barreiras de entrada.</b> As empresas podem criar ou reforçar obstáculos que dificultam a competição de novas empresas: ${M.BARRIERS.slice(0, -1).join(', ')} e ${M.BARRIERS.at(-1)}. Uma patente de utilidade dos EUA, por exemplo, geralmente dura ${M.PATENT_YEARS} anos a partir da data do pedido.</li>
        <li><b>Monopólio.</b> Um mercado com uma só empresa produzindo um bem ou serviço único não tem concorrência. Um monopólio não precisa competir por clientes e pode proteger essa posição mantendo suas barreiras de entrada.</li>
      </ul>`,
    cam: { target: [ST.compete, 1.0, 1.2], az: 0, el: 32, dist: 92 }, lit: 'entrant', look: {}, scene: 'compete',
    fig: "Quatro mercados, um entrante",
  },
  {
    kicker: '1.3', title: "Fatores PESTEL", sub: "seis forças externas sobre toda empresa",
    body: `
      <p class="lede">Os <b>fatores PESTEL</b> são as forças políticas, econômicas, sociais, tecnológicas, ambientais e legais que moldam o cenário empresarial e decidem quais tipos de negócio são viáveis em um mercado. A figura pressiona a ${K} com cada um deles, um de cada vez, em azul uma oportunidade e em vermelho uma ameaça.</p>
      <ul>
        <li><b>Político</b>: políticas e dinâmicas políticas, como política comercial, impostos e subsídios, obrigatoriedades, proibições e estabilidade política. Estimulam algumas atividades e desestimulam outras: subsídios e obrigatoriedades apoiam uma atividade, proibições a limitam, e impostos financiam o governo e também podem limitar o que é tributado. (${cap(M.PESTEL[0].ex)}.)</li>
        <li><b>Econômico</b>: estabilidade econômica, renda das famílias, inflação, desemprego e taxas de juros. A estabilidade e o desempenho da economia definem quanto consumidores, empresas e governo gastam, e com quê. A maioria das empresas vai melhor em uma economia forte e estável, mas algumas prosperam atendendo necessidades em uma economia fraca, como lojas de desconto e oficinas de conserto. (${cap(M.PESTEL[1].ex)}.)</li>
        <li><b>Social</b>: tendências da sociedade e da cultura, como demografia, normas culturais, tendências de estilo de vida e crescimento populacional. As empresas de consumo sobrevivem atendendo necessidades e desejos moldados por essas tendências. (${cap(M.PESTEL[2].ex)}.)</li>
        <li><b>Tecnológico</b>: acesso à internet, produção automatizada e ritmo da inovação. Os sistemas de produção, distribuição e comunicação com os clientes dependem da tecnologia disponível. (${cap(M.PESTEL[3].ex)}.)</li>
        <li><b>Ambiental</b>: geografia, acesso a recursos renováveis e não renováveis, políticas de gestão de resíduos e opiniões ambientais dos consumidores. O clima, os recursos e os desastres naturais podem limitar a produção e a distribuição, e as opiniões dos clientes moldam o que compram. (${cap(M.PESTEL[4].ex)}.)</li>
        <li><b>Legal</b>: leis trabalhistas, de defesa do consumidor, de saúde e segurança, ambientais, de propriedade intelectual e antitruste. Mudam os custos operacionais e decidem se certas operações são sequer legais. (${cap(M.PESTEL[5].ex)}.)</li>
      </ul>`,
    cam: { target: [ST.pestel, 0.5, 1.0], az: 0, el: 50, dist: 50 }, lit: 'factors', look: {}, scene: 'pestel',
    fig: "Seis forças sobre uma empresa",
  },
  {
    kicker: '1.3', title: "Avaliando um mercado com o PESTEL", sub: "atratividade, risco e carreiras",
    body: `
      <p class="lede">Uma empresa avalia uma oportunidade de mercado com a <b>estrutura PESTEL</b>: identifica os fatores que importam para seu produto ou ideia e avalia como cada um torna o mercado mais atraente ou mais arriscado.</p>
      <p>Uma empresa tem mais probabilidade de entrar em um mercado cujos fatores PESTEL combinam com seu modelo de negócio: seus recursos e processos de produção, além dos clientes em potencial. Uma empresa de tecnologia procura internet de alta velocidade barata e eletricidade; um restaurante do campo à mesa procura clientes que valorizam alimentos cultivados localmente. A figura pontua duas cidades hipotéticas para um restaurante assim, de −2 (um risco) a +2 (atraente):</p>
      ${scoreTable}
      <p>${M.TOWNS[0]} marca ${sgn(M.TOTAL[0])} contra ${sgn(M.TOTAL[1])} de ${M.TOWNS[1]}: os clientes mais ricos de ${M.TOWNS[1]} pesam menos para este restaurante do que as fazendas próximas e os clientes que querem comida local. Outro negócio pesaria as mesmas cidades de outra forma.</p>
      <p>Os fatores também moldam as <b>carreiras</b>. Os empregos disponíveis em um lugar dependem de quais empresas são viáveis ali. E, quando os fatores PESTEL mudam, o cenário e os empregos mudam com eles: alguns funcionários são demitidos em uma recessão econômica. Uma mudança também pode derrubar uma empresa que já está em um mercado, ao alterar o que seus clientes precisam, desejam ou podem pagar, os sistemas de produção e distribuição de que ela depende ou seu acesso a recursos.</p>`,
    cam: { target: [ST.score - 0.4, 1.0, 0], az: 0, el: 4, dist: 40 }, lit: 'totals', look: {}, scene: 'score',
    fig: "Um quadro de pontuação PESTEL",
  },
  {
    kicker: '1.4', title: "De onde vêm as ideias de negócio", sub: "empreendedores, risco e recompensa",
    body: `
      <p class="lede">Um <b>empreendedor</b> é uma pessoa que desenvolve um novo negócio e assume seus riscos e suas possíveis recompensas.</p>
      <p>Empreendedores e empresas já existentes geram ideias de novos produtos de várias formas: observando, entrevistando e pesquisando clientes em potencial para encontrar necessidades; investindo em pesquisa de mercado e técnica para achar lacunas em um mercado; e desenvolvendo novas capacidades por meio da experimentação.</p>
      <p>Levar um novo produto ao mercado é <b>arriscado</b>. Exige recursos financeiros, físicos e humanos, todos custam dinheiro, e nada garante que o produto vá gerar receita suficiente para cobrir esses custos, muito menos um lucro. O lançamento (hipotético) da ${K} precisa de:</p>
      <ul>${M.LAUNCH.map(r => `<li>recursos <b>${r.k}</b>: ${r.what}, ${$(r.v)};</li>`).join('')}</ul>
      <p>São ${$(M.FIXED)} antes da primeira venda. Cada garrafa vendida a ${$(M.VAL.price)} deixa ${$(M.MARGIN)} depois do custo de produção de ${$(M.VAL.cost)}, então ${M.COVER} garrafas precisam ser vendidas só para cobrir o lançamento. A figura percorre dois primeiros anos: vendendo ${M.CASES[0].units} garrafas, o lucro é de ${$(M.result(M.CASES[0].units))}; vendendo ${M.CASES[1].units}, a empresa fica ${$(-M.result(M.CASES[1].units))} no vermelho.</p>
      <p>Por que correr o risco? O potencial de obter ${M.INCENTIVES[0]}, ${M.INCENTIVES[1]} ou ${M.INCENTIVES[2]}.</p>`,
    cam: { target: [ST.risk + 1.0, 3.6, 0], az: 0, el: 4, dist: 36 }, lit: 'gap', look: {}, scene: 'risk',
    fig: "Custos de lançamento contra vendas",
  },
  {
    kicker: '1.4', title: "Design thinking", sub: "validar o problema e depois o produto",
    body: `
      <p class="lede">Um <b>processo empreendedor de design thinking</b> começa pelos clientes, não pelo produto. A ficha da figura percorre o ciclo uma vez.</p>
      <ol>
        <li><b>Identificar e validar o problema.</b> Observe, entreviste ou pesquise clientes em potencial. Validar aqui significa reunir evidências de que o problema, a necessidade ou o desejo existe, pode ser definido com clareza e é vivido por vários clientes em potencial. A fundadora da ${K} entrevistou ${M.INTERVIEW.n} estudantes que levam uma garrafa na mochila; ${M.INTERVIEW.yes} (${pc(M.share(M.INTERVIEW))}) tiveram um vazamento no último mês, mais que os ${pc(M.INTERVIEW.bar)} que sua hipótese previa.</li>
        <li><b>Desenvolver uma solução.</b> Faça brainstorming, esboços e protótipos de uma ideia de produto.</li>
        <li><b>Validar a ideia</b> reunindo feedback inicial sobre um <b>produto mínimo viável</b> (MVP): a versão mais simples da ideia, só com suas características essenciais. Pode ser um esboço, uma descrição ou um modelo. A Kestrel mostrou ${M.MVP.what} a ${M.MVP.n} estudantes; ${M.MVP.yes} (${pc(M.share(M.MVP))}) disseram que a comprariam por ${$(M.VAL.price)}, acima dos ${pc(M.MVP.bar)} que esperava.</li>
      </ol>
      <p>Cada etapa é um <b>teste de hipótese</b>: uma afirmação, as evidências reunidas e uma decisão. Se menos de ${pc(M.INTERVIEW.bar)} tivessem relatado vazamentos, o problema não teria sido validado, e a fundadora teria voltado ao início do ciclo. O Business Canvas Project pede as mesmas evidências, e a prova pede que você as explique.</p>`,
    cam: { target: [ST.design, 0.8, 0.6], az: 0, el: 44, dist: 44 }, lit: 'loop', look: {}, scene: 'design',
    fig: "O ciclo do design thinking",
  },
  {
    kicker: '1.5', title: "Valores, competências, visão e missão", sub: "o que orienta as escolhas de uma empresa",
    body: `
      <p class="lede"><b>Valores essenciais</b> são as crenças e princípios definidores que orientam as ações de uma pessoa ou empresa: por exemplo ${M.VALUES.join(', ')}. As empresas os comunicam para alinhar os funcionários a um propósito comum e orientar quem decide para caminhos coerentes com essas crenças.</p>
      <p><b>Competências essenciais</b> são as capacidades, habilidades e conhecimentos que permitem a uma pessoa ou empresa superar os rivais e alcançar vantagem competitiva: por exemplo ${M.COMPETENCIES.join(', ')}. As empresas os consideram ao decidir quais oportunidades buscar e como alocar recursos para atender às necessidades dos clientes. Na figura, a ${K}, forte em ${M.COMPETENCIES[M.OWN[0]]} e ${M.COMPETENCIES[M.OWN[1]]}, abre as portas que se apoiam nelas e deixa passar ${M.OPPS[1].k}.</p>
      <p>As pessoas fazem o mesmo: seus próprios valores e competências moldam quais estudos, carreiras e empregos você busca.</p>
      <p>Uma <b>declaração de visão</b> é uma descrição concisa dos valores essenciais e das aspirações de uma empresa. Uma <b>declaração de missão</b> descreve o que a empresa faz e como alcançará suas metas de longo prazo. As da Kestrel (hipotéticas):</p>
      <ul><li>Visão: “${M.VISION}”</li><li>Missão: “${M.MISSION}”</li></ul>
      <p>As duas declarações dizem a funcionários e gestores as metas e os valores de longo prazo que devem orientar suas decisões, dando-lhes um senso comum de propósito. Também dizem a possíveis clientes e investidores o que a empresa representa.</p>`,
    cam: { target: [ST.values - 1.0, 1.0, 3.2], az: 0, el: 42, dist: 56 }, lit: 'opps', look: {}, scene: 'values',
    fig: "Valores, competências, oportunidades",
  },
  {
    kicker: '1.5', title: "Metas: lucro e propósito", sub: "empresas, empresas sociais, organizações sem fins lucrativos",
    body: `
      <p class="lede">As empresas buscam alcançar e aumentar o lucro, cumprir suas missões e metas declaradas e se manter competitivas e viáveis a longo prazo. O lucro é a receita menos os custos, então uma empresa o melhora aumentando a receita, cortando custos ou ambos.</p>
      <p>A figura compara três organizações ao longo de um ano (valores hipotéticos):</p>
      ${orgTable}
      <ul>
        <li><b>Uma empresa</b> fica com o lucro para seus proprietários. Quando a ${K} corta seus custos em ${$(M.LIFT)}, seu lucro sobe de ${$(M.PROFIT[0])} para ${$(M.PROFIT[0] + M.LIFT)}; aumentar a receita no mesmo valor faria o mesmo.</li>
        <li><b>Uma empresa social</b> gera lucro e, ao mesmo tempo, persegue um objetivo social. Seu impacto sobre um desafio social pode vir de seus produtos, de suas operações ou de seu modelo financeiro: aqui, ${M.ORGS[1].who}.</li>
        <li><b>Uma organização sem fins lucrativos</b> serve ao bem público em vez de dar lucro aos proprietários. Por lei, qualquer superávit (receita acima dos custos) deve ser reinvestido na organização. Essas organizações costumam depender de subsídios e doações: ${M.NP_SOURCES.map(([k, v]) => `${$(v)} in ${k}`).join(', ')} compõem os ${$(M.ORGS[2].rev)} deste banco de alimentos.</li>
      </ul>`,
    cam: { target: [ST.goals + 0.2, 4.2, 0], az: 0, el: 4, dist: 46 }, lit: 'profit', look: {}, scene: 'goals',
    fig: "Três tipos de meta",
  },
  {
    kicker: '1.6', title: "Ética empresarial", sub: "estimular o comportamento ético; enfrentar dilemas",
    body: `
      <p class="lede">O comportamento antiético, como falsificar ou ocultar informações, usar indevidamente bens da empresa ou prejudicar funcionários ou clientes, pode ocorrer em todos os níveis de uma empresa. As <b>estruturas de incentivo</b> podem tentar as pessoas a obter benefícios para si de forma antiética: um bônus pago só por vendas pode premiar quem esconde as falhas de um produto.</p>
      <p>As empresas estimulam o comportamento ético com <b>códigos de conduta</b>, treinamento em diretrizes éticas, consequências internas para violações éticas e líderes que dão o exemplo. As práticas éticas também atraem clientes e funcionários e criam fidelidade à marca, e a forma como a empresa reage ao comportamento antiético ou a um dilema afeta seu relacionamento com clientes e funcionários, sua imagem pública e seus lucros.</p>
      <p>Um <b>dilema ético</b> surge quando um valor essencial, como transparência, justiça ou empatia, entra em conflito com outro valor ou com as metas da empresa. A ${K} (hipoteticamente) descobre que 1 em cada ${1 / M.LIDS.bad} de um lote de ${M.LIDS.n.toLocaleString('en-US')} tampas está com defeito: cerca de ${M.BAD} garrafas vazariam. Trocar todas as tampas custaria ${$(M.RECALL)}.</p>
      <p>Os líderes pesam o impacto de cada resposta sobre as <b>partes interessadas internas</b> (pessoas diretamente envolvidas nas operações, decisões e resultados da empresa: proprietários, gerentes, funcionários) e as <b>partes interessadas externas</b> (pessoas de fora com interesse direto em suas decisões: clientes, órgãos governamentais, membros da comunidade), e sobre sua reputação e cultura. Uma abordagem é pesar os benefícios e custos para cada grupo e escolher a resposta com o maior benefício total ou o menor dano total:</p>
      ${ethicsTable}
      <p>Outra é escolher a resposta mais coerente com a visão e as metas da empresa. Aqui as duas apontam para o recall.</p>`,
    cam: { target: [ST.ethics - 2.4, 2.0, 0], az: 0, el: 12, dist: 66 }, lit: 'weigh', look: {}, scene: 'ethics',
    fig: "Pesando um dilema",
  },
  {
    kicker: '1.7', title: "Formas de organização empresarial", sub: "controle, responsabilidade e financiamento",
    body: `
      <p class="lede">Os principais tipos de organização empresarial são a <b>empresa individual</b>, a <b>sociedade</b> (partnership), a <b>sociedade de responsabilidade limitada</b> (LLC) e a <b>corporação</b>.</p>
      ${formTable}
      <ul>
        <li>Organizados como empresa individual, sociedade ou LLC, os proprietários mantêm o controle das decisões e dos lucros. Mas essas empresas têm menos acesso a financiamento, o que pode limitar o quanto crescem.</li>
        <li>Os empresários individuais e os sócios têm <b>responsabilidade pessoal</b> por todas as dívidas e obrigações da empresa: um credor pode reclamar suas economias e bens pessoais. Organizar-se como LLC evita essa responsabilidade pessoal. Na figura, uma dívida (vermelho) atinge os proprietários, a menos que um escudo de responsabilidade limitada (azul) a detenha.</li>
        <li>Quando uma empresa se torna uma corporação, seus proprietários abrem mão do controle das decisões em favor dos <b>acionistas</b> e de um <b>conselho de administração</b> eleito. As corporações costumam ter o maior acesso a financiamento e mais espaço para crescer, e a própria empresa, não seus proprietários individuais, controla os lucros e responde pelas dívidas.</li>
      </ul>
      <p>O proprietário de uma empresa individual, sociedade ou LLC obtém renda do lucro da empresa e, por isso, assume seu risco.</p>`,
    cam: { target: [ST.forms + 0.6, 1.0, 1.0], az: 0, el: 30, dist: 90 }, lit: 'shield', look: {}, scene: 'forms',
    fig: "Quem responde",
  },
  {
    kicker: '1.7', title: "Funções e departamentos", sub: "de todos os papéis a um organograma",
    body: `
      <p class="lede">Um <b>empresário individual</b> tem a responsabilidade principal por todas as partes do negócio e pode desempenhar muitos papéis: ${M.HATS.join(', ')}. Os <b>sócios</b> dividem essa responsabilidade e também desempenham muitos papéis, em geral divididos conforme os pontos fortes e interesses de cada um.</p>
      <p>À medida que uma empresa cresce, precisa de mais funcionários com habilidades específicas, e muitas organizam as funções em <b>departamentos especializados</b> (ou equipes). Os <b>líderes executivos</b>, como um CEO, são responsáveis pela visão geral, pelas operações, pela estratégia e pelo desempenho; os <b>gerentes</b> lideram os departamentos e se reportam a eles; e, em uma corporação, os executivos se reportam ao conselho de administração e aos acionistas. Os departamentos desenvolvem especialização em suas áreas funcionais, o que ajuda a empresa a atender às necessidades dos clientes com eficiência e eficácia:</p>
      <ul>${M.DEPTS.map(d => `<li><b>${cap(d.k)}</b>: ${d.does}.</li>`).join('')}</ul>
      <p>Mais precisamente, vendas e marketing atraem e retêm clientes; pesquisa e desenvolvimento inova para atender melhor às necessidades deles; operações conduz o processo técnico de fazer os bens ou desenvolver os serviços e levá-los aos clientes; contabilidade monitora a saúde financeira; finanças recomenda estratégias para melhorar o desempenho; e recursos humanos garante que a força de trabalho tenha o conhecimento, as habilidades e as capacidades para fazer o produto, divulgá-lo, vendê-lo e gerir o dinheiro.</p>
      <p>Uma empresa pode <b>terceirizar</b> uma função para outra empresa quando isso provavelmente aumentará a eficiência ou reduzirá custos, por exemplo quando não tem funcionários com as habilidades certas ou seus próprios custos de mão de obra são altos. A ${K} terceiriza ${M.OUTSOURCE}.</p>`,
    cam: { target: [ST.org - 0.8, 3.0, 0], az: 0, el: 8, dist: 70 }, lit: 'depts', look: {}, scene: 'org',
    fig: "Uma organização cresce",
  },
  {
    kicker: '1.8', title: "Processos de produção", sub: "artesanal ou em massa",
    body: `
      <p class="lede">As empresas montam processos para produzir e distribuir seus bens e serviços. As empresas que fazem bens escolhem entre dois tipos amplos.</p>
      <ul>
        <li>Os <b>processos artesanais</b> exigem mão de obra qualificada e atenção aos detalhes.</li>
        <li>Os <b>processos de produção em massa</b> costumam usar tecnologia, linhas de montagem e máquinas para fazer uma quantidade maior de bens.</li>
      </ul>
      <p>A figura coloca os dois lado a lado para a ${K} (valores hipotéticos, em ${M.DAYS} dias úteis por mês):</p>
      ${makeTable}
      <p>Ao escolher um processo, uma empresa pesa as prioridades de seus clientes (qualidade, preço, personalização), suas próprias competências essenciais e o cenário competitivo. Clientes que querem um presente gravado e único podem pagar ${$(M.MAKE[0].cost)} ou mais pela garrafa artesanal; estudantes que comparam preços online querem a garrafa de ${$(M.VAL.price)} que a produção em massa torna possível, a ${$(M.MAKE[1].cost)} cada.</p>`,
    cam: { target: [ST.make + 0.5, 1.2, 0], az: 0, el: 22, dist: 70 }, lit: 'line', look: {}, scene: 'make',
    fig: "Produção artesanal e em massa",
  },
  {
    kicker: '1.8', title: "Cadeias de suprimentos", sub: "das matérias-primas ao cliente",
    body: `
      <p class="lede">Uma <b>cadeia de suprimentos</b> conecta todos os envolvidos na produção e distribuição de um produto, da obtenção das matérias-primas à entrega ao cliente final. Pode ser local, regional ou global.</p>
      <p>Para um <b>bem</b>, matérias-primas e componentes (como chips de computador, ou o aço e as tampas da Kestrel) são obtidos e transportados até as fábricas, onde trabalhadores e equipamentos os transformam em bens acabados. Estes podem ir para um armazém, depois para um centro de distribuição ou loja de varejo, depois para os clientes. O pedido da figura leva ${M.TRANSIT} dias (hipotético). Para um <b>serviço</b>, a empresa obtém os funcionários, recursos e sistemas de entrega necessários para prestá-lo pessoalmente ou de forma virtual.</p>
      <p>Ao escolher fornecedores, as empresas pesam custo, qualidade, eficiência, conveniência e risco. Desastres naturais, instabilidade política, escassez de recursos, erros de produção e a reputação de um fornecedor podem atrasar a entrega ou elevar os custos, ameaçando a vantagem competitiva e os lucros: na figura, ${M.DELAY.what}, acrescentando ${M.DELAY.days} dias.</p>
      ${supplierTable}
      <p>A estratégia de vantagem competitiva de uma empresa molda sua cadeia:</p>
      <ul>
        <li><b>Preços baixos</b>: produção em massa e uma cadeia construída para cortar custos, com recursos mais baratos e processos mais eficientes. Algumas empresas <b>escalam</b>, construindo cadeias novas, de maior capacidade ou mais eficientes, para que a receita suba mais que o custo. A nova linha da Kestrel leva a receita de ${$(SB.rev)} para ${$(SA.rev)} (alta de ${$(SA.rev - SB.rev)}), enquanto os custos sobem ${$(SA.cost - SB.cost)}.</li>
        <li><b>Alta qualidade</b>, por produção artesanal ou em massa: recursos e métodos de produção de alta qualidade, como a menor taxa de defeitos do Fornecedor B.</li>
        <li><b>Barreiras de entrada</b>: acordos exclusivos ou restritivos, como um fornecedor que não pode vender a peça aos rivais ou um varejista que não pode ter produtos rivais em estoque.</li>
      </ul>`,
    cam: { target: [ST.chain, 1.4, 1.0], az: 0, el: 24, dist: 84 }, lit: 'parcel', look: {}, scene: 'chain',
    fig: "A cadeia de suprimentos de um bem",
  },
];

// ---------- click a thing: what it is, with its live numbers ----------
const C = s => M.clk(s);
export const PLATES = {
  canvas: { text: "Os seis componentes do Business Canvas Project. As Unidades 1–4 do curso os preenchem, unidade por unidade.", facts: () => M.CANVAS.map((k, i) => [`${i + 1}`, k]) },
  cards: { text: "As entregas da Unidade 1, cada uma colocada em seu componente.", facts: s => { const d = M.DELIV[M.delivNow(s.reduced ? M.CANVAS_STILL : s.c).k]; return [['now', d.k], ['component', M.CANVAS[d.on]], ['topic', d.topic]]; } },
  groups: { text: "Clientes em potencial que a empresa não escolhe atender, cada um com seu próprio problema.", facts: () => M.GROUPS.slice(1).map(g => [g.k, g.need]) },
  target: { text: "Os clientes que a empresa escolhe: o problema deles é o que seu produto resolve.", facts: () => [['who', M.GROUPS[0].k], ['problem', M.GROUPS[0].need]] },
  bottle: { text: `O produto da ${M.CO}: uma garrafa térmica à prova de vazamentos (hipotético).`, facts: () => [['price', $(M.VAL.price)], ["custo de produção", $(M.VAL.cost)]] },
  buyer: { text: "O cliente compra; o consumidor usa. Aqui são pessoas diferentes.", facts: () => [['customer', M.BUYER.customer], ['consumer', M.BUYER.consumer]] },
  cost: { text: "Quanto custa para a empresa produzir uma garrafa.", facts: () => [['cost', $(M.VAL.cost)]] },
  capture: { text: "Valor captado: o preço acima do custo de produção.", facts: () => [['price', $(M.VAL.price)], ['cost', $(M.VAL.cost)], ['captured', $(M.CAPTURE)]] },
  keep: { text: "O valor que o cliente recebe acima do que paga.", facts: () => [['worth', $(M.VAL.worth)], ['price', $(M.VAL.price)], ['kept', $(M.KEEP)]] },
  scale: { text: "Dólares por garrafa, marcados no custo, no preço e no valor.", facts: () => [['cost', $(M.VAL.cost)], ['price', $(M.VAL.price)], ['worth', $(M.VAL.worth)]] },
  ladder: { text: "Preços de uma caixinha de morangos, um dólar por degrau (hipotético).", facts: () => [] },
  sellers: { text: "Os vendedores buscam preços mais altos, para ter lucro.", facts: s => M.ASKS.map((a, i) => [`seller ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  buyers: { text: "Os compradores buscam preços mais baixos, para economizar.", facts: s => M.OFFERS.map((a, i) => [`buyer ${i + 1}`, $(+M.quote(a, C(s)).toFixed(2))]) },
  price: { text: "O preço de mercado predominante, onde as pressões de compradores e vendedores se encontram.", facts: () => [['price', $(M.PRICE)]] },
  markets: { text: "Quatro mercados, do mais ao menos competitivo.", facts: () => M.MARKETS.map(m => [m.k, m.eg]) },
  walls: { text: "Barreiras de entrada: obstáculos que dificultam a competição de novas empresas.", facts: () => M.BARRIERS.map((b, i) => [`${i + 1}`, b]) },
  entrant: { text: "Uma nova empresa tentando entrar.", facts: s => { const m = M.MARKETS[M.mktNow(C(s)).k]; return [['market', m.k], ["a entrante", m.entry], ["como as empresas vencem", m.how]]; } },
  firm: { text: `${M.CO}, dentro de seu ambiente de negócios (hipotético).`, facts: () => [] },
  factors: { text: "Os seis fatores PESTEL, cada um uma força de fora da empresa.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['example', p.ex], ['effect', p.s > 0 ? "uma oportunidade" : "uma ameaça"]]; } },
  push: { text: "O impulso do fator: azul uma oportunidade, vermelho uma ameaça.", facts: s => { const p = M.PESTEL[M.pestelNow(C(s)).k]; return [['factor', p.f], ['effect', p.s > 0 ? 'opportunity' : 'threat']]; } },
  scorecard: { text: "As notas PESTEL de um restaurante do campo à mesa para duas cidades, de −2 a +2 (hipotético).", facts: s => { const r = M.SCORES[M.scoreNow(C(s)).k]; return [['factor', r.f], [M.TOWNS[0], `${sgn(r.a)}: ${r.why[0]}`], [M.TOWNS[1], `${sgn(r.b)}: ${r.why[1]}`]]; } },
  totals: { text: "A soma das seis notas de cada cidade.", facts: () => M.TOWNS.map((t, i) => [t, sgn(M.TOTAL[i])]) },
  costs: { text: "O que o lançamento exige antes da primeira venda: recursos financeiros, físicos e humanos.", facts: () => [...M.LAUNCH.map(r => [r.k, `${r.what}, ${$(r.v)}`]), ['total', $(M.FIXED)]] },
  margin: { text: `Cada garrafa vendida deixa ${$(M.MARGIN)} para os custos de lançamento.`, facts: s => { const c = M.CASES[M.caseNow(C(s)).k]; return [['case', c.k], ['bottles', `${c.units}`], ["traz", $(c.units * M.MARGIN)]]; } },
  gap: { text: "A diferença: lucro se as vendas cobrem os custos, prejuízo se não cobrem.", facts: () => M.CASES.map(c => [c.k, $(M.result(c.units))]) },
  loop: { text: "O processo de design thinking: validar o problema, desenvolver uma solução, validá-la com um MVP e recomeçar se as evidências indicarem.", facts: () => M.STAGES.map((k, i) => [`${i + 1}`, k]) },
  token: { text: "A ideia, passando pelo processo.", facts: s => [['stage', M.STAGES[Math.min(Math.floor(M.stageAt(C(s))), M.STAGES.length - 1)]]] },
  evidence: { text: "O resultado de cada teste em relação à parcela que sua hipótese previa (hipotético).", facts: () => [['problem', `${M.INTERVIEW.yes} de ${M.INTERVIEW.n} (${pc(M.share(M.INTERVIEW))}); meta ${pc(M.INTERVIEW.bar)}`], ['MVP', `${M.MVP.yes} de ${M.MVP.n} (${pc(M.share(M.MVP))}); meta ${pc(M.MVP.bar)}`]] },
  values: { text: "Valores essenciais: as crenças e princípios que orientam as ações.", facts: () => M.VALUES.map((v, i) => [`${i + 1}`, v]) },
  competencies: { text: "Competências essenciais: capacidades que permitem a uma empresa superar os rivais. Azul: as da própria Kestrel.", facts: () => M.OWN.map(i => ["Kestrel", M.COMPETENCIES[i]]) },
  opps: { text: "Oportunidades que a empresa pondera.", facts: s => { const o = M.OPPS[M.oppNow(C(s)).k]; return [['opportunity', o.k], ["se apoia em", o.uses >= 0 ? M.COMPETENCIES[o.uses] : "nenhuma de suas competências"]]; } },
  pointer: { text: "A escolha: seguir uma oportunidade que usa o que a empresa faz de melhor.", facts: () => [] },
  revenue: { text: "Receita ao longo do ano (hipotético).", facts: () => M.ORGS.map(o => [o.k, $(o.rev)]) },
  spend: { text: "Custos ao longo do ano (hipotético).", facts: () => M.ORGS.map(o => [o.k, $(o.cost)]) },
  profit: { text: "Receita acima dos custos: lucro para os proprietários ou superávit de uma organização sem fins lucrativos, reinvestido por lei.", facts: () => M.ORGS.map((o, i) => [o.k, `${$(M.PROFIT[i])}, para ${o.to}`]) },
  firm2: { text: `${M.CO}, diante de um lote com defeito (hipotético).`, facts: () => [['lids', M.LIDS.n.toLocaleString('en-US')], ['faulty', `about ${M.BAD}`], ["custo do recall", $(M.RECALL)]] },
  internal: { text: "Partes interessadas internas: diretamente envolvidas nas operações, decisões e resultados da empresa.", facts: () => M.STAKE.filter(k => k.in).map(k => ['', k.k]) },
  external: { text: "Partes interessadas externas: de fora da empresa, com interesse direto em suas decisões.", facts: () => M.STAKE.filter(k => !k.in).map(k => ['', k.k]) },
  weigh: { text: "O benefício ou dano de cada resposta para cada grupo de partes interessadas: um julgamento, de −3 a +3.", facts: s => { const o = M.OPTIONS[M.optNow(C(s)).k]; return M.STAKE.map((k, i) => [k.k, sgn(o.v[i])]); } },
  net: { text: "O total entre as partes interessadas: nessa abordagem vence o maior benefício total ou o menor dano total.", facts: () => M.OPTIONS.map((o, i) => [o.k, sgn(M.NET[i])]) },
  forms: { text: "Os quatro principais tipos de organização empresarial.", facts: () => M.FORMS.map(f => [f.k, `control: ${f.control}`]) },
  owners: { text: "Os proprietários: um empresário individual, sócios, membros da LLC ou muitos acionistas.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ['decides', f.control]]; } },
  shield: { text: "Responsabilidade limitada: a empresa, e não seus proprietários, responde pelas dívidas (LLCs e corporações).", facts: () => M.FORMS.map(f => [f.k, f.shield ? "responsabilidade limitada" : "com responsabilidade pessoal"]) },
  funding: { text: "Acesso a financiamento: as corporações têm mais (alturas ilustrativas).", facts: () => [] },
  debt: { text: "Uma dívida da empresa e até onde chega a reivindicação de um credor.", facts: s => { const f = M.FORMS[M.formNow(C(s)).k]; return [['form', f.k], ["atinge os proprietários", f.shield ? 'no' : 'yes']]; } },
  founder: { text: "Um empresário individual faz tudo.", facts: () => M.HATS.map((h, i) => [`${i + 1}`, h]) },
  exec: { text: "Liderança executiva: o CEO, respondendo ao conselho de administração e aos acionistas.", facts: () => [] },
  depts: { text: "Departamentos especializados, cada um liderado por um gerente que se reporta aos executivos.", facts: s => { const d = M.DEPTS[M.deptNow(C(s)).k]; return [['department', d.k], ['does', d.does]]; } },
  outsource: { text: "Uma função entregue a outra empresa, por eficiência ou menor custo.", facts: () => [['outsourced', M.OUTSOURCE]] },
  artisan: { text: "Um processo artesanal: mão de obra qualificada e atenção aos detalhes (valores hipotéticos).", facts: () => [["um dia", `${M.MAKE[0].per}`], ["custo por garrafa", $(M.MAKE[0].cost)]] },
  line: { text: "Produção em massa: tecnologia, uma linha de montagem e máquinas (valores hipotéticos).", facts: () => [["um dia", M.MAKE[1].per.toLocaleString('en-US')], ["custo por garrafa", $(M.MAKE[1].cost)]] },
  stations: { text: "A cadeia de suprimentos de um bem, das matérias-primas ao cliente (dias hipotéticos).", facts: () => M.LEG_DAYS.map((d, i) => [`${M.CHAIN[i]} → ${M.CHAIN[i + 1]}`, `${d} days`]) },
  parcel: { text: "Um pedido percorrendo a cadeia.", facts: s => { const p = M.parcelAt(C(s)); return [['at', M.CHAIN[Math.min(Math.round(p.s), M.CHAIN.length - 1)]], ['trip', p.k ? `com interrupção: ${M.TRANSIT + M.DELAY.days} dias` : `${M.TRANSIT} days`]]; } },
  disrupt: { text: "Um risco da cadeia de suprimentos: atraso e custo.", facts: () => [['event', M.DELAY.what], ['delay', `${M.DELAY.days} days`]] },
};
