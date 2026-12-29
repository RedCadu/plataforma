/* Tema 192 · Futuro off-line (tema para casa 70, UNESP). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'ulisses',a:'Ulisses e o canto das sereias',b:'Mitologia grega, Odisseia',r:'A saída não é fugir do mar, e sim combinar limites antes do canto.',m:'Ulisses pede para ser amarrado ao mastro: ouve as sereias, mas não se joga ao mar.',p:'Introdução',c:'br',semDe:true},
 {o:'bradbury',a:'Ray Bradbury',b:'Fahrenheit 451',r:'Longe das telas, ainda há quem guarde o que importa.',m:'No romance, telas ocupam as paredes da sala, e um grupo fora da cidade guarda os livros na memória.',p:'Introdução',c:'la'},
 {o:'cadeado',a:'Marco Civil da Internet',b:'Acesso à rede e cidadania',r:'Sem rede, o cidadão perde o acesso a serviços e a direitos.',m:'A lei trata o acesso à internet como essencial ao exercício da cidadania.',p:'Lado 1',c:'gr'},
 {o:'sodre',a:'Muniz Sodré',b:'Antropológica do Espelho',r:'A tela deixou de ser ferramenta e virou lugar de viver.',m:'O sociólogo mostra que a mídia se tornou um ambiente, com um modo próprio de viver.',p:'Lado 2, caminho A',c:'br'},
 {o:'carr',a:'Nicholas Carr',b:'A Geração Superficial',r:'A mente treinada para o clique estranha o silêncio.',m:'O escritor mostra que a internet habitua a mente à leitura rápida e dispersa.',p:'Lado 2, caminho B',c:'cr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Quem vive sem rede perde direitos por causa do lugar onde mora.',m:'O geógrafo mostra que o valor do cidadão muda conforme o lugar onde ele vive.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Vida inteira na tela',d:'Na praia, a família olha primeiro o celular e só depois o mar.',a:3,p:'Tempo fora da rede',e:[['Pede','que a família e os amigos combinem momentos sem celular'],['Vantagem','a convivência volta a valer mesmo sem postagem']]},
 B:{t:'Atenção em pedaços',d:'O leitor abre o livro e, três avisos depois, já não sabe onde parou.',a:4,p:'Silêncio para pensar',e:[['Pede','que a rotina reserve tempo para ler e conversar sem avisos'],['Vantagem','a pessoa decide quando se conecta, em vez de obedecer ao aparelho']]},
 C:{t:'Off-line sem escolha',d:'Sem sinal em casa, a idosa perde a consulta marcada pelo aplicativo.',a:5,p:'Porta sem senha',e:[['Pede','que os serviços públicos mantenham o atendimento presencial'],['Vantagem','ficar off-line vira escolha, e não castigo']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a rede faça parte do trabalho e do estudo, um futuro com momentos off-line ainda é possível e necessário.'],
 ['v','De fato, uma família combina um jantar sem celular. Nos primeiros dez minutos, ninguém sabe onde colocar as mãos, o pai olha para o bolso, e a filha caçula é a primeira a puxar conversa.'],
 ['a','A mão perdida sobre a mesa confirma a posição da psicóloga Anna Lucia King, fundadora do Instituto Delete, para quem o excesso nem sempre é doença, mas falta de educação digital, um hábito possível de corrigir.'],
 ['g','Assim, o desafio não é jogar o aparelho fora, e sim recuperar a escolha de guardá-lo na gaveta.']];
window.TEMA={
 titulo:'Futuro off-line',selos:['Tema para casa 70','UNESP'],fecho:true,arte:'Antenas em volta de uma barraca, que viram árvores a cada etapa',
 frase:'É <b>possível</b> um <b>futuro off-line</b>?',
 fim:'A barraca tem sombra e silêncio',ganhos:{leu:'A primeira antena virou árvore',visto:'Mais uma antena virou árvore'},
 videos:['metade','citou','isso','ademais'],
 textos:['Um mundo que não desliga','O futuro habitável é off-line','Entre o acesso e o excesso'],
 numeros:[['28 milhões','de brasileiros não usam a internet.','TIC Domicílios 2025, no Canaltech, 21/12/2025',1],
  ['50,2%','dos adultos entrevistados sempre consultam o celular nos primeiros 15 minutos depois de acordar.','Renata Rivetti e Instituto IDEIA, no Portal Viva, 12/11/2026',0],
  ['Apenas 26,2%','dos entrevistados tentaram reduzir o tempo no celular no último ano e conseguiram manter a mudança.','Renata Rivetti e Instituto IDEIA, no Portal Viva, 12/11/2026',1]],
 lenteFrase:'É <mark class="m1">possível</mark> um <mark class="m2">futuro</mark> <b>off-line</b>?',
 lentes:[['Cognitivo','O que a frase pede?','“É possível?” pede uma resposta: sim, não ou em qual condição.'],['Social','Quem é mais afetado?','Famílias conectadas o dia todo e idosos sem acesso aos serviços digitais.'],['Emocional','Que valores estão em jogo?','Liberdade de desligar, atenção, convivência e inclusão.']],
 lados:['A rede abre portas para serviços e direitos','A dependência da tela tira a liberdade de desligar'],
 lado1:'Marco Civil da Internet: a rede como parte da cidadania',mapaImg:'ulisses',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
