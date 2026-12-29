/* Tema 52 (para casa) · Saúde como mercadoria (UFGD). Proposta e mapa mental não ficam aqui: vêm do banco, só para quem tem acesso ao tema. */
{
const AUTORES=[
 {o:'clarice',a:'Clarice Lispector',b:'A Hora da Estrela',r:'Macabéa sai da consulta com um diagnóstico e sem cuidado.',m:'No romance, um médico barato atende os pobres com desprezo e sonha com dinheiro para não fazer nada.',p:'Introdução',c:'br'},
 {o:'itamar',a:'Itamar Vieira Junior',b:'Torto Arado',r:'Para muitos, o hospital fica longe demais da doença.',m:'No romance, trabalhadores rurais contam com o curador da fazenda, porque o hospital é distante.',p:'Introdução',c:'la'},
 {o:'genericos',a:'Lei dos Genéricos',b:'Remédio sem o preço da marca',r:'A lei já provou que o tratamento pode custar menos.',m:'Permitiu vender o mesmo princípio ativo sem a marca, com preço menor.',p:'Lado 1',c:'gr'},
 {o:'milton',a:'Milton Santos',b:'O Espaço do Cidadão',r:'Quem paga é cliente, e quem não paga entra na fila.',m:'O geógrafo critica a sociedade que formou consumidores no lugar de cidadãos.',p:'Lado 2, caminho A',c:'br'},
 {o:'krenak2',a:'Ailton Krenak',b:'A Vida Não É Útil',r:'O remédio que salva não pode valer mais do que a vida.',m:'O pensador critica um mundo que mede a vida pela utilidade e pela economia.',p:'Lado 2, caminho B',c:'cr'},
 {o:'jesse',a:'Jessé Souza',b:'A Ralé Brasileira',r:'O paciente pobre é atendido como quem recebe um favor.',m:'O sociólogo mostra uma classe abandonada, tratada com descaso pelas instituições.',p:'Lado 2, caminho C',c:'la'}];
const CAMINHOS={
 A:{t:'O bolso define a espera',d:'Uma vizinha faz o exame na semana, e a outra aguarda meses.',a:3,p:'Fila pela gravidade',e:[['Pede','que a ordem do atendimento siga a gravidade, e não a renda'],['Vantagem','quem corre mais risco é tratado primeiro']]},
 B:{t:'Remédio com preço de luxo',d:'O tratamento existe, mas a família faz rifa para comprar a dose.',a:4,p:'Preço que cabe na vida',e:[['Pede','que o preço dos remédios essenciais tenha limite justo'],['Vantagem','a cura deixa de depender de rifa e de vaquinha']]},
 C:{t:'Pobre atendido às pressas',d:'A consulta dura poucos minutos, sem olhar nem explicação.',a:5,p:'Consulta com escuta',e:[['Pede','que todo paciente seja ouvido, examinado e orientado'],['Vantagem','a doença é descoberta cedo, e a pessoa segue o tratamento']]}};
const PARAGRAFO=[
 ['k','Entretanto, embora o país tenha um sistema público e universal, a mercantilização da saúde cria dilemas de equidade no acesso a tratamentos médicos.'],
 ['v','De fato, dois pacientes recebem o mesmo pedido de exame. Quem tem plano marca para a quinta-feira, e quem depende da rede pública entra em uma fila de oito meses, com o nódulo no mesmo lugar.'],
 ['a','A espera de oito meses reforça o alerta do sanitarista Jairnilson Paim, estudioso do SUS, pois a falta de recursos na rede pública faz a compra de um serviço particular parecer a única saída.'],
 ['g','Assim, a doença é igual para os dois, mas a chance de cura passa a depender do bolso.']];
window.TEMA={
 titulo:'Saúde como mercadoria',selos:['Tema para casa 52','UFGD'],fecho:true,arte:'Estetoscópio coberto de etiquetas de preço, que perde uma a cada etapa',
 frase:'A <b>mercantilização da saúde</b> e os <b>dilemas da equidade</b> no <b>acesso</b> a <b>tratamentos médicos</b>',
 fim:'O cuidado não tem preço',ganhos:{leu:'A primeira etiqueta caiu',visto:'Mais uma etiqueta caiu'},
 videos:['metade','citou','isso','ademais'],
 textos:['Saúde é direito de todos','Quem pode pagar tem plano','O juiz decide o tratamento'],
 numeros:[['196,81','cirurgias de retirada da vesícula por 100 mil pessoas é a taxa do SUS. Na rede privada, são 312,38.','Demografia Médica 2025, na Medicina S/A, 02/05/2025',1],
  ['1,58','médico por mil habitantes é a média do Norte. No Sudeste, são 3,51.','Conselho Federal de Medicina, na Folha de Pernambuco, 15/12/2026',0],
  ['3,6%','do orçamento das famílias com renda de até dois salários mínimos vai para remédios.','IBGE, POF 2024-2025, no Portal de Prefeitura, 27/11/2026',1]],
 lenteFrase:'A <mark class="m1">mercantilização</mark> da <b>saúde</b> e os <b>dilemas da equidade</b> no <mark class="m2">acesso a tratamentos médicos</mark>',
 lentes:[['Cognitivo','O que a frase pede?','“Mercantilização” pede a crítica: a saúde tratada como produto à venda.'],['Social','Quem é mais afetado?','Pacientes de baixa renda, moradores do interior e pessoas com doenças raras.'],['Emocional','Que valores estão em jogo?','Vida, justiça, dignidade e solidariedade.']],
 lados:['O Brasil já criou caminhos para baratear a saúde','A renda ainda decide quem se trata a tempo'],
 lado1:'Lei dos Genéricos: remédio mais barato',mapaImg:'clarice',
 autores:AUTORES,caminhos:CAMINHOS,paragrafo:PARAGRAFO};
}
