/* Tema para casa 8 · Agricultura familiar. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Quem vive da terra ainda vai embora quando falta apoio.',m:'A família de Fabiano deixa a terra por não conseguir sobreviver nela.',p:'Introdução',c:'br'},
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'Quem cultiva a terra nem sempre pode chamá-la de sua.',m:'No romance, famílias trabalham a mesma terra por gerações sem poder possuí-la.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Direitos sociais',r:'Se comer é direito, quem planta precisa de apoio.',m:'A Constituição inclui a alimentação entre os direitos sociais.',p:'Lado 1',c:'gr'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Quando a colheita encolhe, falta comida na panela mais pobre.',m:'A escritora narra a fome por quem a vive e mostra que comer não é garantido.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'O dinheiro passa pela estrada e não para no pequeno sítio.',m:'O geógrafo mostra uma globalização que concentra riqueza e deixa territórios para trás.',p:'Lado 2, caminho B',c:'cr'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'O sertanejo que planta ainda espera a proteção do Estado.',m:'A obra mostra o sertanejo abandonado pelo Estado que deveria protegê-lo.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Crédito caro',d:'Sem financiamento, a família não compra semente nem equipamento.',a:3,p:'Crédito justo',e:[['Agente','o Ministério do Desenvolvimento Agrário'],['Ação','ampliar o crédito barato ao pequeno produtor'],['Meio','linhas de financiamento com juros reduzidos'],['Finalidade','que o agricultor possa investir'],['Detalhamento','com assistência técnica junto ao crédito']]},
 B:{t:'Êxodo rural',d:'Sem estrada, internet e apoio, os filhos deixam o sítio.',a:4,p:'Ficar no campo',e:[['Agente','os governos estaduais'],['Ação','levar estrutura ao meio rural'],['Meio','estradas, internet e assistência técnica'],['Finalidade','que as famílias não precisem deixar o campo'],['Detalhamento','com prioridade às regiões de maior êxodo']]},
 C:{t:'Fome de quem planta',d:'A mesa também fica vazia na casa de quem produz.',a:5,p:'Comer o que planta',e:[['Agente','as prefeituras'],['Ação','ampliar as compras da agricultura familiar'],['Meio','merenda escolar e feiras locais'],['Finalidade','que quem produz também tenha renda e comida'],['Detalhamento','com meta mínima de compra local']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a agricultura familiar sustente a mesa dos brasileiros, a produção de alimentos perde trabalhadores por falta de apoio no campo.'],
 ['v','De fato, sem estrada boa nem assistência técnica, um casal vê a colheita estragar no galpão. Os filhos partem primeiro, os pais vendem o sítio ao vizinho maior, e a família passa a comprar no mercado a mandioca antes plantada no quintal.'],
 ['a','A partida da família repete o caminho de Severino, retirante de “Morte e Vida Severina”, de João Cabral de Melo Neto, expulso do sertão pela seca e pela concentração da terra.'],
 ['g','Assim, cada sítio abandonado afasta o alimento de duas mesas, a de quem plantava e a de quem comprava na feira.']];
window.TEMA={
 titulo:'Agricultura familiar',selos:['Tema para casa 8','Vestibular'],arte:'Horta com uma casa, em que nasce uma fileira a cada etapa',
 frase:'<b>Agricultura familiar</b>: entre a <b>produção</b> e o <b>acesso aos alimentos</b>',
 fim:'A colheita está pronta',ganhos:{leu:'A primeira fileira brotou',visto:'Mais uma fileira cresceu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Muita comida em pouca terra','Merenda que gera renda no campo'],
 numeros:[['31,3%','dos lares da área rural tinham algum grau de insegurança alimentar em 2024. Na área urbana, 23,2%.','IBGE, PNAD Contínua, outubro de 2025',1],
  ['15,4%','dos estabelecimentos da agricultura familiar tinham acesso ao crédito rural em 2017.','WRI Brasil, com dados do Censo Agropecuário 2017, no AgFeed, 15/10/2026',0],
  ['45%','dos recursos federais da merenda, no mínimo, vão para a agricultura familiar desde 2026. Antes, eram 30%.','Agência Gov, 28/10/2026',1],
  ['2%','ao ano são os juros do Pronaf para produzir alimentos na safra 2026/2027.','Ministério do Desenvolvimento Agrário, 09/07/2026',0]],
 lenteFrase:'<mark class="m2">Agricultura familiar</mark>: <mark class="m1">entre</mark> a <b>produção</b> e o <b>acesso aos alimentos</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “entre” pede a ligação das duas pontas, quem planta e quem come.'],['Social','Quem é mais afetado?','Pequenos produtores e famílias com pouca comida em casa.'],['Emocional','Que valores estão em jogo?','Dignidade, trabalho e direito de comer bem.']],
 lados:['A agricultura familiar sustenta a mesa','Quem planta ainda não tem apoio'],
 lado1:'Constituição Federal: comer é um direito',mapaImg:'graciliano',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
