/* Tema para casa 85 · automedicação. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'emplasto',a:'Machado de Assis',b:'Memórias Póstumas de Brás Cubas',r:'A promessa de cura fácil seduz o brasileiro há muito tempo.',m:'Brás Cubas sonha com um emplasto contra a melancolia e, quando adoece, cuida-se mal e sem método.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'Um comprimido para cada incômodo também esconde a causa da dor.',m:'No romance, as pessoas tomam o soma, uma droga oficial, para fugir de qualquer desconforto.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Propaganda de medicamentos',r:'Remédio não é produto comum: até a propaganda tem limite.',m:'A Constituição submete a propaganda de medicamentos a restrições e prevê a advertência sobre os riscos.',p:'Lado 1',c:'gr'},
 {o:'sergio',a:'Sérgio Buarque de Holanda',b:'Raízes do Brasil',r:'O conselho da tia pesa mais do que a orientação do farmacêutico.',m:'O historiador descreve o homem cordial, guiado pelos laços de afeto, e não pela regra impessoal.',p:'Lado 2, caminho A',c:'br'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Onde o posto fica longe, o balcão da farmácia vira consultório.',m:'O geógrafo mostra que o acesso aos direitos depende do lugar onde a pessoa vive.',p:'Lado 2, caminho B',c:'cr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'Quem não pode parar cala a dor e volta logo ao trabalho.',m:'A psicanalista analisa o sofrimento de uma sociedade acelerada, sem paciência para a espera.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Conselho de família',d:'O remédio da tia passa de bolsa em bolsa, sem bula.',a:3,p:'Farmacêutico por perto',e:[['Agente','o Ministério da Saúde, em parceria com as farmácias'],['Ação','oferecer orientação gratuita sobre o uso de medicamentos'],['Meio','plantões de farmacêuticos em postos, escolas e associações de bairro'],['Finalidade','que o conselho da família venha acompanhado de orientação segura'],['Detalhamento','com linguagem simples e coleta das sobras guardadas em casa']]},
 B:{t:'Consulta difícil',d:'Sem vaga no posto, a farmácia da esquina vira consultório.',a:4,p:'Consulta sem demora',e:[['Agente','as prefeituras, com apoio do Ministério da Saúde'],['Ação','ampliar o atendimento nas unidades básicas de saúde'],['Meio','a abertura à noite e a consulta a distância'],['Finalidade','que a população procure o posto antes da farmácia'],['Detalhamento','com prioridade para os bairros mais afastados']]},
 C:{t:'Alívio com pressa',d:'A trabalhadora cala a dor para não perder o dia de serviço.',a:5,p:'Propaganda com freio',e:[['Agente','a Agência Nacional de Vigilância Sanitária'],['Ação','fiscalizar a propaganda de remédios nas redes sociais'],['Meio','o monitoramento de anúncios e um canal de denúncia'],['Finalidade','que o remédio deixe de ser vendido como solução instantânea'],['Detalhamento','com campanhas que ensinem a reconhecer os sinais de alerta do corpo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a farmácia peça receita para muitos produtos, a automedicação continua presente na cultura do brasileiro.'],
 ['v','De fato, um pedreiro com dor nas costas toma o comprimido indicado por um influenciador e repete a dose por três meses. A dor passa, o trabalho continua, e o rim começa a falhar.'],
 ['a','O comprimido milagroso é parente do emplasto de “Memórias Póstumas de Brás Cubas”, de Machado de Assis, remédio criado para curar qualquer melancolia, mas movido pelo desejo de lucro e de fama do inventor.'],
 ['g','Assim, a promessa de alívio rápido enriquece quem anuncia e apresenta a conta ao corpo de quem acreditou.']];
window.TEMA={
 titulo:'Automedicação',selos:['Tema para casa 85','ENEM'],arte:'Gaveta cheia de remédios, que se esvazia a cada etapa e revela um estetoscópio',
 frase:'As <b>implicações</b> da <b>automedicação</b> na <b>cultura do brasileiro</b>',
 fim:'A gaveta deu lugar ao cuidado',ganhos:{leu:'A primeira caixa saiu da gaveta',visto:'Mais um remédio saiu da gaveta'},
 videos:['metade','citou','isso','ademais'],
 textos:['O hábito que intoxica','O remédio que perde a força'],
 numeros:[['86%','dos brasileiros com 16 anos ou mais declararam consumir medicamentos por conta própria.','ICTQ/Datafolha, pesquisa de março de 2024',1],
  ['15%','das pessoas que consultam a inteligência artificial sobre saúde já se automedicaram com base nas respostas.','Nexus e A.C.Camargo, no Brasil 61, 09/12/2026',0],
  ['32,2%','dos 1.935 adultos que responderam a uma pesquisa on-line já se automedicaram por influência das redes sociais.','UFPA, no Conselho Federal de Farmácia, 26/11/2026',1]],
 lenteFrase:'As <mark class="m1">implicações</mark> da <b>automedicação</b> na <b>cultura</b> do <mark class="m2">brasileiro</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Implicações” pede as consequências do hábito, e não só a lista de causas.'],['Social','Quem é mais afetado?','Famílias que seguem conselhos de parentes e moradores longe do posto de saúde.'],['Emocional','Que valores estão em jogo?','Cuidado, confiança, prudência e direito à saúde.']],
 lados:['O Brasil já trata remédio como assunto sério na lei','O hábito, a fila e a pressa mantêm a automedicação'],
 lado1:'Constituição: propaganda com limite',mapaImg:'emplasto',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
