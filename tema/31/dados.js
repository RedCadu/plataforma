/* Tema para casa 31 · alimentação saudável. Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Hoje há comida à venda, mas a saudável ainda é cara para muitos.',m:'A escritora narra, dia a dia, a fome de quem vive na favela.',p:'Introdução',c:'br'},
 {o:'graciliano',a:'Graciliano Ramos',b:'Vidas Secas',r:'Muitas famílias ainda comem o que o bolso permite.',m:'A família de Fabiano sobrevive com o pouco que encontra no caminho: a pobreza decide o prato.',p:'Introdução',c:'la'},
 {o:'constituicao',a:'Constituição Federal',b:'Direito à alimentação',r:'Comer bem não é luxo: é um direito de todos.',m:'A Constituição põe a alimentação entre os direitos sociais, ao lado da saúde e da educação.',p:'Lado 1',c:'gr'},
 {o:'carolina',a:'Carolina Maria de Jesus',b:'Quarto de Despejo',r:'Para quem tem pouco, a questão é comer, e não escolher.',m:'No diário, a comida do dia depende do dinheiro do dia: sobra pouco espaço para a escolha.',p:'Lado 2, caminho A',c:'br'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Longe da feira, o morador da periferia come o que há por perto.',m:'O sociólogo mostra como a desigualdade estrutural limita as escolhas dos mais pobres.',p:'Lado 2, caminho B',c:'cr'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade abusiva',r:'O anúncio colorido vende à criança o que adoece.',m:'O código proíbe a publicidade abusiva, como a que se aproveita da pouca experiência da criança.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Preço',d:'O ultraprocessado é mais barato do que a comida de verdade.',a:3,p:'Comida acessível',e:[['Agente','o governo federal'],['Ação','reduzir impostos sobre alimentos in natura'],['Meio','isenção para arroz, feijão, frutas e verduras'],['Finalidade','que comer bem seja mais barato'],['Detalhamento','com o Imposto Seletivo sobre ultraprocessados']]},
 B:{t:'Distância',d:'Faltam feiras nas periferias, e a fruta fica longe de casa.',a:4,p:'Feira na periferia',e:[['Agente','as prefeituras'],['Ação','levar feiras e hortas aos bairros pobres'],['Meio','feiras itinerantes e hortas comunitárias'],['Finalidade','que o deserto alimentar acabe'],['Detalhamento','com compra da agricultura familiar']]},
 C:{t:'Propaganda',d:'A publicidade vende o que adoece, até para a criança.',a:5,p:'Propaganda limitada',e:[['Agente','o Congresso Nacional'],['Ação','restringir a publicidade de ultraprocessados'],['Meio','proibição de propaganda para crianças'],['Finalidade','que o marketing não decida o prato'],['Detalhamento','com fiscalização do Procon']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora hábitos alimentares saudáveis previnam doenças crônicas, comer bem continua a ser privilégio no Brasil.'],
 ['v','De fato, no mercado, uma diarista hipertensa segura a orientação do médico em uma das mãos e as moedas na outra. A verdura não cabe na conta, e o macarrão instantâneo, cheio de sal, alimenta os três filhos.'],
 ['a','A escolha feita pelas moedas repete a rotina de Carolina Maria de Jesus, em “Quarto de Despejo”, na qual o custo de vida decide, a cada dia, a comida dos filhos da escritora.'],
 ['g','Assim, a prevenção receitada no consultório se perde no caixa, e a doença crônica se instala onde falta dinheiro para evitá-la.']];
window.TEMA={
 titulo:'Alimentação saudável',selos:['Tema para casa 31','ENEM'],arte:'Barraca de feira desmontada e vazia, que se ergue e se enche de frutas a cada etapa',
 frase:'A promoção de <b>hábitos alimentares saudáveis</b> na <b>prevenção de doenças crônicas</b> no Brasil',
 fim:'A feira chegou ao bairro',ganhos:{leu:'A barraca começou a se erguer',visto:'Mais frutas chegaram à barraca'},
 videos:['metade','citou','isso','ademais'],
 textos:['O peso do brasileiro só cresce','Comida de verdade em primeiro lugar','O preço pesa no prato'],
 numeros:[['25 milhões','de brasileiros vivem em desertos alimentares, segundo estudo feito em 91 cidades com mais de 300 mil habitantes.','Ministério do Desenvolvimento Social, na Agência Gov, 21/02/2025',1],
  ['57 mil','mortes por ano no Brasil têm relação com o consumo de ultraprocessados.','Agência Brasil, 24/11/2024',0],
  ['R$ 10,4 bi','por ano é o custo dos ultraprocessados para o país, somados o tratamento, os gastos indiretos e as mortes prematuras.','Agência Brasil, 24/11/2024',1]],
 lenteFrase:'A <mark class="m1">promoção</mark> de <b>hábitos alimentares saudáveis</b> na <mark class="m2">prevenção de doenças crônicas</mark> no <b>Brasil</b>',
 lentes:[['Cognitivo','O que a frase pede?','“Promoção” pede formas de tornar a comida saudável um hábito que previne doenças.'],['Social','Quem é mais afetado?','Moradores das periferias e o SUS, que trata as doenças evitáveis.'],['Emocional','Que valores estão em jogo?','Saúde, acesso e cultura alimentar.']],
 lados:['Comer bem previne doenças','Comer bem virou privilégio'],
 lado1:'Constituição: comer bem é um direito',mapaImg:'carolina',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
