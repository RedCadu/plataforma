/* Tema para casa 4 · Redes e leitura. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'O livro não precisa ser queimado para perder espaço para o feed.',m:'No romance, os livros são queimados em uma sociedade que já tinha trocado a leitura pela distração.',p:'Introdução',c:'br'},
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Quem lê só trechos junta informações, mas não forma uma ideia.',m:'Macabéa ouve pedaços de informação no rádio e não consegue entendê-los.',p:'Introdução',c:'la'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Quando apresentam um livro ao jovem, as redes ampliam um direito.',m:'O crítico defende a literatura como necessidade de todas as pessoas.',p:'Lado 1',c:'gr'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'O dedo acostumado a rolar o feed estranha a página parada.',m:'O escritor mostra que a internet troca a leitura profunda pela varredura rápida.',p:'Lado 2, caminho A',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'A notificação aceita no meio do capítulo repete a escolha pela distração.',m:'No romance, a sociedade escolheu a distração antes mesmo da queima dos livros.',p:'Lado 2, caminho B',c:'cr'},
 {o:'escola',a:'Constituição Federal',b:'Direito à educação',r:'Formar por completo inclui ensinar a ler um livro inteiro.',m:'A Constituição define que a educação visa ao pleno desenvolvimento da pessoa.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Leitura em fragmentos',d:'O hábito de rolar o feed dificulta a concentração longa.',a:3,p:'Do post ao livro',e:[['Agente','as escolas'],['Ação','usar as redes como porta de entrada para a leitura'],['Meio','clubes de leitura que começam no BookTok e terminam no livro'],['Finalidade','que o engajamento vire leitura completa'],['Detalhamento','com indicação de obras e rodas de conversa']]},
 B:{t:'Multitarefa',d:'A notificação chega, e o leitor larga a página no meio da frase.',a:4,p:'Tempo sem tela',e:[['Agente','as famílias e as escolas'],['Ação','criar momentos de leitura sem notificações'],['Meio','horários fixos de leitura silenciosa'],['Finalidade','que a concentração seja recuperada'],['Detalhamento','com o celular guardado nesses períodos']]},
 C:{t:'Atenção curta',d:'Vídeos de 15 segundos tornam cansativo um texto longo.',a:5,p:'Treino da atenção',e:[['Agente','o Ministério da Educação'],['Ação','incluir a leitura longa no currículo'],['Meio','projetos de leitura de obras completas'],['Finalidade','que o estudante volte a ler com profundidade'],['Detalhamento','com acompanhamento dos professores']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora os vídeos sobre livros atraiam novos leitores, as redes sociais prejudicam o hábito da leitura longa.'],
 ['v','De fato, uma estudante salva vinte indicações em uma tarde, decora a frase mais bonita de cada obra e compra um romance. Na terceira página, o celular vibra, e o livro volta para a estante.'],
 ['a','As frases soltas na memória lembram Macabéa, protagonista de “A Hora da Estrela”, de Clarice Lispector, ouvinte fiel das curiosidades do rádio, pois as duas recebem muita informação e compreendem pouco.'],
 ['g','Assim, a rede aproxima a jovem da capa e a afasta do livro, porque o hábito de ler exige o silêncio negado pela notificação.']];
window.TEMA={
 titulo:'Redes e leitura',selos:['Tema para casa 4','Vestibular'],arte:'Celular de onde saem páginas soltas, que formam um livro inteiro a cada etapa',
 frase:'As <b>redes sociais</b> <b>favorecem</b> ou <b>prejudicam</b> o <b>hábito da leitura</b>?',
 fim:'O livro está inteiro',ganhos:{leu:'A primeira página saiu da tela',visto:'Mais páginas entraram no livro'},
 videos:['metade','citou','isso','ademais'],
 textos:['As telas venceram os livros','O vídeo que leva ao livro'],
 numeros:[['51%','dos entrevistados em uma pesquisa nacional conheceram novos livros por sugestões nas redes.','Serasa e Opinion Box, em O Povo, 29/07/2026',1],
  ['3h37','por dia é o tempo dos brasileiros nas redes sociais.','Bain & Company, em O Hoje, 10/09/2025',0],
  ['408 pontos','foi a nota dos estudantes brasileiros em leitura no Pisa 2025. A média dos países da OCDE foi de 463.','OCDE, no SBT News, 08/09/2026',1]],
 lenteFrase:'As redes sociais <mark class="m1">favorecem ou prejudicam</mark> o <mark class="m2">hábito da leitura</mark>?',
 lentes:[['Cognitivo','O que a frase pede?','“Favorecem ou prejudicam?” pede uma resposta: as redes levam ao livro, mas atrapalham a leitura longa.'],['Social','Quem é mais afetado?','Jovens estudantes, leitores em formação e professores.'],['Emocional','Que valores estão em jogo?','Concentração, prazer de ler e pensamento crítico.']],
 lados:['As redes aproximam os jovens dos livros','As redes prejudicam a leitura profunda'],
 lado1:'Antonio Candido: a literatura é de todos',mapaImg:'bradbury',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
