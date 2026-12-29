/* Tema 89 · Cultura periférica (UFGD, para casa 59). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'A periferia escreve a própria história há muito tempo.',m:'Moradora da favela do Canindé, em São Paulo, a autora transformou o seu diário em livro.',p:'Introdução',c:'br'},
 {o:'emicida',a:'Emicida',b:'AmarElo: É Tudo pra Ontem',r:'A arte da periferia ocupa o palco que antes a deixava de fora.',m:'No documentário, o rapper leva o rap ao palco do Theatro Municipal de São Paulo.',p:'Introdução',c:'la'},
 {o:'cultura',a:'Lei Cultura Viva',b:'Pontos de Cultura',r:'O país já apoia grupos culturais nascidos nos bairros.',m:'A lei reconhece e apoia grupos comunitários de cultura, os chamados Pontos de Cultura.',p:'Lado 1',c:'gr'},
 {o:'candido',a:'Antonio Candido',b:'O Direito à Literatura',r:'Criar e ouvir histórias é direito de todo bairro.',m:'O crítico trata a arte e a literatura como necessidades de todos, e não como luxo de poucos.',p:'Lado 2, caminho A',c:'br'},
 {o:'harvey',a:'David Harvey',b:'Cidades Rebeldes',r:'O mercado lucra com o estilo criado no bairro.',m:'O geógrafo mostra como o capital transforma a cultura de um lugar em fonte de renda.',p:'Lado 2, caminho B',c:'cr'},
 {o:'lelia',a:'Lélia Gonzalez',b:'Racismo e Sexismo na Cultura Brasileira',r:'Chamar a fala do povo de erro também é racismo.',m:'A autora chama de pretuguês a fala marcada pelas línguas africanas e denuncia o desprezo por ela.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'Talento sem palco',d:'A poeta ensaia na laje, porque o bairro não tem teatro.',a:3,p:'Cultura perto de casa',e:[['Pede','teatros, bibliotecas e estúdios públicos nos bairros periféricos'],['Vantagem','o artista cria e se apresenta perto de casa']]},
 B:{t:'Lucro longe do bairro',d:'A dança vira propaganda de marca, e o criador não recebe nada.',a:4,p:'Renda para quem cria',e:[['Pede','orientação sobre direitos autorais e cooperativas de artistas do bairro'],['Vantagem','o dinheiro da arte circula onde ela nasce']]},
 C:{t:'Arte chamada de menor',d:'O verso escrito com a fala do bairro é lido como erro.',a:5,p:'Periferia na sala de aula',e:[['Pede','autores e grupos da periferia nas aulas de literatura e de arte'],['Vantagem','o estudante reconhece valor na própria voz']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora as periferias urbanas sustentem boa parte da produção cultural contemporânea, o reconhecimento costuma ficar do outro lado da ponte.'],
 ['v','De fato, um grupo de jovens escreve, grava e canta no quarto de uma casa sem reboco. A música vira moda em festas caras, e a polícia encerra o baile da rua onde ela nasceu.'],
 ['a','O baile encerrado na rua de origem explica a postura do escritor Ferréz, do Capão Redondo, defensor de uma literatura marginal capaz de entrar sem pedir licença, pois a periferia não espera ser legitimada pelo centro.'],
 ['g','Assim, valorizar a arte da quebrada exige aplaudir a obra e respeitar também o endereço do artista.']];
window.TEMA={
 titulo:'Cultura periférica',selos:['Tema para casa 59','UFGD'],fecho:true,arte:'Caixa de som quebrada em uma laje, que solta mais uma onda de som a cada etapa',
 frase:'O <b>papel</b> das <b>periferias urbanas</b> na <b>produção cultural</b> <b>contemporânea</b>',
 fim:'O som da laje chegou à cidade inteira',ganhos:{leu:'A primeira onda de som saiu da laje',visto:'O som foi mais longe'},
 videos:['metade','citou','isso','ademais'],
 textos:['O rap entrou no vestibular','O bar que virou sarau','Dinheiro público para quem cria'],
 numeros:[['33%','dos entrevistados disseram não ter opção de equipamentos culturais na região onde moram.','Observatório Fundação Itaú e Datafolha, na Agência Brasil, 14/10/2026',1],
  ['18%','das pessoas das classes D e E foram ao cinema em 12 meses; nas classes A e B, foram 63%.','Observatório Fundação Itaú e Datafolha, na Agência Brasil, 14/10/2026',0],
  ['Mais de 10 mil','certificados de Pontos de Cultura foram emitidos no Brasil entre janeiro de 2023 e março de 2026.','Ministério da Cultura, na Agência Gov, 04/05/2026',1]],
 lenteFrase:'O <mark class="m1">papel</mark> das <mark class="m2">periferias urbanas</mark> na <b>produção cultural</b> <b>contemporânea</b>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “papel” pede a função da periferia: o que ela cria e o que muda na cultura do país.'],['Social','Quem é mais afetado?','Jovens artistas, coletivos e moradores de bairros afastados do centro.'],['Emocional','Que valores estão em jogo?','Pertencimento, orgulho e reconhecimento.']],
 lados:['A periferia já cria, publica e recebe apoio','Falta palco, renda e respeito a quem cria'],
 lado1:'Lei Cultura Viva: apoio a quem cria',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
