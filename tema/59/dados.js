/* Tema 59 · A celulose em MS (UEMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'inocencia',a:'Visconde de Taunay',b:'Inocência',r:'A cidade com o nome do romance recebe uma fábrica gigante.',m:'O romance retrata o sertão de Sant’Ana do Paranaíba como lugar isolado e distante de tudo.',p:'Introdução',c:'br'},
 {o:'erva',a:'Companhia Matte Laranjeira',b:'O ciclo da erva-mate',r:'Um produto já organizou o território. Hoje, é a celulose.',m:'No sul do antigo Mato Grosso, uma única empresa controlou terras, portos, estradas e trabalhadores para exportar erva-mate.',p:'Introdução',c:'la',semDe:true},
 {o:'arvorelei',a:'Código Florestal',b:'Reserva legal',r:'O eucalipto também tem limites na lei.',m:'Exige reserva legal e áreas de preservação também nas propriedades de eucalipto.',p:'Lado 1',c:'gr'},
 {o:'faoro',a:'Raymundo Faoro',b:'Os Donos do Poder',r:'As estradas do leste servem primeiro à fábrica.',m:'O jurista mostra o patrimonialismo, a estrutura pública colocada a serviço de interesses privados.',p:'Lado 2, caminho A',c:'br'},
 {o:'lerner',a:'Jaime Lerner',b:'Acupuntura Urbana',r:'Falta cuidado rápido com a moradia e a saúde durante as obras.',m:'O urbanista defende intervenções rápidas e precisas nos pontos doentes da cidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'lutz',a:'José Lutzenberger',b:'Fim do Futuro?',r:'Os blocos de eucalipto tratam a terra só como fonte de lucro.',m:'O ecologista critica a agricultura que trata a natureza só como fonte de lucro.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'A estrada é da carga',d:'Carretas de madeira dominam as rodovias, com mais desgaste e risco.',a:3,p:'A estrada também é do morador',e:[['Pede','que as rodovias do leste voltem a servir a quem vive na região'],['Vantagem','segurança e mobilidade para a população']]},
 B:{t:'A cidade cresce sem planejamento',d:'Os aluguéis disparam, e os postos de saúde lotam.',a:4,p:'Cuidar dos pontos de dor',e:[['Pede','cuidado rápido para moradia e saúde nas cidades das obras'],['Vantagem','o progresso chega também para quem já morava ali']]},
 C:{t:'O deserto verde',d:'Plantações sem corredores para a fauna pressionam a água do leste.',a:5,p:'Floresta plantada com vida',e:[['Pede','equilíbrio entre o plantio e a proteção da fauna e da água'],['Vantagem','o leste produz sem perder a biodiversidade']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a celulose gere empregos, a infraestrutura do leste sul-mato-grossense atende primeiro à fábrica e só depois à população.'],
 ['v','De fato, em uma cidade pequena, a estrada recebe asfalto para as carretas, mas o posto de saúde continua com o mesmo médico. Com a chegada dos operários, o aluguel sobe, e a família antiga muda para longe.'],
 ['a','A dor da cidade, concentrada no posto e na moradia, pede o cuidado defendido por Jaime Lerner, em “Acupuntura Urbana”, com intervenções precisas nos pontos mais frágeis.'],
 ['g','Assim, sem esse cuidado, a riqueza passa pela estrada, e o morador do leste assiste ao progresso da janela.']];
window.TEMA={
 titulo:'Celulose em MS',selos:['Tema da sala 24','UEMS'],fecho:true,arte:'Cidade ao lado de uma fábrica e de eucaliptos, que ganha escola, posto e casas a cada etapa',
 frase:'A <b>reorganização da infraestrutura</b> sul-mato-grossense em função da <b>indústria de celulose</b> e seus <b>impactos para a população</b>',
 fim:'A cidade cresceu junto',ganhos:{leu:'Uma casa entrou na cidade',visto:'A cidade ganhou mais um serviço'},
 videos:['metade','citou','isso','ademais'],
 textos:['Do eucalipto para a China','Planejar antes de construir','Mais operários que moradores','A cidade sob pressão','Receita em alta, eucalipto também'],
 numeros:[['R$ 3 mil','por mês passou a ser o aluguel mínimo em Inocência no início de 2026. Antes, girava em torno de R$ 700.','Midiamax, 25/12/2026',1],
  ['870 km','de cinco rodovias estaduais e federais formam a Rota da Celulose.','Midiamax, 25/12/2026',0],
  ['93,7%','da expansão das florestas plantadas do Brasil em 2025 aconteceu em MS.','IBGE, em A Crítica, 24/09/2026',1],
  ['24.430','pessoas trabalhavam no setor da celulose em MS em 2025. Em 2010, eram 7.004.','Fiems e Sinpacems, em A Crítica, 24/12/2026',0]],
 lenteFrase:'A <mark class="m1">reorganização</mark> da <b>infraestrutura</b> sul-mato-grossense em função da <b>indústria de celulose</b> e seus impactos para a <mark class="m2">população</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Reorganização” pede a mudança de estradas, água e energia e a quem ela serve primeiro.'],['Social','Quem é mais afetado?','Moradores das cidades do leste, agricultores familiares e quem divide a estrada com as carretas.'],['Emocional','Que valores estão em jogo?','Justiça na divisão dos benefícios, planejamento e cuidado com a água de todos.']],
 lados:['A celulose levou desenvolvimento e qualificação ao leste','A infraestrutura serve primeiro à fábrica'],
 lado1:'Código Florestal: limites ao eucalipto',mapaImg:'inocencia',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
