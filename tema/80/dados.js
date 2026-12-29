/* Tema 50 (para casa) · Arte e resistência (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Quem quer calar um povo começa pelos livros.',m:'No romance, bombeiros queimam livros para impedir que as pessoas pensem.',p:'Introdução',c:'br'},
 {o:'berimbau',a:'A capoeira no Código Penal de 1890',b:'Fato histórico',r:'A arte de um povo oprimido já foi tratada como crime.',m:'A capoeira, arte negra e popular, foi proibida por lei e resistiu até virar patrimônio.',p:'Introdução',c:'la',semDe:true},
 {o:'cultura',a:'Lei Aldir Blanc',b:'Apoio público à cultura',r:'Hoje a lei apoia quem antes criava sozinho.',m:'Leva recursos federais a estados e municípios, para apoiar artistas e espaços culturais.',p:'Lado 1',c:'gr'},
 {o:'djamila',a:'Djamila Ribeiro',b:'O que é Lugar de Fala?',r:'O verso da periferia ainda é ouvido como barulho.',m:'A filósofa mostra que a posição social interfere em quem é ouvido e em quem é silenciado.',p:'Lado 2, caminho A',c:'br'},
 {o:'dimenstein',a:'Gilberto Dimenstein',b:'O Cidadão de Papel',r:'Sem palco e sem sala de cinema, o direito à arte fica no papel.',m:'O jornalista mostra a distância entre os direitos escritos e a vida de quem não os recebe.',p:'Lado 2, caminho B',c:'cr'},
 {o:'boal',a:'Augusto Boal',b:'Teatro do Oprimido',r:'Quem só assiste ainda não descobriu a força da própria voz.',m:'No método do diretor, o espectador entra em cena e ensaia a saída para a sua opressão.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Voz da periferia calada',d:'A roda de poesia na praça é tratada como caso de polícia.',a:3,p:'Praça aberta ao verso',e:[['Pede','que a arte da periferia tenha espaço garantido na praça e na escola'],['Vantagem','a denúncia chega à cidade pela voz de quem vive o problema']]},
 B:{t:'Arte longe do bairro',d:'Sem teatro nem cinema por perto, o jovem não encontra a obra.',a:4,p:'Arte perto de casa',e:[['Pede','que o teatro, o livro e o cinema cheguem aos bairros e às cidades pequenas'],['Vantagem','quem mais sofre a opressão também tem acesso à arte capaz de enfrentá-la']]},
 C:{t:'Plateia sem voz',d:'Na escola, o aluno copia a biografia do autor e nunca cria.',a:5,p:'Do banco para o palco',e:[['Pede','que o estudante escreva, encene e cante a própria realidade'],['Vantagem','ele deixa de ser plateia e passa a agir sobre o que o oprime']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a arte e a literatura sejam reconhecidas como cultura, o papel delas na resistência à opressão social ainda é visto como enfeite.'],
 ['v','De fato, no galpão de um bairro pobre, uma faxineira representa a cena da humilhação sofrida no elevador do prédio. A colega sobe ao palco, ocupa o lugar dela e experimenta uma resposta nunca dita.'],
 ['a','A troca de lugar no palco é a proposta do “Teatro do Oprimido”, de Augusto Boal, no qual o público entra em cena, substitui a vítima e procura uma saída para o problema.'],
 ['g','Assim, a arte não derruba sozinha a injustiça, mas ensaia a coragem de quem precisa enfrentá-la na segunda-feira.']];
window.TEMA={
 titulo:'Arte e resistência',selos:['Tema para casa 50','UFGD'],fecho:true,arte:'Microfone amarrado por panos, com um nó desfeito a cada etapa',
 frase:'O <b>papel</b> da <b>arte</b> e da <b>literatura</b> na <b>resistência</b> a contextos de <b>opressão social</b>',
 fim:'O microfone tem voz',ganhos:{leu:'O primeiro nó se desfez',visto:'Mais um nó se desfez'},
 videos:['metade','citou','isso','ademais'],
 textos:['A canção que driblou a censura','Literatura é direito humano','Do caderno do lixo ao clássico'],
 numeros:[['40,6%','da população brasileira vive em municípios sem sala de cinema.','Ancine, dados de 2025',1],
  ['34%','dos entrevistados apontam a falta de dinheiro como barreira para frequentar espaços culturais.','Observatório Fundação Itaú, no Diário do Nordeste, 11/11/2025',0],
  ['71%','das classes D e E participaram de atividades culturais em 12 meses. Na classe A/B, foram 93%.','Observatório Fundação Itaú, no Diário do Nordeste, 11/11/2025',1]],
 lenteFrase:'O <mark class="m1">papel</mark> da <b>arte</b> e da <b>literatura</b> na <b>resistência</b> a <mark class="m2">contextos de opressão social</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “papel” pede a função da arte: o que ela faz por quem é oprimido.'],['Social','Quem é mais afetado?','Artistas e leitores da periferia, negros, indígenas e quem vive sob censura.'],['Emocional','Que valores estão em jogo?','Coragem, liberdade, memória e dignidade.']],
 lados:['A arte dá voz e memória a quem é oprimido','A arte de resistência ainda é calada e chega a poucos'],
 lado1:'Lei Aldir Blanc: apoio público à cultura',mapaImg:'bradbury',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
