/* Tema para casa 6 · Tipografia étnica. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'cortico',a:'Aluísio Azevedo',b:'O Cortiço',r:'No romance, a origem já define o personagem, como a letra faz hoje.',m:'Os moradores do cortiço são descritos por estereótipos de origem, como se cada povo fosse de um jeito só.',p:'Introdução',c:'br'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Quem só vê uma imagem da África não conhece a África.',m:'A escritora conta que, nos Estados Unidos, muitos só conheciam uma imagem do continente, a da miséria e da guerra.',p:'Introdução',c:'la'},
 {o:'cultura',a:'Constituição Federal',b:'Artigo 215',r:'A letra de cada povo também merece proteção.',m:'A Constituição protege as manifestações das culturas populares, indígenas e afro-brasileiras.',p:'Lado 1',c:'gr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Uma fonte só não representa um povo inteiro.',m:'A escritora mostra que repetir uma única narrativa sobre um povo cria o estereótipo.',p:'Lado 2, caminho A',c:'br'},
 {o:'lelia',a:'Lélia Gonzalez',b:'Racismo e Sexismo na Cultura Brasileira',r:'A letra que imita o outro pode esconder deboche em forma de elogio.',m:'A intelectual mostra o racismo que se disfarça de cordialidade.',p:'Lado 2, caminho B',c:'cr'},
 {o:'estatuto',a:'Estatuto da Igualdade Racial',b:'Combate à discriminação étnica',r:'A lei dá base para rever a letra feita sem ouvir a comunidade.',m:'O estatuto combate a discriminação étnica e, assim, ajuda a questionar imagens estereotipadas.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Cultura reduzida',d:'Um continente inteiro cabe em uma letra cheia de riscos.',a:3,p:'Pesquisa de verdade',e:[['Agente','os cursos de design'],['Ação','incluir o estudo da tipografia real de cada cultura'],['Meio','disciplinas e oficinas com especialistas'],['Finalidade','que a letra respeite a complexidade dos povos'],['Detalhamento','com análise de exemplos históricos']]},
 B:{t:'Origem ofensiva',d:'Algumas fontes nasceram para zombar de imigrantes.',a:4,p:'Rever a origem',e:[['Agente','as marcas e agências'],['Ação','abandonar fontes de origem ofensiva'],['Meio','revisão das identidades visuais'],['Finalidade','que o deboche disfarçado de homenagem acabe'],['Detalhamento','com consulta a entidades das comunidades']]},
 C:{t:'Quem desenha',d:'A letra é criada por quem está fora daquela cultura.',a:5,p:'Quem é da cultura',e:[['Agente','as empresas'],['Ação','contratar artistas das próprias comunidades'],['Meio','parcerias na criação de identidades visuais'],['Finalidade','que a representação seja feita por dentro'],['Detalhamento','com crédito e remuneração justa aos artistas']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a intenção possa ser de homenagem, a tipografia étnica reproduz estereótipos ao resumir um povo inteiro em uma letra.'],
 ['v','De fato, a embalagem de um produto dito indígena usa sempre o mesmo desenho, com traços tortos e penas nas pontas. Centenas de povos, com línguas e grafismos próprios, cabem em uma única fonte, baixada de graça na internet.'],
 ['a','A letra igual para todos repete o problema apontado pelo escritor Daniel Munduruku na palavra “índio”, pois o termo genérico também esconde a diversidade e a riqueza dos povos originários.'],
 ['g','Assim, a homenagem vira caricatura, e a cultura exibida na embalagem continua desconhecida por quem compra.']];
window.TEMA={
 titulo:'Tipografia étnica',selos:['Tema para casa 6','Vestibular'],arte:'Letra gigante partida em pedaços, que se junta e ganha um trançado a cada etapa',
 frase:'<b>Tipografia étnica</b>: <b>valorização cultural</b> ou <b>reprodução de estereótipos</b>?',
 fim:'A letra conta a sua história',ganhos:{leu:'O primeiro pedaço da letra se encaixou',visto:'A letra ganhou mais um trançado'},
 videos:['metade','citou','isso','ademais'],
 textos:['A letra que imita um povo','Trocar é justo, explorar não'],
 numeros:[['391','etnias, povos ou grupos indígenas vivem no Brasil, onde são faladas 295 línguas indígenas.','IBGE, Censo 2022, na Agência Gov, 24/10/2025',1],
  ['31%','dos profissionais da indústria da comunicação são negros. Os brancos são 66%.','Observatório da Diversidade na Comunicação, no Propmark, 09/11/2026',0],
  ['84 em cada 100','pessoas pretas entrevistadas no Brasil relatam já ter sofrido discriminação racial.','Vital Strategies e Umane, pesquisa de 2024, no Jornal do Brasil, 20/05/2025',1]],
 lenteFrase:'<b>Tipografia étnica</b>: <mark class="m1">valorização cultural ou reprodução</mark> de <mark class="m2">estereótipos</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','A pergunta com “ou” pede uma posição sobre o efeito dessa letra na imagem de um povo.'],['Social','Quem é mais afetado?','Comunidades asiáticas, africanas e indígenas, vistas por um traço só.'],['Emocional','Que valores estão em jogo?','Respeito, identidade e representação justa.']],
 lados:['A letra pode homenagear uma cultura','A letra pode reduzir um povo a um clichê'],
 lado1:'Constituição Federal: a cultura de cada povo tem valor',mapaImg:'cortico',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
