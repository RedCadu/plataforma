/* Tema para casa 5 · Vapes. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'O vape de sabor doce vicia sem parecer perigoso.',m:'No romance, as pessoas são controladas pelo prazer distribuído em doses.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'A lei existe, mas o vape chega antes do adulto que deveria proteger.',m:'No romance, meninos abandonados crescem sem a proteção do Estado.',p:'Introdução',c:'la'},
 {o:'eca',a:'Estatuto da Criança e do Adolescente',b:'Proteção integral',r:'Afastar o adolescente do vício é dever do Estado.',m:'O estatuto garante à criança e ao adolescente proteção integral e prioridade absoluta.',p:'Lado 1',c:'gr'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'O adolescente tem proteção na lei e vape na mochila.',m:'O jornalista mostra direitos que existem só no papel e não chegam à vida.',p:'Lado 2, caminho A',c:'br'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade enganosa',r:'Vender como inofensivo um produto que vicia é enganar o jovem.',m:'O código proíbe a publicidade enganosa.',p:'Lado 2, caminho B',c:'cr'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Na roda de amigos, o prazer da hora esconde o risco.',m:'O romance mostra uma sociedade anestesiada pelo prazer imediato, que deixa de perceber o risco.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sabor que engana',d:'O aroma doce esconde a nicotina e passa a ideia de algo inofensivo.',a:3,p:'Informação clara',e:[['Agente','o Ministério da Saúde'],['Ação','mostrar o que existe dentro do vape'],['Meio','campanhas nas redes e nas escolas com linguagem jovem'],['Finalidade','que caia a imagem de produto inofensivo'],['Detalhamento','com depoimentos de especialistas e de jovens']]},
 B:{t:'Comércio clandestino',d:'O produto proibido é vendido sem controle de qualidade.',a:4,p:'Fiscalização',e:[['Agente','a Anvisa, com a Polícia Federal'],['Ação','combater o comércio ilegal de cigarros eletrônicos'],['Meio','operações nas fronteiras e nas lojas on-line'],['Finalidade','que o produto deixe de circular livremente'],['Detalhamento','com punição a quem vende para menores']]},
 C:{t:'Pressão do grupo',d:'O jovem experimenta para não ficar de fora da roda.',a:5,p:'Pertencer sem vício',e:[['Agente','as escolas'],['Ação','oferecer projetos de esporte e cultura'],['Meio','atividades no contraturno'],['Finalidade','que o grupo deixe de ser porta de entrada para o vício'],['Detalhamento','com participação dos próprios estudantes no planejamento']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a venda do cigarro eletrônico seja proibida, as drogas saborizadas continuam ao alcance dos jovens, disfarçadas de produto inofensivo.'],
 ['v','De fato, na saída da escola, um menino de treze anos experimenta um aparelho com gosto de uva e cheiro de bala. Sem a tosse e o amargo do cigarro do avô, conclui não haver perigo.'],
 ['a','A conclusão do menino é a esperada pela indústria, segundo o médico Drauzio Varella, para quem o cigarro eletrônico é apenas um dispositivo para administrar nicotina, vendido com a ilusão de não fazer mal.'],
 ['g','Assim, proteger o jovem exige, além da proibição, uma conversa capaz de revelar a droga escondida atrás do sabor.']];
window.TEMA={
 titulo:'Vapes',selos:['Tema para casa 5','Vestibular'],arte:'Pulmões cobertos de fumaça, que ficam limpos a cada etapa',
 frase:'É <b>possível proteger</b> os <b>jovens</b> das <b>drogas saborizadas</b> (vapes)?',
 fim:'O ar está limpo',ganhos:{leu:'A fumaça começou a sair',visto:'A fumaça diminuiu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Proibido, doce e à venda','O vape cresce entre os jovens'],
 numeros:[['29,6%','dos estudantes de 13 a 17 anos do país já tinham experimentado cigarro eletrônico em 2024. Em 2019, eram 16,8%.','IBGE, 25/03/2026',1],
  ['31,7%','das meninas de 13 a 17 anos que estudam já tinham experimentado em 2024. Entre os meninos, eram 27,4%.','IBGE, 25/03/2026',0],
  ['Mais de 283 mil','cigarros eletrônicos estavam em um contêiner apreendido no Porto de Santos em setembro de 2026, declarados como telas de LED.','Receita Federal, no Midiamax, 30/09/2026',1],
  ['R$ 163,8 milhões','em cigarros eletrônicos foram apreendidos pela Receita Federal em 2025.','Receita Federal, na Agência Gov, 23/06/2026',0]],
 lenteFrase:'<mark class="m1">É possível</mark> <b>proteger</b> os <mark class="m2">jovens</mark> das <b>drogas saborizadas</b> (vapes)?',
 lentes:[['Cognitivo','O que a frase pede?','“É possível” pede uma resposta: sim, mas com quais condições?'],['Social','Quem é mais afetado?','Adolescentes, famílias e o sistema de saúde.'],['Emocional','Que valores estão em jogo?','Pertencimento, curiosidade e cuidado com a saúde.']],
 lados:['É possível proteger com lei e informação','O sabor, a venda ilegal e o grupo furam a proteção'],
 lado1:'ECA: proteção integral ao adolescente',mapaImg:'huxley',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
