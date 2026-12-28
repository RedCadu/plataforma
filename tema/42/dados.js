/* Tema 42 · acesso à leitura. Caminhos, autores, lados e propostas vêm do mapa mental aprovado pelo professor Cadu.
   O parágrafo e os números foram feitos para esta página (fontes conferidas em 28/12/2026).
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'O jovem da periferia ainda depende do acaso para achar um livro.',m:'A catadora lia e escrevia em cadernos achados no lixo: a leitura como resistência em meio à pobreza.',p:'Introdução',c:'br'},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Hoje ninguém precisa queimar livros: basta que eles não cheguem.',m:'No romance, bombeiros queimam livros para impedir que as pessoas pensem.',p:'Introdução',c:'la'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Ler não é luxo: é um direito de todos.',m:'O crítico defende a literatura como direito humano, tão necessário quanto a comida e a moradia.',p:'Lado 1',c:'gr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Quem cresce sem livros em casa já começa em desvantagem.',m:'O sociólogo mostra como a falta de capital cultural reproduz a desigualdade entre gerações.',p:'Lado 2, caminho A',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'De tela em tela, o jovem perde o fôlego para um livro inteiro.',m:'O escritor mostra como a internet treina o cérebro para a leitura rápida e dispersa.',p:'Lado 2, caminho B',c:'cr'},
 {o:'anisio',a:'Anísio Teixeira',b:'Educação Não É Privilégio',r:'A escola que só cobra a prova do livro não forma leitor.',m:'O educador defendia uma escola pública que formasse cidadãos, e não apenas aprovasse alunos.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Sem biblioteca perto',d:'O livro é caro, e não há onde pegar um emprestado.',a:3,p:'Livro perto de casa',e:[['Agente','o Ministério da Cultura, em parceria com as prefeituras'],['Ação','instalar bibliotecas comunitárias nas periferias'],['Meio','editais da Política Nacional de Leitura e Escrita'],['Finalidade','que o livro chegue a quem não pode comprá-lo'],['Detalhamento','com acervo atualizado e mediadores de leitura']]},
 B:{t:'Telas roubam a atenção',d:'O texto curto do celular toma o lugar da leitura longa.',a:4,p:'Leitura que prende',e:[['Agente','as escolas'],['Ação','criar momentos diários de leitura sem telas'],['Meio','projetos de leitura em voz alta e rodas de conversa'],['Finalidade','que o jovem reaprenda a ler com profundidade'],['Detalhamento','com livros escolhidos pelos próprios alunos']]},
 C:{t:'Escola que não forma leitor',d:'O livro vira obrigação de prova, e não prazer.',a:5,p:'Leitor desde a escola',e:[['Agente','o Ministério da Educação'],['Ação','garantir biblioteca e bibliotecário em toda escola pública'],['Meio','o cumprimento da lei das bibliotecas escolares'],['Finalidade','que a escola forme leitores, e não só leitores de prova'],['Detalhamento','com metas de empréstimo de livros por aluno']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a Constituição garanta o acesso à cultura, o livro ainda não chega aos jovens de baixa renda no Brasil.'],
 ['v','De fato, na periferia, a livraria fica longe, e o preço do livro disputa espaço com a conta do mercado. Na escola, muitas vezes, a biblioteca não existe ou vira depósito de carteiras.'],
 ['a','Essa escola sem livros contraria a defesa de Anísio Teixeira, em “Educação Não É Privilégio”, de um ensino público completo, capaz de oferecer ao filho do trabalhador a mesma formação do filho do rico.'],
 ['g','Assim, sem biblioteca em casa nem na escola, o jovem de baixa renda continua longe da leitura, e o livro permanece um privilégio.']];
window.TEMA={
 titulo:'Leitura entre jovens',selos:['Tema da sala 10','ENEM'],arte:'Porta em forma de livro, que se abre e acende a cada etapa',
 frase:'A <b>democratização</b> do <b>acesso à leitura</b> entre <b>jovens de baixa renda</b> no Brasil',
 fim:'A porta do livro se abriu',ganhos:{leu:'Uma fresta de luz apareceu',visto:'A porta abriu mais um pouco'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quem conta como leitor','O país lê cada vez menos','Não leitores viram maioria','Leitura aos pedaços nas telas','Ler é direito previsto em lei'],
 numeros:[['67%','dos alunos brasileiros entre os 25% mais pobres não atingiram o nível mínimo em leitura no Pisa 2025.','Todos Pela Educação, setembro de 2026',1],
  ['114,4 mil','escolas do país não têm biblioteca.','Censo Escolar, na Folha de Pernambuco, 30/06/2025',0],
  ['9%','dos adultos das classes D e E compraram livro em 12 meses. Na classe A, foram 39%.','Câmara Brasileira do Livro, pesquisa de 2025',1],
  ['35%','dos adultos que não compraram livros no período acham o livro caro.','Câmara Brasileira do Livro, pesquisa de 2025',0]],
 lenteFrase:'A <mark class="m1">democratização</mark> do <b>acesso à leitura</b> entre <mark class="m2">jovens de baixa renda</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Democratização” pede formas de levar o livro a quem não tem acesso.'],['Social','Quem é mais afetado?','Jovens de baixa renda, sem biblioteca perto de casa.'],['Emocional','Que valores estão em jogo?','Imaginação, pensamento crítico e cidadania.']],
 lados:['O Brasil já tem caminhos para formar leitores','O livro ainda não chega à periferia'],
 lado1:'Antonio Candido: ler é um direito',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
