/* Tema para casa 63 · Bibliotecas e leitura (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'felicidade',a:'Clarice Lispector',b:'Felicidade Clandestina',r:'Sem biblioteca, o jovem depende do favor de quem tem o livro.',m:'No conto, uma menina implora um livro emprestado à filha do dono da livraria, que adia o empréstimo por maldade.',p:'Introdução',c:'br'},
 {o:'amado',a:'Jorge Amado',b:'Capitães da Areia',r:'Até um trapiche vira espaço de leitura quando alguém abre um livro.',m:'No romance, o menino chamado Professor lê histórias para os outros meninos de rua, à luz de vela.',p:'Introdução',c:'la'},
 {o:'escola',a:'Lei Castilho',b:'Política Nacional de Leitura e Escrita',r:'A lei já reconhece a leitura como direito de todos.',m:'Cria uma política permanente para o livro, a leitura, a escrita e as bibliotecas em todo o país.',p:'Lado 1',c:'gr'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Trancar a estante é negar ao jovem um direito.',m:'O crítico defende a literatura como direito humano, pois ela humaniza e ajuda a organizar a visão de mundo.',p:'Lado 2, caminho A',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'De vídeo em vídeo, o jovem lê a manchete e pula o argumento.',m:'O escritor mostra como a internet treina o cérebro para a leitura rápida e dispersa.',p:'Lado 2, caminho B',c:'cr'},
 {o:'chimamanda',a:'Chimamanda Ngozi Adichie',b:'O Perigo de uma História Única',r:'Uma estante com uma voz só ensina um único jeito de ver o mundo.',m:'A escritora mostra o risco de conhecer um povo por um único relato.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Biblioteca de porta fechada',d:'A sala de livros vira depósito ou só abre para o castigo.',a:3,p:'Biblioteca viva na escola',e:[['Pede','que o espaço abra todos os dias, com mediador e roda de leitura'],['Vantagem','o estudante aprende a discutir ideias, e não só a decifrar palavras']]},
 B:{t:'Leitura só de passagem',d:'O jovem desliza pela tela e não chega ao fim do texto.',a:4,p:'Um canto sem notificação',e:[['Pede','que a escola e o bairro tenham um lugar de leitura longe do celular'],['Vantagem','a concentração volta, e o jovem consegue analisar um texto inteiro']]},
 C:{t:'Estante com uma voz só',d:'O leitor da periferia procura a própria história e não encontra.',a:5,p:'Acervo com muitas vozes',e:[['Pede','que os próprios jovens ajudem a escolher os livros'],['Vantagem','o leitor compara pontos de vista e forma a própria opinião']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o celular ofereça milhões de textos, as bibliotecas e os espaços de leitura fazem falta na formação crítica da juventude.'],
 ['v','De fato, a biblioteca do bairro abre só três tardes por semana, com goteira no teto e livros amarrados em caixas. Um menino chega depois da aula, encontra a porta fechada e volta para casa.'],
 ['a','A porta fechada ao menino apaga o sonho de Castro Alves, no poema “O Livro e a América”, de espalhar livros à mão cheia e fazer o povo pensar, pois quem não encontra a estante perde também a pergunta.'],
 ['g','Assim, cada biblioteca vazia deixa um leitor sozinho diante da tela, sem ninguém para indicar a próxima página.']];
window.TEMA={
 titulo:'Bibliotecas e leitura',selos:['Tema para casa 63','UFGD'],fecho:true,arte:'Carrinho de livros vazio, que ganha uma prateleira cheia a cada etapa',
 frase:'O papel das <b>bibliotecas</b> e <b>espaços de leitura</b> na <b>formação crítica</b> da <b>juventude</b>',
 fim:'A biblioteca saiu para a rua',ganhos:{leu:'Os primeiros livros chegaram ao carrinho',visto:'Mais uma prateleira se encheu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Não leitores já são maioria','A lei previa, a escola não tem','Ler a palavra para ler o mundo'],
 numeros:[['47,4%','das escolas do país não têm biblioteca nem sala de leitura. São 85.045 escolas.','Censo Escolar 2024, na Folha de Pernambuco, 30/06/2025',1],
  ['6.021','bibliotecas públicas e comunitárias podem receber os livros do programa nacional do livro.','Agência Brasil, 24/08/2025',0],
  ['49%','dos estudantes brasileiros avaliados no Pisa 2025 alcançaram o nível básico em leitura.','Gazeta do Povo, 08/09/2026',1]],
 lenteFrase:'O <mark class="m1">papel</mark> das <b>bibliotecas e espaços de leitura</b> na <b>formação crítica</b> da <mark class="m2">juventude</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Papel” pede a função do espaço de leitura: o que ele muda no jovem.'],['Social','Quem é mais afetado?','Estudantes de escola pública e jovens sem livro em casa.'],['Emocional','Que valores estão em jogo?','Autonomia, imaginação e coragem de discordar.']],
 lados:['A lei já trata a leitura como direito','Porta fechada, tela e acervo pobre afastam o jovem'],
 lado1:'Lei Castilho: ler é um direito',mapaImg:'felicidade',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
