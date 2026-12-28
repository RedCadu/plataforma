/* Tema 69 · Algoritmos e consumo (UFMS). Caminhos, autores, lados e fechos vêm do mapa mental aprovado pelo professor Cadu.
   Proposta e mapa mental NÃO ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'bauman',a:'Zygmunt Bauman',b:'Vida para Consumo',r:'O algoritmo transforma cada usuário em comprador e em dado.',m:'O sociólogo descreve uma sociedade em que as pessoas são, ao mesmo tempo, consumidoras e mercadorias.',p:'Introdução',c:'br'},
 {o:'orwell',a:'George Orwell',b:'1984',r:'Quem vigia agora são as plataformas, e o objetivo é vender.',m:'No romance, o Grande Irmão vigia cada passo dos cidadãos para controlar o que pensam.',p:'Introdução',c:'la'},
 {o:'balanca',a:'Lei do Superendividamento',b:'Proteção do consumidor',r:'A lei já ampara quem perdeu o controle das compras.',m:'A lei prevê a renegociação das dívidas e preserva o mínimo para viver.',p:'Lado 1',c:'gr'},
 {o:'chaui',a:'Marilena Chauí',b:'O que é Ideologia',r:'O desejo criado pelo anúncio parece vontade própria.',m:'A filósofa explica como a ideologia faz parecer natural o que foi construído.',p:'Lado 2, caminho A',c:'br'},
 {o:'globo',a:'Milton Santos',b:'Por uma Outra Globalização',r:'A família se endivida para acompanhar o que vê na tela.',m:'O geógrafo critica uma globalização que transforma o consumo em ideal de vida.',p:'Lado 2, caminho B',c:'cr'},
 {o:'krenak',a:'Ailton Krenak',b:'Ideias para Adiar o Fim do Mundo',r:'O celular trocado a cada lançamento trata a Terra como infinita.',m:'O pensador indígena critica uma humanidade que consome a Terra como se ela fosse infinita.',p:'Lado 2, caminho C',c:'br'}];
const CAMINHOS={
 A:{t:'Compra por impulso',d:'O aviso de “só hoje” transforma desejo passageiro em compra.',a:3,p:'Pausa antes do clique',e:[['Pede','que o consumidor espere antes de comprar o que o anúncio oferece'],['Vantagem','ele compra o que precisa, e não o que foi induzido a querer']]},
 B:{t:'Parcelado até perder a conta',d:'As parcelas pequenas se somam até a fatura não caber no salário.',a:4,p:'Orçamento no controle',e:[['Pede','que o parcelamento seja usado com planejamento'],['Vantagem','as famílias ficam livres da bola de neve do cartão']]},
 C:{t:'Trocar antes de estragar',d:'O celular antigo vira lixo sem destino a cada lançamento.',a:5,p:'Usar até o fim',e:[['Pede','que os eletrônicos sejam consertados, reaproveitados e descartados corretamente'],['Vantagem','há menos lixo e menos gasto']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora a internet tenha facilitado a compra, os algoritmos estimulam um consumo por impulso entre os brasileiros.'],
 ['v','De fato, basta pesquisar um tênis para o produto surgir em todas as telas, com frete grátis e aviso de última unidade. A pessoa compra em três cliques, parcela em dez vezes e só percebe a dívida na fatura.'],
 ['a','Esse desejo criado pelo anúncio e vivido como escolha própria ilustra o conceito de ideologia de Marilena Chauí, em “O que é Ideologia”, pois o interesse da empresa passa a parecer uma vontade natural do consumidor.'],
 ['g','Assim, o brasileiro acredita decidir sozinho, mas o algoritmo escolhe o produto, e a família paga a conta.']];
window.TEMA={
 titulo:'Algoritmos e consumo',selos:['Tema da sala 11','UFMS'],fecho:true,arte:'Carrinho de compras puxado por fios, que se soltam a cada etapa',
 frase:'Os <b>impactos</b> dos <b>algoritmos</b> no <b>comportamento de consumo</b> dos <b>brasileiros</b>',
 fim:'O carrinho está livre',ganhos:{leu:'O primeiro fio se soltou',visto:'Mais um fio se soltou'},
 videos:['metade','citou','isso','ademais'],
 textos:['O algoritmo prevê o seu desejo','Comprar a um toque de distância','Impulso na rede, dívida em casa','Vigiados para comprar','A lei protege quem compra'],
 numeros:[['57%','dos consumidores on-line entrevistados citam as ofertas como incentivo para comprar sem planejar na internet.','CNDL e SPC Brasil, em O Hoje, 28/10/2026',1],
  ['52,7%','dos usuários de internet do Brasil fizeram compras pela rede em 2025.','IBGE, 02/07/2026',0],
  ['84,6 milhões','de consumidores estavam inadimplentes no Brasil em outubro de 2026.','Serasa, novembro de 2026',1],
  ['Mais de 2,4 milhões','de toneladas de lixo eletrônico são produzidas no Brasil por ano.','Band, 03/08/2026',0]],
 lenteFrase:'Os <mark class="m1">impactos</mark> dos <b>algoritmos</b> no <b>comportamento de consumo</b> dos <mark class="m2">brasileiros</mark>',
 lentes:[['Cognitivo','O que a frase pede?','A palavra “impactos” pede os efeitos do algoritmo no bolso e no planeta.'],['Social','Quem é mais afetado?','Famílias endividadas no cartão e jovens expostos a anúncios o dia inteiro.'],['Emocional','Que valores estão em jogo?','Autocontrole, consumo consciente e a diferença entre desejo e necessidade.']],
 lados:['A compra personalizada traz comodidade','O algoritmo leva ao impulso, à dívida e ao descarte'],
 lado1:'Lei do Superendividamento: dívida com saída',mapaImg:'bauman',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
