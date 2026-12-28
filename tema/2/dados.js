/* Tema para casa 2 · Esterilização voluntária. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'atwood',a:'Margaret Atwood',b:'O Conto da Aia',r:'Decidir sobre o próprio corpo é uma conquista, e não um favor.',m:'No romance, um regime totalitário tira das mulheres o direito de decidir sobre o próprio corpo.',p:'Introdução',c:'br'},
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Quem desiste de ter filhos só por falta de dinheiro não escolhe de verdade.',m:'A família de Fabiano não planeja o futuro, porque precisa sobreviver ao presente.',p:'Introdução',c:'la'},
 {o:'chimamanda2',a:'Chimamanda Ngozi Adichie',b:'Sejamos Todos Feministas',r:'Igualdade também é a mulher decidir se quer ter filhos.',m:'A escritora defende a igualdade de gênero como um projeto de toda a sociedade.',p:'Lado 1',c:'gr'},
 {o:'atwood',a:'Margaret Atwood',b:'O Conto da Aia',r:'A escolha livre protegida pela lei também precisa de tempo.',m:'O romance mostra um regime que reduz a mulher à função reprodutiva, o oposto da escolha livre.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'O planejamento familiar é direito, mas a informação não chega ao jovem.',m:'O jornalista mostra direitos que existem no papel e não chegam à vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'juventude',a:'Estatuto da Juventude',b:'Direito à saúde',r:'O jovem bem orientado decide melhor sobre ter ou não ter filhos.',m:'O estatuto garante ao jovem o direito à saúde e reforça a decisão bem orientada.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Decisão cedo demais',d:'O arrependimento é maior em quem opera antes dos 25 anos.',a:3,p:'Decisão com tempo',e:[['Agente','o Ministério da Saúde'],['Ação','garantir acompanhamento antes da esterilização'],['Meio','consultas de aconselhamento no SUS'],['Finalidade','que a decisão seja amadurecida'],['Detalhamento','com informação sobre arrependimento e irreversibilidade']]},
 B:{t:'Falta de informação',d:'Muitos jovens não conhecem os métodos reversíveis oferecidos pelo SUS.',a:4,p:'Informação completa',e:[['Agente','as unidades básicas de saúde'],['Ação','divulgar os métodos contraceptivos reversíveis'],['Meio','campanhas e atendimento de planejamento familiar'],['Finalidade','que a escolha seja consciente'],['Detalhamento','com foco no público de 18 a 25 anos']]},
 C:{t:'Impacto demográfico',d:'Com menos nascimentos, a população envelhece mais depressa.',a:5,p:'Olhar para o futuro',e:[['Agente','o governo federal'],['Ação','ampliar políticas de apoio à parentalidade'],['Meio','creches, licenças e auxílio às famílias'],['Finalidade','que ter filhos não seja visto como impossível'],['Detalhamento','com metas de vagas em creche nos municípios']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei tenha ampliado a autonomia dos jovens, a esterilização voluntária ainda é decidida, muitas vezes, sem informação suficiente.'],
 ['v','De fato, uma moça de vinte e dois anos, com medo do custo de um filho, pede a cirurgia como única saída. No posto, ninguém explica a existência do DIU gratuito, e ela só ouve falar dele na sala de espera.'],
 ['a','O método gratuito e desconhecido retrata a cidadania de papel descrita por Gilberto Dimenstein, em “O Cidadão de Papel”, pois o direito ao planejamento familiar está na lei, mas não chega à conversa com a paciente.'],
 ['g','Assim, uma escolha definitiva nasce da falta de opções, e a liberdade prometida ao jovem fica pela metade.']];
window.TEMA={
 titulo:'Esterilização voluntária',selos:['Tema para casa 2','Vestibular'],arte:'Caminho escuro que se divide em dois, com um poste aceso a mais a cada etapa',
 frase:'Os <b>impactos</b> da <b>esterilização voluntária</b> em <b>jovens</b> no Brasil',
 fim:'O caminho está iluminado',ganhos:{leu:'O primeiro poste acendeu',visto:'Mais um poste acendeu'},
 videos:['metade','citou','isso','ademais'],
 textos:['A lei ampliou a escolha','Uma decisão quase sem volta'],
 numeros:[['2.090','mulheres de 21 a 24 anos fizeram laqueadura pelo SUS no Paraná em 2024. Em 2022, foram 199.','Secretaria da Saúde do Paraná, 16/12/2025',1],
  ['118','laqueaduras para cada 100 mil mulheres acima de 15 anos foram feitas no Brasil em 2025. A taxa de vasectomia não passou de 45 para cada 100 mil homens.','Observatório do Planejamento Familiar, no SBT News, 05/09/2026',0],
  ['39,6%','dos nascimentos de 2025 no Brasil foram de mães de 30 anos ou mais. Em 2005, eram 24,4%.','IBGE, na Medicina S/A, 11/12/2026',1]],
 lenteFrase:'Os <mark class="m1">impactos</mark> da <b>esterilização voluntária</b> em <mark class="m2">jovens</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “impactos” pede os efeitos bons e ruins de uma decisão definitiva tomada cedo.'],['Social','Quem é mais afetado?','Jovens de 21 a 25 anos, sobretudo mulheres, e o sistema previdenciário.'],['Emocional','Que valores estão em jogo?','Liberdade, maturidade e responsabilidade com o próprio futuro.']],
 lados:['A lei amplia a autonomia sobre o próprio corpo','Uma decisão irreversível tem riscos'],
 lado1:'Chimamanda: igualdade é poder decidir',mapaImg:'atwood',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
