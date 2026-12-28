/* Tema 43 · apostas on-line. Caminhos, autores, lados e propostas vêm do mapa mental aprovado pelo professor Cadu.
   O parágrafo e os números foram feitos para esta página (fontes conferidas em 28/12/2026).
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Hoje, a cartomante cabe no celular e cobra a cada aposta.',m:'A cartomante promete a Macabéa um futuro rico, e ela sai da consulta cheia de esperança.',p:'Introdução',c:'br'},
 {o:'huxley',a:'Aldous Huxley',b:'Admirável Mundo Novo',r:'A aposta promete alívio rápido e entrega mais dívida.',m:'No romance, os cidadãos consomem o soma para esquecer a realidade.',p:'Introdução',c:'la'},
 {o:'balanca',a:'Código de Defesa do Consumidor',b:'Publicidade enganosa e abusiva',r:'A lei já protege a família da promessa de ganho fácil.',m:'O código proíbe a publicidade enganosa e abusiva.',p:'Lado 1',c:'gr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'Quem vive no aperto é o alvo mais fácil da promessa de sorte.',m:'O sociólogo mostra a classe que vive na precariedade e fica exposta a promessas de saída fácil.',p:'Lado 2, caminho A',c:'br'},
 {o:'pariser',a:'Eli Pariser',b:'O Filtro Invisível',r:'O algoritmo leva o anúncio da bet até quem já clicou uma vez.',m:'O ativista mostra como algoritmos escolhem o que cada usuário vê, sem que ele perceba.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'Quando tudo vira lucro, até o desespero da família vira negócio.',m:'O pensador critica uma sociedade que transforma a vida em busca incessante de lucro.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Renda que escorre',d:'A aposta consome o dinheiro da comida e das contas.',a:3,p:'Renda protegida',e:[['Agente','o Ministério da Fazenda'],['Ação','limitar o valor apostado por mês conforme a renda'],['Meio','regras obrigatórias nas plataformas autorizadas'],['Finalidade','que a aposta não consuma o dinheiro da casa'],['Detalhamento','com bloqueio automático ao atingir o teto']]},
 B:{t:'Promessa de ganho fácil',d:'O influenciador vende a bet como investimento.',a:4,p:'Publicidade honesta',e:[['Agente','o Ministério da Fazenda, em parceria com o Conar'],['Ação','fiscalizar a propaganda de bets feita por influenciadores'],['Meio','multas e retirada de anúncios irregulares'],['Finalidade','que a aposta deixe de ser vendida como investimento'],['Detalhamento','com aviso de risco em todo conteúdo pago']]},
 C:{t:'Vício que adoece',d:'O jogo compulsivo destrói vínculos e a saúde mental.',a:5,p:'Cuidado com quem adoeceu',e:[['Agente','o Ministério da Saúde'],['Ação','ampliar o atendimento ao jogo compulsivo'],['Meio','os Centros de Atenção Psicossocial (CAPS)'],['Finalidade','que o apostador e a família recebam tratamento'],['Detalhamento','com linha de apoio gratuita e sigilosa']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a lei proíba a propaganda enganosa, as apostas on-line ainda comprometem a segurança financeira das famílias de baixa renda.'],
 ['v','De fato, na tela, um influenciador exibe carro novo e promete dinheiro rápido. Do outro lado, um pai endividado aposta o valor da feira para tentar pagar a conta de luz.'],
 ['a','A esperança de virar a vida em uma rodada confirma a análise de Roberto DaMatta e Elena Soárez, em “Águias, Burros e Borboletas”, sobre o jogo do bicho, pois a aposta promete dinheiro e uma nova posição social.'],
 ['g','Assim, o sonho termina em dívida, e a família perde a pouca segurança conquistada com o trabalho.']];
window.TEMA={
 titulo:'Apostas e famílias',selos:['Tema da sala 13','ENEM'],arte:'Casa em forma de cofre com rachaduras, fechadas uma a uma a cada etapa',
 frase:'Os impactos das <b>apostas on-line</b> na <b>segurança financeira</b> das <b>famílias de baixa renda</b> no Brasil',
 fim:'A casa está segura',ganhos:{leu:'Uma rachadura foi fechada',visto:'Mais uma rachadura fechada'},
 videos:['metade','citou','isso','ademais'],
 textos:['O que é uma bet','O gasto que explodiu em três anos','Bets pesam mais que os juros','Quem tem pouco aposta por renda','O que a lei das bets proíbe'],
 numeros:[['63%','dos apostadores das bets autorizadas têm renda familiar de até dois salários mínimos.','Ministério da Fazenda, no Metrópoles, 19/06/2026',1],
  ['R$ 36,9 bilhões','foi a perda dos apostadores nas casas de apostas autorizadas em 2025.','Ministério da Fazenda, na Gazeta do Povo, 19/08/2026',0],
  ['5 milhões','de pessoas de famílias do Bolsa Família enviaram dinheiro a casas de apostas em agosto de 2024.','Banco Central, no InfoMoney, 24/09/2024',1],
  ['1,2 milhão','de pessoas já tinham pedido o próprio bloqueio nas bets até agosto de 2026.','Agência Brasil, 13/08/2026',0]],
 lenteFrase:'Os <mark class="m1">impactos</mark> das <b>apostas on-line</b> na <b>segurança financeira</b> das <mark class="m2">famílias de baixa renda</mark> no Brasil',
 lentes:[['Cognitivo','O que a frase pede?','“Impactos” pede os efeitos das bets no orçamento da casa.'],['Social','Quem é mais afetado?','Famílias de baixa renda e beneficiários de programas sociais.'],['Emocional','Que valores estão em jogo?','Segurança, autonomia e saúde mental.']],
 lados:['O Brasil começou a regular as apostas','As bets drenam a renda dos mais pobres'],
 lado1:'Código do Consumidor: sem propaganda enganosa',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
