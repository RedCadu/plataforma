/* Tema 16 · Desinformação digital (tema para casa). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'orwell',a:'George Orwell',b:'1984',r:'Hoje, montagens e boatos reescrevem os fatos nas redes.',m:'No romance, o Ministério da Verdade reescreve os fatos todos os dias para controlar a realidade.',p:'Introdução',c:'br'},
 {o:'euclides',a:'Euclides da Cunha',b:'Os Sertões',r:'Como em Canudos, o boato ainda destrói vidas.',m:'A obra narra a guerra de Canudos, arraial destruído em meio a boatos de que ameaçava a República.',p:'Introdução',c:'la'},
 {o:'jornal',a:'Lei de Acesso à Informação',b:'Dados públicos ao cidadão',r:'Com o dado oficial aberto, qualquer pessoa pode conferir um boato.',m:'A lei obriga o poder público a divulgar informações e a responder ao cidadão.',p:'Lado 1',c:'gr'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'Dentro da bolha, a mentira passa por simples opinião.',m:'O ativista mostra a bolha dos filtros, que isola cada grupo na própria verdade.',p:'Lado 2, caminho A',c:'br'},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Liberdade com responsabilidade',r:'A rede é livre, mas quem lucra com a bolha também tem deveres.',m:'A lei equilibra liberdade e responsabilidade e mostra o desafio de regular as redes.',p:'Lado 2, caminho B',c:'cr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'Quem só lê a manchete não percebe a mentira.',m:'O escritor mostra como a leitura rápida e dispersa da internet dificulta a análise do que se lê.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Liberdade de expressão',d:'O autor da mentira diz que é só opinião, e o post continua no ar.',a:3,p:'Regras claras',e:[['Agente','o Congresso Nacional'],['Ação','regulamentar a responsabilidade das plataformas'],['Meio','uma lei que preserve a liberdade de expressão'],['Finalidade','que a mentira não circule sem controle'],['Detalhamento','com transparência sobre a moderação']]},
 B:{t:'Bolhas',d:'O algoritmo mostra só o que confirma a crença de cada um.',a:4,p:'Furar a bolha',e:[['Agente','as plataformas'],['Ação','diversificar o conteúdo recomendado'],['Meio','ajustes nos algoritmos e selos de checagem'],['Finalidade','que o usuário veja outros pontos de vista'],['Detalhamento','com relatórios públicos']]},
 C:{t:'Pouco letramento',d:'Muitos repassam a notícia sem saber conferir de onde ela veio.',a:5,p:'Educação midiática',e:[['Agente','o Ministério da Educação'],['Ação','incluir a educação midiática no currículo'],['Meio','aulas de checagem de fontes'],['Finalidade','que o cidadão identifique notícias falsas'],['Detalhamento','com projetos em parceria com agências de checagem']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a checagem de notícias tenha avançado, o combate à desinformação no mundo digital ainda enfrenta o desafio da pouca formação do leitor.'],
 ['v','De fato, uma senhora lê, palavra por palavra, a mensagem sobre uma cura milagrosa. Não procura a data, o autor nem a fonte, porque ninguém a ensinou a procurar, e encaminha o texto às amigas.'],
 ['a','A leitura sem perguntas exemplifica a diferença estudada por Magda Soares, em “Letramento”, entre aprender a ler e saber usar a leitura na vida social, pois a senhora domina as palavras, mas não avalia a mensagem.'],
 ['g','Assim, apagar uma mentira não basta, porque a próxima encontrará a mesma leitora, alfabetizada e desprotegida.']];
window.TEMA={
 titulo:'Desinformação digital',selos:['Tema para casa 16','Vestibular'],arte:'Fileira de peças de dominó com balões de mensagem, que para de cair a cada etapa',
 frase:'<b>Combate</b> à <b>desinformação</b> no <b>mundo digital</b>',
 fim:'A mentira parou de correr',ganhos:{leu:'Uma peça ficou de pé',visto:'Mais uma peça ficou de pé'},
 videos:['metade','citou','isso','ademais'],
 textos:['Jornalistas unidos contra o boato','A escola que ensina a desconfiar'],
 numeros:[['63,4%','dos brasileiros com mais de 18 anos ouvidos encontram informações falsas na internet com frequência.','Instituto Idea, na Folha de Pernambuco, 10/11/2026',1],
  ['31,5%','dos brasileiros ouvidos não conhecem nenhuma agência de checagem de notícias.','Instituto Idea, na Folha de Pernambuco, 10/11/2026',0],
  ['11%','dos usuários de internet de 16 anos ou mais se sentem muito confiantes para identificar informações falsas.','Cetic.br, Painel TIC, 2025',1]],
 lenteFrase:'<mark class="m1">Combate</mark> à <b>desinformação</b> no <mark class="m2">mundo digital</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “combate” pede o que já se faz e o que ainda impede vencer a mentira.'],['Social','Quem é mais afetado?','Toda a população, sobretudo quem tem menos acesso à checagem.'],['Emocional','Que valores estão em jogo?','Verdade, confiança e liberdade.']],
 lados:['A mentira causa danos, e já existem dados para desmenti-la','Combater a mentira sem censurar ainda é um desafio'],
 lado1:'Lei de Acesso à Informação: o fato ao alcance de todos',mapaImg:'orwell',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
