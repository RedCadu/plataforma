/* Tema 64 · Apostas on-line (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Fecho e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'esopo',a:'Esopo',b:'A Cigarra e a Formiga',r:'Hoje a cigarra aposta o salário para ganhar o inverno de uma vez.',m:'A formiga guarda alimento para o inverno, enquanto a cigarra vive sem pensar no amanhã.',p:'Introdução',c:'br'},
 {o:'jogador',a:'Fiódor Dostoiévski',b:'O Jogador',r:'A roleta cabe no celular e está aberta a qualquer hora.',m:'O protagonista perde tudo na roleta e volta sempre, certo de que a próxima rodada vai salvá-lo.',p:'Introdução',c:'la'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade enganosa',r:'Prometer lucro fácil a quem aposta é enganar o consumidor.',m:'Proíbe a publicidade enganosa e abusiva.',p:'Lado 1',c:'gr'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A aposta promete enriquecer quem nada tem.',m:'O geógrafo mostra como a globalização vende uma fábula de riqueza para todos.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Para quem não consegue planejar o futuro, a aposta vira saída.',m:'O sociólogo revela como os mais pobres ficam sem condições de planejar o futuro.',p:'Lado 2, caminho B',c:'cr'},
 {o:'kehl',a:'Maria Rita Kehl',b:'O Tempo e o Cão',r:'O apostador não suporta esperar e fica preso à próxima rodada.',m:'A psicanalista analisa o sofrimento de uma sociedade acelerada, sem paciência para a espera.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Dinheiro fácil vendido nas redes',d:'O influenciador exibe luxo, e o jovem vê a aposta como renda.',a:3,p:'Aposta sem promessa de riqueza',e:[['Pede','que a publicidade deixe de vender o jogo como renda'],['Vantagem','o jovem separa lazer de trabalho']]},
 B:{t:'O salário que some no Pix',d:'O dinheiro do aluguel vira aposta, e o empréstimo tenta cobrir a perda.',a:4,p:'Orçamento protegido',e:[['Pede','que o dinheiro do sustento fique fora das apostas'],['Vantagem','as famílias saem do ciclo de dívidas']]},
 C:{t:'O jogo que não desliga',d:'O cassino cabe no celular, e o apostador joga escondido e ansioso.',a:5,p:'Vício tratado como doença',e:[['Pede','acolhimento e tratamento para o apostador compulsivo'],['Vantagem','o jogo deixa de comandar a vida']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o poder público já tenha imposto limites às apostas, o jogo on-line ainda muda o modo de muitos brasileiros lidarem com o dinheiro.'],
 ['v','De fato, um motorista recebe na sexta-feira, separa o valor do aluguel e, no domingo, aposta uma parte para tentar aumentar o resto. Na segunda, pega um empréstimo e tenta recuperar tudo na próxima rodada, até em um site ilegal.'],
 ['a','A pressa de resolver a semana expressa a condição analisada por Jessé Souza, em “A Ralé Brasileira”, pois a urgência do presente impede o trabalhador mais pobre de planejar o futuro.'],
 ['g','Assim, a aposta ocupa o lugar da poupança, e cada tentativa de sair da dívida abre uma dívida nova.']];
window.TEMA={
 titulo:'Apostas e finanças',selos:['Tema da sala 26','UFMS'],fecho:true,arte:'Torre de moedas torta, que se endireita a cada etapa',
 frase:'Os <b>impactos</b> das <b>apostas on-line</b> no <b>comportamento financeiro</b> dos brasileiros',
 fim:'As contas estão de pé',ganhos:{leu:'A torre balançou menos',visto:'A torre ficou mais firme'},
 videos:['metade','citou','isso','ademais'],
 textos:['Quando o jogo vira doença','Bilhões fora do comércio','Apostar para pagar dívidas','O dinheiro do benefício','A lei que regulou as apostas'],
 numeros:[['10,9 milhões','de brasileiros com mais de 14 anos apostavam de forma arriscada, em todo tipo de jogo, em 2023 e 2024.','Lenad III, na Pesquisa FAPESP, 07/04/2025',1],
  ['53%','dos apostadores já deixaram de pagar alguma conta em dia para poder apostar.','Instituto Hibou, no ABC do ABC, 08/09/2026',0],
  ['47%','dos apostadores ouvidos disseram esconder o quanto apostavam.','Talk Inc, no Meio & Mensagem, 14/10/2026',1],
  ['1,2 milhão','de pessoas já tinham bloqueado, por conta própria, o acesso às bets até agosto de 2026.','Agência Gov, 14/08/2026',0]],
 lenteFrase:'Os <mark class="m1">impactos</mark> das <b>apostas on-line</b> no <b>comportamento financeiro</b> dos <mark class="m2">brasileiros</mark>',
 lentes:[['Cognitivo','O que a frase pede?','Mostrar os efeitos das apostas sobre o dinheiro: quando o lazer vira dívida.'],['Social','Quem é mais afetado?','Famílias de baixa renda, beneficiários de programas sociais e jovens.'],['Emocional','Que valores estão em jogo?','Responsabilidade, autocontrole e a ilusão de enriquecer sem esforço.']],
 lados:['O poder público já impôs limites às apostas on-line','A aposta ainda vira dívida e vício'],
 lado1:'Código do Consumidor: sem promessa enganosa',mapaImg:'esopo',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
