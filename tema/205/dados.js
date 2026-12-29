/* Tema para casa 84 · excesso de informação. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'funes',a:'Jorge Luis Borges',b:'Funes, o Memorioso',r:'Guardar tudo não é o mesmo que compreender.',m:'No conto, Funes lembra cada detalhe do mundo, mas quase não consegue pensar, pois pensar exige deixar detalhes de lado.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Quem só recebe fatos soltos acha que pensa, mas apenas repete.',m:'No romance, os livros são queimados, e as pessoas recebem fatos soltos para se sentirem informadas.',p:'Introdução',c:'la'},
 {o:'jornal',a:'Lei de Acesso à Informação',b:'Dados públicos ao cidadão',r:'Com o dado oficial aberto, qualquer pessoa pode conferir um boato.',m:'A lei obriga o poder público a divulgar informações e a responder ao cidadão.',p:'Lado 1',c:'gr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'Informação demais, sem critério, esconde o que importa.',m:'O geógrafo critica a informação manipulada, que confunde em lugar de esclarecer.',p:'Lado 2, caminho A',c:'br'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'Muito conteúdo do mesmo lado não amplia a visão de ninguém.',m:'O ativista mostra que o algoritmo seleciona o que vemos sem a nossa percepção.',p:'Lado 2, caminho B',c:'cr'},
 {o:'freire',a:'Paulo Freire',b:'Pedagogia da Autonomia',r:'Receber informação não é o mesmo que aprender a pensar.',m:'O educador defende que ensinar não é transferir conhecimento, e sim criar condições para construí-lo.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Notícia demais, clareza de menos',d:'Três versões do mesmo fato chegam antes do almoço.',a:3,p:'Menos pressa, mais fonte',e:[['Pede','que o leitor escolha poucas fontes confiáveis e desconfie do áudio sem autor'],['Vantagem','a notícia volta a orientar, em vez de assustar']]},
 B:{t:'A bolha parece o mundo',d:'Cada tela repete o que combina com a opinião do dono.',a:4,p:'Ouvir o outro lado',e:[['Pede','que o cidadão procure opiniões diferentes da sua antes de decidir'],['Vantagem','a certeza da bolha dá lugar ao julgamento próprio']]},
 C:{t:'Resposta sem pergunta',d:'O aluno copia a primeira resposta e não pergunta quem a escreveu.',a:5,p:'Perguntar antes de acreditar',e:[['Pede','que a escola ensine a comparar fontes e a questionar o que circula na rede'],['Vantagem','o estudante transforma informação em conhecimento']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o acesso às notícias seja uma conquista, a informação em excesso deixa o leitor mais confuso do que consciente.'],
 ['v','De fato, antes do café, uma professora já viu uma guerra, uma receita, um crime e uma promoção de sapatos. No fim do dia, não consegue explicar nenhuma das notícias aos alunos.'],
 ['a','As manchetes esquecidas antes da noite dão novo sentido à canção “Alegria, Alegria”, de Caetano Veloso, na qual um jovem passa pela banca e pergunta “quem lê tanta notícia?”, pois ver muito não é o mesmo de compreender.'],
 ['g','Assim, a tela cheia deixa a cabeça vazia, e escolher o bom texto passa a ser tão importante quanto lê-lo.']];
window.TEMA={
 titulo:'Excesso de informação',selos:['Tema para casa 84','UNESP'],fecho:true,arte:'Lupa embaçada diante de letras embaralhadas, que clareia a cada etapa',
 frase:'<b>Informação em excesso</b>: estamos <b>mais conscientes</b> ou <b>mais confusos</b>?',
 fim:'A mensagem ficou clara',ganhos:{leu:'A lupa começou a clarear',visto:'Mais uma letra ficou nítida'},
 videos:['metade','citou','isso','ademais'],
 textos:['Notícia demais também adoece','A mente tem limite','Quem foge das notícias'],
 numeros:[['36%','dos usuários de internet dizem sempre checar se é verdade o que recebem nas redes sociais ou em aplicativos de mensagem.','Painel TIC, Cetic.br, no Correio Braziliense, 20/04/2026',1],
  ['33%','de quem nem sempre checa as informações aponta a falta de tempo como motivo.','Painel TIC, Cetic.br, pesquisa de 2025',0],
  ['63,4%','dos brasileiros dizem encontrar informações falsas na internet com frequência.','Instituto Idea, na Folha de Pernambuco, novembro de 2026',1]],
 lenteFrase:'<b>Informação em excesso</b>: <mark class="m2">estamos</mark> mais conscientes <mark class="m1">ou</mark> mais confusos?',
 lentes:[['Cognitivo','O que a frase pede?','“Ou” pede uma posição: diga se o volume de informação esclarece ou atrapalha.'],['Social','Quem é mais afetado?','Quem se informa só pelo celular, entre grupos, vídeos curtos e áudios sem autor.'],['Emocional','Que valores estão em jogo?','Autonomia, calma, verdade e responsabilidade.']],
 lados:['O acesso à informação fortalece o cidadão','O excesso sem critério confunde em vez de esclarecer'],
 lado1:'Lei de Acesso: dado público para todos',mapaImg:'funes',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
