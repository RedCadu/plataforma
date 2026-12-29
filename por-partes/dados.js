/* Tudo o que muda fica aqui. Vídeo novo: preencher "src" e o espaço se arruma; o arquivo fica em v/. Trocar um vídeo: arquivo com nome novo.
   O aviso da Minha área (index.html da plataforma) lê esta mesma lista. */
const PARTES={
 antes:{t:'Antes de escrever'},
 intro:{t:'Introdução',vazio:'A introdução começa antes dela.'},
 dev:{t:'Desenvolvimento'},
 conc:{t:'Conclusão',vazio:'Enquanto isso, cuide do que vem antes dela.'},
 todo:{t:'No texto todo',vazio:'Enquanto isso, veja este aqui.'}};
const ORDEM=['antes','intro','dev','conc','todo'];
/* b = botão no desenho da redação (0 a 6) · pb = botão no desenho da parte */
const VIDEOS=[
 {id:'metade',p:'antes',b:0,pb:0,t:'Você leu só metade do tema',f:'Leia a frase-tema inteira antes de planejar.',o:'oculos',c:'la',seg:77,src:'v/video1-musica.mp4',capa:'i/q1.webp',erro:'Tangenciamento do tema',
  passos:[['Separe o assunto e o recorte.','Sobre o que é e de quem é o problema.'],['Ligue os dois.','Essa ligação é a sua tese. Vem antes da primeira linha.']]},
 {id:'isso',p:'dev',b:2,pb:0,t:'“Isso é um problema.” Isso\u00a0o\u00a0quê?',f:'Frase vaga não explica nada ao corretor.',o:'gaveta',c:'cl',seg:65,src:'v/video4.mp4',capa:'i/q4.webp',erro:'Melhore a retomada',
  passos:[['Dê o nome.','No lugar de “isso”, escreva qual é o problema.'],['Faça o teste.','Leia só a primeira frase de cada parágrafo. Ela diz o assunto?']]},
 {id:'citou',p:'dev',b:3,pb:1,t:'Citou o autor. E\u00a0daí?',f:'Repertório precisa de explicação ligada ao tema.',o:'livro',c:'cl',seg:67,src:'v/video2-musica.mp4',capa:'i/q2.webp',erro:'Repertório solto',
  passos:[['Troque a biografia pela ideia.','O que esse autor defendia?'],['Ligue a ideia ao tema.','Escreva a ideia do autor antes da primeira linha.']]},
 {id:'ademais',p:'dev',b:4,pb:2,t:'O “ademais” não salva o seu texto',f:'Conectivo só funciona quando existe ligação entre as ideias.',o:'mochila',c:'cl',seg:73,src:'v/video3-musica.mp4',capa:'i/q3.webp',erro:'Conectivo inadequado',
  passos:[['Pergunte o que a segunda frase faz.','Ela soma, explica ou contraria a primeira?'],['Só depois escolha a palavra.','Pense na ligação antes de escrever o conectivo.']]},
 {id:'quem',p:'conc',b:5,pb:0,t:'Conscientizar quem?',f:'Sem dizer quem age, a proposta não sai do lugar.',o:'carteira',c:'gr',seg:74,src:'v/video6-musica.mp4',capa:'i/q6.webp',erro:'Ação genérica',
  passos:[['Confira os cinco campos.','No ENEM: quem faz, o que faz, como faz, para quê e um detalhe.'],['Preencha o que ficou em branco.','Se falta um campo, a proposta ainda não acabou.']]},
 {id:'virgula',p:'todo',b:6,pb:0,t:'Respirou? Não é vírgula',f:'Vírgula não marca a sua respiração.',o:'escada',c:'la',seg:71,src:'v/video5-musica.mp4',capa:'i/q5.webp',erro:'Vírgula entre sujeito e verbo',
  passos:[['Ache o verbo e o sujeito.','Pergunte quem faz a ação. A resposta inteira é o sujeito.'],['Olhe entre os dois.','Ali, uma vírgula sozinha não entra.']]}];
window.PP={PARTES,VIDEOS};
